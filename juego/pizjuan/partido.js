(()=>{var $u=0,jl=1,Ku=2;var Or=1,ju=2,$s=3,Qn=0,tn=1,At=2,gs=0,Zi=1,xs=2,Ql=3,ec=4,Qu=5;var vs=100,eh=101,th=102,nh=103,ih=104,sh=200,rh=201,ah=202,oh=203,tc=204,nc=205,lh=206,ch=207,uh=208,hh=209,fh=210,dh=211,ph=212,mh=213,gh=214,Na=0,Ua=1,Fa=2,Vs=3,Oa=4,Ba=5,za=6,ka=7,ic=0,xh=1,vh=2,Vn=0,sc=1,rc=2,ac=3,oc=4,lc=5,cc=6,uc=7;var hc=300,Ai=301,Ji=302,Br=303,zr=304,Gs=1e3,Bn=1001,Va=1002,Ut=1003,fo=1004;var fc=1005;var Lt=1006,_h=1007;var Gn=1008;var yn=1009,dc=1010,pc=1011,Ks=1012,po=1013,ei=1014,wn=1015,nn=1016,mo=1017,go=1018,_s=1020,mc=35902,gc=35899,xc=1021,vc=1022,Mn=1023,li=1026,ui=1027,_c=1028,xo=1029,$i=1030,vo=1031;var _o=1033,kr=33776,Vr=33777,Gr=33778,Hr=33779,yo=35840,Mo=35841,So=35842,bo=35843,wo=36196,To=37492,Ao=37496,Eo=37488,Co=37489,Wr=37490,Ro=37491,Po=37808,Io=37809,Lo=37810,Do=37811,No=37812,Uo=37813,Fo=37814,Oo=37815,Bo=37816,zo=37817,ko=37818,Vo=37819,Go=37820,Ho=37821,Wo=36492,qo=36494,Xo=36495,Yo=36283,Zo=36284,qr=36285,Jo=36286;var vr=2300,Ga=2301,Ia=2302,Xl=2303,Yl=2400,Zl=2401,Jl=2402;var yh=3200;var yc=0,Mh=1,Ei="",jt="srgb",fs="srgb-linear",_r="linear",pt="srgb";var La=7680;var Sh=519,bh=512,wh=513,Th=514,Mc=515,Ah=516,Eh=517,Sc=518,bc=519,Ch=35044,In=35048;var ht="300 es",zn=2e3,yr=2001;function Qf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ed={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ed.Float16Array=Float16Array);function td(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rh(){let i=Hs("canvas");return i.style.display="block",i}var Mu={},Ws=null;function wc(...i){let e="THREE."+i.shift();Ws?Ws("log",e,...i):console.log(e,...i)}function Ph(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=Ph(i);let e="THREE."+i.shift();if(Ws)Ws("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=Ph(i);let e="THREE."+i.shift();if(Ws)Ws("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function oi(...i){let e=i.join(" ");e in Mu||(Mu[e]=!0,Oe(...i))}function Ih(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Lh={[Na]:Na,[Fa]:za,[Oa]:Oa,[Vs]:Ba,[Ua]:Ua,[za]:Fa,[ka]:ka,[Ba]:Vs},ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sl=Math.PI/180,Ha=180/Math.PI;function Xr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function nd(i,e){return(i%e+e)%e}function bl(i,e,t){return(1-t)*i+t*e}function $o(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Tc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function id(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function sd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pc=class Pc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pc.prototype.isVector2=!0;var Je=Pc,kn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],u=n[s+1],h=n[s+2],p=n[s+3],d=r[a+0],x=r[a+1],v=r[a+2],y=r[a+3];if(p!==y||l!==d||u!==x||h!==v){let g=l*d+u*x+h*v+p*y;g<0&&(d=-d,x=-x,v=-v,y=-y,g=-g);let m=1-o;if(g<.9995){let c=Math.acos(g),b=Math.sin(c);m=Math.sin(m*c)/b,o=Math.sin(o*c)/b,l=l*m+d*o,u=u*m+x*o,h=h*m+v*o,p=p*m+y*o}else{l=l*m+d*o,u=u*m+x*o,h=h*m+v*o,p=p*m+y*o;let c=1/Math.sqrt(l*l+u*u+h*h+p*p);l*=c,u*=c,h*=c,p*=c}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],u=n[s+2],h=n[s+3],p=r[a],d=r[a+1],x=r[a+2],v=r[a+3];return e[t]=o*v+h*p+l*x-u*d,e[t+1]=l*v+h*d+u*p-o*x,e[t+2]=u*v+h*x+o*d-l*p,e[t+3]=h*v-o*p-l*d-u*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(n/2),h=o(s/2),p=o(r/2),d=l(n/2),x=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*h*p+u*x*v,this._y=u*x*p-d*h*v,this._z=u*h*v+d*x*p,this._w=u*h*p-d*x*v;break;case"YXZ":this._x=d*h*p+u*x*v,this._y=u*x*p-d*h*v,this._z=u*h*v-d*x*p,this._w=u*h*p+d*x*v;break;case"ZXY":this._x=d*h*p-u*x*v,this._y=u*x*p+d*h*v,this._z=u*h*v+d*x*p,this._w=u*h*p-d*x*v;break;case"ZYX":this._x=d*h*p-u*x*v,this._y=u*x*p+d*h*v,this._z=u*h*v-d*x*p,this._w=u*h*p+d*x*v;break;case"YZX":this._x=d*h*p+u*x*v,this._y=u*x*p+d*h*v,this._z=u*h*v-d*x*p,this._w=u*h*p-d*x*v;break;case"XZY":this._x=d*h*p-u*x*v,this._y=u*x*p-d*h*v,this._z=u*h*v+d*x*p,this._w=u*h*p+d*x*v;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],u=t[2],h=t[6],p=t[10],d=n+o+p;if(d>0){let x=.5/Math.sqrt(d+1);this._w=.25/x,this._x=(h-l)*x,this._y=(r-u)*x,this._z=(a-s)*x}else if(n>o&&n>p){let x=2*Math.sqrt(1+n-o-p);this._w=(h-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+u)/x}else if(o>p){let x=2*Math.sqrt(1+o-n-p);this._w=(r-u)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+h)/x}else{let x=2*Math.sqrt(1+p-n-o);this._w=(a-s)/x,this._x=(r+u)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=n*h+a*o+s*u-r*l,this._y=s*h+a*l+r*o-n*u,this._z=r*h+a*u+n*l-s*o,this._w=a*h-n*o-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let u=Math.acos(o),h=Math.sin(u);l=Math.sin(l*u)/h,t=Math.sin(t*u)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ic=class Ic{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*s-o*n),h=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*u+a*p-o*h,this.y=n+l*h+o*u-r*p,this.z=s+l*p+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wl.copy(this).projectOnVector(e),this.sub(wl)}reflect(e){return this.sub(wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ic.prototype.isVector3=!0;var V=Ic,wl=new V,Su=new kn,Lc=class Lc{constructor(e,t,n,s,r,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u)}set(e,t,n,s,r,a,o,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],h=n[4],p=n[7],d=n[2],x=n[5],v=n[8],y=s[0],g=s[3],m=s[6],c=s[1],b=s[4],M=s[7],T=s[2],S=s[5],f=s[8];return r[0]=a*y+o*c+l*T,r[3]=a*g+o*b+l*S,r[6]=a*m+o*M+l*f,r[1]=u*y+h*c+p*T,r[4]=u*g+h*b+p*S,r[7]=u*m+h*M+p*f,r[2]=d*y+x*c+v*T,r[5]=d*g+x*b+v*S,r[8]=d*m+x*M+v*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*o*u-n*r*h+n*o*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],p=h*a-o*u,d=o*l-h*r,x=u*r-a*l,v=t*p+n*d+s*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return e[0]=p*y,e[1]=(s*u-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=x*y,e[7]=(n*l-u*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+e,-s*u,s*l,-s*(-u*a+l*o)+o+t,0,0,1),this}scale(e,t){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tl.makeScale(e,t)),this}rotate(e){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tl.makeRotation(-e)),this}translate(e,t){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Lc.prototype.isMatrix3=!0;var qe=Lc,Tl=new qe,bu=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rd(){let i={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?_r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fs]:{primaries:e,whitePoint:n,transfer:_r,toXYZ:bu,fromXYZ:wu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:bu,fromXYZ:wu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),i}var st=rd();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,Wa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{As===void 0&&(As=Hs("canvas")),As.width=e.width,As.height=e.height;let s=As.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=As}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ad=0,qs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Al(s[a].image)):r.push(Al(s[a]))}else r=Al(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var od=0,El=new V,un=class i extends ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=Lt,a=Gn,o=Mn,l=yn,u=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Xr(),this.name="",this.source=new qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(El).x}get height(){return this.source.getSize(El).y}get depth(){return this.source.getSize(El).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gs:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case Va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gs:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case Va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=hc;un.DEFAULT_ANISOTROPY=1;var Dc=class Dc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],h=l[4],p=l[8],d=l[1],x=l[5],v=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-y)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+y)<.1&&Math.abs(v+g)<.1&&Math.abs(u+x+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(u+1)/2,M=(x+1)/2,T=(m+1)/2,S=(h+d)/4,f=(p+y)/4,_=(v+g)/4;return b>M&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=f/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=f/r,s=_/r),this.set(n,s,r,t),this}let c=Math.sqrt((g-v)*(g-v)+(p-y)*(p-y)+(d-h)*(d-h));return Math.abs(c)<.001&&(c=1),this.x=(g-v)/c,this.y=(p-y)/c,this.z=(d-h)/c,this.w=Math.acos((u+x+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dc.prototype.isVector4=!0;var xt=Dc,qa=class extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ds=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xa=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ho=class ho{constructor(e,t,n,s,r,a,o,l,u,h,p,d,x,v,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,u,h,p,d,x,v,y,g)}set(e,t,n,s,r,a,o,l,u,h,p,d,x,v,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=u,m[6]=h,m[10]=p,m[14]=d,m[3]=x,m[7]=v,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ho().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Es.setFromMatrixColumn(e,0).length(),r=1/Es.setFromMatrixColumn(e,1).length(),a=1/Es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*h,x=a*p,v=o*h,y=o*p;t[0]=l*h,t[4]=-l*p,t[8]=u,t[1]=x+v*u,t[5]=d-y*u,t[9]=-o*l,t[2]=y-d*u,t[6]=v+x*u,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,x=l*p,v=u*h,y=u*p;t[0]=d+y*o,t[4]=v*o-x,t[8]=a*u,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=x*o-v,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,x=l*p,v=u*h,y=u*p;t[0]=d-y*o,t[4]=-a*p,t[8]=v+x*o,t[1]=x+v*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*u,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,x=a*p,v=o*h,y=o*p;t[0]=l*h,t[4]=v*u-x,t[8]=d*u+y,t[1]=l*p,t[5]=y*u+d,t[9]=x*u-v,t[2]=-u,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,x=a*u,v=o*l,y=o*u;t[0]=l*h,t[4]=y-d*p,t[8]=v*p+x,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-u*h,t[6]=x*p+v,t[10]=d-y*p}else if(e.order==="XZY"){let d=a*l,x=a*u,v=o*l,y=o*u;t[0]=l*h,t[4]=-p,t[8]=u*h,t[1]=d*p+y,t[5]=a*h,t[9]=x*p-v,t[2]=v*p-x,t[6]=o*h,t[10]=y*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ld,e,cd)}lookAt(e,t,n){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Li.crossVectors(n,Cn),Li.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Li.crossVectors(n,Cn)),Li.normalize(),sa.crossVectors(Cn,Li),s[0]=Li.x,s[4]=sa.x,s[8]=Cn.x,s[1]=Li.y,s[5]=sa.y,s[9]=Cn.y,s[2]=Li.z,s[6]=sa.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],h=n[1],p=n[5],d=n[9],x=n[13],v=n[2],y=n[6],g=n[10],m=n[14],c=n[3],b=n[7],M=n[11],T=n[15],S=s[0],f=s[4],_=s[8],P=s[12],C=s[1],R=s[5],N=s[9],L=s[13],U=s[2],z=s[6],X=s[10],k=s[14],G=s[3],Y=s[7],ee=s[11],ae=s[15];return r[0]=a*S+o*C+l*U+u*G,r[4]=a*f+o*R+l*z+u*Y,r[8]=a*_+o*N+l*X+u*ee,r[12]=a*P+o*L+l*k+u*ae,r[1]=h*S+p*C+d*U+x*G,r[5]=h*f+p*R+d*z+x*Y,r[9]=h*_+p*N+d*X+x*ee,r[13]=h*P+p*L+d*k+x*ae,r[2]=v*S+y*C+g*U+m*G,r[6]=v*f+y*R+g*z+m*Y,r[10]=v*_+y*N+g*X+m*ee,r[14]=v*P+y*L+g*k+m*ae,r[3]=c*S+b*C+M*U+T*G,r[7]=c*f+b*R+M*z+T*Y,r[11]=c*_+b*N+M*X+T*ee,r[15]=c*P+b*L+M*k+T*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],u=e[13],h=e[2],p=e[6],d=e[10],x=e[14],v=e[3],y=e[7],g=e[11],m=e[15],c=l*x-u*d,b=o*x-u*p,M=o*d-l*p,T=a*x-u*h,S=a*d-l*h,f=a*p-o*h;return t*(y*c-g*b+m*M)-n*(v*c-g*T+m*S)+s*(v*b-y*T+m*f)-r*(v*M-y*S+g*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],u=e[6],h=e[10];return t*(a*h-o*u)-n*(r*h-o*l)+s*(r*u-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],u=e[7],h=e[8],p=e[9],d=e[10],x=e[11],v=e[12],y=e[13],g=e[14],m=e[15],c=t*o-n*a,b=t*l-s*a,M=t*u-r*a,T=n*l-s*o,S=n*u-r*o,f=s*u-r*l,_=h*y-p*v,P=h*g-d*v,C=h*m-x*v,R=p*g-d*y,N=p*m-x*y,L=d*m-x*g,U=c*L-b*N+M*R+T*C-S*P+f*_;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/U;return e[0]=(o*L-l*N+u*R)*z,e[1]=(s*N-n*L-r*R)*z,e[2]=(y*f-g*S+m*T)*z,e[3]=(d*S-p*f-x*T)*z,e[4]=(l*C-a*L-u*P)*z,e[5]=(t*L-s*C+r*P)*z,e[6]=(g*M-v*f-m*b)*z,e[7]=(h*f-d*M+x*b)*z,e[8]=(a*N-o*C+u*_)*z,e[9]=(n*C-t*N-r*_)*z,e[10]=(v*S-y*M+m*c)*z,e[11]=(p*M-h*S-x*c)*z,e[12]=(o*P-a*R-l*_)*z,e[13]=(t*R-n*P+s*_)*z,e[14]=(y*b-v*T-g*c)*z,e[15]=(h*T-p*b+d*c)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,u=r*a,h=r*o;return this.set(u*a+n,u*o-s*l,u*l+s*o,0,u*o+s*l,h*o+n,h*l-s*a,0,u*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,u=r+r,h=a+a,p=o+o,d=r*u,x=r*h,v=r*p,y=a*h,g=a*p,m=o*p,c=l*u,b=l*h,M=l*p,T=n.x,S=n.y,f=n.z;return s[0]=(1-(y+m))*T,s[1]=(x+M)*T,s[2]=(v-b)*T,s[3]=0,s[4]=(x-M)*S,s[5]=(1-(d+m))*S,s[6]=(g+c)*S,s[7]=0,s[8]=(v+b)*f,s[9]=(g-c)*f,s[10]=(1-(d+y))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Es.set(s[0],s[1],s[2]).length(),o=Es.set(s[4],s[5],s[6]).length(),l=Es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);let u=1/a,h=1/o,p=1/l;return Yn.elements[0]*=u,Yn.elements[1]*=u,Yn.elements[2]*=u,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=p,Yn.elements[9]*=p,Yn.elements[10]*=p,t.setFromRotationMatrix(Yn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=zn,l=!1){let u=this.elements,h=2*r/(t-e),p=2*r/(n-s),d=(t+e)/(t-e),x=(n+s)/(n-s),v,y;if(l)v=r/(a-r),y=a*r/(a-r);else if(o===zn)v=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===yr)v=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=p,u[9]=x,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=zn,l=!1){let u=this.elements,h=2/(t-e),p=2/(n-s),d=-(t+e)/(t-e),x=-(n+s)/(n-s),v,y;if(l)v=1/(a-r),y=a/(a-r);else if(o===zn)v=-2/(a-r),y=-(a+r)/(a-r);else if(o===yr)v=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=p,u[9]=0,u[13]=x,u[2]=0,u[6]=0,u[10]=v,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ho.prototype.isMatrix4=!0;var yt=ho,Es=new V,Yn=new yt,ld=new V(0,0,0),cd=new V(1,1,1),Li=new V,sa=new V,Cn=new V,Tu=new yt,Au=new kn,Fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],h=s[9],p=s[2],d=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,x),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Au.setFromEuler(this),this.setFromQuaternion(Au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ud=0,Eu=new V,Cs=new kn,vi=new yt,ra=new V,dr=new V,hd=new V,fd=new kn,Cu=new V(1,0,0),Ru=new V(0,1,0),Pu=new V(0,0,1),Iu={type:"added"},dd={type:"removed"},Rs={type:"childadded",child:null},Cl={type:"childremoved",child:null},Rl=!0,Pl=!0,jn=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Fi,n=new kn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new qe}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=Rl,this.matrixWorldAutoUpdate=Pl,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Ru,e)}rotateZ(e){return this.rotateOnAxis(Pu,e)}translateOnAxis(e,t){return Eu.copy(e).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Ru,e)}translateZ(e){return this.translateOnAxis(Pu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ra.copy(e):ra.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(dr,ra,this.up):vi.lookAt(ra,dr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(vi),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Iu),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dd),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Iu),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e,hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,fd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let p=l[u];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),x=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),x.length>0&&(n.animations=x),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pl=e}};jn.DEFAULT_UP=new V(0,1,0);var Nt=class extends jn{constructor(){super(),this.isGroup=!0,this.type="Group"}},pd={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),m=this._getHandJoint(u,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],d=h.position.distanceTo(p.position),x=.02,v=.005;u.inputState.pinching&&d>x+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=x-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},os={h:0,s:0,l:0};function Il(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=nd(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Il(a,r,e+1/3),this.g=Il(a,r,e),this.b=Il(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=jt){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let n=Dh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return st.workingToColorSpace(ln.copy(this),e),Math.round(nt(ln.r*255,0,255))*65536+Math.round(nt(ln.g*255,0,255))*256+Math.round(nt(ln.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,u,h=(o+a)/2;if(o===a)l=0,u=0;else{let p=a-o;switch(u=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=jt){st.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(os),Zn.s===0&&(Zn.h=os.h),os.s===0&&(os.h=Zn.h);let n=bl(Zn.h,os.h,t),s=bl(Zn.s,os.s,t),r=bl(Zn.l,os.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new We;We.NAMES=Dh;var Oi=class extends jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new V,_i=new V,Ll=new V,yi=new V,Ps=new V,Is=new V,Lu=new V,Dl=new V,Nl=new V,Ul=new V,Fl=new xt,Ol=new xt,Bl=new xt,Sr=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),_i.subVectors(n,t),Ll.subVectors(e,t);let a=Jn.dot(Jn),o=Jn.dot(_i),l=Jn.dot(Ll),u=_i.dot(_i),h=_i.dot(Ll),p=a*u-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,x=(u*l-o*h)*d,v=(a*h-o*l)*d;return r.set(1-x-v,v,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(a,yi.y),l.addScaledVector(o,yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Fl.setScalar(0),Ol.setScalar(0),Bl.setScalar(0),Fl.fromBufferAttribute(e,t),Ol.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Fl,r.x),a.addScaledVector(Ol,r.y),a.addScaledVector(Bl,r.z),a}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),_i.subVectors(e,t),Jn.cross(_i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Jn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ps.subVectors(s,n),Is.subVectors(r,n),Dl.subVectors(e,n);let l=Ps.dot(Dl),u=Is.dot(Dl);if(l<=0&&u<=0)return t.copy(n);Nl.subVectors(e,s);let h=Ps.dot(Nl),p=Is.dot(Nl);if(h>=0&&p<=h)return t.copy(s);let d=l*p-h*u;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ps,a);Ul.subVectors(e,r);let x=Ps.dot(Ul),v=Is.dot(Ul);if(v>=0&&x<=v)return t.copy(r);let y=x*u-l*v;if(y<=0&&u>=0&&v<=0)return o=u/(u-v),t.copy(n).addScaledVector(Is,o);let g=h*v-x*p;if(g<=0&&p-h>=0&&x-v>=0)return Lu.subVectors(r,s),o=(p-h)/(p-h+(x-v)),t.copy(s).addScaledVector(Lu,o);let m=1/(g+y+d);return a=y*m,o=d*m,t.copy(n).addScaledVector(Ps,a).addScaledVector(Is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(e.matrixWorld),this.union(aa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(pr),oa.subVectors(this.max,pr),Ls.subVectors(e.a,pr),Ds.subVectors(e.b,pr),Ns.subVectors(e.c,pr),!zl(md,Ls,Ds,Ns,oa)))return!1;Di.subVectors(Ds,Ls),Ni.subVectors(Ns,Ds),ls.subVectors(Ls,Ns);let t=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-ls.z,ls.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,ls.z,0,-ls.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-ls.y,ls.x,0];return zl(t,Ls,Ds,Ns,oa)?(la.crossVectors(Di,Ni),t=[la.x,la.y,la.z],zl(t,Ls,Ds,Ns,oa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mi=[new V,new V,new V,new V,new V,new V,new V,new V],$n=new V,aa=new Bi,Ls=new V,Ds=new V,Ns=new V,Di=new V,Ni=new V,ls=new V,pr=new V,oa=new V,la=new V,cs=new V,md=[1,0,0,0,1,0,0,0,1];function zl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){cs.fromArray(i,r);let o=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=e.dot(cs),u=t.dot(cs),h=n.dot(cs);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}var Vt=new V,ca=new Je,gd=0,De=class extends ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ch,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=e!==void 0?Tc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):id(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sd(e,this.array)}};var br=class extends De{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wr=class extends De{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends De{constructor(e,t,n){super(new Float32Array(e),t,n)}},xd=new Bi,mr=new V,kl=new V,ps=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(kl)),this.expandByPoint(mr.copy(e.center).sub(kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vd=0,On=new yt,Vl=new jn,Us=new V,Rn=new Bi,gr=new Bi,ri=new V,ua=new V,ha=new V,zt=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qf(e)?wr:br)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return Vl.lookAt(e),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(ua.addVectors(this.boundingBox.min,Rn.min),ha.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(ua),this.boundingBox.expandByPoint(ha)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(ua.addVectors(Rn.min,gr.min),ha.addVectors(Rn.max,gr.max),Rn.expandByPoint(ua),Rn.expandByPoint(ha)):(Rn.expandByPoint(gr.min),Rn.expandByPoint(gr.max))}Rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ri.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ri));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)ri.fromBufferAttribute(o,u),l&&(Us.fromBufferAttribute(e,u),ri.add(Us)),s=Math.max(s,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new De(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],u=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new V,l[P]=new V;let h=new V,p=new V,d=new V,x=new Je,v=new Je,y=new Je,g=new V,m=new V;function c(P,C,R){u[P]=u[C]=u[R]=1,h.fromBufferAttribute(n,P),p.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),x.fromBufferAttribute(r,P),v.fromBufferAttribute(r,C),y.fromBufferAttribute(r,R),p.sub(h),d.sub(h),v.sub(x),y.sub(x);let N=1/(v.x*y.y-y.x*v.y);isFinite(N)&&(g.copy(p).multiplyScalar(y.y).addScaledVector(d,-v.y).multiplyScalar(N),m.copy(d).multiplyScalar(v.x).addScaledVector(p,-y.x).multiplyScalar(N),o[P].add(g),o[C].add(g),o[R].add(g),l[P].add(m),l[C].add(m),l[R].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,C=b.length;P<C;++P){let R=b[P],N=R.start,L=R.count;for(let U=N,z=Math.min(e.count,N+L);U<z;U+=3)c(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new V,T=new V,S=new V,f=new V;function _(P){S.fromBufferAttribute(s,P),f.copy(S);let C=o[P];M.copy(C),M.sub(S.multiplyScalar(S.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(f.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(f,M).normalize()),T.crossVectors(f,C);let N=T.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,N)}for(let P=0,C=n.count;P<C;++P)u[P]&&_(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new De(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,x=n.count;d<x;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,u=new V,h=new V,p=new V;if(e)for(let d=0,x=e.count;d<x;d+=3){let v=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,y),u.fromBufferAttribute(n,g),o.add(h),l.add(h),u.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let d=0,x=t.count;d<x;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ri.fromBufferAttribute(e,t),ri.normalize(),e.setXYZ(t,ri.x,ri.y,ri.z)}toNonIndexed(){function e(o,l){let u=o.array,h=o.itemSize,p=o.normalized,d=new u.constructor(l.length*h),x=0,v=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?x=l[y]*o.data.stride+o.offset:x=l[y]*h;for(let m=0;m<h;m++)d[v++]=u[x++]}return new De(d,h,p)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let h=0,p=u.length;h<p;h++){let d=u[h],x=e(d,n);l.push(x)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let p=0,d=u.length;p<d;p++){let x=u[p];h.push(x.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],p=r[u];for(let d=0,x=p.length;d<x;d++)h.push(p[d].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gl=new V,_d=new V,yd=new qe,Kn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gl.subVectors(n,t).cross(_d.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Gl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yd.getNormalMatrix(e),s=this.coplanarPoint(Gl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Md=0,zi=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Xr(),this.name="",this.type="Material",this.blending=Zi,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=nc,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=La,this.stencilZFail=La,this.stencilZPass=La,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Si=new V,Hl=new V,fa=new V,da=new V,Tr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hl.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),da.copy(this.origin).sub(Hl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fa),o=da.dot(this.direction),l=-da.dot(fa),u=da.lengthSq(),h=Math.abs(1-a*a),p,d,x,v;if(h>0)if(p=a*l-o,d=a*o-l,v=r*h,p>=0)if(d>=-v)if(d<=v){let y=1/h;p*=y,d*=y,x=p*(p+a*d+2*o)+d*(a*p+d+2*l)+u}else d=r,p=Math.max(0,-(a*d+o)),x=-p*p+d*(d+2*l)+u;else d=-r,p=Math.max(0,-(a*d+o)),x=-p*p+d*(d+2*l)+u;else d<=-v?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),x=-p*p+d*(d+2*l)+u):d<=v?(p=0,d=Math.min(Math.max(-r,-l),r),x=d*(d+2*l)+u):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),x=-p*p+d*(d+2*l)+u);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),x=-p*p+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Hl).addScaledVector(fa,d),x}intersectSphere(e,t){if(e.radius<0)return null;Si.subVectors(e.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,u=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,u=o.y,h=o.z,p=e.x-a.x,d=e.y-a.y,x=e.z-a.z,v=t.x-a.x,y=t.y-a.y,g=t.z-a.z,m=n.x-a.x,c=n.y-a.y,b=n.z-a.z,M=Math.abs(l),T=Math.abs(u),S=Math.abs(h),f,_,P,C,R,N,L,U,z,X,k,G;if(M>=T&&M>=S?(P=l,N=p,z=v,G=m,l>=0?(f=u,_=h,C=d,R=x,L=y,U=g,X=c,k=b):(f=h,_=u,C=x,R=d,L=g,U=y,X=b,k=c)):T>=S?(P=u,N=d,z=y,G=c,u>=0?(f=h,_=l,C=x,R=p,L=g,U=v,X=b,k=m):(f=l,_=h,C=p,R=x,L=v,U=g,X=m,k=b)):(P=h,N=x,z=g,G=b,h>=0?(f=l,_=u,C=p,R=d,L=v,U=y,X=m,k=c):(f=u,_=l,C=d,R=p,L=y,U=v,X=c,k=m)),P===0)return null;let Y=f/P,ee=_/P,ae=1/P,oe=C-Y*N,Ue=R-ee*N,K=L-Y*z,fe=U-ee*z,Se=X-Y*G,Pe=k-ee*G,ue=Se*fe-Pe*K,Ne=oe*Pe-Ue*Se,J=K*Ue-fe*oe;if(s){if(ue<0||Ne<0||J<0)return null}else if((ue<0||Ne<0||J<0)&&(ue>0||Ne>0||J>0))return null;let Ee=ue+Ne+J;if(Ee===0)return null;let Be=ae*(ue*N+Ne*z+J*G);return(Ee>0?Be<0:Be>0)?null:this.at(Be/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ki=class extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Du=new yt,us=new Tr,pa=new ps,Nu=new V,ma=new V,ga=new V,xa=new V,Uu=new V,Fu=new V,Ou=new V,va=new Je,_a=new Je,ya=new Je,Wl=new xt,Ma=new xt,Bu=new V,Sa=new V,Ge=class extends jn{constructor(e=new zt,t=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ma.setScalar(0);for(let u=0,h=a.length;u<h;u++){let p=l[u];p!==0&&(Wl.fromBufferAttribute(a[u],t),o?Ma.addScaledVector(Wl,p):Ma.addScaledVector(Wl.sub(n),p))}n.add(Ma)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),us.copy(e.ray).recast(e.near),!(pa.containsPoint(us.origin)===!1&&(us.intersectSphere(pa,Nu)===null||us.origin.distanceToSquared(Nu)>(e.far-e.near)**2))&&(Du.copy(r).invert(),us.copy(e.ray).applyMatrix4(Du),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=d.length;v<y;v++){let g=d[v],m=a[g.materialIndex],c=Math.max(g.start,x.start),b=Math.min(o.count,Math.min(g.start+g.count,x.start+x.count));for(let M=c,T=b;M<T;M+=3){let S=o.getX(M),f=o.getX(M+1),_=o.getX(M+2);s=ba(this,m,e,n,u,h,p,S,f,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,x.start),y=Math.min(o.count,x.start+x.count);for(let g=v,m=y;g<m;g+=3){let c=o.getX(g),b=o.getX(g+1),M=o.getX(g+2);s=ba(this,a,e,n,u,h,p,c,b,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,y=d.length;v<y;v++){let g=d[v],m=a[g.materialIndex],c=Math.max(g.start,x.start),b=Math.min(l.count,Math.min(g.start+g.count,x.start+x.count));for(let M=c,T=b;M<T;M+=3){let S=M,f=M+1,_=M+2;s=ba(this,m,e,n,u,h,p,S,f,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,x.start),y=Math.min(l.count,x.start+x.count);for(let g=v,m=y;g<m;g+=3){let c=g,b=g+1,M=g+2;s=ba(this,a,e,n,u,h,p,c,b,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Sd(i,e,t,n,s,r,a,o){let l;if(e.side===tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Qn,o),l===null)return null;Sa.copy(o),Sa.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Sa);return u<t.near||u>t.far?null:{distance:u,point:Sa.clone(),object:i}}function ba(i,e,t,n,s,r,a,o,l,u){i.getVertexAttribute("position",o,ma),i.getVertexAttribute("position",l,ga),i.getVertexAttribute("position",u,xa);let h=Sd(i,e,t,n,ma,ga,xa,Bu);if(h){let p=new V;Sr.getBarycoord(Bu,ma,ga,xa,p),s&&(i.getVertexAttribute("uv",o,va),i.getVertexAttribute("uv",l,_a),i.getVertexAttribute("uv",u,ya),h.uv=new Je().addScaledVector(va,p.x).addScaledVector(_a,p.y).addScaledVector(ya,p.z)),r&&(i.getVertexAttribute("uv1",o,va),i.getVertexAttribute("uv1",l,_a),i.getVertexAttribute("uv1",u,ya),h.uv1=new Je().addScaledVector(va,p.x).addScaledVector(_a,p.y).addScaledVector(ya,p.z)),a&&(i.getVertexAttribute("normal",o,Uu),i.getVertexAttribute("normal",l,Fu),i.getVertexAttribute("normal",u,Ou),h.normal=new V().addScaledVector(Uu,p.x).addScaledVector(Fu,p.y).addScaledVector(Ou,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new V,materialIndex:0};Sr.getNormal(ma,ga,xa,d.normal),h.face=d,h.barycoord=p}return h}var Vi=class extends un{constructor(e=null,t=1,n=1,s,r,a,o,l,u=Ut,h=Ut,p,d){super(null,a,o,l,u,h,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vt=class extends De{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var hs=new ps,bd=new Je(.5,.5),wa=new V,ms=class{constructor(e=new Kn,t=new Kn,n=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],u=r[3],h=r[4],p=r[5],d=r[6],x=r[7],v=r[8],y=r[9],g=r[10],m=r[11],c=r[12],b=r[13],M=r[14],T=r[15];if(s[0].setComponents(u-a,x-h,m-v,T-c).normalize(),s[1].setComponents(u+a,x+h,m+v,T+c).normalize(),s[2].setComponents(u+o,x+p,m+y,T+b).normalize(),s[3].setComponents(u-o,x-p,m-y,T-b).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(u-l,x-d,m-g,T-M).normalize();else if(s[4].setComponents(u-l,x-d,m-g,T-M).normalize(),t===zn)s[5].setComponents(u+l,x+d,m+g,T+M).normalize();else if(t===yr)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){hs.center.set(0,0,0);let t=bd.distanceTo(e.center);return hs.radius=.7071067811865476+t,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wa.x=s.normal.x>0?e.max.x:e.min.x,wa.y=s.normal.y>0?e.max.y:e.min.y,wa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zu=new yt,Ya=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ms),n[s].setFromProjectionMatrix(zu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ms),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ys=class extends zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Za=new V,Ja=new V,ku=new yt,xr=new Tr,Ta=new ps,ql=new V,Vu=new V,$a=class extends jn{constructor(e=new zt,t=new Ys){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Za.fromBufferAttribute(t,s-1),Ja.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Za.distanceTo(Ja);e.setAttribute("lineDistance",new Mt(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,e.ray.intersectsSphere(Ta)===!1)return;ku.copy(s).invert(),xr.copy(e.ray).applyMatrix4(ku);let o=r/s.getMaxScaleOnAxis(),l=o*o,u=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let x=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let y=x,g=v-1;y<g;y+=u){let m=h.getX(y),c=h.getX(y+1),b=Aa(this,e,xr,l,m,c,y);b&&t.push(b)}if(this.isLineLoop){let y=h.getX(v-1),g=h.getX(x),m=Aa(this,e,xr,l,y,g,v-1);m&&t.push(m)}}else{let x=Math.max(0,a.start),v=Math.min(d.count,a.start+a.count);for(let y=x,g=v-1;y<g;y+=u){let m=Aa(this,e,xr,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=Aa(this,e,xr,l,v-1,x,v-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Aa(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Za.fromBufferAttribute(o,s),Ja.fromBufferAttribute(o,r),t.distanceSqToSegment(Za,Ja,ql,Vu)>n)return;ql.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(ql);if(!(u<e.near||u>e.far))return{distance:u,point:Vu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Gu=new V,Hu=new V,Ar=class extends $a{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Gu.fromBufferAttribute(t,s),Hu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gu.distanceTo(Hu);e.setAttribute("lineDistance",new Mt(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Er=class extends un{constructor(e=[],t=Ai,n,s,r,a,o,l,u,h){super(e,t,n,s,r,a,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cr=class extends un{constructor(e,t,n,s,r,a,o,l,u){super(e,t,n,s,r,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ti=class extends un{constructor(e,t,n=ei,s,r,a,o=Ut,l=Ut,u,h=li,p=1){if(h!==li&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,a,o,l,h,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rr=class extends Ti{constructor(e,t=ei,n=Ai,s,r,a=Ut,o=Ut,l,u=li){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pr=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gi=class i extends zt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],p=[],d=0,x=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(p,2));function v(y,g,m,c,b,M,T,S,f,_,P){let C=M/f,R=T/_,N=M/2,L=T/2,U=S/2,z=f+1,X=_+1,k=0,G=0,Y=new V;for(let ee=0;ee<X;ee++){let ae=ee*R-L;for(let oe=0;oe<z;oe++){let Ue=oe*C-N;Y[y]=Ue*c,Y[g]=ae*b,Y[m]=U,u.push(Y.x,Y.y,Y.z),Y[y]=0,Y[g]=0,Y[m]=S>0?1:-1,h.push(Y.x,Y.y,Y.z),p.push(oe/f),p.push(1-ee/_),k+=1}}for(let ee=0;ee<_;ee++)for(let ae=0;ae<f;ae++){let oe=d+ae+z*ee,Ue=d+ae+z*(ee+1),K=d+(ae+1)+z*(ee+1),fe=d+(ae+1)+z*ee;l.push(oe,Ue,fe),l.push(Ue,K,fe),G+=6}o.addGroup(x,G,P),x+=G,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ir=class i extends zt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],u=new V,h=new Je;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let x=n+p/t*s;u.x=e*Math.cos(x),u.y=e*Math.sin(x),a.push(u.x,u.y,u.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(o,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bn=class i extends zt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],x=[],v=0,y=[],g=n/2,m=0;c(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Mt(p,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(x,2));function c(){let M=new V,T=new V,S=0,f=(t-e)/n;for(let _=0;_<=r;_++){let P=[],C=_/r,R=C*(t-e)+e;for(let N=0;N<=s;N++){let L=N/s,U=L*l+o,z=Math.sin(U),X=Math.cos(U);T.x=R*z,T.y=-C*n+g,T.z=R*X,p.push(T.x,T.y,T.z),M.set(z,f,X).normalize(),d.push(M.x,M.y,M.z),x.push(L,1-C),P.push(v++)}y.push(P)}for(let _=0;_<s;_++)for(let P=0;P<r;P++){let C=y[P][_],R=y[P+1][_],N=y[P+1][_+1],L=y[P][_+1];(e>0||P!==0)&&(h.push(C,R,L),S+=3),(t>0||P!==r-1)&&(h.push(R,N,L),S+=3)}u.addGroup(m,S,0),m+=S}function b(M){let T=v,S=new Je,f=new V,_=0,P=M===!0?e:t,C=M===!0?1:-1;for(let N=1;N<=s;N++)p.push(0,g*C,0),d.push(0,C,0),x.push(.5,.5),v++;let R=v;for(let N=0;N<=s;N++){let U=N/s*l+o,z=Math.cos(U),X=Math.sin(U);f.x=P*X,f.y=g*C,f.z=P*z,p.push(f.x,f.y,f.z),d.push(0,C,0),S.x=z*.5+.5,S.y=X*.5*C+.5,x.push(S.x,S.y),v++}for(let N=0;N<s;N++){let L=T+N,U=R+N;M===!0?h.push(U,U+1,L):h.push(U+1,U,L),_+=3}u.addGroup(m,_,M===!0?1:2),m+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var hn=class i extends zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),u=o+1,h=l+1,p=e/o,d=t/l,x=[],v=[],y=[],g=[];for(let m=0;m<h;m++){let c=m*d-a;for(let b=0;b<u;b++){let M=b*p-r;v.push(M,-c,0),y.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let c=0;c<o;c++){let b=c+u*m,M=c+u*(m+1),T=c+1+u*(m+1),S=c+1+u*m;x.push(b,M,S),x.push(M,T,S)}this.setIndex(x),this.setAttribute("position",new Mt(v,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Lr=class i extends zt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],u=[],h=[],p=e,d=(t-e)/s,x=new V,v=new Je;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let m=r+g/n*a;x.x=p*Math.cos(m),x.y=p*Math.sin(m),l.push(x.x,x.y,x.z),u.push(0,0,1),v.x=(x.x/t+1)/2,v.y=(x.y/t+1)/2,h.push(v.x,v.y)}p+=d}for(let y=0;y<s;y++){let g=y*(n+1);for(let m=0;m<n;m++){let c=m+g,b=c,M=c+n+1,T=c+n+2,S=c+1;o.push(b,M,S),o.push(M,T,S)}}this.setIndex(o),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Zs=class i extends zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),u=0,h=[],p=new V,d=new V,x=[],v=[],y=[],g=[];for(let m=0;m<=n;m++){let c=[],b=m/n,M=a+b*o,T=e*Math.cos(M),S=Math.sqrt(e*e-T*T),f=0;m===0&&a===0?f=.5/t:m===n&&l===Math.PI&&(f=-.5/t);for(let _=0;_<=t;_++){let P=_/t,C=s+P*r;p.x=-S*Math.cos(C),p.y=T,p.z=S*Math.sin(C),v.push(p.x,p.y,p.z),d.copy(p).normalize(),y.push(d.x,d.y,d.z),g.push(P+f,1-b),c.push(u++)}h.push(c)}for(let m=0;m<n;m++)for(let c=0;c<t;c++){let b=h[m][c+1],M=h[m][c],T=h[m+1][c],S=h[m+1][c+1];(m!==0||a>0)&&x.push(b,M,S),(m!==n-1||l<Math.PI)&&x.push(M,T,S)}this.setIndex(x),this.setAttribute("position",new Mt(v,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Wu(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Wu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=ys(i[t]);for(let s in n)e[s]=n[s]}return e}function Wu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ac(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Nh={clone:ys,merge:fn},Td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,et=class extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Td,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=wd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(s.value);break;case"v2":this.uniforms[n].value=new Je().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ka=class extends et{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ja=class extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qa=class extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eo=class extends Hi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yl,endingEnd:Yl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zl:r=e,o=2*t-n;break;case Jl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zl:a=e,l=2*n-t;break;case Jl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,x=this._weightNext,v=(n-t)/(s-t),y=v*v,g=y*v,m=-d*g+2*d*y-d*v,c=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*v+1,b=(-1-x)*g+(1.5+x)*y+.5*v,M=x*g-x*y;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+c*a[u+T]+b*a[l+T]+M*a[p+T];return r}},to=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=(n-t)/(s-t),p=1-h;for(let d=0;d!==o;++d)r[d]=a[u+d]*p+a[l+d]*h;return r}},no=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},io=class extends Hi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let v=(n-t)/(s-t),y=1-v;for(let g=0;g!==o;++g)r[g]=a[u+g]*y+a[l+g]*v;return r}let d=o*2,x=e-1;for(let v=0;v!==o;++v){let y=a[u+v],g=a[l+v],m=x*d+v*2,c=p[m],b=p[m+1],M=e*d+v*2,T=h[M],S=h[M+1],f=Cd(n,t,c,T,s);r[v]=Uh(f,y,b,S,g)}return r}};function Uh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ed(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Cd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Uh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ed(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fs(t,this.TimeBufferType),this.values=Fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fs(e.times,Array),values:Fs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ea(e.settings)&&(n.settings={inTangents:Fs(e.settings.inTangents,Array),outTangents:Fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new io(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vr:t=this.InterpolantFactoryMethodDiscrete;break;case Ga:t=this.InterpolantFactoryMethodLinear;break;case Ia:t=this.InterpolantFactoryMethodSmooth;break;case Xl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return Ia;case this.InterpolantFactoryMethodBezier:return Xl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ea(this.settings)&&(qu(this.settings.inTangents,e),qu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ea(this.settings)&&(Xu(this.settings.inTangents,e),Xu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&td(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){Ve("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ia,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=e[o],h=e[o+1];if(u!==h&&(o!==1||u!==e[0]))if(s)l=!0;else{let p=o*n,d=p-n,x=p+n;for(let v=0;v!==n;++v){let y=t[p+v];if(y!==t[d+v]||y!==t[x+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,d=a*n;for(let x=0;x!==n;++x)t[d+x]=t[p+x]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)t[l+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Ga;var Wi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=vr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};so.prototype.ValueTypeName="color";var ro=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};ro.prototype.ValueTypeName="number";var ao=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),u=e*o;for(let h=u+o;u!==h;u+=4)kn.slerpFlat(r,0,a,u-o,a,u,l);return r}},Dr=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ao(this.times,this.values,this.getValueSize(),e)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Pn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=vr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};oo.prototype.ValueTypeName="vector";var Da={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Yu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Yu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Yu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var lo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return u.push(h,p),this},this.removeHandler=function(h){let p=u.indexOf(h);return p!==-1&&u.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=u.length;p<d;p+=2){let x=u[p],v=u[p+1];if(x.global&&(x.lastIndex=0),x.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fh=new lo,Js=class{constructor(e){this.manager=e!==void 0?e:Fh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Js.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=new WeakMap,co=class extends Js{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Da.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let p=Os.get(a);p===void 0&&(p=[],Os.set(a,p)),p.push({onLoad:t,onError:s})}return a}let o=Hs("img");function l(){h(),t&&t(this);let p=Os.get(this)||[];for(let d=0;d<p.length;d++){let x=p[d];x.onLoad&&x.onLoad(this)}Os.delete(this),r.manager.itemEnd(e)}function u(p){h(),s&&s(p),Da.remove(`image:${e}`);let d=Os.get(this)||[];for(let x=0;x<d.length;x++){let v=d[x];v.onError&&v.onError(p)}Os.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Da.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Nr=class extends Js{constructor(e){super(e)}load(e,t,n,s){let r=new un,a=new co(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Ca=new V,Ra=new kn,ai=new V,Ur=class extends jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ca,Ra,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ra,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ca,Ra,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ra,ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ui=new V,Zu=new Je,Ju=new Je,cn=class extends Ur{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ha*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,Zu,Ju),t.subVectors(Ju,Zu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Xi=class extends Ur{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Qt=class extends zt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Bs=-90,zs=1,Yi=class extends jn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Bs,zs,e,t);s.layers=this.layers,this.add(s);let r=new cn(Bs,zs,e,t);r.layers=this.layers,this.add(r);let a=new cn(Bs,zs,e,t);a.layers=this.layers,this.add(a);let o=new cn(Bs,zs,e,t);o.layers=this.layers,this.add(o);let l=new cn(Bs,zs,e,t);l.layers=this.layers,this.add(l);let u=new cn(Bs,zs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let u of t)this.remove(u);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,d,x),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},uo=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ec="\\[\\]\\.:\\/",Rd=new RegExp("["+Ec+"]","g"),Cc="[^"+Ec+"]",Pd="[^"+Ec.replace("\\.","")+"]",Id=/((?:WC+[\/:])*)/.source.replace("WC",Cc),Ld=/(WCOD+)?/.source.replace("WCOD",Pd),Dd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cc),Nd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cc),Ud=new RegExp("^"+Id+Ld+Dd+Nd+"$"),Fd=["material","materials","bones","map"],Pa=["__proto__","constructor","prototype"],$l=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rd,"")}static parseTrackName(e){let t=Ud.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pa.includes(n)||Pa.includes(t.objectIndex)||Pa.includes(s)||Pa.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=$l;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nv=new Float32Array(1);var Nc=class Nc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Nc.prototype.isMatrix2=!0;var Kl=Nc;var bi=Od();function Od(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let u=l-127;u<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):u<-14?(n[l]=1024>>-u-14,n[l|256]=1024>>-u-14|32768,s[l]=-u-1,s[l|256]=-u-1):u<=15?(n[l]=u+15<<10,n[l|256]=u+15<<10|32768,s[l]=13,s[l|256]=13):u<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let u=l<<13,h=0;for(;(u&8388608)===0;)u<<=1,h-=8388608;u&=-8388609,h+=947912704,r[l]=u|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Bd(i){Math.abs(i)>65504&&Oe("DataUtils.toHalfFloat(): Value out of range."),i=nt(i,-65504,65504),bi.floatView[0]=i;let e=bi.uint32View[0],t=e>>23&511;return bi.baseTable[t]+((e&8388607)>>bi.shiftTable[t])}function zd(i){let e=i>>10;return bi.uint32View[0]=bi.mantissaTable[bi.offsetTable[e]+(i&1023)]+bi.exponentTable[e],bi.floatView[0]}var Fr=class{static toHalfFloat(e){return Bd(e)}static fromHalfFloat(e){return zd(e)}};function Rc(i,e,t,n){let s=kd(n);switch(t){case xc:return i*e;case _c:return i*e/s.components*s.byteLength;case xo:return i*e/s.components*s.byteLength;case $i:return i*e*2/s.components*s.byteLength;case vo:return i*e*2/s.components*s.byteLength;case vc:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case _o:return i*e*4/s.components*s.byteLength;case kr:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gr:case Hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:case bo:return Math.max(i,16)*Math.max(e,8)/4;case yo:case So:return Math.max(i,8)*Math.max(e,8)/2;case wo:case To:case Eo:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ao:case Wr:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wo:case qo:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yo:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qr:case Jo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kd(i){switch(i){case yn:case dc:return{byteLength:1,components:1};case Ks:case pc:case nn:return{byteLength:2,components:1};case mo:case go:return{byteLength:2,components:4};case ei:case po:case wn:return{byteLength:4,components:1};case mc:case gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Hd(i){let e=new WeakMap;function t(l,u){let h=l.array,p=l.usage,d=h.byteLength,x=i.createBuffer();i.bindBuffer(u,x),i.bufferData(u,h,p),l.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,u,h){let p=u.array,d=u.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,p);else{d.sort(s);let x=0;for(let v=1;v<d.length;v++){let y=d[x],g=d[v];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++x,d[x]=g)}d.length=x+1;for(let v=0,y=d.length;v<y;v++){let g=d[v];i.bufferSubData(h,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(l,u){return l.start-u.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=e.get(l);u&&(i.deleteBuffer(u.buffer),e.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,u),h.version=l.version}}return{get:r,remove:a,update:o}}var Wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$d=`#ifdef USE_AOMAP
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
#endif`,Kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jd=`#ifdef USE_BATCHING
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
#endif`,Qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ip=`#ifdef USE_IRIDESCENCE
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
#endif`,sp=`#ifdef USE_BUMPMAP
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dp=`#define PI 3.141592653589793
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
} // validated`,pp=`vec3 transformedNormal = objectNormal;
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
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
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
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Up=`#ifdef USE_ANISOTROPY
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
#endif`,Fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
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
#endif`,Vp=`uniform sampler2D dfgLUT;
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
}`,Gp=`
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qp=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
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
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fm=`#ifdef USE_NORMALMAP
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
#endif`,dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cm=`float getShadowMask() {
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
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform float backgroundBlurriness;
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Km=`#define DISTANCE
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
}`,jm=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#define LAMBERT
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
}`,a0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,u0=`#define NORMAL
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
}`,h0=`#define PHONG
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
}`,f0=`#define PHONG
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
}`,d0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,x0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,y0=`uniform vec3 color;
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
}`,M0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Wd,alphahash_pars_fragment:qd,alphamap_fragment:Xd,alphamap_pars_fragment:Yd,alphatest_fragment:Zd,alphatest_pars_fragment:Jd,aomap_fragment:$d,aomap_pars_fragment:Kd,batching_pars_vertex:jd,batching_vertex:Qd,begin_vertex:ep,beginnormal_vertex:tp,bsdfs:np,iridescence_fragment:ip,bumpmap_pars_fragment:sp,clipping_planes_fragment:rp,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:op,clipping_planes_vertex:lp,color_fragment:cp,color_pars_fragment:up,color_pars_vertex:hp,color_vertex:fp,common:dp,defaultnormal_vertex:pp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:xp,emissivemap_pars_fragment:vp,colorspace_fragment:_p,colorspace_pars_fragment:yp,envmap_fragment:Mp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:bp,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Up,envmap_vertex:Tp,fog_vertex:Ap,fog_pars_vertex:Ep,fog_fragment:Cp,fog_pars_fragment:Rp,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Dp,lights_pars_begin:Np,lights_toon_fragment:Fp,lights_toon_pars_fragment:Op,lights_phong_fragment:Bp,lights_phong_pars_fragment:zp,lights_physical_fragment:kp,lights_physical_pars_fragment:Vp,lights_fragment_begin:Gp,lights_fragment_maps:Hp,lights_fragment_end:Wp,lightprobes_pars_fragment:qp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:Zp,logdepthbuf_vertex:Jp,map_fragment:$p,map_pars_fragment:Kp,map_particle_fragment:jp,map_particle_pars_fragment:Qp,metalnessmap_fragment:em,metalnessmap_pars_fragment:tm,morphinstance_vertex:nm,morphcolor_vertex:im,morphnormal_vertex:sm,morphtarget_pars_vertex:rm,morphtarget_vertex:am,normal_fragment_begin:om,normal_fragment_maps:lm,normal_pars_fragment:cm,normal_pars_vertex:um,normal_vertex:hm,normalmap_pars_fragment:fm,clearcoat_normal_fragment_begin:dm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:xm,packing:vm,premultiplied_alpha_fragment:_m,project_vertex:ym,dithering_fragment:Mm,dithering_pars_fragment:Sm,roughnessmap_fragment:bm,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Tm,shadowmap_pars_vertex:Am,shadowmap_vertex:Em,shadowmask_pars_fragment:Cm,skinbase_vertex:Rm,skinning_pars_vertex:Pm,skinning_vertex:Im,skinnormal_vertex:Lm,specularmap_fragment:Dm,specularmap_pars_fragment:Nm,tonemapping_fragment:Um,tonemapping_pars_fragment:Fm,transmission_fragment:Om,transmission_pars_fragment:Bm,uv_pars_fragment:zm,uv_pars_vertex:km,uv_vertex:Vm,worldpos_vertex:Gm,background_vert:Hm,background_frag:Wm,backgroundCube_vert:qm,backgroundCube_frag:Xm,cube_vert:Ym,cube_frag:Zm,depth_vert:Jm,depth_frag:$m,distance_vert:Km,distance_frag:jm,equirect_vert:Qm,equirect_frag:e0,linedashed_vert:t0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:s0,meshlambert_vert:r0,meshlambert_frag:a0,meshmatcap_vert:o0,meshmatcap_frag:l0,meshnormal_vert:c0,meshnormal_frag:u0,meshphong_vert:h0,meshphong_frag:f0,meshphysical_vert:d0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:x0,points_frag:v0,shadow_vert:_0,shadow_frag:y0,sprite_vert:M0,sprite_frag:S0},Ms=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Er(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gi(5,5,5),r=new et({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:gs});r.uniforms.tEquirect.value=t;let a=new Ge(s,r),o=t.minFilter;return t.minFilter===Gn&&(t.minFilter=Lt),new Yi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Qo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Yi(1,10,null),this._boxMesh=new Ge(new Gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ai||e.mapping===Ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Oh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function el(i,e,t){return new Ms(i,{minFilter:Gn,generateMipmaps:e,type:nn,colorSpace:fs,depthBuffer:t})}function Qs(i,e,t){return new et({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:tn,blending:gs,depthTest:!1,depthWrite:!1})}function Oh(i){return Qs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bh(i){return Qs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var b0=256,zh=256,w0=512,Oc=class{constructor(e){this._cubeMapGenerator=new Qo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max($o(6/r),16),b0),o=Math.min(2*a,zh),l=2/o,u=2/a,h=Math.max(Math.sqrt(Math.max(r*r-u*u/3-l*l/6,0)),.25*u);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=el(a,!1,!1),n.texture.minFilter=Lt);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=T0());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(p.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ai||e.mapping===Ji?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max($o(s),zh),w0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=el(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function T0(){return Qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ye={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},fi={basic:{uniforms:fn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:fn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:fn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:fn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:fn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new We(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:fn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:fn([ye.points,ye.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:fn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:fn([ye.common,ye.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:fn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:fn([ye.sprite,ye.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:fn([ye.common,ye.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:fn([ye.lights,ye.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};fi.physical={uniforms:fn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Ko={r:0,b:0,g:0},A0=new yt,af=new qe;af.set(-1,0,0,0,1,0,0,0,1);function E0(i,e,t,n,s,r){let a=new We(0),o=s===!0?0:1,l,u,h=null,p=0,d=null,x=new WeakMap,v=null;function y(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let f=S.mapping;(f===Ai||f===Ji||f===Br||f===zr)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(T):S=e.get(S)}return S}function g(T){let S=T.background,f=x.get(T);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},x.set(T,f));let _=T.backgroundBlurriness;if(f.texture!==S||f.version!==S.pmremVersion||f.blurriness!==_){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;v===null&&(v=new Oc(i)),f.renderTarget=v.fromTexture(S,_,f.renderTarget),f.texture!==S&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),S.addEventListener("dispose",f.onTextureDispose),f.texture=S),f.version=S.pmremVersion,f.blurriness=_}return f.renderTarget.texture}function m(T){let S=!1,f=y(T);f===null?b(a,o):f&&f.isColor&&(b(f,1),S=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function c(T,S){let f=y(S);f&&f.isCubeTexture?(u===void 0&&(u=new Ge(new Gi(1,1,1),new et({name:"BackgroundCubeMaterial",uniforms:ys(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=f,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(S.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(af),u.material.toneMapped=st.getTransfer(f.colorSpace)!==pt,(h!==f||p!==f.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=f,p=f.version,d=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new Ge(new hn(2,2),new et({name:"BackgroundMaterial",uniforms:ys(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=st.getTransfer(f.colorSpace)!==pt,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||p!==f.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=f,p=f.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,S){T.getRGB(Ko,Ac(i)),t.buffers.color.setClear(Ko.r,Ko.g,Ko.b,S,r)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,b(a,o)},render:m,addToRenderList:c,dispose:M}}function C0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(R,N,L,U,z){let X=!1,k=p(R,U,L,N);r!==k&&(r=k,u(r.object)),X=x(R,U,L,z),X&&v(R,U,L,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(R,N,L,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function u(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function p(R,N,L,U){let z=U.wireframe===!0,X=n[N.id];X===void 0&&(X={},n[N.id]=X);let k=R.isInstancedMesh===!0?R.id:0,G=X[k];G===void 0&&(G={},X[k]=G);let Y=G[L.id];Y===void 0&&(Y={},G[L.id]=Y);let ee=Y[z];return ee===void 0&&(ee=d(l()),Y[z]=ee),ee}function d(R){let N=[],L=[],U=[];for(let z=0;z<t;z++)N[z]=0,L[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:U,object:R,attributes:{},index:null}}function x(R,N,L,U){let z=r.attributes,X=N.attributes,k=0,G=L.getAttributes();for(let Y in G)if(G[Y].location>=0){let ae=z[Y],oe=X[Y];if(oe===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(oe=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(oe=R.instanceColor)),ae===void 0||ae.attribute!==oe||oe&&ae.data!==oe.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function v(R,N,L,U){let z={},X=N.attributes,k=0,G=L.getAttributes();for(let Y in G)if(G[Y].location>=0){let ae=X[Y];ae===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(ae=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(ae=R.instanceColor));let oe={};oe.attribute=ae,ae&&ae.data&&(oe.data=ae.data),z[Y]=oe,k++}r.attributes=z,r.attributesNum=k,r.index=U}function y(){let R=r.newAttributes;for(let N=0,L=R.length;N<L;N++)R[N]=0}function g(R){m(R,0)}function m(R,N){let L=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;L[R]=1,U[R]===0&&(i.enableVertexAttribArray(R),U[R]=1),z[R]!==N&&(i.vertexAttribDivisor(R,N),z[R]=N)}function c(){let R=r.newAttributes,N=r.enabledAttributes;for(let L=0,U=N.length;L<U;L++)N[L]!==R[L]&&(i.disableVertexAttribArray(L),N[L]=0)}function b(R,N,L,U,z,X,k){k===!0?i.vertexAttribIPointer(R,N,L,z,X):i.vertexAttribPointer(R,N,L,U,z,X)}function M(R,N,L,U){y();let z=U.attributes,X=L.getAttributes(),k=N.defaultAttributeValues;for(let G in X){let Y=X[G];if(Y.location>=0){let ee=z[G];if(ee===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(ee=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(ee=R.instanceColor)),ee!==void 0){let ae=ee.normalized,oe=ee.itemSize,Ue=e.get(ee);if(Ue===void 0)continue;let K=Ue.buffer,fe=Ue.type,Se=Ue.bytesPerElement,Pe=fe===i.INT||fe===i.UNSIGNED_INT||ee.gpuType===po;if(ee.isInterleavedBufferAttribute){let ue=ee.data,Ne=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,J=ee.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Ee=0;Ee<Y.locationSize;Ee++)m(Y.location+Ee,ue.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ee=0;Ee<Y.locationSize;Ee++)g(Y.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ee=0;Ee<Y.locationSize;Ee++)b(Y.location+Ee,oe/Y.locationSize,fe,ae,Ne*Se,(J+oe/Y.locationSize*Ee)*Se,Pe)}else{if(ee.isInstancedBufferAttribute){for(let ue=0;ue<Y.locationSize;ue++)m(Y.location+ue,ee.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ue=0;ue<Y.locationSize;ue++)g(Y.location+ue);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ue=0;ue<Y.locationSize;ue++)b(Y.location+ue,oe/Y.locationSize,fe,ae,oe*Se,oe/Y.locationSize*ue*Se,Pe)}}else if(k!==void 0){let ae=k[G];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(Y.location,ae);break;case 3:i.vertexAttrib3fv(Y.location,ae);break;case 4:i.vertexAttrib4fv(Y.location,ae);break;default:i.vertexAttrib1fv(Y.location,ae)}}}}c()}function T(){P();for(let R in n){let N=n[R];for(let L in N){let U=N[L];for(let z in U){let X=U[z];for(let k in X)h(X[k].object),delete X[k];delete U[z]}}delete n[R]}}function S(R){if(n[R.id]===void 0)return;let N=n[R.id];for(let L in N){let U=N[L];for(let z in U){let X=U[z];for(let k in X)h(X[k].object),delete X[k];delete U[z]}}delete n[R.id]}function f(R){for(let N in n){let L=n[N];for(let U in L){let z=L[U];if(z[R.id]===void 0)continue;let X=z[R.id];for(let k in X)h(X[k].object),delete X[k];delete z[R.id]}}}function _(R){for(let N in n){let L=n[N],U=R.isInstancedMesh===!0?R.id:0,z=L[U];if(z!==void 0){for(let X in z){let k=z[X];for(let G in k)h(k[G].object),delete k[G];delete z[X]}delete L[U],Object.keys(L).length===0&&delete n[N]}}}function P(){C(),a=!0,r!==s&&(r=s,u(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:g,disableUnusedAttributes:c}}function R0(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let x=0;x<h;x++)d+=u[x];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function P0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Mn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let _=f===nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==yn&&f!==wn&&!_&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(Oe("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),c=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:c,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:S}}function I0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Kn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let x=p.length!==0||d||n!==0||s;return s=d,n=p.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,x){let v=p.clippingPlanes,y=p.clipIntersection,g=p.clipShadows,m=i.get(p);if(!s||v===null||v.length===0||r&&!g)r?h(null):u();else{let c=r?0:n,b=c*4,M=m.clippingState||null;l.value=M,M=h(v,d,b,x);for(let T=0;T!==b;++T)M[T]=t[T];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=c}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,d,x,v){let y=p!==null?p.length:0,g=null;if(y!==0){if(g=l.value,v!==!0||g===null){let m=x+y*4,c=d.matrixWorldInverse;o.getNormalMatrix(c),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,M=x;b!==y;++b,M+=4)a.copy(p[b]).applyMatrix4(c,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var kh=256,L0=3,D0=20,of=256,lf=16,N0=3,U0=new V,F0=new We,tl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=U0}=r,l=this._renderer;this._setSize(a);let u=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,x=l.autoClearDepth,v=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(F0));let g=new Yi(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=x,l.autoClearStencil=v,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kh,$o(e))}_fromTexture(e,t){e.mapping===Ai||e.mapping===Ji?this._setSize(e.image.length===0?kh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=el(e,!1,!1),n=Math.log2(e)-L0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=el(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=O0(),this._integrationMaterial=B0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/lf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-N0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(of*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=z0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function O0(){return Qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${of}u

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
	`)}function B0(){return Qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lf}},`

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
	`)}function z0(){return Qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${D0}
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
	`)}function k0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,x=!1){return d==null?null:x?a(d):r(d)}function r(d){if(d&&d.isTexture){let x=d.mapping;if(x===Br||x===zr)if(e.has(d)){let v=e.get(d).texture;return o(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let y=new Ms(v.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",u),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let x=d.mapping,v=x===Br||x===zr,y=x===Ai||x===Ji;if(v||y){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new tl(i)),g=v?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let c=d.image;return v&&c&&c.height>0||y&&c&&l(c)?(n===null&&(n=new tl(i)),g=v?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,x){return x===Br?d.mapping=Ai:x===zr&&(d.mapping=Ji),d}function l(d){let x=0,v=6;for(let y=0;y<v;y++)d[y]!==void 0&&x++;return x===v}function u(d){let x=d.target;x.removeEventListener("dispose",u);let v=e.get(x);v!==void 0&&(e.delete(x),v.dispose())}function h(d){let x=d.target;x.removeEventListener("dispose",h);let v=t.get(x);v!==void 0&&(t.delete(x),v.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function V0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&oi("WebGLRenderer: "+n+" extension not supported."),s}}}function G0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let y=r.get(v);y&&(e.remove(y),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function u(v,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(v){let y=v.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function p(v){let y=v.index,g=v.attributes.position,m=0;if(g===void 0)return;let c=y!==null?y.count:g.count-1,b=g.count>=65535?wr:br,M=new b(Math.ceil(c/3)*6,1),T=M.array;if(y!==null){let f=y.array;m=y.version;for(let _=0,P=0;_<c;_+=3){let C=f[_+0],R=f[_+1],N=f[_+2];T[P++]=C,T[P++]=R,T[P++]=R,T[P++]=N,T[P++]=N,T[P++]=C}}else{m=g.version;for(let f=0,_=0;f<c;f+=3){let P=f+0,C=f+1,R=f+2;T[_++]=P,T[_++]=C,T[_++]=C,T[_++]=R,T[_++]=R,T[_++]=P}}M.version=m;let S=r.get(v);S&&e.remove(S),r.set(v,M)}function d(v){let y=r.get(v);if(y){let g=v.index;g!==null&&y.version<g.version&&p(v)}else p(v);return r.get(v)}function x(){for(let v in s){let y=s[v].deref();y!==void 0&&l(y)}}return{get:u,update:h,getWireframeAttribute:d,dispose:x}}function H0(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),t.update(d,n,1)}function u(p,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,p*a,x),t.update(d,n,x))}function h(p,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,x);let y=0;for(let g=0;g<x;g++)y+=d[g];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function W0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function q0(i,e,t){let n=new WeakMap,s=new xt;function r(a,o,l){let u=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==p){let P=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let x=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],c=o.morphAttributes.color||[],b=0;x===!0&&(b=1),v===!0&&(b=2),y===!0&&(b=3);let M=o.attributes.position.count*b,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*T*4*p),f=new ds(S,M,T,p);f.type=wn,f.needsUpdate=!0;let _=b*4;for(let C=0;C<p;C++){let R=g[C],N=m[C],L=c[C],U=M*T*4*C;for(let z=0;z<R.count;z++){let X=z*_;x===!0&&(s.fromBufferAttribute(R,z),S[U+X+0]=s.x,S[U+X+1]=s.y,S[U+X+2]=s.z,S[U+X+3]=0),v===!0&&(s.fromBufferAttribute(N,z),S[U+X+4]=s.x,S[U+X+5]=s.y,S[U+X+6]=s.z,S[U+X+7]=0),y===!0&&(s.fromBufferAttribute(L,z),S[U+X+8]=s.x,S[U+X+9]=s.y,S[U+X+10]=s.z,S[U+X+11]=L.itemSize===4?s.w:1)}}d={count:p,texture:f,size:new Je(M,T)},n.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let y=0;y<u.length;y++)x+=u[y];let v=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function X0(i,e,t,n,s){let r=new WeakMap;function a(u){let h=s.render.frame,p=u.geometry,d=e.get(u,p);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==h&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){let x=u.skeleton;r.get(x)!==h&&(x.update(),r.set(x,h))}return d}function o(){r=new WeakMap}function l(u){let h=u.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Y0={[sc]:"LINEAR_TONE_MAPPING",[rc]:"REINHARD_TONE_MAPPING",[ac]:"CINEON_TONE_MAPPING",[oc]:"ACES_FILMIC_TONE_MAPPING",[cc]:"AGX_TONE_MAPPING",[uc]:"NEUTRAL_TONE_MAPPING",[lc]:"CUSTOM_TONE_MAPPING"};function Z0(i,e,t,n,s,r){let a=new Xt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,h=new zt;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let p=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ge(h,p),x=new Xi(-1,1,1,-1,0,1),v=null,y=null,g=!1,m,c=null,b=[],M=!1,T=performance.now();this.setSize=function(S,f){a.setSize(S,f),o!==null&&o.setSize(S,f),l!==null&&l.setSize(S,f);for(let _=0;_<b.length;_++){let P=b[_];P.setSize&&P.setSize(S,f)}},this.setEffects=function(S){b=S,M=b.length>0&&b[0].isRenderPass===!0;let f=a.width,_=a.height;b.length>0&&o===null&&(o=new Xt(f,_,{type:nn,depthBuffer:!1,stencilBuffer:!1}),l=new Xt(f,_,{type:nn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&b.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&u===null&&(u=new Ti(f,_),r===!0&&(u.format=ui,u.type=_s)),a.dispose(),a.depthTexture=P?u:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<b.length;C++){let R=b[C];R.setSize&&R.setSize(f,_),P&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(S,f){if(g||S.toneMapping===Vn&&b.length===0)return!1;if(c=f,f!==null){let _=f.width,P=f.height;(a.width!==_||a.height!==P)&&this.setSize(_,P)}return M===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Vn,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,g=!0;let f=performance.now(),_=(f-T)/1e3;T=f;let P=a,C=o;for(let R=0;R<b.length;R++){let N=b[R];N.enabled!==!1&&(N.render(S,C,P,_),N.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(v!==S.outputColorSpace||y!==S.toneMapping){v=S.outputColorSpace,y=S.toneMapping,p.defines={},st.getTransfer(v)===pt&&(p.defines.SRGB_TRANSFER="");let R=Y0[y];R&&(p.defines[R]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(c),S.render(d,x),c=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),h.dispose(),p.dispose()}}var cf=new un,uf=new Ti(1,1),hf=new Rr(1),ff=new ds,df=new Xa,pf=new Er,Vh=[],Gh=[],Hh=new Float32Array(16),Wh=new Float32Array(9),qh=new Float32Array(4);function er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vh[s];if(r===void 0&&(r=new Float32Array(s),Vh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function il(i,e){let t=Gh[e];t===void 0&&(t=new Int32Array(e),Gh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function J0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function Q0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;qh.set(n),i.uniformMatrix2fv(this.addr,!1,qh),Zt(t,n)}}function eg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Wh.set(n),i.uniformMatrix3fv(this.addr,!1,Wh),Zt(t,n)}}function tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Hh.set(n),i.uniformMatrix4fv(this.addr,!1,Hh),Zt(t,n)}}function ng(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function ag(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function sl(i){return i.version===0&&(i.compareFunction=bc,i.needsUpdate=!0),i}function ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sl(uf):r=cf,t.setTexture2D(e||r,s)}function hg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||df,s)}function fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sl(hf):r=pf,t.setTextureCube(e||r,s)}function dg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ff,s)}function pg(i){switch(i){case 5126:return J0;case 35664:return $0;case 35665:return K0;case 35666:return j0;case 35674:return Q0;case 35675:return eg;case 35676:return tg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return ag;case 36294:return og;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return dg}}function mg(i,e){i.uniform1fv(this.addr,e)}function gg(i,e){let t=er(e,this.size,2);i.uniform2fv(this.addr,t)}function xg(i,e){let t=er(e,this.size,3);i.uniform3fv(this.addr,t)}function vg(i,e){let t=er(e,this.size,4);i.uniform4fv(this.addr,t)}function _g(i,e){let t=er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yg(i,e){let t=er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Mg(i,e){let t=er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Sg(i,e){i.uniform1iv(this.addr,e)}function bg(i,e){i.uniform2iv(this.addr,e)}function wg(i,e){i.uniform3iv(this.addr,e)}function Tg(i,e){i.uniform4iv(this.addr,e)}function Ag(i,e){i.uniform1uiv(this.addr,e)}function Eg(i,e){i.uniform2uiv(this.addr,e)}function Cg(i,e){i.uniform3uiv(this.addr,e)}function Rg(i,e){i.uniform4uiv(this.addr,e)}function Pg(i,e,t){let n=this.cache,s=e.length,r=il(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=sl(uf):a=cf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ig(i,e,t){let n=this.cache,s=e.length,r=il(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||df,r[a])}function Lg(i,e,t){let n=this.cache,s=e.length,r=il(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=sl(hf):a=pf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Dg(i,e,t){let n=this.cache,s=e.length,r=il(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ff,r[a])}function Ng(i){switch(i){case 5126:return mg;case 35664:return gg;case 35665:return xg;case 35666:return vg;case 35674:return _g;case 35675:return yg;case 35676:return Mg;case 5124:case 35670:return Sg;case 35667:case 35671:return bg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Ag;case 36294:return Eg;case 36295:return Cg;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Dg}}var Bc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pg(t.type)}},zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ng(t.type)}},kc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Uc=/(\w+)(\])?(\[|\.)?/g;function Xh(i,e){i.seq.push(e),i.map[e.id]=e}function Ug(i,e,t){let n=i.name,s=n.length;for(Uc.lastIndex=0;;){let r=Uc.exec(n),a=Uc.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){Xh(t,u===void 0?new Bc(o,i,e):new zc(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new kc(o),Xh(t,p)),t=p}}}var js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ug(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Yh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Fg=37297,Og=0;function Bg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zh=new qe;function zg(i){st._getMatrix(Zh,st.workingColorSpace,i);let e=`mat3( ${Zh.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case _r:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Bg(i.getShaderSource(e),o)}else return r}function kg(i,e){let t=zg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vg={[sc]:"Linear",[rc]:"Reinhard",[ac]:"Cineon",[oc]:"ACESFilmic",[cc]:"AgX",[uc]:"Neutral",[lc]:"Custom"};function Gg(i,e){let t=Vg[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jo=new V;function Hg(){st.getLuminanceCoefficients(jo);let i=jo.x.toFixed(4),e=jo.y.toFixed(4),t=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function qg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Xg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Zr(i){return i!==""}function $h(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vc(i){return i.replace(Yg,Zg)}function Zg(i,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vc(t)}var Jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(i){return i.replace(Jg,$g)}function $g(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Kg={[Or]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function jg(i){return Kg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qg={[Ji]:"ENVMAP_MODE_REFRACTION"};function ex(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Qg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tx={[ic]:"ENVMAP_BLENDING_MULTIPLY",[xh]:"ENVMAP_BLENDING_MIX",[vh]:"ENVMAP_BLENDING_ADD"};function nx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":tx[i.combine]||"ENVMAP_BLENDING_NONE"}function ix(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=jg(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ex(t),p=nx(t),d=Wg(t),x=qg(r),v=s.createProgram(),y,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Zr).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Zr).join(`
`),g.length>0&&(g+=`
`)):(y=[Qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),g=[Qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?je.tonemapping_pars_fragment:"",t.toneMapping!==Vn?Gg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,kg("linearToOutputTexel",t.outputColorSpace),Hg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zr).join(`
`)),a=Vc(a),a=$h(a,t),a=Kh(a,t),o=Vc(o),o=$h(o,t),o=Kh(o,t),a=jh(a),o=jh(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===ht?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ht?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let c=m+y+a,b=m+g+o,M=Yh(s,s.VERTEX_SHADER,c),T=Yh(s,s.FRAGMENT_SHADER,b);s.attachShader(v,M),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function S(C){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(T)||"",U=R.trim(),z=N.trim(),X=L.trim(),k=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,M,T);else{let Y=Jh(s,M,"vertex"),ee=Jh(s,T,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+Y+`
`+ee)}else U!==""?Oe("WebGLProgram: Program Info Log:",U):(z===""||X==="")&&(G=!1);G&&(C.diagnostics={runnable:k,programLog:U,vertexShader:{log:z,prefix:y},fragmentShader:{log:X,prefix:g}})}s.deleteShader(M),s.deleteShader(T),f=new js(s,v),_=Xg(s,v)}let f;this.getUniforms=function(){return f===void 0&&S(this),f};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(v,Fg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Og++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=T,this}var sx=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hc(e),t.set(e,n)),n}},Hc=class{constructor(e){this.id=sx++,this.code=e,this.usedTimes=0}};function rx(i){return i===$i||i===Wr||i===qr}function ax(i,e,t,n,s,r){let a=new Mr,o=new Gc,l=new Set,u=[],h=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(f){return l.add(f),f===0?"uv":`uv${f}`}function v(f,_,P,C,R,N){let L=C.fog,U=R.geometry,z=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?C.environment:null,X=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,k=e.get(f.envMap||z,X),G=d[f.type],Y=n.precision;f.precision!==null&&(Y=n.getMaxPrecision(f.precision),Y!==f.precision&&Oe("WebGLProgram.getParameters:",f.precision,"not supported, using",Y,"instead."));let ee=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ae=ee!==void 0?ee.length:0,oe=0;U.morphAttributes.position!==void 0&&(oe=1),U.morphAttributes.normal!==void 0&&(oe=2),U.morphAttributes.color!==void 0&&(oe=3);let Ue,K,fe,Se;if(G){let _e=fi[G];Ue=_e.vertexShader,K=_e.fragmentShader}else{Ue=f.vertexShader,K=f.fragmentShader;let _e=o.getVertexShaderStage(f),Ke=o.getFragmentShaderStage(f);o.update(f,_e,Ke),fe=_e.id,Se=Ke.id}let Pe=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Ne=R.isInstancedMesh===!0,J=R.isBatchedMesh===!0,Ee=!!f.map,Be=!!f.matcap,ct=!!k,Ze=ct&&k.isPMREMTexture===!0,Rt=!!f.aoMap,mt=!!f.lightMap,dt=!!f.bumpMap&&f.wireframe===!1,at=!!f.normalMap,vn=!!f.displacementMap,Ft=!!f.emissiveMap,En=!!f.metalnessMap,Nn=!!f.roughnessMap,Un=f.anisotropy>0,B=f.clearcoat>0,Fn=f.diffuseRoughness>0,Pt=f.dispersion>0,It=f.retroreflectivity>0,de=f.iridescence>0,Wt=f.sheen>0,ze=f.transmission>0,Ye=Un&&!!f.anisotropyMap,I=B&&!!f.clearcoatMap,w=B&&!!f.clearcoatNormalMap,H=B&&!!f.clearcoatRoughnessMap,ie=Fn&&!!f.diffuseRoughnessMap,te=de&&!!f.iridescenceMap,ce=de&&!!f.iridescenceThicknessMap,pe=Wt&&!!f.sheenColorMap,j=Wt&&!!f.sheenRoughnessMap,Q=!!f.specularMap,he=!!f.specularColorMap,be=!!f.specularIntensityMap,D=ze&&!!f.transmissionMap,$=ze&&!!f.thicknessMap,se=!!f.gradientMap,le=!!f.alphaMap,xe=f.alphaTest>0,ve=!!f.alphaHash,ke=!!f.extensions,re=Vn;f.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(re=i.toneMapping);let $e=Ze?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Re={shaderID:G,shaderType:f.type,shaderName:f.name,vertexShader:Ue,fragmentShader:K,defines:f.defines,customVertexShaderID:fe,customFragmentShaderID:Se,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:Y,batching:J,batchingColor:J&&R._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&R.instanceColor!==null,instancingMorph:Ne&&R.morphTexture!==null,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ee,matcap:Be,envMap:ct,envMapMode:ct&&k.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?$e.length-1:null,envMapSize:Ze?$e[0].width:null,aoMap:Rt,lightMap:mt,bumpMap:dt,normalMap:at,displacementMap:vn,emissiveMap:Ft,normalMapObjectSpace:at&&f.normalMapType===Mh,normalMapTangentSpace:at&&f.normalMapType===yc,packedNormalMap:at&&f.normalMapType===yc&&rx(f.normalMap.format),metalnessMap:En,roughnessMap:Nn,anisotropy:Un,anisotropyMap:Ye,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:Fn,diffuseRoughnessMap:ie,dispersion:Pt,retroreflection:It,iridescence:de,iridescenceMap:te,iridescenceThicknessMap:ce,sheen:Wt,sheenColorMap:pe,sheenRoughnessMap:j,specularMap:Q,specularColorMap:he,specularIntensityMap:be,transmission:ze,transmissionMap:D,thicknessMap:$,gradientMap:se,opaque:f.transparent===!1&&f.blending===Zi&&f.alphaToCoverage===!1,alphaMap:le,alphaTest:xe,alphaHash:ve,combine:f.combine,mapUv:Ee&&x(f.map.channel),aoMapUv:Rt&&x(f.aoMap.channel),lightMapUv:mt&&x(f.lightMap.channel),bumpMapUv:dt&&x(f.bumpMap.channel),normalMapUv:at&&x(f.normalMap.channel),displacementMapUv:vn&&x(f.displacementMap.channel),emissiveMapUv:Ft&&x(f.emissiveMap.channel),metalnessMapUv:En&&x(f.metalnessMap.channel),roughnessMapUv:Nn&&x(f.roughnessMap.channel),anisotropyMapUv:Ye&&x(f.anisotropyMap.channel),clearcoatMapUv:I&&x(f.clearcoatMap.channel),clearcoatNormalMapUv:w&&x(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&x(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&x(f.diffuseRoughnessMap.channel),iridescenceMapUv:te&&x(f.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(f.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&x(f.sheenColorMap.channel),sheenRoughnessMapUv:j&&x(f.sheenRoughnessMap.channel),specularMapUv:Q&&x(f.specularMap.channel),specularColorMapUv:he&&x(f.specularColorMap.channel),specularIntensityMapUv:be&&x(f.specularIntensityMap.channel),transmissionMapUv:D&&x(f.transmissionMap.channel),thicknessMapUv:$&&x(f.thicknessMap.channel),alphaMapUv:le&&x(f.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(at||Un),vertexNormals:!!U.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!U.attributes.uv&&(Ee||le),fog:!!L,useFog:f.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||U.attributes.normal===void 0&&at===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ue,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:oe,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Ee&&f.map.isVideoTexture===!0&&st.getTransfer(f.map.colorSpace)===pt,decodeVideoTextureEmissive:Ft&&f.emissiveMap.isVideoTexture===!0&&st.getTransfer(f.emissiveMap.colorSpace)===pt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===At,flipSided:f.side===tn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:ke&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&f.extensions.multiDraw===!0||J)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function y(f){let _=[];if(f.shaderID?_.push(f.shaderID):(_.push(f.customVertexShaderID),_.push(f.customFragmentShaderID)),f.defines!==void 0)for(let P in f.defines)_.push(P),_.push(f.defines[P]);return f.isRawShaderMaterial===!1&&(g(_,f),m(_,f)),_.push(f.customProgramCacheKey),_.join()}function g(f,_){f.push(_.precision),f.push(_.outputColorSpace),f.push(_.envMapMode),f.push(_.envMapPMREM),f.push(_.envMapMaxLod),f.push(_.envMapSize),f.push(_.mapUv),f.push(_.alphaMapUv),f.push(_.lightMapUv),f.push(_.aoMapUv),f.push(_.bumpMapUv),f.push(_.normalMapUv),f.push(_.displacementMapUv),f.push(_.emissiveMapUv),f.push(_.metalnessMapUv),f.push(_.roughnessMapUv),f.push(_.anisotropyMapUv),f.push(_.clearcoatMapUv),f.push(_.clearcoatNormalMapUv),f.push(_.clearcoatRoughnessMapUv),f.push(_.diffuseRoughnessMapUv),f.push(_.iridescenceMapUv),f.push(_.iridescenceThicknessMapUv),f.push(_.sheenColorMapUv),f.push(_.sheenRoughnessMapUv),f.push(_.specularMapUv),f.push(_.specularColorMapUv),f.push(_.specularIntensityMapUv),f.push(_.transmissionMapUv),f.push(_.thicknessMapUv),f.push(_.combine),f.push(_.fogExp2),f.push(_.sizeAttenuation),f.push(_.morphTargetsCount),f.push(_.numSunLights),f.push(_.numDirLights),f.push(_.numPointLights),f.push(_.numSpotLights),f.push(_.numSpotLightMaps),f.push(_.numHemiLights),f.push(_.numRectAreaLights),f.push(_.numSunLightShadows),f.push(_.numDirLightShadows),f.push(_.numPointLightShadows),f.push(_.numSpotLightShadows),f.push(_.numSpotLightShadowsWithMaps),f.push(_.numLightProbeGrids),f.push(_.shadowMapType),f.push(_.toneMapping),f.push(_.numClippingPlanes),f.push(_.numClipIntersection),f.push(_.depthPacking)}function m(f,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function c(f){let _=d[f.type],P;if(_){let C=fi[_];P=Nh.clone(C.uniforms)}else P=f.uniforms;return P}function b(f,_){let P=h.get(_);return P!==void 0?++P.usedTimes:(P=new ix(i,_,f,s),u.push(P),h.set(_,P)),P}function M(f){if(--f.usedTimes===0){let _=u.indexOf(f);u[_]=u[u.length-1],u.pop(),h.delete(f.cacheKey),f.destroy()}}function T(f){o.remove(f)}function S(){o.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:c,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:u,dispose:S}}function ox(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function lx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let x=0;return d.isInstancedMesh&&(x+=2),d.isSkinnedMesh&&(x+=1),x}function o(d,x,v,y,g,m){let c=i[e];return c===void 0?(c={id:d.id,object:d,geometry:x,material:v,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:m},i[e]=c):(c.id=d.id,c.object=d,c.geometry=x,c.material=v,c.materialVariant=a(d),c.groupOrder=y,c.renderOrder=d.renderOrder,c.z=g,c.group=m),e++,c}function l(d,x,v,y,g,m,c){c.reversedDepth===!0&&(g=-g);let b=o(d,x,v,y,g,m);v.transmission>0?n.push(b):v.transparent===!0?s.push(b):t.push(b)}function u(d,x,v,y,g,m){let c=o(d,x,v,y,g,m);v.transmission>0?n.unshift(c):v.transparent===!0?s.unshift(c):t.unshift(c)}function h(d,x){t.length>1&&t.sort(d||lx),n.length>1&&n.sort(x||ef),s.length>1&&s.sort(x||ef)}function p(){for(let d=e,x=i.length;d<x;d++){let v=i[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:u,finish:p,sort:h}}function cx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new tf,i.set(n,[a])):s>=r.length?(a=new tf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new We};break;case"SpotLight":t={position:new V,direction:new V,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fx=0;function dx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function px(i){let e=new ux,t=hx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new yt,a=new yt;function o(u){let h=0,p=0,d=0,x=0,v=0,y=0,g=0,m=0,c=0,b=0,M=0,T=0,S=0,f=0,_=0,P=0;u.sort(dx);for(let R=0,N=u.length;R<N;R++){let L=u[R],U=L.color,z=L.intensity,X=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===$i?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*z,p+=U.g*z,d+=U.b*z;else if(L.isSunLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,ee=t.get(L);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[v]=ee,n.sunShadowMap[v]=k;let ae=Y.getViewportCount();for(let oe=0;oe<ae;oe++)n.sunShadowMatrix[y+oe]=Y.getMatrix(oe),n.sunShadowCascade[y+oe]=Y._cascadeData[oe];y+=ae,v++}n.sun[x]=G,x++}else if(L.isDirectionalLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,ee=t.get(L);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,n.directionalShadow[g]=ee,n.directionalShadowMap[g]=k,n.directionalShadowMatrix[g]=L.shadow.matrix,T++}n.directional[g]=G,g++}else if(L.isSpotLight){let G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(U).multiplyScalar(z),G.distance=X,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[c]=G;let Y=L.shadow;if(L.map&&(n.spotLightMap[_]=L.map,_++,Y.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[c]=Y.matrix,L.castShadow){let ee=t.get(L);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,n.spotShadow[c]=ee,n.spotShadowMap[c]=k,f++}c++}else if(L.isRectAreaLight){let G=e.get(L);G.color.copy(U).multiplyScalar(z),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=G,b++}else if(L.isPointLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let Y=L.shadow,ee=t.get(L);ee.shadowIntensity=Y.intensity,ee.shadowBias=Y.bias,ee.shadowNormalBias=Y.normalBias,ee.shadowRadius=Y.radius,ee.shadowMapSize=Y.mapSize,ee.shadowCameraNear=Y.camera.near,ee.shadowCameraFar=Y.camera.far,n.pointShadow[m]=ee,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=L.shadow.matrix,S++}n.point[m]=G,m++}else if(L.isHemisphereLight){let G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(z),G.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[M]=G,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let C=n.hash;(C.sunLength!==x||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==c||C.rectAreaLength!==b||C.hemiLength!==M||C.numSunShadows!==v||C.numDirectionalShadows!==T||C.numPointShadows!==S||C.numSpotShadows!==f||C.numSpotMaps!==_)&&(n.sun.length=x,n.directional.length=g,n.spot.length=c,n.rectArea.length=b,n.point.length=m,n.hemi.length=M,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+_-P,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=P,C.sunLength=x,C.directionalLength=g,C.pointLength=m,C.spotLength=c,C.rectAreaLength=b,C.hemiLength=M,C.numSunShadows=v,C.numDirectionalShadows=T,C.numPointShadows=S,C.numSpotShadows=f,C.numSpotMaps=_,n.version=fx++)}function l(u,h){let p=0,d=0,x=0,v=0,y=0,g=0,m=h.matrixWorldInverse;for(let c=0,b=u.length;c<b;c++){let M=u[c];if(M.isSunLight){let T=n.sun[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),p++}else if(M.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(M.isSpotLight){let T=n.spot[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),v++}else if(M.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let T=n.point[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),x++}else if(M.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function nf(i){let e=new px(i),t=[],n=[],s=[];function r(p){h.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function u(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function mx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new nf(i),e.set(s,[o])):r>=a.length?(o=new nf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xx=`uniform sampler2D shadow_pass;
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
}`,vx=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],_x=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],sf=new yt,Yr=new V,Fc=new V;function yx(i,e,t){let n=new ms,s=new Je,r=new Je,a=new xt,o=new ja,l=new Qa,u={},h=t.maxTextureSize,p={[Qn]:tn,[tn]:Qn,[At]:At},d=new et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:gx,fragmentShader:xx}),x=d.clone();x.defines.HORIZONTAL_PASS=1;let v=new zt;v.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ge(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let m=this.type;this.render=function(S,f,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===ju&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(gs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=m!==this.type;L&&f.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=S.length;U<z;U++){let X=S[U],k=X.shadow;if(k===void 0){Oe("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let G=k.getFrameExtents();s.multiply(G),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,k.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=Y,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===$s){if(X.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Xt(s.x,s.y,{format:$i,type:nn,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new Ti(s.x,s.y,wn),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=li,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ut,k.map.depthTexture.magFilter=Ut}else X.isPointLight?(k.map=new Ms(s.x),k.map.depthTexture=new Rr(s.x,ei)):(k.map=new Xt(s.x,s.y),k.map.depthTexture=new Ti(s.x,s.y,ei)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=li,this.type===Or?(k.map.depthTexture.compareFunction=Y?Sc:Mc,k.map.depthTexture.minFilter=Lt,k.map.depthTexture.magFilter=Lt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ut,k.map.depthTexture.magFilter=Ut);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let ee=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,_);let ae=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:_.layers;for(let oe=0;oe<ee;oe++){let Ue=k.getCamera(oe);if(X.isPointLight){let K=k.camera,fe=k.matrix,Se=X.distance||K.far;Se!==K.far&&(K.far=Se,K.updateProjectionMatrix()),Yr.setFromMatrixPosition(X.matrixWorld),K.position.copy(Yr),Fc.copy(K.position),Fc.add(vx[oe]),K.up.copy(_x[oe]),K.lookAt(Fc),K.updateMatrixWorld(),fe.makeTranslation(-Yr.x,-Yr.y,-Yr.z),sf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k._frustum.setFromProjectionMatrix(sf,K.coordinateSystem,K.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,oe),i.clear();else{oe===0&&(i.setRenderTarget(k.map),i.clear());let K=k.getViewport(oe);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),N.viewport(a)}n=k.getFrustum(oe),M(f,_,Ue,X,ae,this.type)}k.isPointLightShadow!==!0&&this.type===$s&&c(k,_),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(P,C,R)};function c(S,f){let _=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,x.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,x.needsUpdate=!0),S.mapPass===null?S.mapPass=new Xt(s.x,s.y,{format:$i,type:nn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(f,null,_,d,y,null),x.uniforms.shadow_pass.value=S.mapPass.texture,x.uniforms.resolution.value.set(S.map.width,S.map.height),x.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(f,null,_,x,y,null)}function b(S,f,_,P){let C=null,R=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)C=R;else if(C=_.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let N=C.uuid,L=f.uuid,U=u[N];U===void 0&&(U={},u[N]=U);let z=U[L];z===void 0&&(z=C.clone(),U[L]=z,f.addEventListener("dispose",T)),C=z}if(C.visible=f.visible,C.wireframe=f.wireframe,P===$s?C.side=f.shadowSide!==null?f.shadowSide:f.side:C.side=f.shadowSide!==null?f.shadowSide:p[f.side],C.alphaMap=f.alphaMap,C.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,C.map=f.map,C.clipShadows=f.clipShadows,C.clippingPlanes=f.clippingPlanes,C.clipIntersection=f.clipIntersection,C.displacementMap=f.displacementMap,C.displacementScale=f.displacementScale,C.displacementBias=f.displacementBias,C.wireframeLinewidth=f.wireframeLinewidth,C.linewidth=f.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=i.properties.get(C);N.light=_}return C}function M(S,f,_,P,C,R){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===$s)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let U=e.update(S),z=S.material;if(Array.isArray(z)){let X=U.groups;for(let k=0,G=X.length;k<G;k++){let Y=X[k],ee=z[Y.materialIndex];if(ee&&ee.visible){let ae=b(S,ee,P,R);S.onBeforeShadow(i,S,f,_,U,ae,Y),i.renderBufferDirect(_,null,U,ae,S,Y),S.onAfterShadow(i,S,f,_,U,ae,Y)}}}else if(z.visible){let X=b(S,z,P,R);S.onBeforeShadow(i,S,f,_,U,X,null),i.renderBufferDirect(_,null,U,X,S,null),S.onAfterShadow(i,S,f,_,U,X,null)}}let L=S.children;for(let U=0,z=L.length;U<z;U++)M(L[U],f,_,P,C,R)}function T(S){S.target.removeEventListener("dispose",T);for(let _ in u){let P=u[_],C=S.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function Mx(i,e){function t(){let D=!1,$=new xt,se=null,le=new xt(0,0,0,0);return{setMask:function(xe){se!==xe&&!D&&(i.colorMask(xe,xe,xe,xe),se=xe)},setLocked:function(xe){D=xe},setClear:function(xe,ve,ke,re,$e){$e===!0&&(xe*=re,ve*=re,ke*=re),$.set(xe,ve,ke,re),le.equals($)===!1&&(i.clearColor(xe,ve,ke,re),le.copy($))},reset:function(){D=!1,se=null,le.set(-1,0,0,0)}}}function n(){let D=!1,$=!1,se=null,le=null,xe=null;return{setReversed:function(ve){if($!==ve){let ke=e.get("EXT_clip_control");ve?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),$=ve;let re=xe;xe=null,this.setClear(re)}},getReversed:function(){return $},setTest:function(ve){ve?ue(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(ve){se!==ve&&!D&&(i.depthMask(ve),se=ve)},setFunc:function(ve){if($&&(ve=Lh[ve]),le!==ve){switch(ve){case Na:i.depthFunc(i.NEVER);break;case Ua:i.depthFunc(i.ALWAYS);break;case Fa:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=ve}},setLocked:function(ve){D=ve},setClear:function(ve){xe!==ve&&(xe=ve,$&&(ve=1-ve),i.clearDepth(ve))},reset:function(){D=!1,se=null,le=null,xe=null,$=!1}}}function s(){let D=!1,$=null,se=null,le=null,xe=null,ve=null,ke=null,re=null,$e=null;return{setTest:function(Re){D||(Re?ue(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(Re){$!==Re&&!D&&(i.stencilMask(Re),$=Re)},setFunc:function(Re,_e,Ke){(se!==Re||le!==_e||xe!==Ke)&&(i.stencilFunc(Re,_e,Ke),se=Re,le=_e,xe=Ke)},setOp:function(Re,_e,Ke){(ve!==Re||ke!==_e||re!==Ke)&&(i.stencilOp(Re,_e,Ke),ve=Re,ke=_e,re=Ke)},setLocked:function(Re){D=Re},setClear:function(Re){$e!==Re&&(i.clearStencil(Re),$e=Re)},reset:function(){D=!1,$=null,se=null,le=null,xe=null,ve=null,ke=null,re=null,$e=null}}}let r=new t,a=new n,o=new s,l={},u=new WeakMap,h={},p={},d={},x=new WeakMap,v=[],y=null,g=!1,m=null,c=null,b=null,M=null,T=null,S=null,f=null,_=new We(0,0,0),P=0,C=!1,R=null,N=null,L=null,U=null,z=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,G=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(Y)[1]),k=G>=1):Y.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),k=G>=2);let ee=null,ae={},oe=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),K=new xt().fromArray(oe),fe=new xt().fromArray(Ue);function Se(D,$,se,le){let xe=new Uint8Array(4),ve=i.createTexture();i.bindTexture(D,ve),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<se;ke++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D($+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ve}let Pe={};Pe[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),a.setFunc(Vs),at(!1),vn(jl),ue(i.CULL_FACE),mt(gs);function ue(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ne(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function J(D,$){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[D]===$?!1:(i.bindFramebuffer(D,$),d[D]=$,!0)}function Ee(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function Be(D,$){let se=v,le=!1;if(D){se=x.get($),se===void 0&&(se=[],x.set($,se));let xe=D.textures;if(se.length!==xe.length||se[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,ke=xe.length;ve<ke;ve++)se[ve]=i.COLOR_ATTACHMENT0+ve;se.length=xe.length,le=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,le=!0);le&&i.drawBuffers(se)}function ct(D){return y!==D?(i.useProgram(D),y=D,!0):!1}let Ze={[vs]:i.FUNC_ADD,[eh]:i.FUNC_SUBTRACT,[th]:i.FUNC_REVERSE_SUBTRACT};Ze[nh]=i.MIN,Ze[ih]=i.MAX;let Rt={[sh]:i.ZERO,[rh]:i.ONE,[ah]:i.SRC_COLOR,[tc]:i.SRC_ALPHA,[fh]:i.SRC_ALPHA_SATURATE,[uh]:i.DST_COLOR,[lh]:i.DST_ALPHA,[oh]:i.ONE_MINUS_SRC_COLOR,[nc]:i.ONE_MINUS_SRC_ALPHA,[hh]:i.ONE_MINUS_DST_COLOR,[ch]:i.ONE_MINUS_DST_ALPHA,[dh]:i.CONSTANT_COLOR,[ph]:i.ONE_MINUS_CONSTANT_COLOR,[mh]:i.CONSTANT_ALPHA,[gh]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(D,$,se,le,xe,ve,ke,re,$e,Re){if(D===gs){g===!0&&(Ne(i.BLEND),g=!1);return}if(g===!1&&(ue(i.BLEND),g=!0),D!==Qu){if(D!==m||Re!==C){if((c!==vs||T!==vs)&&(i.blendEquation(i.FUNC_ADD),c=vs,T=vs),Re)switch(D){case Zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFunc(i.ONE,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",D);break}else switch(D){case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ql:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ec:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",D);break}b=null,M=null,S=null,f=null,_.set(0,0,0),P=0,m=D,C=Re}return}xe=xe||$,ve=ve||se,ke=ke||le,($!==c||xe!==T)&&(i.blendEquationSeparate(Ze[$],Ze[xe]),c=$,T=xe),(se!==b||le!==M||ve!==S||ke!==f)&&(i.blendFuncSeparate(Rt[se],Rt[le],Rt[ve],Rt[ke]),b=se,M=le,S=ve,f=ke),(re.equals(_)===!1||$e!==P)&&(i.blendColor(re.r,re.g,re.b,$e),_.copy(re),P=$e),m=D,C=!1}function dt(D,$){D.side===At?Ne(i.CULL_FACE):ue(i.CULL_FACE);let se=D.side===tn;$&&(se=!se),at(se),D.blending===Zi&&D.transparent===!1?mt(gs):mt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let le=D.stencilWrite;o.setTest(le),le&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),En(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(D){R!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),R=D)}function vn(D){D!==$u?(ue(i.CULL_FACE),D!==N&&(D===jl?i.cullFace(i.BACK):D===Ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),N=D}function Ft(D){D!==L&&(k&&i.lineWidth(D),L=D)}function En(D,$,se){D?(ue(i.POLYGON_OFFSET_FILL),(U!==$||z!==se)&&(U=$,z=se,a.getReversed()&&($=-$,se=-se),i.polygonOffset($,se))):Ne(i.POLYGON_OFFSET_FILL)}function Nn(D){D?ue(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function Un(D){D===void 0&&(D=i.TEXTURE0+X-1),ee!==D&&(i.activeTexture(D),ee=D)}function B(D,$,se){se===void 0&&(ee===null?se=i.TEXTURE0+X-1:se=ee);let le=ae[se];le===void 0&&(le={type:void 0,texture:void 0},ae[se]=le),(le.type!==D||le.texture!==$)&&(ee!==se&&(i.activeTexture(se),ee=se),i.bindTexture(D,$||Pe[D]),le.type=D,le.texture=$)}function Fn(){let D=ae[ee];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Pt(){try{i.compressedTexImage2D(...arguments)}catch(D){Ve("WebGLState:",D)}}function It(){try{i.compressedTexImage3D(...arguments)}catch(D){Ve("WebGLState:",D)}}function de(){try{i.texSubImage2D(...arguments)}catch(D){Ve("WebGLState:",D)}}function Wt(){try{i.texSubImage3D(...arguments)}catch(D){Ve("WebGLState:",D)}}function ze(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ve("WebGLState:",D)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ve("WebGLState:",D)}}function I(){try{i.texStorage2D(...arguments)}catch(D){Ve("WebGLState:",D)}}function w(){try{i.texStorage3D(...arguments)}catch(D){Ve("WebGLState:",D)}}function H(){try{i.texImage2D(...arguments)}catch(D){Ve("WebGLState:",D)}}function ie(){try{i.texImage3D(...arguments)}catch(D){Ve("WebGLState:",D)}}function te(D){return p[D]!==void 0?p[D]:i.getParameter(D)}function ce(D,$){p[D]!==$&&(i.pixelStorei(D,$),p[D]=$)}function pe(D){K.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function j(D){fe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),fe.copy(D))}function Q(D,$){let se=u.get($);se===void 0&&(se=new WeakMap,u.set($,se));let le=se.get(D);le===void 0&&(le=i.getUniformBlockIndex($,D.name),i.uniformBlockBinding($,le,le),se.set(D,le))}function he(D,$,se){let xe=u.get($).get(D);l[xe]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,se),l[xe]=se)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},ee=null,ae={},d={},l={},x=new WeakMap,v=[],y=null,g=!1,m=null,c=null,b=null,M=null,T=null,S=null,f=null,_=new We(0,0,0),P=0,C=!1,R=null,N=null,L=null,U=null,z=null,K.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:Ne,bindFramebuffer:J,getBoundFramebuffer:Ee,drawBuffers:Be,useProgram:ct,setBlending:mt,setMaterial:dt,setFlipSided:at,setCullFace:vn,setLineWidth:Ft,setPolygonOffset:En,setScissorTest:Nn,activeTexture:Un,bindTexture:B,unbindTexture:Fn,compressedTexImage2D:Pt,compressedTexImage3D:It,texImage2D:H,texImage3D:ie,pixelStorei:ce,getParameter:te,updateUBOMapping:Q,uniformBlockBinding:he,texStorage2D:I,texStorage3D:w,texSubImage2D:de,texSubImage3D:Wt,compressedTexSubImage2D:ze,compressedTexSubImage3D:Ye,scissor:pe,viewport:j,reset:be}}function Sx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Je,h=new WeakMap,p=new Set,d,x=new WeakMap,v=new Set,y=new FinalizationRegistry(I=>v.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return g?new OffscreenCanvas(I,w):Hs("canvas")}function c(I,w,H){let ie=1,te=Ye(I);if((te.width>H||te.height>H)&&(ie=H/Math.max(te.width,te.height)),ie<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ce=Math.floor(ie*te.width),pe=Math.floor(ie*te.height);d===void 0&&(d=m(ce,pe));let j=w?m(ce,pe):d;return j.width=ce,j.height=pe,j.getContext("2d").drawImage(I,0,0,ce,pe),Oe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ce+"x"+pe+")."),j}else return"data"in I&&Oe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function b(I){return I.type===wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,w,H,ie,te,ce=!1){if(I!==null){if(i[I]!==void 0)return i[I];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pe;ie&&(pe=e.get("EXT_texture_norm16"),pe||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8),H===i.UNSIGNED_SHORT&&pe&&(j=pe.R16_EXT),H===i.SHORT&&pe&&(j=pe.R16_SNORM_EXT)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),w===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8),H===i.UNSIGNED_SHORT&&pe&&(j=pe.RG16_EXT),H===i.SHORT&&pe&&(j=pe.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),w===i.RGB&&(H===i.UNSIGNED_SHORT&&pe&&(j=pe.RGB16_EXT),H===i.SHORT&&pe&&(j=pe.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),w===i.RGBA){let Q=ce?_r:st.getTransfer(te);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=Q===pt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&pe&&(j=pe.RGBA16_EXT),H===i.SHORT&&pe&&(j=pe.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function f(I,w){let H;return I?w===null||w===ei||w===_s?H=i.DEPTH24_STENCIL8:w===wn?H=i.DEPTH32F_STENCIL8:w===Ks&&(H=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ei||w===_s?H=i.DEPTH_COMPONENT24:w===wn?H=i.DEPTH_COMPONENT32F:w===Ks&&(H=i.DEPTH_COMPONENT16),H}function _(I,w){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ut&&I.minFilter!==Lt?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function P(I){let w=new WeakRef(I);n.get(I).__ref=w,v.add(w),y.register(I,w,w)}function C(I){let w=n.get(I).__ref;w!==void 0&&(v.delete(w),y.unregister(w))}function R(I){L(I.target)}function N(I){U(I.target)}function L(I){I.removeEventListener("dispose",R),C(I),X(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&p.delete(I)}function U(I){I.removeEventListener("dispose",N),C(I),G(I)}function z(){for(let I of v){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?U(w):L(w))}v.clear(),p.clear()}function X(I){let w=n.get(I);if(w.__webglInit===void 0)return;let H=I.source,ie=x.get(H);if(ie){let te=ie[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&k(I),Object.keys(ie).length===0&&x.delete(H)}n.remove(I)}function k(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let H=I.source,ie=x.get(H);delete ie[w.__cacheKey],a.memory.textures--}function G(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let H=I.depthTexture;if(H&&H.renderTarget===I&&L(H),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let ce=0;ce<w.__webglFramebuffer[te].length;ce++)i.deleteFramebuffer(w.__webglFramebuffer[te][ce]);else i.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)i.deleteFramebuffer(w.__webglFramebuffer[te]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ie=I.textures;for(let te=0,ce=ie.length;te<ce;te++){let pe=n.get(ie[te]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(ie[te])}n.remove(I)}let Y=0;function ee(){Y=0}function ae(){return Y}function oe(I){Y=I}function Ue(){let I=Y;return I>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,I}function K(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function fe(I,w){let H=n.get(I);if(I.isVideoTexture&&Wt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let ie=I.image;if(ie===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(H,I,w);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function Se(I,w){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){mt(H,I,w);return}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function Pe(I,w){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){mt(H,I,w);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function ue(I,w){let H=n.get(I);if(I.version>0&&H.__version!==I.version){dt(H,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}let Ne={[Gs]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[Va]:i.MIRRORED_REPEAT},J={[Ut]:i.NEAREST,[fo]:i.NEAREST_MIPMAP_NEAREST,[fc]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[_h]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},Ee={[bh]:i.NEVER,[bc]:i.ALWAYS,[wh]:i.LESS,[Mc]:i.LEQUAL,[Th]:i.EQUAL,[Sc]:i.GEQUAL,[Ah]:i.GREATER,[Eh]:i.NOTEQUAL};function Be(I,w){let H=w.magFilter,ie=w.minFilter;if(w.type===wn&&w.format!==li&&w.format!==ui&&e.has("OES_texture_float_linear")===!1&&((H!==Ut||ie!==Ut&&ie!==fo)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ut,ie=ie!==Ut&&ie!==Lt&&w.mipmaps.length>0?fo:Ut),i.texParameteri(I,i.TEXTURE_WRAP_S,Ne[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ne[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ne[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,J[H]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,J[ie]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ee[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ut||w.minFilter!==fc&&w.minFilter!==Gn||w.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ct(I,w){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",R),P(w));let ie=w.source,te=x.get(ie);te===void 0&&(te={},x.set(ie,te));let ce=K(w);if(ce!==I.__cacheKey){te[ce]===void 0&&(te[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),te[ce].usedTimes++;let pe=te[I.__cacheKey];pe!==void 0&&(te[I.__cacheKey].usedTimes--,pe.usedTimes===0&&k(w)),I.__cacheKey=ce,I.__webglTexture=te[ce].texture}return H}function Ze(I,w,H){return Math.floor(Math.floor(I/H)/w)}function Rt(I,w,H,ie){let ce=I.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,H,ie,w.data);else{ce.sort((be,D)=>be.start-D.start);let pe=0;for(let be=1;be<ce.length;be++){let D=ce[pe],$=ce[be],se=D.start+D.count,le=Ze($.start,w.width,4),xe=Ze(D.start,w.width,4);$.start<=se+1&&le===xe&&Ze($.start+$.count-1,w.width,4)===le?D.count=Math.max(D.count,$.start+$.count-D.start):(++pe,ce[pe]=$)}ce.length=pe+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let be=0,D=ce.length;be<D;be++){let $=ce[be],se=Math.floor($.start/4),le=Math.ceil($.count/4),xe=se%w.width,ve=Math.floor(se/w.width),ke=le,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(i.TEXTURE_2D,0,xe,ve,ke,re,H,ie,w.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function mt(I,w,H){let ie=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ie=i.TEXTURE_3D);let te=ct(I,w),ce=w.source;t.bindTexture(ie,I.__webglTexture,i.TEXTURE0+H);let pe=n.get(ce);if(ce.version!==pe.__version||te===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let re=st.getPrimaries(st.workingColorSpace),$e=w.colorSpace===Ei?null:st.getPrimaries(w.colorSpace),Re=w.colorSpace===Ei||re===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Q=c(w.image,!1,s.maxTextureSize);Q=ze(w,Q);let he=r.convert(w.format,w.colorSpace),be=r.convert(w.type),D=S(w.internalFormat,he,be,w.normalized,w.colorSpace,w.isVideoTexture);Be(ie,w);let $,se=w.mipmaps,le=w.isVideoTexture!==!0,xe=pe.__version===void 0||te===!0,ve=ce.dataReady,ke=_(w,Q);if(w.isDepthTexture)D=f(w.format===ui,w.type),xe&&(le?t.texStorage2D(i.TEXTURE_2D,1,D,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,he,be,null));else if(w.isDataTexture)if(se.length>0){le&&xe&&t.texStorage2D(i.TEXTURE_2D,ke,D,se[0].width,se[0].height);for(let re=0,$e=se.length;re<$e;re++)$=se[re],le?ve&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,$.width,$.height,he,be,$.data):t.texImage2D(i.TEXTURE_2D,re,D,$.width,$.height,0,he,be,$.data);w.generateMipmaps=!1}else le?(xe&&t.texStorage2D(i.TEXTURE_2D,ke,D,Q.width,Q.height),ve&&Rt(w,Q,he,be)):t.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,he,be,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){le&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,D,se[0].width,se[0].height,Q.depth);for(let re=0,$e=se.length;re<$e;re++)if($=se[re],w.format!==Mn)if(he!==null)if(le){if(ve)if(w.layerUpdates.size>0){let Re=Rc($.width,$.height,w.format,w.type);for(let _e of w.layerUpdates){let Ke=$.data.subarray(_e*Re/$.data.BYTES_PER_ELEMENT,(_e+1)*Re/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,_e,$.width,$.height,1,he,Ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,Q.depth,he,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,D,$.width,$.height,Q.depth,0,$.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,Q.depth,he,be,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,D,$.width,$.height,Q.depth,0,he,be,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{le&&xe&&t.texStorage2D(i.TEXTURE_2D,ke,D,se[0].width,se[0].height);for(let re=0,$e=se.length;re<$e;re++)$=se[re],w.format!==Mn?he!==null?le?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,$.width,$.height,he,$.data):t.compressedTexImage2D(i.TEXTURE_2D,re,D,$.width,$.height,0,$.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?ve&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,$.width,$.height,he,be,$.data):t.texImage2D(i.TEXTURE_2D,re,D,$.width,$.height,0,he,be,$.data)}else if(w.isDataArrayTexture)if(le){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,D,Q.width,Q.height,Q.depth),ve)if(w.layerUpdates.size>0){let re=Rc(Q.width,Q.height,w.format,w.type);for(let $e of w.layerUpdates){let Re=Q.data.subarray($e*re/Q.data.BYTES_PER_ELEMENT,($e+1)*re/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,Q.width,Q.height,1,he,be,Re)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,he,be,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,Q.width,Q.height,Q.depth,0,he,be,Q.data);else if(w.isData3DTexture)le?(xe&&t.texStorage3D(i.TEXTURE_3D,ke,D,Q.width,Q.height,Q.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,he,be,Q.data)):t.texImage3D(i.TEXTURE_3D,0,D,Q.width,Q.height,Q.depth,0,he,be,Q.data);else if(w.isFramebufferTexture){if(xe)if(le)t.texStorage2D(i.TEXTURE_2D,ke,D,Q.width,Q.height);else{let re=Q.width,$e=Q.height;for(let Re=0;Re<ke;Re++)t.texImage2D(i.TEXTURE_2D,Re,D,re,$e,0,he,be,null),re>>=1,$e>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let re=i.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==re){re.appendChild(Q),p.add(w),re.onpaint=Ke=>{let kt=Ke.changedElements;for(let qn of p)kt.includes(qn.image)&&(qn.needsUpdate=!0)},re.requestPaint();return}let $e;try{$e=re.getElementImageDefaultSize(Q)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;re.requestPaint();return}let Re=Math.ceil($e.width),_e=Math.ceil($e.height);if(Re===0||_e===0)return;(xe||I.__width!==Re||I.__height!==_e)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Re,_e,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Re,I.__height=_e),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Re,height:_e}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(le&&xe){let re=Ye(se[0]);t.texStorage2D(i.TEXTURE_2D,ke,D,re.width,re.height)}for(let re=0,$e=se.length;re<$e;re++)$=se[re],le?ve&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,he,be,$):t.texImage2D(i.TEXTURE_2D,re,D,he,be,$);w.generateMipmaps=!1}else if(le){if(xe){let re=Ye(Q);t.texStorage2D(i.TEXTURE_2D,ke,D,re.width,re.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,be,Q)}else t.texImage2D(i.TEXTURE_2D,0,D,he,be,Q);b(w)&&w.mipmapsAutoUpdate===!0&&M(ie),pe.__version=ce.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function dt(I,w,H){if(w.image.length!==6)return;let ie=ct(I,w),te=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let ce=n.get(te);if(te.version!==ce.__version||ie===!0){t.activeTexture(i.TEXTURE0+H);let pe=st.getPrimaries(st.workingColorSpace),j=w.colorSpace===Ei?null:st.getPrimaries(w.colorSpace),Q=w.colorSpace===Ei||pe===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let he=w.isCompressedTexture||w.image[0].isCompressedTexture,be=w.image[0]&&w.image[0].isDataTexture,D=[];for(let _e=0;_e<6;_e++)!he&&!be?D[_e]=c(w.image[_e],!0,s.maxCubemapSize):D[_e]=be?w.image[_e].image:w.image[_e],D[_e]=ze(w,D[_e]);let $=D[0],se=r.convert(w.format,w.colorSpace),le=r.convert(w.type),xe=S(w.internalFormat,se,le,w.normalized,w.colorSpace),ve=w.isVideoTexture!==!0,ke=ce.__version===void 0||ie===!0,re=te.dataReady,$e=_(w,$);Be(i.TEXTURE_CUBE_MAP,w);let Re;if(w.isDepthTexture){if(xe=f(w.format===ui,w.type),ke)if(ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,$.width,$.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,$.width,$.height,0,se,le,null)}else if(he){ve&&ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,xe,$.width,$.height);for(let _e=0;_e<6;_e++){Re=D[_e].mipmaps;for(let Ke=0;Ke<Re.length;Ke++){let kt=Re[Ke];w.format!==Mn?se!==null?ve?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,0,0,kt.width,kt.height,se,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,xe,kt.width,kt.height,0,kt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,0,0,kt.width,kt.height,se,le,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,xe,kt.width,kt.height,0,se,le,kt.data)}}}else{if(Re=w.mipmaps,ve&&ke){Re.length>0&&$e++;let _e=Ye(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,xe,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(be){ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,D[_e].width,D[_e].height,se,le,D[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,D[_e].width,D[_e].height,0,se,le,D[_e].data);for(let Ke=0;Ke<Re.length;Ke++){let qn=Re[Ke].image[_e].image;ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,0,0,qn.width,qn.height,se,le,qn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,xe,qn.width,qn.height,0,se,le,qn.data)}}else{ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,se,le,D[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,se,le,D[_e]);for(let Ke=0;Ke<Re.length;Ke++){let kt=Re[Ke];ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,0,0,se,le,kt.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,xe,se,le,kt.image[_e])}}}b(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ce.__version=te.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function at(I,w,H,ie,te,ce){let pe=r.convert(H.format,H.colorSpace),j=r.convert(H.type),Q=S(H.internalFormat,pe,j,H.normalized,H.colorSpace),he=n.get(w),be=n.get(H);if(be.__renderTarget=w,!he.__hasExternalTextures){let D=Math.max(1,w.width>>ce),$=Math.max(1,w.height>>ce);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ce,Q,D,$,w.depth,0,pe,j,null):t.texImage2D(te,ce,Q,D,$,0,pe,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),de(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,te,be.__webglTexture,0,It(w)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,te,be.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function vn(I,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let ie=w.depthTexture,te=ie&&ie.isDepthTexture?ie.type:null,ce=f(w.stencilBuffer,te),pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(w),ce,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(w),ce,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ce,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,I)}else{let ie=w.textures;for(let te=0;te<ie.length;te++){let ce=ie[te],pe=r.convert(ce.format,ce.colorSpace),j=r.convert(ce.type),Q=S(ce.internalFormat,pe,j,ce.normalized,ce.colorSpace);de(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(w),Q,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(w),Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(I,w,H){let ie=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(w.depthTexture);te.__renderTarget=w;let ce=ie?w.depthTexture.image[0]:w.depthTexture.image;(!te.__webglTexture||ce.width!==w.width||ce.height!==w.height)&&(ce.width=w.width,ce.height=w.height,w.depthTexture.needsUpdate=!0),ie?ue(w.depthTexture,0):fe(w.depthTexture,0);let pe=te.__webglTexture,j=It(w),Q=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,he=w.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===li)de(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,Q,pe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,he,Q,pe,0);else if(w.depthTexture.format===ui)de(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,Q,pe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,he,Q,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function En(I){let w=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let ie=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ie){let te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ie.removeEventListener("dispose",te)};ie.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=ie}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let ie=0;ie<6;ie++)Ft(w.__webglFramebuffer[ie],I,ie);else I.texture.mipmaps.length>0?Ft(w.__webglFramebuffer[0],I,0):Ft(w.__webglFramebuffer,I,0);else if(H){w.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ie]),w.__webglDepthbuffer[ie]===void 0)w.__webglDepthbuffer[ie]=i.createRenderbuffer(),vn(w.__webglDepthbuffer[ie],I,!1);else{let te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ce)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),vn(w.__webglDepthbuffer,I,!1);else{let te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Nn(I,w,H){let ie=n.get(I);w!==void 0&&at(ie.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&En(I)}function Un(I){let w=I.texture,H=n.get(I),ie=n.get(w);I.addEventListener("dispose",N),P(I);let te=I.textures,ce=I.isWebGLCubeRenderTarget===!0,pe=te.length>1;if(pe||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=w.version,a.memory.textures++),ce){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let Q=0;Q<w.mipmaps.length;Q++)H.__webglFramebuffer[j][Q]=i.createFramebuffer()}else H.__webglFramebuffer[j]=i.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)H.__webglFramebuffer[j]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(pe)for(let j=0,Q=te.length;j<Q;j++){let he=n.get(te[j]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&de(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<te.length;j++){let Q=te[j];H.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let he=r.convert(Q.format,Q.colorSpace),be=r.convert(Q.type),D=S(Q.internalFormat,he,be,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),$=It(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,D,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,H.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),vn(H.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),Be(i.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)at(H.__webglFramebuffer[j][Q],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else at(H.__webglFramebuffer[j],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let j=0,Q=te.length;j<Q;j++){let he=te[j],be=n.get(he),D=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,be.__webglTexture),Be(D,he),at(H.__webglFramebuffer,I,he,i.COLOR_ATTACHMENT0+j,D,0),b(he)&&M(D)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ie.__webglTexture),Be(j,w),w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)at(H.__webglFramebuffer[Q],I,w,i.COLOR_ATTACHMENT0,j,Q);else at(H.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,j,0);b(w)?M(j):w.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&En(I)}function B(I){let w=I.textures;for(let H=0,ie=w.length;H<ie;H++){let te=w[H];if(b(te)&&te.mipmapsAutoUpdate===!0){let ce=T(I),pe=n.get(te).__webglTexture;t.bindTexture(ce,pe),M(ce),t.unbindTexture()}}}let Fn=[];function Pt(I){if(I.samples>0){if(de(I)===!1){let w=I.textures,H=I.width,ie=I.height,te=i.COLOR_BUFFER_BIT,ce=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(I),j=w.length>1;if(j)for(let he=0;he<w.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let he=0;he<w.length;he++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let be=n.get(w[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,H,ie,0,0,H,ie,te,i.NEAREST),l===!0&&(Fn.length=0,Fn.push(i.COLOR_ATTACHMENT0+he),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Fn.push(ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let he=0;he<w.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let be=n.get(w[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function It(I){return Math.min(s.maxSamples,I.samples)}function de(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Wt(I){let w=a.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function ze(I,w){let H=I.colorSpace,ie=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==fs&&H!==Ei&&(st.getTransfer(H)===pt?(ie!==Mn||te!==yn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",H)),w}function Ye(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=Ue,this.resetTextureUnits=ee,this.getTextureUnits=ae,this.setTextureUnits=oe,this.setTexture2D=fe,this.setTexture2DArray=Se,this.setTexture3D=Pe,this.setTextureCube=ue,this.rebindTextures=Nn,this.setupRenderTarget=Un,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=En,this.setupFrameBufferTexture=at,this.useMultisampledRTT=de,this.dispose=z}function bx(i,e){function t(n,s=Ei){let r,a=st.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dc)return i.BYTE;if(n===pc)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===po)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===nn)return i.HALF_FLOAT;if(n===xc)return i.ALPHA;if(n===vc)return i.RGB;if(n===Mn)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===_c)return i.RED;if(n===xo)return i.RED_INTEGER;if(n===$i)return i.RG;if(n===vo)return i.RG_INTEGER;if(n===_o)return i.RGBA_INTEGER;if(n===kr||n===Vr||n===Gr||n===Hr)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===Mo||n===So||n===bo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wo||n===To||n===Ao||n===Eo||n===Co||n===Wr||n===Ro)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wo||n===To)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ao)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eo)return r.COMPRESSED_R11_EAC;if(n===Co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wr)return r.COMPRESSED_RG11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Go||n===Ho)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Po)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ko)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ho)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===qo||n===Xo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wo)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yo||n===Zo||n===qr||n===Jo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tx=`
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

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Pr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new et({vertexShader:wx,fragmentShader:Tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends ci{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,h=null,p=null,d=null,x=null,v=null,y=typeof XRWebGLBinding<"u",g=new Wc,m={},c=t.getContextAttributes(),b=null,M=null,T=[],S=[],f=new Je,_=null,P=null,C=new cn;C.viewport=new xt;let R=new cn;R.viewport=new xt;let N=[C,R],L=new uo,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let fe=T[K];return fe===void 0&&(fe=new Xs,T[K]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(K){let fe=T[K];return fe===void 0&&(fe=new Xs,T[K]=fe),fe.getGripSpace()},this.getHand=function(K){let fe=T[K];return fe===void 0&&(fe=new Xs,T[K]=fe),fe.getHandSpace()};function X(K){let fe=S.indexOf(K.inputSource);if(fe===-1)return;let Se=T[fe];Se!==void 0&&(Se.update(K.inputSource,K.frame,u||a),Se.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",G);for(let K=0;K<T.length;K++){let fe=S[K];fe!==null&&(S[K]=null,T[K].disconnect(fe))}U=null,z=null,g.reset();for(let K in m)delete m[K];if(e.setRenderTarget(b),x=null,d=null,p=null,s=null,M=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(f.width,f.height,!1),P!==null){let K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(K){u=K},this.getBaseLayer=function(){return d!==null?d:x},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",k),s.addEventListener("inputsourceschange",G),c.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(f),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Pe=null,ue=null;c.depth&&(ue=c.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=c.stencil?ui:li,Pe=c.stencil?_s:ei);let Ne={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Ne),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Xt(d.textureWidth,d.textureHeight,{format:Mn,type:yn,depthTexture:new Ti(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:c.stencil,colorSpace:e.outputColorSpace,samples:c.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:c.antialias,alpha:!0,depth:c.depth,stencil:c.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),M=new Xt(x.framebufferWidth,x.framebufferHeight,{format:Mn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:c.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(K){for(let fe=0;fe<K.removed.length;fe++){let Se=K.removed[fe],Pe=S.indexOf(Se);Pe>=0&&(S[Pe]=null,T[Pe].disconnect(Se))}for(let fe=0;fe<K.added.length;fe++){let Se=K.added[fe],Pe=S.indexOf(Se);if(Pe===-1){for(let Ne=0;Ne<T.length;Ne++)if(Ne>=S.length){S.push(Se),Pe=Ne;break}else if(S[Ne]===null){S[Ne]=Se,Pe=Ne;break}if(Pe===-1)break}let ue=T[Pe];ue&&ue.connect(Se)}}function Y(K,fe){fe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(fe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let fe=K.near,Se=K.far;g.texture!==null&&(g.depthNear>0&&(fe=g.depthNear),g.depthFar>0&&(Se=g.depthFar)),L.near=R.near=C.near=fe,L.far=R.far=C.far=Se,(U!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,z=L.far),L.layers.mask=K.layers.mask|6,C.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;let Pe=K.parent,ue=L.cameras;Y(L,Pe);for(let Ne=0;Ne<ue.length;Ne++)Y(ue[Ne],Pe);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),ee(K,L,Pe)};function ee(K,fe,Se){Se===null?K.matrix.copy(fe.matrixWorld):(K.matrix.copy(Se.matrixWorld),K.matrix.invert(),K.matrix.multiply(fe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(fe.projectionMatrix),K.projectionMatrixInverse.copy(fe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ha*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&x===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(K){return m[K]};let ae=null;function oe(K,fe){if(h=fe.getViewerPose(u||a),v=fe,h!==null){let Se=h.views;x!==null&&(e.setRenderTargetFramebuffer(M,x.framebuffer),e.setRenderTarget(M));let Pe=!1;Se.length!==L.cameras.length&&(L.cameras.length=0,Pe=!0);for(let Ee=0;Ee<Se.length;Ee++){let Be=Se[Ee],ct=null;if(x!==null)ct=x.getViewport(Be);else{let Rt=p.getViewSubImage(d,Be);ct=Rt.viewport,Ee===0&&(e.setRenderTargetTextures(M,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(M))}let Ze=N[Ee];Ze===void 0&&(Ze=new cn,Ze.layers.enable(Ee),Ze.viewport=new xt,N[Ee]=Ze),Ze.matrix.fromArray(Be.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(Be.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(ct.x,ct.y,ct.width,ct.height),Ee===0&&(L.matrix.copy(Ze.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pe===!0&&L.cameras.push(Ze)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=n.getBinding();let Ee=p.getDepthInformation(Se[0]);Ee&&Ee.isValid&&Ee.texture&&g.init(Ee,s.renderState)}if(ue&&ue.includes("camera-access")&&y){e.state.unbindTexture(),p=n.getBinding();for(let Ee=0;Ee<Se.length;Ee++){let Be=Se[Ee].camera;if(Be){let ct=m[Be];ct||(ct=new Pr,m[Be]=ct);let Ze=p.getCameraImage(Be);ct.sourceTexture=Ze}}}}for(let Se=0;Se<T.length;Se++){let Pe=S[Se],ue=T[Se];Pe!==null&&ue!==void 0&&ue.update(Pe,fe,u||a)}ae&&ae(K,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),v=null}let Ue=new rf;Ue.setAnimationLoop(oe),this.setAnimationLoop=function(K){ae=K},this.dispose=function(){}}},Ax=new yt,mf=new qe;mf.set(-1,0,0,0,1,0,0,0,1);function Ex(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ac(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,c,b,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),p(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&x(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),v(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,c,b):m.isSpriteMaterial?u(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let c=e.get(m),b=c.envMap,M=c.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(mf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,c,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*c,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function p(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function x(g,m,c){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=c.texture,g.transmissionSamplerSize.value.set(c.width,c.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let c=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(c.matrixWorld),g.nearDistance.value=c.shadow.camera.near,g.farDistance.value=c.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cx(i,e,t,n){let s={},r={};function a(c,b){let M=b.program;n.uniformBlockBinding(c,M,s[c.id])}function o(c,b){let M=s[c.id];M===void 0&&(v(c),M=l(c),s[c.id]=M,c.addEventListener("dispose",g));let T=b.program;n.updateUBOMapping(c,T);let S=e.render.frame;r[c.id]!==S&&(u(c),r[c.id]=S)}function l(c){let b=i.createBuffer(),M=c.__size,T=c.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function u(c){let b=s[c.id],M=c.uniforms,T=c.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,f=M.length;S<f;S++){let _=M[S];if(Array.isArray(_))for(let P=0,C=_.length;P<C;P++)h(_[P],S,P,T);else h(_,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(c,b,M,T){if(d(c,b,M,T)===!0){let S=c.__offset,f=c.value;if(Array.isArray(f)){let _=0;for(let P=0;P<f.length;P++){let C=f[P],R=y(C,!0);p(C,c.__data,_),_+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else p(f,c.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,c.__data)}}function p(c,b,M){typeof c=="number"||typeof c=="boolean"?b[M]=c:c.isMatrix3?(b[M]=c.elements[0],b[M+1]=c.elements[1],b[M+2]=c.elements[2],b[M+3]=0,b[M+4]=c.elements[3],b[M+5]=c.elements[4],b[M+6]=c.elements[5],b[M+7]=0,b[M+8]=c.elements[6],b[M+9]=c.elements[7],b[M+10]=c.elements[8],b[M+11]=0):ArrayBuffer.isView(c)?b.set(c.subarray(0,b.length-M),M):c.toArray(b,M)}function d(c,b,M,T){let S=c.value,f=b+"_"+M;if(Array.isArray(S)){T[f]===void 0&&(T[f]=[]);let _=T[f],P=!1;for(let C=0;C<S.length;C++)x(S[C],_,C)===!0&&(P=!0);return P}return x(S,T,f)}function x(c,b,M){if(b[M]===void 0)return typeof c=="number"||typeof c=="boolean"?b[M]=c:ArrayBuffer.isView(c)?b[M]=c.slice():b[M]=c.clone(),!0;{let T=b[M];if(typeof c=="number"||typeof c=="boolean"){if(T!==c)return b[M]=c,!0}else{if(ArrayBuffer.isView(c))return!0;if(T.equals(c)===!1)return T.copy(c),!0}}return!1}function v(c){let b=c.uniforms,M=0,T=16;for(let f=0,_=b.length;f<_;f++){let P=Array.isArray(b[f])?b[f]:[b[f]];for(let C=0,R=P.length;C<R;C++){let N=P[C],L=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(b[f])||Array.isArray(N.value),z=M;for(let k=0,G=L.length;k<G;k++){let Y=L[k],ee=y(Y,U),ae=M%T,oe=ae%ee.boundary,Ue=ae+oe;M+=oe,Ue!==0&&T-Ue<ee.storage&&(M+=T-Ue),k===0&&(z=M),M+=ee.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((M-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}let S=M%T;return S>0&&(M+=T-S),c.__size=M,c.__cache={},this}function y(c,b){let M={boundary:0,storage:0};return typeof c=="number"||typeof c=="boolean"?(M.boundary=4,M.storage=4):c.isVector2?(M.boundary=8,M.storage=8):c.isVector3||c.isColor?(M.boundary=16,M.storage=12):c.isVector4?(M.boundary=16,M.storage=16):c.isMatrix3?(M.boundary=16,M.storage=48):c.isMatrix4?(M.boundary=16,M.storage=64):c.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(c)?(M.boundary=16,M.storage=c.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",c),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(c){let b=c.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let c in s)i.deleteBuffer(s[c]);s={},r={}}return{bind:a,update:o,dispose:m}}var Rx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function Px(){return hi===null&&(hi=new Vi(Rx,16,16,$i,nn),hi.name="DFG_LUT",hi.minFilter=Lt,hi.magFilter=Lt,hi.wrapS=Bn,hi.wrapT=Bn,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var nl=class{constructor(e={}){let{canvas:t=Rh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:x=yn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let y=x,g=new Set([_o,vo,xo]),m=new Set([yn,ei,Ks,_s,mo,go]),c=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,f=[],_=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,R=!1,N=null,L=null,U=null,z=null;this._outputColorSpace=jt;let X=0,k=0,G=null,Y=-1,ee=null,ae=new xt,oe=new xt,Ue=null,K=new We(0),fe=0,Se=t.width,Pe=t.height,ue=1,Ne=null,J=null,Ee=new xt(0,0,Se,Pe),Be=new xt(0,0,Se,Pe),ct=!1,Ze=new ms,Rt=new Ya,mt=!1,dt=!1,at=new yt,vn=new V,Ft=new xt,En={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nn=!1;function Un(){return G===null?ue:1}let B=n;function Fn(A,F){return t.getContext(A,F)}let Pt,It,de,Wt,ze,Ye,I,w,H,ie,te,ce,pe,j,Q,he,be,D,$,se,le,xe,ve;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",_e,!1),B===null){let F="webgl2";if(B=Fn(F,A),B===null)throw Fn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(A){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ve("WebGLRenderer: "+A.message),A}function ke(){Pt=new V0(B),Pt.init(),le=new bx(B,Pt),It=new P0(B,Pt,e,le),de=new Mx(B,Pt),It.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),L=B.createFramebuffer(),U=B.createFramebuffer(),z=B.createFramebuffer(),Wt=new W0(B),ze=new ox,Ye=new Sx(B,Pt,de,ze,It,le,Wt),I=new k0(C),w=new Hd(B),xe=new C0(B,w),H=new G0(B,w,Wt,xe),ie=new X0(B,H,w,xe,Wt),D=new q0(B,It,Ye),Q=new I0(ze),te=new ax(C,I,Pt,It,xe,Q),ce=new Ex(C,ze),pe=new cx,j=new mx(Pt),be=new E0(C,I,de,ie,v,l),he=new yx(C,ie,It),ve=new Cx(B,Wt,It,de),$=new R0(B,Pt,Wt),se=new H0(B,Pt,Wt),Wt.programs=te.programs,C.capabilities=It,C.extensions=Pt,C.properties=ze,C.renderLists=pe,C.shadowMap=he,C.state=de,C.info=Wt}y!==yn&&(P=new Z0(y,t.width,t.height,o,s,r));let re=new qc(C,B);this.xr=re,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=Pt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Pt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(A){A===void 0||A===ue||(ue=A,this.setSize(Se,Pe,!1))},this.getSize=function(A){return A.set(Se,Pe)},this.setSize=function(A,F,Z=!0){if(re.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=A,Pe=F,t.width=Math.floor(A*ue),t.height=Math.floor(F*ue),Z===!0&&(t.style.width=A+"px",t.style.height=F+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(Se*ue,Pe*ue).floor()},this.setDrawingBufferSize=function(A,F,Z){Se=A,Pe=F,ue=Z,t.width=Math.floor(A*Z),t.height=Math.floor(F*Z),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(y===yn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ae)},this.getViewport=function(A){return A.copy(Ee)},this.setViewport=function(A,F,Z,W){A.isVector4?Ee.set(A.x,A.y,A.z,A.w):Ee.set(A,F,Z,W),de.viewport(ae.copy(Ee).multiplyScalar(Un()).round())},this.getScissor=function(A){return A.copy(Be)},this.setScissor=function(A,F,Z,W){A.isVector4?Be.set(A.x,A.y,A.z,A.w):Be.set(A,F,Z,W),de.scissor(oe.copy(Be).multiplyScalar(Un()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(A){de.setScissorTest(ct=A)},this.setOpaqueSort=function(A){Ne=A},this.setTransparentSort=function(A){J=A},this.getClearColor=function(A){return A.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,Z=!0){let W=0;if(A){let q=!1;if(G!==null){let me=G.texture.format;q=g.has(me)}if(q){let me=G.texture.type,we=m.has(me),ge=be.getClearColor(),Me=be.getClearAlpha(),Le=ge.r,He=ge.g,it=ge.b;we?(c[0]=Le,c[1]=He,c[2]=it,c[3]=Me,B.clearBufferuiv(B.COLOR,0,c)):(b[0]=Le,b[1]=He,b[2]=it,b[3]=Me,B.clearBufferiv(B.COLOR,0,b))}else W|=B.COLOR_BUFFER_BIT}F&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),P!==null&&P.dispose(),be.dispose(),pe.dispose(),j.dispose(),Ye.dispose(),ze.dispose(),I.dispose(),ie.dispose(),H.dispose(),xe.dispose(),ve.dispose(),te.dispose(),re.dispose(),re.removeEventListener("sessionstart",hu),re.removeEventListener("sessionend",fu),ss.stop()};function $e(A){A.preventDefault(),wc("WebGLRenderer: Context Lost."),R=!0}function Re(){wc("WebGLRenderer: Context Restored."),R=!1;let A=Wt.autoReset,F=he.enabled,Z=he.autoUpdate,W=he.needsUpdate,q=he.type;ke(),Wt.autoReset=A,he.enabled=F,he.autoUpdate=Z,he.needsUpdate=W,he.type=q}function _e(A){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ke(A){let F=A.target;F.removeEventListener("dispose",Ke),kt(F)}function kt(A){qn(A),ze.remove(A)}function qn(A){let F=ze.get(A).programs;F!==void 0&&(F.forEach(function(Z){te.releaseProgram(Z)}),(A.isShaderMaterial||A.isNodeMaterial)&&te.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,Z,W,q,me){F===null&&(F=En);let we=q.isMesh&&q.matrixWorld.determinantAffine()<0,ge=$f(A,F,Z,W,q);de.setMaterial(W,we);let Me=Z.index,Le=1;if(W.wireframe===!0){if(Me=H.getWireframeAttribute(Z),Me===void 0)return;Le=2}let He=Z.drawRange,it=Z.attributes.position,Ce=He.start*Le,Qe=(He.start+He.count)*Le;me!==null&&(Ce=Math.max(Ce,me.start*Le),Qe=Math.min(Qe,(me.start+me.count)*Le)),Me!==null?(Ce=Math.max(Ce,0),Qe=Math.min(Qe,Me.count)):it!=null&&(Ce=Math.max(Ce,0),Qe=Math.min(Qe,it.count));let Ot=Qe-Ce;if(Ot<0||Ot===1/0)return;xe.setup(q,W,ge,Z,Me);let _t,gt=$;if(Me!==null&&(_t=w.get(Me),gt=se,gt.setIndex(_t)),q.isMesh)W.wireframe===!0?(de.setLineWidth(W.wireframeLinewidth*Un()),gt.setMode(B.LINES)):gt.setMode(B.TRIANGLES);else if(q.isLine){let rn=W.linewidth;rn===void 0&&(rn=1),de.setLineWidth(rn*Un()),q.isLineSegments?gt.setMode(B.LINES):q.isLineLoop?gt.setMode(B.LINE_LOOP):gt.setMode(B.LINE_STRIP)}else q.isPoints?gt.setMode(B.POINTS):q.isSprite&&gt.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))gt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let rn=q._multiDrawStarts,Te=q._multiDrawCounts,_n=q._multiDrawCount,ut=Me?w.get(Me).bytesPerElement:1,rs=ze.get(W).currentProgram.getUniforms();for(let an=0;an<_n;an++)rs.setValue(B,"_gl_DrawID",an),gt.render(rn[an]/ut,Te[an])}else if(q.isInstancedMesh)gt.renderInstances(Ce,Ot,q.count);else if(Z.isInstancedBufferGeometry){let rn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Te=Math.min(Z.instanceCount,rn);gt.renderInstances(Ce,Ot,Te)}else gt.render(Ce,Ot)};function uu(A,F,Z,W){N!==null&&A.isNodeMaterial&&N.setObject(W,A),mt===!0&&Q.setState(A,Z,!1),A.transparent===!0&&A.side===At&&A.forceSinglePass===!1?(A.side=tn,A.needsUpdate=!0,fr(A,F,W),A.side=Qn,A.needsUpdate=!0,fr(A,F,W),A.side=At):fr(A,F,W)}this.compile=function(A,F,Z=null){Z===null&&(Z=A),N!==null&&N.renderStart(A,F,Z),S=j.get(Z),S.init(F),_.push(S),Z.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),A!==Z&&A.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),dt=this.localClippingEnabled,mt=Q.init(this.clippingPlanes,dt),mt===!0&&Q.setGlobalState(this.clippingPlanes,F),N!==null&&he.render(S.state.shadowsArray,Z,F);let W=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let me=q.material;if(me)if(Array.isArray(me))for(let we=0;we<me.length;we++){let ge=me[we];uu(ge,Z,F,q),W.add(ge)}else uu(me,Z,F,q),W.add(me)}),S=_.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(A,F,Z=null){let W=this.compile(A,F,Z);return new Promise(q=>{function me(){if(W.forEach(function(we){let Me=ze.get(we).currentProgram;(Me===void 0||Me.isReady())&&W.delete(we)}),W.size===0){q(A);return}setTimeout(me,10)}Pt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let yl=null;function Zf(A){yl&&yl(A)}function hu(){ss.stop()}function fu(){ss.start()}let ss=new rf;ss.setAnimationLoop(Zf),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(A){yl=A,re.setAnimationLoop(A),A===null?ss.stop():ss.start()},re.addEventListener("sessionstart",hu),re.addEventListener("sessionend",fu),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;N!==null&&N.renderStart(A,F);let Z=re.enabled===!0&&re.isPresenting===!0,W=P!==null&&(G===null||Z)&&P.begin(C,G);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(F),F=re.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,F,G),S=j.get(A,_.length),S.init(F),S.state.textureUnits=Ye.getTextureUnits(),_.push(S),at.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Rt.setFromArrayCamera(F):Ze.setFromProjectionMatrix(at,zn,F.reversedDepth),dt=this.localClippingEnabled,mt=Q.init(this.clippingPlanes,dt),T=pe.get(A,f.length),T.init(),f.push(T),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let we=C.xr.getDepthSensingMesh();we!==null&&Ml(we,F,-1/0,C.sortObjects)}Ml(A,F,0,C.sortObjects),T.finish(),N!==null&&N.updateLights(S.state.lightsArray),C.sortObjects===!0&&T.sort(Ne,J),Nn=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Nn&&be.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),mt===!0&&Q.beginShadows();let q=S.state.shadowsArray;if(he.render(q,A,F),mt===!0&&Q.endShadows(),(W&&P.hasRenderPass())===!1){let we=T.opaque,ge=T.transmissive;if(S.setupLights(),F.isArrayCamera){let Me=F.cameras;if(ge.length>0)for(let Le=0,He=Me.length;Le<He;Le++){let it=Me[Le];pu(we,ge,A,it)}Nn&&be.render(A);for(let Le=0,He=Me.length;Le<He;Le++){let it=Me[Le];du(T,A,it,it.viewport)}}else ge.length>0&&pu(we,ge,A,F),Nn&&be.render(A),du(T,A,F)}G!==null&&k===0&&(Ye.updateMultisampleRenderTarget(G),Ye.updateRenderTargetMipmap(G)),W&&P.end(C),A.isScene===!0&&A.onAfterRender(C,A,F),xe.resetDefaultState(),Y=-1,ee=null,_.pop(),_.length>0?(S=_[_.length-1],Ye.setTextureUnits(S.state.textureUnits),mt===!0&&Q.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,f.pop(),f.length>0?T=f[f.length-1]:T=null,N!==null&&N.renderEnd()};function Ml(A,F,Z,W){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let we=F.isArrayCamera?Rt:Ze;if(!A.frustumCulled||A.intersectsFrustum(we)){W&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(at);let ge=ie.update(A),Me=A.material;Me.visible&&T.push(A,ge,Me,Z,Ft.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let we=F.isArrayCamera?Rt:Ze;if(!A.frustumCulled||A.intersectsFrustum(we)){let ge=ie.update(A),Me=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ft.copy(ge.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(at)),Array.isArray(Me)){let Le=ge.groups;for(let He=0,it=Le.length;He<it;He++){let Ce=Le[He],Qe=Me[Ce.materialIndex];Qe&&Qe.visible&&T.push(A,ge,Qe,Z,Ft.z,Ce,F)}}else Me.visible&&T.push(A,ge,Me,Z,Ft.z,null,F)}}}let me=A.children;for(let we=0,ge=me.length;we<ge;we++)Ml(me[we],F,Z,W)}function du(A,F,Z,W){let{opaque:q,transmissive:me,transparent:we}=A;S.setupLightsView(Z),mt===!0&&Q.setGlobalState(C.clippingPlanes,Z),W&&de.viewport(ae.copy(W)),q.length>0&&na(q,F,Z),me.length>0&&na(me,F,Z),we.length>0&&na(we,F,Z),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function pu(A,F,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Ce=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new Xt(1,1,{generateMipmaps:!0,type:Ce?nn:yn,minFilter:Gn,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let me=S.state.transmissionRenderTarget[W.id],we=W.viewport||ae;me.setSize(we.z*C.transmissionResolutionScale,we.w*C.transmissionResolutionScale);let ge=C.getRenderTarget(),Me=C.getActiveCubeFace(),Le=C.getActiveMipmapLevel();C.setRenderTarget(me),C.getClearColor(K),fe=C.getClearAlpha(),fe<1&&C.setClearColor(16777215,.5),C.clear(),Nn&&be.render(Z);let He=C.toneMapping;C.toneMapping=Vn;let it=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),mt===!0&&Q.setGlobalState(C.clippingPlanes,W),na(A,Z,W),Ye.updateMultisampleRenderTarget(me),Ye.updateRenderTargetMipmap(me),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let Qe=0,Ot=F.length;Qe<Ot;Qe++){let _t=F[Qe],{object:gt,geometry:rn,material:Te,group:_n}=_t;if(Te.side===At&&gt.layers.test(W.layers)){let ut=Te.side;Te.side=tn,Te.needsUpdate=!0,mu(gt,Z,W,rn,Te,_n),Te.side=ut,Te.needsUpdate=!0,Ce=!0}}Ce===!0&&(Ye.updateMultisampleRenderTarget(me),Ye.updateRenderTargetMipmap(me))}C.setRenderTarget(ge,Me,Le),C.setClearColor(K,fe),it!==void 0&&(W.viewport=it),C.toneMapping=He}function na(A,F,Z){let W=F.isScene===!0?F.overrideMaterial:null;for(let q=0,me=A.length;q<me;q++){let we=A[q],{object:ge,geometry:Me,group:Le}=we,He=we.material;He.allowOverride===!0&&W!==null&&(He=W),ge.layers.test(Z.layers)&&mu(ge,F,Z,Me,He,Le)}}function mu(A,F,Z,W,q,me){N!==null&&q.isNodeMaterial&&N.setObject(A,q),A.onBeforeRender(C,F,Z,W,q,me),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(C,F,Z,W,A,me),q.transparent===!0&&q.side===At&&q.forceSinglePass===!1?(q.side=tn,q.needsUpdate=!0,C.renderBufferDirect(Z,F,W,q,A,me),q.side=Qn,q.needsUpdate=!0,C.renderBufferDirect(Z,F,W,q,A,me),q.side=At):C.renderBufferDirect(Z,F,W,q,A,me),A.onAfterRender(C,F,Z,W,q,me)}function gu(A){let F=0;for(let Z of A)Z.texture!==null&&F++;return F}function fr(A,F,Z){F.isScene!==!0&&(F=En);let W=ze.get(A),q=S.state.lights,me=S.state.shadowsArray,we=q.state.version,ge=te.getParameters(A,q.state,me,F,Z,S.state.lightProbeGridArray),Me=te.getProgramCacheKey(ge),Le=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let He=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=I.get(A.envMap||W.environment,He),W.envMapRotation=W.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Le===void 0&&(A.addEventListener("dispose",Ke),Le=new Map,W.programs=Le,W.programVariants=new Map);let it=Le.get(Me);if(it!==void 0){if(W.currentProgram===it&&W.lightsStateVersion===we)return vu(A,ge),it}else ge.uniforms=te.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,Z,ge),A.onBeforeCompile(ge,C),it=te.acquireProgram(ge,Me),Le.set(Me,it),W.uniforms=ge.uniforms;let Ce=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ce.clippingPlanes=Q.uniform),vu(A,ge),W.needsLights=jf(A),W.lightsStateVersion=we,W.needsLights&&(Ce.ambientLightColor.value=q.state.ambient,Ce.sunLights.value=q.state.sun,Ce.sunLightShadows.value=q.state.sunShadow,Ce.directionalLights.value=q.state.directional,Ce.directionalLightShadows.value=q.state.directionalShadow,Ce.spotLights.value=q.state.spot,Ce.spotLightShadows.value=q.state.spotShadow,Ce.rectAreaLights.value=q.state.rectArea,Ce.ltc_1.value=q.state.rectAreaLTC1,Ce.ltc_2.value=q.state.rectAreaLTC2,Ce.pointLights.value=q.state.point,Ce.pointLightShadows.value=q.state.pointShadow,Ce.hemisphereLights.value=q.state.hemi,Ce.sunShadowMatrix.value=q.state.sunShadowMatrix,Ce.sunShadowCascade.value=q.state.sunShadowCascade,Ce.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ce.spotLightMatrix.value=q.state.spotLightMatrix,Ce.spotLightMap.value=q.state.spotLightMap,Ce.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=gu(S.state.lightProbeGridArray),W.currentProgram=it,W.uniformsList=null,it}function Jf(A,F,Z,W,q){let me=ze.get(A),we=me.currentProgram.id+","+W+","+q,ge=me.programVariants.get(we);return ge===void 0?(ge=fr(A,F,Z),me.programVariants.set(we,ge)):(me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=W,me.toneMapping=q),ge}function xu(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=js.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function vu(A,F){let Z=ze.get(A);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function $f(A,F,Z,W,q){F.isScene!==!0&&(F=En),Ye.resetTextureUnits();let me=F.fog,we=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,ge=G===null?C.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:st.workingColorSpace,Me=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Le=I.get(W.envMap||we,Me),He=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,it=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ce=!!Z.morphAttributes.position,Qe=!!Z.morphAttributes.normal,Ot=!!Z.morphAttributes.color,_t=Vn;W.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(_t=C.toneMapping);let gt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,rn=gt!==void 0?gt.length:0,Te=ze.get(W),_n=S.state.lights;if(mt===!0&&(dt===!0||A!==ee)){let wt=A===ee&&W.id===Y;Q.setState(W,A,wt)}let ut=!1,rs=!1;W.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==_n.state.version||q.isBatchedMesh&&Te.batching===!1||!q.isBatchedMesh&&Te.batching===!0||q.isBatchedMesh&&Te.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Te.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Te.instancing===!1||!q.isInstancedMesh&&Te.instancing===!0||q.isSkinnedMesh&&Te.skinning===!1||!q.isSkinnedMesh&&Te.skinning===!0||q.isInstancedMesh&&Te.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Te.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Te.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Te.instancingMorph===!1&&q.morphTexture!==null||Te.envMap!==Le||W.fog===!0&&Te.fog!==me||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Q.numPlanes||Te.numIntersection!==Q.numIntersection)||Te.vertexAlphas!==He||Te.vertexTangents!==it||Te.morphTargets!==Ce||Te.morphNormals!==Qe||Te.morphColors!==Ot||Te.morphTargetsCount!==rn||Te.numLightProbeGrids!==gu(S.state.lightProbeGridArray)?ut=!0:(Te.outputColorSpace!==ge||Te.toneMapping!==_t)&&(rs=!0):(ut=!0,Te.__version=W.version);let an=Te.currentProgram;(ut===!0||rs===!0)&&(an=rs===!0?Jf(W,F,q,ge,_t):fr(W,F,q),N&&W.isNodeMaterial&&N.onUpdateProgram(W,an,Te));let ia=!1,Ii=!1,as=!1,ot=an.getUniforms(),Kt=Te.uniforms;if(de.useProgram(an.program)&&(ia=!0,Ii=!0,as=!0),W.id!==Y&&(Y=W.id,Ii=!0),ia||ee!==A){de.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ot.setValue(B,"projectionMatrix",A.projectionMatrix),ot.setValue(B,"viewMatrix",A.matrixWorldInverse);let qt=ot.map.cameraPosition;qt!==void 0&&qt.setValue(B,vn.setFromMatrixPosition(A.matrixWorld)),It.logarithmicDepthBuffer&&ot.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ot.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),ee!==A&&(ee=A,Ii=!0,as=!0)}if(Te.needsLights&&(_n.state.sunShadowMap.length>0&&ot.setValue(B,"sunShadowMap",_n.state.sunShadowMap,Ye),_n.state.directionalShadowMap.length>0&&ot.setValue(B,"directionalShadowMap",_n.state.directionalShadowMap,Ye),_n.state.spotShadowMap.length>0&&ot.setValue(B,"spotShadowMap",_n.state.spotShadowMap,Ye),_n.state.pointShadowMap.length>0&&ot.setValue(B,"pointShadowMap",_n.state.pointShadowMap,Ye)),q.isSkinnedMesh){ot.setOptional(B,q,"bindMatrix"),ot.setOptional(B,q,"bindMatrixInverse");let wt=q.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),ot.setValue(B,"boneTexture",wt.boneTexture,Ye))}q.isBatchedMesh&&(ot.setOptional(B,q,"batchingTexture"),ot.setValue(B,"batchingTexture",q._matricesTexture,Ye),ot.setOptional(B,q,"batchingIdTexture"),ot.setValue(B,"batchingIdTexture",q._indirectTexture,Ye),ot.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&ot.setValue(B,"batchingColorTexture",q._colorsTexture,Ye));let Xn=Z.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&D.update(q,Z,an),(Ii||Te.receiveShadow!==q.receiveShadow)&&(Te.receiveShadow=q.receiveShadow,ot.setValue(B,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(Kt.envMapIntensity.value=F.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=Px()),Ii){if(ot.setValue(B,"toneMappingExposure",C.toneMappingExposure),Te.needsLights&&Kf(Kt,as),me&&W.fog===!0&&ce.refreshFogUniforms(Kt,me),ce.refreshMaterialUniforms(Kt,W,ue,Pe,S.state.transmissionRenderTarget[A.id]),Te.needsLights&&Te.numLightProbeGrids>0){let wt=M,qt=0;for(let si of S.state.lightProbeGridArray)si.texture!==null&&(wt.textures[qt]=si.texture,wt.min[qt]=si.boundingBox.min,wt.max[qt]=si.boundingBox.max,wt.resolution[qt]=si.resolution,wt.intensity[qt]=si.intensity,qt++);for(let si in wt)wt[si].length=qt;Kt.probesSH.value=wt.textures,Kt.probesMin.value=wt.min,Kt.probesMax.value=wt.max,Kt.probesResolution.value=wt.resolution,Kt.probesIntensity.value=wt.intensity}js.upload(B,xu(Te),Kt,Ye)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(js.upload(B,xu(Te),Kt,Ye),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ot.setValue(B,"center",q.center),ot.setValue(B,"modelViewMatrix",q.modelViewMatrix),ot.setValue(B,"normalMatrix",q.normalMatrix),ot.setValue(B,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let wt=W.uniformsGroups;for(let qt=0,si=wt.length;qt<si;qt++){let yu=wt[qt];ve.update(yu,an),ve.bind(yu,an)}}return an}function Kf(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function jf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,F,Z){let W=ze.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ze.get(A.texture).__webglTexture=F,ze.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let Z=ze.get(A);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,Z=0){G=A,X=F,k=Z;let W=null,q=!1,me=!1;if(A){let ge=ze.get(A);if(ge.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(B.FRAMEBUFFER,ge.__webglFramebuffer),ae.copy(A.viewport),oe.copy(A.scissor),Ue=A.scissorTest,de.viewport(ae),de.scissor(oe),de.setScissorTest(Ue),Y=-1;return}else if(ge.__webglFramebuffer===void 0)Ye.setupRenderTarget(A);else if(ge.__hasExternalTextures)Ye.rebindTextures(A,ze.get(A.texture).__webglTexture,ze.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let He=A.depthTexture;if(ge.__boundDepthTexture!==He){if(He!==null&&ze.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(A)}}let Me=A.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(me=!0);let Le=ze.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Le[F])?W=Le[F][Z]:W=Le[F],q=!0):A.samples>0&&Ye.useMultisampledRTT(A)===!1?W=ze.get(A).__webglMultisampledFramebuffer:Array.isArray(Le)?W=Le[Z]:W=Le,ae.copy(A.viewport),oe.copy(A.scissor),Ue=A.scissorTest}else ae.copy(Ee).multiplyScalar(ue).round(),oe.copy(Be).multiplyScalar(ue).round(),Ue=ct;if(Z!==0&&(W=L),de.bindFramebuffer(B.FRAMEBUFFER,W)&&de.drawBuffers(A,W),de.viewport(ae),de.scissor(oe),de.setScissorTest(Ue),q){let ge=ze.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,ge.__webglTexture,Z)}else if(me){let ge=F;for(let Me=0;Me<A.textures.length;Me++){let Le=ze.get(A.textures[Me]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Me,Le.__webglTexture,Z,ge)}}else if(A!==null&&Z!==0){let ge=ze.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ge.__webglTexture,Z)}Y=-1};function _u(A){let F=ze.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=It.textureFormatReadable(A.format),F.__typeReadable=It.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,Z,W,q,me,we,ge=0){if(!(A&&A.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we]),Array.isArray(Me)&&(Me=Me[0]),Me){let Le=de.getBoundFramebuffer(B.READ_FRAMEBUFFER);de.bindFramebuffer(B.READ_FRAMEBUFFER,Me);try{let He=A.textures[ge],it=He.format,Ce=He.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ge);let Qe=_u(He);if(Qe.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qe.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-W&&Z>=0&&Z<=A.height-q&&B.readPixels(F,Z,W,q,le.convert(it),le.convert(Ce),me)}finally{de.bindFramebuffer(B.READ_FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(A,F,Z,W,q,me,we,ge=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we]),Array.isArray(Me)&&(Me=Me[0]),Me)if(F>=0&&F<=A.width-W&&Z>=0&&Z<=A.height-q){let Le=de.getBoundFramebuffer(B.READ_FRAMEBUFFER);de.bindFramebuffer(B.READ_FRAMEBUFFER,Me);let He=A.textures[ge],it=He.format,Ce=He.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ge);let Qe=_u(He);if(Qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ot),B.bufferData(B.PIXEL_PACK_BUFFER,me.byteLength,B.STREAM_READ),B.readPixels(F,Z,W,q,le.convert(it),le.convert(Ce),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(B.READ_FRAMEBUFFER,Le);let _t=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ih(B,_t,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ot),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,me),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ot),B.deleteSync(_t),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,Z=0){let W=Math.pow(2,-Z),q=Math.floor(A.image.width*W),me=Math.floor(A.image.height*W),we=F!==null?F.x:0,ge=F!==null?F.y:0;Ye.setTexture2D(A,0),de.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,we,ge,q,me),de.unbindTexture()},this.copyTextureToTexture=function(A,F,Z=null,W=null,q=0,me=0){let we,ge,Me,Le,He,it,Ce,Qe,Ot,_t=A.isCompressedTexture?A.mipmaps[me]:A.image;if(Z!==null)we=Z.max.x-Z.min.x,ge=Z.max.y-Z.min.y,Me=Z.isBox3?Z.max.z-Z.min.z:1,Le=Z.min.x,He=Z.min.y,it=Z.isBox3?Z.min.z:0;else{let ot=Math.pow(2,-q);we=Math.floor(A.width*ot),ge=Math.floor(A.height*ot),A.isDataArrayTexture?Me=_t.depth:A.isData3DTexture?Me=Math.floor(_t.depth*ot):Me=1,Le=0,He=0,it=0}W!==null?(Ce=W.x,Qe=W.y,Ot=W.z):(Ce=0,Qe=0,Ot=0);let gt=le.convert(F.format),rn=le.convert(F.type),Te;F.isData3DTexture?(Ye.setTexture3D(F,0),Te=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ye.setTexture2DArray(F,0),Te=B.TEXTURE_2D_ARRAY):(Ye.setTexture2D(F,0),Te=B.TEXTURE_2D),de.activeTexture(B.TEXTURE0),de.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),de.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),de.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let _n=de.getParameter(B.UNPACK_ROW_LENGTH),ut=de.getParameter(B.UNPACK_IMAGE_HEIGHT),rs=de.getParameter(B.UNPACK_SKIP_PIXELS),an=de.getParameter(B.UNPACK_SKIP_ROWS),ia=de.getParameter(B.UNPACK_SKIP_IMAGES);de.pixelStorei(B.UNPACK_ROW_LENGTH,_t.width),de.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_t.height),de.pixelStorei(B.UNPACK_SKIP_PIXELS,Le),de.pixelStorei(B.UNPACK_SKIP_ROWS,He),de.pixelStorei(B.UNPACK_SKIP_IMAGES,it);let Ii=A.isDataArrayTexture||A.isData3DTexture,as=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let ot=ze.get(A),Kt=ze.get(F),Xn=ze.get(ot.__renderTarget),wt=ze.get(Kt.__renderTarget);de.bindFramebuffer(B.READ_FRAMEBUFFER,Xn.__webglFramebuffer),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let qt=0;qt<Me;qt++)Ii&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ze.get(A).__webglTexture,q,it+qt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ze.get(F).__webglTexture,me,Ot+qt)),B.blitFramebuffer(Le,He,Le+we,He+ge,Ce,Qe,Ce+we,Qe+ge,B.DEPTH_BUFFER_BIT,B.NEAREST);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||ze.has(A)){let ot=ze.get(A),Kt=ze.get(F);de.bindFramebuffer(B.READ_FRAMEBUFFER,U),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let Xn=0;Xn<Me;Xn++)Ii?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ot.__webglTexture,q,it+Xn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ot.__webglTexture,q),as?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Kt.__webglTexture,me,Ot+Xn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Kt.__webglTexture,me),q!==0?B.blitFramebuffer(Le,He,Le+we,He+ge,Ce,Qe,Ce+we,Qe+ge,B.COLOR_BUFFER_BIT,B.NEAREST):as?B.copyTexSubImage3D(Te,me,Ce,Qe,Ot+Xn,Le,He,we,ge):B.copyTexSubImage2D(Te,me,Ce,Qe,Le,He,we,ge);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else as?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Te,me,Ce,Qe,Ot,we,ge,Me,gt,rn,_t.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Te,me,Ce,Qe,Ot,_t.width,_t.height,Me,gt,_t.data):B.texSubImage3D(Te,me,Ce,Qe,Ot,we,ge,Me,gt,rn,_t):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,me,Ce,Qe,we,ge,gt,rn,_t.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,me,Ce,Qe,_t.width,_t.height,gt,_t.data):B.texSubImage2D(B.TEXTURE_2D,me,Ce,Qe,we,ge,gt,rn,_t);de.pixelStorei(B.UNPACK_ROW_LENGTH,_n),de.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ut),de.pixelStorei(B.UNPACK_SKIP_PIXELS,rs),de.pixelStorei(B.UNPACK_SKIP_ROWS,an),de.pixelStorei(B.UNPACK_SKIP_IMAGES,ia),me===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Te),de.unbindTexture()},this.initRenderTarget=function(A){ze.get(A).__webglFramebuffer===void 0&&Ye.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ye.setTextureCube(A,0):A.isData3DTexture?Ye.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ye.setTexture2DArray(A,0):Ye.setTexture2D(A,0),de.unbindTexture()},this.resetState=function(){X=0,k=0,G=null,de.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Xc=(i,e,t)=>new V(i,e,t),Fe={t:{value:0},camP:{value:Xc(0,0,0)},mir:{value:0},res:{value:new Je(1,1)},ref:{value:null},refOn:{value:0},fogC:{value:new We(.012,.014,.022)},fogK:{value:.006},dP:{value:Array.from({length:6},()=>Xc(0,-99,0))},dC:{value:Array.from({length:6},()=>Xc(0,0,0))},lmR:{value:8},tarj:{value:0},amb:{value:new We(.17,.21,.3)},suel:{value:new We(.1,.085,.08)},exc:{value:0},inf:{value:0}};async function al(i){let e=await fetch(i);if(!e.ok)throw Error(i+" "+e.status);if(!("DecompressionStream"in self))throw Error("navegador antiguo");return await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}var tr="uniform vec3 dP[6];uniform vec3 dC[6];vec3 dyn(vec3 p,vec3 n){vec3 s=vec3(0.);for(int i=0;i<6;i++){vec3 l=dP[i]-p;float d2=dot(l,l);float w=max(0.,1.-d2/330.);s+=dC[i]*(max(dot(n,l)/sqrt(d2+.01),0.)*.8+.2)*w*w/(d2+3.6);}return s;}",nr="uniform vec3 fogC;uniform float fogK;vec3 nie(vec3 c,float d){return mix(c,fogC,1.-exp(-d*fogK));}";function ol(i){let e=new DataView(i),t=e.getUint32(0,!0);return{J:JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),b:4+t,buf:i}}var Ix=Fr.fromHalfFloat;function gf(i,e,t,n){let s=i.J[e],r=s.n,a=new zt,o=(f,_)=>new f(i.buf.slice(i.b+_[0],i.b+_[0]+_[1]*f.BYTES_PER_ELEMENT)),l=o(Int16Array,s.p),u=o(Uint16Array,s.uv),h=o(Uint16Array,s.lm),p=o(Int8Array,s.nr),d=o(Uint8Array,s.col),x=o(Uint8Array,s.em),v=new Int16Array(r*16),y=new Float32Array(r*8),g=new Uint16Array(r*8),m=new Int8Array(r*16),c=new Uint8Array(r*16),b=new Float32Array(r*12),M=new Uint32Array(r*6);for(let f=0;f<r;f++){let _=Math.pow(2,x[3*r+f]-128)/255;for(let P=0;P<4;P++){let C=f*4+P;for(let R=0;R<3;R++)v[C*4+R]=l[R*r*4+C],m[C*4+R]=p[R*r+f],c[C*4+R]=d[R*r+f],b[C*3+R]=x[R*r+f]*_;for(let R=0;R<2;R++)y[C*2+R]=Ix(u[R*r*4+C]),g[C*2+R]=h[R*r*4+C]}M.set([f*4,f*4+1,f*4+2,f*4,f*4+2,f*4+3],f*6)}a.setAttribute("position",new De(v,4)),a.setAttribute("normal",new De(m,4,!0)),a.setAttribute("uv",new De(y,2)),a.setAttribute("uvl",new De(g,2,!0)),a.setAttribute("col",new De(c,4,!0)),a.setAttribute("emi",new De(b,3)),a.setIndex(new De(M,1));let T=[];s.g.forEach(([f,_,P],C)=>{a.addGroup(_*6,P*6,C),T.push(Lx(f,e,t,n))});let S=new Ge(a,T);return S.position.set(...s.c),S.scale.setScalar(s.s),S.frustumCulled=!1,S.updateMatrixWorld(),S.matrixAutoUpdate=!1,S}function Lx(i,e,t,n){let s=["asfalto","acera","losa","albero"].includes(i)&&(e==="A"||e==="B"),r=["ladrillo","crema","revoco"].includes(i),a={coche:.9,cristal:1.3,ventanas:1.7,bajos:1.1,liso:.12}[i]||0,o={coche:"liso",cristal:"liso"}[i]||i,l=["ladrillo","crema","acera","asfalto","losa","albero","hormigon","revoco"].includes(i),u=i==="calca";return new et({name:i,glslVersion:ht,...u?{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}:{},uniforms:{...Fe,tC:{value:t[o]},tN:{value:l?t[o+"_n"]:null},tE:{value:t[o+"_e"]||t[o]},tL:{value:t["L"+e]},tR:{value:t.ruido},env:{value:n},bri:{value:a}},defines:{...s?{SUELO:1}:{},...i==="asfalto"?{ASF:1}:{},...i==="albero"?{ALB:1}:{},...r?{MURO:1}:{},...u?{CAL:1}:{},...a&&e!=="D"?{BRI:1}:{},...l?{NM:1}:{},...["ventanas","bajos"].includes(i)?{EMT:1}:{},...i==="rotulos"?{ROT:1}:{},...i==="mosaico"?{MOS:1}:{},...i==="cesped"?{CES:1}:{},...e==="D"?{EST:1}:{},...e==="C"?{TUN:1}:{}},vertexShader:"in vec2 uvl;in vec3 col,emi;out vec2 u,ul;out vec3 vc,ve,wp,wn;void main(){u=uv;ul=uvl;vc=col*1.4167;ve=emi;vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;wn=normal;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;in vec2 u,ul;in vec3 vc,ve,wp,wn;out vec4 o;uniform sampler2D tC,tN,tE,tL,tR,ref;uniform samplerCube env;uniform vec3 camP;uniform vec2 res;uniform float mir,refOn,bri,lmR,t;${tr}${nr}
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
  }`})}var Dx={0:[0],1:[1,0],2:[2,6,10,2],3:[3],4:[4,7,4,8],5:[5,8,4,5]},Nx=[1,1,.27,.45,.3,.85,.24,.3,.42,.62,.37];function xf(i,e,t){let n=i.J.nb,s=i.J.fr,r=i.J.na,a=i.J.tipos,o=a.length,l=(G,Y)=>new G(i.buf.slice(i.b+Y[0],i.b+Y[0]+Y[1]*G.BYTES_PER_ELEMENT)),u=l(Int16Array,i.J.q),h=new Float32Array(u.length);for(let G=0;G<h.length;G++)h[G]=u[G]/32767;let p=new Vi(h,n*2,o*r*s,Mn,wn);p.needsUpdate=!0;let d=G=>new et({glslVersion:ht,uniforms:{...Fe,tb:{value:p},tG:{value:t.gente},tD:{value:t.dorsal},imp:{value:0}},defines:{NW:G?2:4,CERCA:G?0:1},vertexShader:`
   in float mt;in vec2 tu;in vec4 jo,we;in vec4 iP,iA,iC1,iC2,iL,iK;uniform sampler2D tb;out vec3 n,wp,rp;out vec2 u;flat out float m,ca;flat out vec4 c1,c2,vk;out vec4 vl;
   vec4 F(int c,float f){return texelFetch(tb,ivec2(c,int(f)),0);}
   vec3 giro(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
   void main(){float f=fract(iA.z)*${s}.;float f0=floor(f),f1=mod(f0+1.,${s}.),k=f-f0;float b=(iA.x*${r}.+iA.y)*${s}.;vec3 p=position,nn=normal,q=vec3(0.),g=vec3(0.),q2=vec3(0.);float W=0.;
    for(int i=0;i<NW;i++){float w=we[i];if(w<.01)continue;W+=w;int c=int(jo[i])*2;vec4 a0=F(c,b+f0),a1=F(c,b+f1);if(dot(a0,a1)<0.)a1=-a1;vec4 r=normalize(mix(a0,a1,k));vec3 t=mix(F(c+1,b+f0).xyz,F(c+1,b+f1).xyz,k)*4.;q+=w*(giro(r,p)+t);g+=w*giro(r,nn);
     #if CERCA
     if(iK.w>.004){float bb=(iA.x*${r}.+floor(iK.z))*${s}.+floor(fract(iK.z)*${s}.);vec4 r2=normalize(F(c,bb));q2+=w*(giro(r2,p)+F(c+1,bb).xyz*4.);}
     #endif
     }
    #if CERCA
    if(iK.w>.004)q=mix(q,q2,iK.w);
    #endif
    q/=W;q*=iA.w;if(mt>1.5){}if(mt>1.5&&iK.x<.5)q=vec3(0.,-50.,0.);float c=cos(iP.w),s=sin(iP.w);mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c);wp=R*q+iP.xyz;n=R*normalize(g+vec3(0.,1e-5,0.));rp=position;m=mt;u=tu;ca=iA.x;c1=iC1;c2=iC2;vl=iL;vk=iK;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`precision highp float;precision highp sampler2DArray;in vec3 n,wp,rp;in vec2 u;flat in float m,ca;flat in vec4 c1,c2,vk;in vec4 vl;out vec4 o;uniform vec3 camP,amb,suel;uniform float mir,imp;uniform sampler2D tD;uniform sampler2DArray tG;${tr}${nr}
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
    o=vec4(nie(c,length(camP-wp)),1.);}`}),x=[d(0),d(1)],v=[26,120],y=[],g=new Nt;a.forEach((G,Y)=>[0,1].forEach(ee=>{let ae=G.lod[ee],oe=new Qt,Ue=l(Int16Array,ae.p),K=l(Int8Array,ae.n),fe=l(Uint16Array,ae.u),Se=Ue.length/3,Pe=new Float32Array(Ue.length),ue=new Float32Array(Ue.length),Ne=new Float32Array(fe.length);for(let Be=0;Be<Ue.length;Be++)Pe[Be]=Ue[Be]/1e4,ue[Be]=K[Be]/127;for(let Be=0;Be<fe.length;Be++)Ne[Be]=fe[Be]/8192;oe.setAttribute("position",new De(Pe,3)),oe.setAttribute("normal",new De(ue,3)),oe.setAttribute("tu",new De(Ne,2)),oe.setAttribute("mt",new De(Float32Array.from(l(Uint8Array,ae.m)),1)),oe.setAttribute("jo",new De(Float32Array.from(l(Uint8Array,ae.j)),4)),oe.setAttribute("we",new De(l(Uint8Array,ae.w),4,!0)),oe.setIndex(new De(l(Uint16Array,ae.i),1));let J={};for(let Be of["iP","iA","iC1","iC2","iL","iK"])J[Be]=new vt(new Float32Array(v[ee]*4),4),J[Be].setUsage(In),oe.setAttribute(Be,J[Be]);oe.instanceCount=0;let Ee=new Ge(oe,x[ee]);Ee.frustumCulled=!1,g.add(Ee),y.push({M:Ee,g:oe,at:J,n:0,mx:v[ee],k:Y,L:ee})}));let m=new Qt;m.setAttribute("position",new De(new Float32Array([-1,0,1,1,0,1,1,0,-1,-1,0,-1]),3)),m.setIndex([0,1,2,0,2,3]);let c=new vt(new Float32Array(420*4),4);m.setAttribute("iP",c),m.instanceCount=0;let b=new vt(new Float32Array(420*4),4);m.setAttribute("iD",b),b.setUsage(In);let M=new Ge(m,new et({glslVersion:ht,side:At,uniforms:{mir:Fe.mir},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,vertexShader:"in vec4 iP,iD;out vec2 q;flat out float f;void main(){vec2 d=iD.xy,s=vec2(-d.y,d.x);q=vec2(position.x*.62,mix(-.62,1.95,position.z*.5+.5));f=iD.z;vec2 w=d*q.y+s*q.x;gl_Position=projectionMatrix*viewMatrix*vec4(iP.xyz+vec3(w.x,.012,w.y),1.);}",fragmentShader:"precision mediump float;in vec2 q;flat in float f;out vec4 o;uniform float mir;void main(){if(mir>.5)discard;float c=length(q*vec2(1./.40,1./.34)),h=.66*pow(max(1.-c*.72,0.),1.15)+.30*(1.-smoothstep(.2,1.,c));float y=max(q.y,0.)/1.8,an=.17+.10*y;float l=(1.-smoothstep(an*.35,an*1.7,abs(q.x)))*smoothstep(-.12,.12,q.y)*(1.-smoothstep(.15,1.,y))*.62*f;o=vec4(.010,.008,.012,1.-(1.-min(h,.86))*(1.-l));}"}));M.frustumCulled=!1,M.renderOrder=2,g.add(M);let T=900,S=new Qt;S.setAttribute("position",new De(new Float32Array([-.575,0,0,.575,0,0,.575,2.3,0,-.575,2.3,0]),3)),S.setIndex([0,1,2,0,2,3]);let f={};for(let G of["iP","iQ","iL"])f[G]=new vt(new Float32Array(T*4),4),f[G].setUsage(In),S.setAttribute(G,f[G]);S.instanceCount=0;let _=new et({glslVersion:ht,uniforms:{...Fe,tC:{value:null}},vertexShader:"in vec4 iP,iQ,iL;out vec2 u;out vec3 lz,w;uniform vec3 camP;uniform float mir;void main(){vec3 p=iP.xyz;vec2 v=normalize(camP.xz-p.xz);float fr=dot(v,vec2(sin(iP.w),cos(iP.w))),la=dot(vec2(v.y,-v.x),vec2(sin(iP.w),cos(iP.w)));vec2 q=position.xy;p.xz+=vec2(v.y,-v.x)*q.x;p.y+=q.y;float f=iQ.y;if(fr<0.)f+=1.;u=vec2((iQ.x+q.x/1.15+.5)/16.,(f+q.y/2.3)/8.);float I=iL.w;vec3 c=mix(vec3(1.,.74,.48),vec3(.92,.97,1.),step(9.,I));if(I>9.)I-=10.;lz=c*I*.62+vec3(.02,.025,.04);w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec2 u;in vec3 lz,w;out vec4 o;uniform sampler2D tC;uniform vec3 camP;${tr}${nr}void main(){vec4 c=texture(tC,u);if(c.a<.42)discard;vec3 a=c.rgb/max(c.a,.01);o=vec4(nie(a*(lz+dyn(w,vec3(0.,.3,0.))),length(camP-w)),1.);}`}),P=new Ge(S,_);P.frustumCulled=!1,g.add(P);let C=a.map(G=>G.h);function R(G,Y,ee,ae=75,oe=13,Ue=99,K=9){let fe=Math.hypot(ee.x,ee.z)||1,Se=ee.x/fe,Pe=ee.z/fe;for(let J of y)J.n=0;let ue=0,Ne=0;for(let J of G){if(J.ocu)continue;let Ee=J.x-Y.x,Be=J.z-Y.z,ct=Math.hypot(Ee,Be);if(ct>ae&&!J.jug||ct<.55)continue;if(ct>2){let dt=Ee*Se+Be*Pe;if(dt<-.4||Math.abs(Ee*Pe-Be*Se)>dt*K+1.3)continue}if(ct>Ue&&!J.jug&&J.co!==void 0){if(Ne>=T)continue;let dt=Ne++*4;f.iP.array.set([J.x,J.y+(J.a>3?Math.abs(Math.sin(J.f*12.57))*.1:0),J.z,J.r],dt),f.iQ.array.set([J.co,J.a<2?J.f*2%1<.5?4:6:J.a>3?2:0,0,0],dt),f.iL.array.set(J.l||(J.l=e(J.x,J.y,J.z)),dt);continue}let Ze=y[J.k*2+(ct<oe?0:1)];if(Ze.n>=Ze.mx&&(Ze=y[J.k*2+1]),Ze.n>=Ze.mx)continue;let Rt=Ze.n++*4,mt=Ze.at;mt.iP.array.set([J.x,J.y,J.z,J.r],Rt);{J.va===void 0&&(J.va=(J.f*97|0)%4,J.g=J.f,J.fp=J.f);let dt=Dx[J.a],at=J.fila??(J.a===0&&J.cor2?9:(J.ben||J.bd)&&J.a===5?5:dt[J.va%dt.length]),vn=((J.f-J.fp)%1+1)%1;J.fp=J.f;{let Ft=Fe.t.value;J.roA!==at&&(J.roA!==void 0&&Ft-(J.tv||-9)<.2&&(J.kv=J.roA+Math.min(.999,J.gA||0),J.tc=Ft),J.roA=at),J.tv=Ft,J.mx=J.tc===void 0?0:Math.max(0,1-(Ft-J.tc)/.42),J.mx=J.mx*J.mx*(3-2*J.mx)}J.g=(J.g+vn*Nx[at])%1,J.gA=J.fila===void 0?J.g:J.f,mt.iA.array.set([J.k,at,J.fila===void 0?J.g:J.f,J.e],Rt)}if(mt.iC1.array.set(J.c1,Rt),mt.iC2.array.set([J.c2[0],J.c2[1],J.c2[2],C[J.k]],Rt),J.ro_[2]=J.kv||0,J.ro_[3]=J.mx,mt.iK.array.set(J.ro_,Rt),mt.iL.array.set(J.l||(J.l=e(J.x,J.y,J.z)),Rt),ue<420&&ct<46){let dt=J.l,at=Math.hypot(dt[0],dt[2])||1,vn=Math.min(1,at/(Math.abs(dt[1])*.6+at+.01));b.array.set([-dt[0]/at,-dt[2]/at,dt[3]>9?.25:vn*Math.min(1,dt[3]*.9),0],ue*4),c.array.set([J.x,J.y,J.z,0],ue++*4)}}for(let J of y)if(J.g.instanceCount=J.n,J.M.visible=J.n>0,J.n)for(let Ee in J.at)J.at[Ee].clearUpdateRanges(),J.at[Ee].addUpdateRange(0,J.n*4),J.at[Ee].needsUpdate=!0;if(S.instanceCount=Ne,P.visible=Ne>0&&!!_.uniforms.tC.value,Ne)for(let J in f)f[J].clearUpdateRanges(),f[J].addUpdateRange(0,Ne*4),f[J].needsUpdate=!0;m.instanceCount=ue,M.visible=ue>0,c.needsUpdate=b.needsUpdate=!0}let N=20,L=new kn,U=new V,z=new V,X=(G,Y,ee,ae)=>{let oe=((G*r+Y)*s+ee)*n*8+N*8;L.set(h[oe],h[oe+1],h[oe+2],h[oe+3]).normalize();let Ue=G>=9&&G<=11;return ae.set(Ue?-.572:-.633,Ue?.988:.977,Ue?.058:.1).applyQuaternion(L),ae.x+=h[oe+4]*4,ae.y+=h[oe+5]*4,ae.z+=h[oe+6]*4,ae};function k(G,Y){if(G.roA===void 0)return null;let ee=(G.gA%1+1)%1*s,ae=Math.floor(ee)%s;X(G.k,G.roA,ae,U).lerp(X(G.k,G.roA,(ae+1)%s,z),ee-Math.floor(ee)),G.mx>.004&&U.lerp(X(G.k,Math.floor(G.kv),Math.floor(G.kv%1*s),z),G.mx);let oe=Math.cos(G.r),Ue=Math.sin(G.r),K=G.e;return Y.set(G.x+(oe*U.x+Ue*U.z)*K,G.y+U.y*K,G.z+(-Ue*U.x+oe*U.z)*K),Y}return{mano:k,grupo:g,pinta:R,lotes:y,mats:x,alturas:C,lejanos:_,som:M,FM:P}}function vf(i){let e={type:nn,magFilter:Lt,minFilter:Lt,depthBuffer:!1},t,n=[],s=null,r=new Xi(-1,1,1,-1,0,1),a=new Ge(new hn(2,2));a.frustumCulled=!1;let o=new Oi;o.add(a);let l="out vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",u=(v,y,g)=>new et({glslVersion:ht,uniforms:y,vertexShader:l,fragmentShader:"precision highp float;in vec2 v;out vec4 o;"+v,depthTest:!1,depthWrite:!1,...g}),h=u("uniform sampler2D t;uniform vec2 px;uniform float um;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 q=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=min(texture(t,v+q*px).rgb,vec3(40.));}c*=.25;if(um>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(um*.5,um*2.,m);}o=vec4(c,1.);}",{t:{value:null},px:{value:new Je},um:{value:0}}),p=u("uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture(t,v).rgb*4.;for(int i=0;i<4;i++){vec2 q=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=texture(t,v+q*px).rgb*2.;c+=texture(t,v+(i<2?vec2(q.x,0.):vec2(0.,q.x))*px*2.).rgb;}o=vec4(c/16.,1.);}",{t:{value:null},px:{value:new Je}},{blending:xs,transparent:!0}),d=u(`uniform sampler2D t,b;uniform vec2 res;uniform float s,vi,ne,fl,dof;
   vec3 agx(vec3 c){c=max(c,0.);const mat3 A=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);const mat3 I=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);const mat3 R=mat3(vec3(.6274,.0691,.0164),vec3(.3293,.9195,.0880),vec3(.0433,.0113,.8956));const mat3 Q=mat3(vec3(1.6605,-.1246,-.0182),vec3(-.5876,1.1329,-.1006),vec3(-.0728,-.0083,1.1187));c=A*(R*c);c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.28));c=mix(vec3(l),c,1.28);c=I*c;c=pow(max(vec3(0.),c),vec3(2.2));return clamp(Q*c,0.,1.);}
   float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   void main(){vec2 d=v-.5;float r=dot(d,d);vec2 ca=d*r*.0035;vec3 c=vec3(texture(t,v+ca).r,texture(t,v).g,texture(t,v-ca).b);vec3 g=texture(b,v).rgb;if(dof>0.){c=mix(c,g*1.6,dof);}c+=g*.07;c*=1.-vi*smoothstep(.10,.62,r);c=agx(c*EXPO);float l=dot(c,vec3(.3,.6,.1));c=mix(c,vec3(0.),ne);c=mix(c,vec3(1.),fl);c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(v*res+fract(s)*91.)-.5)*.014;o=vec4(c,1.);}`.replace("c=agx(c*EXPO)","c=agx(c*ex)").replace("uniform float s,","uniform float ex,s,"),{t:{value:null},b:{value:null},ex:{value:1},s:{value:0},res:{value:new Je},vi:{value:.75},ne:{value:1},fl:{value:0},dof:{value:0}}),x=(v,y)=>{a.material=v,i.setRenderTarget(y),i.render(o,r)};return{fi:d.uniforms,tam(v,y,g){t&&t.dispose(),n.forEach(b=>b.dispose()),t=new Xt(v,y,{...e,depthBuffer:!0,samples:g}),n=[];let m=v,c=y;for(let b=0;b<5;b++)m=Math.max(2,m>>1),c=Math.max(2,c>>1),n.push(new Xt(m,c,e));d.uniforms.res.value.set(v,y)},get S(){return t},fin(v,y=null){let g=i.autoClear;i.autoClear=!1;let m=t;n.forEach((c,b)=>{h.uniforms.t.value=m.texture,h.uniforms.px.value.set(.5/m.width,.5/m.height),h.uniforms.um.value=b?0:v,x(h,c),m=c});for(let c=n.length-1;c>0;c--)p.uniforms.t.value=n[c].texture,p.uniforms.px.value.set(1/n[c].width,1/n[c].height),x(p,n[c-1]);d.uniforms.t.value=t.texture,d.uniforms.b.value=n[0].texture,x(d,y),i.autoClear=g}}}function _f(i,e,t,n){let s=new Nt,r=(v,y)=>new v(i.buf.slice(i.b+y[0],i.b+y[0]+y[1]*v.BYTES_PER_ELEMENT)),a=[],o=v=>`in vec4 iP,iL;in vec2 iR;${v?"in vec2 ha;":""}out vec2 u;out vec3 w,n;out vec4 l;out float ao,br;uniform float t;void main(){u=uv;l=iL;float c=cos(iR.x),s=sin(iR.x);mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c);vec3 p=position;float h=max(p.y-2.,0.);float v=t*.9+iP.x*.35+iP.z*.21;p.xz+=vec2(sin(v),cos(v*.83))*h*h*.0011;${v?"float q=t*2.3+position.x*2.1+position.z*1.7+iP.x;p+=vec3(sin(q),sin(q*1.31+1.),cos(q*.87))*.018*(.6+.4*sin(t*.37+iP.z));ao=ha.x*1.275;br=ha.y*1.275;":"ao=mix(1.,.62,smoothstep(2.4,5.5,position.y));br=1.;"}n=R*normal;w=R*(p*iP.w)+iP.xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,l="vec3 cie(vec3 N){float a=dot(N,vec3(.70,.16,-.62));vec3 c=mix(vec3(.085,.085,.10),vec3(.21,.235,.31),N.y*.5+.5);return c+vec3(.30,.19,.13)*pow(max(a,0.),2.);}",u=new et({glslVersion:ht,side:At,alphaToCoverage:!0,uniforms:{...Fe,tC:{value:t.hojas}},vertexShader:o(1),fragmentShader:`precision highp float;in vec2 u;in vec3 w,n;in vec4 l;in float ao,br;out vec4 o;uniform sampler2D tC;uniform vec3 camP;uniform float mir;${tr}${nr}${l}
   void main(){vec2 dx=dFdx(u*2048.),dy=dFdy(u*2048.);float lod=.5*log2(max(max(dot(dx,dx),dot(dy,dy)),1.));vec4 t=texture(tC,u,-.35);float a=t.a*(1.+max(lod-.5,0.)*.24);a=clamp((a-.42)/max(fwidth(a),.0001)+.5,0.,1.);if(a<.06)discard;
   vec3 N=normalize(n),V=camP-w;float d=length(V);V/=d;vec3 Ld=normalize(l.xyz+vec3(0.,.001,0.));vec3 al=t.rgb*br*.92;al=mix(vec3(dot(al,vec3(.3,.6,.1))),al,.70)*vec3(1.,.97,.92);float k=max(dot(N,Ld)*.62+.38,0.);
   // luz que atraviesa la hoja: a contraluz del cielo encendido y de la farola
   float con=pow(max(dot(-V,normalize(vec3(.74,.10,-.66))),0.),3.)*.9+pow(max(dot(-V,Ld),0.),2.)*l.w*.10;
   vec3 c=al*(vec3(1.,.76,.50)*l.w*k*k*.56*mix(.22,1.,ao)+cie(N)*ao*1.75+dyn(w,N)*mix(.35,1.,ao))+al*al*vec3(1.5,1.7,.7)*con*ao*.30;
   o=vec4(nie(c,d),mir>.5?1.:a);}`}),h=v=>new et({glslVersion:ht,uniforms:{...Fe,tC:{value:t[v==="pl"?"corteza_pl":"corteza_ja"]}},vertexShader:o(0),fragmentShader:`precision highp float;in vec2 u;in vec3 w,n;in vec4 l;in float ao,br;out vec4 o;uniform sampler2D tC;uniform vec3 camP;${tr}${nr}${l}void main(){vec3 N=normalize(n);vec3 a=texture(tC,u).rgb;vec3 Ld=normalize(l.xyz+vec3(0.,.001,0.));float k=max(dot(N,Ld)*.8+.2,0.),d=length(camP-w);vec3 c=a*(vec3(1.,.76,.50)*l.w*k*.60+cie(N)*ao*1.35+dyn(w,N));o=vec4(nie(c,d),1.);}`}),p={pl:h("pl"),ja:h("ja"),na:h("na")};i.J.forEach((v,y)=>{let g=e.filter(T=>T[4]===y);if(!g.length)return;let m=g.length,c=new Float32Array(m*4),b=new Float32Array(m*2),M=new Float32Array(m*4);v.lod.forEach((T,S)=>{let f=(_,P,C)=>{let R=r(_,P),N=new Float32Array(R.length);for(let L=0;L<R.length;L++)N[L]=R[L]/C;return N};for(let _ of[0,1]){let P=new Qt;if(P.setAttribute("position",new De(f(Int16Array,_?T.hp:T.p,2e3),3)),P.setAttribute("normal",new De(f(Int8Array,_?T.hn:T.n,127),3)),P.setAttribute("uv",new De(_?f(Uint16Array,T.hu,65535):f(Int16Array,T.u,4096),2)),_){P.setAttribute("ha",new De(f(Uint8Array,T.ha,255),2));let N=P.attributes.position.count/4,L=new Uint16Array(N*6);for(let U=0;U<N;U++)L.set([U*4,U*4+1,U*4+2,U*4,U*4+2,U*4+3],U*6);P.setIndex(new De(L,1))}else P.setIndex(new De(r(Uint16Array,T.i),1));let C={iP:new vt(new Float32Array(m*4),4),iL:new vt(new Float32Array(m*4),4),iR:new vt(new Float32Array(m*2),2)};for(let N in C)C[N].setUsage(In),P.setAttribute(N,C[N]);P.instanceCount=0;let R=new Ge(P,_?u:p[v.e]);R.frustumCulled=!1,s.add(R),a.push({X:R,g:P,at:C,lo:S,M:g})}})});for(let v of e){let y=v[4]>4?2.6:5.2,g=n(v[0],v[1]+y*v[3]-1.3,v[2],1);v.l=g,v.c=0}let d=1e9,x=1e9;return{G:s,L:e,pon(v,y,g,m,c,b=9){let M=Math.round(Math.atan2(g,m)*14)+b*1e3;if(!(!c&&Math.hypot(v-d,y-x)<.5&&s.userData.a===M)){d=v,x=y,s.userData.a=M;{let T=Math.hypot(g,m)||1;g/=T,m/=T}for(let T of e){let S=T[0]-v,f=T[2]-y,_=Math.hypot(S,f);T.c=_>26?1:_<23?0:T.c;{let P=S*g+f*m;T.v=_<7||P>-3&&Math.abs(S*m-f*g)<Math.max(P,0)*(b+.06)+5.5}}for(let T of a){let S=0;for(let f of T.M)f.v&&f.c===T.lo&&(T.at.iP.array.set([f[0],f[1],f[2],f[3]],S*4),T.at.iL.array.set(f.l,S*4),T.at.iR.array.set([f[5],0],S*2),S++);if(T.g.instanceCount=S,T.X.visible=S>0,S)for(let f in T.at)T.at[f].needsUpdate=!0}}}}}function yf(){let i=window.CYCAudio,e=self.OfflineAudioContext||self.webkitOfflineAudioContext,t="?v=6",n,s,r,a=!1,o={},l={},u={},h=!1;function p(){if(a||(i.enter(),!i.wake()))return;n=i.ac,s=n.createGain(),s.gain.value=.95;let f=n.createDynamicsCompressor();f.threshold.value=-12,f.ratio.value=5,s.connect(f),f.connect(i.out),a=!0,r=n.createGain(),r.gain.value=0;for(let[_,P]of[[.17,.34],[.31,.24],[.52,.15]]){let C=n.createDelay(1),R=n.createGain(),N=n.createBiquadFilter();C.delayTime.value=_,R.gain.value=P,N.type="lowpass",N.frequency.value=2200,r.connect(C),C.connect(N),N.connect(R),R.connect(s)}}function d(f,_=.8,{t:P=0,pan:C=0,rate:R=1,corte:N=0,eco:L=0}={}){if(!a||!l[f]||_<.004)return 0;let U=n.createBufferSource(),z=n.createGain();U.buffer=l[f],U.playbackRate.value=R,z.gain.value=_;let X=U;if(N){let k=n.createBiquadFilter();k.type="lowpass",k.frequency.value=N,X.connect(k),X=k}if(C&&n.createStereoPanner){let k=n.createStereoPanner();k.pan.value=Math.max(-1,Math.min(1,C)),X.connect(k),X=k}return X.connect(z),z.connect(s),L&&z.connect(r),U.start(P||n.currentTime),U.buffer.duration/R}function x(f,_,P,C,R,N="sine"){let L=n.createOscillator(),U=n.createGain();L.type=N,L.frequency.setValueAtTime(_,f),L.frequency.exponentialRampToValueAtTime(P,f+C),U.gain.setValueAtTime(1e-4,f),U.gain.exponentialRampToValueAtTime(R,f+.004),U.gain.exponentialRampToValueAtTime(1e-4,f+C),L.connect(U),U.connect(s),L.start(f),L.stop(f+C+.03)}let v=.52,y=[[[0,1,1],[1,1,1],[2,1,1],[2.5,1,1],[3,1,1],[4,0,1],[4.5,0,1],[5,0,1],[5.5,0,1],[6.5,1,1],[7,1,1]],[[0,1,0],[1,1,1],[2,1,0],[3,1,1],[4,1,0],[5,1,1],[6,1,0],[6.5,1,0],[7,1,1]]],g=0,m=0,c=0,b=0,M=16e3,T=0,S=[];return{ini:p,toca:d,yt:!1,get on(){return a},get listo(){return!!u.gente},get tiene(){return h},async trae(f){try{let _=await(await fetch(f+"lista.json"+t)).json();h=!!(_.cantico_calle&&_.cantico_grada),await Promise.all(Object.entries(_).map(async([P,C])=>{let R=await fetch(f+C+t);if(!R.ok)return;let N=await R.arrayBuffer();if(e)try{l[P]=await new e(1,1,44100).decodeAudioData(N.slice(0));return}catch{}o[P]=N}))}catch{}},async prepara(){if(a){await Promise.all(Object.keys(o).map(async f=>{try{l[f]=await n.decodeAudioData(o[f])}catch{}})),o={};for(let f of["gente","grada","cantico_calle","cantico_grada"])if(l[f]){let _=n.createBufferSource(),P=n.createBiquadFilter(),C=n.createGain();_.buffer=l[f],_.loop=!0,P.type="lowpass",P.frequency.value=8e3,C.gain.value=0,_.connect(P),P.connect(C),C.connect(s),_.start(0,f==="gente"?Math.random()*20:0),u[f]={g:C,f:P}}}},fondo(f,_,P=9e3,C=.5){let R=u[f];R&&(R.g.gain.setTargetAtTime(_,n.currentTime,C),R.f.frequency.setTargetAtTime(P,n.currentTime,C))},eco(f){a&&r.gain.setTargetAtTime(f,n.currentTime,.4)},paso(f=.05,_=0){a&&x(n.currentTime,_?150:120,_?70:58,.06,f*1.6)},pita(){d("pito",.5,{eco:1})},tin(){d("vaso",.75,{rate:.97+Math.random()*.06})},bip(){if(!a)return;let f=n.currentTime;x(f,1560,1559,.1,.1,"square"),x(f+.14,2090,2089,.16,.1,"square"),x(f+.45,140,60,.09,.5),x(f+.62,110,50,.13,.5)},trago(){if(!a)return;let f=n.currentTime;for(let _=0;_<3;_++)x(f+_*.42,210,130,.13,.1)},bengala(f=.5,_=0){d("bengala",f,{pan:_,rate:.9+Math.random()*.25})},petardo(f=.6,_=0){d("petardo",f,{pan:_,rate:.85+Math.random()*.3})},cohete(f=.6,_=0){d(Math.random()<.5?"cohete":"cohete2",f,{pan:_})},rugido(f=.5,_=4){d("rugido",Math.min(1,f*1.1),{rate:_>5?.94:1.05,eco:1})},palmas(f=.5){if(!a)return;let _=n.currentTime;for(let P=0;P<3;P++)d("palmas"+(1+P),f,{t:_+P*.24})},palmada(f=.6){d("palmas"+(1+(Math.random()*3|0)),f,{pan:Math.random()*.6-.3})},corazon(){d("latido",.8)},canto(f,_,P=16e3){c=f,b=_,M=P},pulso(){if(!a)return 0;let f=n.currentTime;for(;S.length&&S[0]<f-.4;)S.shift();let _=0;for(let P of S)P<=f&&(_=Math.max(_,Math.exp(-(f-P)*9)));return _},calla(f=1.5){a&&s.gain.setTargetAtTime(0,n.currentTime,f/3)},abre(){a&&s.gain.setTargetAtTime(.95,n.currentTime,.2)},late(){if(!a||!l.bombo1)return;let f=n.currentTime;if(!c||this.yt||h){g=0;return}for(g<f-.5&&(g=f+.1,m=0);g<f+.7;){let _=y[(m/4|0)%2];for(let[P,C,R]of _){let N=g+P*v+Math.random()*.008;C&&(d(m%2?"bombo1":"bombo2",b*.95,{t:N,corte:M,eco:1}),S.push(N)),R&&c>1&&d("palmas"+(1+(Math.random()*3|0)),b*.8,{t:N,corte:M,eco:1,pan:Math.random()*.5-.25})}c>1&&m%4===3&&d("rugido",b*.3,{t:g+7*v,rate:1.12,corte:M,eco:1}),m++,g+=8*v}}}}var Mf="gMhMEz3Zkjk";function Sf(i){let e=document.querySelector("#cant"),t=null,n=!1,s=!1,r=-1,a=!1,o=!1,l=0,u=()=>{i.yt=s=!1,clearTimeout(l);try{t&&t.destroy&&t.destroy()}catch{}t=null,n=!1,e.className="",e.hidden=!0},h=()=>{if(!(!n||!o)){e.classList.add("juego");try{t.playVideo()}catch{}l=setTimeout(()=>{n&&!s&&e.classList.add("pide")},2600)}},p=()=>{!window.YT||!YT.Player||(e.hidden=!1,t=new YT.Player("yt",{host:"https://www.youtube-nocookie.com",width:"100%",height:"100%",videoId:Mf,playerVars:{playsinline:1,rel:0,loop:1,playlist:Mf,origin:location.origin},events:{onReady(){n=!0,h()},onStateChange(d){if(s=d.data===1||d.data===3,i.yt=s,s&&e.classList.remove("pide"),d.data===1&&r>=0)try{t.setVolume(r)}catch{}},onError:u}}))};if(window.YT&&YT.Player)p();else{window.onYouTubeIframeAPIReady=p;let d=document.createElement("script");d.src="https://www.youtube.com/iframe_api",d.async=!0,d.onerror=u,document.head.append(d)}return document.querySelector("#cantx").onclick=u,{sale(){o=!0,h()},nivel(d){if(d=Math.round(d*100),n&&t&&Math.abs(d-r)>2){r=d;try{t.setVolume(d)}catch{}}},mudo(d){if(n&&t)try{d?t.mute():t.unMute()}catch{}},pausa(d){if(!(!n||!t))try{d?s&&(a=!0,t.pauseVideo()):a&&(a=!1,t.playVideo())}catch{}},get suena(){return s}}}var ti=(i,e,t)=>{let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n},ji=(i,e=1)=>{let t=new Cr(i);return e&&(t.colorSpace=jt),t.anisotropy=8,t},ir="uniform vec3 fogC;uniform float fogK;",Jr="uniform vec3 dP[6];uniform vec3 dC[6];vec3 dyn(vec3 p,vec3 n){vec3 s=vec3(0.);for(int i=0;i<6;i++){vec3 l=dP[i]-p;float d2=dot(l,l);float w=max(0.,1.-d2/330.);s+=dC[i]*(max(dot(n,l)/sqrt(d2+.01),0.)*.8+.2)*w*w/(d2+3.6);}return s;}";function Ki(i){return new et({glslVersion:ht,side:i.dos?At:Qn,uniforms:{...Fe,tC:{value:i.map||Ux()},tE:{value:i.emi||Fx()},c:{value:new We(...i.c||[1,1,1])},l1:{value:new V(...i.l||[.3,1,.5]).normalize()},li:{value:new We(...i.li||[.5,.4,.3])},am:{value:new We(...i.am||[.1,.09,.09])},env:{value:i.env||null},bri:{value:i.bri||0}},defines:{...i.env?{ENV:1}:{}},vertexShader:"out vec2 u;out vec3 n,w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`precision highp float;in vec2 u;in vec3 n,w;out vec4 o;uniform sampler2D tC,tE;uniform vec3 c,l1,li,am,camP;uniform float bri;uniform samplerCube env;${Jr}${ir}void main(){vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;vec3 V=camP-w;float d=length(V);V/=d;vec4 t=texture(tC,u);vec3 a=t.rgb*c;float k=max(dot(N,l1)*.7+.3,0.);vec3 q=a*(am+li*k*k+dyn(w,N))+texture(tE,u).rgb;float F=.05+.95*pow(1.-max(dot(N,V),0.),5.);
  #ifdef ENV
  q+=textureLod(env,reflect(-V,N),1.).rgb*F*bri;
  #else
  q+=li*bri*pow(max(dot(normalize(l1+V),N),0.),40.);
  #endif
  o=vec4(mix(q,fogC,1.-exp(-d*fogK)),1.);}`})}var bf,wf,Ux=()=>bf||(bf=ji(ti(2,2,i=>{i.fillStyle="#fff",i.fillRect(0,0,2,2)}))),Fx=()=>wf||(wf=ji(ti(2,2,i=>{i.fillStyle="#000",i.fillRect(0,0,2,2)})));function Yc(i,e){let t=new Qt;t.setAttribute("position",new De(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);let n=new vt(new Float32Array(i*4),4),s=new vt(new Float32Array(i*4),4);n.setUsage(In),s.setUsage(In),t.setAttribute("iP",n),t.setAttribute("iC",s),t.instanceCount=0;let r=e==="humo",a=new et({glslVersion:ht,uniforms:{...Fe,tR:{value:r?Ox():null}},transparent:!0,depthWrite:!1,blending:r?Zi:xs,vertexShader:`in vec4 iP,iC;out vec2 q;out vec4 c;out float d,s;uniform float t;void main(){q=position.xy;c=iC;vec4 v=viewMatrix*vec4(iP.xyz,1.);d=-v.z;s=iP.x*3.7+iP.w;vec2 e=position.xy;${r?"float a=fract(iC.a*17.3)*6.28+t*.05;e=mat2(cos(a),sin(a),-sin(a),cos(a))*e;":""}v.xy+=e*iP.w;v.z+=${r?"0.":"min(.35,d*.02)"};gl_Position=projectionMatrix*v;}`,fragmentShader:r?"precision highp float;in vec2 q;in vec4 c;in float d,s;out vec4 o;uniform sampler2D tR;void main(){float n=texture(tR,q*.5+.5).r;float a=n*c.a*smoothstep(.6,3.5,d);if(a<.004)discard;o=vec4(c.rgb*(.55+.8*n),a);}":"precision highp float;in vec2 q;in vec4 c;in float d,s;out vec4 o;void main(){float r=length(q);if(r>1.)discard;float g=pow(1.-r,3.)*.16+exp(-r*r*70.)*1.3;o=vec4(c.rgb*g*c.a*exp(-d*.008),1.);}"}),o=new Ge(t,a);o.frustumCulled=!1,o.renderOrder=r?5:6;let l=0;return{M:o,limpia(){l=0},pon(u,h,p,d,x,v,y,g){l>=i||(n.array.set([u,h,p,d],l*4),s.array.set([x,v,y,g],l*4),l++)},sube(){t.instanceCount=l,o.visible=l>0,n.needsUpdate=s.needsUpdate=!0}}}function Ox(){let e=new Float32Array(16384),t=1,n=0;for(let a=0;a<5;a++){let o=3<<a,l=Array.from({length:(o+1)*(o+1)},Math.random);for(let u=0;u<128;u++)for(let h=0;h<128;h++){let p=h/128*o,d=u/128*o,x=p|0,v=d|0,y=p-x,g=d-v;y=y*y*(3-2*y),g=g*g*(3-2*g);let m=(c,b)=>l[b*(o+1)+c];e[u*128+h]+=t*((m(x,v)*(1-y)+m(x+1,v)*y)*(1-g)+(m(x,v+1)*(1-y)+m(x+1,v+1)*y)*g)}n+=t,t*=.55}let s=new Uint8Array(16384*4);for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=Math.hypot(o/128*2-1,a/128*2-1),u=Math.max(0,1-l);s[(a*128+o)*4]=255*Math.min(1,Math.max(0,(e[a*128+o]/n-.28)*1.75+.42*u*u)*Math.min(1,u*1.7)*Math.min(1,u*1.7)),s[(a*128+o)*4+3]=255}let r=new Vi(s,128,128);return r.magFilter=r.minFilter=Lt,r.needsUpdate=!0,r}function Zc(i,e,t,n,s,r=[.335,1.31,-1.29,.385,.324]){let a=new Qt;a.setAttribute("position",new De(new Float32Array(n.p),3)),a.setAttribute("normal",new De(new Float32Array(n.n),3)),a.setAttribute("uv",new De(new Float32Array(n.u),2)),a.setAttribute("id",new De(new Float32Array(n.m),1)),a.setIndex(n.i);let o=new Float32Array(i.length*4),l=new Float32Array(i.length*4),u=new Float32Array(i.length*4);i.forEach((d,x)=>{o.set([d[0],0,d[1],d[2]],x*4),l.set([d[3],d[4],d[5],x],x*4),u.set(t(d[0],.2,d[1]),x*4)}),a.setAttribute("iP",new vt(o,4)),a.setAttribute("iC",new vt(l,4)),a.setAttribute("iL",new vt(u,4)),a.instanceCount=i.length;let h=new Ge(a,new et({glslVersion:ht,side:At,uniforms:{...Fe,env:{value:e},m:{value:s},ru_:{value:new xt(r[0],r[1],r[2],r[3])},ry_:{value:r[4]}},vertexShader:"in float id;in vec4 iP,iC,iL;out vec3 n,w,r;out vec2 u;out vec4 l;flat out vec4 c;flat out float d;void main(){r=position;u=uv;d=id;c=iC;l=iL;float al=max(0.,sin(iC.a*2.3));vec3 p=position;p.y+=.10*al*smoothstep(.5,1.,position.y);p*=vec3(1.,1.+.03*al,1.+.045*sin(iC.a*1.7));p.xz*=iP.w;n=normal;n.xz*=iP.w;n=mat3(modelMatrix)*n;w=(modelMatrix*vec4(p+iP.xyz,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;uniform vec4 ru_;uniform float ry_;in vec3 n,w,r;in vec2 u;in vec4 l;flat in vec4 c;flat in float d;out vec4 o;uniform vec3 camP;uniform samplerCube env;uniform sampler2D m;uniform float mir;${Jr}${ir}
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
    o=vec4(mix(q,fogC,1.-exp(-D*fogK)),1.);}`}));h.frustumCulled=!1;let p=["iP","iC","iL"].map(d=>[a.attributes[d],a.attributes[d].array.slice()]);return h.pon=(d,x,v,y,g)=>{let m=0;for(let c=0;c<i.length;c++){let b=p[0][1][c*4]-d,M=p[0][1][c*4+2]-x,T=b*v+M*y;if(!(Math.hypot(b,M)>4&&(T<-2||Math.abs(b*y-M*v)>Math.max(T,0)*g+3))){for(let[S,f]of p)for(let _=0;_<4;_++)S.array[m*4+_]=f[c*4+_];m++}}a.instanceCount=m;for(let[c]of p)c.needsUpdate=!0;h.visible=h.visible&&m>0},h}function Tf(i,e,t){let n=new Nt,s=Zc([[0,0,1,.8,.81,.8]],i,()=>[.2,1,.3,1.1],e,t,[.36,1.75,-1.72,.43,.36]);s.geometry.attributes.iC.array[3]=0,s.rotation.y=Math.PI/2,n.add(s),((o,l,u,h,p,d,x,v)=>{let y=new Ge(new Gi(o,l,u),Ki({c:x,bri:.6,emi:v}));return y.position.set(h,p,d),n.add(y),y})(.26,.05,1.3,.72,2.275,0,[.05,.05,.06]),n.userData.az=[-1,1].map(o=>{let l=new Ge(new bn(.095,.105,.12,16),new ki({color:new We(.02,.1,.9)}));return l.scale.z=2.6,l.position.set(.72,2.36,o*.36),n.add(l),l});let a=new Ge(new hn(6.6,3.1),new et({glslVersion:ht,uniforms:{mir:Fe.mir},transparent:!0,depthWrite:!1,vertexShader:"out vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in vec2 q;out vec4 o;uniform float mir;void main(){if(mir>.5)discard;vec2 d=max(abs(q)-vec2(2.35,.75),0.);o=vec4(0.,0.,0.,.80*(1.-smoothstep(0.,.85,length(d))));}"}));return a.rotation.x=-Math.PI/2,a.position.y=.012,a.renderOrder=2,n.add(a),n}function Jc(i,e,t=1,n=[.5,.012,.03]){let s=new zt;s.setAttribute("position",new De(new Float32Array(i.p),3)),s.setAttribute("uv",new De(new Float32Array(i.u),2)),s.setIndex(i.i),s.computeVertexNormals();{let r=new Map,a=s.attributes.position,o=s.attributes.normal;for(let l=0;l<a.count;l++){let u=[a.getX(l),a.getY(l),a.getZ(l)].map(p=>p.toFixed(4)).join(),h=r.get(u)||r.set(u,[0,0,0]).get(u);h[0]+=o.getX(l),h[1]+=o.getY(l),h[2]+=o.getZ(l)}for(let l=0;l<a.count;l++){let u=r.get([a.getX(l),a.getY(l),a.getZ(l)].map(p=>p.toFixed(4)).join()),h=Math.hypot(...u)||1;o.setXYZ(l,u[0]/h,u[1]/h,u[2]/h)}}return new Ge(s,new et({glslVersion:ht,uniforms:{tG:{value:e},mg:{value:new We(...n)},luz:{value:1}},vertexShader:"out vec2 u;out vec3 n,v;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}",fragmentShader:`precision highp float;precision highp sampler2DArray;in vec2 u;in vec3 n,v;out vec4 o;uniform sampler2DArray tG;uniform vec3 mg;uniform float luz;void main(){vec3 N=normalize(n),V=normalize(v);vec4 t=texture(tG,vec3(u,${t}.));vec3 a=mix(t.rgb,mg*dot(t.rgb,vec3(.33))/.52,t.a);float k=max(dot(N,normalize(vec3(-.35,.75,.55)))*.65+.35,0.);vec3 c=a*(vec3(1.,.82,.62)*k*k*.85+vec3(.10,.12,.17));c+=vec3(.9,.75,.6)*pow(max(dot(N,normalize(V+vec3(-.3,.9,.4))),0.),24.)*.05+a*vec3(.5,.6,.9)*pow(1.-max(dot(N,V),0.),3.)*.35;o=vec4(c*luz,1.);}`}))}function Af(){let i=new Nt,e=(a,o,l,u)=>new Ge(new bn(o,a,l,32,1,u),null),t=(a,o,l,u,h)=>new et({glslVersion:ht,transparent:!0,depthWrite:o>.8,side:Qn,uniforms:{c:{value:new We(...a)},a:{value:o},e:{value:l}},vertexShader:"out vec3 n,v,p;void main(){vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);p=position;gl_Position=projectionMatrix*q;}",fragmentShader:`precision highp float;in vec3 n,v,p;out vec4 o;uniform vec3 c;uniform float a,e;float h(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5);}void main(){float k=abs(dot(normalize(n),v));float f=pow(1.-k,2.5);vec3 r=reflect(-v,normalize(n));float s=smoothstep(.86,.97,sin(r.x*5.+1.2)*.5+.5)*.7;float g=step(.975,h(floor(vec2(atan(p.x,p.z)*26.,p.y*420.))))*.35*e;vec3 q=c*(.55+.6*k+p.y*2.)+g*c+vec3(.5,.43,.35)*(f*.55+s*.6);${h?"{vec2 w=p.xz*620.;float m=9.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 b=floor(w)+vec2(float(i),float(j));vec2 r_=vec2(h(b),h(b+7.3));m=min(m,length(b+r_-w));}vec2 w2=p.xz*190.;float m2=9.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 b=floor(w2)+vec2(float(i),float(j));m2=min(m2,length(b+vec2(h(b+3.),h(b+9.3))-w2));}float R_=length(p.xz)/.0335;q=mix(vec3(.58,.49,.34),vec3(.66,.60,.49),smoothstep(.05,.6,m))*mix(.90,1.,smoothstep(.08,.4,m2))*mix(1.04,.70,smoothstep(.55,1.,R_));s=0.;f=0.;}":""}o=vec4(q,clamp(a+f*.6+s*.4,0.,1.));}`}),n=e(.026,.0325,.092),s=e(.0325,.0335,.018),r=e(.029,.036,.128,!0);return n.material=t([.62,.27,.02],.94,.6),s.material=t([.42,.4,.35],1,0,0,1),r.material=t([.1,.1,.11],.1,0),n.position.y=-.008,s.position.y=.046,r.position.y=.004,n.renderOrder=8,s.renderOrder=9,r.renderOrder=10,i.add(n,s,r),i}var ll=[["Casta y coraje","#b50d1e","#f3efe6"],["Nervi\xF3n","#f3efe6","#b50d1e"],["Gol Norte","#17181c","#d9b25a"]];function $c(i,e){let[t,n,s]=ll[i];return ti(2048,300,(r,a,o)=>{r.fillStyle=n,r.fillRect(0,0,a,o);for(let h=0;h<2;h++)for(let p=0;p<6;p++){r.fillStyle=p%2?n:s;let d=h?a-(p+1)*46-10:10+p*46;r.fillRect(d,0,46,o)}if(r.fillStyle=s,r.fillRect(290,18,a-580,10),r.fillRect(290,o-28,a-580,10),r.textAlign="center",r.textBaseline="middle",r.font="212px Jacquard",r.fillText(t,a/2,o/2+4,a-1010),e)for(let h of[395,a-395])r.drawImage(e,h-e.width/e.height*115,o/2-115,e.width/e.height*230,230);let l=r.getImageData(0,0,a,o),u=l.data;for(let h=0;h<o;h++)for(let p=0;p<a;p++){let d=p%8-4,x=(h+Math.abs(d)*.9)%7,v=.74+.34*Math.sin(x/7*3.14159)*(1-Math.abs(Math.abs(d)-2)*.12)+(Math.random()-.5)*.09,y=(h*a+p)*4;u[y]*=v,u[y+1]*=v,u[y+2]*=v}r.putImageData(l,0,0)})}function Ef(){let i=new hn(1.42,.21,70,10),e=new et({glslVersion:ht,side:At,uniforms:{t:Fe.t,m:{value:null},k:{value:0}},vertexShader:"out vec2 u;out float s;uniform float t,k;float f(vec2 p){return sin(p.x*7.+t*2.6)*.012+sin(p.x*13.-t*3.4+p.y*9.)*.006+sin(p.y*22.+p.x*5.+t*1.7)*.004;}void main(){u=uv;vec3 p=position;float c=1.-pow(abs(p.x)/.71,2.);p.y-=c*.045*(1.+.15*sin(t*2.2));p.z+=f(p.xy)*(1.+k);s=(f(p.xy+vec2(.012,0.))-f(p.xy-vec2(.012,0.)))*22.+(f(p.xy+vec2(0.,.012))-f(p.xy-vec2(0.,.012)))*16.;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"precision highp float;in vec2 u;in float s;out vec4 o;uniform sampler2D m;void main(){vec3 c=texture(m,u).rgb;c*=.62+s*.9;c*=.8+.2*smoothstep(0.,.12,u.y);o=vec4(c*5.2,1.);}"});return new Ge(i,e)}function Kc(i){let e=new Qt,t=new hn(1,1,9,5);t.translate(.5,-.5,0);let n=[...t.attributes.position.array],s=[...t.index.array],r=n.length/3;n.push(-.0085,.03,0,.0085,.03,0,.0085,-2.1,0,-.0085,-2.1,0),s.push(r,r+2,r+1,r,r+3,r+2),e.setAttribute("position",new De(new Float32Array(n),3)),e.setIndex(s);let a=new Float32Array(i.length*4),o=new Float32Array(i.length*4);i.forEach((h,p)=>{a.set([h[0],h[1],h[2],h[4]],p*4),o.set([h[3],h[5],0,0],p*4)}),e.setAttribute("iP",new vt(a,4)),e.setAttribute("iC",new vt(o,4)),e.instanceCount=i.length;let l=new et({glslVersion:ht,side:At,uniforms:{...Fe,al:{value:0},kb:{value:1}},vertexShader:"in vec4 iP,iC;out vec3 c;out float s,d;out vec2 uf;flat out float dis,pal;uniform float t,al;uniform vec3 camP;void main(){vec3 p=position;uf=vec2(p.x,-p.y);dis=floor(fract(iC.y*7.31+iP.w*3.7)*6.);float pa=step(p.x,.0121)*step(p.y,-1.01)+step(abs(p.x),.0121)*step(.029,p.y);float w=t*(3.1+iC.y)+iP.w*6.28;float o=p.x>.02?1.:0.;p.x*=1.05;p.y*=(p.y>-1.01?.72*(1.-.35*p.x*o):1.);p.z=o*(sin(p.x*5.-w*1.9+p.y*2.)*.15*p.x+sin(p.x*9.-w*2.7)*.04);p.z+=o*p.x*(sin(p.x*7.-w*2.6+p.y*3.4)*.07);p.y+=o*(sin(w+p.x*3.)*.07-p.x*.12-.20*p.x*p.x*(.5-p.y*.9));p.x*=1.-o*.10*p.x*(1.+sin(w*.7));s=o*cos(p.x*5.-w*1.9+p.y*2.);pal=pa;float a=sin(w)*.55;float ta=.72+.36*fract(iC.y*13.7+iP.w*5.1);if(pa<.5)p.xy*=vec2(ta,ta);p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*(p.xy+vec2(0.,1.5))-vec2(0.,1.5);float y=iC.y*2.6+sin(w*.23)*.8;p.xz=mat2(cos(y),sin(y),-sin(y),cos(y))*p.xz;vec3 q=iP.xyz+p*vec3(1.);q.y-=(1.-al)*2.4;c=pa>.5?vec3(.20,.19,.18):(iC.x>.5?vec3(.62,.012,.035):vec3(.80,.79,.80));d=length(camP-q);gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:"precision highp float;in vec3 c;in float s,d;in vec2 uf;flat in float dis,pal;out vec4 o;uniform float kb;uniform vec3 fogC;uniform float fogK;void main(){vec3 k=c;vec3 R=vec3(.56,.012,.032),B=vec3(.80,.76,.70);if(pal<.5&&kb<.5){if(dis<1.)k=step(.5,fract(uf.y*2.5))>.5?R:B;else if(dis<2.)k=uf.y<.5?R:B;else if(dis<3.)k=mix(R,B,step(abs(uf.y-.5),.16));else if(dis<4.)k=step(.5,fract(uf.x*3.))>.5?B:R;else k=c.g>.3?B:R;float co=min(min(uf.x,1.-uf.x),min(uf.y,1.-uf.y));k*=mix(.72,1.,smoothstep(.012,.03,co));k*=.93+.07*sin(uf.x*420.)*sin(uf.y*420.);}float pl=.80+.34*s+.16*sin(uf.x*19.+uf.y*7.+s*3.);if(!gl_FrontFacing)pl*=.86;o=vec4(mix(k*(3.4*pl+.5)*kb+vec3(max(s-.6,0.))*.25*kb,fogC,1.-exp(-d*fogK)),1.);}"}),u=new Ge(e,l);return u.frustumCulled=!1,u.pos=e.attributes.iP,u.pos.setUsage(In),u}function Cf(i){let e=new hn(7.4,1.15,40,4);return new Ge(e,new et({glslVersion:ht,side:At,uniforms:{...Fe,m:{value:i}},vertexShader:"out vec2 u;out vec3 w;out float s;uniform float t;void main(){u=uv;vec3 p=position;p.z+=sin(p.x*2.1-t*3.)*.07+sin(p.x*4.7+t*2.)*.03;s=cos(p.x*2.1-t*3.);p.y-=(.5-.5*cos(p.x/3.7*3.14159*4.))*.075*(1.+.3*sin(t*2.1+p.x));p.z+=sin(p.x*1.3+t*1.4)*.05;vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`precision highp float;in vec2 u;in vec3 w;in float s;out vec4 o;uniform sampler2D m;uniform vec3 camP;${Jr}${ir}void main(){vec2 q=u;if(!gl_FrontFacing)q.x=1.-q.x;vec3 c=texture(m,q).rgb;c*=vec3(.30,.27,.24)*(.8+.3*s)+dyn(w,vec3(0.,.6,.8));float d=length(camP-w);o=vec4(mix(c,fogC,1.-exp(-d*fogK)),1.);}`}))}function jc(){let i=new Nt,e=.3,t=.17,n=(o,l=.3)=>Ki({c:o,dos:1,bri:l,li:[.42,.33,.24],am:[.13,.13,.16]}),s=new Ge(new bn(e,e,t*2,40,1,!0),n([.36,.012,.03],.7));s.rotation.x=Math.PI/2,i.add(s);let r=n([.62,.6,.56],.15),a=n([.52,.53,.55],1);for(let o of[-t-.018,t+.018]){let l=new Ge(new bn(e+.016,e+.016,.045,40,1,!0),r);l.rotation.x=Math.PI/2,l.position.z=o*.93,i.add(l);let u=new Ge(new Lr(e-.004,e+.016,40),r);u.position.z=o*1.03,o<0&&(u.rotation.y=Math.PI),i.add(u);let h=new Ge(new Ir(e,40),Ki({map:ji(ti(256,256,(p,d)=>{p.fillStyle="#e9e4d8",p.fillRect(0,0,d,d);let x=p.createRadialGradient(d/2,d*.55,4,d/2,d/2,d*.5);x.addColorStop(0,"rgba(96,82,64,.55)"),x.addColorStop(.35,"rgba(150,136,112,.28)"),x.addColorStop(1,"rgba(0,0,0,.05)"),p.fillStyle=x,p.fillRect(0,0,d,d);for(let v=0;v<60;v++){p.strokeStyle=`rgba(70,60,48,${Math.random()*.16})`,p.beginPath();let y=Math.random()*6.3,g=Math.random()*70;p.arc(d/2+Math.cos(y)*g,d*.55+Math.sin(y)*g,3+Math.random()*9,0,2),p.stroke()}})),li:[.42,.34,.26],am:[.13,.13,.16]}));h.position.z=o*.98,o<0&&(h.rotation.y=Math.PI),i.add(h)}for(let o=0;o<8;o++){let l=o/8*6.283+.2,u=new Ge(new bn(.006,.006,t*2.1,6),a);u.rotation.x=Math.PI/2,u.position.set(Math.cos(l)*(e+.022),Math.sin(l)*(e+.022),0),i.add(u)}return i}function Rf(i){let t=[],n=[],s=[];for(let a=0;a<=48;a++){let o=(6+58*a/48)*Math.PI/180,l=34.9;for(let u of[0,1])t.push(30+l*Math.sin(o),13.75+u*1.75,-166+l*Math.cos(o)),n.push(.12+.76*a/48,1-1/8+.01+u*(1/8-.02));a<48&&s.push(a*2,a*2+2,a*2+1,a*2+1,a*2+2,a*2+3)}let r=new zt;return r.setAttribute("position",new De(new Float32Array(t),3)),r.setAttribute("uv",new De(new Float32Array(n),2)),r.setIndex(s),new Ge(r,new et({glslVersion:ht,transparent:!0,depthWrite:!1,uniforms:{m:{value:i}},vertexShader:"out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 u;out vec4 o;uniform sampler2D m;void main(){float a=texture(m,u).r;float s=texture(m,u+vec2(-.0022,.012)).r;o=vec4(vec3(1.25,1.2,1.1)*a,max(a,s*.75));}"}))}function Pf(i){let e=new hn(1,1,44,84),t=new et({glslVersion:ht,side:At,uniforms:{...Fe,m:{value:i},k:{value:0}},vertexShader:"out vec2 u;out float s_;out vec3 w;uniform float t,k;vec2 P(float s){if(s<28.4)return mix(vec2(45.,31.6),vec2(22.1,15.6),s/28.4);if(s<31.2)return mix(vec2(22.1,15.6),vec2(21.7,12.8),(s-28.4)/2.8);if(s<38.6)return mix(vec2(21.7,12.8),vec2(15.,10.1),(s-31.2)/7.4);return mix(vec2(15.,10.1),vec2(8.,4.6),clamp((s-38.6)/9.4,0.,1.));}void main(){u=uv;float s=(1.-uv.y)*48.,c=min(s,k*48.),e=s-c;vec2 p=P(c);float a=min(e,6.)*1.7,r=.55*step(.001,e);p+=vec2(-sin(a)*r,(1.-cos(a))*r);float x=(.5-uv.x)*29.3,q=sin(x*.42+t*1.9+s*.33)+.5*sin(x*.9-t*2.6+s*.21);p.y+=q*.16*smoothstep(0.,2.,s);s_=cos(x*.42+t*1.9+s*.33)+.5*cos(x*.9-t*2.6+s*.21);w=vec3(x,p.y,-182.+p.x);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;in vec2 u;in float s_;in vec3 w;out vec4 o;uniform sampler2D m;uniform vec3 camP;uniform float k,inf,t;${ir}void main(){if(k<.005)discard;vec3 c=texture(m,u).rgb;c*=gl_FrontFacing?(3.5+.55*s_):(1.15+.25*s_);c*=mix(vec3(1.),vec3(1.12,.86,.82)*(.93+.07*sin(t*19.+w.x*.2)),inf);c+=vec3(.9,.05,.03)*inf*smoothstep(8.,15.,abs(w.x))*.55;float d=length(camP-w);o=vec4(mix(c,fogC,1.-exp(-d*fogK)),1.);}`}),n=new Ge(e,t);return n.frustumCulled=!1,n.visible=!1,n}function If(i){let e=[],t=[],n=[],s=[],a=(d,x,v,y,g)=>{let m=e.length/3;for(let c=0;c<=14;c++){let b=c/14*6.2832,M=Math.cos(b),T=Math.sin(b);e.push(M*x,d,T*x,M*y,v,T*y),t.push(M,.1,T,M,.1,T),n.push(g,g),c<14&&s.push(m+c*2,m+c*2+1,m+c*2+2,m+c*2+2,m+c*2+1,m+c*2+3)}};a(-.066,.026,.04,.0335,0),a(.04,.0335,.058,.0345,1),a(.058,.0345,.07,.0355,2);{let d=e.length/3;e.push(0,.058,0),t.push(0,1,0),n.push(1);for(let x=0;x<=14;x++){let v=x/14*6.2832;e.push(Math.cos(v)*.0345,.058,Math.sin(v)*.0345),t.push(0,1,0),n.push(1),x<14&&s.push(d,d+x+2,d+x+1)}}let o=new Qt;o.setAttribute("position",new De(new Float32Array(e),3)),o.setAttribute("normal",new De(new Float32Array(t),3)),o.setAttribute("kk",new De(new Float32Array(n),1)),o.setIndex(s);let l=new vt(new Float32Array(i*4),4),u=new vt(new Float32Array(i*4),4);l.setUsage(In),u.setUsage(In),o.setAttribute("iP",l),o.setAttribute("iL",u),o.instanceCount=0;let h=new Ge(o,new et({glslVersion:ht,side:At,uniforms:Fe,vertexShader:"in float kk;in vec4 iP,iL;out vec3 n,w,q;out float k;out vec4 l;void main(){k=kk;l=iL;q=position;n=normal;vec3 p=position*1.12;float a=iP.w;p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;w=p+iP.xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;in vec3 n,w,q;in float k;in vec4 l;out vec4 o;uniform vec3 camP;${Jr}${ir}void main(){vec3 N=normalize(n),V=camP-w;float d=length(V);V/=d;if(dot(N,V)<0.)N=-N;vec3 a=k<.5?mix(vec3(.80,.36,.03),vec3(.95,.55,.10),smoothstep(-.06,.04,q.y)):k<1.5?vec3(.92,.88,.78):vec3(.35,.36,.38);float I=l.w>9.?l.w-10.:l.w;vec3 L=normalize(l.xyz+vec3(0.,.0001,0.));float f=pow(1.-max(dot(N,V),0.),3.);vec3 c=a*(vec3(1.,.8,.55)*I*(max(dot(N,L),0.)*.5+.38)+vec3(.10,.11,.14)+dyn(w,N))+(k<.5?a*I*.25:vec3(0.))+vec3(1.,.9,.75)*(f*.30+pow(max(dot(N,normalize(L+V)),0.),60.)*1.2)*min(I,4.)*.5;o=vec4(mix(c,fogC,1.-exp(-d*fogK)),1.);}`}));h.frustumCulled=!1;let p=0;return{M:h,limpia(){p=0},pon(d,x,v,y,g){p>=i||(l.array.set([d,x,v,y],p*4),u.array.set(g,p*4),p++)},sube(){o.instanceCount=p,h.visible=p>0,l.needsUpdate=u.needsUpdate=!0}}}function Qc(i,e){let t=new Qt;t.setAttribute("position",new De(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),t.setIndex([0,1,2,0,2,3]);let n=new Float32Array(i*4);for(let o=0;o<i*4;o++)n[o]=Math.random();t.setAttribute("iR",new vt(n,4)),t.instanceCount=i;let s=new Ge(t,new et({glslVersion:ht,side:At,uniforms:{...Fe,o_:{value:new V},v_:{value:new V},s_:{value:new V(1,1,1)},k:{value:99},br:{value:1}},vertexShader:"in vec4 iR;out vec3 c,w;out float s;uniform float t,k;uniform vec3 o_,v_,s_;void main(){float e=k-iR.w*1.3;vec3 p=o_+(iR.xyz-.5)*s_;float f=(1.-exp(-max(e,0.)*1.6))/1.6;p+=(v_*(.35+iR.x*1.1)+vec3(iR.y-.5,iR.z*.7,iR.x-.5)*3.6)*f;p.y-=max(0.,max(e,0.)-.35)*(.75+iR.z*.75);p.x+=sin(e*(1.6+iR.y*2.)+iR.x*40.)*.28*min(1.,max(e,0.));p.z+=cos(e*(1.3+iR.z*2.)+iR.y*40.)*.28*min(1.,max(e,0.));float a=e*(4.+iR.x*7.)+iR.y*6.,b=iR.z*6.3+e*2.;vec3 q=position*vec3(.050,.032,0.)*(.8+iR.w*.7);q.yz=vec2(q.y*cos(a),q.y*sin(a));q.xz=mat2(cos(b),sin(b),-sin(b),cos(b))*q.xz;s=.55+.45*abs(cos(a));c=iR.x<.52?vec3(.72,.02,.05):vec3(.92,.90,.86);float y0=.03;if(e<0.||p.y<y0-.6)p.y=-90.;else p.y=max(p.y,y0);w=p+q;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;in vec3 c,w;in float s;out vec4 o;uniform vec3 camP;uniform float br;${Jr}${ir}void main(){float d=length(camP-w);vec3 q=c*(vec3(.95,.78,.60)*s*br+dyn(w,vec3(0.,1.,0.)));o=vec4(mix(q,fogC,1.-exp(-d*fogK)),1.);}`}));s.frustumCulled=!1,s.visible=!1;let r=s.material.uniforms,a=-99;return{M:s,tira(o,[l,u,h],[p,d,x],[v,y,g]=[1,1,1],m=1){a=o,r.o_.value.set(l,u,h),r.v_.value.set(p,d,x),r.s_.value.set(v,y,g),r.br.value=m},anda(o){let l=o-a;r.k.value=l,s.visible=l<16}}}var bt=i=>document.querySelector(i),An=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),rt=(i,e,t)=>(t=An((t-i)/(e-i)),t*t*(3-2*t)),Et=(i,e,t)=>i+(e-i)*t,pl=77,lt=()=>(pl=pl*16807%2147483647)/2147483647,Ie=(i,e)=>i+(e-i)*lt(),en=i=>i[lt()*i.length|0],H1=new URLSearchParams(location.search),Ae=yf(),xn=bt("#c"),Ht=new nl({canvas:xn,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});Ht.outputColorSpace=fs;Ht.toneMapping=Vn;Ht.autoClear=!0;var or=matchMedia("(pointer:coarse)").matches,St=new Oi,Xe=new cn(68,1,.05,420),Qi=new cn;St.matrixWorldAutoUpdate=!0;var ur=vf(Ht),lu=new Xt(4,4,{type:nn,generateMipmaps:!0,minFilter:Gn,magFilter:Lt,depthBuffer:!0});Fe.ref.value=lu.texture;var Pi=Math.min(devicePixelRatio||1,or?1.6:1.5),cl=0,ul=0;function ml(){let i=innerWidth,e=innerHeight;Ht.setPixelRatio(Pi),Ht.setSize(i,e,!1),cl=Math.round(i*Pi),ul=Math.round(e*Pi),ur.tam(cl,ul,Pi<1.2?2:4),lu.setSize(Math.max(2,cl*.5|0),Math.max(2,ul*.5|0)),Fe.res.value.set(cl,ul),Xe.aspect=i/e,Xe.fov=i<e?70:56,Xe.updateProjectionMatrix()}addEventListener("resize",ml);var au,Of,Bf,Dn,Hn={},gn,Ct,dn,gi,ws,pn;var Sn,xi,gl,E={},Ln,$t={},tt=[];var zf=["ladrillo","revoco","acera","asfalto","hormigon","liso","ventanas","bajos","mosaico","rotulos","cesped","fachada","dorsal","crema","losa","albero","calca","hojas","corteza_pl","corteza_ja","ruido","cielo","coche","furgon"],kf=["ladrillo","crema","acera","asfalto","losa","albero","hormigon","revoco"],Vf=["ventanas","bajos"],Lf=0,Bx=zf.length+kf.length+Vf.length+4+4+12,ni=()=>{Lf++,bt("#carga i").style.transform=`scaleX(${Lf/Bx})`},Ci="?v=12",rr=[["vendimos","Vendimos nuestra alma<br>por verte campe\xF3n"],["grandeza","Una historia de grandeza"],["protectoras","Protectoras de nuestra fe"],["guardianes","Guardianes de Nervi\xF3n"],["imperium","Imperium Nostrum"],["dueno","Due\xF1o y se\xF1or"]];async function zx(){let i=new Nr,e=(s,r,a)=>i.loadAsync("tx/"+r+(r==="cielo"?".png":".webp")+Ci).then(o=>{o.wrapS=o.wrapT=Gs,o.anisotropy=s[0]==="L"?1:8,a&&(o.colorSpace=jt),/^L[A-D]$/.test(s)&&(o.generateMipmaps=!1,o.minFilter=Lt,o.wrapS=o.wrapT=Bn),$t[s]=o,ni()}),t=Promise.all([["Jacquard","../../carne/jacquard24.woff2"]].map(([s,r])=>new FontFace(s,`url(${r})`).load().then(a=>document.fonts.add(a)).catch(()=>{}))).then(ni),n=new Promise(s=>{Ln=new Image,Ln.onload=()=>s(ni()),Ln.onerror=()=>{Ln=null,s(ni())},Ln.src="../../carne/escudo.png?v=3"});await Promise.all([...zf.map(s=>e(s,s,1)),...kf.map(s=>e(s+"_n",s+"_n",0)),...Vf.map(s=>e(s+"_e",s+"_e",0)),...rr.map(s=>e("tifo_"+s[0],"tifo_"+s[0],1)),...["A","B","C","D"].map(s=>e("L"+s,"L"+s,0)),t,n,Ae.trae("audio/"),al("mundo.gz"+Ci).then(s=>{au=ol(s),Dn=au.J.ex,ni()}),kx(),al("arboles.gz"+Ci).then(s=>{Bf=ol(s),ni()}),fetch("coche.json"+Ci).then(s=>s.json()).then(s=>{E.coche=s,ni()}),fetch("furgon.json"+Ci).then(s=>s.json()).then(s=>{E.furgon=s,ni()}),fetch("mano.json"+Ci).then(s=>s.json()).then(s=>{E.mano=s,ni()}),al("gente2.gz"+Ci).then(s=>{Of=ol(s),ni()})])}async function kx(){let i=d=>new Promise((x,v)=>{let y=new Image;y.onload=()=>x(y),y.onerror=v,y.src=d+Ci}),[e,t]=await Promise.all([i("tx/gente.webp"),i("tx/gente_m.webp")]),n=1024,s=512,r=e.height/s,a=new Uint8Array(n*s*4*r),o=ti(n,s,()=>{}),l=o.getContext("2d",{willReadFrequently:!0}),u=ti(256,256,()=>{}),h=u.getContext("2d",{willReadFrequently:!0});for(let d=0;d<r;d++){l.drawImage(e,0,d*s,n,s,0,0,n,s);let x=l.getImageData(0,0,n,s).data;h.drawImage(t,0,d*256,256,256,0,0,256,256);let v=h.getImageData(0,0,256,256).data,y=d*n*s*4;for(let g=0;g<s;g++){let m=y+(s-1-g)*n*4;a.set(x.subarray(g*n*4,(g+1)*n*4),m);for(let c=0;c<n;c++)a[m+c*4+3]=c<512?v[((g>>1)*256+(c>>1))*4]:0}}let p=new ds(a,n,s,r);p.format=Mn,p.type=yn,p.colorSpace=jt,p.minFilter=Gn,p.magFilter=Lt,p.generateMipmaps=!0,p.anisotropy=4,p.needsUpdate=!0,$t.gente=p,ni()}function lr(i,e,t,n){if(e+=1.3,t<-166.6)return[.25,1,-.5,10+7.5*(.55+.45*An((-150-t)/60))];if(t<-139.5){let p=1e9,d=0;for(let x of[-143,-155.5])Math.abs(t-x)<p&&(p=Math.abs(t-x),d=x);return[0,2.6-1.3,d-t,10+2.2/(1+p*p*.25)+.12]}if(t<-131.5)return[0,1,.2,12];let s=0,r=0,a=0,o=0,l=(p,d,x,v)=>{let y=p-i,g=d-e,m=x-t,c=y*y+g*g+m*m,b=Math.sqrt(c),M=v/(c+1);s+=y/b*M,r+=g/b*M,a+=m/b*M,o+=M};for(let p of Dn.farolas)Math.abs(p[2]-t)<30&&l(p[0],p[1],p[2],p[3]*.052*3.2/3.1);let[u,h]=Dn.bar;if(t<u+3&&t>u-h-3)for(let p=0;p<4;p++)l(9.2,2.6,u-2.5-p*4,5.5);for(let p of Dn.puestos)l(p[0],2.3,p[1]+.6,7);if(t<-112)for(let p=-3;p<4;p++)l(p*5,5.2,-129,16);return[s,r+.25,a,Math.min(8.5,o*.95+.1)]}var Vx=[0,1,2,3,4,6,7,8,1,4,2,0],Df=[9,10,11],jr=[.7,.68,.65],pi=[.5,.012,.03],Gf=[[.03,.032,.04],[.035,.05,.1],[.2,.2,.2],[.09,.09,.1],[.42,.41,.39],[.17,.02,.03]];function Jt(i){let e=i.k??en([0,0,0,0,2,2,1,3]),t=i.v&&i.v[3]===4,n=i.jug?14:t?13:e===1?en([5,5,4,7]):e===2?en(Df):e===3?12:en(Vx),s=lt(),r=1,a=s<.4?jr:s<.76?pi:null;a||(s<.83?(r=2,a=pi):(r=3,a=en(Gf))),i.c1&&(a=i.c1,r=3);let o=i.jug||t||i.ven?0:lt()<.52?lt()<.6?1:lt()<.7?2:3:0,l=r===1?a===jr?1:0:r===2?0:2,u=n===12||i.jug?void 0:Df.includes(n)?l===1?6:l===0?5:10:l===1?en([2,14]):l===0?en([0,3,7,13,12]):n===5?4:en([1,8,11]),h=Ie(.9,1.1),p=i.v?i.v[0]:lt(),d=lt(),{k:x,c1:v,c2:y,v:g,...m}=i;return n===12&&m.a===3&&(m.a=2),n===12&&(m.ben=!1),{k:n,co:u,a:0,f:d,e:n===12?Ie(.96,1.12):Ie(.96,1.05),x:0,y:0,z:0,r:0,c1:[a[0]*h,a[1]*h,a[2]*h,lt()],c2:[0,0,0],vel:0,vf:1,...m,v:[p,0,0,t?4:0],ro_:[o,r,0,0]}}var dl=(i,e)=>e>-97.8?Math.abs(i)>5?.14:0:e>-106?0:.14,Ss=i=>Jt({a:lt()<.4?1:0,vel:Ie(.95,1.4),mv:1,...i});function Gx(){for(let n=0;n<26;n++)tt.push(Jt({x:0,z:0,zo:"P",pe:1,dx:-2.5+n%5*.95+Ie(-.2,.2),dz:-(n/5|0)*1.05+Ie(-.2,.2),a:0,vf:1,r:Math.PI,ben:n===22||n===4,bd:n%4===1,bom2:n===7}));for(let n=0;n<9;n++)tt.push(Ss({x:Ie(-2.6,2.6),z:Ie(-80,12),zo:"A",lim:[-95,14],vel:Ie(3,3.7),r:Math.PI,a:0,cor2:1}));for(let n=0;n<28;n++){let s=n%2?1:-1,r=Ie(-90,8);if(s>0&&r<-33&&r>-57)continue;let a=2+(lt()*3|0),o=s*Ie(6.7,7.3);for(let l=0;l<a;l++){let u=l/a*6.28+lt();tt.push(Jt({x:o+Math.sin(u)*.5,z:r+Math.cos(u)*.62,r:u+Math.PI,a:en([2,2,3,3,4]),vf:Ie(.5,.9),zo:"A"}))}}{let n=(Dn.balcones||[]).filter(s=>Math.abs(s[0])<40&&s[1]<17);for(let s=0;s<n.length;s++)if(s%7===2||s%7===5){let r=n[s];tt.push(Jt({x:r[0],y:r[1],z:r[2]+Ie(-.5,.5),r:(r[3]===3?Math.PI:r[3]===2?0:r[3]*Math.PI/2)+Ie(-.4,.4),a:en([5,5,4,2]),vf:Ie(.7,1.1),zo:r[2]<-92?"B":"A",fijo:1,bd:s%14===2}))}}for(let n=0;n<128;n++){let s=lt()<.5?-1:1,r=lt()<.62,a=r?s*Ie(1.7,2.9):s*Ie(6.6,7.7),o=Ie(-92,8);tt.push(Ss({x:a,z:o,x0:a,zo:"A",lim:[-95,12],r:Math.PI})),lt()<.45&&tt.push(Ss({x:a+Ie(.5,.62)*(a>0?1:-1)*(r?.9:-.9),z:o+Ie(-.2,.2),zo:"A",lim:[-95,12],vel:tt[tt.length-1].vel,r:Math.PI,k:en([2,3,0])}))}for(let n=0;n<5;n++)tt.push(Ss({x:Ie(6.4,7.4)*(n%2?1:-1),z:Ie(-80,0),zo:"A",lim:[-92,12],r:0,at:1}));Dn.mesas.forEach((n,s)=>{let r=s===6||s===7?4:3+(lt()*2|0),a=lt()*6;for(let o=0;o<r;o++){let l=a+o/r*6.28;s===7&&(l=[-2.7,-1.75,-.8,.35][o]);let u=Ie(.66,.78),h=n[0]+Math.sin(l)*u,p=n[2]+Math.cos(l)*u;tt.push(Jt({x:h,z:p,y:0,r:l+Math.PI+Ie(-.3,.3),a:lt()<.6?3:2,vf:Ie(.5,.8),zo:"A",bar:1,am:s===7,...s===7?{a:3,k:[0,2,0,0][o],e:1}:{k:en([0,0,2,0,1])}}))}});let[i]=Dn.bar;for(let n=0;n<8;n++)tt.push(Jt({k:en([0,0,2,1]),x:Ie(9.2,11.6),z:i-2-n*1.7,r:Math.PI/2+Ie(-.5,.5),a:en([2,3]),vf:Ie(.5,.8),zo:"A"}));for(let n=0;n<3;n++)tt.push(Jt({x:13.2,z:i-5-n*3.2,r:-Math.PI/2,a:2,vf:.8,zo:"A",c1:[.72,.71,.69,0]}));for(let n=0;n<9;n++){let s=n%2?1:-1;tt.push(Jt({x:s*7.5,z:-4-n*7.4,r:-s*Math.PI/2+Ie(-.6,.6),a:2,vf:.6,zo:"A"}))}for(let n=0;n<230;n++){let s=n%3>0,r=Ie(-58,30);if(Math.abs(r)<1.5&&!s)continue;let a=s?Ie(-109.4,-106.4):Ie(-97.4,-95.2);!s&&r>-17&&r<9||tt.push(Jt({x:r,z:a,r:s?0:Math.PI,a:en([2,4,5,5]),vf:Ie(.8,1.15),zo:"B",fan:1,ben:n%25===7,bd:n%11===3}))}for(let n=0;n<250;n++){let s=Ie(-26,26);tt.push(Ss({x:s,z:Ie(-131,-107),zo:"B",lim:[-130.5,-107],r:Math.PI,exp:1}))}for(let n=0;n<62;n++){let s=Ie(-20,20),r=Ie(-126,-108);if(!(Math.abs(s-Qr(-r))<2.1||[[-7.6,-116.8],[9.4,-119.4]].some(a=>Math.abs(s-a[0])<3.4&&Math.abs(r-a[1])<2.9)||s>-5.5&&s<2&&r<-121))for(let a=0;a<3+(lt()*2|0);a++){let o=a*1.7+lt();tt.push(Jt({x:s+Math.sin(o)*.75,z:r+Math.cos(o)*.75,r:o+Math.PI,a:en([2,2,3,1]),vf:.6,zo:"B"}))}}Dn.puestos.forEach(([n,s],r)=>{tt.push(Jt({x:n,z:s-.95,r:0,a:2,vf:.7,zo:"B",k:r?2:1,ven:1}));for(let a=0;a<3;a++)tt.push(Jt({x:n+(r?1:-1)*(.3+a*.62),z:s+1.95+Ie(0,.2),r:Math.PI+Ie(-.3,.3),a:2,vf:.6,zo:"B"}))});for(let n=0;n<200;n++){let s=n/8|0,r=n%8,a=r<4?Ie(-21,-2.4):Ie(6.8,22);tt.push(Jt({x:-60,z:0,zo:"B",cor:1,ret:s*.44+Ie(0,.25),z0:-98.7-r*.94+Ie(-.25,.25),tx:a,tz:Ie(-125,-107.6),a:lt()<.62?0:5,vf:1.35,ben:n%29===4,bd:n%8===5,ocu:!0,k:en([0,0,0,2,0,3,1]),bom:n===8}))}for(let[n,s]of[[-21.5,-96.3],[-20.7,-96.3],[-19.9,-96.4],[14.2,-107.2],[15,-107.1],[15.8,-107.3],[-20,-107.4],[-20.8,-107.3]])tt.push(Jt({x:n,z:s,zo:"B",r:s<-100?Ie(-.3,.3):Math.PI+Ie(-.3,.3),a:2,vf:.35,k:0,e:1.05,v:[Ie(0,.4),0,0,4],c2:[.012,.017,.04]}));for(let n of[-5.6])for(let s=0;s<4;s++)tt.push(Ss({x:n+Ie(-.1,.1),z:-129-s*1.6,zo:"C",lim:[-139,-128],r:Math.PI,vel:.55}));for(let n=0;n<5;n++)tt.push(Ss({x:n%2?2:4.05,z:-141-n*4.3,zo:"C",lim:[-159,-140.4],r:Math.PI,k:[0,3,2,0,1][n]}));for(let n=0;n<=10;n++){let s=-175+n*.77+.3,r=1.2+n*.31;for(let a=-5.4;a<11.6;a+=.6)a>1.95&&a<4.1||Math.hypot(a-3,s+167.6)>8.6||lt()<.05||tt.push(Jt({x:a+Ie(-.06,.06),z:s+Ie(-.05,.05),y:r,r:Math.PI+Ie(-.12,.12),a:en([2,2,4]),vf:Ie(.85,1.15),zo:"D",gr:1,ff:1}))}let e=(n,s,r,a)=>tt.push(Jt({x:n,z:s,y:0,k:0,a:0,vel:0,c1:[...r,0],c2:a,zo:"D",jug:1,e:1.03,r:lt()*6,x0:n,z0:s,w:Ie(.3,.8),v:[lt()*.6,0,0,1]})),t=-234.5;[[0,49],[-22,33],[-8,37],[8,37],[22,33],[-13,20],[0,24],[13,20],[-20,3],[1.5,1.2],[20,4]].forEach(([n,s],r)=>{e(n,t-s,r?[.8,.79,.77]:[.75,.55,.05],r?[.72,.71,.69]:[.05,.05,.05]),e(-n*.92,t+s*.95+(s<2?7:0),r?[.03,.3,.1]:[.55,.45,.04],[.6,.59,.57])})}function Hx(i=1){let s=[],r=(f,_,P,C,R,N,L,U)=>{let z=Math.hypot(P-f,C-_),X=z/.56|0;for(let k=0;k<X;k++){let G=(k+.5)/X;U(f+(P-f)*G+R*L,-234.5+_+(C-_)*G+N*L,Math.atan2(-R,-N),G,z)}},o=(f,_,P,C)=>{let R=f,N=(L,U,z,X,k)=>{if(!(lt()>.955*i)){if(X<4){let G=(X%2?68:105)*Math.abs(k-.5),Y=(G+13.2/2)%13.2;if(Math.abs(Y-13.2/2)<.62)return}else if(Math.abs(k-.5)*R*1.57<.6)return;if(P&&C>=9&&C<14&&X<4){let G=(X%2?68:105)*(k-.5),Y=(G%13.2+13.2)%13.2;if(Math.abs(Y-13.2/2)<1.35)return}P===0&&Math.hypot(L-3,U+167.6)<8.6&&U<-166||U>-167&&P===0&&Math.abs(L-3)<2.6||s.push([L+Ie(-.1,.1),_,U+Ie(-.08,.08),z,X,k,P,C])}};r(34,-52.5,34,52.5,1,0,f,(L,U,z,X)=>N(L,U,z,0,X)),r(34,52.5,-34,52.5,0,1,f,(L,U,z,X)=>N(L,U,z,1,X)),r(-34,52.5,-34,-52.5,-1,0,f,(L,U,z,X)=>N(L,U,z,2,X)),r(-34,-52.5,34,-52.5,0,-1,f,(L,U,z,X)=>N(L,U,z,3,X)),[[34,52.5,0],[-34,52.5,1],[-34,-52.5,2],[34,-52.5,3]].forEach(([L,U,z])=>{let X=f*1.5708/.56|0;for(let k=0;k<X;k++){let G=(z+(k+.5)/X)*Math.PI/2;N(L+Math.cos(G)*f,-234.5+U+Math.sin(G)*f,Math.atan2(-Math.cos(G),-Math.sin(G)),4+z,k/X)}})};for(let f=0;f<22;f++)o(7.45+f*.78,1.25+(7.45+f*.78-7)*.4,0,f);for(let f=0;f<27;f++)o(23.6+f*.82,11.9+(.6+f*.82)*.7217,1,f);let l=s.length,u=new Qt;u.setAttribute("position",new De(new Float32Array([-.575,0,0,.575,0,0,.575,2.3,0,-.575,2.3,0]),3)),u.setIndex([0,1,2,0,2,3]);let h=new Float32Array(l*4),p=new Float32Array(l*4),d=new Uint8Array(l*4),x=ti(170,27,(f,_,P)=>{f.fillStyle="#fff",f.fillRect(0,0,_,P),f.fillStyle="#c00",f.fillRect(0,0,_,2),f.fillRect(0,P-2,_,2),f.font='600 21px "Barlow Condensed",sans-serif',f.textAlign="center",f.textBaseline="middle",f.fillText("CASTA Y CORAJE",_/2,P/2+1.5,150)}).getContext("2d").getImageData(0,0,170,27).data;s.forEach((f,_)=>{h.set(f.slice(0,4),_*4);{let U=f[4]===6&&f[6]===1&&f[5]<.55;p.set([lt()*15|0,lt(),lt(),U?1:0],_*4)}let P,[,,,,C,R,N,L]=f;if(C===3&&N){let U=An(R*170|0,0,169),z=26-L;P=x[(z*170+U)*4+1]<120}else C>=4?P=N?(R*8|0)%2===0:L%6<3:C===3?P=(R*16|0)%2===0:P=(R*22+(N?.5:0)|0)%2===0;d.set(P?[178,8,22,255]:[232,228,220,255],_*4)});let v=new vt(h,4),y=new vt(p,4),g=new vt(d,4,!0);u.setAttribute("iP",v),u.setAttribute("iB",y),u.setAttribute("iC",g),u.instanceCount=l;let m="in vec4 iP,iB,iC;uniform float t,exc,tarj,inf;uniform vec3 camP;",c="uniform vec3 fogC;uniform float fogK;",b=new et({glslVersion:ht,uniforms:{...Fe,tC:{value:E.tex}},vertexShader:m+"out vec2 u;out float d,l,ty,ro_;flat out float vi;void main(){vi=iB.w;ro_=inf*smoothstep(-186.,-168.,iP.z)*(1.-smoothstep(22.,42.,abs(iP.x)))*(.70+.30*sin(t*17.+iP.x*.35)*sin(t*11.+iP.z*.5));vec3 p=iP.xyz;vec2 v=normalize(camP.xz-p.xz);float fr=dot(v,vec2(sin(iP.w),cos(iP.w)));float s=t*(1.7+iB.y*.6)*3.14159+iB.z*6.28;float an=step(iB.z,exc*.8);p.y+=abs(sin(s))*.16*an*exc;vec2 q=position.xy;float lado=iB.y>.5?1.:-1.;p.xz+=vec2(v.y,-v.x)*q.x*lado;p.y+=q.y;float f=an>.5&&sin(s*.5)>-.35?2.:0.;if(fr<-.1)f+=1.;u=vec2((iB.x+position.x/1.15+.5)/16.,(f+position.y/2.3)/8.);l=.42+.95*iB.y*iB.y;d=length(camP-p);ty=position.y;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec2 u;in float d,l,ty,ro_;flat in float vi;out vec4 o;uniform sampler2D tC;${c}void main(){vec4 c=texture(tC,u);if(c.a<.42)discard;vec3 k0=c.rgb/max(c.a,.01);if(vi>.5&&k0.r>2.4*k0.g)k0=vec3(k0.g,k0.r*.62,k0.g*1.6);vec3 k=k0*l*3.6*mix(.16,1.15,smoothstep(.75,1.75,ty));k=mix(k,k*vec3(1.5,.42,.36)+vec3(1.,.035,.02)*dot(k0,vec3(.4))*2.4*smoothstep(.5,1.7,ty),ro_);o=vec4(mix(k,fogC,1.-exp(-d*fogK)),1.);}`}),M=new Ge(u,b);M.frustumCulled=!1;let T=new Qt;T.setAttribute("position",new De(new Float32Array([-.55,-.075,0,.55,-.075,0,.55,.075,0,-.55,.075,0]),3)),T.setIndex([0,1,2,0,2,3]),T.setAttribute("iP",v),T.setAttribute("iB",y),T.setAttribute("iC",g),T.instanceCount=l;let S=new Ge(T,new et({glslVersion:ht,side:At,uniforms:Fe,vertexShader:m+"out vec3 c;out float d,sx;void main(){sx=position.x;float k=smoothstep(0.,1.,clamp(tarj*1.7-iB.z*.7,0.,1.));vec3 p=iP.xyz;float a=iP.w;vec3 n=vec3(sin(a),0.,cos(a)),x=vec3(cos(a),0.,-sin(a));p+=n*.25+vec3(0.,1.05+k*.98+sin(t*2.6+iB.y*6.+p.x*.3+p.z*.2)*.03,0.);p+=x*position.x+normalize(vec3(0.,1.,0.)*(.85)+n*-.35)*position.y;c=mix(vec3(.72,.02,.06),vec3(.90,.88,.86),step(.62,iB.y));if(iB.w>.5)c=vec3(.03,.42,.16);d=length(camP-p);if(iB.z>.86)k=0.;c*=.88+.22*iB.y;if(k<.02)p=vec3(0.,-90.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec3 c;in float d,sx;out vec4 o;${c}void main(){vec3 k=abs(sx)>.34&&fract(sx*9.)>.5?vec3(.92,.9,.88)-c*.6:c;o=vec4(mix(k*k*3.0,fogC,1.-exp(-d*fogK)),1.);}`}));S.frustumCulled=!1,S.visible=!1,E.n=l,E.g=new Nt,E.g.add(M,S),E.car=S,E.g.visible=!1,St.add(E.g)}function Wx(){let i=new Xt(2048,2048,{generateMipmaps:!0,minFilter:Gn,type:nn,depthBuffer:!0}),e=new Xi(-.575,18.4-.575,18.4,0,.1,20);e.position.set(0,0,8);let t=new Oi,n=[];pl=991;let s=[.03,.03,.04],a=[[1,pi,1,0],[2,s,3,1],[0,jr,1,0],[7,pi,3,0],[5,[.13,.13,.14],3,1],[10,pi,1,0],[11,jr,1,2],[4,pi,1,1],[8,s,3,0],[1,pi,2,0],[9,pi,3,1],[0,Gf[1],3,0],[3,pi,1,0],[2,pi,1,0],[4,jr,1,1],[6,[.03,.26,.09],3,0]].map(([l,u,h,p])=>({...Jt({}),k:l,co:void 0,e:1,c1:[...u,.3+l*.05],ro_:[p,h,0,0]}));for(let l=0;l<8;l++)a.forEach((u,h)=>n.push({...u,x:h*1.15,y:l*2.3+.03,z:0,r:l%2?Math.PI:0,a:0,fila:l<2?h%4===1?6:2:l<4?h%4===0?5:h%4===3?7:4:0,f:l<4?l<2?h*.13%1:h%4===0?.5:h%4===3?.3:.42:l<6?.12:.62,l:[.3,1,.8,14]}));let o=gn.grupo.parent;t.add(gn.grupo),gn.pinta(n,{x:9,z:9},{x:0,z:0},99,99,199),gn.mats.forEach(l=>l.uniforms.imp.value=1),gn.som.visible=!1,Ht.setRenderTarget(i),Ht.setClearColor(0,0),Ht.clear(),Ht.render(t,e),Ht.setRenderTarget(null),gn.mats.forEach(l=>l.uniforms.imp.value=0),o&&o.add(gn.grupo),E.tex=i.texture,gn.lejanos.uniforms.tC.value=i.texture}function Nf(i,e,t,n=1){return new Ge(new hn(e,t),new et({glslVersion:ht,uniforms:{m:{value:i},k:{value:n}},vertexShader:"out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 u;out vec4 o;uniform sampler2D m;uniform float k;void main(){o=vec4(texture(m,u).rgb*k,1.);}"}))}function qx(){let i=(h,p,d)=>{let x=new Yi(.1,300,new Ms(128,{type:nn,generateMipmaps:!0,minFilter:Gn}));return x.position.set(0,h,p),x},e=i(1.7,-30),t=i(2.2,-103),n=i(1.6,-137);for(let[h,p]of[["A",e],["B",t],["C",n],["D",n]])Hn[h]=gf(au,h,$t,p.renderTarget.texture),St.add(Hn[h]);let s=new Ge(new Zs(390,24,16),new et({glslVersion:ht,side:tn,depthWrite:!1,uniforms:{...Fe,cr:{value:.5},m:{value:$t.cielo}},vertexShader:"out vec3 d;void main(){d=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}",fragmentShader:"precision highp float;in vec3 d;out vec4 o;uniform float cr;uniform sampler2D m;float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}float fb(vec2 p){return n(p)*.5+n(p*2.03+7.)*.25+n(p*4.1+3.)*.125+n(p*8.3)*.06;}void main(){vec3 v=normalize(d);float y=asin(clamp(v.y,0.,1.))/1.5708,x=.5-atan(-v.z,v.x)/6.28318;vec3 c=textureGrad(m,vec2(x,y*.994+.004),dFdx(vec2(v.x,y))*.2,dFdy(vec2(v.x,y))*.2).rgb;c+=(h(gl_FragCoord.xy)-.5)/200.;c=max(c,0.);c=c*c*2.5;float g=dot(c,vec3(.3,.5,.2));c=mix(c,vec3(.075,.07,.07),smoothstep(-.004,-.03,v.y));o=vec4(c*cr,1.);}"}));s.frustumCulled=!1,s.renderOrder=-1,St.add(s),E.cielo=s,gn=xf(Of,lr,$t),Wx(),St.add(gn.grupo),pl=77,Gx(),Hx(or?.94:1),E.co_=Zc(Dn.coches,e.renderTarget.texture,lr,E.coche,$t.coche),St.add(E.co_),E.arb=_f(Bf,Dn.arboles,$t,lr),gl=E.arb.G,St.add(gl),E.arb.pon(0,-60,0,-1,1),Ct=Yc(900),dn=Yc(420,"humo"),E.vs=If(60),E.pp=Qc(420),E.p2=Qc(900),St.add(E.vs.M,E.pp.M,E.p2.M),St.add(Ct.M,dn.M),gi=Tf(t.renderTarget.texture,E.furgon,$t.furgon),gi.visible=!1,St.add(gi),E.pc=Cf(ji($c(0,Ln))),E.pc.visible=!1,St.add(E.pc),E.bo=[jc(),jc()],E.bo.forEach(h=>{h.visible=!1,St.add(h)}),E.tf=Pf($t.tifo_vendimos),St.add(E.tf),E.ca=new Nt,[[-15,0,1],[-35,2,3],[-60,4,5],[-82,1,0]].forEach(([h,p,d],x)=>{let v=new Ge(new bn(.02,.02,16.4,5),Ki({c:[.1,.1,.1]}));v.rotation.z=Math.PI/2,v.position.set(0,15.3,h),E.ca.add(v),[[-4.55,p],[4.55,d]].forEach(([y,g])=>{let m=new Ge(new hn(3.7,6.07),Ki({map:$t["tifo_"+rr[g][0]],dos:1,li:[.4,.32,.26],am:[.2,.18,.18],l:[.1,.3,1]}));m.geometry.translate(0,-3.05,0),m.position.set(y,15.25,h+.03),m.userData.f=g,E.ca.add(m)})});{let h=new Nt,p=(v,y=1)=>Ki({c:v,li:[.46*y,.4*y,.34*y],am:[.15,.15,.18]}),d=new bn(.27,.27,4.4,28,24);{let v=d.attributes.position;for(let y=0;y<v.count;y++){let g=v.getX(y),m=v.getY(y),c=v.getZ(y),b=Math.atan2(c,g),M=Math.min(...[-1.6,-.55,.55,1.6].map(S=>Math.abs(m-S))),T=1+.035*Math.sin(b*3+m*2.3)+.02*Math.sin(b*7-m*5)-.1*Math.exp(-M*M*120);Math.hypot(g,c)>.1&&(v.setX(y,g*T),v.setZ(y,c*T))}d.computeVertexNormals()}h.add(new Ge(d,p([.6,.565,.5])));let x=new Ge(new bn(.285,.285,.34,28,1,!0),Ki({map:$t.tifo_vendimos,li:[.5,.45,.4],am:[.14,.14,.16]}));x.position.y=2.03,h.add(x);for(let v of[-1.6,-.55,.55,1.6]){let y=new Ge(new bn(.262,.262,.05,24,1,!0),p([.05,.05,.055]));y.position.y=v,h.add(y)}h.rotation.set(0,.35,Math.PI/2),h.position.set(-1.9,.41,-123.4),E.ca.add(h),E.rollo=x}St.add(E.ca);for(let[h,p,d]of[[-.9,-122.1,.25],[-1.9,-122.3,.35],[-3.1,-122.7,.6],[-3.9,-123.7,1.4]])tt.push(Jt({x:h,z:p,zo:"B",r:d,a:h>-1?2:4,vf:.7,k:0,bri:1,v:[.2,0,0,h>-2?1:3]}));E.nb=tt.filter(h=>h.bd).length,E.b2=Kc(Array.from({length:E.nb},(h,p)=>[0,-50,0,p%5<3?1:0,lt(),lt()])),E.b2.material.uniforms.al.value=1,E.b2.material.uniforms.kb.value=.12,St.add(E.b2),E.fa=new Nt,E.fa.add(Rf($t.rotulos)),St.add(E.fa);{let h=[];for(let p=0;p<8;p++)for(let d=-29;d<30;d+=.95)Math.abs(d-3)<1.3||p>4&&Math.abs(d-3)<5||lt()<.22||h.push([d+Ie(-.3,.3),1.2+p*.31+2.5+Ie(-.1,.25),-175+p*.77+.3,Math.abs(d)<7?1:0,lt(),lt()]);E.ban=Kc(h),E.ban.visible=!1,St.add(E.ban),tt.push(Jt({x:-.35,z:-176.05,y:2,r:.12,a:2,vf:.9,k:0,zo:"D",c1:[.03,.03,.035,.9],v:[.2,1,0,0],cap:1}))}E.mar=ti(1024,640,()=>{}),E.mt=ji(E.mar);let r=Nf(E.mt,12.4,7.75,7);r.position.set(9,35.8,-333.98),E.pan=r,St.add(r),Hf("45:00".replace("45","00"));{let h=[];for(let d of[1,-1]){let x=-234.5+52.5*d,v=x+2*d;for(let y=0;y<=24;y++){let g=-3.66+y*7.32/24;h.push(g,2.44,x,g,2,v,g,2,v,g,0,v)}for(let y=0;y<=8;y++){let g=y*.25;h.push(-3.66,g,v,3.66,g,v);for(let m of[-3.66,3.66])h.push(m,Math.min(g*1.22,2.44),x,m,g,v)}}let p=new zt;p.setAttribute("position",new De(new Float32Array(h),3)),E.red=new Ar(p,new Ys({color:new We(1.5,1.5,1.5),transparent:!0,opacity:.45})),St.add(E.red)}let a=new Ge(new Zs(.11,14,10),new ki({color:new We(4,4,4)}));a.position.set(0,.11,-234.5),St.add(a),E.ba=a,St.add(Xe),ws=new Nt,Xe.add(ws),pn=Af(),pn.p=Jc(E.mano,$t.gente),pn.p.scale.setScalar(1.16),pn.p.position.set(.004,-.012,0),pn.g=new Nt,pn.g.add(pn,pn.p),ws.add(pn.g),pn.g.visible=!1,xi=new Nt;let o=ti(640,1e3,(h,p,d)=>{let x=h.createLinearGradient(0,0,p,d);x.addColorStop(0,"#c91226"),x.addColorStop(1,"#6d0711"),h.fillStyle=x,h.fillRect(0,0,p,d),h.fillStyle="rgba(255,255,255,.07)";for(let v=0;v<9;v++)h.fillRect(v*150-60,0,60,d);Ln&&h.drawImage(Ln,p/2-Ln.width/Ln.height*360/2,150,Ln.width/Ln.height*360,360),h.fillStyle="#fff",h.textAlign="center",h.font="92px Jacquard",h.fillText("Casta y coraje",p/2,640),h.font='600 46px "Barlow Condensed",sans-serif',h.fillText("PUERTA 23 \xB7 GOL NORTE",p/2,730),h.fillText("GRADA BAJA \xB7 DERBI",p/2,790),h.globalAlpha=.75,h.font='600 34px "Barlow Condensed",sans-serif',h.fillText("ACERCA EL CARN\xC9 AL LECTOR",p/2,900)}),l=Nf(ji(o),.068,.106,1.25);l.position.set(-.004,.04,.006),l.rotation.x=-.05;let u=Jc(E.mano,$t.gente);xi.add(l,u),ws.add(xi),xi.visible=!1,Sn=Ef(),Sn.visible=!1,ws.add(Sn),gn.grupo.visible=Ct.M.visible=dn.M.visible=E.vs.M.visible=!1,Hn.C.visible=Hn.D.visible=E.pan.visible=E.red.visible=!1,Fe.mir.value=1,Ht.setClearColor(0,1);for(let[h,p]of[[e,"A"],[t,"B"]])h.update(Ht,St);Hn.C.visible=!0,n.update(Ht,St),Fe.mir.value=0,gn.grupo.visible=!0}function Hf(i){let e=E.mar.getContext("2d");e.fillStyle="#08080a",e.fillRect(0,0,1024,640),e.fillStyle="#b30c1c",e.fillRect(0,0,1024,150),e.textAlign="center",e.fillStyle="#fff",e.font="120px Jacquard",e.fillText("Casta y coraje",512,112),e.font='700 138px "Barlow Condensed",sans-serif',e.fillText("SFC 0 \u2013 0 RBB",512,345),e.fillStyle="#ffc44d",e.font='700 170px "Barlow Condensed",sans-serif',e.fillText(i,512,570),E.mt.needsUpdate=!0}var O={d:-12,v:0,yaw:0,pit:.02,ty:0,tp:.02,and:!1,fase:0,pf:0,x:1,z:12,y:1.68,ob:0,ofy:0,sac:0},mn=null,hr=0,ii=!1,Ts=1e9,sn=null,hl=[[-12,1],[20,.7],[36,1.9],[44,2.05],[50,1.5],[60,.4],[80,.35],[97.2,.35],[99,.2],[104,0],[107.5,-1],[110.5,-3.8],[113.3,-5.3],[115,-4.6],[117,-2.6],[120,1],[126,2.9],[131,3],[200,3]];function Qr(i){for(let e=1;e<hl.length;e++)if(i<=hl[e][0]){let[t,n]=hl[e-1],[s,r]=hl[e],a=(i-t)/(s-t);return n+(r-n)*(a*a*(3-2*a))}return 3}function Xx(i){let e=-i;return i>160&&i<=166.5?.14+(i-160)/6.5*4.46:i>166.5?1.2+.31*Math.max(0,Math.floor((e+175)/.77)):i>132?.14:dl(0,e)}var Yx=i=>{ii&&(mn={x:i.clientX,y:i.clientY,t:ne,m:0,sy:i.clientY,st:performance.now()},O.and=!0,xn.setPointerCapture&&xn.setPointerCapture(i.pointerId))};xn.addEventListener("pointerdown",Yx);xn.addEventListener("pointermove",i=>{if(!mn)return;let e=2.6/Math.min(innerWidth,700);O.ty=An(O.ty-(i.clientX-mn.x)*e,-1.75,1.75),O.tp=An(O.tp+(i.clientY-mn.y)*e*.75,-.75,.95),mn.m+=Math.abs(i.clientX-mn.x)+Math.abs(i.clientY-mn.y),mn.x=i.clientX,mn.y=i.clientY,hr=ne,E.sube&&mn.sy-i.clientY>innerHeight*.12&&E.sube()});var Wf=()=>{mn&&(performance.now()-mn.st<260&&mn.m<14&&O.d<131&&mi&&ne>(E.ta0||0)&&Zx(),mn=null,O.and=!1)};for(let i of["pointerup","pointercancel","lostpointercapture"])xn.addEventListener(i,Wf);xn.addEventListener("contextmenu",i=>i.preventDefault());addEventListener("keydown",i=>{(i.key==="ArrowUp"||i.key==="w")&&(ii&&(O.and=!0),E.sube&&E.sube()),i.key==="ArrowLeft"&&(O.ty+=.12),i.key==="ArrowRight"&&(O.ty-=.12)});addEventListener("keyup",i=>{(i.key==="ArrowUp"||i.key==="w")&&(O.and=!1)});function Zx(){E.ta0=ne+(E.tap?.16:.45),Ae.palmada(.7),E.salto=Math.max(E.salto||0,.55),E.tap&&E.tap();for(let i of tt)!i.ocu&&!i.cor&&i.v[3]<4&&!i.pe&&Math.hypot(i.x-O.x,i.z-O.z)<11&&(i.eu=ne+.1+Math.random()*.4+2.2)}var xl=bt("#sub"),Uf=bt("#pista"),ns=bt("#bot"),Kr=0,Bt=(i,e=3.6)=>{xl.innerHTML=i,xl.classList.add("on"),Kr=ne+e},di=i=>{Uf.textContent=i||"",Uf.classList.toggle("on",!!i)};function eu(i){return new Promise(e=>{ns.innerHTML="",i.forEach((t,n)=>{let s=document.createElement("button");s.type="button",s.innerHTML=t.h||t,t.c&&(s.className=t.c),s.onclick=()=>{ns.classList.remove("on"),ns.innerHTML="",vl=null,e(n)},ns.append(s)}),vl=t=>ns.children[t].click(),requestAnimationFrame(()=>ns.classList.add("on"))})}var vl=null,Jx=(i,e)=>{bt("#hora").textContent=`20:${String(i).padStart(2,"0")}`,bt("#falta").textContent=e},ne=0,mi=null;function*ft(i){let e=ne+i;for(;ne<e;)yield}function*es(i){for(Ts=i,ii=!0;O.d<i-.06;)yield;O.v=0,ii=!1,O.and=!1,Wf()}var Tn=(i,e,t)=>{sn={x:i,y:e,z:t}};function*tu(i){let e,t=!1;for(i.then(n=>{e=n,t=!0});!t;)yield;return e}var sr=[[4,"\u2014\xBFT\xFA has comido algo?<br>\u2014Yo desde anoche no puedo."],[16.5,"\u2014Pap\xE1, \xBFhoy ganamos?<br>\u2014Hoy s\xED, hijo. Hoy s\xED."],[37,"\u2014Quillo, \xBFllevas las entradas?<br>\u2014Que s\xED, pesao, que las llevo."],[62.5,"\u2014\xA1La madre que los trajo,<br>qu\xE9 susto!"],[72,"\u2014Calla, calla\u2026 \xBFNo los oyes?"],[86,"\u2014\xA1Que vienen, que vienen!"],[106,"\u2014\xA1Eh! \xA1Que hoy no se escapa!"],[117.5,"\u2014Mira c\xF3mo tengo los vellos."],[127,"\u2014Sin empujar, que entramos todos."],[143,"\u2014Venga, venga, que est\xE1n saliendo."]],bs=0,$x=[[-7.6,-116.8,2.75,1.9],[9.4,-119.4,2.75,1.9],[-1.9,-123.4,3,1.1],[-15.2,-107.6,1.6,.7],[12.2,-107.9,1.6,.7],[-3.4,-114.6,.6,.5],[6.6,-114.6,.6,.5]],Dt=(i,e,t=46,n=0)=>{(E.coh=E.coh||[]).push({x:i,z:e,y:t,c:n,t:ne+Math.random()*.15}),E.coh.length>7&&E.coh.shift()},ou=(i,e,t=9)=>{E.trc={x:i,z:e,n:t,i:0,t:ne}},is=(i,...e)=>E[i].tira(ne,...e),nu=[[8,()=>{is("pp",[-6.6,7.9,-18],[1.9,1.2,-.6],[1.2,.4,4]),Tn(-6,7,-19),setTimeout(()=>{O.d<20&&(sn=null)},2600),Bt("\u2014\xA1Vecina, tira m\xE1s,<br>que hoy se gana!",3.4),Ae.rugido(.2,4)}],[13,()=>Dt(-5,-120)],[21,()=>{Dt(6,-125),Dt(-9,-118,40,1)}],[34,()=>is("pp",[7,9.5,-46],[-1.8,1.4,.4],[1.2,.4,6])],[57,()=>{ou(-4.7,-67,11),Ae.rugido(.25,4)}],[66,()=>{Dt(3,-118,44),Dt(-12,-122,50,1),Dt(14,-126,42,2)}],[76,()=>{is("p2",[-6.8,8.2,-88],[2.6,1.4,.2],[1.6,.5,9]),E.pote=ne,Ae.bengala(.6,-.4),setTimeout(()=>Ae.bengala(.6,.4),350)}],[103,()=>{for(let i=0;i<5;i++)setTimeout(()=>Dt(-16+i*8,-168,52+i%2*8,i%3),i*330)}],[122,()=>{is("p2",[0,11,-131],[0,1,1.6],[16,.6,3]),Dt(-10,-170,56,1),Dt(12,-170,58,0)}]],iu=0;function*Ff(){ts("calle"),E.salto=0,E.pz=O.z-6.2,Ae.canto(2,.62),Ae.rugido(.38,5),Ae.bengala(.5,.2),Dt(-3,-95,38),yield*ft(.7),E.ne=0,Tn(-.2,2.2,-6.5),Dt(5,-105,44,1),yield*ft(1.5),Bt("Noche de derbi.<br>Tu gente ya est\xE1 en la calle.",3.6),yield*ft(1.9),sn=null,di("Mant\xE9n pulsado para andar \xB7 toca para dar palmas"),ii=!0;let i=O.d;for(;O.d<i+3;)Ts=27.4,yield;di(""),yield*es(27.4),Tn(-.4,1.9,-33),E.corro=1,yield*ft(.9),Bt("\u2014\xA1Vente, vente!<br>\xA1Aqu\xED no se queda nadie quieto!",3.2),di("Toca al ritmo del bombo: \xA1a botar!");let e=0,t=0;E.tap=()=>{e++,E.salto=1,E.gas=Math.min(1,e/8),Ae.palmada(.9),e===4&&(Ae.bengala(.6),Dt(-2,-88,36))},ii=!0,Ts=O.d;let n=ne+13;for(;e<9&&ne<n;)yield;E.tap=null,di(""),ii=!1,E.gas=1,Ae.rugido(.8,6),is("pp",[-.4,3.2,-33.4],[0,3.4,.8],[3,.5,3]),Dt(-4,-100,42,0),Dt(4,-104,48,1),setTimeout(()=>Dt(0,-96,40,2),420),Bt(e>=9?"\u2014\xA1Ole ah\xED! \xA1Eso es!":"\u2014\xA1Venga, que nos vamos!",2.8),yield*ft(2.9),E.corro=0,sn=null,yield*es(44),E.bar=1,Tn(3,1.42,-46.4),yield*ft(1),Bt("\u2014\xA1Illo, por fin!<br>Toma, que se calienta.",4),(yield*tu(eu(["Venga, una r\xE1pida","Luego, que no llego"])))===0?(pn.g.visible=!0,E.va=0,E.vm=1,Ae.tin(),yield*ft(1.3),E.bri=ne,Bt("\u2014\xA1Por el Sevilla!",3),yield*ft(.75),E.vm=2,yield*ft(.5),Ae.tin(),setTimeout(()=>Ae.tin(),130),Ae.rugido(.3,4),yield*ft(1.5),E.bri=0,E.vm=3,Ae.trago(),yield*ft(2.2),E.vm=4,Bt("\u2014Tira, tira, que no entramos.",2.8),yield*ft(1),pn.g.visible=!1):Bt("\u2014\xA1Dentro nos vemos!",2.6),sn=null,E.bar=0,yield*es(97.2),Tn(-20,2,-102),ts("bus"),E.bus=ne,gi.visible=!0,Bt("\u2014Hoy por aqu\xED no pasa un coche.",3.4);let r=0;for(;ne-E.bus<25;){let p=ne-E.bus;!mn&&ne-hr>1.2&&(sn=p<7?{x:An(gi.position.x+2,-34,26),y:1.8,z:-102}:{x:An(-46+(p-6)*3.1,-34,-1),y:1.9,z:-101-rt(17,24,p)*14}),r===0&&p>4.5&&(r=1,E.cor=ne,Ae.bengala(.6,-.5),Dt(-34,-128,46)),r===1&&p>8&&(r=2,Bt("\u2014\xA1Ah\xED est\xE1n! \xA1Ah\xED est\xE1n!",3.2),Dt(-20,-126,50,1),Dt(-28,-130,42,2)),r===2&&p>12.5&&(r=3,Ae.rugido(.55,5),is("p2",[-8,9,-103],[1,1.4,0],[22,.6,6]),ou(-12,-97.6,12)),r===3&&p>17&&(r=4,Bt("\u2014\xA1Canta, co\xF1o, canta!",3),Ae.bengala(.6),Dt(6,-135,54),Dt(-6,-135,50,1)),yield}sn=null,ts("explanada"),Tn(6,11,-131),di("M\xE9tete con ellos: hacia la puerta 23");let a=O.d;for(;O.d<a+2.5;)Ts=113.3,ii=!0,yield;di(""),sn=null,yield*es(113.3),Tn(-7.6,1.7,-116.8),Bt("\u2014\xBFCu\xE1l quieres, miarma?",3.6);let o=yield*tu(eu(ll.map((p,d)=>({h:`<img src="${E.min[d]}" alt="Bufanda ${p[0]}">`,c:"tela"}))));E.buf=o,Sn.material.uniforms.m.value=E.telas[o],Bt("\u2014Esa da suerte, ya ver\xE1s.",3),yield*ft(1.2),sn=null,yield*es(120),Tn(-1.1,1.5,-122.4),Bt("\u2014\xA1Eh, t\xFA! Echa una mano aqu\xED.<br>\xBFCu\xE1l subimos hoy?",6),ns.classList.add("tifos");let l=yield*tu(eu(rr.map(p=>({h:`<img src="tx/tifo_${p[0]}.webp${Ci}" alt="${p[1].replace("<br>"," ")}">`,c:"tela"}))));for(ns.classList.remove("tifos"),E.tq=l,E.tf.material.uniforms.m.value=$t["tifo_"+rr[l][0]],E.rollo.material.uniforms.tC.value=$t["tifo_"+rr[l][0]],Bt("\u2014Esa. \xA1Esa es! Nos vemos dentro.",3),yield*ft(1.2),sn=null,yield*es(132.7),xi.visible=!0,E.tm=0,Tn(3.35,1.5,-136),di("Toca para pasar el carn\xE9"),E.toque=!1,ii=!1;!E.toque;)yield;di(""),E.tm=1,yield*ft(.75),Ae.bip(),E.fl=ne,yield*ft(.8),E.tm=2,sn=null,Bt("Puerta 23. Grada baja.",3),yield*ft(.4),xi.visible=!1,ts("tunel"),yield*es(159.4),Bt("\u2014\xBFLo oyes? Sube, sube.",2.6),ts("boca"),yield*es(167.4),ts("campo"),Ae.rugido(.9,6),Tn(0,Xe.aspect<1?-6:2.5,-250),E.exc=.6,E.ondea=0,bt("#hud").classList.add("fuera"),yield*ft(4.6),Bt("\u2014\xA1La lona! \xA1Arriba, arriba!<br>\xA1Que no se caiga!",3.4),E.exc=.95,E.tk=1,Tn(3,Xe.aspect<1?6.2:9.5,-186),yield*ft(1.6),E.inf=.45,Ae.bengala(.7,-.6),yield*ft(.5),Ae.bengala(.7,.5),yield*ft(2.8),E.neg=1,E.inf=1,E.tv=ne,E.ta=1,E.car.visible=!0,E.ondea=1,Ae.rugido(1,6),Ae.bengala(.8,-.3),ou(0,-182,14),is("p2",[0,19,-166],[0,1.5,-3],[44,1,8],2.6),yield*ft(1.2),Bt(rr[E.tq||0][1],6.4),Dt(-26,-120,62,0),Dt(26,-120,66,0),yield*ft(3),Ae.rugido(.8,6),Ae.bengala(.7,.4),Dt(-14,-112,70,1),Dt(14,-112,64,0),yield*ft(5.2),E.neg=1,E.tv=0,E.tk=0,E.exc=1,E.car.visible=!0,E.ondea=1,Tn(-6,9,-300),Ae.rugido(.7,6),yield*ft(4.5),sn=null,di("Desliza hacia arriba: levanta la bufanda"),ii=!0,Ts=O.d;let u=!1;E.sube=()=>{u=!0};let h=ne+14;for(;!u&&ne<h;)yield;for(E.sube=null,di(""),Sn.visible=!0,E.bs=ne,Tn(0,7,-290),Ae.rugido(.8,5),E.exc=1,is("p2",[0,15,-172],[0,1,-2.4],[26,1,7],2.6),yield*ft(5),Bt("\u2014\xA1M\xE1s fuerte, que no se oye!",3),Ae.rugido(.7,5),yield*ft(5.5),E.ta=0,E.inf=.35,E.du=.45,E.exc=.45,E.bb=ne,yield*ft(2),Tn(0,3,-234.5),Sn.visible=!1,yield*ft(.8),E.sac=ne,Ae.pita(),yield*ft(.7),E.du=1,Ae.rugido(1,7),E.exc=1,yield*ft(5),E.foto=!0,yield,yield,bt("#fin").classList.add("on"),ts("fin");;)yield}var Kx=(()=>{let i=[],e=(n,s)=>[n,1.25+(s*.78+.45)*.4+2.15,-174.55+s*.78,0],t=(n,s)=>[n,11.9+(.6+s*.82)*.7217+2.15,-158.4+s*.82,1];for(let[n,s]of[[-9,5],[15,4],[-17,8],[21,9],[-25,3],[28,5],[11,8],[-12,9],[-32,7],[33,8],[-20,1],[18,1]])i.push(e(n,s));for(let[n,s]of[[-17,3],[17,4],[-22,10],[21,12],[-17.5,17],[18,19],[-28,6],[28,7],[-25,20],[26,22],[-33,14],[33,15],[-19,24],[20,25]])i.push(t(n,s));return i.map((n,s)=>[s*7%i.length,n]).sort((n,s)=>n[0]-s[0]).map(n=>n[1])})(),jx=(()=>{let i=[[1.05,2.6],[5.35,.3],[.2,.2],[4.95,3.4],[7.4,1.2],[-2.2,1.6],[-5.4,2.6],[10.4,2.2],[-9,3.6],[14.5,3.8]].map(([e,t])=>[e,1.25+(t*.78+.45)*.4+2.25,-174.55+t*.78,1.25]);for(let[e,t]of[[-26,5],[-9,9],[6,4],[19,10],[30,6]])i.push([e,1.25+(t*.78+.45)*.4+2.2,-294.4-t*.78,2.6]);for(let[e,t,n]of[[-205,6,1],[-236,10,1],[-262,4,1],[-200,8,-1],[-229,4,-1],[-258,9,-1]])i.push([n*(41.5+t*.78),1.25+(t*.78+.45)*.4+2.2,e,2.6]);return i})(),Gt="calle";function ts(i){if(Gt=i,i==="campo")for(let e of["LA","LB","ventanas","ventanas_e","bajos","bajos_e","ladrillo","ladrillo_n","crema","crema_n","losa","losa_n","albero","albero_n","asfalto","asfalto_n","calca","hojas","fachada","mosaico","coche","corteza_pl","corteza_ja"])$t[e]&&$t[e].dispose()}var qf=3,ar=0,$r=16,su=0,ea=1.6,Qx=new V,Ri=new V;function _l(i){ne+=i,Fe.t.value=ne,mi&&mi.next(),Kr&&ne>Kr&&(xl.classList.remove("on"),Kr=0);let e=O.and&&ii&&O.d<Ts-.05?O.d>160?1.25:O.d>94&&O.d<132?2.45:2.4:0;for(O.v+=(e-O.v)*Math.min(1,i*(e?3:7)),O.d=Math.min(O.d+O.v*i,Math.max(Ts,O.d)),O.fase+=O.v*i*1.32,(O.fase|0)!==O.pf&&(O.pf=O.fase|0,O.v>.4&&Ae.paso(.05,O.d>133));bs<sr.length&&O.d>sr[bs][0]&&!(Kr&&O.d<sr[bs][0]+6);)O.d<sr[bs][0]+6&&Bt(sr[bs][1],4,sr[bs][2]),bs++;for(;mi&&iu<nu.length&&O.d>nu[iu][0];)nu[iu++][1]();{let c=E.salto||0;c>0&&!E.vy&&(E.vy=1.1+1.5*c,E.salto=0),E.vy!==void 0&&E.vy!==0&&(E.hy=(E.hy||0)+E.vy*i,E.vy-=9.8*i,E.hy<=0&&(E.hy=0,E.vy=0))}if(sn&&!mn&&ne-hr>.8){let c=sn.x-O.x,b=sn.z-O.z,M=Math.atan2(-c,-b),T=Math.atan2(sn.y-O.y,Math.hypot(c,b));O.ty+=(M-O.ty)*Math.min(1,i*1.7),O.tp+=(T-O.tp)*Math.min(1,i*1.7)}else if(!sn&&O.v>.5&&ne-hr>1.1){let c=(Qr(O.d+3)-Qr(O.d))/3;O.ty+=(-Math.atan(c)-O.ty)*Math.min(1,i*1.2),O.tp+=((O.d>161&&O.d<166?.32:O.d>115&&O.d<126?.16:Xe.aspect<1?.085:.03)-O.tp)*Math.min(1,i*1.1)}O.yaw+=(O.ty-O.yaw)*Math.min(1,i*13),O.pit+=(O.tp-O.pit)*Math.min(1,i*13);let t=An(O.v/2),n=O.fase*Math.PI;O.ob=t;let s=Math.abs(Math.sin(n))*.042*t,r=Math.sin(n)*.022*t;O.x=Qr(O.d),O.z=-O.d;let a=1.68+Xx(O.d);O.ys=(O.ys??a)+(a-(O.ys??a))*Math.min(1,i*9),O.y=O.ys+s;let o=E.exc||0,l=Gt==="campo"||Gt==="fin"?Math.abs(Math.sin(ne*3.3))*.025*o:0;if(Xe.position.set(O.x+r*Math.cos(O.yaw),O.y+(E.hy||0)+l+Math.sin(ne*.9)*.004,O.z-r*Math.sin(O.yaw)),Xe.rotation.set(O.pit+Math.sin(n*2)*.0022*t,O.yaw+Math.sin(ne*.43)*.004,-Math.sin(n)*.0045*t,"YXZ"),Xe.updateMatrixWorld(),E.tv){let c=ne-E.tv;Xe.position.set(Et(-10,5,rt(0,9,c)),Et(6,14,rt(0,9,c)),Xe.aspect<1?Et(-226,-216,rt(0,9,c)):Et(-206,-198,rt(0,9,c))),Xe.up.set(0,1,0),Xe.lookAt(0,Xe.aspect<1?16.5:15,-161),Xe.updateMatrixWorld()}if(E.cz){let c=E.cz;if(c.x!==void 0&&(Xe.position.x=c.x),c.yy!==void 0&&(Xe.position.y=c.yy),c.z!==void 0&&(Xe.position.z=c.z),c.f){let b=Xe.fov;Xe.fov=c.f,Xe.updateProjectionMatrix(),Xe.fov=b}Xe.updateMatrixWorld()}Fe.camP.value.copy(Xe.position),Xe.getWorldDirection(Ri),E.bo&&(E.bo[0].visible=!1);let u=17+Math.min(42,Math.round(O.d<96?(O.d+12)/108*13:O.d<132?13+(O.d-96)/36*17:30+(O.d-132)/36*10));u!==E.min0&&(E.min0=u,Jx(u,`faltan ${Math.max(1,60-u)}\u2032`));{let c=O.d<27.6&&(O.d<27.3||E.corro!==0)?Math.max(O.z-7.5,-31.6):O.d<84?O.z-9.5-3*rt(30,40,O.d):-120.5;if(E.pz===void 0){E.pz=O.z-8,E.px=0,E.pv=0;for(let M of tt)M.pe&&(M.f0=M.f*6.28)}let b=c<E.pz-.25?Math.min(3,(E.pz-c)*1.3+.6):0;E.pv+=(b-E.pv)*Math.min(1,i*3),E.pz=Math.max(c,E.pz-E.pv*i),E.px+=((O.d<84?-.2:-13)-E.px)*Math.min(1,i*.5)}if(mi&&O.d<131&&ne>(E.ol||6)){E.ol=ne+3.5+Math.random()*4;let c=O.x+(Math.random()*16-8),b=O.z-6-Math.random()*18;for(let M of tt)!M.ocu&&!M.cor&&!M.pe&&!M.fijo&&!M.bar&&M.v[3]<4&&Math.hypot(M.x-c,M.z-b)<5&&Math.random()<.75&&(M.eu=ne+1.6+Math.random()*2)}mi&&O.d>14&&O.d<131&&ne>(E.pt||14)&&(E.pt=ne+9+Math.random()*12,E.pe={t:ne,x:(Math.random()<.5?-1:1)*(4+Math.random()*8),z:O.z-22-Math.random()*22},E.pe.z>-96&&(E.pe.x=Math.sign(E.pe.x)*5.6),Ae.petardo(.42,An((E.pe.x-O.x)/10,-1,1)));let h={P:O.d<131,A:O.d<112,B:O.d>44&&O.d<140,C:O.d>100&&O.d<166,D:O.d>157};for(let c of tt){if(c.ocu=!h[c.zo],c.ocu)continue;if(c.eu){if(ne<c.eu){c.a0===void 0&&(c.a0=c.a,c.a=c.v[0]>.55?5:4),c.f=(c.f+i*1.15)%1;continue}c.a=c.a0,c.a0=void 0,c.eu=0}if(c.fijo){c.f=(c.f+i*c.vf*.7)%1;continue}if(c.pe){let M=E.pv>.35;if(c.x=E.px+c.dx+Math.sin(ne*.7+c.f0)*.12,c.z=E.pz+c.dz,c.y=dl(c.x,c.z),c.r=M?Math.PI:Math.PI+(c.v[0]-.3)*1.2+(E.bar||O.v<.3?Math.sin(ne*.3+c.f0)*.9:0),(c.cb||0)<ne&&(c.cb=ne+1+Math.random()*2.5,c.b5=c.ben||c.bd||Math.random()<.4),c.a=c.b5?5:M?0:4,M&&c.a===5&&(c.y+=Math.abs(Math.sin((ne+c.f0)*6.5))*.05),E.corro){let f=E.gas||0,_=Math.atan2(O.x-c.x,O.z-c.z)-c.r;c.rc=(c.rc||0)+(1-(c.rc||0))*Math.min(1,i*2.5),c.r+=Math.atan2(Math.sin(_),Math.cos(_))*c.rc,c.a=c.b5||f>.6?5:4,c.y+=Math.max(Ae.yt?Math.abs(Math.sin((ne+c.f0*.04)*6))*.16:Ae.pulso()*.2,0)*(.35+.65*f)*(.6+.6*c.v[0])}else c.rc=0;c.f=(c.f+i*(c.a===0?E.pv/1.32:1))%1,c.l0=(c.l0||0)-i,c.l0<0&&(c.l=lr(c.x,0,c.z),c.l0=.3);let T=c.x-O.x,S=c.z-O.z;T*T+S*S<1&&(c.ocu=!0),c.bom2&&(E.bo[0].visible=Gt!=="bus",E.bo[0].position.set(c.x+Math.sin(c.r)*.42,c.y+1,c.z+Math.cos(c.r)*.42),E.bo[0].rotation.y=c.r);continue}if(c.cor){if(!E.cor){c.ocu=!0;continue}let M=ne-E.cor-c.ret,T=3.1,S=c.tx+52,f=M*T;if(f<0){c.ocu=!0;continue}let _=c.z0-c.tz,P=1;f<S?(c.x=-52+f,c.z=c.z0,c.r=Math.PI/2):f<S+_?(c.x=c.tx,c.z=c.z0-(f-S),c.r=Math.PI):(c.x=c.tx,c.z=c.tz,P=0,c.r=Math.PI+(c.v[0]-.3),(c.cb||0)<ne&&(c.cb=ne+1.5+Math.random()*3,c.a=c.ben||Math.random()<.45?5:4)),c.ben&&(c.a=5),c.y=dl(c.x,c.z)+(c.a===5&&P?Math.abs(Math.sin((ne+c.f)*6))*.05:0),c.l0=(c.l0||0)-i,c.l0<0&&(c.l=lr(c.x,0,c.z),c.l0=.3);let C=c.x-O.x,R=c.z-O.z;C*C+R*R<1.2&&(c.ocu=!0),c.f=(c.f+i*(c.a===0?1.7:.8))%1,c.bom&&!c.ocu&&Gt==="bus"&&(E.bo[0].visible=!0,E.bo[0].position.set(c.x+Math.sin(c.r)*.42,c.y+1,c.z+Math.cos(c.r)*.42),E.bo[0].rotation.y=c.r);continue}let b=c.vf;if(c.mv){let M=c.vel,T=c.zo==="B"&&c.exp&&Gt!=="bus"||c.zo!=="B"||1,S=c.x-O.x,f=c.z-O.z,_=S*S+f*f;if(_<3.2&&c.zo!=="C"&&(c.x+=Math.sign(S||1)*i*(2.2-_*.45),_<.8&&(c.ocu=!0)),E.bar&&(c.x-2.9)**2+(c.z+45.6)**2<6.5&&(c.ocu=!0),_<150&&(c.fr=(c.fr||0)+1)%3===0){for(let C of tt)if(C!==c&&C.zo===c.zo&&!C.ocu){let R=c.x-C.x,N=c.z-C.z;if(R*R+N*N<.3&&(R||N)){c.x+=(R>=0?1:-1)*i*1.6;break}}}c.at?c.z+=M*i:c.z-=M*i,c.zo==="A"&&!c.at&&c.z<-38&&c.z>-54&&c.x>1.6&&c.x<5.9&&(c.x-=i*1.2);let P=c.at?1:-1;if(c.z<c.lim[0]?(c.z=c.lim[1],c.exp&&(c.x=Math.random()*52-26)):c.z>c.lim[1]&&(c.z=c.lim[0]),b=M/1.32,c.zo==="B")for(let[C,R,N,L]of $x){let U=c.x-C,z=c.z-R;Math.abs(U)<N&&z<L+1.8&&z>-L&&(c.x+=(U>=0?1:-1)*i*(z<L?3.2:1.7))}c.l0=(c.l0||0)-i,c.l0<0&&(c.l=lr(c.x,0,c.z),c.l0=.25+Math.random()*.2),c.r=P<0?Math.PI:0,c.zo==="B"&&(c.x+=Math.sign([-5.6,3].reduce((C,R)=>Math.abs(R-c.x)<Math.abs(C-c.x)?R:C)-c.x)*i*.1*(c.z<-118?3:1))}if(c.zo!=="D"&&(c.y=dl(c.x,c.z)),c.zo==="C"&&(c.y=.14),c.gr){let M=o*(.7+.6*c.v[0]),T=o>.8?5:o>.45?4:2;(c.cb||0)<ne&&(c.cb=ne+1+Math.random()*3,c.a=Math.random()<M*.9?Math.random()<.5?T:4:2),c.ocu=c.z>O.z+.6&&Math.abs(c.x-O.x)<1}if(c.fan){let M=Gt==="bus"&&ne-E.bus>5;(c.cb||0)<ne&&(c.cb=ne+1.2+Math.random()*2,c.a=M?c.ben||Math.random()<.5?5:4:Math.random()<.7?2:4),c.ben&&(c.a=5)}if(c.jug){let M=E.sac?ne-E.sac:0;if(M>1.2&&c.x0*c.x0>4){c.a=0;let T=ne*c.w*.4+c.x0;c.x=c.x0+Math.sin(T)*4*rt(1.2,5,M),c.z=c.z0+Math.cos(T*1.3)*3*rt(1.2,5,M),c.r=T,b=1.1}else c.a=2,c.r=Math.atan2(-c.x,-234.5-c.z),b=.6}if(c.am&&E.bar){let T=Math.atan2(O.x-c.x,O.z-c.z)-c.r;T=Math.atan2(Math.sin(T),Math.cos(T)),c.r+=T*Math.min(1,i*2),c.a=3,E.bri&&ne-E.bri<2.1&&ne-E.bri>c.v[0]*.25?(c.fila=4,c.f=0):c.fila===4&&(c.fila=void 0,c.f=0)}c.fila===void 0&&(c.f=(c.f+i*b*(c.a<2?1:c.a===4?1.35:.62))%1)}if(E.b2){let c=E.b2.pos.array,b=0;for(let M of tt)M.bd&&!M.ocu&&b<E.nb&&(c[b*4]=M.x+.1,c[b*4+1]=M.y+3*M.e,c[b*4+2]=M.z,b++);E.b2.geometry.instanceCount=b,E.b2.pos.needsUpdate=!0,E.b2.visible=b>0&&O.d<134}Ct.limpia(),dn.limpia();for(let c=0;c<6;c++)Fe.dC.value[c].setRGB||Fe.dC.value[c].set(0,0,0);let p=c=>.78+.22*Math.sin(ne*31+c*9)*Math.sin(ne*17+c*5)+.1*Math.random(),d=0,x=(c,b,M,T,S,f)=>{d<6&&(Fe.dP.value[d].set(c,b,M),Fe.dC.value[d++].set(T,S,f))};if(Gt==="bus"){let c=ne-E.bus,b=-58+c*7.5;gi.position.set(b,Math.sin(ne*7)*.006,-102);{let M=Math.sin(ne*13)>0?1:.08;if(b<60){x(b+5,1.1,-102,9,8.5,7.5),x(b+.7,3,-102,1.2*M,4.5*M,22*M),Ct.pon(b+2.62,.93,-102.8,.62,6,5.7,5.2,1),Ct.pon(b+2.62,.93,-101.2,.62,6,5.7,5.2,1);{let T=M>.5?-.36:.36;Ct.pon(b+.72,2.36,-102+T,1.1,.5,1.9,11,1),gi.userData.az.forEach((S,f)=>S.material.color.setRGB(...(f?1:-1)*T<0?[.5,2.4,14]:[.02,.08,.5]))}}}b>60&&(gi.visible=!1)}else gi.visible=!1;if(E.cor){let c=Math.min(4.5,-50.6+(ne-E.cor)*3.1),b=Math.max(-111.5,Math.min(-101.5,-101.5-((ne-E.cor)*3.1-55.1)));E.pc.visible=O.d<b*-1-1.5;let M=rt(-6,4.4,c);E.pc.position.set(c-M*13,1.35+(b<-106?.14:0)+Math.sin(ne*7)*.02,b),E.pc.rotation.y=Math.PI/2*(1-M)}if(E.pe&&ne-E.pe.t<2.2){let c=ne-E.pe.t,b=E.pe,M=Math.exp(-c*9);x(b.x,.5,b.z,90*M,80*M,62*M),M>.05&&Ct.pon(b.x,.4,b.z,2.6,60*M,52*M,40*M,1);for(let T=0;T<4;T++)dn.pon(b.x+Math.sin(T*2)*c*.5,.4+c*(.5+T*.14),b.z+Math.cos(T*2)*c*.5,.4+c*.8,.1,.09,.09,.42*(1-c/2.2))}let v=(c,b,M,T,S,f=9,_=1)=>{let P=p(T);Ct.pon(c,b+.05,M,.95*P*_,7,1.15,.7,S),Ct.pon(c,b,M,.1*_,70,40,26,S);for(let C=0;C<3;C++){let R=(ne*1.7+C/3+T*.21)%1,N=C*2.4+T+Math.floor(ne*1.7+C/3+T*.21)*1.9;Ct.pon(c+Math.cos(N)*R*.34*_,b+(R*.3-R*R*.75)*_,M+Math.sin(N)*R*.34*_,.018*_,40*(1-R),18*(1-R),6*(1-R),S)}for(let C=0;C<f;C++){let R=(ne*.11+C/f+T*.37)%1;dn.pon(c+R*3.4+Math.sin(C*2.1+T)*R*1.7,b+.15+R*6.5,M+Math.cos(C*1.7+T)*R*1.7,(.35+R*3.1)*_,Et(.8,.2,rt(0,.6,R))*S,Et(.06,.045,R),Et(.05,.05,R),.6*(1-R)*Math.min(1,R*9))}return P};if(E.coh)for(let c of E.coh){let b=ne-c.t;if(b<0||b>3.6)continue;let M=[[34,3,2],[34,31,27],[34,20,5]][c.c];if(c.s1||(c.s1=1,Ae.cohete(.5,An((c.x-O.x)/40,-.8,.8))),b<1.05){let T=b/1.05,S=6+(c.y-6)*(1-(1-T)*(1-T));for(let f=0;f<6;f++)Ct.pon(c.x+Math.sin(b*9+f)*.1,S-f*.7*(1.1-T),c.z,.5-.06*f,26/(f+1),17/(f+1),7/(f+1),1)}else{let T=b-1.05,S=Math.exp(-T*5);c.s2||(c.s2=1,Ae.petardo(.36,An((c.x-O.x)/40,-.8,.8))),T<.5&&Ct.pon(c.x,c.y,c.z,24*S+4,M[0]*S,M[1]*S,M[2]*S,1);let f=11*(1-Math.exp(-T*2.3)),_=Math.max(0,1-T/2.5);for(let P=0;P<46;P++){let C=1-2*(P+.5)/46,R=P*2.39996+c.x,N=Math.sqrt(1-C*C),L=P%3?1:.4+.6*Math.random();Ct.pon(c.x+Math.cos(R)*N*f,c.y+C*f-T*T*1.25,c.z+Math.sin(R)*N*f,.62*_+.12,M[0]*_*L,M[1]*_*L,M[2]*_*L,1)}}}if(E.trc){let c=E.trc,b=ne-c.t;for(;c.i<c.n&&b>c.i*.13;)c.i++,c.u=ne,c.xx=c.x+(c.i%2?.3:-.3),c.zz=c.z-c.i*.55,Ae.petardo(.3+.25*(c.i===c.n),An((c.x-O.x)/9,-.8,.8));let M=Math.exp(-(ne-c.u)*14);if(c.u&&M>.03&&(x(c.xx,.5,c.zz,60*M,50*M,34*M),Ct.pon(c.xx,.35,c.zz,2,50*M,42*M,28*M,1)),b<4.5)for(let T=0;T<9;T++)dn.pon(c.x+Math.sin(T*2.3)*.5+b*.25,.4+b*.42+T%3*.15,c.z-T*.75,.5+b*.65,.13,.12,.12,.4*Math.min(1,b*2)*(1-b/4.5));b>5&&(E.trc=null)}if(E.pote&&ne-E.pote<26&&O.d<118){let c=ne-E.pote,b=Math.min(1,c*1.5)*Math.min(1,(26-c)/4);for(let[M,T,S]of[[-4.7,-89,1],[4.7,-92.5,2]]){x(M,.7,T,9*b*p(S),.8*b,.4*b),Ct.pon(M,.25,T,.7,8*b,1.2*b,.6*b,1);for(let f=0;f<16;f++){let _=(ne*.13+f/16+S*.3)%1;dn.pon(M-Math.sign(M)*_*3.6+Math.sin(f*2.1+S)*_*1.4,.25+_*4.6,T+Math.cos(f*1.7+S)*_*2.2,.4+_*2.5,1.15*b*(1-_*.5),.07,.06,.85*(1-_)*Math.min(1,_*8)*b)}}}{let c=E.inf||0;E.in_=(E.in_||0)+(c-(E.in_||0))*Math.min(1,i*1.6),Fe.inf.value=E.in_;let b=E.in_;if(h.D&&b>.02){let M=!!E.tv,T=M?Kx:jx,S=T.length,f=0;for(let _=0;_<S;_++){let[P,C,R,N]=T[_],L=rt(_/S*.8,_/S*.8+.18,b);if(L<=0)continue;let U=P+Math.sin(ne*2.3+_)*.22,z=C+Math.abs(Math.sin(ne*3.3+_))*.12,X=M?3.1:N,k=v(U,z,R,_,L,M?4:N>2?5:9,X);Ct.pon(U,z+.2,R,(M?11:N>2?9:3)*k,(M?44:N>2?34:9)*L,(M?4.2:N>2?3:.9)*L,(M?2.2:1.4*(N>2)+.4)*L,1),(M?_%5===0:f++<5)&&x(U,z,R,20*k*L,1.7*k*L,.8*k*L)}if(M)for(let _=0,P=or?115:170;_<P;_++){let C=(ne*.05+_*.618)%1,R=_*.7548%1,N=_%5<2,L=Et(-42,42,R);Math.abs(L)<15&&_%3&&(L=Math.sign(L||1)*(15+Math.abs(L)*.9));let U=_*.3819%1,z,X;N?(z=2+U*8,X=-176+U*15):(z=13+U*19,X=-160+U*23),dn.pon(L+C*6,z+1+C*13,X-2.5-C*7,2.8+C*8,Et(4.6,1.1,rt(0,.75,C))*b,Et(.62,.07,rt(0,.6,C))*b,Et(.42,.06,rt(0,.6,C))*b,.8*(1-C)*Math.min(1,C*7)*b)}else for(let _=0;_<60;_++){let P=(ne*.045+_*.618)%1,C=_*.7548%1;dn.pon(Et(-30,34,C)+P*5,1.5+P*13,O.z-7-_%8*4.5-P*5,2.4+P*6,1.9*b*(1-P*.4),.12*b,.1*b,.55*(1-P)*Math.min(1,P*6)*b)}}}if(O.d<133){let c=Gt==="bus"?1:O.d<96?.7:Math.max(.3,1-(O.d-96)/30),b=0;for(let M of tt)if(M.ben&&!M.ocu&&b<8){if(b++,M.cor&&Math.abs(M.x)>40||c<.4&&b>3)continue;let T=p(b)*(1+.25*(E.corro&&E.gas||0)),S=M.x+.18,f=M.y+2.12*M.e,_=M.z;x(S,f,_,13*T*c,1.25*T*c,.65*T*c),Ct.pon(S,f+.05,_,.95*T,7,1.15,.7,c),Ct.pon(S,f,_,.1,70,40,26,c);for(let C=1;C<4;C++)Ct.pon(S+Math.sin(ne*23+C*2+b)*.012*C,f+.055*C+.02*Math.sin(ne*31+C),_,.13-.024*C,30/C,9/C,3.4/C,c*T);for(let C=0;C<3;C++){let R=(ne*1.7+C/3+b*.21)%1,N=C*2.4+b+Math.floor(ne*1.7+C/3+b*.21)*1.9;Ct.pon(S+Math.cos(N)*R*.34,f+R*.3-R*R*.75,_+Math.sin(N)*R*.34,.018,40*(1-R),18*(1-R),6*(1-R),c)}let P=Math.hypot(S-O.x,_-O.z);for(let C=0;C<9;C++){let R=(ne*.11+C/9+b*.37)%1;dn.pon(S+R*3.4+Math.sin(C*2.1+b)*R*1.7,f+.15+R*6.5,_+Math.cos(C*1.7+b)*R*1.7,.35+R*3.1,Et(.5,.1,rt(0,.45,R))*c,Et(.055,.075,R),Et(.05,.085,R),.58*(1-R)*Math.min(1,R*9))}}}if(h.D&&O.d>164)for(let c=0;c<10;c++){let b=(ne*.05+c/10)%1;dn.pon(-30+c*7+Math.sin(c*5)*4,9+b*9,-300+Math.sin(c)*20,9+b*8,.55*o,.1*o,.1*o,.17*(1-b)*Math.min(1,b*5)*o)}if(O.d<134)for(let c of Dn.farolas)c[2]<O.z+4&&Ct.pon(c[0],c[1]+.02,c[2]+.1,c[3]>300?3.1:2.3,c[4]*2.1,c[5]*2,c[6]*1.9,1);if(h.D)for(let c of Dn.focos)Ct.pon(c[0],c[1],c[2],7.5,3,3.15,3.4,rt(161,167,O.d)*(1-.35*Fe.inf.value));if(O.d>129&&O.d<166)for(let c of[-143,-155.5])Ct.pon(3,2.88,c,.8,1.2,1.4,1.5,1);if(Ct.sube(),dn.sube(),E.vs.limpia(),O.d<112)for(let c of tt)!c.ocu&&(c.a===3||c.fila===4)&&c.k!==12&&(c.x-O.x)**2+(c.z-O.z)**2<620&&gn.mano(c,fl)&&E.vs.pon(fl.x,fl.y+.035,fl.z,Math.sin(ne*.9+c.v[0]*9)*.05,c.l||[0,1,0,1]);E.vs.sube(),E.pp.anda(ne),E.p2.anda(ne);{let c=O.d,b=E.du||1,M=Dn.bar,T=Math.hypot(O.x-8,O.z-(M[0]-M[1]/2)),S=c<131;if(Ae.fondo("gente",S?.16+.3/(1+T*T*.012)+(E.corro?.14:0)+(Gt==="bus"?.14:0):c<160?.05:.1,S?8500:1100,.5),Ae.fondo("grada",(c<100?0:c<133?.1*rt(100,130,c):.12+.16*rt(134,158,c)+.26*rt(160,167.2,c))*b,c<133?500:Et(600,1500,rt(134,160,c))+13e3*Math.pow(rt(160,167.2,c),2.2),b<1?.12:.3),Ae.eco(c<133?.1:c<160?.7:.45),Ae.tiene){let f=rt(-12,95,c);Ae.fondo("cantico_calle",S?Et(.55,.9,f):.9*(1-rt(134,152,c)),S?15e3:900,.4),Ae.fondo("cantico_grada",(c<133?0:Et(.15,.6,rt(134,160,c))+.4*rt(160,167.2,c))*b,c<160?900:16e3,.3)}Gt==="calle"?Ae.canto(2,E.corro?.85:E.bar?.3:.52,15e3):Gt==="bus"?Ae.canto(2,.62):Gt==="explanada"?Ae.canto(2,.55):Gt==="tunel"?Ae.canto(1,.3+.2*rt(140,160,c),Et(500,1300,rt(134,160,c))):Gt==="boca"?Ae.canto(2,.4+.3*rt(160,167,c),Et(1300,9e3,rt(160,167,c))):Ae.canto(2,.75*b),Wn&&Wn.suena&&Wn.nivel(c<131?E.bar?.5:Et(.7,1,rt(0,90,c)):c<160?Et(.45,.3,rt(134,146,c))+.3*rt(150,160,c):b)}if(Gt==="tunel"&&O.v>.3&&ne>(E.co||0)&&(E.co=ne+1.05,Ae.corazon()),Ae.late(),pn.g.visible){E.va+=i;let c=E.vm,b=c===1?[.105,-.1,-.4,0]:c===2?[.02,-.015,-.47,-.1]:c===3?[.045,-.12,-.285,-.5]:[.14,-.55,-.4,0];E.vp=(E.vp||[.2,-.5,-.4,0]).map((T,S)=>T+(b[S]-T)*Math.min(1,i*4.2));let M=E.vp;pn.g.position.set(M[0],M[1]+Math.sin(ne*1.4)*.002,M[2]),pn.g.rotation.set(-M[3],-.15,.05)}else E.vp=null;if(xi.visible){let c=E.tm,b=c===0?[.055,-.115,-.36]:c===1?[.085,-.125,-.52]:[.1,-.6,-.4];E.tp=(E.tp||[.2,-.5,-.35]).map((M,T)=>M+(b[T]-M)*Math.min(1,i*6)),xi.position.set(...E.tp),xi.rotation.set(-.12,-.1,.05)}if(Sn.visible){let c=rt(0,1.3,ne-E.bs)-(E.bb?rt(0,1.4,ne-E.bb):0),b=Math.tan(Xe.fov*Math.PI/360)*.62*Xe.aspect,M=Math.max(.43,Math.min(.62,b*2/1.1));Sn.scale.setScalar(M),Sn.position.set(Math.sin(ne*1.7)*.014,Et(-.62,Xe.aspect<1?.285:.235,c)+Math.abs(Math.sin(ne*3.3))*.012,-.62),Sn.rotation.set(.1,0,Math.sin(ne*1.7)*.035)}if(Fe.exc.value+=(o-Fe.exc.value)*Math.min(1,i*.9),Fe.tarj.value+=((E.ta||0)-Fe.tarj.value)*Math.min(1,i*(E.ta?.55:1.6)),E.ba&&E.sac){let c=ne-E.sac;E.ba.position.set(-An(c-.3,0,2.2)*3.4,.11,-234.5-An(c-.3,0,2.2)*5),Math.floor(c)!==E.sg&&(E.sg=Math.floor(c),Hf("00:"+String(E.sg).padStart(2,"0")))}if(Hn.A.visible=O.d<131,Hn.B.visible=O.d<141,Hn.C.visible=O.d>84&&O.d<169,Hn.D.visible=E.g.visible=E.pan.visible=E.red.visible=E.ba.visible=h.D,gl.visible=O.d<133,E.co_.visible=Hn.A.visible,gl.visible){let c=Math.tan(Xe.fov*Math.PI/360)*Xe.aspect/Math.max(.35,Math.cos(O.pit))+.04,b=Math.hypot(Ri.x,Ri.z)||1;E.tg=c,E.arb.pon(Xe.position.x,Xe.position.z,Ri.x,Ri.z,0,c),E.co_.visible&&E.co_.pon(Xe.position.x,Xe.position.z,Ri.x/b,Ri.z/b,c)}E.cielo.visible=O.d<133||h.D,E.cielo.material.uniforms.cr.value=h.D?6.5:qf,E.fa.visible=Hn.B.visible,E.ca.visible=O.d<131;for(let c of E.ca.children)c.userData.f!==void 0&&(c.rotation.x=Math.sin(ne*.9+c.userData.f*1.7)*.05);{let c=E.tf.material.uniforms.k,b=(E.tk||0)-c.value;c.value+=Math.sign(b)*Math.min(Math.abs(b),i*(b>0?.3:.55)),E.tf.visible=h.D&&c.value>.004}E.ban.visible=h.D&&O.d>164,E.ban.material.uniforms.al.value+=((E.ondea||0)-E.ban.material.uniforms.al.value)*Math.min(1,i*1.3),E.bo[1].visible=h.D,E.bo[1].position.set(-1.9,2.75,-175.2),E.bo[1].rotation.set(.15,Math.PI,0);let y=O.d>160?Et(1.9,.3,rt(161.5,170,O.d+(O.d>167.3?(E.ad=(E.ad||0)+i)*1:0))):O.d>140?Et(1.5,1.9,rt(140,156,O.d)):O.d>129?1.7:Gt==="bus"?1.5:2;ea+=(y*(O.d>133&&O.d<157?1.7:O.d>=157&&O.d<163?.85:1)-ea)*Math.min(1,i*1.5);let g=ur.fi;g.ex.value=ea,g.s.value=ne*7.31%1,E.neg=(E.neg??1)+((E.ne??1)-(E.neg??1))*Math.min(1,i*1.3),g.ne.value=E.neg,g.vi.value=h.D?.5:.8;let m=h.D?[.16,.2,.3]:Gt==="bus"?[.22,.19,.225]:[.2,.195,.25];{let c=Fe.inf.value;h.D&&c>0&&(m[0]+=(.34-m[0])*c*.8,m[1]+=(.075-m[1])*c*.8,m[2]+=(.085-m[2])*c*.8)}Fe.fogC.value.lerp(Qx.set(...m),1),Fe.fogK.value=h.D?O.d>166?.0016:.002:Gt==="bus"?.0045:.0034;{let c=O.d>157?2.6:O.d>132.5?.25:1;Fe.amb.value.setRGB(.21*c,.25*c,.35*c),Fe.suel.value.setRGB(.12*c,.105*c,.1*c)}}Fe.fogC.value.lerp=function(i){this.r+=(i.x-this.r)*.05,this.g+=(i.y-this.g)*.05,this.b+=(i.z-this.b)*.05};var fl=new V,ru=new yt().makeScale(1,-1,1),ev=new yt().makeScale(1,-1,1);function ta(i=null){let e=O.d<131.5;if(Fe.refOn.value=e?1:0,E.tv?gn.pinta(tt,Xe.position,Ri,140,9,10):gn.pinta(tt,Xe.position,Ri,O.d>157?14:130,O.d>157?or?4.6:6:or?6.5:11,O.d>157?99:or?17:26,Math.tan(Xe.fov*Math.PI/360)*Xe.aspect/Math.max(.35,Math.cos(O.pit))+.05),Ht.setClearColor(0,1),e){Fe.mir.value=1;let t=.06;ru.makeScale(1,-1,1),ru.elements[13]=2*t,Qi.matrixAutoUpdate=!1,Qi.matrixWorldAutoUpdate=!1,Qi.matrixWorld.copy(ru).multiply(Xe.matrixWorld).multiply(ev),Qi.matrixWorldInverse.copy(Qi.matrixWorld).invert(),Qi.projectionMatrix.copy(Xe.projectionMatrix),Qi.projectionMatrixInverse.copy(Xe.projectionMatrixInverse),ws.visible=!1,dn.M.visible=dn.M.visible&&Gt==="bus",Ht.setRenderTarget(lu),Ht.render(St,Qi),ws.visible=!0,dn.sube(),Fe.mir.value=0}Ht.setRenderTarget(ur.S),Ht.render(St,Xe),ur.fin(.9/Math.max(.25,ea),i)}var cr=!0;function cu(i){if(cr)return;requestAnimationFrame(cu);let e=Math.min(.05,(i-ar)/1e3||.016);i-ar<4||($r+=(i-ar-$r)*.04,ar=i,_l(e),ta(),E.foto&&(Xf(),E.foto=!1),++su>90&&su%60===0&&(E.prueba?($r>E.prueba[0]*.92&&(Pi=E.prueba[1],ml(),E.tope=1),E.prueba=null):$r>27&&Pi>.62&&!E.tope&&(E.prueba=[$r,Pi],Pi=Math.max(.62,Pi*.8),ml(),su=30)))}document.addEventListener("visibilitychange",()=>{mi&&(document.hidden?(cr=!0,Ae.calla(.2),Wn&&Wn.pausa(!0)):cr&&(cr=!1,ar=performance.now(),Ae.abre(),Wn&&Wn.pausa(!1),requestAnimationFrame(cu)))});function Xf(){let i=Fe.tarj.value,e=E.tf.material.uniforms.k,t=e.value,n=E.car.visible;Sn.visible=!1,E.car.visible=!0,Fe.tarj.value=1,E.tv=ne-(Xe.aspect<1?5.5:7.5),E.tk=1,e.value=1,_l(0),E.tf.visible=!0,ur.fi.ne.value=0,ta(),E.img=ti(1080,1350,(s,r,a)=>{let o=Math.max(r/xn.width,a/xn.height);s.drawImage(xn,(r-xn.width*o)/2,(a-xn.height*o)*.62,xn.width*o,xn.height*o);let l=s.createLinearGradient(0,a*.6,0,a);l.addColorStop(0,"rgba(6,3,4,0)"),l.addColorStop(1,"rgba(6,3,4,.94)"),s.fillStyle=l,s.fillRect(0,a*.6,r,a*.4),s.textAlign="center",s.fillStyle="#fff",s.font="150px Jacquard",s.fillText("Yo ya estoy dentro",r/2,a-150,r-90),s.font='600 44px "Barlow Condensed",sans-serif',s.fillStyle="#ffd9a0",s.fillText("CASTA Y CORAJE \xB7 EL CAMINO AL PIZJU\xC1N",r/2,a-78)}),E.tv=0,E.tk=0,e.value=t,Fe.tarj.value=i,E.car.visible=n}bt("#comp").onclick=async()=>{if(!E.img)return;let i=await new Promise(n=>E.img.toBlob(n,"image/jpeg",.92)),e=new File([i],"Camino al Pizjuan.jpg",{type:"image/jpeg"});try{if(navigator.canShare&&navigator.canShare({files:[e]})){await navigator.share({files:[e],text:"Yo ya estoy dentro. castaycorajesvq.github.io/App"});return}}catch(n){if(n.name==="AbortError")return}let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=e.name,t.click()};bt("#otra").onclick=()=>location.reload();bt("#salir").onclick=()=>{location.href="../../"};bt("#son").onclick=()=>{let i=window.CYCAudio.toggle();bt("#son").setAttribute("aria-pressed",i),bt("#son").classList.toggle("mudo",i),Wn&&Wn.mudo(i)};xn.addEventListener("pointerdown",()=>{E.toque=!0});addEventListener("keydown",()=>{E.toque=!0});async function tv(){try{ml(),await zx(),qx(),E.telas=ll.map((e,t)=>{let n=$c(t,Ln),s=ji(n);return(E.min=E.min||[]).push(n.toDataURL("image/jpeg",.8)),s}),Sn.material.uniforms.m.value=E.telas[0],E.buf=0,O.x=Qr(O.d),E.neg=1,_l(.016),ta(),Sn.visible=!0,ta(),Sn.visible=!1,bt("#carga").classList.add("lista");let i=bt("#ir");i.disabled=!1,i.textContent="Salir de casa",i.onclick=()=>{if(!mi){try{Ae.ini(),Ae.on&&Ae.prepara()}catch(e){console.error(e)}bt("#portada").classList.add("fuera"),Wn&&Wn.sale(),bt("#hud").classList.add("on"),E.ne=1,E.neg=1,mi=Ff(),cr=!1,ar=performance.now(),requestAnimationFrame(cu)}},window.PRU={r:Ht,cr:e=>qf=e,GE:gn,tx:$t,J:O,Z:Hn,mundo:St,est:E,LISTA:tt,U:Fe,S:Ae,cam:Xe,rev:ur,bus:gi,listo:!0,paso(e,t=1/30){for(let n=0;n<e;n++)_l(t);ta()},ini(){bt("#portada").remove(),mi=Ff()},ve(e,t,n){O.d=e,O.ty=O.yaw=t,O.tp=O.pit=n,hr=ne+9e9},suelta(){hr=0},elige:e=>vl&&vl(e),anda(e){O.and=e},nivel:ts,exp:e=>ea=e,foto(){return Xf(),E.img.toDataURL("image/jpeg",.9)},vis:e=>({buf:Sn,vas:pn,tj:xi})[e]}}catch(i){console.error(i),bt("#carga").hidden=!0;let e=bt("#ir");e.textContent="No se ha podido abrir",bt("#aviso").textContent="Tu navegador no puede con este juego o se ha cortado la descarga. Prueba a recargar o a actualizar el m\xF3vil.",window.PRU={error:String(i&&i.stack||i)}}}xn.addEventListener("webglcontextlost",i=>{i.preventDefault(),cr=!0,Ae.calla(.2),Bt("El m\xF3vil se ha quedado sin memoria.<br>Recarga la p\xE1gina para seguir.",999),xl.classList.add("on")});var Wn=null,Yf=!1;try{Yf=localStorage.getItem("cycMode")==="full"}catch{}if(Yf){try{Wn=Sf(Ae)}catch{}tv()}else bt("#carga").hidden=!0,bt("#ir").textContent="En pruebas",bt("#aviso").textContent="Este juego a\xFAn est\xE1 en pruebas y solo se abre con c\xF3digo de acceso.";})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
