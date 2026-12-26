import * as T from 'three';
import {U,LUCES,NIEBLA} from './motor.js';
/* Árboles: tronco y ramas con corteza fotografiada; copa de ramilletes de hojas reales. Dos niveles de detalle que se cruzan por distancia. */
export function arboles(W,L,tx,luzEn){
  const G=new T.Group(),A=(C,o)=>new C(W.buf.slice(W.b+o[0],W.b+o[0]+o[1]*C.BYTES_PER_ELEMENT)),lotes=[];
  const VS=(hoja)=>`in vec4 iP,iL;in vec2 iR;${hoja?'in vec2 ha;':''}out vec2 u;out vec3 w,n;out vec4 l;out float ao,br;uniform float t;void main(){u=uv;l=iL;float c=cos(iR.x),s=sin(iR.x);mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c);vec3 p=position;float h=max(p.y-2.,0.);float v=t*.9+iP.x*.35+iP.z*.21;p.xz+=vec2(sin(v),cos(v*.83))*h*h*.0011;${hoja?'float q=t*2.3+position.x*2.1+position.z*1.7+iP.x;p+=vec3(sin(q),sin(q*1.31+1.),cos(q*.87))*.018*(.6+.4*sin(t*.37+iP.z));ao=ha.x*1.275;br=ha.y*1.275;':'ao=mix(1.,.62,smoothstep(2.4,5.5,position.y));br=1.;'}n=R*normal;w=R*(p*iP.w)+iP.xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
  // luz del cielo por direcciones: más clara y cálida hacia poniente
  const CIELO=`vec3 cie(vec3 N){float a=dot(N,vec3(.70,.16,-.62));vec3 c=mix(vec3(.085,.085,.10),vec3(.21,.235,.31),N.y*.5+.5);return c+vec3(.30,.19,.13)*pow(max(a,0.),2.);}`;
  const mh=new T.ShaderMaterial({glslVersion:T.GLSL3,side:T.DoubleSide,alphaToCoverage:true,uniforms:{...U,tC:{value:tx.hojas}},vertexShader:VS(1),fragmentShader:`precision highp float;in vec2 u;in vec3 w,n;in vec4 l;in float ao,br;out vec4 o;uniform sampler2D tC;uniform vec3 camP;uniform float mir;${LUCES}${NIEBLA}${CIELO}
   void main(){vec2 dx=dFdx(u*2048.),dy=dFdy(u*2048.);float lod=.5*log2(max(max(dot(dx,dx),dot(dy,dy)),1.));vec4 t=texture(tC,u,-.35);float a=t.a*(1.+max(lod-.5,0.)*.24);a=clamp((a-.42)/max(fwidth(a),.0001)+.5,0.,1.);if(a<.06)discard;
   vec3 N=normalize(n),V=camP-w;float d=length(V);V/=d;vec3 Ld=normalize(l.xyz+vec3(0.,.001,0.));vec3 al=t.rgb*br*.92;al=mix(vec3(dot(al,vec3(.3,.6,.1))),al,.70)*vec3(1.,.97,.92);float k=max(dot(N,Ld)*.62+.38,0.);
   // luz que atraviesa la hoja: a contraluz del cielo encendido y de la farola
   float con=pow(max(dot(-V,normalize(vec3(.74,.10,-.66))),0.),3.)*.9+pow(max(dot(-V,Ld),0.),2.)*l.w*.10;
   vec3 c=al*(vec3(1.,.76,.50)*l.w*k*k*.56*mix(.22,1.,ao)+cie(N)*ao*1.75+dyn(w,N)*mix(.35,1.,ao))+al*al*vec3(1.5,1.7,.7)*con*ao*.30;
   o=vec4(nie(c,d),mir>.5?1.:a);}`});
  const mt=e=>new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:{...U,tC:{value:tx[e==='pl'?'corteza_pl':'corteza_ja']}},vertexShader:VS(0),fragmentShader:`precision highp float;in vec2 u;in vec3 w,n;in vec4 l;in float ao,br;out vec4 o;uniform sampler2D tC;uniform vec3 camP;${LUCES}${NIEBLA}${CIELO}void main(){vec3 N=normalize(n);vec3 a=texture(tC,u).rgb;vec3 Ld=normalize(l.xyz+vec3(0.,.001,0.));float k=max(dot(N,Ld)*.8+.2,0.),d=length(camP-w);vec3 c=a*(vec3(1.,.76,.50)*l.w*k*.60+cie(N)*ao*1.35+dyn(w,N));o=vec4(nie(c,d),1.);}`});
  const cort={pl:mt('pl'),ja:mt('ja'),na:mt('na')};
  W.J.forEach((t,k)=>{ const M=L.filter(e=>e[4]===k); if(!M.length) return; const n=M.length,iP=new Float32Array(n*4),iR=new Float32Array(n*2),iL=new Float32Array(n*4);
    t.lod.forEach((q,lo)=>{ const f=(C,o,s)=>{ const a=A(C,o),b=new Float32Array(a.length); for(let i=0;i<a.length;i++) b[i]=a[i]/s; return b; };
      for(const hoja of [0,1]){ const g=new T.InstancedBufferGeometry(); g.setAttribute('position',new T.BufferAttribute(f(Int16Array,hoja?q.hp:q.p,2000),3)); g.setAttribute('normal',new T.BufferAttribute(f(Int8Array,hoja?q.hn:q.n,127),3)); g.setAttribute('uv',new T.BufferAttribute(hoja?f(Uint16Array,q.hu,65535):f(Int16Array,q.u,4096),2));
        if(hoja){ g.setAttribute('ha',new T.BufferAttribute(f(Uint8Array,q.ha,255),2)); const m=g.attributes.position.count/4,I=new Uint16Array(m*6); for(let i=0;i<m;i++) I.set([i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3],i*6); g.setIndex(new T.BufferAttribute(I,1)); } else g.setIndex(new T.BufferAttribute(A(Uint16Array,q.i),1));
        const at={iP:new T.InstancedBufferAttribute(new Float32Array(n*4),4),iL:new T.InstancedBufferAttribute(new Float32Array(n*4),4),iR:new T.InstancedBufferAttribute(new Float32Array(n*2),2)}; for(const a in at){ at[a].setUsage(T.DynamicDrawUsage); g.setAttribute(a,at[a]); } g.instanceCount=0; const X=new T.Mesh(g,hoja?mh:cort[t.e]); X.frustumCulled=false; G.add(X); lotes.push({X,g,at,lo,M}); } }); });
  for(const e of L){ const h=e[4]>4?2.6:5.2,a=luzEn(e[0],e[1]+h*e[3]-1.3,e[2],1); e.l=a; e.c=0; }
  let ux=1e9,uz=1e9; return {G,L,pon(x,z,dx,dz,f,tg=9){ const an=Math.round(Math.atan2(dx,dz)*14)+tg*1e3; if(!f&&Math.hypot(x-ux,z-uz)<.5&&G.userData.a===an) return; ux=x; uz=z; G.userData.a=an; { const l=Math.hypot(dx,dz)||1; dx/=l; dz/=l; }
    for(const e of L){ const a=e[0]-x,b=e[2]-z,d=Math.hypot(a,b); e.c=d>26?1:d<23?0:e.c; { const q=a*dx+b*dz; e.v=d<7||(q>-3&&Math.abs(a*dz-b*dx)<Math.max(q,0)*(tg+.06)+5.5); } }
    for(const q of lotes){ let n=0; for(const e of q.M) if(e.v&&e.c===q.lo){ q.at.iP.array.set([e[0],e[1],e[2],e[3]],n*4); q.at.iL.array.set(e.l,n*4); q.at.iR.array.set([e[5],0],n*2); n++; } q.g.instanceCount=n; q.X.visible=n>0; if(n) for(const a in q.at) q.at[a].needsUpdate=true; } }}; }
