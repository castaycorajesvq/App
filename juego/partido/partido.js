(()=>{var Gu=0,Gl=1,Vu=2;var Er=1,Hu=2,Gs=3,Yn=0,Jt=1,Gt=2,os=0,Vi=1,ls=2,Vl=3,Hl=4,Wu=5;var cs=100,Xu=101,qu=102,Yu=103,Zu=104,Ju=200,$u=201,Ku=202,ju=203,Wl=204,Xl=205,Qu=206,eh=207,th=208,nh=209,ih=210,sh=211,rh=212,ah=213,oh=214,Ta=0,wa=1,Aa=2,Ls=3,Ea=4,Ca=5,Ra=6,Pa=7,ql=0,lh=1,ch=2,Un=0,Yl=1,Zl=2,Jl=3,$l=4,Kl=5,jl=6,Ql=7;var ec=300,Mi=301,Hi=302,Cr=303,Rr=304,Ds=1e3,Ln=1001,Ia=1002,Et=1003,no=1004;var tc=1005;var Ct=1006,uh=1007;var Zn=1008;var En=1009,nc=1010,ic=1011,Vs=1012,io=1013,Jn=1014,_n=1015,$t=1016,so=1017,ro=1018,us=1020,sc=35902,rc=35899,ac=1021,oc=1022,Cn=1023,ii=1026,ai=1027,lc=1028,ao=1029,Wi=1030,oo=1031;var lo=1033,Pr=33776,Ir=33777,Lr=33778,Dr=33779,co=35840,uo=35841,ho=35842,fo=35843,po=36196,mo=37492,go=37496,xo=37488,_o=37489,Nr=37490,vo=37491,yo=37808,Mo=37809,So=37810,bo=37811,To=37812,wo=37813,Ao=37814,Eo=37815,Co=37816,Ro=37817,Po=37818,Io=37819,Lo=37820,Do=37821,No=36492,Uo=36494,Fo=36495,Oo=36283,Bo=36284,Ur=36285,zo=36286;var or=2300,La=2301,Ma=2302,Ul=2303,Fl=2400,Ol=2401,Bl=2402;var hh=3200;var cc=0,dh=1,Si="",Zt="srgb",ss="srgb-linear",lr="linear",ot="srgb";var Sa=7680;var fh=519,ph=512,mh=513,gh=514,uc=515,xh=516,_h=517,hc=518,dc=519,vh=35044,Xi=35048;var xt="300 es",Dn=2e3,cr=2001;function zd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var kd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(kd.Float16Array=Float16Array);function Gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yh(){let i=Ns("canvas");return i.style.display="block",i}var du={},Us=null;function fc(...i){let e="THREE."+i.shift();Us?Us("log",e,...i):console.log(e,...i)}function Mh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){i=Mh(i);let e="THREE."+i.shift();if(Us)Us("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Oe(...i){i=Mh(i);let e="THREE."+i.shift();if(Us)Us("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ni(...i){let e=i.join(" ");e in du||(du[e]=!0,Ne(...i))}function Sh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var bh={[Ta]:Ta,[Aa]:Ra,[Ea]:Ea,[Ls]:Ca,[wa]:wa,[Ra]:Aa,[Pa]:Pa,[Ca]:Ls},si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hl=Math.PI/180,Da=180/Math.PI;function Fr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Vd(i,e){return(i%e+e)%e}function dl(i,e,t){return(1-t)*i+t*e}function ko(i){return Math.pow(2,Math.floor(Math.log2(i)))}function pc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Wd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var vc=class vc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vc.prototype.isVector2=!0;var We=vc,Nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let c=n[s+0],u=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],x=r[a+1],p=r[a+2],v=r[a+3];if(f!==v||c!==d||u!==x||h!==p){let g=c*d+u*x+h*p+f*v;g<0&&(d=-d,x=-x,p=-p,v=-v,g=-g);let o=1-l;if(g<.9995){let _=Math.acos(g),T=Math.sin(_);o=Math.sin(o*_)/T,l=Math.sin(l*_)/T,c=c*o+d*l,u=u*o+x*l,h=h*o+p*l,f=f*o+v*l}else{c=c*o+d*l,u=u*o+x*l,h=h*o+p*l,f=f*o+v*l;let _=1/Math.sqrt(c*c+u*u+h*h+f*f);c*=_,u*=_,h*=_,f*=_}}e[t]=c,e[t+1]=u,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a],d=r[a+1],x=r[a+2],p=r[a+3];return e[t]=l*p+h*f+c*x-u*d,e[t+1]=c*p+h*d+u*f-l*x,e[t+2]=u*p+h*x+l*d-c*f,e[t+3]=h*p-l*f-c*d-u*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,u=l(n/2),h=l(s/2),f=l(r/2),d=c(n/2),x=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*f+u*x*p,this._y=u*x*f-d*h*p,this._z=u*h*p+d*x*f,this._w=u*h*f-d*x*p;break;case"YXZ":this._x=d*h*f+u*x*p,this._y=u*x*f-d*h*p,this._z=u*h*p-d*x*f,this._w=u*h*f+d*x*p;break;case"ZXY":this._x=d*h*f-u*x*p,this._y=u*x*f+d*h*p,this._z=u*h*p+d*x*f,this._w=u*h*f-d*x*p;break;case"ZYX":this._x=d*h*f-u*x*p,this._y=u*x*f+d*h*p,this._z=u*h*p-d*x*f,this._w=u*h*f+d*x*p;break;case"YZX":this._x=d*h*f+u*x*p,this._y=u*x*f+d*h*p,this._z=u*h*p-d*x*f,this._w=u*h*f-d*x*p;break;case"XZY":this._x=d*h*f-u*x*p,this._y=u*x*f-d*h*p,this._z=u*h*p+d*x*f,this._w=u*h*f+d*x*p;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],u=t[2],h=t[6],f=t[10],d=n+l+f;if(d>0){let x=.5/Math.sqrt(d+1);this._w=.25/x,this._x=(h-c)*x,this._y=(r-u)*x,this._z=(a-s)*x}else if(n>l&&n>f){let x=2*Math.sqrt(1+n-l-f);this._w=(h-c)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+u)/x}else if(l>f){let x=2*Math.sqrt(1+l-n-f);this._w=(r-u)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(c+h)/x}else{let x=2*Math.sqrt(1+f-n-l);this._w=(a-s)/x,this._x=(r+u)/x,this._y=(c+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,u=t._z,h=t._w;return this._x=n*h+a*l+s*u-r*c,this._y=s*h+a*c+r*l-n*u,this._z=r*h+a*u+n*c-s*l,this._w=a*h-n*l-s*c-r*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){let u=Math.acos(l),h=Math.sin(u);c=Math.sin(c*u)/h,t=Math.sin(t*u)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yc=class yc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,u=2*(a*s-l*n),h=2*(l*t-r*s),f=2*(r*n-a*t);return this.x=t+c*u+a*f-l*h,this.y=n+c*h+l*u-r*f,this.z=s+c*f+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fl.copy(this).projectOnVector(e),this.sub(fl)}reflect(e){return this.sub(fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yc.prototype.isVector3=!0;var X=yc,fl=new X,fu=new Nn,Mc=class Mc{constructor(e,t,n,s,r,a,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,u)}set(e,t,n,s,r,a,l,c,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],c=n[6],u=n[1],h=n[4],f=n[7],d=n[2],x=n[5],p=n[8],v=s[0],g=s[3],o=s[6],_=s[1],T=s[4],w=s[7],C=s[2],y=s[5],m=s[8];return r[0]=a*v+l*_+c*C,r[3]=a*g+l*T+c*y,r[6]=a*o+l*w+c*m,r[1]=u*v+h*_+f*C,r[4]=u*g+h*T+f*y,r[7]=u*o+h*w+f*m,r[2]=d*v+x*_+p*C,r[5]=d*g+x*T+p*y,r[8]=d*o+x*w+p*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],u=e[7],h=e[8];return t*a*h-t*l*u-n*r*h+n*l*c+s*r*u-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],u=e[7],h=e[8],f=h*a-l*u,d=l*c-h*r,x=u*r-a*c,p=t*f+n*d+s*x;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=f*v,e[1]=(s*u-h*n)*v,e[2]=(l*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-l*t)*v,e[6]=x*v,e[7]=(n*c-u*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*a+u*l)+a+e,-s*u,s*c,-s*(-u*a+c*l)+l+t,0,0,1),this}scale(e,t){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pl.makeScale(e,t)),this}rotate(e){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pl.makeRotation(-e)),this}translate(e,t){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Mc.prototype.isMatrix3=!0;var ze=Mc,pl=new ze,pu=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xd(){let i={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ss]:{primaries:e,whitePoint:n,transfer:lr,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var et=Xd();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xs,Na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xs===void 0&&(xs=Ns("canvas")),xs.width=e.width,xs.height=e.height;let s=xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ns("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qd=0,Fs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(ml(s[a].image)):r.push(ml(s[a]))}else r=ml(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var Yd=0,gl=new X,rn=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ln,s=Ln,r=Ct,a=Zn,l=Cn,c=En,u=i.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Fr(),this.name="",this.source=new Fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ec)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ds:e.x=e.x-Math.floor(e.x);break;case Ln:e.x=e.x<0?0:1;break;case Ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ds:e.y=e.y-Math.floor(e.y);break;case Ln:e.y=e.y<0?0:1;break;case Ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=ec;rn.DEFAULT_ANISOTROPY=1;var Sc=class Sc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=je(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,u=c[0],h=c[4],f=c[8],d=c[1],x=c[5],p=c[9],v=c[2],g=c[6],o=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(u+x+o-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(u+1)/2,w=(x+1)/2,C=(o+1)/2,y=(h+d)/4,m=(f+v)/4,S=(p+g)/4;return T>w&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=y/n,r=m/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=y/s,r=S/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=m/r,s=S/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(f-v)/_,this.z=(d-h)/_,this.w=Math.acos((u+x+o-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sc.prototype.isVector4=!0;var St=Sc,Ua=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=e,c.height=t,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kt=class extends Ua{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var to=class to{constructor(e,t,n,s,r,a,l,c,u,h,f,d,x,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,u,h,f,d,x,p,v,g)}set(e,t,n,s,r,a,l,c,u,h,f,d,x,p,v,g){let o=this.elements;return o[0]=e,o[4]=t,o[8]=n,o[12]=s,o[1]=r,o[5]=a,o[9]=l,o[13]=c,o[2]=u,o[6]=h,o[10]=f,o[14]=d,o[3]=x,o[7]=p,o[11]=v,o[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new to().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),a=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),u=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,x=a*f,p=l*h,v=l*f;t[0]=c*h,t[4]=-c*f,t[8]=u,t[1]=x+p*u,t[5]=d-v*u,t[9]=-l*c,t[2]=v-d*u,t[6]=p+x*u,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,x=c*f,p=u*h,v=u*f;t[0]=d+v*l,t[4]=p*l-x,t[8]=a*u,t[1]=a*f,t[5]=a*h,t[9]=-l,t[2]=x*l-p,t[6]=v+d*l,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,x=c*f,p=u*h,v=u*f;t[0]=d-v*l,t[4]=-a*f,t[8]=p+x*l,t[1]=x+p*l,t[5]=a*h,t[9]=v-d*l,t[2]=-a*u,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,x=a*f,p=l*h,v=l*f;t[0]=c*h,t[4]=p*u-x,t[8]=d*u+v,t[1]=c*f,t[5]=v*u+d,t[9]=x*u-p,t[2]=-u,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,x=a*u,p=l*c,v=l*u;t[0]=c*h,t[4]=v-d*f,t[8]=p*f+x,t[1]=f,t[5]=a*h,t[9]=-l*h,t[2]=-u*h,t[6]=x*f+p,t[10]=d-v*f}else if(e.order==="XZY"){let d=a*c,x=a*u,p=l*c,v=l*u;t[0]=c*h,t[4]=-f,t[8]=u*h,t[1]=d*f+v,t[5]=a*h,t[9]=x*f-p,t[2]=p*f-x,t[6]=l*h,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zd,e,Jd)}lookAt(e,t,n){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ci.crossVectors(n,bn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ci.crossVectors(n,bn)),Ci.normalize(),Zr.crossVectors(bn,Ci),s[0]=Ci.x,s[4]=Zr.x,s[8]=bn.x,s[1]=Ci.y,s[5]=Zr.y,s[9]=bn.y,s[2]=Ci.z,s[6]=Zr.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],c=n[8],u=n[12],h=n[1],f=n[5],d=n[9],x=n[13],p=n[2],v=n[6],g=n[10],o=n[14],_=n[3],T=n[7],w=n[11],C=n[15],y=s[0],m=s[4],S=s[8],U=s[12],E=s[1],P=s[5],O=s[9],N=s[13],A=s[2],L=s[6],I=s[10],B=s[14],G=s[3],V=s[7],W=s[11],ne=s[15];return r[0]=a*y+l*E+c*A+u*G,r[4]=a*m+l*P+c*L+u*V,r[8]=a*S+l*O+c*I+u*W,r[12]=a*U+l*N+c*B+u*ne,r[1]=h*y+f*E+d*A+x*G,r[5]=h*m+f*P+d*L+x*V,r[9]=h*S+f*O+d*I+x*W,r[13]=h*U+f*N+d*B+x*ne,r[2]=p*y+v*E+g*A+o*G,r[6]=p*m+v*P+g*L+o*V,r[10]=p*S+v*O+g*I+o*W,r[14]=p*U+v*N+g*B+o*ne,r[3]=_*y+T*E+w*A+C*G,r[7]=_*m+T*P+w*L+C*V,r[11]=_*S+T*O+w*I+C*W,r[15]=_*U+T*N+w*B+C*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],u=e[13],h=e[2],f=e[6],d=e[10],x=e[14],p=e[3],v=e[7],g=e[11],o=e[15],_=c*x-u*d,T=l*x-u*f,w=l*d-c*f,C=a*x-u*h,y=a*d-c*h,m=a*f-l*h;return t*(v*_-g*T+o*w)-n*(p*_-g*C+o*y)+s*(p*T-v*C+o*m)-r*(p*w-v*y+g*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10];return t*(a*h-l*u)-n*(r*h-l*c)+s*(r*u-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],u=e[7],h=e[8],f=e[9],d=e[10],x=e[11],p=e[12],v=e[13],g=e[14],o=e[15],_=t*l-n*a,T=t*c-s*a,w=t*u-r*a,C=n*c-s*l,y=n*u-r*l,m=s*u-r*c,S=h*v-f*p,U=h*g-d*p,E=h*o-x*p,P=f*g-d*v,O=f*o-x*v,N=d*o-x*g,A=_*N-T*O+w*P+C*E-y*U+m*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/A;return e[0]=(l*N-c*O+u*P)*L,e[1]=(s*O-n*N-r*P)*L,e[2]=(v*m-g*y+o*C)*L,e[3]=(d*y-f*m-x*C)*L,e[4]=(c*E-a*N-u*U)*L,e[5]=(t*N-s*E+r*U)*L,e[6]=(g*w-p*m-o*T)*L,e[7]=(h*m-d*w+x*T)*L,e[8]=(a*O-l*E+u*S)*L,e[9]=(n*E-t*O-r*S)*L,e[10]=(p*y-v*w+o*_)*L,e[11]=(f*w-h*y-x*_)*L,e[12]=(l*U-a*P-c*S)*L,e[13]=(t*P-n*U+s*S)*L,e[14]=(v*T-p*C-g*_)*L,e[15]=(h*C-f*T+d*_)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,c=e.z,u=r*a,h=r*l;return this.set(u*a+n,u*l-s*c,u*c+s*l,0,u*l+s*c,h*l+n,h*c-s*a,0,u*c-s*l,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,u=r+r,h=a+a,f=l+l,d=r*u,x=r*h,p=r*f,v=a*h,g=a*f,o=l*f,_=c*u,T=c*h,w=c*f,C=n.x,y=n.y,m=n.z;return s[0]=(1-(v+o))*C,s[1]=(x+w)*C,s[2]=(p-T)*C,s[3]=0,s[4]=(x-w)*y,s[5]=(1-(d+o))*y,s[6]=(g+_)*y,s[7]=0,s[8]=(p+T)*m,s[9]=(g-_)*m,s[10]=(1-(d+v))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=_s.set(s[0],s[1],s[2]).length(),l=_s.set(s[4],s[5],s[6]).length(),c=_s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let u=1/a,h=1/l,f=1/c;return kn.elements[0]*=u,kn.elements[1]*=u,kn.elements[2]*=u,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=f,kn.elements[9]*=f,kn.elements[10]*=f,t.setFromRotationMatrix(kn),n.x=a,n.y=l,n.z=c,this}makePerspective(e,t,n,s,r,a,l=Dn,c=!1){let u=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),x=(n+s)/(n-s),p,v;if(c)p=r/(a-r),v=a*r/(a-r);else if(l===Dn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(l===cr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=f,u[9]=x,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=Dn,c=!1){let u=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),x=-(n+s)/(n-s),p,v;if(c)p=1/(a-r),v=a/(a-r);else if(l===Dn)p=-2/(a-r),v=-(a+r)/(a-r);else if(l===cr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=f,u[9]=0,u[13]=x,u[2]=0,u[6]=0,u[10]=p,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};to.prototype.isMatrix4=!0;var rt=to,_s=new X,kn=new rt,Zd=new X(0,0,0),Jd=new X(1,1,1),Ci=new X,Zr=new X,bn=new X,gu=new rt,xu=new Nn,ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],u=s[5],h=s[9],f=s[2],d=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,x),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,x),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xu.setFromEuler(this),this.setFromQuaternion(xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$d=0,_u=new X,vs=new Nn,fi=new rt,Jr=new X,nr=new X,Kd=new X,jd=new Nn,vu=new X(1,0,0),yu=new X(0,1,0),Mu=new X(0,0,1),Su={type:"added"},Qd={type:"removed"},ys={type:"childadded",child:null},xl={type:"childremoved",child:null},_l=!0,vl=!0,Xn=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new ri,n=new Nn,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new ze}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=_l,this.matrixWorldAutoUpdate=vl,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(vu,e)}rotateY(e){return this.rotateOnAxis(yu,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return _u.copy(e).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vu,e)}translateY(e){return this.translateOnAxis(yu,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jr.copy(e):Jr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(nr,Jr,this.up):fi.lookAt(Jr,nr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(fi),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Su),ys.child=e,this.dispatchEvent(ys),ys.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qd),xl.child=e,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Su),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,e,Kd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,h=c.length;u<h;u++){let f=c[u];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),u=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),x=a(e.animations),p=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),x.length>0&&(n.animations=x),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(l){let c=[];for(let u in l){let h=l[u];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_l}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_l=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vl=e}};Xn.DEFAULT_UP=new X(0,1,0);var Pt=class extends Xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ef={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),o=this._getHandJoint(u,v);g!==null&&(o.matrix.fromArray(g.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,o.jointRadius=g.radius),o.visible=g!==null}let h=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],d=h.position.distanceTo(f.position),x=.02,p=.005;u.inputState.pinching&&d>x+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=x-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ef)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function yl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=Vd(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=yl(a,r,e+1/3),this.g=yl(a,r,e),this.b=yl(a,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=Th[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return et.workingToColorSpace(nn.copy(this),e),Math.round(je(nn.r*255,0,255))*65536+Math.round(je(nn.g*255,0,255))*256+Math.round(je(nn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,u,h=(l+a)/2;if(l===a)c=0,u=0;else{let f=a-l;switch(u=h<=.5?f/(a+l):f/(2-a-l),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=u,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Zt){et.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Gn),this.setHSL(Gn.h+e,Gn.s+t,Gn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gn),e.getHSL(Qi),Gn.s===0&&(Gn.h=Qi.h),Qi.s===0&&(Qi.h=Gn.h);let n=dl(Gn.h,Qi.h,t),s=dl(Gn.s,Qi.s,t),r=dl(Gn.l,Qi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Ge;Ge.NAMES=Th;var Li=class extends Xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vn=new X,pi=new X,Ml=new X,mi=new X,Ms=new X,Ss=new X,bu=new X,Sl=new X,bl=new X,Tl=new X,wl=new St,Al=new St,El=new St,dr=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vn.subVectors(e,t),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vn.subVectors(s,t),pi.subVectors(n,t),Ml.subVectors(e,t);let a=Vn.dot(Vn),l=Vn.dot(pi),c=Vn.dot(Ml),u=pi.dot(pi),h=pi.dot(Ml),f=a*u-l*l;if(f===0)return r.set(0,0,0),null;let d=1/f,x=(u*c-l*h)*d,p=(a*h-l*c)*d;return r.set(1-x-p,p,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,s,r,a,l,c){return this.getBarycoord(e,t,n,s,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(a,mi.y),c.addScaledVector(l,mi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return wl.setScalar(0),Al.setScalar(0),El.setScalar(0),wl.fromBufferAttribute(e,t),Al.fromBufferAttribute(e,n),El.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(wl,r.x),a.addScaledVector(Al,r.y),a.addScaledVector(El,r.z),a}static isFrontFacing(e,t,n,s){return Vn.subVectors(n,t),pi.subVectors(e,t),Vn.cross(pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Vn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Ms.subVectors(s,n),Ss.subVectors(r,n),Sl.subVectors(e,n);let c=Ms.dot(Sl),u=Ss.dot(Sl);if(c<=0&&u<=0)return t.copy(n);bl.subVectors(e,s);let h=Ms.dot(bl),f=Ss.dot(bl);if(h>=0&&f<=h)return t.copy(s);let d=c*f-h*u;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Ms,a);Tl.subVectors(e,r);let x=Ms.dot(Tl),p=Ss.dot(Tl);if(p>=0&&x<=p)return t.copy(r);let v=x*u-c*p;if(v<=0&&u>=0&&p<=0)return l=u/(u-p),t.copy(n).addScaledVector(Ss,l);let g=h*p-x*f;if(g<=0&&f-h>=0&&x-p>=0)return bu.subVectors(r,s),l=(f-h)/(f-h+(x-p)),t.copy(s).addScaledVector(bu,l);let o=1/(g+v+d);return a=v*o,l=d*o,t.copy(n).addScaledVector(Ms,a).addScaledVector(Ss,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Di=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$r.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(e.matrixWorld),this.union($r)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ir),Kr.subVectors(this.max,ir),bs.subVectors(e.a,ir),Ts.subVectors(e.b,ir),ws.subVectors(e.c,ir),!Cl(tf,bs,Ts,ws,Kr)))return!1;Ri.subVectors(Ts,bs),Pi.subVectors(ws,Ts),es.subVectors(bs,ws);let t=[0,-Ri.z,Ri.y,0,-Pi.z,Pi.y,0,-es.z,es.y,Ri.z,0,-Ri.x,Pi.z,0,-Pi.x,es.z,0,-es.x,-Ri.y,Ri.x,0,-Pi.y,Pi.x,0,-es.y,es.x,0];return Cl(t,bs,Ts,ws,Kr)?(jr.crossVectors(Ri,Pi),t=[jr.x,jr.y,jr.z],Cl(t,bs,Ts,ws,Kr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gi=[new X,new X,new X,new X,new X,new X,new X,new X],Hn=new X,$r=new Di,bs=new X,Ts=new X,ws=new X,Ri=new X,Pi=new X,es=new X,ir=new X,Kr=new X,jr=new X,ts=new X,tf=[1,0,0,0,1,0,0,0,1];function Cl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let l=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),c=e.dot(ts),u=t.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(c,u,h),Math.min(c,u,h))>l)return!1}return!0}var Ft=new X,Qr=new We,nf=0,He=class extends si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vh,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=e!==void 0?pc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix3(e),this.setXY(t,Qr.x,Qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wd(e,this.array)}};var fr=class extends He{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pr=class extends He{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends He{constructor(e,t,n){super(new Float32Array(e),t,n)}},sf=new Di,sr=new X,Rl=new X,rs=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):sf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sr.subVectors(e,this.center);let t=sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sr.copy(e.center).add(Rl)),this.expandByPoint(sr.copy(e.center).sub(Rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rf=0,In=new rt,Pl=new Xn,As=new X,Tn=new Di,rr=new Di,ei=new X,ea=new X,ta=new X,Dt=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zd(e)?pr:fr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return Pl.lookAt(e),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(ea.addVectors(this.boundingBox.min,Tn.min),ta.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(ea),this.boundingBox.expandByPoint(ta)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];rr.setFromBufferAttribute(l),this.morphTargetsRelative?(ea.addVectors(Tn.min,rr.min),ta.addVectors(Tn.max,rr.max),Tn.expandByPoint(ea),Tn.expandByPoint(ta)):(Tn.expandByPoint(rr.min),Tn.expandByPoint(rr.max))}Tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ei.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ei));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],c=this.morphTargetsRelative;for(let u=0,h=l.count;u<h;u++)ei.fromBufferAttribute(l,u),c&&(As.fromBufferAttribute(e,u),ei.add(As)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],u=new Uint8Array(n.count);for(let U=0;U<n.count;U++)l[U]=new X,c[U]=new X;let h=new X,f=new X,d=new X,x=new We,p=new We,v=new We,g=new X,o=new X;function _(U,E,P){u[U]=u[E]=u[P]=1,h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,E),d.fromBufferAttribute(n,P),x.fromBufferAttribute(r,U),p.fromBufferAttribute(r,E),v.fromBufferAttribute(r,P),f.sub(h),d.sub(h),p.sub(x),v.sub(x);let O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(O),o.copy(d).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(O),l[U].add(g),l[E].add(g),l[P].add(g),c[U].add(o),c[E].add(o),c[P].add(o))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let U=0,E=T.length;U<E;++U){let P=T[U],O=P.start,N=P.count;for(let A=O,L=Math.min(e.count,O+N);A<L;A+=3)_(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let w=new X,C=new X,y=new X,m=new X;function S(U){y.fromBufferAttribute(s,U),m.copy(y);let E=l[U];w.copy(E),w.sub(y.multiplyScalar(y.dot(E))).normalize(),w.lengthSq()===0&&(Math.abs(m.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(m,w).normalize()),C.crossVectors(m,E);let O=C.dot(c[U])<0?-1:1;a.setXYZW(U,w.x,w.y,w.z,O)}for(let U=0,E=n.count;U<E;++U)u[U]&&S(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new He(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,x=n.count;d<x;d++)n.setXYZ(d,0,0,0);let s=new X,r=new X,a=new X,l=new X,c=new X,u=new X,h=new X,f=new X;if(e)for(let d=0,x=e.count;d<x;d+=3){let p=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,g),l.add(h),c.add(h),u.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let d=0,x=t.count;d<x;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ei.fromBufferAttribute(e,t),ei.normalize(),e.setXYZ(t,ei.x,ei.y,ei.z)}toNonIndexed(){function e(l,c){let u=l.array,h=l.itemSize,f=l.normalized,d=new u.constructor(c.length*h),x=0,p=0;for(let v=0,g=c.length;v<g;v++){l.isInterleavedBufferAttribute?x=c[v]*l.data.stride+l.offset:x=c[v]*h;for(let o=0;o<h;o++)d[p++]=u[x++]}return new He(d,h,f)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],u=e(c,n);t.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let c=[],u=r[l];for(let h=0,f=u.length;h<f;h++){let d=u[h],x=e(d,n);c.push(x)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let u=n[c];e.data.attributes[c]=u.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],h=[];for(let f=0,d=u.length;f<d;f++){let x=u[f];h.push(x.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],f=r[u];for(let d=0,x=f.length;d<x;d++)h.push(f[d].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let f=a[u];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Il=new X,af=new X,of=new ze,Wn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Il.subVectors(n,t).cross(af.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Il),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||of.getNormalMatrix(e),s=this.coplanarPoint(Il).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lf=0,Ni=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=Vi,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=Xl,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sa,this.stencilZFail=Sa,this.stencilZPass=Sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Wn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new We().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var xi=new X,Ll=new X,na=new X,ia=new X,mr=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ll.copy(e).add(t).multiplyScalar(.5),na.copy(t).sub(e).normalize(),ia.copy(this.origin).sub(Ll);let r=e.distanceTo(t)*.5,a=-this.direction.dot(na),l=ia.dot(this.direction),c=-ia.dot(na),u=ia.lengthSq(),h=Math.abs(1-a*a),f,d,x,p;if(h>0)if(f=a*c-l,d=a*l-c,p=r*h,f>=0)if(d>=-p)if(d<=p){let v=1/h;f*=v,d*=v,x=f*(f+a*d+2*l)+d*(a*f+d+2*c)+u}else d=r,f=Math.max(0,-(a*d+l)),x=-f*f+d*(d+2*c)+u;else d=-r,f=Math.max(0,-(a*d+l)),x=-f*f+d*(d+2*c)+u;else d<=-p?(f=Math.max(0,-(-a*r+l)),d=f>0?-r:Math.min(Math.max(-r,-c),r),x=-f*f+d*(d+2*c)+u):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),x=d*(d+2*c)+u):(f=Math.max(0,-(a*r+l)),d=f>0?r:Math.min(Math.max(-r,-c),r),x=-f*f+d*(d+2*c)+u);else d=a>0?-r:r,f=Math.max(0,-(a*d+l)),x=-f*f+d*(d+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ll).addScaledVector(na,d),x}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,c,u=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(l=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,c=l.x,u=l.y,h=l.z,f=e.x-a.x,d=e.y-a.y,x=e.z-a.z,p=t.x-a.x,v=t.y-a.y,g=t.z-a.z,o=n.x-a.x,_=n.y-a.y,T=n.z-a.z,w=Math.abs(c),C=Math.abs(u),y=Math.abs(h),m,S,U,E,P,O,N,A,L,I,B,G;if(w>=C&&w>=y?(U=c,O=f,L=p,G=o,c>=0?(m=u,S=h,E=d,P=x,N=v,A=g,I=_,B=T):(m=h,S=u,E=x,P=d,N=g,A=v,I=T,B=_)):C>=y?(U=u,O=d,L=v,G=_,u>=0?(m=h,S=c,E=x,P=f,N=g,A=p,I=T,B=o):(m=c,S=h,E=f,P=x,N=p,A=g,I=o,B=T)):(U=h,O=x,L=g,G=T,h>=0?(m=c,S=u,E=f,P=d,N=p,A=v,I=o,B=_):(m=u,S=c,E=d,P=f,N=v,A=p,I=_,B=o)),U===0)return null;let V=m/U,W=S/U,ne=1/U,te=E-V*O,_e=P-W*O,J=N-V*L,oe=A-W*L,le=I-V*G,be=B-W*G,ae=le*oe-be*J,Pe=te*be-_e*le,lt=J*_e-oe*te;if(s){if(ae<0||Pe<0||lt<0)return null}else if((ae<0||Pe<0||lt<0)&&(ae>0||Pe>0||lt>0))return null;let De=ae+Pe+lt;if(De===0)return null;let nt=ne*(ae*O+Pe*L+lt*G);return(De>0?nt<0:nt>0)?null:this.at(nt/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bs=class extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tu=new rt,ns=new mr,sa=new rs,wu=new X,ra=new X,aa=new X,oa=new X,Au=new X,Eu=new X,Cu=new X,la=new We,ca=new We,ua=new We,Dl=new St,ha=new St,Ru=new X,da=new X,Ve=class extends Xn{constructor(e=new Dt,t=new Bs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){ha.setScalar(0);for(let u=0,h=a.length;u<h;u++){let f=c[u];f!==0&&(Dl.fromBufferAttribute(a[u],t),l?ha.addScaledVector(Dl,f):ha.addScaledVector(Dl.sub(n),f))}n.add(ha)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(sa.containsPoint(ns.origin)===!1&&(ns.intersectSphere(sa,wu)===null||ns.origin.distanceToSquared(wu)>(e.far-e.near)**2))&&(Tu.copy(r).invert(),ns.copy(e.ray).applyMatrix4(Tu),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,x=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],o=a[g.materialIndex],_=Math.max(g.start,x.start),T=Math.min(l.count,Math.min(g.start+g.count,x.start+x.count));for(let w=_,C=T;w<C;w+=3){let y=l.getX(w),m=l.getX(w+1),S=l.getX(w+2);s=fa(this,o,e,n,u,h,f,y,m,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,x.start),v=Math.min(l.count,x.start+x.count);for(let g=p,o=v;g<o;g+=3){let _=l.getX(g),T=l.getX(g+1),w=l.getX(g+2);s=fa(this,a,e,n,u,h,f,_,T,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],o=a[g.materialIndex],_=Math.max(g.start,x.start),T=Math.min(c.count,Math.min(g.start+g.count,x.start+x.count));for(let w=_,C=T;w<C;w+=3){let y=w,m=w+1,S=w+2;s=fa(this,o,e,n,u,h,f,y,m,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,x.start),v=Math.min(c.count,x.start+x.count);for(let g=p,o=v;g<o;g+=3){let _=g,T=g+1,w=g+2;s=fa(this,a,e,n,u,h,f,_,T,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function cf(i,e,t,n,s,r,a,l){let c;if(e.side===Jt?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,e.side===Yn,l),c===null)return null;da.copy(l),da.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(da);return u<t.near||u>t.far?null:{distance:u,point:da.clone(),object:i}}function fa(i,e,t,n,s,r,a,l,c,u){i.getVertexAttribute("position",l,ra),i.getVertexAttribute("position",c,aa),i.getVertexAttribute("position",u,oa);let h=cf(i,e,t,n,ra,aa,oa,Ru);if(h){let f=new X;dr.getBarycoord(Ru,ra,aa,oa,f),s&&(i.getVertexAttribute("uv",l,la),i.getVertexAttribute("uv",c,ca),i.getVertexAttribute("uv",u,ua),h.uv=new We().addScaledVector(la,f.x).addScaledVector(ca,f.y).addScaledVector(ua,f.z)),r&&(i.getVertexAttribute("uv1",l,la),i.getVertexAttribute("uv1",c,ca),i.getVertexAttribute("uv1",u,ua),h.uv1=new We().addScaledVector(la,f.x).addScaledVector(ca,f.y).addScaledVector(ua,f.z)),a&&(i.getVertexAttribute("normal",l,Au),i.getVertexAttribute("normal",c,Eu),i.getVertexAttribute("normal",u,Cu),h.normal=new X().addScaledVector(Au,f.x).addScaledVector(Eu,f.y).addScaledVector(Cu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:c,c:u,normal:new X,materialIndex:0};dr.getNormal(ra,aa,oa,d.normal),h.face=d,h.barycoord=f}return h}var Ui=class extends rn{constructor(e=null,t=1,n=1,s,r,a,l,c,u=Et,h=Et,f,d){super(null,a,l,c,u,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nt=class extends He{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var is=new rs,uf=new We(.5,.5),pa=new X,as=class{constructor(e=new Wn,t=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],u=r[3],h=r[4],f=r[5],d=r[6],x=r[7],p=r[8],v=r[9],g=r[10],o=r[11],_=r[12],T=r[13],w=r[14],C=r[15];if(s[0].setComponents(u-a,x-h,o-p,C-_).normalize(),s[1].setComponents(u+a,x+h,o+p,C+_).normalize(),s[2].setComponents(u+l,x+f,o+v,C+T).normalize(),s[3].setComponents(u-l,x-f,o-v,C-T).normalize(),n)s[4].setComponents(c,d,g,w).normalize(),s[5].setComponents(u-c,x-d,o-g,C-w).normalize();else if(s[4].setComponents(u-c,x-d,o-g,C-w).normalize(),t===Dn)s[5].setComponents(u+c,x+d,o+g,C+w).normalize();else if(t===cr)s[5].setComponents(c,d,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);let t=uf.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(pa.x=s.normal.x>0?e.max.x:e.min.x,pa.y=s.normal.y>0?e.max.y:e.min.y,pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new rt,Oa=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new as),n[s].setFromProjectionMatrix(Pu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new as),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var zs=class extends Ni{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ba=new X,za=new X,Iu=new rt,ar=new mr,ma=new rs,Nl=new X,Lu=new X,ka=class extends Xn{constructor(e=new Dt,t=new zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ba.fromBufferAttribute(t,s-1),za.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ba.distanceTo(za);e.setAttribute("lineDistance",new gt(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,e.ray.intersectsSphere(ma)===!1)return;Iu.copy(s).invert(),ar.copy(e.ray).applyMatrix4(Iu);let l=r/s.getMaxScaleOnAxis(),c=l*l,u=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let x=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=x,g=p-1;v<g;v+=u){let o=h.getX(v),_=h.getX(v+1),T=ga(this,e,ar,c,o,_,v);T&&t.push(T)}if(this.isLineLoop){let v=h.getX(p-1),g=h.getX(x),o=ga(this,e,ar,c,v,g,p-1);o&&t.push(o)}}else{let x=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=x,g=p-1;v<g;v+=u){let o=ga(this,e,ar,c,v,v+1,v);o&&t.push(o)}if(this.isLineLoop){let v=ga(this,e,ar,c,p-1,x,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function ga(i,e,t,n,s,r,a){let l=i.geometry.attributes.position;if(Ba.fromBufferAttribute(l,s),za.fromBufferAttribute(l,r),t.distanceSqToSegment(Ba,za,Nl,Lu)>n)return;Nl.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(Nl);if(!(u<e.near||u>e.far))return{distance:u,point:Lu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Du=new X,Nu=new X,gr=class extends ka{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Du.fromBufferAttribute(t,s),Nu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Du.distanceTo(Nu);e.setAttribute("lineDistance",new gt(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xr=class extends rn{constructor(e=[],t=Mi,n,s,r,a,l,c,u,h){super(e,t,n,s,r,a,l,c,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_r=class extends rn{constructor(e,t,n,s,r,a,l,c,u){super(e,t,n,s,r,a,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends rn{constructor(e,t,n=Jn,s,r,a,l=Et,c=Et,u,h=ii,f=1){if(h!==ii&&h!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,l,c,h,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vr=class extends yi{constructor(e,t=Jn,n=Mi,s,r,a=Et,l=Et,c,u=ii){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,l,c,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yr=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qn=class i extends Dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],u=[],h=[],f=[],d=0,x=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(f,2));function p(v,g,o,_,T,w,C,y,m,S,U){let E=w/m,P=C/S,O=w/2,N=C/2,A=y/2,L=m+1,I=S+1,B=0,G=0,V=new X;for(let W=0;W<I;W++){let ne=W*P-N;for(let te=0;te<L;te++){let _e=te*E-O;V[v]=_e*_,V[g]=ne*T,V[o]=A,u.push(V.x,V.y,V.z),V[v]=0,V[g]=0,V[o]=y>0?1:-1,h.push(V.x,V.y,V.z),f.push(te/m),f.push(1-W/S),B+=1}}for(let W=0;W<S;W++)for(let ne=0;ne<m;ne++){let te=d+ne+L*W,_e=d+ne+L*(W+1),J=d+(ne+1)+L*(W+1),oe=d+(ne+1)+L*W;c.push(te,_e,oe),c.push(_e,J,oe),G+=6}l.addGroup(x,G,U),x+=G,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Mr=class i extends Dt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],c=[],u=[],h=t/2,f=Math.PI/2*e,d=t,x=2*f+d,p=n*2+r,v=s+1,g=new X,o=new X;for(let _=0;_<=p;_++){let T=0,w=0,C=0,y=0;if(_<=n){let U=_/n,E=U*Math.PI/2;w=-h-e*Math.cos(E),C=e*Math.sin(E),y=-e*Math.cos(E),T=U*f}else if(_<=n+r){let U=(_-n)/r;w=-h+U*t,C=e,y=0,T=f+U*d}else{let U=(_-n-r)/n,E=U*Math.PI/2;w=h+e*Math.sin(E),C=e*Math.cos(E),y=e*Math.sin(E),T=f+d+U*f}let m=Math.max(0,Math.min(1,T/x)),S=0;_===0?S=-.5/s:_===p&&(S=.5/s);for(let U=0;U<=s;U++){let E=U/s,P=E*Math.PI*2,O=Math.sin(P),N=Math.cos(P);o.x=-C*N,o.y=w,o.z=C*O,l.push(o.x,o.y,o.z),g.set(-C*N,y,C*O),g.normalize(),c.push(g.x,g.y,g.z),u.push(E+S,m)}if(_>0){let U=(_-1)*v;for(let E=0;E<s;E++){let P=U+E,O=U+E+1,N=_*v+E,A=_*v+E+1;a.push(P,O,N),a.push(O,A,N)}}}this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Sr=class i extends Dt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],c=[],u=new X,h=new We;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let x=n+f/t*s;u.x=e*Math.cos(x),u.y=e*Math.sin(x),a.push(u.x,u.y,u.z),l.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},wn=class i extends Dt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],x=[],p=0,v=[],g=n/2,o=0;_(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(x,2));function _(){let w=new X,C=new X,y=0,m=(t-e)/n;for(let S=0;S<=r;S++){let U=[],E=S/r,P=E*(t-e)+e;for(let O=0;O<=s;O++){let N=O/s,A=N*c+l,L=Math.sin(A),I=Math.cos(A);C.x=P*L,C.y=-E*n+g,C.z=P*I,f.push(C.x,C.y,C.z),w.set(L,m,I).normalize(),d.push(w.x,w.y,w.z),x.push(N,1-E),U.push(p++)}v.push(U)}for(let S=0;S<s;S++)for(let U=0;U<r;U++){let E=v[U][S],P=v[U+1][S],O=v[U+1][S+1],N=v[U][S+1];(e>0||U!==0)&&(h.push(E,P,N),y+=3),(t>0||U!==r-1)&&(h.push(P,O,N),y+=3)}u.addGroup(o,y,0),o+=y}function T(w){let C=p,y=new We,m=new X,S=0,U=w===!0?e:t,E=w===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,g*E,0),d.push(0,E,0),x.push(.5,.5),p++;let P=p;for(let O=0;O<=s;O++){let A=O/s*c+l,L=Math.cos(A),I=Math.sin(A);m.x=U*I,m.y=g*E,m.z=U*L,f.push(m.x,m.y,m.z),d.push(0,E,0),y.x=L*.5+.5,y.y=I*.5*E+.5,x.push(y.x,y.y),p++}for(let O=0;O<s;O++){let N=C+O,A=P+O;w===!0?h.push(A,A+1,N):h.push(A+1,A,N),S+=3}u.addGroup(o,S,w===!0?1:2),o+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var an=class i extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),c=Math.floor(s),u=l+1,h=c+1,f=e/l,d=t/c,x=[],p=[],v=[],g=[];for(let o=0;o<h;o++){let _=o*d-a;for(let T=0;T<u;T++){let w=T*f-r;p.push(w,-_,0),v.push(0,0,1),g.push(T/l),g.push(1-o/c)}}for(let o=0;o<c;o++)for(let _=0;_<l;_++){let T=_+u*o,w=_+u*(o+1),C=_+1+u*(o+1),y=_+1+u*o;x.push(T,w,y),x.push(w,C,y)}this.setIndex(x),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Fi=class i extends Dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),u=0,h=[],f=new X,d=new X,x=[],p=[],v=[],g=[];for(let o=0;o<=n;o++){let _=[],T=o/n,w=a+T*l,C=e*Math.cos(w),y=Math.sqrt(e*e-C*C),m=0;o===0&&a===0?m=.5/t:o===n&&c===Math.PI&&(m=-.5/t);for(let S=0;S<=t;S++){let U=S/t,E=s+U*r;f.x=-y*Math.cos(E),f.y=C,f.z=y*Math.sin(E),p.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),g.push(U+m,1-T),_.push(u++)}h.push(_)}for(let o=0;o<n;o++)for(let _=0;_<t;_++){let T=h[o][_+1],w=h[o][_],C=h[o+1][_],y=h[o+1][_+1];(o!==0||a>0)&&x.push(T,w,y),(o!==n-1||c<Math.PI)&&x.push(w,C,y)}this.setIndex(x),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Uu(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Uu(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=hs(i[t]);for(let s in n)e[s]=n[s]}return e}function Uu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var wh={clone:hs,merge:on},df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,st=class extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=df,this.fragmentShader=ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=hf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new We().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ga=class extends st{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Va=class extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ha=class extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Es(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wa=class extends Oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fl,endingEnd:Fl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Ol:r=e,l=2*t-n;break;case Bl:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ol:a=e,c=2*n-t;break;case Bl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-l),this._weightNext=u/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,u=c-l,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,x=this._weightNext,p=(n-t)/(s-t),v=p*p,g=v*p,o=-d*g+2*d*v-d*p,_=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,T=(-1-x)*g+(1.5+x)*v+.5*p,w=x*g-x*v;for(let C=0;C!==l;++C)r[C]=o*a[h+C]+_*a[u+C]+T*a[c+C]+w*a[f+C];return r}},Xa=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,u=c-l,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==l;++d)r[d]=a[u+d]*f+a[c+d]*h;return r}},qa=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ya=class extends Oi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,u=c-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(s-t),v=1-p;for(let g=0;g!==l;++g)r[g]=a[u+g]*v+a[c+g]*p;return r}let d=l*2,x=e-1;for(let p=0;p!==l;++p){let v=a[u+p],g=a[c+p],o=x*d+p*2,_=f[o],T=f[o+1],w=e*d+p*2,C=h[w],y=h[w+1],m=mf(n,t,_,C,s);r[p]=Ah(m,v,T,y,g)}return r}};function Ah(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function pf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function mf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=Ah(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let c=pf(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var An=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Es(t,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Es(e.times,Array),values:Es(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),xa(e.settings)&&(n.settings={inTangents:Es(e.settings.inTangents,Array),outTangents:Es(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ya(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case La:t=this.InterpolantFactoryMethodLinear;break;case Ma:t=this.InterpolantFactoryMethodSmooth;break;case Ul:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Ma;case this.InterpolantFactoryMethodBezier:return Ul}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;xa(this.settings)&&(Fu(this.settings.inTangents,e),Fu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;xa(this.settings)&&(Ou(this.settings.inTangents,e),Ou(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){Oe("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){Oe("KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(s!==void 0&&Gd(s))for(let l=0,c=s.length;l!==c;++l){let u=s[l];if(isNaN(u)){Oe("KeyframeTrack: Value is not a valid number.",this,l,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=e.length-1,a=1;for(let l=1;l<r;++l){let c=!1,u=e[l],h=e[l+1];if(u!==h&&(l!==1||u!==e[0]))if(s)c=!0;else{let f=l*n,d=f-n,x=f+n;for(let p=0;p!==n;++p){let v=t[f+p];if(v!==t[d+p]||v!==t[x+p]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let f=l*n,d=a*n;for(let x=0;x!==n;++x)t[d+x]=t[f+x]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,c=a*n,u=0;u!==n;++u)t[c+u]=t[l+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ou(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=La;var Bi=class extends An{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=or;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Za.prototype.ValueTypeName="color";var Ja=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Ja.prototype.ValueTypeName="number";var $a=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(s-t),u=e*l;for(let h=u+l;u!==h;u+=4)Nn.slerpFlat(r,0,a,u-l,a,u,c);return r}},br=class extends An{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}};br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends An{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=or;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="vector";var ba={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Bu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Bu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Bu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ja=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,c,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return u.push(h,f),this},this.removeHandler=function(h){let f=u.indexOf(h);return f!==-1&&u.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=u.length;f<d;f+=2){let x=u[f],p=u[f+1];if(x.global&&(x.lastIndex=0),x.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Eh=new ja,ks=class{constructor(e){this.manager=e!==void 0?e:Eh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ks.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cs=new WeakMap,Qa=class extends ks{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ba.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Cs.get(a);f===void 0&&(f=[],Cs.set(a,f)),f.push({onLoad:t,onError:s})}return a}let l=Ns("img");function c(){h(),t&&t(this);let f=Cs.get(this)||[];for(let d=0;d<f.length;d++){let x=f[d];x.onLoad&&x.onLoad(this)}Cs.delete(this),r.manager.itemEnd(e)}function u(f){h(),s&&s(f),ba.remove(`image:${e}`);let d=Cs.get(this)||[];for(let x=0;x<d.length;x++){let p=d[x];p.onError&&p.onError(f)}Cs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){l.removeEventListener("load",c,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),ba.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Tr=class extends ks{constructor(e){super(e)}load(e,t,n,s){let r=new rn,a=new Qa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var _a=new X,va=new Nn,ti=new X,wr=class extends Xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_a,va,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,va,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(_a,va,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,va,ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ii=new X,zu=new We,ku=new We,sn=class extends wr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,zu,ku),t.subVectors(ku,zu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/u,s*=a.width/c,n*=a.height/u}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ki=class extends wr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var dn=class extends Dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Rs=-90,Ps=1,Gi=class extends Xn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Rs,Ps,e,t);s.layers=this.layers,this.add(s);let r=new sn(Rs,Ps,e,t);r.layers=this.layers,this.add(r);let a=new sn(Rs,Ps,e,t);a.layers=this.layers,this.add(a);let l=new sn(Rs,Ps,e,t);l.layers=this.layers,this.add(l);let c=new sn(Rs,Ps,e,t);c.layers=this.layers,this.add(c);let u=new sn(Rs,Ps,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,c]=t;for(let u of t)this.remove(u);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,u,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,x),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},eo=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var gc="\\[\\]\\.:\\/",gf=new RegExp("["+gc+"]","g"),xc="[^"+gc+"]",xf="[^"+gc.replace("\\.","")+"]",_f=/((?:WC+[\/:])*)/.source.replace("WC",xc),vf=/(WCOD+)?/.source.replace("WCOD",xf),yf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xc),Mf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xc),Sf=new RegExp("^"+_f+vf+yf+Mf+"$"),bf=["material","materials","bones","map"],ya=["__proto__","constructor","prototype"],zl=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gf,"")}static parseTrackName(e){let t=Sf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(ya.includes(n)||ya.includes(t.objectIndex)||ya.includes(s)||ya.includes(r)){Oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=zl;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zx=new Float32Array(1);var bc=class bc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};bc.prototype.isMatrix2=!0;var kl=bc;var _i=Tf();function Tf(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let u=c-127;u<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):u<-14?(n[c]=1024>>-u-14,n[c|256]=1024>>-u-14|32768,s[c]=-u-1,s[c|256]=-u-1):u<=15?(n[c]=u+15<<10,n[c|256]=u+15<<10|32768,s[c]=13,s[c|256]=13):u<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let c=1;c<1024;++c){let u=c<<13,h=0;for(;(u&8388608)===0;)u<<=1,h-=8388608;u&=-8388609,h+=947912704,r[c]=u|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(l[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function wf(i){Math.abs(i)>65504&&Ne("DataUtils.toHalfFloat(): Value out of range."),i=je(i,-65504,65504),_i.floatView[0]=i;let e=_i.uint32View[0],t=e>>23&511;return _i.baseTable[t]+((e&8388607)>>_i.shiftTable[t])}function Af(i){let e=i>>10;return _i.uint32View[0]=_i.mantissaTable[_i.offsetTable[e]+(i&1023)]+_i.exponentTable[e],_i.floatView[0]}var Ar=class{static toHalfFloat(e){return wf(e)}static fromHalfFloat(e){return Af(e)}};function _c(i,e,t,n){let s=Ef(n);switch(t){case ac:return i*e;case lc:return i*e/s.components*s.byteLength;case ao:return i*e/s.components*s.byteLength;case Wi:return i*e*2/s.components*s.byteLength;case oo:return i*e*2/s.components*s.byteLength;case oc:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case lo:return i*e*4/s.components*s.byteLength;case Pr:case Ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uo:case fo:return Math.max(i,16)*Math.max(e,8)/4;case co:case ho:return Math.max(i,8)*Math.max(e,8)/2;case po:case mo:case xo:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case go:case Nr:case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case So:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Do:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case No:case Uo:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Oo:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ur:case zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ef(i){switch(i){case En:case nc:return{byteLength:1,components:1};case Vs:case ic:case $t:return{byteLength:2,components:1};case so:case ro:return{byteLength:2,components:4};case Jn:case io:case _n:return{byteLength:4,components:1};case sc:case rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rf(i){let e=new WeakMap;function t(c,u){let h=c.array,f=c.usage,d=h.byteLength,x=i.createBuffer();i.bindBuffer(u,x),i.bufferData(u,h,f),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,u,h){let f=u.array,d=u.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let x=0;for(let p=1;p<d.length;p++){let v=d[x],g=d[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++x,d[x]=g)}d.length=x+1;for(let p=0,v=d.length;p<v;p++){let g=d[p];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(c,u){return c.start-u.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=e.get(c);u&&(i.deleteBuffer(u.buffer),e.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,u),h.version=c.version}}return{get:r,remove:a,update:l}}var Pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,If=`#ifdef USE_ALPHAHASH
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
#endif`,Lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ff=`#ifdef USE_AOMAP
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
#endif`,Of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bf=`#ifdef USE_BATCHING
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
#endif`,zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hf=`#ifdef USE_IRIDESCENCE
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
#endif`,Wf=`#ifdef USE_BUMPMAP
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qf=`#define PI 3.141592653589793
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
} // validated`,ep=`vec3 transformedNormal = objectNormal;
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
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,op=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gp=`#ifdef USE_GRADIENTMAP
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
}`,xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mp=`#ifdef USE_ANISOTROPY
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
#endif`,Sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ap=`PhysicalMaterial material;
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
#endif`,Ep=`uniform sampler2D dfgLUT;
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
}`,Cp=`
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
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`#if defined( USE_POINTS_UV )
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
#endif`,kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`#ifdef USE_MORPHTARGETS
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
#endif`,qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jp=`#ifdef USE_NORMALMAP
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
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pm=`float getShadowMask() {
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
}`,mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pm=`uniform sampler2D t2D;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`uniform float backgroundBlurriness;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`#include <common>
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
}`,Fm=`#if DEPTH_PACKING == 3200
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
}`,Om=`#define DISTANCE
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
}`,Bm=`#define DISTANCE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`uniform float scale;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#define LAMBERT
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
}`,qm=`#define LAMBERT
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
}`,Ym=`#define MATCAP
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
}`,Zm=`#define MATCAP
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
}`,Jm=`#define NORMAL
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
}`,$m=`#define NORMAL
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
}`,Km=`#define PHONG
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
}`,jm=`#define PHONG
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
}`,Qm=`#define STANDARD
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
}`,e0=`#define STANDARD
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
}`,t0=`#define TOON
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
}`,n0=`#define TOON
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
}`,i0=`uniform float size;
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#include <common>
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
}`,a0=`uniform vec3 color;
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
}`,o0=`uniform float rotation;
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
}`,l0=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Pf,alphahash_pars_fragment:If,alphamap_fragment:Lf,alphamap_pars_fragment:Df,alphatest_fragment:Nf,alphatest_pars_fragment:Uf,aomap_fragment:Ff,aomap_pars_fragment:Of,batching_pars_vertex:Bf,batching_vertex:zf,begin_vertex:kf,beginnormal_vertex:Gf,bsdfs:Vf,iridescence_fragment:Hf,bumpmap_pars_fragment:Wf,clipping_planes_fragment:Xf,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:Yf,clipping_planes_vertex:Zf,color_fragment:Jf,color_pars_fragment:$f,color_pars_vertex:Kf,color_vertex:jf,common:Qf,defaultnormal_vertex:ep,displacementmap_pars_vertex:tp,displacementmap_vertex:np,emissivemap_fragment:ip,emissivemap_pars_fragment:sp,colorspace_fragment:rp,colorspace_pars_fragment:ap,envmap_fragment:op,envmap_common_pars_fragment:lp,envmap_pars_fragment:cp,envmap_pars_vertex:up,envmap_physical_pars_fragment:Mp,envmap_vertex:hp,fog_vertex:dp,fog_pars_vertex:fp,fog_fragment:pp,fog_pars_fragment:mp,gradientmap_pars_fragment:gp,lightmap_pars_fragment:xp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:vp,lights_pars_begin:yp,lights_toon_fragment:Sp,lights_toon_pars_fragment:bp,lights_phong_fragment:Tp,lights_phong_pars_fragment:wp,lights_physical_fragment:Ap,lights_physical_pars_fragment:Ep,lights_fragment_begin:Cp,lights_fragment_maps:Rp,lights_fragment_end:Pp,lightprobes_pars_fragment:Ip,logdepthbuf_fragment:Lp,logdepthbuf_pars_fragment:Dp,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Up,map_fragment:Fp,map_pars_fragment:Op,map_particle_fragment:Bp,map_particle_pars_fragment:zp,metalnessmap_fragment:kp,metalnessmap_pars_fragment:Gp,morphinstance_vertex:Vp,morphcolor_vertex:Hp,morphnormal_vertex:Wp,morphtarget_pars_vertex:Xp,morphtarget_vertex:qp,normal_fragment_begin:Yp,normal_fragment_maps:Zp,normal_pars_fragment:Jp,normal_pars_vertex:$p,normal_vertex:Kp,normalmap_pars_fragment:jp,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:tm,iridescence_pars_fragment:nm,opaque_fragment:im,packing:sm,premultiplied_alpha_fragment:rm,project_vertex:am,dithering_fragment:om,dithering_pars_fragment:lm,roughnessmap_fragment:cm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:hm,shadowmap_pars_vertex:dm,shadowmap_vertex:fm,shadowmask_pars_fragment:pm,skinbase_vertex:mm,skinning_pars_vertex:gm,skinning_vertex:xm,skinnormal_vertex:_m,specularmap_fragment:vm,specularmap_pars_fragment:ym,tonemapping_fragment:Mm,tonemapping_pars_fragment:Sm,transmission_fragment:bm,transmission_pars_fragment:Tm,uv_pars_fragment:wm,uv_pars_vertex:Am,uv_vertex:Em,worldpos_vertex:Cm,background_vert:Rm,background_frag:Pm,backgroundCube_vert:Im,backgroundCube_frag:Lm,cube_vert:Dm,cube_frag:Nm,depth_vert:Um,depth_frag:Fm,distance_vert:Om,distance_frag:Bm,equirect_vert:zm,equirect_frag:km,linedashed_vert:Gm,linedashed_frag:Vm,meshbasic_vert:Hm,meshbasic_frag:Wm,meshlambert_vert:Xm,meshlambert_frag:qm,meshmatcap_vert:Ym,meshmatcap_frag:Zm,meshnormal_vert:Jm,meshnormal_frag:$m,meshphong_vert:Km,meshphong_frag:jm,meshphysical_vert:Qm,meshphysical_frag:e0,meshtoon_vert:t0,meshtoon_frag:n0,points_vert:i0,points_frag:s0,shadow_vert:r0,shadow_frag:a0,sprite_vert:o0,sprite_frag:l0},ds=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new st({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:os});r.uniforms.tEquirect.value=t;let a=new Ve(s,r),l=t.minFilter;return t.minFilter===Zn&&(t.minFilter=Ct),new Gi(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ho=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Gi(1,10,null),this._boxMesh=new Ve(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Mi||e.mapping===Hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ch(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ch(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wo(i,e,t){return new ds(i,{minFilter:Zn,generateMipmaps:e,type:$t,colorSpace:ss,depthBuffer:t})}function Ws(i,e,t){return new st({name:i,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:Jt,blending:os,depthTest:!1,depthWrite:!1})}function Ch(i){return Ws(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rh(i){return Ws(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var c0=256,Ph=256,u0=512,Ac=class{constructor(e){this._cubeMapGenerator=new Ho(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ko(6/r),16),c0),l=Math.min(2*a,Ph),c=2/l,u=2/a,h=Math.max(Math.sqrt(Math.max(r*r-u*u/3-c*c/6,0)),.25*u);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Wo(a,!1,!1),n.texture.minFilter=Ct);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=h0());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Mi||e.mapping===Hi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ko(s),Ph),u0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function h0(){return Ws("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},li={basic:{uniforms:on([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:on([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:on([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:on([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:on([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:on([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:on([Me.points,Me.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:on([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:on([Me.common,Me.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:on([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:on([Me.sprite,Me.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:on([Me.common,Me.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:on([Me.lights,Me.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};li.physical={uniforms:on([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Go={r:0,b:0,g:0},d0=new rt,$h=new ze;$h.set(-1,0,0,0,1,0,0,0,1);function f0(i,e,t,n,s,r){let a=new Ge(0),l=s===!0?0:1,c,u,h=null,f=0,d=null,x=new WeakMap,p=null;function v(C){let y=C.isScene===!0?C.background:null;if(y&&y.isTexture){let m=y.mapping;(m===Mi||m===Hi||m===Cr||m===Rr)&&C.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(C):y=e.get(y)}return y}function g(C){let y=C.background,m=x.get(C);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},x.set(C,m));let S=C.backgroundBlurriness;if(m.texture!==y||m.version!==y.pmremVersion||m.blurriness!==S){let U=y.image;if(!(U&&(y.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;p===null&&(p=new Ac(i)),m.renderTarget=p.fromTexture(y,S,m.renderTarget),m.texture!==y&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),y.addEventListener("dispose",m.onTextureDispose),m.texture=y),m.version=y.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function o(C){let y=!1,m=v(C);m===null?T(a,l):m&&m.isColor&&(T(m,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(C,y){let m=v(y);m&&m.isCubeTexture?(u===void 0&&(u=new Ve(new qn(1,1,1),new st({name:"BackgroundCubeMaterial",uniforms:hs(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,U,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=m,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(d0.makeRotationFromEuler(y.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply($h),u.material.toneMapped=et.getTransfer(m.colorSpace)!==ot,(h!==m||f!==m.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=m,f=m.version,d=i.toneMapping),u.layers.enableAll(),C.unshift(u,u.geometry,u.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new Ve(new an(2,2),new st({name:"BackgroundMaterial",uniforms:hs(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=et.getTransfer(m.colorSpace)!==ot,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||f!==m.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,f=m.version,d=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function T(C,y){C.getRGB(Go,mc(i)),t.buffers.color.setClear(Go.r,Go.g,Go.b,y,r)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),x=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(C,y=1){a.set(C),l=y,T(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,T(a,l)},render:o,addToRenderList:_,dispose:w}}function p0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function l(P,O,N,A,L){let I=!1,B=f(P,A,N,O);r!==B&&(r=B,u(r.object)),I=x(P,A,N,L),I&&p(P,A,N,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,w(P,O,N,A),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function u(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function f(P,O,N,A){let L=A.wireframe===!0,I=n[O.id];I===void 0&&(I={},n[O.id]=I);let B=P.isInstancedMesh===!0?P.id:0,G=I[B];G===void 0&&(G={},I[B]=G);let V=G[N.id];V===void 0&&(V={},G[N.id]=V);let W=V[L];return W===void 0&&(W=d(c()),V[L]=W),W}function d(P){let O=[],N=[],A=[];for(let L=0;L<t;L++)O[L]=0,N[L]=0,A[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:A,object:P,attributes:{},index:null}}function x(P,O,N,A){let L=r.attributes,I=O.attributes,B=0,G=N.getAttributes();for(let V in G)if(G[V].location>=0){let ne=L[V],te=I[V];if(te===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(te=P.instanceColor)),ne===void 0||ne.attribute!==te||te&&ne.data!==te.data)return!0;B++}return r.attributesNum!==B||r.index!==A}function p(P,O,N,A){let L={},I=O.attributes,B=0,G=N.getAttributes();for(let V in G)if(G[V].location>=0){let ne=I[V];ne===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor));let te={};te.attribute=ne,ne&&ne.data&&(te.data=ne.data),L[V]=te,B++}r.attributes=L,r.attributesNum=B,r.index=A}function v(){let P=r.newAttributes;for(let O=0,N=P.length;O<N;O++)P[O]=0}function g(P){o(P,0)}function o(P,O){let N=r.newAttributes,A=r.enabledAttributes,L=r.attributeDivisors;N[P]=1,A[P]===0&&(i.enableVertexAttribArray(P),A[P]=1),L[P]!==O&&(i.vertexAttribDivisor(P,O),L[P]=O)}function _(){let P=r.newAttributes,O=r.enabledAttributes;for(let N=0,A=O.length;N<A;N++)O[N]!==P[N]&&(i.disableVertexAttribArray(N),O[N]=0)}function T(P,O,N,A,L,I,B){B===!0?i.vertexAttribIPointer(P,O,N,L,I):i.vertexAttribPointer(P,O,N,A,L,I)}function w(P,O,N,A){v();let L=A.attributes,I=N.getAttributes(),B=O.defaultAttributeValues;for(let G in I){let V=I[G];if(V.location>=0){let W=L[G];if(W===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(W=P.instanceColor)),W!==void 0){let ne=W.normalized,te=W.itemSize,_e=e.get(W);if(_e===void 0)continue;let J=_e.buffer,oe=_e.type,le=_e.bytesPerElement,be=oe===i.INT||oe===i.UNSIGNED_INT||W.gpuType===io;if(W.isInterleavedBufferAttribute){let ae=W.data,Pe=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,lt=W.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let De=0;De<V.locationSize;De++)o(V.location+De,ae.meshPerAttribute);P.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let De=0;De<V.locationSize;De++)g(V.location+De);i.bindBuffer(i.ARRAY_BUFFER,J);for(let De=0;De<V.locationSize;De++)T(V.location+De,te/V.locationSize,oe,ne,Pe*le,(lt+te/V.locationSize*De)*le,be)}else{if(W.isInstancedBufferAttribute){for(let ae=0;ae<V.locationSize;ae++)o(V.location+ae,W.meshPerAttribute);P.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ae=0;ae<V.locationSize;ae++)g(V.location+ae);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ae=0;ae<V.locationSize;ae++)T(V.location+ae,te/V.locationSize,oe,ne,te*le,te/V.locationSize*ae*le,be)}}else if(B!==void 0){let ne=B[G];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(V.location,ne);break;case 3:i.vertexAttrib3fv(V.location,ne);break;case 4:i.vertexAttrib4fv(V.location,ne);break;default:i.vertexAttrib1fv(V.location,ne)}}}}_()}function C(){U();for(let P in n){let O=n[P];for(let N in O){let A=O[N];for(let L in A){let I=A[L];for(let B in I)h(I[B].object),delete I[B];delete A[L]}}delete n[P]}}function y(P){if(n[P.id]===void 0)return;let O=n[P.id];for(let N in O){let A=O[N];for(let L in A){let I=A[L];for(let B in I)h(I[B].object),delete I[B];delete A[L]}}delete n[P.id]}function m(P){for(let O in n){let N=n[O];for(let A in N){let L=N[A];if(L[P.id]===void 0)continue;let I=L[P.id];for(let B in I)h(I[B].object),delete I[B];delete L[P.id]}}}function S(P){for(let O in n){let N=n[O],A=P.isInstancedMesh===!0?P.id:0,L=N[A];if(L!==void 0){for(let I in L){let B=L[I];for(let G in B)h(B[G].object),delete B[G];delete L[I]}delete N[A],Object.keys(N).length===0&&delete n[O]}}}function U(){E(),a=!0,r!==s&&(r=s,u(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:U,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function m0(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function l(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let x=0;x<h;x++)d+=u[x];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function g0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Cn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(m){let S=m===$t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==En&&m!==_n&&!S&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=c(u);h!==u&&(Ne("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),o=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:x,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:o,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:w,maxSamples:C,samples:y}}function x0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Wn,l=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let x=f.length!==0||d||n!==0||s;return s=d,n=f.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,x){let p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,o=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):u();else{let _=r?0:n,T=_*4,w=o.clippingState||null;c.value=w,w=h(p,d,T,x);for(let C=0;C!==T;++C)w[C]=t[C];o.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,x,p){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=c.value,p!==!0||g===null){let o=x+v*4,_=d.matrixWorldInverse;l.getNormalMatrix(_),(g===null||g.length<o)&&(g=new Float32Array(o));for(let T=0,w=x;T!==v;++T,w+=4)a.copy(f[T]).applyMatrix4(_,l),a.normal.toArray(g,w),g[w+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Ih=256,_0=3,v0=20,Kh=256,jh=16,y0=3,M0=new X,S0=new Ge,Xo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ho(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=M0}=r,c=this._renderer;this._setSize(a);let u=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,x=c.autoClearDepth,p=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(S0));let g=new Gi(n,s,h);return g.position.copy(l),g.update(c,e),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=x,c.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ih,ko(e))}_fromTexture(e,t){e.mapping===Mi||e.mapping===Hi?this._setSize(e.image.length===0?Ih:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Wo(e,!1,!1),n=Math.log2(e)-_0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=b0(),this._integrationMaterial=T0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/jh);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-y0)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=l>0?Math.log2(t)+.5*Math.log2(6/(Kh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=w0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function b0(){return Ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kh}u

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
	`)}function T0(){return Ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jh}},`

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
	`)}function w0(){return Ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v0}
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
	`)}function A0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,x=!1){return d==null?null:x?a(d):r(d)}function r(d){if(d&&d.isTexture){let x=d.mapping;if(x===Cr||x===Rr)if(e.has(d)){let p=e.get(d).texture;return l(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new ds(p.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",u),l(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let x=d.mapping,p=x===Cr||x===Rr,v=x===Mi||x===Hi;if(p||v){let g=t.get(d),o=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==o)return n===null&&(n=new Xo(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return p&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new Xo(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function l(d,x){return x===Cr?d.mapping=Mi:x===Rr&&(d.mapping=Hi),d}function c(d){let x=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&x++;return x===p}function u(d){let x=d.target;x.removeEventListener("dispose",u);let p=e.get(x);p!==void 0&&(e.delete(x),p.dispose())}function h(d){let x=d.target;x.removeEventListener("dispose",h);let p=t.get(x);p!==void 0&&(t.delete(x),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function E0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function C0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function u(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)e.update(v[g],i.ARRAY_BUFFER)}function f(p){let v=p.index,g=p.attributes.position,o=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,T=g.count>=65535?pr:fr,w=new T(Math.ceil(_/3)*6,1),C=w.array;if(v!==null){let m=v.array;o=v.version;for(let S=0,U=0;S<_;S+=3){let E=m[S+0],P=m[S+1],O=m[S+2];C[U++]=E,C[U++]=P,C[U++]=P,C[U++]=O,C[U++]=O,C[U++]=E}}else{o=g.version;for(let m=0,S=0;m<_;m+=3){let U=m+0,E=m+1,P=m+2;C[S++]=U,C[S++]=E,C[S++]=E,C[S++]=P,C[S++]=P,C[S++]=U}}w.version=o;let y=r.get(p);y&&e.remove(y),r.set(p,w)}function d(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&f(p)}else f(p);return r.get(p)}function x(){for(let p in s){let v=s[p].deref();v!==void 0&&c(v)}}return{get:u,update:h,getWireframeAttribute:d,dispose:x}}function R0(i,e,t){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function u(f,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,f*a,x),t.update(d,n,x))}function h(f,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,x);let v=0;for(let g=0;g<x;g++)v+=d[g];t.update(v,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=h}function P0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function I0(i,e,t){let n=new WeakMap,s=new St;function r(a,l,c){let u=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==f){let U=function(){m.dispose(),n.delete(l),l.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let x=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],o=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],T=0;x===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let w=l.attributes.position.count*T,C=1;w>e.maxTextureSize&&(C=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let y=new Float32Array(w*C*4*f),m=new ur(y,w,C,f);m.type=_n,m.needsUpdate=!0;let S=T*4;for(let E=0;E<f;E++){let P=g[E],O=o[E],N=_[E],A=w*C*4*E;for(let L=0;L<P.count;L++){let I=L*S;x===!0&&(s.fromBufferAttribute(P,L),y[A+I+0]=s.x,y[A+I+1]=s.y,y[A+I+2]=s.z,y[A+I+3]=0),p===!0&&(s.fromBufferAttribute(O,L),y[A+I+4]=s.x,y[A+I+5]=s.y,y[A+I+6]=s.z,y[A+I+7]=0),v===!0&&(s.fromBufferAttribute(N,L),y[A+I+8]=s.x,y[A+I+9]=s.y,y[A+I+10]=s.z,y[A+I+11]=N.itemSize===4?s.w:1)}}d={count:f,texture:m,size:new We(w,C)},n.set(l,d),l.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let v=0;v<u.length;v++)x+=u[v];let p=l.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function L0(i,e,t,n,s){let r=new WeakMap;function a(u){let h=s.render.frame,f=u.geometry,d=e.get(u,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==h&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){let x=u.skeleton;r.get(x)!==h&&(x.update(),r.set(x,h))}return d}function l(){r=new WeakMap}function c(u){let h=u.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var D0={[Yl]:"LINEAR_TONE_MAPPING",[Zl]:"REINHARD_TONE_MAPPING",[Jl]:"CINEON_TONE_MAPPING",[$l]:"ACES_FILMIC_TONE_MAPPING",[jl]:"AGX_TONE_MAPPING",[Ql]:"NEUTRAL_TONE_MAPPING",[Kl]:"CUSTOM_TONE_MAPPING"};function N0(i,e,t,n,s,r){let a=new kt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,u=null,h=new Dt;h.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gt([0,2,0,0,2,0],2));let f=new Ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ve(h,f),x=new ki(-1,1,1,-1,0,1),p=null,v=null,g=!1,o,_=null,T=[],w=!1,C=performance.now();this.setSize=function(y,m){a.setSize(y,m),l!==null&&l.setSize(y,m),c!==null&&c.setSize(y,m);for(let S=0;S<T.length;S++){let U=T[S];U.setSize&&U.setSize(y,m)}},this.setEffects=function(y){T=y,w=T.length>0&&T[0].isRenderPass===!0;let m=a.width,S=a.height;T.length>0&&l===null&&(l=new kt(m,S,{type:$t,depthBuffer:!1,stencilBuffer:!1}),c=new kt(m,S,{type:$t,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&T.some(E=>E.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&u===null&&(u=new yi(m,S),r===!0&&(u.format=ai,u.type=us)),a.dispose(),a.depthTexture=U?u:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let E=0;E<T.length;E++){let P=T[E];P.setSize&&P.setSize(m,S),U&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(u)}},this.begin=function(y,m){if(g||y.toneMapping===Un&&T.length===0)return!1;if(_=m,m!==null){let S=m.width,U=m.height;(a.width!==S||a.height!==U)&&this.setSize(S,U)}return w===!1&&y.setRenderTarget(a),o=y.toneMapping,y.toneMapping=Un,!0},this.hasRenderPass=function(){return w},this.end=function(y){y.toneMapping=o,g=!0;let m=performance.now(),S=(m-C)/1e3;C=m;let U=a,E=l;for(let P=0;P<T.length;P++){let O=T[P];O.enabled!==!1&&(O.render(y,E,U,S),O.needsSwap!==!1&&(U=E,E=E===l?c:l))}if(p!==y.outputColorSpace||v!==y.toneMapping){p=y.outputColorSpace,v=y.toneMapping,f.defines={},et.getTransfer(p)===ot&&(f.defines.SRGB_TRANSFER="");let P=D0[v];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=U.texture,y.setRenderTarget(_),y.render(d,x),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),h.dispose(),f.dispose()}}var Qh=new rn,ed=new yi(1,1),td=new vr(1),nd=new ur,id=new Fa,sd=new xr,Lh=[],Dh=[],Nh=new Float32Array(16),Uh=new Float32Array(9),Fh=new Float32Array(4);function Xs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Lh[s];if(r===void 0&&(r=new Float32Array(s),Lh[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yo(i,e){let t=Dh[e];t===void 0&&(t=new Int32Array(e),Dh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function U0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function F0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function O0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function B0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function z0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;Fh.set(n),i.uniformMatrix2fv(this.addr,!1,Fh),Ht(t,n)}}function k0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;Uh.set(n),i.uniformMatrix3fv(this.addr,!1,Uh),Ht(t,n)}}function G0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;Nh.set(n),i.uniformMatrix4fv(this.addr,!1,Nh),Ht(t,n)}}function V0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function H0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function W0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function X0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function q0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function Z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function Zo(i){return i.version===0&&(i.compareFunction=dc,i.needsUpdate=!0),i}function $0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zo(ed):r=Qh,t.setTexture2D(e||r,s)}function K0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||id,s)}function j0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zo(td):r=sd,t.setTextureCube(e||r,s)}function Q0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nd,s)}function eg(i){switch(i){case 5126:return U0;case 35664:return F0;case 35665:return O0;case 35666:return B0;case 35674:return z0;case 35675:return k0;case 35676:return G0;case 5124:case 35670:return V0;case 35667:case 35671:return H0;case 35668:case 35672:return W0;case 35669:case 35673:return X0;case 5125:return q0;case 36294:return Y0;case 36295:return Z0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return Q0}}function tg(i,e){i.uniform1fv(this.addr,e)}function ng(i,e){let t=Xs(e,this.size,2);i.uniform2fv(this.addr,t)}function ig(i,e){let t=Xs(e,this.size,3);i.uniform3fv(this.addr,t)}function sg(i,e){let t=Xs(e,this.size,4);i.uniform4fv(this.addr,t)}function rg(i,e){let t=Xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ag(i,e){let t=Xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function og(i,e){let t=Xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function lg(i,e){i.uniform1iv(this.addr,e)}function cg(i,e){i.uniform2iv(this.addr,e)}function ug(i,e){i.uniform3iv(this.addr,e)}function hg(i,e){i.uniform4iv(this.addr,e)}function dg(i,e){i.uniform1uiv(this.addr,e)}function fg(i,e){i.uniform2uiv(this.addr,e)}function pg(i,e){i.uniform3uiv(this.addr,e)}function mg(i,e){i.uniform4uiv(this.addr,e)}function gg(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Zo(ed):a=Qh;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function xg(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||id,r[a])}function _g(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Zo(td):a=sd;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function vg(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||nd,r[a])}function yg(i){switch(i){case 5126:return tg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return ag;case 35676:return og;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return ug;case 35669:case 35673:return hg;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return vg}}var Ec=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=eg(t.type)}},Cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yg(t.type)}},Rc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function Oh(i,e){i.seq.push(e),i.map[e.id]=e}function Mg(i,e,t){let n=i.name,s=n.length;for(Tc.lastIndex=0;;){let r=Tc.exec(n),a=Tc.lastIndex,l=r[1],c=r[2]==="]",u=r[3];if(c&&(l=l|0),u===void 0||u==="["&&a+2===s){Oh(t,u===void 0?new Ec(l,i,e):new Cc(l,i,e));break}else{let f=t.map[l];f===void 0&&(f=new Rc(l),Oh(t,f)),t=f}}}var Hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);Mg(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Bh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Sg=37297,bg=0;function Tg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var zh=new ze;function wg(i){et._getMatrix(zh,et.workingColorSpace,i);let e=`mat3( ${zh.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case lr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Tg(i.getShaderSource(e),l)}else return r}function Ag(i,e){let t=wg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Eg={[Yl]:"Linear",[Zl]:"Reinhard",[Jl]:"Cineon",[$l]:"ACESFilmic",[jl]:"AgX",[Ql]:"Neutral",[Kl]:"Custom"};function Cg(i,e){let t=Eg[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vo=new X;function Rg(){et.getLuminanceCoefficients(Vo);let i=Vo.x.toFixed(4),e=Vo.y.toFixed(4),t=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function Ig(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Br(i){return i!==""}function Gh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pc(i){return i.replace(Dg,Ng)}function Ng(i,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Pc(t)}var Ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hh(i){return i.replace(Ug,Fg)}function Fg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Og={[Er]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function Bg(i){return Og[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zg={[Hi]:"ENVMAP_MODE_REFRACTION"};function kg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gg={[ql]:"ENVMAP_BLENDING_MULTIPLY",[lh]:"ENVMAP_BLENDING_MIX",[ch]:"ENVMAP_BLENDING_ADD"};function Vg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gg[i.combine]||"ENVMAP_BLENDING_NONE"}function Hg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,c=Bg(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=kg(t),f=Vg(t),d=Pg(t),x=Ig(r),p=s.createProgram(),v,g,o=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Br).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Br).join(`
`),g.length>0&&(g+=`
`)):(v=[Wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),g=[Wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?Je.tonemapping_pars_fragment:"",t.toneMapping!==Un?Cg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Ag("linearToOutputTexel",t.outputColorSpace),Rg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Br).join(`
`)),a=Pc(a),a=Gh(a,t),a=Vh(a,t),l=Pc(l),l=Gh(l,t),l=Vh(l,t),a=Hh(a),l=Hh(l),t.isRawShaderMaterial!==!0&&(o=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===xt?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xt?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=o+v+a,T=o+g+l,w=Bh(s,s.VERTEX_SHADER,_),C=Bh(s,s.FRAGMENT_SHADER,T);s.attachShader(p,w),s.attachShader(p,C),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(E){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(C)||"",A=P.trim(),L=O.trim(),I=N.trim(),B=!0,G=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,C);else{let V=kh(s,w,"vertex"),W=kh(s,C,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+A+`
`+V+`
`+W)}else A!==""?Ne("WebGLProgram: Program Info Log:",A):(L===""||I==="")&&(G=!1);G&&(E.diagnostics={runnable:B,programLog:A,vertexShader:{log:L,prefix:v},fragmentShader:{log:I,prefix:g}})}s.deleteShader(w),s.deleteShader(C),m=new Hs(s,p),S=Lg(s,p)}let m;this.getUniforms=function(){return m===void 0&&y(this),m};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,Sg)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bg++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=C,this}var Wg=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lc(e),t.set(e,n)),n}},Lc=class{constructor(e){this.id=Wg++,this.code=e,this.usedTimes=0}};function Xg(i){return i===Wi||i===Nr||i===Ur}function qg(i,e,t,n,s,r){let a=new hr,l=new Ic,c=new Set,u=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return c.add(m),m===0?"uv":`uv${m}`}function p(m,S,U,E,P,O){let N=E.fog,A=P.geometry,L=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?E.environment:null,I=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,B=e.get(m.envMap||L,I),G=d[m.type],V=n.precision;m.precision!==null&&(V=n.getMaxPrecision(m.precision),V!==m.precision&&Ne("WebGLProgram.getParameters:",m.precision,"not supported, using",V,"instead."));let W=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,ne=W!==void 0?W.length:0,te=0;A.morphAttributes.position!==void 0&&(te=1),A.morphAttributes.normal!==void 0&&(te=2),A.morphAttributes.color!==void 0&&(te=3);let _e,J,oe,le;if(G){let ye=li[G];_e=ye.vertexShader,J=ye.fragmentShader}else{_e=m.vertexShader,J=m.fragmentShader;let ye=l.getVertexShaderStage(m),Ze=l.getFragmentShaderStage(m);l.update(m,ye,Ze),oe=ye.id,le=Ze.id}let be=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),Pe=P.isInstancedMesh===!0,lt=P.isBatchedMesh===!0,De=!!m.map,nt=!!m.matcap,ct=!!B,Ye=ct&&B.isPMREMTexture===!0,It=!!m.aoMap,ft=!!m.lightMap,xn=!!m.bumpMap&&m.wireframe===!1,pt=!!m.normalMap,Yt=!!m.displacementMap,Lt=!!m.emissiveMap,jt=!!m.metalnessMap,un=!!m.roughnessMap,Rn=m.anisotropy>0,k=m.clearcoat>0,Pn=m.diffuseRoughness>0,wt=m.dispersion>0,At=m.retroreflectivity>0,de=m.iridescence>0,Bt=m.sheen>0,Ue=m.transmission>0,ke=Rn&&!!m.anisotropyMap,R=k&&!!m.clearcoatMap,M=k&&!!m.clearcoatNormalMap,q=k&&!!m.clearcoatRoughnessMap,ie=Pn&&!!m.diffuseRoughnessMap,ee=de&&!!m.iridescenceMap,ue=de&&!!m.iridescenceThicknessMap,fe=Bt&&!!m.sheenColorMap,j=Bt&&!!m.sheenRoughnessMap,Q=!!m.specularMap,he=!!m.specularColorMap,Te=!!m.specularIntensityMap,F=Ue&&!!m.transmissionMap,K=Ue&&!!m.thicknessMap,se=!!m.gradientMap,ce=!!m.alphaMap,xe=m.alphaTest>0,ve=!!m.alphaHash,Fe=!!m.extensions,re=Un;m.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(re=i.toneMapping);let qe=Ye?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ce={shaderID:G,shaderType:m.type,shaderName:m.name,vertexShader:_e,fragmentShader:J,defines:m.defines,customVertexShaderID:oe,customFragmentShaderID:le,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:V,batching:lt,batchingColor:lt&&P._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&P.instanceColor!==null,instancingMorph:Pe&&P.morphTexture!==null,outputColorSpace:be===null?i.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:De,matcap:nt,envMap:ct,envMapMode:ct&&B.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?qe.length-1:null,envMapSize:Ye?qe[0].width:null,aoMap:It,lightMap:ft,bumpMap:xn,normalMap:pt,displacementMap:Yt,emissiveMap:Lt,normalMapObjectSpace:pt&&m.normalMapType===dh,normalMapTangentSpace:pt&&m.normalMapType===cc,packedNormalMap:pt&&m.normalMapType===cc&&Xg(m.normalMap.format),metalnessMap:jt,roughnessMap:un,anisotropy:Rn,anisotropyMap:ke,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:q,diffuseRoughness:Pn,diffuseRoughnessMap:ie,dispersion:wt,retroreflection:At,iridescence:de,iridescenceMap:ee,iridescenceThicknessMap:ue,sheen:Bt,sheenColorMap:fe,sheenRoughnessMap:j,specularMap:Q,specularColorMap:he,specularIntensityMap:Te,transmission:Ue,transmissionMap:F,thicknessMap:K,gradientMap:se,opaque:m.transparent===!1&&m.blending===Vi&&m.alphaToCoverage===!1,alphaMap:ce,alphaTest:xe,alphaHash:ve,combine:m.combine,mapUv:De&&x(m.map.channel),aoMapUv:It&&x(m.aoMap.channel),lightMapUv:ft&&x(m.lightMap.channel),bumpMapUv:xn&&x(m.bumpMap.channel),normalMapUv:pt&&x(m.normalMap.channel),displacementMapUv:Yt&&x(m.displacementMap.channel),emissiveMapUv:Lt&&x(m.emissiveMap.channel),metalnessMapUv:jt&&x(m.metalnessMap.channel),roughnessMapUv:un&&x(m.roughnessMap.channel),anisotropyMapUv:ke&&x(m.anisotropyMap.channel),clearcoatMapUv:R&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&x(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&x(m.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:j&&x(m.sheenRoughnessMap.channel),specularMapUv:Q&&x(m.specularMap.channel),specularColorMapUv:he&&x(m.specularColorMap.channel),specularIntensityMapUv:Te&&x(m.specularIntensityMap.channel),transmissionMapUv:F&&x(m.transmissionMap.channel),thicknessMapUv:K&&x(m.thicknessMap.channel),alphaMapUv:ce&&x(m.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(pt||Rn),vertexNormals:!!A.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!A.attributes.uv&&(De||ce),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||A.attributes.normal===void 0&&pt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ae,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:De&&m.map.isVideoTexture===!0&&et.getTransfer(m.map.colorSpace)===ot,decodeVideoTextureEmissive:Lt&&m.emissiveMap.isVideoTexture===!0&&et.getTransfer(m.emissiveMap.colorSpace)===ot,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Gt,flipSided:m.side===Jt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Fe&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&m.extensions.multiDraw===!0||lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function v(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let U in m.defines)S.push(U),S.push(m.defines[U]);return m.isRawShaderMaterial===!1&&(g(S,m),o(S,m)),S.push(m.customProgramCacheKey),S.join()}function g(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function o(m,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function _(m){let S=d[m.type],U;if(S){let E=li[S];U=wh.clone(E.uniforms)}else U=m.uniforms;return U}function T(m,S){let U=h.get(S);return U!==void 0?++U.usedTimes:(U=new Hg(i,S,m,s),u.push(U),h.set(S,U)),U}function w(m){if(--m.usedTimes===0){let S=u.indexOf(m);u[S]=u[u.length-1],u.pop(),h.delete(m.cacheKey),m.destroy()}}function C(m){l.remove(m)}function y(){l.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:T,releaseProgram:w,releaseShaderCache:C,programs:u,dispose:y}}function Yg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Zg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let x=0;return d.isInstancedMesh&&(x+=2),d.isSkinnedMesh&&(x+=1),x}function l(d,x,p,v,g,o){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:x,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:o},i[e]=_):(_.id=d.id,_.object=d,_.geometry=x,_.material=p,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=g,_.group=o),e++,_}function c(d,x,p,v,g,o,_){_.reversedDepth===!0&&(g=-g);let T=l(d,x,p,v,g,o);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):t.push(T)}function u(d,x,p,v,g,o){let _=l(d,x,p,v,g,o);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,x){t.length>1&&t.sort(d||Zg),n.length>1&&n.sort(x||Xh),s.length>1&&s.sort(x||Xh)}function f(){for(let d=e,x=i.length;d<x;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:u,finish:f,sort:h}}function Jg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new qh,i.set(n,[a])):s>=r.length?(a=new qh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function $g(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new Ge};break;case"SpotLight":t={position:new X,direction:new X,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function Kg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jg=0;function Qg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ex(i){let e=new $g,t=Kg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new rt,a=new rt;function l(u){let h=0,f=0,d=0,x=0,p=0,v=0,g=0,o=0,_=0,T=0,w=0,C=0,y=0,m=0,S=0,U=0;u.sort(Qg);for(let P=0,O=u.length;P<O;P++){let N=u[P],A=N.color,L=N.intensity,I=N.distance,B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Wi?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=A.r*L,f+=A.g*L,d+=A.b*L;else if(N.isSunLight){let G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let V=N.shadow,W=t.get(N);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=B;let ne=V.getViewportCount();for(let te=0;te<ne;te++)n.sunShadowMatrix[v+te]=V.getMatrix(te),n.sunShadowCascade[v+te]=V._cascadeData[te];v+=ne,p++}n.sun[x]=G,x++}else if(N.isDirectionalLight){let G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let V=N.shadow,W=t.get(N);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,n.directionalShadow[g]=W,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=N.shadow.matrix,C++}n.directional[g]=G,g++}else if(N.isSpotLight){let G=e.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy(A).multiplyScalar(L),G.distance=I,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,n.spot[_]=G;let V=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,V.updateMatrices(N),N.castShadow&&U++),n.spotLightMatrix[_]=V.matrix,N.castShadow){let W=t.get(N);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=B,m++}_++}else if(N.isRectAreaLight){let G=e.get(N);G.color.copy(A).multiplyScalar(L),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),n.rectArea[T]=G,T++}else if(N.isPointLight){let G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),G.distance=N.distance,G.decay=N.decay,N.castShadow){let V=N.shadow,W=t.get(N);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,W.shadowCameraNear=V.camera.near,W.shadowCameraFar=V.camera.far,n.pointShadow[o]=W,n.pointShadowMap[o]=B,n.pointShadowMatrix[o]=N.shadow.matrix,y++}n.point[o]=G,o++}else if(N.isHemisphereLight){let G=e.get(N);G.skyColor.copy(N.color).multiplyScalar(L),G.groundColor.copy(N.groundColor).multiplyScalar(L),n.hemi[w]=G,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let E=n.hash;(E.sunLength!==x||E.directionalLength!==g||E.pointLength!==o||E.spotLength!==_||E.rectAreaLength!==T||E.hemiLength!==w||E.numSunShadows!==p||E.numDirectionalShadows!==C||E.numPointShadows!==y||E.numSpotShadows!==m||E.numSpotMaps!==S)&&(n.sun.length=x,n.directional.length=g,n.spot.length=_,n.rectArea.length=T,n.point.length=o,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+S-U,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=U,E.sunLength=x,E.directionalLength=g,E.pointLength=o,E.spotLength=_,E.rectAreaLength=T,E.hemiLength=w,E.numSunShadows=p,E.numDirectionalShadows=C,E.numPointShadows=y,E.numSpotShadows=m,E.numSpotMaps=S,n.version=jg++)}function c(u,h){let f=0,d=0,x=0,p=0,v=0,g=0,o=h.matrixWorldInverse;for(let _=0,T=u.length;_<T;_++){let w=u[_];if(w.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(o),f++}else if(w.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(o),d++}else if(w.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(o),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(o),p++}else if(w.isRectAreaLight){let C=n.rectArea[v];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(o),a.identity(),r.copy(w.matrixWorld),r.premultiply(o),a.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let C=n.point[x];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(o),x++}else if(w.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(o),g++}}}return{setup:l,setupView:c,state:n}}function Yh(i){let e=new ex(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function l(f){n.push(f)}function c(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function u(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:l}}function tx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Yh(i),e.set(s,[l])):r>=a.length?(l=new Yh(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ix=`uniform sampler2D shadow_pass;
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
}`,sx=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],rx=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Zh=new rt,Or=new X,wc=new X;function ax(i,e,t){let n=new as,s=new We,r=new We,a=new St,l=new Va,c=new Ha,u={},h=t.maxTextureSize,f={[Yn]:Jt,[Jt]:Yn,[Gt]:Gt},d=new st({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:nx,fragmentShader:ix}),x=d.clone();x.defines.HORIZONTAL_PASS=1;let p=new Dt;p.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ve(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let o=this.type;this.render=function(y,m,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===Hu&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);let U=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(os),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=o!==this.type;N&&m.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(L=>L.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,L=y.length;A<L;A++){let I=y[A],B=I.shadow;if(B===void 0){Ne("WebGLShadowMap:",I,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let G=B.getFrameExtents();s.multiply(G),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,B.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=V,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Gs){if(I.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new kt(s.x,s.y,{format:Wi,type:$t,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),B.map.texture.name=I.name+".shadowMap",B.map.depthTexture=new yi(s.x,s.y,_n),B.map.depthTexture.name=I.name+".shadowMapDepth",B.map.depthTexture.format=ii,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Et,B.map.depthTexture.magFilter=Et}else I.isPointLight?(B.map=new ds(s.x),B.map.depthTexture=new vr(s.x,Jn)):(B.map=new kt(s.x,s.y),B.map.depthTexture=new yi(s.x,s.y,Jn)),B.map.depthTexture.name=I.name+".shadowMap",B.map.depthTexture.format=ii,this.type===Er?(B.map.depthTexture.compareFunction=V?hc:uc,B.map.depthTexture.minFilter=Ct,B.map.depthTexture.magFilter=Ct):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Et,B.map.depthTexture.magFilter=Et);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let W=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();I.isPointLight!==!0&&B.updateMatrices(I,S);let ne=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let te=0;te<W;te++){let _e=B.getCamera(te);if(I.isPointLight){let J=B.camera,oe=B.matrix,le=I.distance||J.far;le!==J.far&&(J.far=le,J.updateProjectionMatrix()),Or.setFromMatrixPosition(I.matrixWorld),J.position.copy(Or),wc.copy(J.position),wc.add(sx[te]),J.up.copy(rx[te]),J.lookAt(wc),J.updateMatrixWorld(),oe.makeTranslation(-Or.x,-Or.y,-Or.z),Zh.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Zh,J.coordinateSystem,J.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,te),i.clear();else{te===0&&(i.setRenderTarget(B.map),i.clear());let J=B.getViewport(te);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(a)}n=B.getFrustum(te),w(m,S,_e,I,ne,this.type)}B.isPointLightShadow!==!0&&this.type===Gs&&_(B,S),B.needsUpdate=!1}o=this.type,g.needsUpdate=!1,i.setRenderTarget(U,E,P)};function _(y,m){let S=e.update(v);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,x.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,x.needsUpdate=!0),y.mapPass===null?y.mapPass=new kt(s.x,s.y,{format:Wi,type:$t}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(m,null,S,d,v,null),x.uniforms.shadow_pass.value=y.mapPass.texture,x.uniforms.resolution.value.set(y.map.width,y.map.height),x.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(m,null,S,x,v,null)}function T(y,m,S,U){let E=null,P=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)E=P;else if(E=S.isPointLight===!0?c:l,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let O=E.uuid,N=m.uuid,A=u[O];A===void 0&&(A={},u[O]=A);let L=A[N];L===void 0&&(L=E.clone(),A[N]=L,m.addEventListener("dispose",C)),E=L}if(E.visible=m.visible,E.wireframe=m.wireframe,U===Gs?E.side=m.shadowSide!==null?m.shadowSide:m.side:E.side=m.shadowSide!==null?m.shadowSide:f[m.side],E.alphaMap=m.alphaMap,E.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,E.map=m.map,E.clipShadows=m.clipShadows,E.clippingPlanes=m.clippingPlanes,E.clipIntersection=m.clipIntersection,E.displacementMap=m.displacementMap,E.displacementScale=m.displacementScale,E.displacementBias=m.displacementBias,E.wireframeLinewidth=m.wireframeLinewidth,E.linewidth=m.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=i.properties.get(E);O.light=S}return E}function w(y,m,S,U,E,P){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&P===Gs)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let A=e.update(y),L=y.material;if(Array.isArray(L)){let I=A.groups;for(let B=0,G=I.length;B<G;B++){let V=I[B],W=L[V.materialIndex];if(W&&W.visible){let ne=T(y,W,U,P);y.onBeforeShadow(i,y,m,S,A,ne,V),i.renderBufferDirect(S,null,A,ne,y,V),y.onAfterShadow(i,y,m,S,A,ne,V)}}}else if(L.visible){let I=T(y,L,U,P);y.onBeforeShadow(i,y,m,S,A,I,null),i.renderBufferDirect(S,null,A,I,y,null),y.onAfterShadow(i,y,m,S,A,I,null)}}let N=y.children;for(let A=0,L=N.length;A<L;A++)w(N[A],m,S,U,E,P)}function C(y){y.target.removeEventListener("dispose",C);for(let S in u){let U=u[S],E=y.target.uuid;E in U&&(U[E].dispose(),delete U[E])}}}function ox(i,e){function t(){let F=!1,K=new St,se=null,ce=new St(0,0,0,0);return{setMask:function(xe){se!==xe&&!F&&(i.colorMask(xe,xe,xe,xe),se=xe)},setLocked:function(xe){F=xe},setClear:function(xe,ve,Fe,re,qe){qe===!0&&(xe*=re,ve*=re,Fe*=re),K.set(xe,ve,Fe,re),ce.equals(K)===!1&&(i.clearColor(xe,ve,Fe,re),ce.copy(K))},reset:function(){F=!1,se=null,ce.set(-1,0,0,0)}}}function n(){let F=!1,K=!1,se=null,ce=null,xe=null;return{setReversed:function(ve){if(K!==ve){let Fe=e.get("EXT_clip_control");ve?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),K=ve;let re=xe;xe=null,this.setClear(re)}},getReversed:function(){return K},setTest:function(ve){ve?ae(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(ve){se!==ve&&!F&&(i.depthMask(ve),se=ve)},setFunc:function(ve){if(K&&(ve=bh[ve]),ce!==ve){switch(ve){case Ta:i.depthFunc(i.NEVER);break;case wa:i.depthFunc(i.ALWAYS);break;case Aa:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case Ea:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case Ra:i.depthFunc(i.GREATER);break;case Pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=ve}},setLocked:function(ve){F=ve},setClear:function(ve){xe!==ve&&(xe=ve,K&&(ve=1-ve),i.clearDepth(ve))},reset:function(){F=!1,se=null,ce=null,xe=null,K=!1}}}function s(){let F=!1,K=null,se=null,ce=null,xe=null,ve=null,Fe=null,re=null,qe=null;return{setTest:function(Ce){F||(Ce?ae(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(Ce){K!==Ce&&!F&&(i.stencilMask(Ce),K=Ce)},setFunc:function(Ce,ye,Ze){(se!==Ce||ce!==ye||xe!==Ze)&&(i.stencilFunc(Ce,ye,Ze),se=Ce,ce=ye,xe=Ze)},setOp:function(Ce,ye,Ze){(ve!==Ce||Fe!==ye||re!==Ze)&&(i.stencilOp(Ce,ye,Ze),ve=Ce,Fe=ye,re=Ze)},setLocked:function(Ce){F=Ce},setClear:function(Ce){qe!==Ce&&(i.clearStencil(Ce),qe=Ce)},reset:function(){F=!1,K=null,se=null,ce=null,xe=null,ve=null,Fe=null,re=null,qe=null}}}let r=new t,a=new n,l=new s,c={},u=new WeakMap,h={},f={},d={},x=new WeakMap,p=[],v=null,g=!1,o=null,_=null,T=null,w=null,C=null,y=null,m=null,S=new Ge(0,0,0),U=0,E=!1,P=null,O=null,N=null,A=null,L=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,G=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=G>=1):V.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=G>=2);let W=null,ne={},te=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),J=new St().fromArray(te),oe=new St().fromArray(_e);function le(F,K,se,ce){let xe=new Uint8Array(4),ve=i.createTexture();i.bindTexture(F,ve),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<se;Fe++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(K+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ve}let be={};be[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ae(i.DEPTH_TEST),a.setFunc(Ls),pt(!1),Yt(Gl),ae(i.CULL_FACE),ft(os);function ae(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Pe(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function lt(F,K){return F===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===K&&d[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),d[i.DRAW_FRAMEBUFFER]=K,d[i.READ_FRAMEBUFFER]=K,!0):d[F]===K?!1:(i.bindFramebuffer(F,K),d[F]=K,!0)}function De(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),d[F]||null}function nt(F,K){let se=p,ce=!1;if(F){se=x.get(K),se===void 0&&(se=[],x.set(K,se));let xe=F.textures;if(se.length!==xe.length||se[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Fe=xe.length;ve<Fe;ve++)se[ve]=i.COLOR_ATTACHMENT0+ve;se.length=xe.length,ce=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,ce=!0);ce&&i.drawBuffers(se)}function ct(F){return v!==F?(i.useProgram(F),v=F,!0):!1}let Ye={[cs]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};Ye[Yu]=i.MIN,Ye[Zu]=i.MAX;let It={[Ju]:i.ZERO,[$u]:i.ONE,[Ku]:i.SRC_COLOR,[Wl]:i.SRC_ALPHA,[ih]:i.SRC_ALPHA_SATURATE,[th]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[ju]:i.ONE_MINUS_SRC_COLOR,[Xl]:i.ONE_MINUS_SRC_ALPHA,[nh]:i.ONE_MINUS_DST_COLOR,[eh]:i.ONE_MINUS_DST_ALPHA,[sh]:i.CONSTANT_COLOR,[rh]:i.ONE_MINUS_CONSTANT_COLOR,[ah]:i.CONSTANT_ALPHA,[oh]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(F,K,se,ce,xe,ve,Fe,re,qe,Ce){if(F===os){g===!0&&(Pe(i.BLEND),g=!1);return}if(g===!1&&(ae(i.BLEND),g=!0),F!==Wu){if(F!==o||Ce!==E){if((_!==cs||C!==cs)&&(i.blendEquation(i.FUNC_ADD),_=cs,C=cs),Ce)switch(F){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ls:i.blendFunc(i.ONE,i.ONE);break;case Vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Oe("WebGLState: Invalid blending: ",F);break}else switch(F){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vl:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",F);break}T=null,w=null,y=null,m=null,S.set(0,0,0),U=0,o=F,E=Ce}return}xe=xe||K,ve=ve||se,Fe=Fe||ce,(K!==_||xe!==C)&&(i.blendEquationSeparate(Ye[K],Ye[xe]),_=K,C=xe),(se!==T||ce!==w||ve!==y||Fe!==m)&&(i.blendFuncSeparate(It[se],It[ce],It[ve],It[Fe]),T=se,w=ce,y=ve,m=Fe),(re.equals(S)===!1||qe!==U)&&(i.blendColor(re.r,re.g,re.b,qe),S.copy(re),U=qe),o=F,E=!1}function xn(F,K){F.side===Gt?Pe(i.CULL_FACE):ae(i.CULL_FACE);let se=F.side===Jt;K&&(se=!se),pt(se),F.blending===Vi&&F.transparent===!1?ft(os):ft(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ce=F.stencilWrite;l.setTest(ce),ce&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),jt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(F){P!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),P=F)}function Yt(F){F!==Gu?(ae(i.CULL_FACE),F!==O&&(F===Gl?i.cullFace(i.BACK):F===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),O=F}function Lt(F){F!==N&&(B&&i.lineWidth(F),N=F)}function jt(F,K,se){F?(ae(i.POLYGON_OFFSET_FILL),(A!==K||L!==se)&&(A=K,L=se,a.getReversed()&&(K=-K,se=-se),i.polygonOffset(K,se))):Pe(i.POLYGON_OFFSET_FILL)}function un(F){F?ae(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function Rn(F){F===void 0&&(F=i.TEXTURE0+I-1),W!==F&&(i.activeTexture(F),W=F)}function k(F,K,se){se===void 0&&(W===null?se=i.TEXTURE0+I-1:se=W);let ce=ne[se];ce===void 0&&(ce={type:void 0,texture:void 0},ne[se]=ce),(ce.type!==F||ce.texture!==K)&&(W!==se&&(i.activeTexture(se),W=se),i.bindTexture(F,K||be[F]),ce.type=F,ce.texture=K)}function Pn(){let F=ne[W];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function wt(){try{i.compressedTexImage2D(...arguments)}catch(F){Oe("WebGLState:",F)}}function At(){try{i.compressedTexImage3D(...arguments)}catch(F){Oe("WebGLState:",F)}}function de(){try{i.texSubImage2D(...arguments)}catch(F){Oe("WebGLState:",F)}}function Bt(){try{i.texSubImage3D(...arguments)}catch(F){Oe("WebGLState:",F)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Oe("WebGLState:",F)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Oe("WebGLState:",F)}}function R(){try{i.texStorage2D(...arguments)}catch(F){Oe("WebGLState:",F)}}function M(){try{i.texStorage3D(...arguments)}catch(F){Oe("WebGLState:",F)}}function q(){try{i.texImage2D(...arguments)}catch(F){Oe("WebGLState:",F)}}function ie(){try{i.texImage3D(...arguments)}catch(F){Oe("WebGLState:",F)}}function ee(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function ue(F,K){f[F]!==K&&(i.pixelStorei(F,K),f[F]=K)}function fe(F){J.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),J.copy(F))}function j(F){oe.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),oe.copy(F))}function Q(F,K){let se=u.get(K);se===void 0&&(se=new WeakMap,u.set(K,se));let ce=se.get(F);ce===void 0&&(ce=i.getUniformBlockIndex(K,F.name),i.uniformBlockBinding(K,ce,ce),se.set(F,ce))}function he(F,K,se){let xe=u.get(K).get(F);c[xe]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,se),c[xe]=se)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},W=null,ne={},d={},c={},x=new WeakMap,p=[],v=null,g=!1,o=null,_=null,T=null,w=null,C=null,y=null,m=null,S=new Ge(0,0,0),U=0,E=!1,P=null,O=null,N=null,A=null,L=null,J.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ae,disable:Pe,bindFramebuffer:lt,getBoundFramebuffer:De,drawBuffers:nt,useProgram:ct,setBlending:ft,setMaterial:xn,setFlipSided:pt,setCullFace:Yt,setLineWidth:Lt,setPolygonOffset:jt,setScissorTest:un,activeTexture:Rn,bindTexture:k,unbindTexture:Pn,compressedTexImage2D:wt,compressedTexImage3D:At,texImage2D:q,texImage3D:ie,pixelStorei:ue,getParameter:ee,updateUBOMapping:Q,uniformBlockBinding:he,texStorage2D:R,texStorage3D:M,texSubImage2D:de,texSubImage3D:Bt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:ke,scissor:fe,viewport:j,reset:Te}}function lx(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new We,h=new WeakMap,f=new Set,d,x=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function o(R,M){return g?new OffscreenCanvas(R,M):Ns("canvas")}function _(R,M,q){let ie=1,ee=ke(R);if((ee.width>q||ee.height>q)&&(ie=q/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ue=Math.floor(ie*ee.width),fe=Math.floor(ie*ee.height);d===void 0&&(d=o(ue,fe));let j=M?o(ue,fe):d;return j.width=ue,j.height=fe,j.getContext("2d").drawImage(R,0,0,ue,fe),Ne("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ue+"x"+fe+")."),j}else return"data"in R&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function T(R){return R.type===_n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function w(R){i.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,M,q,ie,ee,ue=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let fe;ie&&(fe=e.get("EXT_texture_norm16"),fe||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===i.RED&&(q===i.FLOAT&&(j=i.R32F),q===i.HALF_FLOAT&&(j=i.R16F),q===i.UNSIGNED_BYTE&&(j=i.R8),q===i.UNSIGNED_SHORT&&fe&&(j=fe.R16_EXT),q===i.SHORT&&fe&&(j=fe.R16_SNORM_EXT)),M===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.R8UI),q===i.UNSIGNED_SHORT&&(j=i.R16UI),q===i.UNSIGNED_INT&&(j=i.R32UI),q===i.BYTE&&(j=i.R8I),q===i.SHORT&&(j=i.R16I),q===i.INT&&(j=i.R32I)),M===i.RG&&(q===i.FLOAT&&(j=i.RG32F),q===i.HALF_FLOAT&&(j=i.RG16F),q===i.UNSIGNED_BYTE&&(j=i.RG8),q===i.UNSIGNED_SHORT&&fe&&(j=fe.RG16_EXT),q===i.SHORT&&fe&&(j=fe.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RG8UI),q===i.UNSIGNED_SHORT&&(j=i.RG16UI),q===i.UNSIGNED_INT&&(j=i.RG32UI),q===i.BYTE&&(j=i.RG8I),q===i.SHORT&&(j=i.RG16I),q===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RGB8UI),q===i.UNSIGNED_SHORT&&(j=i.RGB16UI),q===i.UNSIGNED_INT&&(j=i.RGB32UI),q===i.BYTE&&(j=i.RGB8I),q===i.SHORT&&(j=i.RGB16I),q===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),q===i.UNSIGNED_INT&&(j=i.RGBA32UI),q===i.BYTE&&(j=i.RGBA8I),q===i.SHORT&&(j=i.RGBA16I),q===i.INT&&(j=i.RGBA32I)),M===i.RGB&&(q===i.UNSIGNED_SHORT&&fe&&(j=fe.RGB16_EXT),q===i.SHORT&&fe&&(j=fe.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),M===i.RGBA){let Q=ue?lr:et.getTransfer(ee);q===i.FLOAT&&(j=i.RGBA32F),q===i.HALF_FLOAT&&(j=i.RGBA16F),q===i.UNSIGNED_BYTE&&(j=Q===ot?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&fe&&(j=fe.RGBA16_EXT),q===i.SHORT&&fe&&(j=fe.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function m(R,M){let q;return R?M===null||M===Jn||M===us?q=i.DEPTH24_STENCIL8:M===_n?q=i.DEPTH32F_STENCIL8:M===Vs&&(q=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Jn||M===us?q=i.DEPTH_COMPONENT24:M===_n?q=i.DEPTH_COMPONENT32F:M===Vs&&(q=i.DEPTH_COMPONENT16),q}function S(R,M){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Et&&R.minFilter!==Ct?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function U(R){let M=new WeakRef(R);n.get(R).__ref=M,p.add(M),v.register(R,M,M)}function E(R){let M=n.get(R).__ref;M!==void 0&&(p.delete(M),v.unregister(M))}function P(R){N(R.target)}function O(R){A(R.target)}function N(R){R.removeEventListener("dispose",P),E(R),I(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function A(R){R.removeEventListener("dispose",O),E(R),G(R)}function L(){for(let R of p){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?A(M):N(M))}p.clear(),f.clear()}function I(R){let M=n.get(R);if(M.__webglInit===void 0)return;let q=R.source,ie=x.get(q);if(ie){let ee=ie[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&B(R),Object.keys(ie).length===0&&x.delete(q)}n.remove(R)}function B(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let q=R.source,ie=x.get(q);delete ie[M.__cacheKey],a.memory.textures--}function G(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&N(q),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let ue=0;ue<M.__webglFramebuffer[ee].length;ue++)i.deleteFramebuffer(M.__webglFramebuffer[ee][ue]);else i.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)i.deleteFramebuffer(M.__webglFramebuffer[ee]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ie=R.textures;for(let ee=0,ue=ie.length;ee<ue;ee++){let fe=n.get(ie[ee]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(ie[ee])}n.remove(R)}let V=0;function W(){V=0}function ne(){return V}function te(R){V=R}function _e(){let R=V;return R>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,R}function J(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function oe(R,M){let q=n.get(R);if(R.isVideoTexture&&Bt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let ie=R.image;if(ie===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(q,R,M);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+M)}function le(R,M){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){ft(q,R,M);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+M)}function be(R,M){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){ft(q,R,M);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+M)}function ae(R,M){let q=n.get(R);if(R.version>0&&q.__version!==R.version){xn(q,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+M)}let Pe={[Ds]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[Ia]:i.MIRRORED_REPEAT},lt={[Et]:i.NEAREST,[no]:i.NEAREST_MIPMAP_NEAREST,[tc]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[uh]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},De={[ph]:i.NEVER,[dc]:i.ALWAYS,[mh]:i.LESS,[uc]:i.LEQUAL,[gh]:i.EQUAL,[hc]:i.GEQUAL,[xh]:i.GREATER,[_h]:i.NOTEQUAL};function nt(R,M){let q=M.magFilter,ie=M.minFilter;if(M.type===_n&&M.format!==ii&&M.format!==ai&&e.has("OES_texture_float_linear")===!1&&((q!==Et||ie!==Et&&ie!==no)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Et,ie=ie!==Et&&ie!==Ct&&M.mipmaps.length>0?no:Et),i.texParameteri(R,i.TEXTURE_WRAP_S,Pe[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Pe[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Pe[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,lt[q]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,lt[ie]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,De[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Et||M.minFilter!==tc&&M.minFilter!==Zn||M.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ct(R,M){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",P),U(M));let ie=M.source,ee=x.get(ie);ee===void 0&&(ee={},x.set(ie,ee));let ue=J(M);if(ue!==R.__cacheKey){ee[ue]===void 0&&(ee[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ee[ue].usedTimes++;let fe=ee[R.__cacheKey];fe!==void 0&&(ee[R.__cacheKey].usedTimes--,fe.usedTimes===0&&B(M)),R.__cacheKey=ue,R.__webglTexture=ee[ue].texture}return q}function Ye(R,M,q){return Math.floor(Math.floor(R/q)/M)}function It(R,M,q,ie){let ue=R.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,q,ie,M.data);else{ue.sort((Te,F)=>Te.start-F.start);let fe=0;for(let Te=1;Te<ue.length;Te++){let F=ue[fe],K=ue[Te],se=F.start+F.count,ce=Ye(K.start,M.width,4),xe=Ye(F.start,M.width,4);K.start<=se+1&&ce===xe&&Ye(K.start+K.count-1,M.width,4)===ce?F.count=Math.max(F.count,K.start+K.count-F.start):(++fe,ue[fe]=K)}ue.length=fe+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Te=0,F=ue.length;Te<F;Te++){let K=ue[Te],se=Math.floor(K.start/4),ce=Math.ceil(K.count/4),xe=se%M.width,ve=Math.floor(se/M.width),Fe=ce,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(i.TEXTURE_2D,0,xe,ve,Fe,re,q,ie,M.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function ft(R,M,q){let ie=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ie=i.TEXTURE_3D);let ee=ct(R,M),ue=M.source;t.bindTexture(ie,R.__webglTexture,i.TEXTURE0+q);let fe=n.get(ue);if(ue.version!==fe.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let re=et.getPrimaries(et.workingColorSpace),qe=M.colorSpace===Si?null:et.getPrimaries(M.colorSpace),Ce=M.colorSpace===Si||re===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=_(M.image,!1,s.maxTextureSize);Q=Ue(M,Q);let he=r.convert(M.format,M.colorSpace),Te=r.convert(M.type),F=y(M.internalFormat,he,Te,M.normalized,M.colorSpace,M.isVideoTexture);nt(ie,M);let K,se=M.mipmaps,ce=M.isVideoTexture!==!0,xe=fe.__version===void 0||ee===!0,ve=ue.dataReady,Fe=S(M,Q);if(M.isDepthTexture)F=m(M.format===ai,M.type),xe&&(ce?t.texStorage2D(i.TEXTURE_2D,1,F,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,F,Q.width,Q.height,0,he,Te,null));else if(M.isDataTexture)if(se.length>0){ce&&xe&&t.texStorage2D(i.TEXTURE_2D,Fe,F,se[0].width,se[0].height);for(let re=0,qe=se.length;re<qe;re++)K=se[re],ce?ve&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,K.width,K.height,he,Te,K.data):t.texImage2D(i.TEXTURE_2D,re,F,K.width,K.height,0,he,Te,K.data);M.generateMipmaps=!1}else ce?(xe&&t.texStorage2D(i.TEXTURE_2D,Fe,F,Q.width,Q.height),ve&&It(M,Q,he,Te)):t.texImage2D(i.TEXTURE_2D,0,F,Q.width,Q.height,0,he,Te,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ce&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,F,se[0].width,se[0].height,Q.depth);for(let re=0,qe=se.length;re<qe;re++)if(K=se[re],M.format!==Cn)if(he!==null)if(ce){if(ve)if(M.layerUpdates.size>0){let Ce=_c(K.width,K.height,M.format,M.type);for(let ye of M.layerUpdates){let Ze=K.data.subarray(ye*Ce/K.data.BYTES_PER_ELEMENT,(ye+1)*Ce/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,ye,K.width,K.height,1,he,Ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,Q.depth,he,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,F,K.width,K.height,Q.depth,0,K.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,Q.depth,he,Te,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,F,K.width,K.height,Q.depth,0,he,Te,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ce&&xe&&t.texStorage2D(i.TEXTURE_2D,Fe,F,se[0].width,se[0].height);for(let re=0,qe=se.length;re<qe;re++)K=se[re],M.format!==Cn?he!==null?ce?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,K.width,K.height,he,K.data):t.compressedTexImage2D(i.TEXTURE_2D,re,F,K.width,K.height,0,K.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?ve&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,K.width,K.height,he,Te,K.data):t.texImage2D(i.TEXTURE_2D,re,F,K.width,K.height,0,he,Te,K.data)}else if(M.isDataArrayTexture)if(ce){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,F,Q.width,Q.height,Q.depth),ve)if(M.layerUpdates.size>0){let re=_c(Q.width,Q.height,M.format,M.type);for(let qe of M.layerUpdates){let Ce=Q.data.subarray(qe*re/Q.data.BYTES_PER_ELEMENT,(qe+1)*re/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,Q.width,Q.height,1,he,Te,Ce)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,he,Te,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,Q.width,Q.height,Q.depth,0,he,Te,Q.data);else if(M.isData3DTexture)ce?(xe&&t.texStorage3D(i.TEXTURE_3D,Fe,F,Q.width,Q.height,Q.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,he,Te,Q.data)):t.texImage3D(i.TEXTURE_3D,0,F,Q.width,Q.height,Q.depth,0,he,Te,Q.data);else if(M.isFramebufferTexture){if(xe)if(ce)t.texStorage2D(i.TEXTURE_2D,Fe,F,Q.width,Q.height);else{let re=Q.width,qe=Q.height;for(let Ce=0;Ce<Fe;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,F,re,qe,0,he,Te,null),re>>=1,qe>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let re=i.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==re){re.appendChild(Q),f.add(M),re.onpaint=Ze=>{let Ut=Ze.changedElements;for(let Bn of f)Ut.includes(Bn.image)&&(Bn.needsUpdate=!0)},re.requestPaint();return}let qe;try{qe=re.getElementImageDefaultSize(Q)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;re.requestPaint();return}let Ce=Math.ceil(qe.width),ye=Math.ceil(qe.height);if(Ce===0||ye===0)return;(xe||R.__width!==Ce||R.__height!==ye)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ce,ye,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ce,R.__height=ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ce,height:ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(ce&&xe){let re=ke(se[0]);t.texStorage2D(i.TEXTURE_2D,Fe,F,re.width,re.height)}for(let re=0,qe=se.length;re<qe;re++)K=se[re],ce?ve&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,he,Te,K):t.texImage2D(i.TEXTURE_2D,re,F,he,Te,K);M.generateMipmaps=!1}else if(ce){if(xe){let re=ke(Q);t.texStorage2D(i.TEXTURE_2D,Fe,F,re.width,re.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Te,Q)}else t.texImage2D(i.TEXTURE_2D,0,F,he,Te,Q);T(M)&&M.mipmapsAutoUpdate===!0&&w(ie),fe.__version=ue.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function xn(R,M,q){if(M.image.length!==6)return;let ie=ct(R,M),ee=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);let ue=n.get(ee);if(ee.version!==ue.__version||ie===!0){t.activeTexture(i.TEXTURE0+q);let fe=et.getPrimaries(et.workingColorSpace),j=M.colorSpace===Si?null:et.getPrimaries(M.colorSpace),Q=M.colorSpace===Si||fe===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let he=M.isCompressedTexture||M.image[0].isCompressedTexture,Te=M.image[0]&&M.image[0].isDataTexture,F=[];for(let ye=0;ye<6;ye++)!he&&!Te?F[ye]=_(M.image[ye],!0,s.maxCubemapSize):F[ye]=Te?M.image[ye].image:M.image[ye],F[ye]=Ue(M,F[ye]);let K=F[0],se=r.convert(M.format,M.colorSpace),ce=r.convert(M.type),xe=y(M.internalFormat,se,ce,M.normalized,M.colorSpace),ve=M.isVideoTexture!==!0,Fe=ue.__version===void 0||ie===!0,re=ee.dataReady,qe=S(M,K);nt(i.TEXTURE_CUBE_MAP,M);let Ce;if(M.isDepthTexture){if(xe=m(M.format===ai,M.type),Fe)if(ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,K.width,K.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,K.width,K.height,0,se,ce,null)}else if(he){ve&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,xe,K.width,K.height);for(let ye=0;ye<6;ye++){Ce=F[ye].mipmaps;for(let Ze=0;Ze<Ce.length;Ze++){let Ut=Ce[Ze];M.format!==Cn?se!==null?ve?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,0,0,Ut.width,Ut.height,se,Ut.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,xe,Ut.width,Ut.height,0,Ut.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,0,0,Ut.width,Ut.height,se,ce,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,xe,Ut.width,Ut.height,0,se,ce,Ut.data)}}}else{if(Ce=M.mipmaps,ve&&Fe){Ce.length>0&&qe++;let ye=ke(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,xe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Te){ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,F[ye].width,F[ye].height,se,ce,F[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,F[ye].width,F[ye].height,0,se,ce,F[ye].data);for(let Ze=0;Ze<Ce.length;Ze++){let Bn=Ce[Ze].image[ye].image;ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,0,0,Bn.width,Bn.height,se,ce,Bn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,xe,Bn.width,Bn.height,0,se,ce,Bn.data)}}else{ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,se,ce,F[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,se,ce,F[ye]);for(let Ze=0;Ze<Ce.length;Ze++){let Ut=Ce[Ze];ve?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,0,0,se,ce,Ut.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,xe,se,ce,Ut.image[ye])}}}T(M)&&M.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ue.__version=ee.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function pt(R,M,q,ie,ee,ue){let fe=r.convert(q.format,q.colorSpace),j=r.convert(q.type),Q=y(q.internalFormat,fe,j,q.normalized,q.colorSpace),he=n.get(M),Te=n.get(q);if(Te.__renderTarget=M,!he.__hasExternalTextures){let F=Math.max(1,M.width>>ue),K=Math.max(1,M.height>>ue);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ue,Q,F,K,M.depth,0,fe,j,null):t.texImage2D(ee,ue,Q,F,K,0,fe,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),de(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ee,Te.__webglTexture,0,At(M)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,ee,Te.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(R,M,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let ie=M.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,ue=m(M.stencilBuffer,ee),fe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(M),ue,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(M),ue,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ue,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,R)}else{let ie=M.textures;for(let ee=0;ee<ie.length;ee++){let ue=ie[ee],fe=r.convert(ue.format,ue.colorSpace),j=r.convert(ue.type),Q=y(ue.internalFormat,fe,j,ue.normalized,ue.colorSpace);de(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(M),Q,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(M),Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(R,M,q){let ie=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(M.depthTexture);ee.__renderTarget=M;let ue=ie?M.depthTexture.image[0]:M.depthTexture.image;(!ee.__webglTexture||ue.width!==M.width||ue.height!==M.height)&&(ue.width=M.width,ue.height=M.height,M.depthTexture.needsUpdate=!0),ie?ae(M.depthTexture,0):oe(M.depthTexture,0);let fe=ee.__webglTexture,j=At(M),Q=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,he=M.depthTexture.format===ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ii)de(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,Q,fe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,he,Q,fe,0);else if(M.depthTexture.format===ai)de(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,Q,fe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,he,Q,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(R){let M=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let ie=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ie){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=ie}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(q)for(let ie=0;ie<6;ie++)Lt(M.__webglFramebuffer[ie],R,ie);else R.texture.mipmaps.length>0?Lt(M.__webglFramebuffer[0],R,0):Lt(M.__webglFramebuffer,R,0);else if(q){M.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ie]),M.__webglDepthbuffer[ie]===void 0)M.__webglDepthbuffer[ie]=i.createRenderbuffer(),Yt(M.__webglDepthbuffer[ie],R,!1);else{let ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ue)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Yt(M.__webglDepthbuffer,R,!1);else{let ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function un(R,M,q){let ie=n.get(R);M!==void 0&&pt(ie.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&jt(R)}function Rn(R){let M=R.texture,q=n.get(R),ie=n.get(M);R.addEventListener("dispose",O),U(R);let ee=R.textures,ue=R.isWebGLCubeRenderTarget===!0,fe=ee.length>1;if(fe||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=M.version,a.memory.textures++),ue){q.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){q.__webglFramebuffer[j]=[];for(let Q=0;Q<M.mipmaps.length;Q++)q.__webglFramebuffer[j][Q]=i.createFramebuffer()}else q.__webglFramebuffer[j]=i.createFramebuffer()}else{if(M.mipmaps.length>0){q.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)q.__webglFramebuffer[j]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(fe)for(let j=0,Q=ee.length;j<Q;j++){let he=n.get(ee[j]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&de(R)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let j=0;j<ee.length;j++){let Q=ee[j];q.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[j]);let he=r.convert(Q.format,Q.colorSpace),Te=r.convert(Q.type),F=y(Q.internalFormat,he,Te,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),K=At(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,F,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,q.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),nt(i.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)pt(q.__webglFramebuffer[j][Q],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else pt(q.__webglFramebuffer[j],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);T(M)?w(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let j=0,Q=ee.length;j<Q;j++){let he=ee[j],Te=n.get(he),F=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(F=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,Te.__webglTexture),nt(F,he),pt(q.__webglFramebuffer,R,he,i.COLOR_ATTACHMENT0+j,F,0),T(he)&&w(F)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ie.__webglTexture),nt(j,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)pt(q.__webglFramebuffer[Q],R,M,i.COLOR_ATTACHMENT0,j,Q);else pt(q.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,j,0);T(M)?w(j):M.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&jt(R)}function k(R){let M=R.textures;for(let q=0,ie=M.length;q<ie;q++){let ee=M[q];if(T(ee)&&ee.mipmapsAutoUpdate===!0){let ue=C(R),fe=n.get(ee).__webglTexture;t.bindTexture(ue,fe),w(ue),t.unbindTexture()}}}let Pn=[];function wt(R){if(R.samples>0){if(de(R)===!1){let M=R.textures,q=R.width,ie=R.height,ee=i.COLOR_BUFFER_BIT,ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(R),j=M.length>1;if(j)for(let he=0;he<M.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let he=0;he<M.length;he++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let Te=n.get(M[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,q,ie,0,0,q,ie,ee,i.NEAREST),c===!0&&(Pn.length=0,Pn.push(i.COLOR_ATTACHMENT0+he),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Pn.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let he=0;he<M.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,fe.__webglColorRenderbuffer[he]);let Te=n.get(M[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,Te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function At(R){return Math.min(s.maxSamples,R.samples)}function de(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Bt(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Ue(R,M){let q=R.colorSpace,ie=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==ss&&q!==Si&&(et.getTransfer(q)===ot?(ie!==Cn||ee!==En)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",q)),M}function ke(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=_e,this.resetTextureUnits=W,this.getTextureUnits=ne,this.setTextureUnits=te,this.setTexture2D=oe,this.setTexture2DArray=le,this.setTexture3D=be,this.setTextureCube=ae,this.rebindTextures=un,this.setupRenderTarget=Rn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=de,this.dispose=L}function cx(i,e){function t(n,s=Si){let r,a=et.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===so)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ro)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nc)return i.BYTE;if(n===ic)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===io)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===$t)return i.HALF_FLOAT;if(n===ac)return i.ALPHA;if(n===oc)return i.RGB;if(n===Cn)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===ai)return i.DEPTH_STENCIL;if(n===lc)return i.RED;if(n===ao)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===oo)return i.RG_INTEGER;if(n===lo)return i.RGBA_INTEGER;if(n===Pr||n===Ir||n===Lr||n===Dr)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===co||n===uo||n===ho||n===fo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===po||n===mo||n===go||n===xo||n===_o||n===Nr||n===vo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===po||n===mo)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===go)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xo)return r.COMPRESSED_R11_EAC;if(n===_o)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Nr)return r.COMPRESSED_RG11_EAC;if(n===vo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yo||n===Mo||n===So||n===bo||n===To||n===wo||n===Ao||n===Eo||n===Co||n===Ro||n===Po||n===Io||n===Lo||n===Do)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===So)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===To)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ao)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Co)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ro)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Po)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Io)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Do)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===No||n===Uo||n===Fo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===No)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oo||n===Bo||n===Ur||n===zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hx=`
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

}`,Dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new st({vertexShader:ux,fragmentShader:hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nc=class extends si{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,u=null,h=null,f=null,d=null,x=null,p=null,v=typeof XRWebGLBinding<"u",g=new Dc,o={},_=t.getContextAttributes(),T=null,w=null,C=[],y=[],m=new We,S=null,U=null,E=new sn;E.viewport=new St;let P=new sn;P.viewport=new St;let O=[E,P],N=new eo,A=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let oe=C[J];return oe===void 0&&(oe=new Os,C[J]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(J){let oe=C[J];return oe===void 0&&(oe=new Os,C[J]=oe),oe.getGripSpace()},this.getHand=function(J){let oe=C[J];return oe===void 0&&(oe=new Os,C[J]=oe),oe.getHandSpace()};function I(J){let oe=y.indexOf(J.inputSource);if(oe===-1)return;let le=C[oe];le!==void 0&&(le.update(J.inputSource,J.frame,u||a),le.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",G);for(let J=0;J<C.length;J++){let oe=y[J];oe!==null&&(y[J]=null,C[J].disconnect(oe))}A=null,L=null,g.reset();for(let J in o)delete o[J];if(e.setRenderTarget(T),x=null,d=null,f=null,s=null,w=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),U!==null){let J=U.camera;J.fov=U.fov,J.zoom=U.zoom,J.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){l=J,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return d!==null?d:x},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",B),s.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,be=null,ae=null;_.depth&&(ae=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=_.stencil?ai:ii,be=_.stencil?us:Jn);let Pe={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Pe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new kt(d.textureWidth,d.textureHeight,{format:Cn,type:En,depthTexture:new yi(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let le={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),w=new kt(x.framebufferWidth,x.framebufferHeight,{format:Cn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await s.requestReferenceSpace(l),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(J){for(let oe=0;oe<J.removed.length;oe++){let le=J.removed[oe],be=y.indexOf(le);be>=0&&(y[be]=null,C[be].disconnect(le))}for(let oe=0;oe<J.added.length;oe++){let le=J.added[oe],be=y.indexOf(le);if(be===-1){for(let Pe=0;Pe<C.length;Pe++)if(Pe>=y.length){y.push(le),be=Pe;break}else if(y[Pe]===null){y[Pe]=le,be=Pe;break}if(be===-1)break}let ae=C[be];ae&&ae.connect(le)}}function V(J,oe){oe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(oe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let oe=J.near,le=J.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(le=g.depthFar)),N.near=P.near=E.near=oe,N.far=P.far=E.far=le,(A!==N.near||L!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),A=N.near,L=N.far),N.layers.mask=J.layers.mask|6,E.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let be=J.parent,ae=N.cameras;V(N,be);for(let Pe=0;Pe<ae.length;Pe++)V(ae[Pe],be);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),U===null&&J.isPerspectiveCamera&&(U={camera:J,fov:J.fov,zoom:J.zoom}),W(J,N,be)};function W(J,oe,le){le===null?J.matrix.copy(oe.matrixWorld):(J.matrix.copy(le.matrixWorld),J.matrix.invert(),J.matrix.multiply(oe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(oe.projectionMatrix),J.projectionMatrixInverse.copy(oe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Da*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&x===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(J){return o[J]};let ne=null;function te(J,oe){if(h=oe.getViewerPose(u||a),p=oe,h!==null){let le=h.views;x!==null&&(e.setRenderTargetFramebuffer(w,x.framebuffer),e.setRenderTarget(w));let be=!1;le.length!==N.cameras.length&&(N.cameras.length=0,be=!0);for(let De=0;De<le.length;De++){let nt=le[De],ct=null;if(x!==null)ct=x.getViewport(nt);else{let It=f.getViewSubImage(d,nt);ct=It.viewport,De===0&&(e.setRenderTargetTextures(w,It.colorTexture,It.depthStencilTexture),e.setRenderTarget(w))}let Ye=O[De];Ye===void 0&&(Ye=new sn,Ye.layers.enable(De),Ye.viewport=new St,O[De]=Ye),Ye.matrix.fromArray(nt.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(nt.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(ct.x,ct.y,ct.width,ct.height),De===0&&(N.matrix.copy(Ye.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),be===!0&&N.cameras.push(Ye)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let De=f.getDepthInformation(le[0]);De&&De.isValid&&De.texture&&g.init(De,s.renderState)}if(ae&&ae.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let De=0;De<le.length;De++){let nt=le[De].camera;if(nt){let ct=o[nt];ct||(ct=new yr,o[nt]=ct);let Ye=f.getCameraImage(nt);ct.sourceTexture=Ye}}}}for(let le=0;le<C.length;le++){let be=y[le],ae=C[le];be!==null&&ae!==void 0&&ae.update(be,oe,u||a)}ne&&ne(J,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),p=null}let _e=new Jh;_e.setAnimationLoop(te),this.setAnimationLoop=function(J){ne=J},this.dispose=function(){}}},dx=new rt,rd=new ze;rd.set(-1,0,0,0,1,0,0,0,1);function fx(i,e){function t(g,o){g.matrixAutoUpdate===!0&&g.updateMatrix(),o.value.copy(g.matrix)}function n(g,o){o.color.getRGB(g.fogColor.value,mc(i)),o.isFog?(g.fogNear.value=o.near,g.fogFar.value=o.far):o.isFogExp2&&(g.fogDensity.value=o.density)}function s(g,o,_,T,w){o.isNodeMaterial?o.uniformsNeedUpdate=!1:o.isMeshBasicMaterial?r(g,o):o.isMeshLambertMaterial?(r(g,o),o.envMap&&(g.envMapIntensity.value=o.envMapIntensity)):o.isMeshToonMaterial?(r(g,o),f(g,o)):o.isMeshPhongMaterial?(r(g,o),h(g,o),o.envMap&&(g.envMapIntensity.value=o.envMapIntensity)):o.isMeshStandardMaterial?(r(g,o),d(g,o),o.isMeshPhysicalMaterial&&x(g,o,w)):o.isMeshMatcapMaterial?(r(g,o),p(g,o)):o.isMeshDepthMaterial?r(g,o):o.isMeshDistanceMaterial?(r(g,o),v(g,o)):o.isMeshNormalMaterial?r(g,o):o.isLineBasicMaterial?(a(g,o),o.isLineDashedMaterial&&l(g,o)):o.isPointsMaterial?c(g,o,_,T):o.isSpriteMaterial?u(g,o):o.isShadowMaterial?(g.color.value.copy(o.color),g.opacity.value=o.opacity):o.isShaderMaterial&&(o.uniformsNeedUpdate=!1)}function r(g,o){g.opacity.value=o.opacity,o.color&&g.diffuse.value.copy(o.color),o.emissive&&g.emissive.value.copy(o.emissive).multiplyScalar(o.emissiveIntensity),o.map&&(g.map.value=o.map,t(o.map,g.mapTransform)),o.alphaMap&&(g.alphaMap.value=o.alphaMap,t(o.alphaMap,g.alphaMapTransform)),o.bumpMap&&(g.bumpMap.value=o.bumpMap,t(o.bumpMap,g.bumpMapTransform),g.bumpScale.value=o.bumpScale,o.side===Jt&&(g.bumpScale.value*=-1)),o.normalMap&&(g.normalMap.value=o.normalMap,t(o.normalMap,g.normalMapTransform),g.normalScale.value.copy(o.normalScale),o.side===Jt&&g.normalScale.value.negate()),o.displacementMap&&(g.displacementMap.value=o.displacementMap,t(o.displacementMap,g.displacementMapTransform),g.displacementScale.value=o.displacementScale,g.displacementBias.value=o.displacementBias),o.emissiveMap&&(g.emissiveMap.value=o.emissiveMap,t(o.emissiveMap,g.emissiveMapTransform)),o.specularMap&&(g.specularMap.value=o.specularMap,t(o.specularMap,g.specularMapTransform)),o.alphaTest>0&&(g.alphaTest.value=o.alphaTest);let _=e.get(o),T=_.envMap,w=_.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(dx.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(rd),g.reflectivity.value=o.reflectivity,g.ior.value=o.ior,g.refractionRatio.value=o.refractionRatio),o.lightMap&&(g.lightMap.value=o.lightMap,g.lightMapIntensity.value=o.lightMapIntensity,t(o.lightMap,g.lightMapTransform)),o.aoMap&&(g.aoMap.value=o.aoMap,g.aoMapIntensity.value=o.aoMapIntensity,t(o.aoMap,g.aoMapTransform))}function a(g,o){g.diffuse.value.copy(o.color),g.opacity.value=o.opacity,o.map&&(g.map.value=o.map,t(o.map,g.mapTransform))}function l(g,o){g.dashSize.value=o.dashSize,g.totalSize.value=o.dashSize+o.gapSize,g.scale.value=o.scale}function c(g,o,_,T){g.diffuse.value.copy(o.color),g.opacity.value=o.opacity,g.size.value=o.size*_,g.scale.value=T*.5,o.map&&(g.map.value=o.map,t(o.map,g.uvTransform)),o.alphaMap&&(g.alphaMap.value=o.alphaMap,t(o.alphaMap,g.alphaMapTransform)),o.alphaTest>0&&(g.alphaTest.value=o.alphaTest)}function u(g,o){g.diffuse.value.copy(o.color),g.opacity.value=o.opacity,g.rotation.value=o.rotation,o.map&&(g.map.value=o.map,t(o.map,g.mapTransform)),o.alphaMap&&(g.alphaMap.value=o.alphaMap,t(o.alphaMap,g.alphaMapTransform)),o.alphaTest>0&&(g.alphaTest.value=o.alphaTest)}function h(g,o){g.specular.value.copy(o.specular),g.shininess.value=Math.max(o.shininess,1e-4)}function f(g,o){o.gradientMap&&(g.gradientMap.value=o.gradientMap)}function d(g,o){g.metalness.value=o.metalness,o.metalnessMap&&(g.metalnessMap.value=o.metalnessMap,t(o.metalnessMap,g.metalnessMapTransform)),g.roughness.value=o.roughness,o.roughnessMap&&(g.roughnessMap.value=o.roughnessMap,t(o.roughnessMap,g.roughnessMapTransform)),o.envMap&&(g.envMapIntensity.value=o.envMapIntensity)}function x(g,o,_){g.ior.value=o.ior,o.diffuseRoughness>0&&(g.diffuseRoughness.value=o.diffuseRoughness,o.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=o.diffuseRoughnessMap,t(o.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),o.sheen>0&&(g.sheenColor.value.copy(o.sheenColor).multiplyScalar(o.sheen),g.sheenRoughness.value=o.sheenRoughness,o.sheenColorMap&&(g.sheenColorMap.value=o.sheenColorMap,t(o.sheenColorMap,g.sheenColorMapTransform)),o.sheenRoughnessMap&&(g.sheenRoughnessMap.value=o.sheenRoughnessMap,t(o.sheenRoughnessMap,g.sheenRoughnessMapTransform))),o.clearcoat>0&&(g.clearcoat.value=o.clearcoat,g.clearcoatRoughness.value=o.clearcoatRoughness,o.clearcoatMap&&(g.clearcoatMap.value=o.clearcoatMap,t(o.clearcoatMap,g.clearcoatMapTransform)),o.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=o.clearcoatRoughnessMap,t(o.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),o.clearcoatNormalMap&&(g.clearcoatNormalMap.value=o.clearcoatNormalMap,t(o.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(o.clearcoatNormalScale),o.side===Jt&&g.clearcoatNormalScale.value.negate())),o.dispersion>0&&(g.dispersion.value=o.dispersion),o.retroreflectivity>0&&(g.retroreflectivity.value=o.retroreflectivity),o.iridescence>0&&(g.iridescence.value=o.iridescence,g.iridescenceIOR.value=o.iridescenceIOR,g.iridescenceThicknessMinimum.value=o.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=o.iridescenceThicknessMaximum,o.iridescenceMap&&(g.iridescenceMap.value=o.iridescenceMap,t(o.iridescenceMap,g.iridescenceMapTransform)),o.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=o.iridescenceThicknessMap,t(o.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),o.transmission>0&&(g.transmission.value=o.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),o.transmissionMap&&(g.transmissionMap.value=o.transmissionMap,t(o.transmissionMap,g.transmissionMapTransform)),g.thickness.value=o.thickness,o.thicknessMap&&(g.thicknessMap.value=o.thicknessMap,t(o.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=o.attenuationDistance,g.attenuationColor.value.copy(o.attenuationColor)),o.anisotropy>0&&(g.anisotropyVector.value.set(o.anisotropy*Math.cos(o.anisotropyRotation),o.anisotropy*Math.sin(o.anisotropyRotation)),o.anisotropyMap&&(g.anisotropyMap.value=o.anisotropyMap,t(o.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=o.specularIntensity,g.specularColor.value.copy(o.specularColor),o.specularColorMap&&(g.specularColorMap.value=o.specularColorMap,t(o.specularColorMap,g.specularColorMapTransform)),o.specularIntensityMap&&(g.specularIntensityMap.value=o.specularIntensityMap,t(o.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,o){o.matcap&&(g.matcap.value=o.matcap)}function v(g,o){let _=e.get(o).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function px(i,e,t,n){let s={},r={};function a(_,T){let w=T.program;n.uniformBlockBinding(_,w,s[_.id])}function l(_,T){let w=s[_.id];w===void 0&&(p(_),w=c(_),s[_.id]=w,_.addEventListener("dispose",g));let C=T.program;n.updateUBOMapping(_,C);let y=e.render.frame;r[_.id]!==y&&(u(_),r[_.id]=y)}function c(_){let T=i.createBuffer(),w=_.__size,C=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,C),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function u(_){let T=s[_.id],w=_.uniforms,C=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let y=0,m=w.length;y<m;y++){let S=w[y];if(Array.isArray(S))for(let U=0,E=S.length;U<E;U++)h(S[U],y,U,C);else h(S,y,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,T,w,C){if(d(_,T,w,C)===!0){let y=_.__offset,m=_.value;if(Array.isArray(m)){let S=0;for(let U=0;U<m.length;U++){let E=m[U],P=v(E,!0);f(E,_.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function f(_,T,w){typeof _=="number"||typeof _=="boolean"?T[w]=_:_.isMatrix3?(T[w]=_.elements[0],T[w+1]=_.elements[1],T[w+2]=_.elements[2],T[w+3]=0,T[w+4]=_.elements[3],T[w+5]=_.elements[4],T[w+6]=_.elements[5],T[w+7]=0,T[w+8]=_.elements[6],T[w+9]=_.elements[7],T[w+10]=_.elements[8],T[w+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-w),w):_.toArray(T,w)}function d(_,T,w,C){let y=_.value,m=T+"_"+w;if(Array.isArray(y)){C[m]===void 0&&(C[m]=[]);let S=C[m],U=!1;for(let E=0;E<y.length;E++)x(y[E],S,E)===!0&&(U=!0);return U}return x(y,C,m)}function x(_,T,w){if(T[w]===void 0)return typeof _=="number"||typeof _=="boolean"?T[w]=_:ArrayBuffer.isView(_)?T[w]=_.slice():T[w]=_.clone(),!0;{let C=T[w];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return T[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function p(_){let T=_.uniforms,w=0,C=16;for(let m=0,S=T.length;m<S;m++){let U=Array.isArray(T[m])?T[m]:[T[m]];for(let E=0,P=U.length;E<P;E++){let O=U[E],N=Array.isArray(O.value)?O.value:[O.value],A=Array.isArray(T[m])||Array.isArray(O.value),L=w;for(let B=0,G=N.length;B<G;B++){let V=N[B],W=v(V,A),ne=w%C,te=ne%W.boundary,_e=ne+te;w+=te,_e!==0&&C-_e<W.storage&&(w+=C-_e),B===0&&(L=w),w+=W.storage}let I=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new I((w-L)/Float32Array.BYTES_PER_ELEMENT),O.__offset=L}}let y=w%C;return y>0&&(w+=C-y),_.__size=w,_.__cache={},this}function v(_,T){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(_){let T=_.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function o(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:l,dispose:o}}var mx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function gx(){return oi===null&&(oi=new Ui(mx,16,16,Wi,$t),oi.name="DFG_LUT",oi.minFilter=Ct,oi.magFilter=Ct,oi.wrapS=Ln,oi.wrapT=Ln,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var qo=class{constructor(e={}){let{canvas:t=yh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:x=En}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=x,g=new Set([lo,oo,ao]),o=new Set([En,Jn,Vs,us,so,ro]),_=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,y=null,m=[],S=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,O=null,N=null,A=null,L=null;this._outputColorSpace=Zt;let I=0,B=0,G=null,V=-1,W=null,ne=new St,te=new St,_e=null,J=new Ge(0),oe=0,le=t.width,be=t.height,ae=1,Pe=null,lt=null,De=new St(0,0,le,be),nt=new St(0,0,le,be),ct=!1,Ye=new as,It=new Oa,ft=!1,xn=!1,pt=new rt,Yt=new X,Lt=new St,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},un=!1;function Rn(){return G===null?ae:1}let k=n;function Pn(b,z){return t.getContext(b,z)}let wt,At,de,Bt,Ue,ke,R,M,q,ie,ee,ue,fe,j,Q,he,Te,F,K,se,ce,xe,ve;try{let b={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ye,!1),k===null){let z="webgl2";if(k=Pn(z,b),k===null)throw Pn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(b){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Oe("WebGLRenderer: "+b.message),b}function Fe(){wt=new E0(k),wt.init(),ce=new cx(k,wt),At=new g0(k,wt,e,ce),de=new ox(k,wt),At.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),N=k.createFramebuffer(),A=k.createFramebuffer(),L=k.createFramebuffer(),Bt=new P0(k),Ue=new Yg,ke=new lx(k,wt,de,Ue,At,ce,Bt),R=new A0(E),M=new Rf(k),xe=new p0(k,M),q=new C0(k,M,Bt,xe),ie=new L0(k,q,M,xe,Bt),F=new I0(k,At,ke),Q=new x0(Ue),ee=new qg(E,R,wt,At,xe,Q),ue=new fx(E,Ue),fe=new Jg,j=new tx(wt),Te=new f0(E,R,de,ie,p,c),he=new ax(E,ie,At),ve=new px(k,Bt,At,de),K=new m0(k,wt,Bt),se=new R0(k,wt,Bt),Bt.programs=ee.programs,E.capabilities=At,E.extensions=wt,E.properties=Ue,E.renderLists=fe,E.shadowMap=he,E.state=de,E.info=Bt}v!==En&&(U=new N0(v,t.width,t.height,l,s,r));let re=new Nc(E,k);this.xr=re,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let b=wt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=wt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(b){b===void 0||b===ae||(ae=b,this.setSize(le,be,!1))},this.getSize=function(b){return b.set(le,be)},this.setSize=function(b,z,$=!0){if(re.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}le=b,be=z,t.width=Math.floor(b*ae),t.height=Math.floor(z*ae),$===!0&&(t.style.width=b+"px",t.style.height=z+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(le*ae,be*ae).floor()},this.setDrawingBufferSize=function(b,z,$){le=b,be=z,ae=$,t.width=Math.floor(b*$),t.height=Math.floor(z*$),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.setEffects=function(b){if(v===En){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let z=0;z<b.length;z++)if(b[z].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ne)},this.getViewport=function(b){return b.copy(De)},this.setViewport=function(b,z,$,Y){b.isVector4?De.set(b.x,b.y,b.z,b.w):De.set(b,z,$,Y),de.viewport(ne.copy(De).multiplyScalar(Rn()).round())},this.getScissor=function(b){return b.copy(nt)},this.setScissor=function(b,z,$,Y){b.isVector4?nt.set(b.x,b.y,b.z,b.w):nt.set(b,z,$,Y),de.scissor(te.copy(nt).multiplyScalar(Rn()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(b){de.setScissorTest(ct=b)},this.setOpaqueSort=function(b){Pe=b},this.setTransparentSort=function(b){lt=b},this.getClearColor=function(b){return b.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,$=!0){let Y=0;if(b){let Z=!1;if(G!==null){let pe=G.texture.format;Z=g.has(pe)}if(Z){let pe=G.texture.type,we=o.has(pe),me=Te.getClearColor(),Se=Te.getClearAlpha(),Le=me.r,Be=me.g,Qe=me.b;we?(_[0]=Le,_[1]=Be,_[2]=Qe,_[3]=Se,k.clearBufferuiv(k.COLOR,0,_)):(T[0]=Le,T[1]=Be,T[2]=Qe,T[3]=Se,k.clearBufferiv(k.COLOR,0,T))}else Y|=k.COLOR_BUFFER_BIT}z&&(Y|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),U!==null&&U.dispose(),Te.dispose(),fe.dispose(),j.dispose(),ke.dispose(),Ue.dispose(),R.dispose(),ie.dispose(),q.dispose(),xe.dispose(),ve.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",nu),re.removeEventListener("sessionend",iu),$i.stop()};function qe(b){b.preventDefault(),fc("WebGLRenderer: Context Lost."),P=!0}function Ce(){fc("WebGLRenderer: Context Restored."),P=!1;let b=Bt.autoReset,z=he.enabled,$=he.autoUpdate,Y=he.needsUpdate,Z=he.type;Fe(),Bt.autoReset=b,he.enabled=z,he.autoUpdate=$,he.needsUpdate=Y,he.type=Z}function ye(b){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ze(b){let z=b.target;z.removeEventListener("dispose",Ze),Ut(z)}function Ut(b){Bn(b),Ue.remove(b)}function Bn(b){let z=Ue.get(b).programs;z!==void 0&&(z.forEach(function($){ee.releaseProgram($)}),(b.isShaderMaterial||b.isNodeMaterial)&&ee.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,$,Y,Z,pe){z===null&&(z=jt);let we=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,me=Fd(b,z,$,Y,Z);de.setMaterial(Y,we);let Se=$.index,Le=1;if(Y.wireframe===!0){if(Se=q.getWireframeAttribute($),Se===void 0)return;Le=2}let Be=$.drawRange,Qe=$.attributes.position,Ee=Be.start*Le,Ke=(Be.start+Be.count)*Le;pe!==null&&(Ee=Math.max(Ee,pe.start*Le),Ke=Math.min(Ke,(pe.start+pe.count)*Le)),Se!==null?(Ee=Math.max(Ee,0),Ke=Math.min(Ke,Se.count)):Qe!=null&&(Ee=Math.max(Ee,0),Ke=Math.min(Ke,Qe.count));let Rt=Ke-Ee;if(Rt<0||Rt===1/0)return;xe.setup(Z,Y,me,$,Se);let mt,ut=K;if(Se!==null&&(mt=M.get(Se),ut=se,ut.setIndex(mt)),Z.isMesh)Y.wireframe===!0?(de.setLineWidth(Y.wireframeLinewidth*Rn()),ut.setMode(k.LINES)):ut.setMode(k.TRIANGLES);else if(Z.isLine){let Qt=Y.linewidth;Qt===void 0&&(Qt=1),de.setLineWidth(Qt*Rn()),Z.isLineSegments?ut.setMode(k.LINES):Z.isLineLoop?ut.setMode(k.LINE_LOOP):ut.setMode(k.LINE_STRIP)}else Z.isPoints?ut.setMode(k.POINTS):Z.isSprite&&ut.setMode(k.TRIANGLES);if(Z.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))ut.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Qt=Z._multiDrawStarts,Ae=Z._multiDrawCounts,hn=Z._multiDrawCount,at=Se?M.get(Se).bytesPerElement:1,Ki=Ue.get(Y).currentProgram.getUniforms();for(let en=0;en<hn;en++)Ki.setValue(k,"_gl_DrawID",en),ut.render(Qt[en]/at,Ae[en])}else if(Z.isInstancedMesh)ut.renderInstances(Ee,Rt,Z.count);else if($.isInstancedBufferGeometry){let Qt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ae=Math.min($.instanceCount,Qt);ut.renderInstances(Ee,Rt,Ae)}else ut.render(Ee,Rt)};function tu(b,z,$,Y){O!==null&&b.isNodeMaterial&&O.setObject(Y,b),ft===!0&&Q.setState(b,$,!1),b.transparent===!0&&b.side===Gt&&b.forceSinglePass===!1?(b.side=Jt,b.needsUpdate=!0,tr(b,z,Y),b.side=Yn,b.needsUpdate=!0,tr(b,z,Y),b.side=Gt):tr(b,z,Y)}this.compile=function(b,z,$=null){$===null&&($=b),O!==null&&O.renderStart(b,z,$),y=j.get($),y.init(z),S.push(y),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),b!==$&&b.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),y.setupLights(),O!==null&&O.updateLights(y.state.lightsArray),xn=this.localClippingEnabled,ft=Q.init(this.clippingPlanes,xn),ft===!0&&Q.setGlobalState(this.clippingPlanes,z),O!==null&&he.render(y.state.shadowsArray,$,z);let Y=new Set;return b.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let pe=Z.material;if(pe)if(Array.isArray(pe))for(let we=0;we<pe.length;we++){let me=pe[we];tu(me,$,z,Z),Y.add(me)}else tu(pe,$,z,Z),Y.add(pe)}),y=S.pop(),O!==null&&O.renderEnd(),Y},this.compileAsync=function(b,z,$=null){let Y=this.compile(b,z,$);return new Promise(Z=>{function pe(){if(Y.forEach(function(we){let Se=Ue.get(we).currentProgram;(Se===void 0||Se.isReady())&&Y.delete(we)}),Y.size===0){Z(b);return}setTimeout(pe,10)}wt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let cl=null;function Nd(b){cl&&cl(b)}function nu(){$i.stop()}function iu(){$i.start()}let $i=new Jh;$i.setAnimationLoop(Nd),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(b){cl=b,re.setAnimationLoop(b),b===null?$i.stop():$i.start()},re.addEventListener("sessionstart",nu),re.addEventListener("sessionend",iu),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(b,z);let $=re.enabled===!0&&re.isPresenting===!0,Y=U!==null&&(G===null||$)&&U.begin(E,G);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(z),z=re.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,z,G),y=j.get(b,S.length),y.init(z),y.state.textureUnits=ke.getTextureUnits(),S.push(y),pt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?It.setFromArrayCamera(z):Ye.setFromProjectionMatrix(pt,Dn,z.reversedDepth),xn=this.localClippingEnabled,ft=Q.init(this.clippingPlanes,xn),C=fe.get(b,m.length),C.init(),m.push(C),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let we=E.xr.getDepthSensingMesh();we!==null&&ul(we,z,-1/0,E.sortObjects)}ul(b,z,0,E.sortObjects),C.finish(),O!==null&&O.updateLights(y.state.lightsArray),E.sortObjects===!0&&C.sort(Pe,lt),un=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,un&&Te.addToRenderList(C,b),this.info.autoReset===!0&&this.info.reset(),ft===!0&&Q.beginShadows();let Z=y.state.shadowsArray;if(he.render(Z,b,z),ft===!0&&Q.endShadows(),(Y&&U.hasRenderPass())===!1){let we=C.opaque,me=C.transmissive;if(y.setupLights(),z.isArrayCamera){let Se=z.cameras;if(me.length>0)for(let Le=0,Be=Se.length;Le<Be;Le++){let Qe=Se[Le];ru(we,me,b,Qe)}un&&Te.render(b);for(let Le=0,Be=Se.length;Le<Be;Le++){let Qe=Se[Le];su(C,b,Qe,Qe.viewport)}}else me.length>0&&ru(we,me,b,z),un&&Te.render(b),su(C,b,z)}G!==null&&B===0&&(ke.updateMultisampleRenderTarget(G),ke.updateRenderTargetMipmap(G)),Y&&U.end(E),b.isScene===!0&&b.onAfterRender(E,b,z),xe.resetDefaultState(),V=-1,W=null,S.pop(),S.length>0?(y=S[S.length-1],ke.setTextureUnits(y.state.textureUnits),ft===!0&&Q.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,m.pop(),m.length>0?C=m[m.length-1]:C=null,O!==null&&O.renderEnd()};function ul(b,z,$,Y){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)y.pushLight(b),b.castShadow&&y.pushShadow(b);else if(b.isSprite){let we=z.isArrayCamera?It:Ye;if(!b.frustumCulled||b.intersectsFrustum(we)){Y&&Lt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(pt);let me=ie.update(b),Se=b.material;Se.visible&&C.push(b,me,Se,$,Lt.z,null,z)}}else if(b.isMesh||b.isLine||b.isPoints){let we=z.isArrayCamera?It:Ye;if(!b.frustumCulled||b.intersectsFrustum(we)){let me=ie.update(b),Se=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Lt.copy(b.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Lt.copy(me.boundingSphere.center)),Lt.applyMatrix4(b.matrixWorld).applyMatrix4(pt)),Array.isArray(Se)){let Le=me.groups;for(let Be=0,Qe=Le.length;Be<Qe;Be++){let Ee=Le[Be],Ke=Se[Ee.materialIndex];Ke&&Ke.visible&&C.push(b,me,Ke,$,Lt.z,Ee,z)}}else Se.visible&&C.push(b,me,Se,$,Lt.z,null,z)}}}let pe=b.children;for(let we=0,me=pe.length;we<me;we++)ul(pe[we],z,$,Y)}function su(b,z,$,Y){let{opaque:Z,transmissive:pe,transparent:we}=b;y.setupLightsView($),ft===!0&&Q.setGlobalState(E.clippingPlanes,$),Y&&de.viewport(ne.copy(Y)),Z.length>0&&qr(Z,z,$),pe.length>0&&qr(pe,z,$),we.length>0&&qr(we,z,$),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function ru(b,z,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Y.id]===void 0){let Ee=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Y.id]=new kt(1,1,{generateMipmaps:!0,type:Ee?$t:En,minFilter:Zn,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let pe=y.state.transmissionRenderTarget[Y.id],we=Y.viewport||ne;pe.setSize(we.z*E.transmissionResolutionScale,we.w*E.transmissionResolutionScale);let me=E.getRenderTarget(),Se=E.getActiveCubeFace(),Le=E.getActiveMipmapLevel();E.setRenderTarget(pe),E.getClearColor(J),oe=E.getClearAlpha(),oe<1&&E.setClearColor(16777215,.5),E.clear(),un&&Te.render($);let Be=E.toneMapping;E.toneMapping=Un;let Qe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),y.setupLightsView(Y),ft===!0&&Q.setGlobalState(E.clippingPlanes,Y),qr(b,$,Y),ke.updateMultisampleRenderTarget(pe),ke.updateRenderTargetMipmap(pe),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Ke=0,Rt=z.length;Ke<Rt;Ke++){let mt=z[Ke],{object:ut,geometry:Qt,material:Ae,group:hn}=mt;if(Ae.side===Gt&&ut.layers.test(Y.layers)){let at=Ae.side;Ae.side=Jt,Ae.needsUpdate=!0,au(ut,$,Y,Qt,Ae,hn),Ae.side=at,Ae.needsUpdate=!0,Ee=!0}}Ee===!0&&(ke.updateMultisampleRenderTarget(pe),ke.updateRenderTargetMipmap(pe))}E.setRenderTarget(me,Se,Le),E.setClearColor(J,oe),Qe!==void 0&&(Y.viewport=Qe),E.toneMapping=Be}function qr(b,z,$){let Y=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,pe=b.length;Z<pe;Z++){let we=b[Z],{object:me,geometry:Se,group:Le}=we,Be=we.material;Be.allowOverride===!0&&Y!==null&&(Be=Y),me.layers.test($.layers)&&au(me,z,$,Se,Be,Le)}}function au(b,z,$,Y,Z,pe){O!==null&&Z.isNodeMaterial&&O.setObject(b,Z),b.onBeforeRender(E,z,$,Y,Z,pe),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Z.onBeforeRender(E,z,$,Y,b,pe),Z.transparent===!0&&Z.side===Gt&&Z.forceSinglePass===!1?(Z.side=Jt,Z.needsUpdate=!0,E.renderBufferDirect($,z,Y,Z,b,pe),Z.side=Yn,Z.needsUpdate=!0,E.renderBufferDirect($,z,Y,Z,b,pe),Z.side=Gt):E.renderBufferDirect($,z,Y,Z,b,pe),b.onAfterRender(E,z,$,Y,Z,pe)}function ou(b){let z=0;for(let $ of b)$.texture!==null&&z++;return z}function tr(b,z,$){z.isScene!==!0&&(z=jt);let Y=Ue.get(b),Z=y.state.lights,pe=y.state.shadowsArray,we=Z.state.version,me=ee.getParameters(b,Z.state,pe,z,$,y.state.lightProbeGridArray),Se=ee.getProgramCacheKey(me),Le=Y.programs;Y.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let Be=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Y.envMap=R.get(b.envMap||Y.environment,Be),Y.envMapRotation=Y.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,Le===void 0&&(b.addEventListener("dispose",Ze),Le=new Map,Y.programs=Le,Y.programVariants=new Map);let Qe=Le.get(Se);if(Qe!==void 0){if(Y.currentProgram===Qe&&Y.lightsStateVersion===we)return cu(b,me),Qe}else me.uniforms=ee.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,$,me),b.onBeforeCompile(me,E),Qe=ee.acquireProgram(me,Se),Le.set(Se,Qe),Y.uniforms=me.uniforms;let Ee=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ee.clippingPlanes=Q.uniform),cu(b,me),Y.needsLights=Bd(b),Y.lightsStateVersion=we,Y.needsLights&&(Ee.ambientLightColor.value=Z.state.ambient,Ee.sunLights.value=Z.state.sun,Ee.sunLightShadows.value=Z.state.sunShadow,Ee.directionalLights.value=Z.state.directional,Ee.directionalLightShadows.value=Z.state.directionalShadow,Ee.spotLights.value=Z.state.spot,Ee.spotLightShadows.value=Z.state.spotShadow,Ee.rectAreaLights.value=Z.state.rectArea,Ee.ltc_1.value=Z.state.rectAreaLTC1,Ee.ltc_2.value=Z.state.rectAreaLTC2,Ee.pointLights.value=Z.state.point,Ee.pointLightShadows.value=Z.state.pointShadow,Ee.hemisphereLights.value=Z.state.hemi,Ee.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ee.sunShadowCascade.value=Z.state.sunShadowCascade,Ee.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ee.spotLightMatrix.value=Z.state.spotLightMatrix,Ee.spotLightMap.value=Z.state.spotLightMap,Ee.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=ou(y.state.lightProbeGridArray),Y.currentProgram=Qe,Y.uniformsList=null,Qe}function Ud(b,z,$,Y,Z){let pe=Ue.get(b),we=pe.currentProgram.id+","+Y+","+Z,me=pe.programVariants.get(we);return me===void 0?(me=tr(b,z,$),pe.programVariants.set(we,me)):(pe.currentProgram=me,pe.uniformsList=null,pe.outputColorSpace=Y,pe.toneMapping=Z),me}function lu(b){if(b.uniformsList===null){let z=b.currentProgram.getUniforms();b.uniformsList=Hs.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function cu(b,z){let $=Ue.get(b);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Fd(b,z,$,Y,Z){z.isScene!==!0&&(z=jt),ke.resetTextureUnits();let pe=z.fog,we=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,me=G===null?E.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:et.workingColorSpace,Se=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Le=R.get(Y.envMap||we,Se),Be=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Qe=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ee=!!$.morphAttributes.position,Ke=!!$.morphAttributes.normal,Rt=!!$.morphAttributes.color,mt=Un;Y.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(mt=E.toneMapping);let ut=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Qt=ut!==void 0?ut.length:0,Ae=Ue.get(Y),hn=y.state.lights;if(ft===!0&&(xn===!0||b!==W)){let yt=b===W&&Y.id===V;Q.setState(Y,b,yt)}let at=!1,Ki=!1;Y.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==hn.state.version||Z.isBatchedMesh&&Ae.batching===!1||!Z.isBatchedMesh&&Ae.batching===!0||Z.isBatchedMesh&&Ae.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ae.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ae.instancing===!1||!Z.isInstancedMesh&&Ae.instancing===!0||Z.isSkinnedMesh&&Ae.skinning===!1||!Z.isSkinnedMesh&&Ae.skinning===!0||Z.isInstancedMesh&&Ae.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ae.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ae.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ae.instancingMorph===!1&&Z.morphTexture!==null||Ae.envMap!==Le||Y.fog===!0&&Ae.fog!==pe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Q.numPlanes||Ae.numIntersection!==Q.numIntersection)||Ae.vertexAlphas!==Be||Ae.vertexTangents!==Qe||Ae.morphTargets!==Ee||Ae.morphNormals!==Ke||Ae.morphColors!==Rt||Ae.morphTargetsCount!==Qt||Ae.numLightProbeGrids!==ou(y.state.lightProbeGridArray)?at=!0:(Ae.outputColorSpace!==me||Ae.toneMapping!==mt)&&(Ki=!0):(at=!0,Ae.__version=Y.version);let en=Ae.currentProgram;(at===!0||Ki===!0)&&(en=Ki===!0?Ud(Y,z,Z,me,mt):tr(Y,z,Z),O&&Y.isNodeMaterial&&O.onUpdateProgram(Y,en,Ae));let Yr=!1,Ei=!1,ji=!1,it=en.getUniforms(),qt=Ae.uniforms;if(de.useProgram(en.program)&&(Yr=!0,Ei=!0,ji=!0),Y.id!==V&&(V=Y.id,Ei=!0),Yr||W!==b){de.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),it.setValue(k,"projectionMatrix",b.projectionMatrix),it.setValue(k,"viewMatrix",b.matrixWorldInverse);let zt=it.map.cameraPosition;zt!==void 0&&zt.setValue(k,Yt.setFromMatrixPosition(b.matrixWorld)),At.logarithmicDepthBuffer&&it.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&it.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),W!==b&&(W=b,Ei=!0,ji=!0)}if(Ae.needsLights&&(hn.state.sunShadowMap.length>0&&it.setValue(k,"sunShadowMap",hn.state.sunShadowMap,ke),hn.state.directionalShadowMap.length>0&&it.setValue(k,"directionalShadowMap",hn.state.directionalShadowMap,ke),hn.state.spotShadowMap.length>0&&it.setValue(k,"spotShadowMap",hn.state.spotShadowMap,ke),hn.state.pointShadowMap.length>0&&it.setValue(k,"pointShadowMap",hn.state.pointShadowMap,ke)),Z.isSkinnedMesh){it.setOptional(k,Z,"bindMatrix"),it.setOptional(k,Z,"bindMatrixInverse");let yt=Z.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),it.setValue(k,"boneTexture",yt.boneTexture,ke))}Z.isBatchedMesh&&(it.setOptional(k,Z,"batchingTexture"),it.setValue(k,"batchingTexture",Z._matricesTexture,ke),it.setOptional(k,Z,"batchingIdTexture"),it.setValue(k,"batchingIdTexture",Z._indirectTexture,ke),it.setOptional(k,Z,"batchingColorTexture"),Z._colorsTexture!==null&&it.setValue(k,"batchingColorTexture",Z._colorsTexture,ke));let zn=$.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&F.update(Z,$,en),(Ei||Ae.receiveShadow!==Z.receiveShadow)&&(Ae.receiveShadow=Z.receiveShadow,it.setValue(k,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(qt.envMapIntensity.value=z.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=gx()),Ei){if(it.setValue(k,"toneMappingExposure",E.toneMappingExposure),Ae.needsLights&&Od(qt,ji),pe&&Y.fog===!0&&ue.refreshFogUniforms(qt,pe),ue.refreshMaterialUniforms(qt,Y,ae,be,y.state.transmissionRenderTarget[b.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let yt=w,zt=0;for(let Qn of y.state.lightProbeGridArray)Qn.texture!==null&&(yt.textures[zt]=Qn.texture,yt.min[zt]=Qn.boundingBox.min,yt.max[zt]=Qn.boundingBox.max,yt.resolution[zt]=Qn.resolution,yt.intensity[zt]=Qn.intensity,zt++);for(let Qn in yt)yt[Qn].length=zt;qt.probesSH.value=yt.textures,qt.probesMin.value=yt.min,qt.probesMax.value=yt.max,qt.probesResolution.value=yt.resolution,qt.probesIntensity.value=yt.intensity}Hs.upload(k,lu(Ae),qt,ke)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Hs.upload(k,lu(Ae),qt,ke),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&it.setValue(k,"center",Z.center),it.setValue(k,"modelViewMatrix",Z.modelViewMatrix),it.setValue(k,"normalMatrix",Z.normalMatrix),it.setValue(k,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let yt=Y.uniformsGroups;for(let zt=0,Qn=yt.length;zt<Qn;zt++){let hu=yt[zt];ve.update(hu,en),ve.bind(hu,en)}}return en}function Od(b,z){b.ambientLightColor.needsUpdate=z,b.sunLights.needsUpdate=z,b.sunLightShadows.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function Bd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(b,z,$){let Y=Ue.get(b);Y.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ue.get(b.texture).__webglTexture=z,Ue.get(b.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){let $=Ue.get(b);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,$=0){G=b,I=z,B=$;let Y=null,Z=!1,pe=!1;if(b){let me=Ue.get(b);if(me.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(k.FRAMEBUFFER,me.__webglFramebuffer),ne.copy(b.viewport),te.copy(b.scissor),_e=b.scissorTest,de.viewport(ne),de.scissor(te),de.setScissorTest(_e),V=-1;return}else if(me.__webglFramebuffer===void 0)ke.setupRenderTarget(b);else if(me.__hasExternalTextures)ke.rebindTextures(b,Ue.get(b.texture).__webglTexture,Ue.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Be=b.depthTexture;if(me.__boundDepthTexture!==Be){if(Be!==null&&Ue.has(Be)&&(b.width!==Be.image.width||b.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(b)}}let Se=b.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(pe=!0);let Le=Ue.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Le[z])?Y=Le[z][$]:Y=Le[z],Z=!0):b.samples>0&&ke.useMultisampledRTT(b)===!1?Y=Ue.get(b).__webglMultisampledFramebuffer:Array.isArray(Le)?Y=Le[$]:Y=Le,ne.copy(b.viewport),te.copy(b.scissor),_e=b.scissorTest}else ne.copy(De).multiplyScalar(ae).round(),te.copy(nt).multiplyScalar(ae).round(),_e=ct;if($!==0&&(Y=N),de.bindFramebuffer(k.FRAMEBUFFER,Y)&&de.drawBuffers(b,Y),de.viewport(ne),de.scissor(te),de.setScissorTest(_e),Z){let me=Ue.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,me.__webglTexture,$)}else if(pe){let me=z;for(let Se=0;Se<b.textures.length;Se++){let Le=Ue.get(b.textures[Se]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Se,Le.__webglTexture,$,me)}}else if(b!==null&&$!==0){let me=Ue.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,me.__webglTexture,$)}V=-1};function uu(b){let z=Ue.get(b);return(z.__readFormat!==b.format||z.__readType!==b.type)&&(z.__readFormat=b.format,z.__readType=b.type,z.__formatReadable=At.textureFormatReadable(b.format),z.__typeReadable=At.textureTypeReadable(b.type)),z}this.readRenderTargetPixels=function(b,z,$,Y,Z,pe,we,me=0){if(!(b&&b.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(Se=Se[we]),Array.isArray(Se)&&(Se=Se[0]),Se){let Le=de.getBoundFramebuffer(k.READ_FRAMEBUFFER);de.bindFramebuffer(k.READ_FRAMEBUFFER,Se);try{let Be=b.textures[me],Qe=Be.format,Ee=Be.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+me);let Ke=uu(Be);if(Ke.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-Y&&$>=0&&$<=b.height-Z&&k.readPixels(z,$,Y,Z,ce.convert(Qe),ce.convert(Ee),pe)}finally{de.bindFramebuffer(k.READ_FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(b,z,$,Y,Z,pe,we,me=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(Se=Se[we]),Array.isArray(Se)&&(Se=Se[0]),Se)if(z>=0&&z<=b.width-Y&&$>=0&&$<=b.height-Z){let Le=de.getBoundFramebuffer(k.READ_FRAMEBUFFER);de.bindFramebuffer(k.READ_FRAMEBUFFER,Se);let Be=b.textures[me],Qe=Be.format,Ee=Be.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+me);let Ke=uu(Be);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Rt),k.bufferData(k.PIXEL_PACK_BUFFER,pe.byteLength,k.STREAM_READ),k.readPixels(z,$,Y,Z,ce.convert(Qe),ce.convert(Ee),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(k.READ_FRAMEBUFFER,Le);let mt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Sh(k,mt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Rt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,pe),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Rt),k.deleteSync(mt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,$=0){let Y=Math.pow(2,-$),Z=Math.floor(b.image.width*Y),pe=Math.floor(b.image.height*Y),we=z!==null?z.x:0,me=z!==null?z.y:0;ke.setTexture2D(b,0),de.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,we,me,Z,pe),de.unbindTexture()},this.copyTextureToTexture=function(b,z,$=null,Y=null,Z=0,pe=0){let we,me,Se,Le,Be,Qe,Ee,Ke,Rt,mt=b.isCompressedTexture?b.mipmaps[pe]:b.image;if($!==null)we=$.max.x-$.min.x,me=$.max.y-$.min.y,Se=$.isBox3?$.max.z-$.min.z:1,Le=$.min.x,Be=$.min.y,Qe=$.isBox3?$.min.z:0;else{let it=Math.pow(2,-Z);we=Math.floor(b.width*it),me=Math.floor(b.height*it),b.isDataArrayTexture?Se=mt.depth:b.isData3DTexture?Se=Math.floor(mt.depth*it):Se=1,Le=0,Be=0,Qe=0}Y!==null?(Ee=Y.x,Ke=Y.y,Rt=Y.z):(Ee=0,Ke=0,Rt=0);let ut=ce.convert(z.format),Qt=ce.convert(z.type),Ae;z.isData3DTexture?(ke.setTexture3D(z,0),Ae=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ke.setTexture2DArray(z,0),Ae=k.TEXTURE_2D_ARRAY):(ke.setTexture2D(z,0),Ae=k.TEXTURE_2D),de.activeTexture(k.TEXTURE0),de.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),de.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),de.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let hn=de.getParameter(k.UNPACK_ROW_LENGTH),at=de.getParameter(k.UNPACK_IMAGE_HEIGHT),Ki=de.getParameter(k.UNPACK_SKIP_PIXELS),en=de.getParameter(k.UNPACK_SKIP_ROWS),Yr=de.getParameter(k.UNPACK_SKIP_IMAGES);de.pixelStorei(k.UNPACK_ROW_LENGTH,mt.width),de.pixelStorei(k.UNPACK_IMAGE_HEIGHT,mt.height),de.pixelStorei(k.UNPACK_SKIP_PIXELS,Le),de.pixelStorei(k.UNPACK_SKIP_ROWS,Be),de.pixelStorei(k.UNPACK_SKIP_IMAGES,Qe);let Ei=b.isDataArrayTexture||b.isData3DTexture,ji=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){let it=Ue.get(b),qt=Ue.get(z),zn=Ue.get(it.__renderTarget),yt=Ue.get(qt.__renderTarget);de.bindFramebuffer(k.READ_FRAMEBUFFER,zn.__webglFramebuffer),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let zt=0;zt<Se;zt++)Ei&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ue.get(b).__webglTexture,Z,Qe+zt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ue.get(z).__webglTexture,pe,Rt+zt)),k.blitFramebuffer(Le,Be,Le+we,Be+me,Ee,Ke,Ee+we,Ke+me,k.DEPTH_BUFFER_BIT,k.NEAREST);de.bindFramebuffer(k.READ_FRAMEBUFFER,null),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Z!==0||b.isRenderTargetTexture||Ue.has(b)){let it=Ue.get(b),qt=Ue.get(z);de.bindFramebuffer(k.READ_FRAMEBUFFER,A),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,L);for(let zn=0;zn<Se;zn++)Ei?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,it.__webglTexture,Z,Qe+zn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,it.__webglTexture,Z),ji?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qt.__webglTexture,pe,Rt+zn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,qt.__webglTexture,pe),Z!==0?k.blitFramebuffer(Le,Be,Le+we,Be+me,Ee,Ke,Ee+we,Ke+me,k.COLOR_BUFFER_BIT,k.NEAREST):ji?k.copyTexSubImage3D(Ae,pe,Ee,Ke,Rt+zn,Le,Be,we,me):k.copyTexSubImage2D(Ae,pe,Ee,Ke,Le,Be,we,me);de.bindFramebuffer(k.READ_FRAMEBUFFER,null),de.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ji?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(Ae,pe,Ee,Ke,Rt,we,me,Se,ut,Qt,mt.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Ae,pe,Ee,Ke,Rt,mt.width,mt.height,Se,ut,mt.data):k.texSubImage3D(Ae,pe,Ee,Ke,Rt,we,me,Se,ut,Qt,mt):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,pe,Ee,Ke,we,me,ut,Qt,mt.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,pe,Ee,Ke,mt.width,mt.height,ut,mt.data):k.texSubImage2D(k.TEXTURE_2D,pe,Ee,Ke,we,me,ut,Qt,mt);de.pixelStorei(k.UNPACK_ROW_LENGTH,hn),de.pixelStorei(k.UNPACK_IMAGE_HEIGHT,at),de.pixelStorei(k.UNPACK_SKIP_PIXELS,Ki),de.pixelStorei(k.UNPACK_SKIP_ROWS,en),de.pixelStorei(k.UNPACK_SKIP_IMAGES,Yr),pe===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(Ae),de.unbindTexture()},this.initRenderTarget=function(b){Ue.get(b).__webglFramebuffer===void 0&&ke.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ke.setTextureCube(b,0):b.isData3DTexture?ke.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ke.setTexture2DArray(b,0):ke.setTexture2D(b,0),de.unbindTexture()},this.resetState=function(){I=0,B=0,G=null,de.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var Fc=(i,e,t)=>new X(i,e,t),Xe={t:{value:0},camP:{value:Fc(0,0,0)},mir:{value:0},res:{value:new We(1,1)},ref:{value:null},refOn:{value:0},fogC:{value:new Ge(.012,.014,.022)},fogK:{value:.006},dP:{value:Array.from({length:6},()=>Fc(0,-99,0))},dC:{value:Array.from({length:6},()=>Fc(0,0,0))},lmR:{value:8},tarj:{value:0},exc:{value:0}};async function zc(i){let e=await fetch(i);if(!e.ok)throw Error(i+" "+e.status);if(!("DecompressionStream"in self))throw Error("navegador antiguo");return await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}var Oc="uniform vec3 dP[6];uniform vec3 dC[6];vec3 dyn(vec3 p,vec3 n){vec3 s=vec3(0.);for(int i=0;i<6;i++){vec3 l=dP[i]-p;float d2=dot(l,l);float w=max(0.,1.-d2/900.);s+=dC[i]*(max(dot(n,l)/sqrt(d2+.01),0.)*.8+.2)*w*w/(d2+1.5);}return s;}",Bc="uniform vec3 fogC;uniform float fogK;vec3 nie(vec3 c,float d){return mix(c,fogC,1.-exp(-d*fogK));}";function kc(i){let e=new DataView(i),t=e.getUint32(0,!0);return{J:JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),b:4+t,buf:i}}var xx=Ar.fromHalfFloat;function od(i,e,t,n){let s=i.J[e],r=s.n,a=new Dt,l=(m,S)=>new m(i.buf.slice(i.b+S[0],i.b+S[0]+S[1]*m.BYTES_PER_ELEMENT)),c=l(Int16Array,s.p),u=l(Uint16Array,s.uv),h=l(Uint16Array,s.lm),f=l(Int8Array,s.nr),d=l(Uint8Array,s.col),x=l(Uint8Array,s.em),p=new Int16Array(r*16),v=new Float32Array(r*8),g=new Uint16Array(r*8),o=new Int8Array(r*16),_=new Uint8Array(r*16),T=new Float32Array(r*12),w=new Uint32Array(r*6);for(let m=0;m<r;m++){let S=Math.pow(2,x[3*r+m]-128)/255;for(let U=0;U<4;U++){let E=m*4+U;for(let P=0;P<3;P++)p[E*4+P]=c[P*r*4+E],o[E*4+P]=f[P*r+m],_[E*4+P]=d[P*r+m],T[E*3+P]=x[P*r+m]*S;for(let P=0;P<2;P++)v[E*2+P]=xx(u[P*r*4+E]),g[E*2+P]=h[P*r*4+E]}w.set([m*4,m*4+1,m*4+2,m*4,m*4+2,m*4+3],m*6)}a.setAttribute("position",new He(p,4)),a.setAttribute("normal",new He(o,4,!0)),a.setAttribute("uv",new He(v,2)),a.setAttribute("uvl",new He(g,2,!0)),a.setAttribute("col",new He(_,4,!0)),a.setAttribute("emi",new He(T,3)),a.setIndex(new He(w,1));let C=[];s.g.forEach(([m,S,U],E)=>{a.addGroup(S*6,U*6,E),C.push(_x(m,e,t,n))});let y=new Ve(a,C);return y.position.set(...s.c),y.scale.setScalar(s.s),y.frustumCulled=!1,y.updateMatrixWorld(),y.matrixAutoUpdate=!1,y}function _x(i,e,t,n){let s=(i==="asfalto"||i==="acera")&&(e==="A"||e==="B"),r={coche:.9,cristal:1.3,ventanas:.7,bajos:.45,liso:.12}[i]||0,a={coche:"liso",cristal:"liso"}[i]||i,l=["ladrillo","acera","asfalto","hormigon","revoco","malla"].includes(i);return new st({name:i,glslVersion:xt,uniforms:{...Xe,tC:{value:t[a]},tN:{value:l?t[a+"_n"]:null},tE:{value:t[a+"_e"]||t[a]},tL:{value:t["L"+e]},tR:{value:t.hormigon},env:{value:n},bri:{value:r}},defines:{...s?{SUELO:1}:{},...i==="asfalto"?{ASF:1}:{},...r&&e!=="D"?{BRI:1}:{},...l?{NM:1}:{},...["ventanas","bajos"].includes(i)?{EMT:1}:{},...i==="rotulos"?{ROT:1}:{},...i==="mosaico"?{MOS:1}:{},...i==="cesped"?{CES:1}:{},...e==="D"?{EST:1}:{},...e==="C"?{TUN:1}:{}},vertexShader:"in vec2 uvl;in vec3 col,emi;out vec2 u,ul;out vec3 vc,ve,wp,wn;void main(){u=uv;ul=uvl;vc=col*1.4167;ve=emi;vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;wn=normal;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;in vec2 u,ul;in vec3 vc,ve,wp,wn;out vec4 o;uniform sampler2D tC,tN,tE,tL,tR,ref;uniform samplerCube env;uniform vec3 camP;uniform vec2 res;uniform float mir,refOn,bri,lmR,t;${Oc}${Bc}
  void main(){
   #ifdef SUELO
   if(mir>.5) discard;
   #endif
   if(mir>.5&&wp.y<.0) discard;
   vec3 V=camP-wp;float d=length(V);V/=d;vec3 N=normalize(wn);vec3 a=texture(tC,u).rgb;
   #ifdef MOS
   a*=1.25;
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
  }`})}var vx=21,ad=32;function ld(i,e,t){let n=["hombre","mayor","mujer","chico"],s=vx*3,r=6*ad*4,a=new Float32Array(s*r*4),l=(S,U)=>new S(i.buf.slice(i.b+U[0],i.b+U[0]+U[1]*S.BYTES_PER_ELEMENT));n.forEach((S,U)=>a.set(l(Float32Array,i.J[S].b),U*6*ad*s*4));let c=new Ui(a,s,r,Cn,_n);c.needsUpdate=!0;let u=S=>new st({glslVersion:xt,uniforms:{...Xe,tb:{value:c},tD:{value:t.dorsal},alt:{value:0},imp:{value:0}},defines:{NW:S?2:4},vertexShader:`
   in float mt;in vec4 jo,we;in vec4 iP,iA,iC1,iC2,iL,iK;uniform sampler2D tb;out vec3 n,wp,rp;flat out float m;flat out vec4 c1,c2,vk;out vec4 vl;
   vec4 F(float j,int r,float f){return texelFetch(tb,ivec2(int(j)*3+r,int(f)),0);}
   void main(){float f=fract(iA.z)*32.;float f0=floor(f),f1=mod(f0+1.,32.),k=f-f0;float b=iA.x*192.+iA.y*32.;vec4 p=vec4(position,1.);vec3 nn=normal;if(mt>3.5&&mt<4.5){vec2 fc=vec2(position.x>0.?.15:-.15,.07);p.xyz+=normal*vec3(.008,.006,.010);nn=normalize(normal*.45+normalize(vec3(position.x-fc.x,.05,(position.z-fc.y)*.4)));}if(mt>.5&&mt<1.5)p.xyz+=normal*.006;vec3 q=vec3(0.),g=vec3(0.);float W=0.;
    for(int i=0;i<NW;i++){float w=we[i];if(w<.01)continue;W+=w;vec4 r0=mix(F(jo[i],0,b+f0),F(jo[i],0,b+f1),k),r1=mix(F(jo[i],1,b+f0),F(jo[i],1,b+f1),k),r2=mix(F(jo[i],2,b+f0),F(jo[i],2,b+f1),k);q+=w*vec3(dot(r0,p),dot(r1,p),dot(r2,p));g+=w*vec3(dot(r0.xyz,nn),dot(r1.xyz,nn),dot(r2.xyz,nn));}
    q/=W;q*=iA.w;float c=cos(iP.w),s=sin(iP.w);mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c);wp=R*q+iP.xyz;n=R*normalize(g);rp=position;m=mt;c1=iC1;c2=iC2;vl=iL;vk=iK;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`precision highp float;in vec3 n,wp,rp;flat in float m;flat in vec4 c1,c2,vk;in vec4 vl;out vec4 o;uniform vec3 camP;uniform float mir,imp;uniform sampler2D tD;${Oc}${Bc}
   float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
   void main(){vec3 N=normalize(n),V=normalize(camP-wp);if(imp>.5)V=vec3(0.,0.,1.);if(dot(N,V)<0.)N=normalize(N-1.2*dot(N,V)*V);int M=int(m+.5);vec3 a;float sp=.0;float H=c2.w;vec3 r=rp;if(H<1.4){r=vec3(r.x,H-(H-r.y),r.z)/1.23;r.y=H-(H-rp.y)/1.23;}bool pel=false;if(vk.w>3.5&&M==0&&r.y>.855*H&&(r.z/H<.045||r.y/H>.955)){M=1;pel=true;}else if(M==0&&r.y>.855*H){float zz=r.z/H,yy=r.y/H,j=(h(floor(vec2(r.x*700.,r.y*260.)))-.5)*.006;float hl=zz>.03?mix(.944,.972,smoothstep(.03,.088,zz)):mix(.872,.944,smoothstep(-.012,.03,zz));if(yy>hl+j){pel=true;M=1;}}float te=.92+.16*h(floor(r.xy*260.));
    if(M==0){a=mix(vec3(.62,.38,.27),vec3(.44,.25,.16),vk.x);float y=r.y/H;if(r.z>.0&&y>.86){float x=abs(r.x)/H;vec2 e=(vec2(x,y)-vec2(.0185,.9335))/vec2(.0088,.0034);float oj=1.-smoothstep(.75,1.15,length(e));float ir=1.-smoothstep(.34,.5,length((vec2(x,y)-vec2(.0185,.9335))/vec2(.0075)));a*=1.-.28*(1.-smoothstep(.7,2.6,length(e*vec2(.8,.6))));a=mix(a,mix(vec3(.62),vec3(.03,.02,.015),ir),oj);float ce=(1.-smoothstep(.0011,.0024,abs(y-.9425+.09*(x-.018)*sign(x-.018))))*smoothstep(.007,.010,x)*(1.-smoothstep(.028,.031,x));a=mix(a,vec3(.07,.045,.03),ce*.8);float bo=(1.-smoothstep(.0012,.0032,abs(y-.8975)))*(1.-smoothstep(.010,.0145,x));a=mix(a,vec3(.40,.13,.11),bo*.75);if(vk.y>.5){float ba=smoothstep(.915,.892,y);a=mix(a,vec3(.10,.07,.05),ba*.72*step(.3,h(floor(r.xy*900.))+.35));}}sp=.25;}
    else if(M==1){a=mix(vec3(.035,.022,.015),vec3(.34,.33,.31),vk.z)*(.7+.6*h(vec2(floor(atan(r.x,r.z)*46.),1.)));sp=.35;if(vk.w>3.5){a=vec3(.012);sp=1.6;}}
    else if(M==2&&vk.w>.5){a=c1.rgb*te;float y=r.y/H,x=abs(r.x)/H,s=vk.w;bool es=r.z<.0&&x<.082;
     if(s>3.5){a=vec3(.012,.017,.040)*te;}
     else if(s>2.5){float v=y-.655-x*.95;a=v>0.?vec3(.52,.51,.49)*te:vec3(.02)*te;if(abs(v)<.005)a=vec3(.42,.02,.03);if(x>.15)a=vec3(.36,.016,.03)*te;if(x>.15&&x<.172)a=vec3(.02);if(y>.795)a=vec3(.02);}
     else{bool bl=c1.r-c1.g<.1;if(s>1.5&&x>.187){a=mix(vec3(.62,.38,.27),vec3(.44,.25,.16),vk.x);sp=.2;}else if(s>1.5&&x>.178)a=bl?vec3(.42,.02,.03):vec3(.5);if(y>.792&&x<.09)a=bl?vec3(.42,.02,.03):vec3(.03);}
     if(es&&s!=3.){vec2 t=s>3.5?vec2((.5-r.x/H/.17)*.25,(y-.70)/.042*.5):vec2((floor(c1.w*7.99)+.5-r.x/H/.15)/8.,.5+(y-.655)/.105*.5);if((s>3.5&&y>.70&&y<.742)||(s<2.5&&y>.655&&y<.76)){float q=texture(tD,t).r;vec3 cc=s>3.5?vec3(.6):(c1.r-c1.g<.1?vec3(.42,.02,.03):vec3(.55));a=mix(a,cc,q);}}
     a*=.85+.3*h(floor(r.xy*40.))*.3;sp=max(sp,.12);}
    else if(M==2){a=c1.rgb*te;float y=r.y/H;if(vk.w<.5){if(r.z>0.&&abs(r.x)<.005)a*=.35;a*=.90+.1*sin(y*300.)*step(.5,c1.w);}else{if(abs(r.x)>.0&&abs(y-.70)<.012)a=mix(vec3(.75,.03,.06),a,step(.6,c1.r-c1.g));}a*=.85+.3*h(floor(r.xy*40.))*.3;sp=.12;}
    else if(M==3)a=c2.rgb*te;else if(M==4){a=mix(vec3(.035),vec3(.42),step(.62,vk.x*2.+c1.w*.3));a=mix(a,vec3(.38),step(rp.y,.018));sp=.10;}
    else if(vk.w>3.5)a=vec3(.012,.017,.04);else{float s=step(.5,fract((r.y+r.x*.3)*9.));a=mix(vec3(.70,.02,.05),vec3(.86,.84,.80),s)*(.8+.3*h(floor(r.xy*330.)));}
    vec3 ld=normalize(vl.xyz+vec3(0.,.0001,0.));float I=vl.w;vec3 lc=mix(vec3(1.,.72,.45),vec3(.92,.97,1.),step(9.,I));if(I>9.)I-=10.;
    float df=max(dot(N,ld)*.75+.25,0.);vec3 c=a*(lc*I*df*df*1.5+lc*I*.12*(N.y*.4+.8)+vec3(.018,.022,.036))+a*dyn(wp,N);
    vec3 HH=normalize(ld+V);c+=lc*I*sp*pow(max(dot(N,HH),0.),22.)*.35;c+=a*lc*I*pow(1.-max(dot(N,V),0.),3.)*.5;
    float ao=smoothstep(-.1,.5,rp.y);c*=mix(.55,1.,ao);
    if(imp>.5){c=a*(.55+.55*max(dot(N,normalize(vec3(.2,.8,.6))),0.));o=vec4(c,1.);return;}
    o=vec4(nie(c,length(camP-wp)),1.);}`}),h=[u(0),u(1)],f=[60,240],d=[],x=new Pt;n.forEach((S,U)=>[0,1].forEach(E=>{let P=i.J[S].lod[E],O=new dn,N=l(Int16Array,P.p),A=l(Int8Array,P.n),L=l(Uint16Array,P.i),I=l(Uint8Array,P.m),B=l(Uint8Array,P.j),G=l(Uint8Array,P.w),V=N.length/3,W=new Float32Array(N.length),ne=new Float32Array(N.length);for(let J=0;J<N.length;J++)W[J]=N[J]/1e4,ne[J]=A[J]/127;O.setAttribute("position",new He(W,3)),O.setAttribute("normal",new He(ne,3)),O.setAttribute("mt",new He(Float32Array.from(I),1)),O.setAttribute("jo",new He(Float32Array.from(B),4)),O.setAttribute("we",new He(G,4,!0)),O.setIndex(new He(L,1));let te={};for(let J of["iP","iA","iC1","iC2","iL","iK"])te[J]=new Nt(new Float32Array(f[E]*4),4),te[J].setUsage(Xi),O.setAttribute(J,te[J]);O.instanceCount=0;let _e=new Ve(O,h[E]);_e.frustumCulled=!1,x.add(_e),d.push({M:_e,g:O,at:te,n:0,mx:f[E],k:U,L:E})}));let p=new dn;p.setAttribute("position",new He(new Float32Array([-1,0,1,1,0,1,1,0,-1,-1,0,-1]),3)),p.setIndex([0,1,2,0,2,3]);let v=new Nt(new Float32Array(420*4),4);p.setAttribute("iP",v),p.instanceCount=0;let g=new Ve(p,new st({glslVersion:xt,uniforms:{mir:Xe.mir},transparent:!0,depthWrite:!1,vertexShader:"in vec4 iP;out vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*viewMatrix*vec4(iP.xyz+vec3(position.x*.48,.02,position.z*.48),1.);}",fragmentShader:"precision mediump float;in vec2 q;out vec4 o;uniform float mir;void main(){if(mir>.5)discard;float r=length(q);o=vec4(0.,0.,0.,.62*pow(max(1.-r,0.),1.3));}"}));g.frustumCulled=!1,g.renderOrder=2,x.add(g);let o=900,_=new dn;_.setAttribute("position",new He(new Float32Array([-.575,0,0,.575,0,0,.575,2.3,0,-.575,2.3,0]),3)),_.setIndex([0,1,2,0,2,3]);let T={};for(let S of["iP","iQ","iL"])T[S]=new Nt(new Float32Array(o*4),4),T[S].setUsage(Xi),_.setAttribute(S,T[S]);_.instanceCount=0;let w=new st({glslVersion:xt,uniforms:{...Xe,tC:{value:null}},vertexShader:"in vec4 iP,iQ,iL;out vec2 u;out vec3 lz,w;uniform vec3 camP;uniform float mir;void main(){vec3 p=iP.xyz;vec2 v=normalize(camP.xz-p.xz);float fr=dot(v,vec2(sin(iP.w),cos(iP.w))),la=dot(vec2(v.y,-v.x),vec2(sin(iP.w),cos(iP.w)));vec2 q=position.xy;p.xz+=vec2(v.y,-v.x)*q.x;p.y+=q.y;float f=iQ.y;if(fr<0.)f+=1.;u=vec2((iQ.x+q.x/1.15+.5)/8.,(f+q.y/2.3)/8.);float I=iL.w;vec3 c=mix(vec3(1.,.74,.48),vec3(.92,.97,1.),step(9.,I));if(I>9.)I-=10.;lz=c*I*.62+vec3(.02,.025,.04);w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec2 u;in vec3 lz,w;out vec4 o;uniform sampler2D tC;uniform vec3 camP;${Oc}${Bc}void main(){vec4 c=texture(tC,u);if(c.a<.42)discard;vec3 a=c.rgb/max(c.a,.01);o=vec4(nie(a*(lz+dyn(w,vec3(0.,.3,0.))),length(camP-w)),1.);}`}),C=new Ve(_,w);C.frustumCulled=!1,x.add(C);let y=n.map(S=>i.J[S].h);function m(S,U,E,P=75,O=13,N=99){for(let I of d)I.n=0;let A=0,L=0;for(let I of S){if(I.ocu)continue;let B=I.x-U.x,G=I.z-U.z,V=Math.hypot(B,G);if(V>P&&!I.jug||V<.35||V>3&&B*E.x+G*E.z<-.15*V)continue;if(V>N&&!I.jug&&I.co!==void 0){if(L>=o)continue;let _e=L++*4;T.iP.array.set([I.x,I.y+(I.a>3?Math.abs(Math.sin(I.f*12.57))*.1:0),I.z,I.r],_e),T.iQ.array.set([I.co,I.a<2?I.f*2%1<.5?4:6:I.a>3?2:0,0,0],_e),T.iL.array.set(I.l||(I.l=e(I.x,I.y,I.z)),_e);continue}let W=d[I.k*2+(V<O?0:1)];if(W.n>=W.mx&&(W=d[I.k*2+1]),W.n>=W.mx)continue;let ne=W.n++*4,te=W.at;te.iP.array.set([I.x,I.y,I.z,I.r],ne),te.iA.array.set([I.k,I.a,I.f,I.e],ne),te.iC1.array.set(I.c1,ne),te.iC2.array.set([I.c2[0],I.c2[1],I.c2[2],y[I.k]],ne),te.iK.array.set(I.v,ne),te.iL.array.set(I.l||(I.l=e(I.x,I.y,I.z)),ne),A<420&&V<40&&v.array.set([I.x,I.y,I.z,0],A++*4)}for(let I of d)if(I.g.instanceCount=I.n,I.M.visible=I.n>0,I.n)for(let B in I.at)I.at[B].clearUpdateRanges(),I.at[B].addUpdateRange(0,I.n*4),I.at[B].needsUpdate=!0;if(_.instanceCount=L,C.visible=L>0&&!!w.uniforms.tC.value,L)for(let I in T)T[I].clearUpdateRanges(),T[I].addUpdateRange(0,L*4),T[I].needsUpdate=!0;p.instanceCount=A,g.visible=A>0,v.needsUpdate=!0}return{grupo:x,pinta:m,lotes:d,mats:h,alturas:y,lejanos:w,som:g,FM:C}}function cd(i){let e={type:$t,magFilter:Ct,minFilter:Ct,depthBuffer:!1},t,n=[],s=null,r=new ki(-1,1,1,-1,0,1),a=new Ve(new an(2,2));a.frustumCulled=!1;let l=new Li;l.add(a);let c="out vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",u=(p,v,g)=>new st({glslVersion:xt,uniforms:v,vertexShader:c,fragmentShader:"precision highp float;in vec2 v;out vec4 o;"+p,depthTest:!1,depthWrite:!1,...g}),h=u("uniform sampler2D t;uniform vec2 px;uniform float um;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 q=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=min(texture(t,v+q*px).rgb,vec3(40.));}c*=.25;if(um>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(um*.5,um*2.,m);}o=vec4(c,1.);}",{t:{value:null},px:{value:new We},um:{value:0}}),f=u("uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture(t,v).rgb*4.;for(int i=0;i<4;i++){vec2 q=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=texture(t,v+q*px).rgb*2.;c+=texture(t,v+(i<2?vec2(q.x,0.):vec2(0.,q.x))*px*2.).rgb;}o=vec4(c/16.,1.);}",{t:{value:null},px:{value:new We}},{blending:ls,transparent:!0}),d=u(`uniform sampler2D t,b;uniform vec2 res;uniform float s,vi,ne,fl,dof;
   vec3 agx(vec3 c){c=max(c,0.);const mat3 A=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);const mat3 I=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);const mat3 R=mat3(vec3(.6274,.0691,.0164),vec3(.3293,.9195,.0880),vec3(.0433,.0113,.8956));const mat3 Q=mat3(vec3(1.6605,-.1246,-.0182),vec3(-.5876,1.1329,-.1006),vec3(-.0728,-.0083,1.1187));c=A*(R*c);c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.28));c=mix(vec3(l),c,1.28);c=I*c;c=pow(max(vec3(0.),c),vec3(2.2));return clamp(Q*c,0.,1.);}
   float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   void main(){vec2 d=v-.5;float r=dot(d,d);vec2 ca=d*r*.010;vec3 c=vec3(texture(t,v+ca).r,texture(t,v).g,texture(t,v-ca).b);vec3 g=texture(b,v).rgb;if(dof>0.){c=mix(c,g*1.6,dof);}c+=g*.10;c*=1.-vi*smoothstep(.10,.62,r);c=agx(c*EXPO);float l=dot(c,vec3(.3,.6,.1));c=mix(c,vec3(0.),ne);c=mix(c,vec3(1.),fl);c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(v*res+fract(s)*91.)-.5)*.035;o=vec4(c,1.);}`.replace("c=agx(c*EXPO)","c=agx(c*ex)").replace("uniform float s,","uniform float ex,s,"),{t:{value:null},b:{value:null},ex:{value:1},s:{value:0},res:{value:new We},vi:{value:.75},ne:{value:1},fl:{value:0},dof:{value:0}}),x=(p,v)=>{a.material=p,i.setRenderTarget(v),i.render(l,r)};return{fi:d.uniforms,tam(p,v,g){t&&t.dispose(),n.forEach(T=>T.dispose()),t=new kt(p,v,{...e,depthBuffer:!0,samples:g}),n=[];let o=p,_=v;for(let T=0;T<5;T++)o=Math.max(2,o>>1),_=Math.max(2,_>>1),n.push(new kt(o,_,e));d.uniforms.res.value.set(p,v)},get S(){return t},fin(p,v=null){let g=i.autoClear;i.autoClear=!1;let o=t;n.forEach((_,T)=>{h.uniforms.t.value=o.texture,h.uniforms.px.value.set(.5/o.width,.5/o.height),h.uniforms.um.value=T?0:p,x(h,_),o=_});for(let _=n.length-1;_>0;_--)f.uniforms.t.value=n[_].texture,f.uniforms.px.value.set(1/n[_].width,1/n[_].height),x(f,n[_-1]);d.uniforms.t.value=t.texture,d.uniforms.b.value=n[0].texture,x(d,v),i.autoClear=g}}}function ud(){let i=window.CYCAudio,e,t,n,s,r,a=!1,l={},c={},u=()=>{};function h(){if(a||(i.enter(),!i.wake()))return;e=i.ac,t=e.createGain(),t.gain.value=.9,t.connect(i.out),a=!0;let A=e.sampleRate;s=e.createBuffer(1,A*4,A);{let W=s.getChannelData(0);for(let ne=0;ne<W.length;ne++)W[ne]=Math.random()*2-1}let L=22050,I=L*7;r=e.createBuffer(2,I,L);for(let W=0;W<2;W++){let ne=r.getChannelData(W);for(let te=0;te<9;te++){let _e=95+Math.random()*130,J=.25+Math.random()*.6,oe=Math.random()*L|0;for(;oe<I;){let le=(.07+Math.random()*.16)*L|0,be=300+Math.random()*500,ae=900+Math.random()*1300,Pe=_e*(.88+Math.random()*.3),lt=0,De=0,nt=0,ct=0,Ye=0,It=.965,ft=.955,xn=2*It*Math.cos(6.283*be/L),pt=2*ft*Math.cos(6.283*ae/L);for(let Yt=0;Yt<le&&oe+Yt<I;Yt++){Ye+=Pe/L;let Lt=0;Ye>=1&&(Ye-=1,Lt=1),Lt+=(Math.random()-.5)*.03;let jt=Lt+xn*lt-It*It*De;De=lt,lt=jt;let un=jt*.5+pt*nt-ft*ft*ct;ct=nt,nt=un,ne[oe+Yt]+=un*J*.016*Math.sin(Math.PI*Yt/le)}oe+=le+(Math.random()<.14?Math.random()*.9*L:Math.random()*.04*L)|0}}}let B=e.createBuffer(2,A*2.4,A);for(let W=0;W<2;W++){let ne=B.getChannelData(W);for(let te=0;te<ne.length;te++)ne[te]=(Math.random()*2-1)*Math.pow(1-te/ne.length,3.2)}n=e.createConvolver(),n.buffer=B;let G=e.createGain();G.gain.value=.55,n.connect(G),G.connect(t);let V=(W,ne,te,_e,J,oe)=>{let le=e.createBufferSource(),be=e.createBiquadFilter(),ae=e.createGain();le.buffer=ne,le.loop=!0,le.playbackRate.value=te,be.type=_e,be.frequency.value=J,be.Q.value=oe,ae.gain.value=0,le.connect(be),be.connect(ae),ae.connect(t),le.start(0,Math.random()*3),l[W]={g:ae,fl:be}};V("calle",s,.5,"lowpass",240,.3),V("gente",r,1,"highshelf",3e3,0),V("bar",r,1.13,"peaking",1500,1),V("masa",r,.72,"lowpass",900,.4),V("mar",s,1,"bandpass",620,.45),V("siseo",s,1,"highpass",3800,.5),V("motor",s,.22,"lowpass",130,3)}let f=(A,L,I=.5)=>{N&&(A==="gente"||A==="masa"||A==="bar")&&(L*=.3),a&&l[A]&&l[A].g.gain.setTargetAtTime(L,e.currentTime,I)},d=(A,L,I,B,G)=>{A.gain.setValueAtTime(1e-4,L),A.gain.exponentialRampToValueAtTime(B,L+I),A.gain.exponentialRampToValueAtTime(1e-4,L+I+G)};function x(A,L,I,B,G,V,W=.004,ne=0){if(!a)return;let te=e.createBufferSource(),_e=e.createBiquadFilter(),J=e.createGain();te.buffer=s,_e.type=I,_e.frequency.value=B,_e.Q.value=G,d(J,A,W,V,L),te.connect(_e),_e.connect(J),J.connect(t),ne&&J.connect(n),te.start(A,Math.random()*3,W+L+.05)}function p(A,L,I,B,G,V="sine",W=0,ne=.004){if(!a)return;let te=e.createOscillator(),_e=e.createGain();te.type=V,te.frequency.setValueAtTime(L,A),te.frequency.exponentialRampToValueAtTime(I,A+B),d(_e,A,ne,G,B),te.connect(_e),_e.connect(t),W&&_e.connect(n),te.start(A),te.stop(A+ne+B+.05)}function v(A,L,I,B,G=700,V=9){if(!a)return;let W=e.createGain(),ne=e.createBiquadFilter(),te=e.createBiquadFilter(),_e=e.createGain();ne.type=te.type="bandpass",ne.frequency.value=G,ne.Q.value=2.4,te.frequency.value=G*1.75,te.Q.value=4,_e.gain.value=.5,W.gain.setValueAtTime(1e-4,A),W.gain.linearRampToValueAtTime(B,A+.09),W.gain.setValueAtTime(B,A+I*.72),W.gain.linearRampToValueAtTime(1e-4,A+I),ne.connect(W),te.connect(_e),_e.connect(W),W.connect(t),W.connect(n);for(let J=0;J<V;J++){let oe=e.createOscillator();oe.type="sawtooth";let le=(J%3===2?.5:1)*(1+(Math.random()-.5)*.035),be=Math.random()*.07;oe.frequency.setValueAtTime(L*le*.94,A+be),oe.frequency.linearRampToValueAtTime(L*le,A+be+.08);let ae=e.createGain();ae.gain.value=.16,oe.connect(ae),ae.connect(ne),ae.connect(te),oe.start(A+be),oe.stop(A+I+.1)}}let g=[[0,1],[0,.5],[3,.5],[5,1],[3,1],[7,1.5],[5,.5],[3,2],[0,1],[0,.5],[3,.5],[5,1],[7,1],[8,1.5],[7,.5],[5,2]],o=0,_=0,T=0,w=0,C=0,y=0,m={e:[490,1850],i:[310,2250],a:[790,1280],o:[520,900]};function S(A,L,I,B,G,V=12,W=1){let[ne,te]=m[L],_e=e.createGain();_e.gain.setValueAtTime(1e-4,A),_e.gain.linearRampToValueAtTime(G,A+.05),_e.gain.setValueAtTime(G,A+B*.6),_e.gain.exponentialRampToValueAtTime(4e-4,A+B),_e.connect(t),_e.connect(n);let J=[[ne,3,1],[te,6,.55],[2900,5,.22]].map(([oe,le,be])=>{let ae=e.createBiquadFilter(),Pe=e.createGain();return ae.type="bandpass",ae.frequency.value=oe,ae.Q.value=le,Pe.gain.value=be,ae.connect(Pe),Pe.connect(_e),ae});for(let oe=0;oe<V;oe++){let le=e.createOscillator();le.type="sawtooth";let be=I*(.82+Math.random()*.42),ae=Math.random()*.05;le.frequency.setValueAtTime(be*1.02,A+ae),le.frequency.linearRampToValueAtTime(be*W,A+B);let Pe=e.createGain();Pe.gain.value=.22,le.connect(Pe),J.forEach(lt=>Pe.connect(lt)),le.start(A+ae),le.stop(A+B+.08)}x(A,B*.8,"bandpass",te,2,G*.1,.04,1)}let U=(A,L,I)=>{x(A-.06,.09,"highpass",5200,.7,L*.35,.02,1),S(A,"e",168,I*.62,L),S(A+I*.75,"i",196,I*.62,L),S(A+I*1.5,"a",182,I*1.5,L*1.1,14,.86)},E={},P={},O={},N=!1;return{ini:h,niv:f,get on(){return a},t(){return a?e.currentTime:0},paso(A=.05,L=0){if(!a)return;let I=e.currentTime;x(I,.07,"lowpass",L?520:380,.8,A*2.2,.003,L?1:0),x(I+.02,.05,"bandpass",L?1500:2900,.9,A*(L?.5:.8))},pita(){if(!a)return;let A=e.currentTime+.05;for(let[L,I]of[[0,1.1]])for(let B=0;B<I*30;B++)p(A+L+B/30,2850+B%2*170,2800+B%2*170,.045,.12,"triangle",1)},tin(){if(!a)return;let A=e.currentTime;[2350,3710,5230].forEach((L,I)=>p(A+I*.004,L,L*.998,.7-I*.12,.07/(I+1),"sine",1)),x(A,.03,"highpass",4e3,.7,.1)},bip(){if(!a)return;let A=e.currentTime;p(A,1560,1560,.1,.12,"square"),p(A+.14,2090,2090,.16,.12,"square"),x(A+.45,.09,"lowpass",420,2,.5,.003,1),x(A+.62,.13,"lowpass",260,2,.5,.003,1)},trago(){if(!a)return;let A=e.currentTime;for(let L=0;L<3;L++)p(A+L*.42,210,130,.13,.1,"sine")},bengala(){a&&x(e.currentTime,.7,"highpass",2500,.7,.16,.02,1)},claxon(){if(!a)return;let A=e.currentTime;for(let[L,I]of[[0,.22],[.3,.22],[.6,.7]])for(let B of[311,392])p(A+L,B,B,I,.045,"sawtooth",1,.02)},rugido(A=.5,L=4){if(!a||this.suelta("rugido",Math.min(1,A*1.25),L>5?1:1.12))return;let I=e.currentTime;x(I,L*.8,"bandpass",760,.5,A,.5,1),x(I,L*.7,"bandpass",1500,.7,A*.45,.7,1);for(let B=0;B<6;B++)v(I+B*.05,190+B*47+Math.random()*30,L*.7,A*.05,820,4)},corazon(){if(!a)return;let A=e.currentTime;p(A,62,38,.16,.6),p(A+.24,54,34,.18,.42)},canto(A,L){w=A,C=L},async trae(A){try{let L=await(await fetch(A+"lista.json?v=4")).json();await Promise.all(Object.entries(L).map(async([I,B])=>{let G=await fetch(A+B+"?v=4");G.ok&&(O[I]=await G.arrayBuffer())}))}catch{}},async prepara(){if(a){await Promise.all(Object.keys(O).map(async A=>{try{P[A]=await e.decodeAudioData(O[A])}catch{}})),O={};for(let A of["corteo","grada","grupo","rumor"])if(P[A]){let L=e.createBufferSource(),I=e.createBiquadFilter(),B=e.createGain();L.buffer=P[A],L.loop=!0,I.type="lowpass",I.frequency.value=600,I.Q.value=.3,B.gain.value=0,L.connect(I),I.connect(B),B.connect(t),L.start(0,A==="grupo"?6:0),E[A]={g:B,f:I}}N=!!E.corteo&&!!E.grada}},get real(){return N},pista(A,L,I,B=.5){let G=E[A];G&&(G.g.gain.setTargetAtTime(L,e.currentTime,B),G.f.frequency.setTargetAtTime(I,e.currentTime,B))},voz(A,L=.9,I=0,B=1){if(!a||!P["v_"+A])return 0;let G=e.createBufferSource(),V=e.createGain();if(G.buffer=P["v_"+A],G.playbackRate.value=B,V.gain.value=L,G.connect(V),e.createStereoPanner){let W=e.createStereoPanner();W.pan.value=I,V.connect(W),W.connect(t)}else V.connect(t);return G.start(),G.buffer.duration},suelta(A,L=.8,I=1){if(!a||!P[A])return!1;let B=e.createBufferSource(),G=e.createGain();return B.buffer=P[A],B.playbackRate.value=I,G.gain.value=L,B.connect(G),G.connect(t),B.start(),!0},palmas(A=.5){if(!a)return;let L=e.currentTime;for(let I=0;I<3;I++)for(let B=0;B<12;B++)x(L+I*.24+Math.random()*.03,.03,"bandpass",1200+Math.random()*1200,1.3,A*.16,.002,1)},petardo(A=.6){if(!a)return;let L=e.currentTime;x(L,.05,"lowpass",2400,.7,A,.001,1),x(L+.01,.7,"lowpass",420,.7,A*.6,.004,1)},megafono(){if(!a||this.voz("meg",.8,.2))return;let A=e.currentTime;["o","e","a","e"].forEach((L,I)=>S(A+I*.21,L,210+I*12,.2,.1,2))},late(){if(!a)return;let A=e.currentTime,L=.46;if(!w||N){o=0;return}for(o<A-.5&&(o=A+.12,_=0,T=0,y=0);o<A+.6;){if(y%2===0){w>1&&U(o,C*.15,L);for(let G=0;G<8;G++){let V=o+G*L;if((G<3||G===4||G===5||G===6)&&(p(V,86,44,.28,C*.85,"sine",1),x(V,.05,"lowpass",900,.7,C*.3)),G>=4&&G<7)for(let W=0;W<9;W++)x(V+Math.random()*.03,.03,"bandpass",1300+Math.random()*900,1.3,C*.13,.002,1)}o+=8*L,++_>=4&&(_=0,y++);continue}let[I,B]=g[_];w>1&&v(o,196*Math.pow(2,I/12),B*L*.97,C*.075,_%4===3?560:760);for(let G=0;G<B*2;G++){let V=o+G*L/2;if((T+G)%2===0)p(V,88,46,.26,C*.75,"sine",1),x(V,.05,"lowpass",900,.7,C*.25);else if((T+G)%4===3)for(let W=0;W<5;W++)x(V+Math.random()*.02,.03,"bandpass",1500+Math.random()*600,1.4,C*.1,.002,1)}T+=B*2,o+=B*L,++_>=g.length&&(_=0,y++)}},calla(A=1.5){a&&t.gain.setTargetAtTime(0,e.currentTime,A/3)},abre(){a&&t.gain.setTargetAtTime(.9,e.currentTime,.2)}}}var ci=(i,e,t)=>{let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n},Fn=(i,e=1)=>{let t=new _r(i);return e&&(t.colorSpace=Zt),t.anisotropy=8,t},qs="uniform vec3 fogC;uniform float fogK;",zr="uniform vec3 dP[6];uniform vec3 dC[6];vec3 dyn(vec3 p,vec3 n){vec3 s=vec3(0.);for(int i=0;i<6;i++){vec3 l=dP[i]-p;float d2=dot(l,l);float w=max(0.,1.-d2/900.);s+=dC[i]*(max(dot(n,l)/sqrt(d2+.01),0.)*.8+.2)*w*w/(d2+1.5);}return s;}";function fn(i){return new st({glslVersion:xt,side:i.dos?Gt:Yn,uniforms:{...Xe,tC:{value:i.map||yx()},tE:{value:i.emi||Mx()},c:{value:new Ge(...i.c||[1,1,1])},l1:{value:new X(...i.l||[.3,1,.5]).normalize()},li:{value:new Ge(...i.li||[.5,.4,.3])},am:{value:new Ge(...i.am||[.1,.09,.09])},env:{value:i.env||null},bri:{value:i.bri||0}},defines:{...i.env?{ENV:1}:{}},vertexShader:"out vec2 u;out vec3 n,w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`precision highp float;in vec2 u;in vec3 n,w;out vec4 o;uniform sampler2D tC,tE;uniform vec3 c,l1,li,am,camP;uniform float bri;uniform samplerCube env;${zr}${qs}void main(){vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;vec3 V=camP-w;float d=length(V);V/=d;vec4 t=texture(tC,u);vec3 a=t.rgb*c;float k=max(dot(N,l1)*.7+.3,0.);vec3 q=a*(am+li*k*k+dyn(w,N))+texture(tE,u).rgb;float F=.05+.95*pow(1.-max(dot(N,V),0.),5.);
  #ifdef ENV
  q+=textureLod(env,reflect(-V,N),1.).rgb*F*bri;
  #else
  q+=li*bri*pow(max(dot(normalize(l1+V),N),0.),40.);
  #endif
  o=vec4(mix(q,fogC,1.-exp(-d*fogK)),1.);}`})}var hd,dd,yx=()=>hd||(hd=Fn(ci(2,2,i=>{i.fillStyle="#fff",i.fillRect(0,0,2,2)}))),Mx=()=>dd||(dd=Fn(ci(2,2,i=>{i.fillStyle="#000",i.fillRect(0,0,2,2)})));function Gc(i,e){let t=new dn;t.setAttribute("position",new He(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);let n=new Nt(new Float32Array(i*4),4),s=new Nt(new Float32Array(i*4),4);n.setUsage(Xi),s.setUsage(Xi),t.setAttribute("iP",n),t.setAttribute("iC",s),t.instanceCount=0;let r=e==="humo",a=new st({glslVersion:xt,uniforms:{...Xe,tR:{value:r?Sx():null}},transparent:!0,depthWrite:!1,blending:r?Vi:ls,vertexShader:`in vec4 iP,iC;out vec2 q;out vec4 c;out float d,s;uniform float t;void main(){q=position.xy;c=iC;vec4 v=viewMatrix*vec4(iP.xyz,1.);d=-v.z;s=iP.x*3.7+iP.w;vec2 e=position.xy;${r?"float a=fract(iC.a*17.3)*6.28+t*.05;e=mat2(cos(a),sin(a),-sin(a),cos(a))*e;":""}v.xy+=e*iP.w;v.z+=${r?"0.":"min(.35,d*.02)"};gl_Position=projectionMatrix*v;}`,fragmentShader:r?"precision highp float;in vec2 q;in vec4 c;in float d,s;out vec4 o;uniform sampler2D tR;void main(){float n=texture(tR,q*.5+.5).r;float a=n*c.a*smoothstep(.6,3.5,d);if(a<.004)discard;o=vec4(c.rgb*(.55+.8*n),a);}":"precision highp float;in vec2 q;in vec4 c;in float d,s;out vec4 o;void main(){float r=length(q);if(r>1.)discard;float g=pow(1.-r,3.)*.16+exp(-r*r*70.)*1.3;o=vec4(c.rgb*g*c.a*exp(-d*.008),1.);}"}),l=new Ve(t,a);l.frustumCulled=!1,l.renderOrder=r?5:6;let c=0;return{M:l,limpia(){c=0},pon(u,h,f,d,x,p,v,g){c>=i||(n.array.set([u,h,f,d],c*4),s.array.set([x,p,v,g],c*4),c++)},sube(){t.instanceCount=c,l.visible=c>0,n.needsUpdate=s.needsUpdate=!0}}}function Sx(){let e=new Float32Array(16384),t=1,n=0;for(let a=0;a<5;a++){let l=3<<a,c=Array.from({length:(l+1)*(l+1)},Math.random);for(let u=0;u<128;u++)for(let h=0;h<128;h++){let f=h/128*l,d=u/128*l,x=f|0,p=d|0,v=f-x,g=d-p;v=v*v*(3-2*v),g=g*g*(3-2*g);let o=(_,T)=>c[T*(l+1)+_];e[u*128+h]+=t*((o(x,p)*(1-v)+o(x+1,p)*v)*(1-g)+(o(x,p+1)*(1-v)+o(x+1,p+1)*v)*g)}n+=t,t*=.55}let s=new Uint8Array(16384*4);for(let a=0;a<128;a++)for(let l=0;l<128;l++){let c=Math.hypot(l/128*2-1,a/128*2-1),u=Math.max(0,1-c);s[(a*128+l)*4]=255*Math.min(1,Math.max(0,(e[a*128+l]/n-.28)*2.1)*Math.min(1,u*1.7)*Math.min(1,u*1.7)),s[(a*128+l)*4+3]=255}let r=new Ui(s,128,128);return r.magFilter=r.minFilter=Ct,r.needsUpdate=!0,r}function Vc(i,e,t){let s=new dn,r=[],a=[],l=[],c=[],u=5,h=()=>(u=u*16807%2147483647)/2147483647;for(let p=0;p<17;p++){let v=h()*6.28,g=Math.acos(1-1.9*h())-.05,o=.62*Math.cbrt(h()*.8+.2),_=new X(Math.sin(g)*Math.cos(v)*o,Math.cos(g)*o*.8,Math.sin(g)*Math.sin(v)*o),T=new Nn().setFromEuler(new ri(h()*2-1,h()*6.28,h()*6.28)),w=.72+h()*.25;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([C,y],m)=>{let S=new X(C*w,y*w,0).applyQuaternion(T).add(_);r.push(S.x,S.y,S.z),a.push(_.x,_.y,_.z),l.push(C*.5+.5,y*.5+.5)}),c.push(p*4,p*4+1,p*4+2,p*4,p*4+2,p*4+3)}s.setAttribute("position",new He(new Float32Array(r),3)),s.setAttribute("ce",new He(new Float32Array(a),3)),s.setAttribute("uv",new He(new Float32Array(l),2)),s.setIndex(c);let f=new Float32Array(i.length*4),d=new Float32Array(i.length*4);i.forEach((p,v)=>{f.set([p[0],p[1]+3.05*p[3],p[2],p[3]],v*4),d.set(t(p[0],p[1]+3,p[2]),v*4)}),s.setAttribute("iP",new Nt(f,4)),s.setAttribute("iL",new Nt(d,4)),s.instanceCount=i.length;let x=new Ve(s,new st({glslVersion:xt,side:Gt,uniforms:{...Xe,tC:{value:e}},vertexShader:"in vec3 ce;in vec4 iP,iL;out vec2 u;out vec3 w,n;out vec4 l;uniform float t;void main(){u=uv;l=iL;float a=iP.x*3.+iP.z;mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a));vec3 p=position*iP.w*1.12;p.xz=R*p.xz;p.x+=sin(t*1.3+a+p.y*3.)*.02;n=normalize(ce+position*.7+vec3(0.,.1,0.));n.xz=R*n.xz;w=p+iP.xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;in vec2 u;in vec3 w,n;in vec4 l;out vec4 o;uniform sampler2D tC;uniform vec3 camP;${zr}${qs}void main(){vec4 t=texture(tC,u);if(t.a<.45)discard;vec3 N=normalize(n);float k=max(dot(N,normalize(l.xyz))*.6+.4,0.);vec3 c=t.rgb*(vec3(1.,.74,.46)*l.w*k*k*1.5+vec3(.02,.025,.035)+dyn(w,N));float d=length(camP-w);o=vec4(mix(c,fogC,1.-exp(-d*fogK)),1.);}`}));return x.frustumCulled=!1,x}function fd(i,e,t){let n=(P,O)=>{for(let N=1;N<P.length;N++)if(O<=P[N][0]){let[A,L]=P[N-1],[I,B]=P[N],G=(O-A)/(I-A);return G=G*G*(3-2*G)*.35+G*.65,L+(B-L)*G}return P[P.length-1][1]},s=[[-2.1,.56],[-2.05,.8],[-1.95,.96],[-1.72,1.16],[-1.4,1.36],[-.9,1.45],[-.2,1.47],[.2,1.41],[.6,1.2],[1,.98],[1.5,.9],[1.9,.79],[2.05,.68],[2.1,.52]],r=[[-2.1,.6],[-2,.76],[-1.7,.84],[0,.87],[1.4,.855],[1.85,.78],[2.03,.66],[2.1,.54]],a=[[-2.1,.42],[-2,.28],[-1.5,.2],[1.5,.2],[2,.27],[2.1,.4]],l=56,c=30,u=[],h=[];for(let P=0;P<=l;P++){let O=P/l,N=-2.1*Math.cos(O*Math.PI)*.35+(O*2-1)*2.1*.65,A=n(s,N),L=n(r,N),I=n(a,N),B=Math.min(.9,A-.07),G=[[0,I],[L*.8,I],[L*.95,I+.05],[L*.995,(I+B)*.5],[L,B-.1],[L*.965,B],[L*.965-(A-B)*.3,B+(A-B)*.62],[L*.965-(A-B)*.42-.06,A-.03],[L*.4,A-.004],[0,A]],V=[0];for(let W=1;W<G.length;W++)V.push(V[W-1]+Math.hypot(G[W][0]-G[W-1][0],G[W][1]-G[W-1][1]));for(let W=0;W<=c;W++){let ne=W/c*V[V.length-1],te=1;for(;te<G.length-1&&V[te]<ne;)te++;let _e=(ne-V[te-1])/(V[te]-V[te-1]||1),J=le=>G[Math.max(0,Math.min(G.length-1,le))],oe=le=>{let be=J(te-2)[le],ae=J(te-1)[le],Pe=J(te)[le],lt=J(te+1)[le];return ae+(Pe-ae)*_e+.18*_e*(1-_e)*((ae-be)*(1-_e)-(lt-Pe)*_e)};u.push(Math.max(0,oe(0)),oe(1),N)}}let f=u.length/3;for(let P=0;P<f;P++)u.push(-u[P*3],u[P*3+1],u[P*3+2]);for(let P=0;P<l;P++)for(let O=0;O<c;O++){let N=P*(c+1)+O,A=N+1,L=N+c+1,I=L+1;h.push(N,A,L,A,I,L,f+N,f+L,f+A,f+A,f+L,f+I)}let d=new Dt;d.setAttribute("position",new He(new Float32Array(u),3)),d.setIndex(h),d.computeVertexNormals();{let P=d.attributes.normal;for(let O=0;O<f;O++)u[O*3]<.004&&(P.setX(O,0),P.setX(f+O,0))}let x=[...u],p=[...d.attributes.normal.array],v=new Array(f*2).fill(0),g=[...h],o=(P,O,N)=>{P=P.clone().applyMatrix4(O);let A=x.length/3;x.push(...P.attributes.position.array),p.push(...P.attributes.normal.array);for(let L=0;L<P.attributes.position.count;L++)v.push(N);for(let L of P.index.array)g.push(A+L)},_=new wn(.315,.315,.2,26),T=new wn(.2,.215,.205,20),w=new rt().makeRotationZ(Math.PI/2),C=new Fi(1,10,8);for(let P of[-1.28,1.3])for(let O of[-.765,.765])o(_,new rt().makeTranslation(O,.315,P).multiply(w),1),o(T,new rt().makeTranslation(O*1.006,.315,P).multiply(w),2);for(let P of[-.93,.93])o(C,new rt().makeTranslation(P,.98,.72).multiply(new rt().makeScale(.09,.06,.05)),0);let y=new dn;y.setAttribute("position",new He(new Float32Array(x),3)),y.setAttribute("normal",new He(new Float32Array(p),3)),y.setAttribute("id",new He(new Float32Array(v),1)),y.setIndex(g);let m=new Float32Array(i.length*4),S=new Float32Array(i.length*4),U=new Float32Array(i.length*4);i.forEach((P,O)=>{m.set([P[0],0,P[1],P[2]],O*4),S.set([P[3],P[4],P[5],O],O*4),U.set(t(P[0],.2,P[1]),O*4)}),y.setAttribute("iP",new Nt(m,4)),y.setAttribute("iC",new Nt(S,4)),y.setAttribute("iL",new Nt(U,4)),y.instanceCount=i.length;let E=new Ve(y,new st({glslVersion:xt,uniforms:{...Xe,env:{value:e}},vertexShader:"in float id;in vec4 iP,iC,iL;out vec3 n,w,r;out vec4 l;flat out vec4 c;out float d;void main(){r=position;d=id;c=iC;l=iL;vec3 p=position*vec3(1.,1.+.05*sin(iC.a*2.3),1.+.04*sin(iC.a*1.7));p.y+=.06*max(0.,sin(iC.a*2.3))*step(.5,position.y);p.xz*=iP.w;n=normal;n.xz*=iP.w;w=p+iP.xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;in vec3 n,w,r;in vec4 l;flat in vec4 c;in float d;out vec4 o;uniform vec3 camP;uniform samplerCube env;${zr}${qs}float B(float x,float w){return 1.-smoothstep(w*.5,w,abs(x));}void main(){vec3 N=normalize(n),V=camP-w;float D=length(V);V/=D;vec3 a=c.rgb*.8,e=vec3(0.);float F0=.045,gl=.9;float x=abs(r.x),y=r.y,z=r.z;
    if(d>1.5){a=vec3(.42);float q=atan(r.y-.315,r.z-(r.z>0.?1.30:-1.28));a*=step(.0,sin(q*5.+c.a))*.75+.25;gl=.35;}else if(d>.5){a=vec3(.018);gl=.06;}
    else{ float be=.93,lat=step(.35,abs(n.x)); float tz=(y-be); bool cr=y>be&&y<1.40&&((x>.45&&lat>.5&&z<.86-tz*1.45&&z>-1.72+tz*.75&&abs(z+.22)>.035&&abs(z+1.12+tz*.2)>.03)); bool pb=lat<.5&&x<.66-tz*.25&&((z>.24&&z<.98&&y>.985)||(z<-1.42&&y>1.0&&y<1.36)); if(cr||pb){a=vec3(.012,.014,.017);F0=.06;gl=1.25;}
     else{ float li=0.; if(lat>.5&&x>.6){li=max(B(z+.22,.009)*step(y,be)*step(.27,y),max(B(z-.80,.009)*step(y,be)*step(.27,y),B(z+1.12,.009)*step(y,be)*step(.62,y)));li=max(li,B(y-.27,.008)*step(abs(z+.2),1.0));if(abs(y-.80)<.014&&(abs(z-.02+.0)<.09||abs(z+.90)<.09)){a=vec3(.25);}if(abs(y-.52)<.022)a*=.5;} else if(y>.7&&z>1.0)li=B(x-.66,.008)*step(z,1.93); a*=1.-.85*li;
      if(z>1.80){if(y>.58&&y<.73&&x>.40){float q=length(vec2((x-.60)*2.,(y-.655)*5.));a=mix(vec3(.55,.57,.6),vec3(.9),step(q,.25));gl=1.4;}if(y<.56&&y>.36&&x<.42){a=vec3(.02)+.03*step(.5,fract(y*28.));}if(y<.50&&y>.40&&x<.24){a=vec3(.62)*(1.-.8*step(.62,fract(r.x*17.+.2))*step(.415,y)*step(y,.485));}}
      if(z<-1.88){if(y>.66&&y<.88&&x>.50){a=vec3(.30,.008,.01);e=vec3(.05,.001,.001);gl=1.3;}if(y<.64&&y>.54&&x<.25){a=vec3(.62)*(1.-.8*step(.62,fract(r.x*17.+.2))*step(.555,y)*step(y,.625));}if(y<.42)a=vec3(.03);}
      float ru=min(length(vec2(y-.315,z-1.30)),length(vec2(y-.315,z+1.28)));if(lat>.3&&ru<.365&&x>.5){a=vec3(.006);gl=.0;} if(y<.26)a=vec3(.02);} }
    float k=max(dot(N,normalize(l.xyz))*.8+.2,0.);vec3 q=a*(vec3(1.,.72,.45)*l.w*(k*k*1.1+.10)+vec3(.02,.024,.036)+dyn(w,N))+e;float F=F0+(1.-F0)*pow(1.-max(dot(N,V),0.),5.);q+=textureLod(env,reflect(-V,N),.6).rgb*F*gl*1.6;float sp=pow(max(dot(normalize(normalize(l.xyz)+V),N),0.),180.);q+=vec3(1.,.8,.55)*sp*l.w*gl*1.3;q*=mix(.35,1.,smoothstep(.05,.5,y));o=vec4(mix(q,fogC,1.-exp(-D*fogK)),1.);}`}));return E.frustumCulled=!1,E}function pd(i){let e=new Pt,t=(x,p=700)=>`${p} ${x}px "Barlow Condensed",sans-serif`,n=x=>ci(1024,380,(p,v,g)=>{if(p.fillStyle=x?"#000":"#e4e4e2",p.fillRect(0,0,v,g),!x){p.fillStyle="#16264f",p.fillRect(0,g*.56,v,g*.2),p.fillStyle="#c4142a",p.fillRect(0,g*.55,v,8),p.fillStyle="#e8b83a",p.fillRect(0,g*.55+8,v,8),p.fillStyle="#c4142a",p.fillRect(0,g*.55+16,v,8),p.fillStyle="#fff",p.font=t(74),p.textAlign="center",p.fillText("POLIC\xCDA",v/2,g*.735),p.fillStyle="#0a0c10";for(let[o,_]of[[30,180],[240,230],[500,230],[760,230]])p.beginPath(),p.roundRect(o,40,_,130,14),p.fill();p.strokeStyle="#9a9a98",p.lineWidth=3;for(let o of[225,486,745])p.beginPath(),p.moveTo(o,20),p.lineTo(o,g-30),p.stroke();p.fillStyle="#111",p.fillRect(0,g-26,v,26)}}),s=x=>ci(512,540,(p,v,g)=>{if(p.fillStyle=x?"#000":"#e4e4e2",p.fillRect(0,0,v,g),!x)p.fillStyle="#08090c",p.beginPath(),p.roundRect(30,60,v-60,190,30),p.fill(),p.fillStyle="#16264f",p.fillRect(0,300,v,70),p.fillStyle="#fff",p.font=t(58),p.textAlign="center",p.fillText("POLIC\xCDA",v/2,355),p.fillStyle="#15161a",p.fillRect(110,395,v-220,60),p.fillRect(0,g-50,v,50);else for(let o of[66,v-66])p.fillStyle="#fff",p.beginPath(),p.ellipse(o,420,38,26,0,0,7),p.fill()}),r=[1.1,.75,.5],a={env:i,bri:1.4,li:[.62,.5,.38],am:[.17,.15,.15],l:[.2,.7,1]},l=fn({...a,map:Fn(n()),emi:Fn(n(1))}),c=fn({...a,map:Fn(s()),emi:Fn(s(1))}),u=fn({...a,c:[.85,.84,.82]});c.uniforms.li.value.setRGB(.45,.34,.24);let h=new Ve(new qn(5.8,2.05,2),[c,c,u,u,l,l]);h.position.y=1.42;{let x=new Ve(new qn(.4,.16,1.5),fn({c:[.05,.12,.6],bri:1}));x.position.set(1.4,2.52,0),e.add(x)}e.add(h);let f=fn({c:[.03,.03,.03]}),d=fn({c:[.6,.6,.62],bri:1});for(let x of[-1.9,1.9])for(let p of[-.94,.94]){let v=new Ve(new wn(.36,.36,.24,20),f);v.rotation.x=Math.PI/2,v.position.set(-x,.36,p),e.add(v);let g=new Ve(new wn(.2,.2,.26,16),d);g.rotation.x=Math.PI/2,g.position.copy(v.position),e.add(g)}return e}function Hc(i=[.6,.37,.26],e=[.62,.03,.06]){let t=new Pt,n=fn({c:i,li:[.36,.26,.18],am:[.05,.04,.036],bri:.15}),s=fn({c:e,li:[.28,.2,.15],am:[.04,.034,.034]}),r=(a,l,c,u=n)=>{let h=new X(...a),f=new X(...l),d=h.distanceTo(f),x=new Ve(new Mr(c,d,6,12),u);return x.position.copy(h).add(f).multiplyScalar(.5),x.quaternion.setFromUnitVectors(new X(0,1,0),f.clone().sub(h).normalize()),t.add(x),x};for(let a=0;a<4;a++){let l=.012-a*.0185,c=.009-(a===3?.0015:0),u=.04+c,h=f=>[Math.sin(f)*u,l-.002*Math.sin(f),Math.cos(f)*u];r(h(1.35),h(.55),c),r(h(.55),h(-.25),c*.97),r(h(-.25),h(-.95),c*.92)}return r([.052,.02,-.012],[.052,-.03,-.016],.021),r([.046,.006,-.04],[.01,.026,-.05],.0115),r([.01,.026,-.05],[-.026,.03,-.044],.0104),r([.058,-.012,-.026],[.105,-.1,-.02],.027),r([.1,-.09,-.02],[.21,-.34,-0],.043,s),r([.092,-.074,-.021],[.105,-.1,-.02],.038,s),t}function md(){let i=new Pt,e=(a,l,c,u)=>new Ve(new wn(l,a,c,32,1,u),null),t=(a,l,c,u)=>new st({glslVersion:xt,transparent:!0,depthWrite:l>.8,side:Yn,uniforms:{c:{value:new Ge(...a)},a:{value:l},e:{value:c}},vertexShader:"out vec3 n,v,p;void main(){vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);p=position;gl_Position=projectionMatrix*q;}",fragmentShader:"precision highp float;in vec3 n,v,p;out vec4 o;uniform vec3 c;uniform float a,e;float h(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5);}void main(){float k=abs(dot(normalize(n),v));float f=pow(1.-k,2.5);vec3 r=reflect(-v,normalize(n));float s=smoothstep(.86,.97,sin(r.x*5.+1.2)*.5+.5)*.7;float g=step(.975,h(floor(vec2(atan(p.x,p.z)*26.,p.y*420.))))*.35*e;vec3 q=c*(.55+.6*k+p.y*2.)+g*c+vec3(.5,.43,.35)*(f*.55+s*.6);o=vec4(q,clamp(a+f*.6+s*.4,0.,1.));}"}),n=e(.026,.0325,.092),s=e(.0325,.0335,.018),r=e(.029,.036,.128,!0);return n.material=t([.62,.27,.02],.94,.6),s.material=t([.42,.4,.35],1,0),r.material=t([.1,.1,.11],.1,0),n.position.y=-.008,s.position.y=.046,r.position.y=.004,n.renderOrder=8,s.renderOrder=9,r.renderOrder=10,i.add(n,s,r),i}var Jo=[["Casta y coraje","#b50d1e","#f3efe6"],["Nervi\xF3n","#f3efe6","#b50d1e"],["Gol Norte","#17181c","#d9b25a"]];function Wc(i,e){let[t,n,s]=Jo[i];return ci(2048,300,(r,a,l)=>{r.fillStyle=n,r.fillRect(0,0,a,l);for(let h=0;h<2;h++)for(let f=0;f<6;f++){r.fillStyle=f%2?n:s;let d=h?a-(f+1)*46-10:10+f*46;r.fillRect(d,0,46,l)}if(r.fillStyle=s,r.fillRect(290,18,a-580,10),r.fillRect(290,l-28,a-580,10),r.textAlign="center",r.textBaseline="middle",r.font="212px Jacquard",r.fillText(t,a/2,l/2+4,a-1010),e)for(let h of[395,a-395])r.drawImage(e,h-e.width/e.height*115,l/2-115,e.width/e.height*230,230);let c=r.getImageData(0,0,a,l),u=c.data;for(let h=0;h<l;h++)for(let f=0;f<a;f++){let d=f%8-4,x=(h+Math.abs(d)*.9)%7,p=.74+.34*Math.sin(x/7*3.14159)*(1-Math.abs(Math.abs(d)-2)*.12)+(Math.random()-.5)*.09,v=(h*a+f)*4;u[v]*=p,u[v+1]*=p,u[v+2]*=p}r.putImageData(c,0,0)})}function gd(){let i=new an(1.42,.21,70,10),e=new st({glslVersion:xt,side:Gt,uniforms:{t:Xe.t,m:{value:null},k:{value:0}},vertexShader:"out vec2 u;out float s;uniform float t,k;float f(vec2 p){return sin(p.x*7.+t*2.6)*.012+sin(p.x*13.-t*3.4+p.y*9.)*.006+sin(p.y*22.+p.x*5.+t*1.7)*.004;}void main(){u=uv;vec3 p=position;float c=1.-pow(abs(p.x)/.71,2.);p.y-=c*.045*(1.+.15*sin(t*2.2));p.z+=f(p.xy)*(1.+k);s=(f(p.xy+vec2(.012,0.))-f(p.xy-vec2(.012,0.)))*22.+(f(p.xy+vec2(0.,.012))-f(p.xy-vec2(0.,.012)))*16.;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"precision highp float;in vec2 u;in float s;out vec4 o;uniform sampler2D m;void main(){vec3 c=texture(m,u).rgb;c*=.62+s*.9;c*=.8+.2*smoothstep(0.,.12,u.y);o=vec4(c*5.2,1.);}"});return new Ve(i,e)}function Xc(i){let e=new dn,t=new an(1,1,9,5);t.translate(.5,-.5,0);let n=[...t.attributes.position.array],s=[...t.index.array],r=n.length/3;n.push(-.012,.03,0,.012,.03,0,.012,-2.1,0,-.012,-2.1,0),s.push(r,r+2,r+1,r,r+3,r+2),e.setAttribute("position",new He(new Float32Array(n),3)),e.setIndex(s);let a=new Float32Array(i.length*4),l=new Float32Array(i.length*4);i.forEach((h,f)=>{a.set([h[0],h[1],h[2],h[4]],f*4),l.set([h[3],h[5],0,0],f*4)}),e.setAttribute("iP",new Nt(a,4)),e.setAttribute("iC",new Nt(l,4)),e.instanceCount=i.length;let c=new st({glslVersion:xt,side:Gt,uniforms:{...Xe,al:{value:0},kb:{value:1}},vertexShader:"in vec4 iP,iC;out vec3 c;out float s,d;uniform float t,al;uniform vec3 camP;void main(){vec3 p=position;float pa=step(p.x,.0121)*step(p.y,-1.01)+step(abs(p.x),.0121)*step(.029,p.y);float w=t*(3.1+iC.y)+iP.w*6.28;float o=p.x>.02?1.:0.;p.x*=1.05;p.y*=(p.y>-1.01?.72*(1.-.35*p.x*o):1.);p.z=o*(sin(p.x*5.-w*1.9+p.y*2.)*.15*p.x+sin(p.x*9.-w*2.7)*.04);p.y+=o*(sin(w+p.x*3.)*.07-p.x*.16);s=o*cos(p.x*5.-w*1.9+p.y*2.);float a=sin(w)*.55;p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*(p.xy+vec2(0.,1.5))-vec2(0.,1.5);float y=iC.y*2.6+sin(w*.23)*.8;p.xz=mat2(cos(y),sin(y),-sin(y),cos(y))*p.xz;vec3 q=iP.xyz+p*vec3(1.);q.y-=(1.-al)*2.4;c=pa>.5?vec3(.05):(iC.x>.5?vec3(.62,.012,.035):vec3(.80,.79,.80));d=length(camP-q);gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:"precision highp float;in vec3 c;in float s,d;out vec4 o;uniform float kb;uniform vec3 fogC;uniform float fogK;void main(){o=vec4(mix(c*(3.1+s*1.3)*kb+vec3(max(s-.6,0.))*2.*kb,fogC,1.-exp(-d*fogK)),1.);}"}),u=new Ve(e,c);return u.frustumCulled=!1,u.pos=e.attributes.iP,u.pos.setUsage(Xi),u}function xd(i){let e=new an(7.4,1.15,40,4);return new Ve(e,new st({glslVersion:xt,side:Gt,uniforms:{...Xe,m:{value:i}},vertexShader:"out vec2 u;out vec3 w;out float s;uniform float t;void main(){u=uv;vec3 p=position;p.z+=sin(p.x*2.1-t*3.)*.07+sin(p.x*4.7+t*2.)*.03;s=cos(p.x*2.1-t*3.);p.y-=(1.-pow(abs(p.x)/3.7,2.))*.09;vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`precision highp float;in vec2 u;in vec3 w;in float s;out vec4 o;uniform sampler2D m;uniform vec3 camP;${zr}${qs}void main(){vec2 q=u;if(!gl_FrontFacing)q.x=1.-q.x;vec3 c=texture(m,q).rgb;c*=vec3(.30,.27,.24)*(.8+.3*s)+dyn(w,vec3(0.,.6,.8));float d=length(camP-w);o=vec4(mix(c,fogC,1.-exp(-d*fogK)),1.);}`}))}function qc(){let i=new Pt,e=new Ve(new wn(.36,.36,.34,24,1,!0),fn({c:[.5,.02,.05],dos:1,bri:.4})),t=fn({c:[.75,.73,.68]});e.rotation.x=Math.PI/2,i.add(e);for(let n of[-.17,.17]){let s=new Ve(new Sr(.36,24),t);s.position.z=n,n<0&&(s.rotation.y=Math.PI),i.add(s)}return i}function _d(i){let t=[],n=[],s=[];for(let a=0;a<=48;a++){let l=(6+58*a/48)*Math.PI/180,c=35.3;for(let u of[0,1])t.push(30+c*Math.sin(l),17.6+u*2.5,-166+c*Math.cos(l)),n.push(.12+.76*a/48,1-1/8+.01+u*(1/8-.02));a<48&&s.push(a*2,a*2+2,a*2+1,a*2+1,a*2+2,a*2+3)}let r=new Dt;return r.setAttribute("position",new He(new Float32Array(t),3)),r.setAttribute("uv",new He(new Float32Array(n),2)),r.setIndex(s),new Ve(r,new st({glslVersion:xt,transparent:!0,depthWrite:!1,uniforms:{m:{value:i}},vertexShader:"out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 u;out vec4 o;uniform sampler2D m;void main(){float a=texture(m,u).r;float s=texture(m,u+vec2(-.0022,.012)).r;o=vec4(vec3(1.25,1.2,1.1)*a,max(a,s*.75));}"}))}function vd(i,e,t){return new Ve(new an(e*t,e),new st({glslVersion:xt,uniforms:{...Xe,m:{value:i}},vertexShader:"out vec2 u;out vec3 w;void main(){u=uv;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`precision highp float;in vec2 u;in vec3 w;out vec4 o;uniform sampler2D m;uniform vec3 camP;${zr}${qs}void main(){vec4 t=texture(m,u);if(t.a<.5)discard;vec3 c=t.rgb*(vec3(.62,.56,.48)+dyn(w,vec3(0.,0.,1.)));o=vec4(mix(c,fogC,1.-exp(-length(camP-w)*fogK)),1.);}`}))}function yd(i){let e=new an(1,1,44,84),t=new st({glslVersion:xt,side:Gt,uniforms:{...Xe,m:{value:i},k:{value:0}},vertexShader:"out vec2 u;out float s_;out vec3 w;uniform float t,k;vec2 P(float s){if(s<28.4)return mix(vec2(45.,31.6),vec2(22.1,15.6),s/28.4);if(s<31.2)return mix(vec2(22.1,15.6),vec2(21.7,12.8),(s-28.4)/2.8);if(s<38.6)return mix(vec2(21.7,12.8),vec2(15.,10.1),(s-31.2)/7.4);return mix(vec2(15.,10.1),vec2(8.,4.6),clamp((s-38.6)/9.4,0.,1.));}void main(){u=uv;float s=(1.-uv.y)*48.,c=min(s,k*48.),e=s-c;vec2 p=P(c);float a=min(e,6.)*1.7,r=.55*step(.001,e);p+=vec2(-sin(a)*r,(1.-cos(a))*r);float x=(.5-uv.x)*29.3,q=sin(x*.42+t*1.9+s*.33)+.5*sin(x*.9-t*2.6+s*.21);p.y+=q*.16*smoothstep(0.,2.,s);s_=cos(x*.42+t*1.9+s*.33)+.5*cos(x*.9-t*2.6+s*.21);w=vec3(x,p.y,-182.+p.x);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;in vec2 u;in float s_;in vec3 w;out vec4 o;uniform sampler2D m;uniform vec3 camP;uniform float k;${qs}void main(){if(k<.005)discard;vec3 c=texture(m,u).rgb;c*=gl_FrontFacing?(3.5+.55*s_):(1.15+.25*s_);float d=length(camP-w);o=vec4(mix(c,fogC,1.-exp(-d*fogK)),1.);}`}),n=new Ve(e,t);return n.frustumCulled=!1,n.visible=!1,n}var vt=i=>document.querySelector(i),di=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ht=(i,e,t)=>(t=di((t-i)/(e-i)),t*t*(3-2*t)),pn=(i,e,t)=>i+(e-i)*t,il=77,$e=()=>(il=il*16807%2147483647)/2147483647,Re=(i,e)=>i+(e-i)*$e(),bi=i=>i[$e()*i.length|0],MM=new URLSearchParams(location.search),Ie=ud(),cn=vt("#c"),Xt=new qo({canvas:cn,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});Xt.outputColorSpace=ss;Xt.toneMapping=Un;Xt.autoClear=!0;var sl=matchMedia("(pointer:coarse)").matches,Tt=new Li,dt=new sn(68,1,.05,420),qi=new sn;Tt.matrixWorldAutoUpdate=!0;var Qs=cd(Xt),Qc=new kt(4,4,{type:$t,generateMipmaps:!0,minFilter:Zn,magFilter:Ct,depthBuffer:!0});Xe.ref.value=Qc.texture;var Ti=Math.min(devicePixelRatio||1,sl?1.6:1.5),$o=0,Ko=0;function rl(){let i=innerWidth,e=innerHeight;Xt.setPixelRatio(Ti),Xt.setSize(i,e,!1),$o=Math.round(i*Ti),Ko=Math.round(e*Ti),Qs.tam($o,Ko,Ti<1.2?2:4),Qc.setSize(Math.max(2,$o*.5|0),Math.max(2,Ko*.5|0)),Xe.res.value.set($o,Ko),dt.aspect=i/e,dt.fov=i<e?70:56,dt.updateProjectionMatrix()}addEventListener("resize",rl);var Kc,Ad,Sn,Kn={},mn,vn,jn,ui,ms,yn;var gn,hi,el,D={},Kt,On={},tt=[];var Ed=["ladrillo","revoco","acera","asfalto","hormigon","liso","ventanas","bajos","mosaico","rotulos","naranjo","cesped","malla","platano","dorsal"],Cd=["malla","ladrillo","acera","asfalto","hormigon","revoco"],Rd=["ventanas","bajos"],Md=0,bx=Ed.length+Cd.length+Rd.length+4+4+6,Ys=()=>{Md++,vt("#carga i").style.transform=`scaleX(${Md/bx})`},tl="?v=4",Js=[["vendimos","Vendimos nuestra alma<br>por verte campe\xF3n"],["grandeza","Una historia de grandeza"],["protectoras","Protectoras de nuestra fe"],["guardianes","Guardianes de Nervi\xF3n"],["imperium","Imperium Nostrum"],["dueno","Due\xF1o y se\xF1or"]];async function Tx(){let i=new Tr,e=(s,r,a)=>i.loadAsync("tx/"+r+".webp"+tl).then(l=>{l.wrapS=l.wrapT=Ds,l.anisotropy=s[0]==="L"?1:8,a&&(l.colorSpace=Zt),/^L[A-D]$/.test(s)&&(l.generateMipmaps=!1,l.minFilter=Ct,l.wrapS=l.wrapT=Ln),On[s]=l,Ys()}),t=Promise.all([["Jacquard","../../carne/jacquard24.woff2"]].map(([s,r])=>new FontFace(s,`url(${r})`).load().then(a=>document.fonts.add(a)).catch(()=>{}))).then(Ys),n=new Promise(s=>{Kt=new Image,Kt.onload=()=>s(Ys()),Kt.onerror=()=>{Kt=null,s(Ys())},Kt.src="../../carne/escudo.png?v=3"});await Promise.all([...Ed.map(s=>e(s,s,1)),...Cd.map(s=>e(s+"_n",s+"_n",0)),...Rd.map(s=>e(s+"_e",s+"_e",0)),...Js.map(s=>e("tifo_"+s[0],"tifo_"+s[0],1)),...["A","B","C","D"].map(s=>e("L"+s,"L"+s,0)),t,n,Ie.trae("audio/"),zc("mundo.gz"+tl).then(s=>{Kc=kc(s),Sn=Kc.J.ex,Ys()}),zc("gente.gz"+tl).then(s=>{Ad=kc(s),Ys()})])}function gs(i,e,t){if(e+=1.3,t<-166.6)return[.25,1,-.5,10+7.5*(.55+.45*di((-150-t)/60))];if(t<-139.5){let h=1e9,f=0;for(let d of[-143,-155.5])Math.abs(t-d)<h&&(h=Math.abs(t-d),f=d);return[0,2.6-1.3,f-t,10+2.2/(1+h*h*.25)+.12]}if(t<-131.5)return[0,1,.2,12];let n=0,s=0,r=0,a=0,l=(h,f,d,x)=>{let p=h-i,v=f-e,g=d-t,o=p*p+v*v+g*g,_=Math.sqrt(o),T=x/(o+1);n+=p/_*T,s+=v/_*T,r+=g/_*T,a+=T};for(let h of Sn.farolas)Math.abs(h[2]-t)<30&&l(h[0],h[1],h[2],h[3]*.052*3.2/3.1);let[c,u]=Sn.bar;if(t<c+3&&t>c-u-3)for(let h=0;h<4;h++)l(9.2,2.6,c-2.5-h*4,5.5);for(let h of Sn.puestos)l(h[0],2.3,h[1]+.6,7);if(t<-112)for(let h=-3;h<4;h++)l(h*5,5.2,-129,16);return[n,s+.25,r,Math.min(8.5,a*.95+.1)]}var wx=()=>[$e()<.8?Re(0,.45):Re(.5,1),$e()<.35?1:0,0,0],jo=[[.36,.016,.028],[.3,.014,.03],[.25,.012,.02],[.42,.41,.39],[.5,.49,.47],[.46,.45,.44],[.03,.032,.04],[.035,.05,.1],[.09,.09,.1],[.2,.15,.09],[.05,.09,.06]],Sd=[[.035,.05,.1],[.05,.07,.13],[.03,.03,.035],[.22,.17,.11],[.1,.1,.11],[.02,.02,.025]];function Wt(i){let e=i.k??bi([0,0,0,2,2,2,3,1]),t=$e(),n=wx(),r=t<.62?jo[$e()*3|0]:t<.8?jo[3+($e()*3|0)]:jo[6+($e()*5|0)];n[2]=e===1?1:e!==3&&$e()<.12?.6:0;let a=$e();n[3]=a<.3?2:a<.44?3:a<.66?1:0,n[3]>0&&n[3]<3&&t>=.8&&(r=jo[$e()*3|0]);let l=e===3?void 0:r[0]-r[1]>.12?e===1?4:e===2?5:$e()<.5?0:6:r[0]>.3?2:e===2?1:3;return{k:e,co:l,a:0,f:$e(),e:e===3?Re(.86,.98):Re(.95,1.05),x:0,y:0,z:0,r:0,v:n,c1:[...r.map(c=>c*Re(.8,1.15)),$e()],c2:Sd[$e()*Sd.length|0],vel:0,vf:1,...i}}var nl=(i,e)=>e>-78?Math.abs(i)>5?.14:0:e>-98?0:.14,fs=i=>Wt({a:$e()<.4?1:0,vel:Re(.95,1.4),mv:1,...i});function Ax(){for(let n=0;n<26;n++)tt.push(Wt({x:0,z:0,zo:"P",pe:1,dx:-2.5+n%5*.95+Re(-.2,.2),dz:-(n/5|0)*1.05+Re(-.2,.2),a:0,vf:1,r:Math.PI,ben:n===22||n===4,bd:n%4===1,bom2:n===7}));for(let n=0;n<9;n++)tt.push(fs({x:Re(-2.6,2.6),z:Re(-60,12),zo:"A",lim:[-74,14],vel:Re(3,3.7),r:Math.PI,a:0,cor2:1}));for(let n=0;n<24;n++){let s=n%2?1:-1,r=Re(-70,8);if(s>0&&r<-33&&r>-57)continue;let a=2+($e()*3|0),l=s*Re(6.7,7.3);for(let c=0;c<a;c++){let u=c/a*6.28+$e();tt.push(Wt({x:l+Math.sin(u)*.5,z:r+Math.cos(u)*.62,r:u+Math.PI,a:bi([2,2,3,3,4]),vf:Re(.5,.9),zo:"A"}))}}{let n=(Sn.balcones||[]).filter(s=>s[2]>-72&&s[1]<14);for(let s=0;s<n.length;s++)if(s%7===2||s%7===5){let r=n[s];tt.push(Wt({x:r[0],y:r[1],z:r[2]+Re(-.5,.5),r:r[3]*Math.PI/2+Re(-.4,.4),a:bi([5,5,4,2]),vf:Re(.7,1.1),zo:"A",fijo:1,bd:s%14===2}))}}for(let n=0;n<105;n++){let s=$e()<.5?-1:1,r=$e()<.62,a=r?s*Re(1.7,2.9):s*Re(6.6,7.7),l=Re(-72,8);tt.push(fs({x:a,z:l,x0:a,zo:"A",lim:[-74,12],r:Math.PI})),$e()<.45&&tt.push(fs({x:a+Re(.5,.62)*(a>0?1:-1)*(r?.9:-.9),z:l+Re(-.2,.2),zo:"A",lim:[-74,12],vel:tt[tt.length-1].vel,r:Math.PI,k:bi([2,3,0])}))}for(let n=0;n<5;n++)tt.push(fs({x:Re(6.4,7.4)*(n%2?1:-1),z:Re(-60,0),zo:"A",lim:[-72,12],r:0,at:1}));Sn.mesas.forEach((n,s)=>{let r=s===6||s===7?4:3+($e()*2|0),a=$e()*6;for(let l=0;l<r;l++){let c=a+l/r*6.28;s===7&&(c=[-2.7,-1.75,-.8,.35][l]);let u=Re(.66,.78),h=n[0]+Math.sin(c)*u,f=n[2]+Math.cos(c)*u;tt.push(Wt({x:h,z:f,y:0,r:c+Math.PI+Re(-.3,.3),a:$e()<.6?3:2,vf:Re(.5,.8),zo:"A",bar:1,am:s===7}))}});let[i]=Sn.bar;for(let n=0;n<8;n++)tt.push(Wt({x:Re(9.2,11.6),z:i-2-n*1.7,r:Math.PI/2+Re(-.5,.5),a:bi([2,3]),vf:Re(.5,.8),zo:"A"}));for(let n=0;n<3;n++)tt.push(Wt({x:13.2,z:i-5-n*3.2,r:-Math.PI/2,a:2,vf:.8,zo:"A",c1:[.72,.71,.69,0]}));for(let n=0;n<9;n++){let s=n%2?1:-1;tt.push(Wt({x:s*7.5,z:-4-n*7.4,r:-s*Math.PI/2+Re(-.6,.6),a:2,vf:.6,zo:"A"}))}for(let n=0;n<230;n++){let s=n%3>0,r=Re(-58,30);if(Math.abs(r)<1.5&&!s)continue;let a=s?Re(-101.2,-98.5):Re(-77.6,-75.6);!s&&Math.abs(r)<9&&a>-76.4||tt.push(Wt({x:r,z:a,r:s?0:Math.PI,a:bi([2,4,5,5]),vf:Re(.8,1.15),zo:"B",fan:1,ben:n%25===7,bd:n%11===3}))}for(let n=0;n<250;n++){let s=Re(-26,26);tt.push(fs({x:s,z:Re(-131,-100),zo:"B",lim:[-130.5,-100],r:Math.PI,exp:1}))}for(let n=0;n<62;n++){let s=Re(-20,20),r=Re(-127,-103);if(!(Math.abs(s-Hr(-r))<2.1))for(let a=0;a<3+($e()*2|0);a++){let l=a*1.7+$e();tt.push(Wt({x:s+Math.sin(l)*.75,z:r+Math.cos(l)*.75,r:l+Math.PI,a:bi([2,2,3,1]),vf:.6,zo:"B"}))}}Sn.puestos.forEach(([n,s],r)=>{tt.push(Wt({x:n,z:s-.95,r:0,a:2,vf:.7,zo:"B",k:r?2:1,ven:1}));for(let a=0;a<3;a++)tt.push(Wt({x:n+(r?1:-1)*(.3+a*.62),z:s+1.95+Re(0,.2),r:Math.PI+Re(-.3,.3),a:2,vf:.6,zo:"B"}))});for(let n=0;n<200;n++){let s=n/8|0,r=n%8,a=r<4?Re(-21,-2.4):Re(6.8,22);tt.push(Wt({x:-60,z:0,zo:"B",cor:1,ret:s*.44+Re(0,.25),z0:-82.6-r*1.25+Re(-.35,.35),tx:a,tz:Re(-121,-102.6),a:$e()<.62?0:5,vf:1.35,ben:n%29===4,bd:n%8===5,ocu:!0,k:bi([0,0,0,2,0,3,1]),bom:n===8}))}for(let[n,s]of[[-14.5,-79],[-13.7,-79],[-12.9,-79.1],[14.2,-99.4],[15,-99.3],[15.8,-99.5],[-20,-100.4],[-20.8,-100.3]])tt.push(Wt({x:n,z:s,zo:"B",r:s<-90?Re(-.3,.3):Math.PI+Re(-.3,.3),a:2,vf:.35,k:0,e:1.05,v:[Re(0,.4),0,0,4],c2:[.012,.017,.04]}));for(let n of[-8])for(let s=0;s<4;s++)tt.push(fs({x:n+Re(-.1,.1),z:-129-s*1.6,zo:"C",lim:[-139,-128],r:Math.PI,vel:.55}));for(let n=0;n<5;n++)tt.push(fs({x:n%2?2:4.05,z:-141-n*4.3,zo:"C",lim:[-159,-140.4],r:Math.PI,k:[0,3,2,0,1][n]}));for(let n=0;n<=10;n++){let s=-175+n*.77+.3,r=1.2+n*.31;for(let a=-5.4;a<11.6;a+=.6)a>1.95&&a<4.1||Math.hypot(a-3,s+167.6)>8.6||$e()<.05||tt.push(Wt({x:a+Re(-.06,.06),z:s+Re(-.05,.05),y:r,r:Math.PI+Re(-.12,.12),a:bi([2,2,4]),vf:Re(.85,1.15),zo:"D",gr:1,ff:1}))}let e=(n,s,r,a)=>tt.push(Wt({x:n,z:s,y:0,k:0,a:0,vel:0,c1:[...r,0],c2:a,zo:"D",jug:1,e:1.03,r:$e()*6,x0:n,z0:s,w:Re(.3,.8),v:[$e()*.6,0,0,1]})),t=-234.5;[[0,49],[-22,33],[-8,37],[8,37],[22,33],[-13,20],[0,24],[13,20],[-20,3],[1.5,1.2],[20,4]].forEach(([n,s],r)=>{e(n,t-s,r?[.8,.79,.77]:[.75,.55,.05],r?[.72,.71,.69]:[.05,.05,.05]),e(-n*.92,t+s*.95+(s<2?7:0),r?[.03,.3,.1]:[.55,.45,.04],[.6,.59,.57])})}function Ex(i=1){let s=[],r=(y,m,S,U,E,P,O,N)=>{let A=Math.hypot(S-y,U-m),L=A/.62|0;for(let I=0;I<L;I++){let B=(I+.5)/L;N(y+(S-y)*B+E*O,-234.5+m+(U-m)*B+P*O,Math.atan2(-E,-P),B,A)}},a=(y,m,S,U)=>{let E=(P,O,N,A,L)=>{$e()>.94*i||O>-176&&Math.abs(P-3)<9.2&&S===0||O>-167&&S===0&&Math.abs(P-3)<2.6||s.push([P+Re(-.1,.1),m,O+Re(-.08,.08),N,A,L,S,U])};r(34,-52.5,34,52.5,1,0,y,(P,O,N,A)=>E(P,O,N,0,A)),r(34,52.5,-34,52.5,0,1,y,(P,O,N,A)=>E(P,O,N,1,A)),r(-34,52.5,-34,-52.5,-1,0,y,(P,O,N,A)=>E(P,O,N,2,A)),r(-34,-52.5,34,-52.5,0,-1,y,(P,O,N,A)=>E(P,O,N,3,A)),[[34,52.5,0],[-34,52.5,1],[-34,-52.5,2],[34,-52.5,3]].forEach(([P,O,N])=>{let A=y*1.5708/.62|0;for(let L=0;L<A;L++){let I=(N+(L+.5)/A)*Math.PI/2;E(P+Math.cos(I)*y,-234.5+O+Math.sin(I)*y,Math.atan2(-Math.cos(I),-Math.sin(I)),4+N,L/A)}})};for(let y=0;y<22;y++)a(7.45+y*.78,1.25+(7.45+y*.78-7)*.4,0,y);for(let y=0;y<27;y++)a(23.6+y*.82,11.9+(.6+y*.82)*.7217,1,y);let l=s.length,c=new dn;c.setAttribute("position",new He(new Float32Array([-.575,0,0,.575,0,0,.575,2.3,0,-.575,2.3,0]),3)),c.setIndex([0,1,2,0,2,3]);let u=new Float32Array(l*4),h=new Float32Array(l*4),f=new Uint8Array(l*4),d=ci(170,27,(y,m,S)=>{y.fillStyle="#fff",y.fillRect(0,0,m,S),y.fillStyle="#c00",y.fillRect(0,0,m,2),y.fillRect(0,S-2,m,2),y.font='600 21px "Barlow Condensed",sans-serif',y.textAlign="center",y.textBaseline="middle",y.fillText("CASTA Y CORAJE",m/2,S/2+1.5,150)}).getContext("2d").getImageData(0,0,170,27).data;s.forEach((y,m)=>{u.set(y.slice(0,4),m*4),h.set([y[4]===6&&y[6]===1?7:$e()*7|0,$e(),$e(),y[4]===6&&y[6]===1?1:0],m*4);let S,[,,,,U,E,P,O]=y;if(U===3&&P){let N=di(E*170|0,0,169),A=26-O;S=d[(A*170+N)*4+1]<120}else U>=4?S=P?(E*8|0)%2===0:O%6<3:U===3?S=(E*16|0)%2===0:S=(E*22+(P?.5:0)|0)%2===0;f.set(S?[178,8,22,255]:[232,228,220,255],m*4)});let x=new Nt(u,4),p=new Nt(h,4),v=new Nt(f,4,!0);c.setAttribute("iP",x),c.setAttribute("iB",p),c.setAttribute("iC",v),c.instanceCount=l;let g="in vec4 iP,iB,iC;uniform float t,exc,tarj;uniform vec3 camP;",o="uniform vec3 fogC;uniform float fogK;",_=new st({glslVersion:xt,uniforms:{...Xe,tC:{value:D.tex}},vertexShader:g+"out vec2 u;out float d,l;void main(){vec3 p=iP.xyz;vec2 v=normalize(camP.xz-p.xz);float fr=dot(v,vec2(sin(iP.w),cos(iP.w)));float s=t*(1.7+iB.y*.6)*3.14159+iB.z*6.28;float an=step(iB.z,exc*.8);p.y+=abs(sin(s))*.16*an*exc;vec2 q=position.xy;float lado=iB.y>.5?1.:-1.;p.xz+=vec2(v.y,-v.x)*q.x*lado;p.y+=q.y;float f=an>.5&&sin(s*.5)>-.35?2.:0.;if(fr<-.1)f+=1.;u=vec2((iB.x+position.x/1.15+.5)/8.,(f+position.y/2.3)/8.);l=.45+.75*iB.y*iB.y+.25*iB.z;d=length(camP-p);l*=1.+.35*step(6.,p.y-10.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec2 u;in float d,l;out vec4 o;uniform sampler2D tC;${o}void main(){vec4 c=texture(tC,u);if(c.a<.42)discard;vec3 k=c.rgb/max(c.a,.01)*l*5.2;o=vec4(mix(k,fogC,1.-exp(-d*fogK)),1.);}`}),T=new Ve(c,_);T.frustumCulled=!1;let w=new dn;w.setAttribute("position",new He(new Float32Array([-.4,-.085,0,.4,-.085,0,.4,.085,0,-.4,.085,0]),3)),w.setIndex([0,1,2,0,2,3]),w.setAttribute("iP",x),w.setAttribute("iB",p),w.setAttribute("iC",v),w.instanceCount=l;let C=new Ve(w,new st({glslVersion:xt,side:Gt,uniforms:Xe,vertexShader:g+"out vec3 c;out float d,sx;void main(){sx=position.x;float k=smoothstep(0.,1.,clamp(tarj*1.7-iB.z*.7,0.,1.));vec3 p=iP.xyz;float a=iP.w;vec3 n=vec3(sin(a),0.,cos(a)),x=vec3(cos(a),0.,-sin(a));p+=n*.25+vec3(0.,1.05+k*.98+sin(t*2.6+iB.y*6.+p.x*.3+p.z*.2)*.03,0.);p+=x*position.x+normalize(vec3(0.,1.,0.)*(.85)+n*-.35)*position.y;c=mix(vec3(.72,.02,.06),vec3(.90,.88,.86),step(.62,iB.y));if(iB.w>.5)c=vec3(.03,.42,.16);d=length(camP-p);if(iB.z>.86)k=0.;c*=.88+.22*iB.y;if(k<.02)p=vec3(0.,-90.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec3 c;in float d,sx;out vec4 o;${o}void main(){vec3 k=abs(sx)>.27&&fract(sx*11.)>.5?vec3(.92,.9,.88)-c*.6:c;o=vec4(mix(k*k*4.6,fogC,1.-exp(-d*fogK)),1.);}`}));C.frustumCulled=!1,C.visible=!1,D.n=l,D.g=new Pt,D.g.add(T,C),D.car=C,D.g.visible=!1,Tt.add(D.g)}function Cx(){let i=new kt(1024,2048,{generateMipmaps:!0,minFilter:Zn,type:$t,depthBuffer:!0}),e=new ki(-.575,9.2-.575,18.4,0,.1,20);e.position.set(0,0,8);let t=new Li,n=[];il=991;let s=[];for(let a=0;a<8;a++)s.push({...Wt({k:[0,2,0,0,1,2,0,0][a]}),c1:[...[[.42,.015,.03],[.035,.035,.05],[.4,.39,.37],[.36,.012,.025],[.05,.05,.07],[.45,.02,.03],[.3,.01,.02],[.03,.26,.09]][a],.5]});for(let a=0;a<8;a++)s.forEach((l,c)=>n.push({...l,co:void 0,x:c*1.15,y:a*2.3+.03,z:0,r:a%2?Math.PI:0,a:a<2?2:a<4?c%3===1?4:5:0,f:a<4?(c*.137+.2)%1:a<6?.12:.62,l:[.3,1,.8,14],e:l.e*(a===2||a===3?.93:1)}));let r=mn.grupo.parent;t.add(mn.grupo),mn.pinta(n,{x:4,z:6},{x:0,z:0},99,99),mn.mats.forEach(a=>a.uniforms.imp.value=1),mn.som.visible=!1,Xt.setRenderTarget(i),Xt.setClearColor(0,0),Xt.clear(),Xt.render(t,e),Xt.setRenderTarget(null),mn.mats.forEach(a=>a.uniforms.imp.value=0),r&&r.add(mn.grupo),D.tex=i.texture,mn.lejanos.uniforms.tC.value=i.texture}function bd(i,e,t,n=1){return new Ve(new an(e,t),new st({glslVersion:xt,uniforms:{m:{value:i},k:{value:n}},vertexShader:"out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 u;out vec4 o;uniform sampler2D m;uniform float k;void main(){o=vec4(texture(m,u).rgb*k,1.);}"}))}function Rx(){let i=(h,f,d)=>{let x=new Gi(.1,300,new ds(128,{type:$t,generateMipmaps:!0,minFilter:Zn}));return x.position.set(0,h,f),x},e=i(1.7,-30),t=i(2.2,-93),n=i(1.6,-137);for(let[h,f]of[["A",e],["B",t],["C",n],["D",n]])Kn[h]=od(Kc,h,On,f.renderTarget.texture),Tt.add(Kn[h]);let s=new Ve(new Fi(390,24,16),new st({glslVersion:xt,side:Jt,depthWrite:!1,uniforms:{...Xe,cr:{value:.5}},vertexShader:"out vec3 d;void main(){d=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}",fragmentShader:"precision highp float;in vec3 d;out vec4 o;uniform vec3 fogC;uniform float t,cr;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec2 p=v.xz/(y+.12)*1.6+t*.004;float c=n(p)*.5+n(p*2.1)*.3+n(p*4.3)*.2;c=smoothstep(.42,.85,c);float o2=max(dot(normalize(v.xz+1e-4),normalize(vec2(.62,-.78))),0.);vec3 a=mix(vec3(.105,.125,.19),vec3(.010,.030,.095),pow(y,.42));a+=vec3(.42,.20,.09)*pow(o2,3.)*exp(-y*7.5);a*=1.-c*.35*exp(-y*2.5);a+=c*vec3(.012,.012,.018);o=vec4(a*cr,1.);}"}));s.frustumCulled=!1,s.renderOrder=-1,Tt.add(s),D.cielo=s,mn=ld(Ad,gs,On),Cx(),Tt.add(mn.grupo),il=77,Ax(),Ex(sl?.94:1),D.co_=fd(Sn.coches,e.renderTarget.texture,gs),Tt.add(D.co_),el=new Pt,el.add(Vc(Sn.arboles.filter(h=>h[2]>-74),On.naranjo,gs),Vc(Sn.arboles.filter(h=>h[2]<=-74).map(h=>[h[0],h[1]+.8,h[2],h[3]*1.5]),On.platano,gs)),Tt.add(el),vn=Gc(260),jn=Gc(170,"humo"),Tt.add(vn.M,jn.M),ui=pd(t.renderTarget.texture),ui.visible=!1,Tt.add(ui),D.pc=xd(Fn(Wc(0,Kt))),D.pc.visible=!1,Tt.add(D.pc),D.bo=[qc(),qc()],D.bo.forEach(h=>{h.visible=!1,Tt.add(h)}),D.tf=yd(On.tifo_vendimos),Tt.add(D.tf),D.ca=new Pt,[[-15,0,1],[-35,2,3],[-60,4,5]].forEach(([h,f,d],x)=>{let p=new Ve(new wn(.02,.02,16.4,5),fn({c:[.1,.1,.1]}));p.rotation.z=Math.PI/2,p.position.set(0,15.3,h),D.ca.add(p),[[-4.55,f],[4.55,d]].forEach(([v,g])=>{let o=new Ve(new an(3.7,6.07),fn({map:On["tifo_"+Js[g][0]],dos:1,li:[.4,.32,.26],am:[.2,.18,.18],l:[.1,.3,1]}));o.geometry.translate(0,-3.05,0),o.position.set(v,15.25,h+.03),o.userData.f=g,D.ca.add(o)})});{let h=new Ve(new wn(.42,.42,4.6,20),fn({map:On.tifo_vendimos,li:[.5,.45,.4],am:[.12,.11,.11]}));h.rotation.set(0,.35,Math.PI/2),h.position.set(-1.9,.56,-119.6),D.ca.add(h)}Tt.add(D.ca);for(let[h,f,d]of[[-.9,-118.3,.25],[-1.9,-118.5,.35],[-3.1,-118.9,.6],[-3.9,-119.9,1.4]])tt.push(Wt({x:h,z:f,zo:"B",r:d,a:h>-1?2:4,vf:.7,k:0,bri:1,v:[.2,0,0,h>-2?1:3]}));if(D.nb=tt.filter(h=>h.bd).length,D.b2=Xc(Array.from({length:D.nb},(h,f)=>[0,-50,0,f%5<3?1:0,$e(),$e()])),D.b2.material.uniforms.al.value=1,D.b2.material.uniforms.kb.value=.12,Tt.add(D.b2),D.fa=new Pt,D.fa.add(_d(On.rotulos)),Kt){let h=vd(Fn(Kt),7.4,Kt.width/Kt.height);h.position.set(10.8,14.7,-130.75),D.fa.add(h)}for(let h of[-1,1]){let f=new Ve(new qn(.16,.137,4.1),fn({c:[.42,.41,.39],li:[.16,.12,.08],am:[.05,.05,.06]}));f.position.set(h*5.08,.068,-76.02),D.fa.add(f)}Tt.add(D.fa);{let h=[];for(let f=0;f<8;f++)for(let d=-29;d<30;d+=.95)Math.abs(d-3)<1.3||f>4&&Math.abs(d-3)<5||$e()<.22||h.push([d+Re(-.3,.3),1.2+f*.31+2.5+Re(-.1,.25),-175+f*.77+.3,Math.abs(d)<7?1:0,$e(),$e()]);D.ban=Xc(h),D.ban.visible=!1,Tt.add(D.ban),tt.push(Wt({x:-.35,z:-176.05,y:2,r:.12,a:2,vf:.9,k:0,zo:"D",c1:[.03,.03,.035,.9],v:[.2,1,0,0],cap:1}))}D.mar=ci(1024,640,()=>{}),D.mt=Fn(D.mar);let r=bd(D.mt,12.4,7.75,7);r.position.set(9,35.8,-333.98),D.pan=r,Tt.add(r),Pd("45:00".replace("45","00"));{let h=[];for(let d of[1,-1]){let x=-234.5+52.5*d,p=x+2*d;for(let v=0;v<=24;v++){let g=-3.66+v*7.32/24;h.push(g,2.44,x,g,2,p,g,2,p,g,0,p)}for(let v=0;v<=8;v++){let g=v*.25;h.push(-3.66,g,p,3.66,g,p);for(let o of[-3.66,3.66])h.push(o,Math.min(g*1.22,2.44),x,o,g,p)}}let f=new Dt;f.setAttribute("position",new He(new Float32Array(h),3)),D.red=new gr(f,new zs({color:new Ge(1.5,1.5,1.5),transparent:!0,opacity:.45})),Tt.add(D.red)}let a=new Ve(new Fi(.11,14,10),new Bs({color:new Ge(4,4,4)}));a.position.set(0,.11,-234.5),Tt.add(a),D.ba=a,Tt.add(dt),ms=new Pt,dt.add(ms),yn=md(),yn.p=Hc(),yn.g=new Pt,yn.g.add(yn,yn.p),ms.add(yn.g),yn.g.visible=!1,hi=new Pt;let l=ci(640,1e3,(h,f,d)=>{let x=h.createLinearGradient(0,0,f,d);x.addColorStop(0,"#c91226"),x.addColorStop(1,"#6d0711"),h.fillStyle=x,h.fillRect(0,0,f,d),h.fillStyle="rgba(255,255,255,.07)";for(let p=0;p<9;p++)h.fillRect(p*150-60,0,60,d);Kt&&h.drawImage(Kt,f/2-Kt.width/Kt.height*360/2,150,Kt.width/Kt.height*360,360),h.fillStyle="#fff",h.textAlign="center",h.font="92px Jacquard",h.fillText("Casta y coraje",f/2,640),h.font='600 46px "Barlow Condensed",sans-serif',h.fillText("PUERTA 23 \xB7 GOL NORTE",f/2,730),h.fillText("GRADA BAJA \xB7 DERBI",f/2,790),h.globalAlpha=.75,h.font='600 34px "Barlow Condensed",sans-serif',h.fillText("ACERCA EL CARN\xC9 AL LECTOR",f/2,900)}),c=bd(Fn(l),.068,.106,1.25);c.position.set(-.012,.052,.052),c.rotation.x=-.05;let u=Hc();u.scale.setScalar(.95),hi.add(c,u),ms.add(hi),hi.visible=!1,gn=gd(),gn.visible=!1,ms.add(gn),mn.grupo.visible=vn.M.visible=jn.M.visible=!1,Kn.C.visible=Kn.D.visible=D.pan.visible=D.red.visible=!1,Xe.mir.value=1,Xt.setClearColor(0,1);for(let[h,f]of[[e,"A"],[t,"B"]])h.update(Xt,Tt);Kn.C.visible=!0,n.update(Xt,Tt),Xe.mir.value=0,mn.grupo.visible=!0}function Pd(i){let e=D.mar.getContext("2d");e.fillStyle="#08080a",e.fillRect(0,0,1024,640),e.fillStyle="#b30c1c",e.fillRect(0,0,1024,150),e.textAlign="center",e.fillStyle="#fff",e.font="120px Jacquard",e.fillText("Casta y coraje",512,112),e.font='700 138px "Barlow Condensed",sans-serif',e.fillText("SFC 0 \u2013 0 RBB",512,345),e.fillStyle="#ffc44d",e.font='700 170px "Barlow Condensed",sans-serif',e.fillText(i,512,570),D.mt.needsUpdate=!0}var H={d:-12,v:0,yaw:0,pit:.02,ty:0,tp:.02,and:!1,fase:0,pf:0,x:1,z:12,y:1.68,ob:0,ofy:0,sac:0},ln=null,er=0,wi=!1,Ks=1e9,Mn=null,Qo=[[-12,1],[20,.7],[36,1.9],[44,2.05],[50,1.5],[60,.4],[75.6,.35],[80,.2],[96,-.4],[100,-3.4],[103,-5.2],[105,-4.3],[108,-2.8],[116,1.2],[126,2.9],[131,3],[200,3]];function Hr(i){for(let e=1;e<Qo.length;e++)if(i<=Qo[e][0]){let[t,n]=Qo[e-1],[s,r]=Qo[e],a=(i-t)/(s-t);return n+(r-n)*(a*a*(3-2*a))}return 3}function Px(i){let e=-i;return i>160&&i<=166.5?.14+(i-160)/6.5*4.46:i>166.5?1.2+.31*Math.max(0,Math.floor((e+175)/.77)):i>132?.14:nl(0,e)}var Ix=i=>{wi&&(ln={x:i.clientX,y:i.clientY,t:ge,m:0,sy:i.clientY,st:performance.now()},H.and=!0,cn.setPointerCapture&&cn.setPointerCapture(i.pointerId))};cn.addEventListener("pointerdown",Ix);cn.addEventListener("pointermove",i=>{if(!ln)return;let e=2.6/Math.min(innerWidth,700);H.ty=di(H.ty-(i.clientX-ln.x)*e,-1.75,1.75),H.tp=di(H.tp+(i.clientY-ln.y)*e*.75,-.75,.95),ln.m+=Math.abs(i.clientX-ln.x)+Math.abs(i.clientY-ln.y),ln.x=i.clientX,ln.y=i.clientY,er=ge,D.sube&&ln.sy-i.clientY>innerHeight*.12&&D.sube()});var Id=()=>{ln&&(performance.now()-ln.st<260&&ln.m<14&&H.d<131&&Ai&&ge>(D.ta0||0)&&Lx(),ln=null,H.and=!1)};for(let i of["pointerup","pointercancel","lostpointercapture"])cn.addEventListener(i,Id);cn.addEventListener("contextmenu",i=>i.preventDefault());addEventListener("keydown",i=>{(i.key==="ArrowUp"||i.key==="w")&&(wi&&(H.and=!0),D.sube&&D.sube()),i.key==="ArrowLeft"&&(H.ty+=.12),i.key==="ArrowRight"&&(H.ty-=.12)});addEventListener("keyup",i=>{(i.key==="ArrowUp"||i.key==="w")&&(H.and=!1)});function Lx(){D.ta0=ge+1.2,Ie.palmas(.5),Ie.suelta("rugido",.22,1.25);for(let i of tt)!i.ocu&&!i.cor&&i.v[3]<4&&!i.pe&&Math.hypot(i.x-H.x,i.z-H.z)<11&&(i.eu=ge+.1+Math.random()*.4+2.2)}var al=vt("#sub"),Td=vt("#pista"),Ji=vt("#bot"),Vr=0,Dx=i=>{let e=0;[].concat(i).forEach(t=>{e?setTimeout(()=>Ie.voz(t,.95),e*1e3):Ie.voz(t,.95),e+={d2a:1.7,d3a:1.4}[t]||2})},Ot=(i,e=3.6,t)=>{t&&Dx(t),al.innerHTML=i,al.classList.add("on"),Vr=ge+e},Yi=i=>{Td.textContent=i||"",Td.classList.toggle("on",!!i)};function Yc(i){return new Promise(e=>{Ji.innerHTML="",i.forEach((t,n)=>{let s=document.createElement("button");s.type="button",s.innerHTML=t.h||t,t.c&&(s.className=t.c),s.onclick=()=>{Ji.classList.remove("on"),Ji.innerHTML="",ol=null,e(n)},Ji.append(s)}),ol=t=>Ji.children[t].click(),requestAnimationFrame(()=>Ji.classList.add("on"))})}var ol=null,Nx=(i,e)=>{vt("#hora").textContent=`20:${String(i).padStart(2,"0")}`,vt("#falta").textContent=e},ge=0,Ai=null;function*_t(i){let e=ge+i;for(;ge<e;)yield}function*ps(i){for(Ks=i,wi=!0;H.d<i-.06;)yield;H.v=0,wi=!1,H.and=!1,Id()}var $n=(i,e,t)=>{Mn={x:i,y:e,z:t}};function*Zc(i){let e,t=!1;for(i.then(n=>{e=n,t=!0});!t;)yield;return e}var kr=[[3,"\u2014Hoy no se trabaja, hoy no se come.<br>Hoy es derbi.","d1"],[17,"\u2014Pap\xE1, \xBFya se ve el campo?<br>\u2014Al fondo. \xBFNo ves los focos?",["d2a","d2b"]],[31,"\u2014\xBFPor d\xF3nde entras?<br>\u2014Por la 23, con los de siempre.",["d3a","d3b"]],[56,"\u2014Escucha\u2026 \xBFlos oyes?","d4"],[66,"\u2014\xA1Que ya vienen por Luis Arenas!","d5"],[88,"Huele a p\xF3lvora, a pipas y a nervios."],[127,"\u2014Carn\xE9 en la mano, se\xF1ores.","d6"],[108,"\u2014Llevo toda la vida viniendo<br>y mira c\xF3mo tengo los pelos.","d7"],[142,"El ruido se queda fuera."],[152,"Y al otro lado empieza el de verdad."]],Zs=0;function*wd(){Zi("calle"),yield*_t(1),D.ne=0,Ot("Domingo de derbi.<br>Nervi\xF3n, media hora antes.",4.2),yield*_t(2.8),Yi("Mant\xE9n pulsado para andar \xB7 toca para animar"),wi=!0;let i=H.d;for(;H.d<i+3;)Ks=44,yield;Yi(""),yield*ps(44),D.bar=1,$n(3.2,1.35,-46.6),yield*_t(1),Ot("\u2014\xA1Hombre, el que faltaba!<br>Que se calienta.",4,"bar1"),(yield*Zc(Yc(["Pedir una cerveza","Seguir, que no llego"])))===0?(yn.g.visible=!0,D.va=0,D.vm=1,Ie.tin(),yield*_t(1.5),Ot("\u2014Por los que hoy<br>no pueden estar.",4,"bar2"),yield*_t(1.5),D.vm=2,yield*_t(.45),Ie.tin(),D.bri=ge,yield*_t(2.2),D.vm=3,Ie.trago(),yield*_t(2.6),D.vm=4,Ot("\u2014V\xE1monos, que empieza.",2.8,"bar3"),yield*_t(1),yn.g.visible=!1):Ot("\u2014\xA1All\xED nos vemos!",2.6),Mn=null,D.bar=0,yield*ps(75.7),$n(-20,2,-90),Zi("bus"),D.bus=ge,ui.visible=!0,Ot("Luis Arenas Ladislao, cortada.<br>Hoy la calle es de la gente.",4);let t=0;for(;ge-D.bus<27;){let c=ge-D.bus;!ln&&ge-er>1.2&&(Mn=c<7?{x:di(ui.position.x+2,-34,26),y:1.8,z:-91}:{x:di(-46+(c-6)*3.1,-34,-1),y:1.9,z:-88-ht(17,24,c)*20}),t===0&&c>4.5&&(t=1,D.cor=ge,Ie.bengala()),t===1&&c>9&&(t=2,Ot("\u2014\xA1Ah\xED vienen!<br>\xA1Que se entere toda Sevilla!",3.4,"bus1")),t===2&&c>14&&(t=3,Ie.rugido(.34,5)),t===3&&c>18&&(t=4,Ot("No hace falta conocer a nadie.<br>Hoy se conoce todo el mundo.",4.6),Ie.bengala()),yield}Mn=null,Zi("explanada"),$n(6,11,-131),Yi("M\xE9tete con ellos: hacia la puerta 23");let n=H.d;for(;H.d<n+2.5;)Ks=103,wi=!0,yield;Yi(""),Mn=null,setTimeout(()=>Ie.voz("pre1",.5,-.6),2500),yield*ps(103),$n(-7.4,1.7,-106.4),Ot("\u2014\xBFCu\xE1l te pongo, artista?",3.6,"pue1");let s=yield*Zc(Yc(Jo.map((c,u)=>({h:`<img src="${D.min[u]}" alt="Bufanda ${c[0]}">`,c:"tela"}))));D.buf=s,gn.material.uniforms.m.value=D.telas[s],Ot("\u2014Con esa no hemos perdido un derbi.",3,"pue2"),yield*_t(1.2),Mn=null,yield*ps(116),$n(-1.1,1.5,-118.6),Ot("\u2014Somos de la Brigada. \xC9chanos una mano:<br>\xBFcu\xE1l sacamos hoy?",6,"tif1"),Ji.classList.add("tifos");let r=yield*Zc(Yc(Js.map(c=>({h:`<img src="tx/tifo_${c[0]}.webp${tl}" alt="${c[1].replace("<br>"," ")}">`,c:"tela"}))));for(Ji.classList.remove("tifos"),D.tq=r,D.tf.material.uniforms.m.value=On["tifo_"+Js[r][0]],D.ca.children[D.ca.children.length-1].material.uniforms.tC.value=On["tifo_"+Js[r][0]],Ot("\u2014Buena elecci\xF3n. Nos vemos dentro.",3),yield*_t(1.2),Mn=null,yield*ps(132.7),hi.visible=!0,D.tm=0,$n(3.35,1.5,-136),Yi("Toca para pasar el carn\xE9"),D.toque=!1,wi=!1;!D.toque;)yield;Yi(""),D.tm=1,yield*_t(.75),Ie.bip(),D.fl=ge,yield*_t(.8),D.tm=2,Mn=null,Ot("Puerta 23, grada baja.<br>Bienvenido a casa.",3),yield*_t(.4),hi.visible=!1,Zi("tunel"),yield*ps(159.4),Ot("Veintis\xE9is escalones.",2.6),Zi("boca"),yield*ps(167.4),Zi("campo"),Ie.rugido(.6,6),$n(0,6,-250),D.exc=.55,D.ondea=0,vt("#hud").classList.add("fuera"),yield*_t(2.6),Ot("Da igual las veces<br>que hayas venido.",4),yield*_t(4.6),Ot("\u2014\xA1All\xE1 va la lona!<br>\xA1Arriba esas manos!",3.4,"tif2"),D.exc=.95,D.tk=1,$n(3,10.8,-174.5),yield*_t(5.2),D.neg=1,D.tv=ge,D.ta=1,D.car.visible=!0,D.ondea=1,Ie.rugido(.8,6),yield*_t(1.2),Ot(Js[D.tq||0][1],6.4),yield*_t(7.4),D.neg=1,D.tv=0,D.tk=0,Ie.canto(2,.8),D.exc=.85,D.car.visible=!0,D.ondea=1,$n(-6,11,-300),yield*_t(5.5),Mn=null,Yi("Desliza hacia arriba: levanta la bufanda"),wi=!0,Ks=H.d;let a=!1;D.sube=()=>{a=!0};let l=ge+14;for(;!a&&ge<l;)yield;for(D.sube=null,Yi(""),gn.visible=!0,D.bs=ge,$n(0,9,-290),Ie.rugido(.5,5),D.exc=1,Ie.canto(2,1),yield*_t(8.5),Ot("En la grada baja<br>no se viene a mirar.",3.4),Ie.megafono(),yield*_t(4.5),D.ta=0,Ie.canto(0,0),D.du=.1,D.exc=.35,D.bb=ge,yield*_t(2.2),$n(0,3,-234.5),gn.visible=!1,yield*_t(.9),D.sac=ge,Ie.pita(),yield*_t(.9),D.du=1,Ie.rugido(.9,7),D.exc=1,Ie.canto(1,.9),yield*_t(5),D.foto=!0,yield,yield,vt("#fin").classList.add("on"),Ie.canto(2,.5),Zi("fin");;)yield}var Ux={calle:[.5,.1,.04,0,0],bus:[.35,.3,0,.42,.1],explanada:[.3,.42,0,.22,.03],tunel:[.05,.05,0,.18,0],boca:[0,.05,0,.6,.1],campo:[0,.24,0,.85,.3],fin:[0,.12,0,.5,.18]},bt="calle";function Zi(i){bt=i;let[e,t,n,s,r]=Ux[i];Ie.niv("calle",e,1),Ie.niv("gente",t,1),Ie.niv("bar",n,1),Ie.niv("masa",s,i==="campo"?.25:1.4),Ie.niv("mar",r,i==="campo"?.25:1.4)}var $s=0,Gr=16,Jc=0,Wr=1.6,Fx=new X,jc=new X;function ll(i){ge+=i,Xe.t.value=ge,Ai&&Ai.next(),Vr&&ge>Vr&&(al.classList.remove("on"),Vr=0);let e=H.and&&wi&&H.d<Ks-.05?H.d>160?1.25:H.d>74&&H.d<132?2.45:2.4:0;for(H.v+=(e-H.v)*Math.min(1,i*(e?3:7)),H.d=Math.min(H.d+H.v*i,Math.max(Ks,H.d)),H.fase+=H.v*i*1.32,(H.fase|0)!==H.pf&&(H.pf=H.fase|0,H.v>.4&&Ie.paso(.05,H.d>133));Zs<kr.length&&H.d>kr[Zs][0];)H.d<kr[Zs][0]+6&&!Vr&&Ot(kr[Zs][1],4,kr[Zs][2]),Zs++;if(Mn&&!ln&&ge-er>.8){let o=Mn.x-H.x,_=Mn.z-H.z,T=Math.atan2(-o,-_),w=Math.atan2(Mn.y-H.y,Math.hypot(o,_));H.ty+=(T-H.ty)*Math.min(1,i*1.7),H.tp+=(w-H.tp)*Math.min(1,i*1.7)}else if(!Mn&&H.v>.5&&ge-er>1.1){let o=(Hr(H.d+3)-Hr(H.d))/3;H.ty+=(-Math.atan(o)-H.ty)*Math.min(1,i*1.2),H.tp+=((H.d>161&&H.d<166?.32:H.d>112&&H.d<124?.16:.03)-H.tp)*Math.min(1,i*1.1)}H.yaw+=(H.ty-H.yaw)*Math.min(1,i*13),H.pit+=(H.tp-H.pit)*Math.min(1,i*13);let t=di(H.v/2),n=H.fase*Math.PI;H.ob=t;let s=Math.abs(Math.sin(n))*.042*t,r=Math.sin(n)*.022*t;H.x=Hr(H.d),H.z=-H.d;let a=1.68+Px(H.d);H.ys=(H.ys??a)+(a-(H.ys??a))*Math.min(1,i*9),H.y=H.ys+s;let l=D.exc||0,c=bt==="campo"||bt==="fin"?Math.abs(Math.sin(ge*3.3))*.025*l:0;if(dt.position.set(H.x+r*Math.cos(H.yaw),H.y+c+Math.sin(ge*.9)*.004,H.z-r*Math.sin(H.yaw)),dt.rotation.set(H.pit+Math.sin(n*2)*.0022*t,H.yaw+Math.sin(ge*.43)*.004,-Math.sin(n)*.0045*t,"YXZ"),dt.updateMatrixWorld(),D.tv){let o=ge-D.tv;dt.position.set(pn(-10,5,ht(0,9,o)),pn(6,14,ht(0,9,o)),dt.aspect<1?pn(-226,-216,ht(0,9,o)):pn(-206,-198,ht(0,9,o))),dt.up.set(0,1,0),dt.lookAt(0,dt.aspect<1?16.5:15,-161),dt.updateMatrixWorld()}Xe.camP.value.copy(dt.position),dt.getWorldDirection(jc),D.bo&&(D.bo[0].visible=!1);let u=17+Math.min(42,Math.round(H.d<76?(H.d+12)/88*13:H.d<132?13+(H.d-76)/56*17:30+(H.d-132)/36*10));u!==D.min0&&(D.min0=u,Nx(u,`faltan ${Math.max(1,60-u)}\u2032`));{let o=H.d<64?H.z-9.5:-113;if(D.pz===void 0){D.pz=H.z-8,D.px=0,D.pv=0;for(let T of tt)T.pe&&(T.f0=T.f*6.28)}let _=o<D.pz-.25?Math.min(3,(D.pz-o)*1.3+.6):0;D.pv+=(_-D.pv)*Math.min(1,i*3),D.pz=Math.max(o,D.pz-D.pv*i),D.px+=((H.d<64?-.2:-9)-D.px)*Math.min(1,i*.5)}if(Ai&&H.d<131&&ge>(D.ol||6)){D.ol=ge+3.5+Math.random()*4;let o=H.x+(Math.random()*16-8),_=H.z-6-Math.random()*18;for(let T of tt)!T.ocu&&!T.cor&&!T.pe&&!T.fijo&&!T.bar&&T.v[3]<4&&Math.hypot(T.x-o,T.z-_)<5&&Math.random()<.75&&(T.eu=ge+1.6+Math.random()*2)}Ai&&H.d>14&&H.d<131&&ge>(D.pt||14)&&(D.pt=ge+9+Math.random()*12,D.pe={t:ge,x:(Math.random()<.5?-1:1)*(4+Math.random()*8),z:H.z-22-Math.random()*22},D.pe.z>-76&&(D.pe.x=Math.sign(D.pe.x)*5.6),Ie.petardo(.34));let h={P:H.d<131,A:H.d<84,B:H.d>30&&H.d<140,C:H.d>100&&H.d<166,D:H.d>157};for(let o of tt){if(o.ocu=!h[o.zo],o.ocu)continue;if(o.eu){if(ge<o.eu){o.a0===void 0&&(o.a0=o.a,o.a=o.v[0]>.25?5:4),o.f=(o.f+i*1.15)%1;continue}o.a=o.a0,o.a0=void 0,o.eu=0}if(o.fijo){o.f=(o.f+i*o.vf*.7)%1;continue}if(o.pe){let T=D.pv>.35;o.x=D.px+o.dx+Math.sin(ge*.7+o.f0)*.12,o.z=D.pz+o.dz,o.y=nl(o.x,o.z),o.r=T?Math.PI:Math.PI+(o.v[0]-.3)*1.2+(D.bar||H.v<.3?Math.sin(ge*.3+o.f0)*.9:0),(o.cb||0)<ge&&(o.cb=ge+1+Math.random()*2.5,o.b5=o.ben||o.bd||Math.random()<.4),o.a=o.b5?5:T?0:4,T&&o.a===5&&(o.y+=Math.abs(Math.sin((ge+o.f0)*6.5))*.05),o.f=(o.f+i*(o.a===0?D.pv/1.32:1))%1,o.l0=(o.l0||0)-i,o.l0<0&&(o.l=gs(o.x,0,o.z),o.l0=.3);let w=o.x-H.x,C=o.z-H.z;w*w+C*C<1&&(o.ocu=!0),o.bom2&&(D.bo[0].visible=bt!=="bus",D.bo[0].position.set(o.x+Math.sin(o.r)*.42,o.y+1,o.z+Math.cos(o.r)*.42),D.bo[0].rotation.y=o.r);continue}if(o.cor){if(!D.cor){o.ocu=!0;continue}let T=ge-D.cor-o.ret,w=3.1,C=o.tx+52,y=T*w;if(y<0){o.ocu=!0;continue}let m=o.z0-o.tz,S=1;y<C?(o.x=-52+y,o.z=o.z0,o.r=Math.PI/2):y<C+m?(o.x=o.tx,o.z=o.z0-(y-C),o.r=Math.PI):(o.x=o.tx,o.z=o.tz,S=0,o.r=Math.PI+(o.v[0]-.3),(o.cb||0)<ge&&(o.cb=ge+1.5+Math.random()*3,o.a=o.ben||Math.random()<.45?5:4)),o.ben&&(o.a=5),o.y=nl(o.x,o.z)+(o.a===5&&S?Math.abs(Math.sin((ge+o.f)*6))*.05:0),o.l0=(o.l0||0)-i,o.l0<0&&(o.l=gs(o.x,0,o.z),o.l0=.3);let U=o.x-H.x,E=o.z-H.z;U*U+E*E<1.2&&(o.ocu=!0),o.f=(o.f+i*(o.a===0?1.7:.8))%1,o.bom&&!o.ocu&&bt==="bus"&&(D.bo[0].visible=!0,D.bo[0].position.set(o.x+Math.sin(o.r)*.42,o.y+1,o.z+Math.cos(o.r)*.42),D.bo[0].rotation.y=o.r);continue}let _=o.vf;if(o.mv){let T=o.vel,w=o.zo==="B"&&o.exp&&bt!=="bus"||o.zo!=="B"||1,C=o.x-H.x,y=o.z-H.z;C*C+y*y<1.1&&o.zo!=="C"&&(o.x+=Math.sign(C||1)*i*1.5),o.at?o.z+=T*i:o.z-=T*i,o.zo==="A"&&!o.at&&o.z<-38&&o.z>-54&&o.x>1.6&&o.x<5.9&&(o.x-=i*1.2);let S=o.at?1:-1;o.z<o.lim[0]?(o.z=o.lim[1],o.exp&&(o.x=Math.random()*52-26)):o.z>o.lim[1]&&(o.z=o.lim[0]),_=T/1.32,o.l0=(o.l0||0)-i,o.l0<0&&(o.l=gs(o.x,0,o.z),o.l0=.25+Math.random()*.2),o.r=S<0?Math.PI:0,o.zo==="B"&&(o.x+=Math.sign([-8,3].reduce((U,E)=>Math.abs(E-o.x)<Math.abs(U-o.x)?E:U)-o.x)*i*.1*(o.z<-118?3:1))}if(o.zo!=="D"&&(o.y=nl(o.x,o.z)),o.zo==="C"&&(o.y=.14),o.gr){let T=l*(.7+.6*o.v[0]),w=l>.8?5:l>.45?4:2;(o.cb||0)<ge&&(o.cb=ge+1+Math.random()*3,o.a=Math.random()<T*.9?Math.random()<.5?w:4:2),o.ocu=o.z>H.z+.6&&Math.abs(o.x-H.x)<1}if(o.fan){let T=bt==="bus"&&ge-D.bus>5;(o.cb||0)<ge&&(o.cb=ge+1.2+Math.random()*2,o.a=T?o.ben||Math.random()<.5?5:4:Math.random()<.7?2:4),o.ben&&(o.a=5)}if(o.jug){let T=D.sac?ge-D.sac:0;if(T>1.2&&o.x0*o.x0>4){o.a=0;let w=ge*o.w*.4+o.x0;o.x=o.x0+Math.sin(w)*4*ht(1.2,5,T),o.z=o.z0+Math.cos(w*1.3)*3*ht(1.2,5,T),o.r=w,_=1.1}else o.a=2,o.r=Math.atan2(-o.x,-234.5-o.z),_=.6}if(o.am&&D.bar){let w=Math.atan2(H.x-o.x,H.z-o.z)-o.r;w=Math.atan2(Math.sin(w),Math.cos(w)),o.r+=w*Math.min(1,i*2),D.bri&&ge-D.bri<2&&(o.a=3)}o.f=(o.f+i*_*(o.a<2?1:o.a===4?1.35:.62))%1}if(D.b2){let o=D.b2.pos.array,_=0;for(let T of tt)T.bd&&!T.ocu&&_<D.nb&&(o[_*4]=T.x+.1,o[_*4+1]=T.y+3*T.e,o[_*4+2]=T.z,_++);D.b2.geometry.instanceCount=_,D.b2.pos.needsUpdate=!0,D.b2.visible=_>0&&H.d<134}vn.limpia(),jn.limpia();for(let o=0;o<6;o++)Xe.dC.value[o].setRGB||Xe.dC.value[o].set(0,0,0);let f=o=>.78+.22*Math.sin(ge*31+o*9)*Math.sin(ge*17+o*5)+.1*Math.random(),d=0,x=(o,_,T,w,C,y)=>{d<6&&(Xe.dP.value[d].set(o,_,T),Xe.dC.value[d++].set(w,C,y))};if(bt==="bus"){let o=ge-D.bus,_=-58+o*7.5;ui.position.set(_,Math.sin(ge*7)*.006,-91.5);{let T=Math.sin(ge*13)>0?1:.08;_<60&&(x(_+5,1.1,-91.5,9,8.5,7.5),x(_+1,3.6,-91.5,2*T,7*T,34*T),vn.pon(_+3.05,.95,-92.3,1.2,7,6.6,6,1),vn.pon(_+3.05,.95,-90.7,1.2,7,6.6,6,1),vn.pon(_+1.4,2.66,-91.5,2.2,.6,2.2,12,T))}_>60&&(ui.visible=!1)}else ui.visible=!1;if(D.cor){let o=Math.min(4.5,-50.6+(ge-D.cor)*3.1),_=Math.max(-101.6,Math.min(-88,-88-((ge-D.cor)*3.1-55.1)));D.pc.visible=H.d<_*-1-1.5;let T=ht(-6,4.4,o);D.pc.position.set(o-T*13,1.35+(_<-98?.14:0)+Math.sin(ge*7)*.02,_),D.pc.rotation.y=Math.PI/2*(1-T)}if(D.pe&&ge-D.pe.t<2.2){let o=ge-D.pe.t,_=D.pe,T=Math.exp(-o*9);x(_.x,.5,_.z,90*T,80*T,62*T),T>.05&&vn.pon(_.x,.4,_.z,2.6,60*T,52*T,40*T,1);for(let w=0;w<4;w++)jn.pon(_.x+Math.sin(w*2)*o*.5,.4+o*(.5+w*.14),_.z+Math.cos(w*2)*o*.5,.4+o*.8,.1,.09,.09,.42*(1-o/2.2))}if(H.d<133){let o=bt==="bus"?1:H.d<76?.7:Math.max(.3,1-(H.d-76)/40),_=0;for(let T of tt)if(T.ben&&!T.ocu&&_<8){if(_++,T.cor&&Math.abs(T.x)>40||o<.4&&_>3)continue;let w=f(_),C=T.x+.18,y=T.y+2.12*T.e,m=T.z;x(C,y,m,24*w*o,2*w*o,1.6*w*o),vn.pon(C,y,m,1.5*w,17,3,2.2,o),vn.pon(C,y,m,.22,60,30,24,o);let S=Math.hypot(C-H.x,m-H.z);for(let U=0;U<9;U++){let E=(ge*.11+U/9+_*.37)%1;jn.pon(C+E*3.4+Math.sin(U*2.1+_)*E*1.7,y+.15+E*6.5,m+Math.cos(U*1.7+_)*E*1.7,.35+E*3.1,pn(.62,.05,ht(0,.75,E))*o,pn(.07,.028,E),pn(.06,.03,E),.62*(1-E)*Math.min(1,E*9))}}}if(h.D&&H.d>164)for(let o=0;o<10;o++){let _=(ge*.05+o/10)%1;jn.pon(-30+o*7+Math.sin(o*5)*4,9+_*9,-300+Math.sin(o)*20,9+_*8,.55*l,.1*l,.1*l,.17*(1-_)*Math.min(1,_*5)*l)}if(H.d<134)for(let o of Sn.farolas)o[2]<H.z+4&&vn.pon(o[0],o[1]+.02,o[2]+.1,o[3]>300?3.1:2.3,o[4]*2.1,o[5]*2,o[6]*1.9,1);if(h.D)for(let o of Sn.focos)vn.pon(o[0],o[1],o[2],7.5,3,3.15,3.4,ht(161,167,H.d));if(H.d>129&&H.d<166)for(let o of[-143,-155.5])vn.pon(3,2.88,o,.8,1.2,1.4,1.5,1);if(vn.sube(),jn.sube(),Ie.real){let o=H.d,_=D.du||1,T=bt==="bus"?ht(3,20,ge-D.bus):0,w=ht(-12,75,o),C,y,m,S;o<76||bt==="bus"?(C=pn(.2,.46,w)+T*.5,y=pn(420,2400,w*w)+T*T*13e3,m=0,S=300):o<133?(C=.95,y=15e3,m=.16*ht(100,130,o),S=280):(C=.9*(1-ht(134,152,o)),y=pn(3e3,320,ht(133,142,o)),m=pn(.16,.62,ht(130,160,o))+.42*ht(160,167.2,o),S=pn(280,900,ht(134,160,o))+15500*Math.pow(ht(160,167.2,o),2.2)),Ie.pista("corteo",C,y,.25),Ie.pista("grada",m*_,S,_<1?.12:.25),Ie.pista("grupo",o<78&&bt!=="bus"?.46:0,9e3,.6),Ie.pista("rumor",o<133?.34:o<160?.05:.2,o<133?9e3:1200,.6)}if(H.d<70){let[o,_]=Sn.bar,T=Math.hypot(H.x-8,H.z-(o-_/2));Ie.on&&bt==="calle"&&(Ie.niv("bar",.62/(1+T*T*.012),.3),Ie.niv("gente",.12+.25/(1+T*T*.02),.3),Ie.niv("masa",.02+.22*ht(20,75,H.d),.5))}if(bt==="calle"&&H.d>40?Ie.canto(1,.13*ht(40,76,H.d)):bt==="bus"?Ie.canto(2,.42):bt==="explanada"?Ie.canto(1,.2+0*H.d):bt==="tunel"?Ie.canto(1,.1+.2*ht(140,160,H.d)):bt==="boca"&&Ie.canto(2,.25+.5*ht(160,167,H.d)),Ie.niv("siseo",bt==="bus"?.028:0,.5),Ie.niv("motor",bt==="bus"?.9*Math.exp(-Math.pow((ui.position.x-H.x)/16,2)):0,.2),bt==="tunel"&&H.v>.3&&ge>(D.co||0)&&(D.co=ge+1.05,Ie.corazon()),Ie.late(),yn.g.visible){D.va+=i;let o=D.vm,_=o===1?[.105,-.1,-.4,0]:o===2?[.02,-.015,-.47,-.1]:o===3?[.012,-.055,-.17,-.95]:[.14,-.55,-.4,0];D.vp=(D.vp||[.2,-.5,-.4,0]).map((w,C)=>w+(_[C]-w)*Math.min(1,i*4.2));let T=D.vp;yn.g.position.set(T[0],T[1]+Math.sin(ge*1.4)*.002,T[2]),yn.g.rotation.set(-T[3],-.15,.05)}else D.vp=null;if(hi.visible){let o=D.tm,_=o===0?[.055,-.115,-.36]:o===1?[.085,-.125,-.52]:[.1,-.6,-.4];D.tp=(D.tp||[.2,-.5,-.35]).map((T,w)=>T+(_[w]-T)*Math.min(1,i*6)),hi.position.set(...D.tp),hi.rotation.set(-.12,-.1,.05)}if(gn.visible){let o=ht(0,1.3,ge-D.bs)-(D.bb?ht(0,1.4,ge-D.bb):0),_=Math.tan(dt.fov*Math.PI/360)*.62*dt.aspect,T=Math.max(.43,Math.min(.62,_*2/1.1));gn.scale.setScalar(T),gn.position.set(Math.sin(ge*1.7)*.014,pn(-.62,dt.aspect<1?.285:.235,o)+Math.abs(Math.sin(ge*3.3))*.012,-.62),gn.rotation.set(.1,0,Math.sin(ge*1.7)*.035)}if(Xe.exc.value+=(l-Xe.exc.value)*Math.min(1,i*.9),Xe.tarj.value+=((D.ta||0)-Xe.tarj.value)*Math.min(1,i*(D.ta?.55:1.6)),D.ba&&D.sac){let o=ge-D.sac;D.ba.position.set(-di(o-.3,0,2.2)*3.4,.11,-234.5-di(o-.3,0,2.2)*5),Math.floor(o)!==D.sg&&(D.sg=Math.floor(o),Pd("00:"+String(D.sg).padStart(2,"0")))}Kn.A.visible=h.A,Kn.B.visible=H.d<141,Kn.C.visible=H.d>84&&H.d<169,Kn.D.visible=D.g.visible=D.pan.visible=D.red.visible=D.ba.visible=h.D,el.visible=H.d<133,D.co_.visible=h.A,D.cielo.visible=H.d<133||h.D,D.cielo.material.uniforms.cr.value=h.D?3.3:.62,D.fa.visible=Kn.B.visible,D.ca.visible=H.d<131;for(let o of D.ca.children)o.userData.f!==void 0&&(o.rotation.x=Math.sin(ge*.9+o.userData.f*1.7)*.05);{let o=D.tf.material.uniforms.k,_=(D.tk||0)-o.value;o.value+=Math.sign(_)*Math.min(Math.abs(_),i*(_>0?.3:.55)),D.tf.visible=h.D&&o.value>.004}D.ban.visible=h.D&&H.d>164,D.ban.material.uniforms.al.value+=((D.ondea||0)-D.ban.material.uniforms.al.value)*Math.min(1,i*1.3),D.bo[1].visible=h.D,D.bo[1].position.set(-1.9,2.75,-175.2),D.bo[1].rotation.set(.15,Math.PI,0);let p=H.d>160?pn(1.9,.3,ht(161.5,170,H.d+(H.d>167.3?(D.ad=(D.ad||0)+i)*1:0))):H.d>140?pn(1.5,1.9,ht(140,156,H.d)):H.d>129?1.7:bt==="bus"?1.5:2;Wr+=(p*(H.d>133&&H.d<163?2.1:1)-Wr)*Math.min(1,i*1.5);let v=Qs.fi;v.ex.value=Wr,v.s.value=ge*7.31%1,D.neg=(D.neg??1)+((D.ne??1)-(D.neg??1))*Math.min(1,i*1.3),v.ne.value=D.neg,v.vi.value=h.D?.5:.8;let g=h.D?[.055,.075,.12]:bt==="bus"?[.05,.024,.03]:[.02,.022,.034];Xe.fogC.value.lerp(Fx.set(...g),1),Xe.fogK.value=h.D?H.d>166?.0016:.002:bt==="bus"?.011:.0065}Xe.fogC.value.lerp=function(i){this.r+=(i.x-this.r)*.05,this.g+=(i.y-this.g)*.05,this.b+=(i.z-this.b)*.05};var $c=new rt().makeScale(1,-1,1),Ox=new rt().makeScale(1,-1,1);function Xr(i=null){let e=H.d<131.5;if(Xe.refOn.value=e?1:0,D.tv?mn.pinta(tt,dt.position,jc,140,9,10):mn.pinta(tt,dt.position,jc,H.d>157?14:130,sl?9:12,H.d>157?99:sl?21:26),Xt.setClearColor(0,1),e){Xe.mir.value=1;let t=.06;$c.makeScale(1,-1,1),$c.elements[13]=2*t,qi.matrixAutoUpdate=!1,qi.matrixWorldAutoUpdate=!1,qi.matrixWorld.copy($c).multiply(dt.matrixWorld).multiply(Ox),qi.matrixWorldInverse.copy(qi.matrixWorld).invert(),qi.projectionMatrix.copy(dt.projectionMatrix),qi.projectionMatrixInverse.copy(dt.projectionMatrixInverse),ms.visible=!1,jn.M.visible=jn.M.visible&&bt==="bus",Xt.setRenderTarget(Qc),Xt.render(Tt,qi),ms.visible=!0,jn.sube(),Xe.mir.value=0}Xt.setRenderTarget(Qs.S),Xt.render(Tt,dt),Qs.fin(.9/Math.max(.25,Wr),i)}var js=!0;function eu(i){if(js)return;requestAnimationFrame(eu);let e=Math.min(.05,(i-$s)/1e3||.016);i-$s<4||(Gr+=(i-$s-Gr)*.04,$s=i,ll(e),Xr(),D.foto&&(Ld(),D.foto=!1),++Jc>90&&Jc%60===0&&(D.prueba?(Gr>D.prueba[0]*.92&&(Ti=D.prueba[1],rl(),D.tope=1),D.prueba=null):Gr>27&&Ti>.62&&!D.tope&&(D.prueba=[Gr,Ti],Ti=Math.max(.62,Ti*.8),rl(),Jc=30)))}document.addEventListener("visibilitychange",()=>{Ai&&(document.hidden?(js=!0,Ie.calla(.2)):js&&(js=!1,$s=performance.now(),Ie.abre(),requestAnimationFrame(eu)))});function Ld(){let i=Xe.tarj.value,e=D.tf.material.uniforms.k,t=e.value,n=D.car.visible;gn.visible=!1,D.car.visible=!0,Xe.tarj.value=1,D.tv=ge-(dt.aspect<1?5.5:7.5),D.tk=1,e.value=1,ll(0),D.tf.visible=!0,Qs.fi.ne.value=0,Xr(),D.img=ci(1080,1350,(s,r,a)=>{let l=Math.max(r/cn.width,a/cn.height);s.drawImage(cn,(r-cn.width*l)/2,(a-cn.height*l)*.62,cn.width*l,cn.height*l);let c=s.createLinearGradient(0,a*.6,0,a);c.addColorStop(0,"rgba(6,3,4,0)"),c.addColorStop(1,"rgba(6,3,4,.94)"),s.fillStyle=c,s.fillRect(0,a*.6,r,a*.4),s.textAlign="center",s.fillStyle="#fff",s.font="150px Jacquard",s.fillText("Yo ya estoy dentro",r/2,a-150,r-90),s.font='600 44px "Barlow Condensed",sans-serif',s.fillStyle="#ffd9a0",s.fillText("CASTA Y CORAJE \xB7 EL CAMINO AL PIZJU\xC1N",r/2,a-78)}),D.tv=0,D.tk=0,e.value=t,Xe.tarj.value=i,D.car.visible=n}vt("#comp").onclick=async()=>{if(!D.img)return;let i=await new Promise(n=>D.img.toBlob(n,"image/jpeg",.92)),e=new File([i],"Camino al Pizjuan.jpg",{type:"image/jpeg"});try{if(navigator.canShare&&navigator.canShare({files:[e]})){await navigator.share({files:[e],text:"Yo ya estoy dentro. castaycorajesvq.github.io/App"});return}}catch(n){if(n.name==="AbortError")return}let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=e.name,t.click()};vt("#otra").onclick=()=>location.reload();vt("#salir").onclick=()=>{location.href="../../"};vt("#son").onclick=()=>{let i=window.CYCAudio.toggle();vt("#son").setAttribute("aria-pressed",i),vt("#son").classList.toggle("mudo",i)};cn.addEventListener("pointerdown",()=>{D.toque=!0});addEventListener("keydown",()=>{D.toque=!0});async function Bx(){try{rl(),await Tx(),Rx(),D.telas=Jo.map((e,t)=>{let n=Wc(t,Kt),s=Fn(n);return(D.min=D.min||[]).push(n.toDataURL("image/jpeg",.8)),s}),gn.material.uniforms.m.value=D.telas[0],D.buf=0,H.x=Hr(H.d),D.neg=1,ll(.016),Xr(),gn.visible=!0,Xr(),gn.visible=!1,vt("#carga").classList.add("lista");let i=vt("#ir");i.disabled=!1,i.textContent="Salir de casa",i.onclick=()=>{if(!Ai){try{Ie.ini(),Ie.on&&Ie.prepara()}catch(e){console.error(e)}vt("#portada").classList.add("fuera"),vt("#hud").classList.add("on"),D.ne=1,D.neg=1,Ai=wd(),js=!1,$s=performance.now(),requestAnimationFrame(eu)}},window.PRU={GE:mn,tx:On,J:H,Z:Kn,mundo:Tt,est:D,LISTA:tt,U:Xe,S:Ie,cam:dt,rev:Qs,bus:ui,listo:!0,paso(e,t=1/30){for(let n=0;n<e;n++)ll(t);Xr()},ini(){vt("#portada").remove(),Ai=wd()},ve(e,t,n){H.d=e,H.ty=H.yaw=t,H.tp=H.pit=n,er=ge+9e9},suelta(){er=0},elige:e=>ol&&ol(e),anda(e){H.and=e},nivel:Zi,exp:e=>Wr=e,foto(){return Ld(),D.img.toDataURL("image/jpeg",.9)},vis:e=>({buf:gn,vas:yn,tj:hi})[e]}}catch(i){console.error(i),vt("#carga").hidden=!0;let e=vt("#ir");e.textContent="No se ha podido abrir",vt("#aviso").textContent="Tu navegador no puede con este juego o se ha cortado la descarga. Prueba a recargar o a actualizar el m\xF3vil.",window.PRU={error:String(i&&i.stack||i)}}}cn.addEventListener("webglcontextlost",i=>{i.preventDefault(),js=!0,Ie.calla(.2),Ot("El m\xF3vil se ha quedado sin memoria.<br>Recarga la p\xE1gina para seguir.",999),al.classList.add("on")});var Dd=!1;try{Dd=localStorage.getItem("cycMode")==="full"}catch{}Dd?Bx():(vt("#carga").hidden=!0,vt("#ir").textContent="En pruebas",vt("#aviso").textContent="Este juego a\xFAn est\xE1 en pruebas y solo se abre con c\xF3digo de acceso.");})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
