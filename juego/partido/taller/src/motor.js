import * as T from 'three';
const V=(x,y,z)=>new T.Vector3(x,y,z);
export const U={t:{value:0},camP:{value:V(0,0,0)},mir:{value:0},res:{value:new T.Vector2(1,1)},ref:{value:null},refOn:{value:0},fogC:{value:new T.Color(.012,.014,.022)},fogK:{value:.006},dP:{value:Array.from({length:6},()=>V(0,-99,0))},dC:{value:Array.from({length:6},()=>V(0,0,0))},lmR:{value:8},tarj:{value:0},exc:{value:0}};
export async function gz(u){ const r=await fetch(u); if(!r.ok) throw Error(u+' '+r.status); if(!('DecompressionStream' in self)) throw Error('navegador antiguo'); return await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }
const LUCES=`uniform vec3 dP[6];uniform vec3 dC[6];vec3 dyn(vec3 p,vec3 n){vec3 s=vec3(0.);for(int i=0;i<6;i++){vec3 l=dP[i]-p;float d2=dot(l,l);float w=max(0.,1.-d2/900.);s+=dC[i]*(max(dot(n,l)/sqrt(d2+.01),0.)*.8+.2)*w*w/(d2+1.5);}return s;}`;
const NIEBLA=`uniform vec3 fogC;uniform float fogK;vec3 nie(vec3 c,float d){return mix(c,fogC,1.-exp(-d*fogK));}`;
export function lee(buf){ const dv=new DataView(buf),n=dv.getUint32(0,true),J=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n))); return {J,b:4+n,buf}; }
const half=T.DataUtils.fromHalfFloat;
export function malla(W,k,tx,env){
  const s=W.J[k],n=s.n,g=new T.BufferGeometry(),A=(C,o)=>new C(W.buf.slice(W.b+o[0],W.b+o[0]+o[1]*C.BYTES_PER_ELEMENT));
  const P=A(Int16Array,s.p),uv=A(Uint16Array,s.uv),lm=A(Uint16Array,s.lm),nr=A(Int8Array,s.nr),co=A(Uint8Array,s.col),em=A(Uint8Array,s.em);
  const p=new Int16Array(n*16),u=new Float32Array(n*8),l=new Uint16Array(n*8),N=new Int8Array(n*16),c=new Uint8Array(n*16),e=new Float32Array(n*12),I=new Uint32Array(n*6);
  for(let q=0;q<n;q++){ const x=Math.pow(2,em[3*n+q]-128)/255; for(let v=0;v<4;v++){ const i=q*4+v; for(let a=0;a<3;a++){ p[i*4+a]=P[a*n*4+i]; N[i*4+a]=nr[a*n+q]; c[i*4+a]=co[a*n+q]; e[i*3+a]=em[a*n+q]*x; } for(let a=0;a<2;a++){ u[i*2+a]=half(uv[a*n*4+i]); l[i*2+a]=lm[a*n*4+i]; } } I.set([q*4,q*4+1,q*4+2,q*4,q*4+2,q*4+3],q*6); }
  g.setAttribute('position',new T.BufferAttribute(p,4)); g.setAttribute('normal',new T.BufferAttribute(N,4,true)); g.setAttribute('uv',new T.BufferAttribute(u,2)); g.setAttribute('uvl',new T.BufferAttribute(l,2,true)); g.setAttribute('col',new T.BufferAttribute(c,4,true)); g.setAttribute('emi',new T.BufferAttribute(e,3)); g.setIndex(new T.BufferAttribute(I,1));
  const mats=[]; s.g.forEach(([m,a,b],i)=>{ g.addGroup(a*6,b*6,i); mats.push(material(m,k,tx,env)); });
  const M=new T.Mesh(g,mats); M.position.set(...s.c); M.scale.setScalar(s.s); M.frustumCulled=false; M.updateMatrixWorld(); M.matrixAutoUpdate=false; return M;
}
function material(m,k,tx,env){
  const suelo=(m==='asfalto'||(m==='acera'))&&(k==='A'||k==='B'), brillo={coche:.9,cristal:1.3,ventanas:.7,bajos:.45,liso:.12}[m]||0, f={coche:'liso',cristal:'liso'}[m]||m, nm=['ladrillo','acera','asfalto','hormigon','revoco','malla'].includes(m);
  return new T.ShaderMaterial({ name:m, glslVersion:T.GLSL3, uniforms:{...U,tC:{value:tx[f]},tN:{value:nm?tx[f+'_n']:null},tE:{value:tx[f+'_e']||tx[f]},tL:{value:tx['L'+k]},tR:{value:tx.hormigon},env:{value:env},bri:{value:brillo}},
  defines:{...(suelo?{SUELO:1}:{}),...(m==='asfalto'?{ASF:1}:{}),...(brillo&&k!=='D'?{BRI:1}:{}),...(nm?{NM:1}:{}),...(['ventanas','bajos'].includes(m)?{EMT:1}:{}),...(m==='rotulos'?{ROT:1}:{}),...(m==='mosaico'?{MOS:1}:{}),...(m==='cesped'?{CES:1}:{}),...(k==='D'?{EST:1}:{}),...(k==='C'?{TUN:1}:{})},
  vertexShader:`in vec2 uvl;in vec3 col,emi;out vec2 u,ul;out vec3 vc,ve,wp,wn;void main(){u=uv;ul=uvl;vc=col*1.4167;ve=emi;vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;wn=normal;gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`precision highp float;in vec2 u,ul;in vec3 vc,ve,wp,wn;out vec4 o;uniform sampler2D tC,tN,tE,tL,tR,ref;uniform samplerCube env;uniform vec3 camP;uniform vec2 res;uniform float mir,refOn,bri,lmR,t;${LUCES}${NIEBLA}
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
  }`});
}
/* ---------- gente ---------- */
const NB=21,FR=32;
export function gente(G,luzEn,tx){
  const tipos=['hombre','mayor','mujer','chico'],W=NB*3,H=6*FR*4,bt=new Float32Array(W*H*4),A=(C,o)=>new C(G.buf.slice(G.b+o[0],G.b+o[0]+o[1]*C.BYTES_PER_ELEMENT));
  tipos.forEach((t,k)=>bt.set(A(Float32Array,G.J[t].b),k*6*FR*W*4));
  const tb=new T.DataTexture(bt,W,H,T.RGBAFormat,T.FloatType); tb.needsUpdate=true;
  const mat=L=>new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:{...U,tb:{value:tb},tD:{value:tx.dorsal},alt:{value:0},imp:{value:0}},defines:{NW:L?2:4},vertexShader:`
   in float mt;in vec4 jo,we;in vec4 iP,iA,iC1,iC2,iL,iK;uniform sampler2D tb;out vec3 n,wp,rp;flat out float m;flat out vec4 c1,c2,vk;out vec4 vl;
   vec4 F(float j,int r,float f){return texelFetch(tb,ivec2(int(j)*3+r,int(f)),0);}
   void main(){float f=fract(iA.z)*32.;float f0=floor(f),f1=mod(f0+1.,32.),k=f-f0;float b=iA.x*192.+iA.y*32.;vec4 p=vec4(position,1.);vec3 nn=normal;if(mt>3.5&&mt<4.5){vec2 fc=vec2(position.x>0.?.15:-.15,.07);p.xyz+=normal*vec3(.008,.006,.010);nn=normalize(normal*.45+normalize(vec3(position.x-fc.x,.05,(position.z-fc.y)*.4)));}if(mt>.5&&mt<1.5)p.xyz+=normal*.006;vec3 q=vec3(0.),g=vec3(0.);float W=0.;
    for(int i=0;i<NW;i++){float w=we[i];if(w<.01)continue;W+=w;vec4 r0=mix(F(jo[i],0,b+f0),F(jo[i],0,b+f1),k),r1=mix(F(jo[i],1,b+f0),F(jo[i],1,b+f1),k),r2=mix(F(jo[i],2,b+f0),F(jo[i],2,b+f1),k);q+=w*vec3(dot(r0,p),dot(r1,p),dot(r2,p));g+=w*vec3(dot(r0.xyz,nn),dot(r1.xyz,nn),dot(r2.xyz,nn));}
    q/=W;q*=iA.w;float c=cos(iP.w),s=sin(iP.w);mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c);wp=R*q+iP.xyz;n=R*normalize(g);rp=position;m=mt;c1=iC1;c2=iC2;vl=iL;vk=iK;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
   fragmentShader:`precision highp float;in vec3 n,wp,rp;flat in float m;flat in vec4 c1,c2,vk;in vec4 vl;out vec4 o;uniform vec3 camP;uniform float mir,imp;uniform sampler2D tD;${LUCES}${NIEBLA}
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
    o=vec4(nie(c,length(camP-wp)),1.);}`});
  const mats=[mat(0),mat(1)],MX=[60,240],lotes=[];
  const grupo=new T.Group();
  tipos.forEach((t,k)=>[0,1].forEach(L=>{ const q=G.J[t].lod[L],g=new T.InstancedBufferGeometry(),p=A(Int16Array,q.p),n=A(Int8Array,q.n),i=A(Uint16Array,q.i),m=A(Uint8Array,q.m),j=A(Uint8Array,q.j),w=A(Uint8Array,q.w),nv=p.length/3,pf=new Float32Array(p.length),nf=new Float32Array(p.length); for(let a=0;a<p.length;a++){ pf[a]=p[a]/1e4; nf[a]=n[a]/127; }
    g.setAttribute('position',new T.BufferAttribute(pf,3)); g.setAttribute('normal',new T.BufferAttribute(nf,3)); g.setAttribute('mt',new T.BufferAttribute(Float32Array.from(m),1)); g.setAttribute('jo',new T.BufferAttribute(Float32Array.from(j),4)); g.setAttribute('we',new T.BufferAttribute(w,4,true)); g.setIndex(new T.BufferAttribute(i,1));
    const at={}; for(const a of ['iP','iA','iC1','iC2','iL','iK']){ at[a]=new T.InstancedBufferAttribute(new Float32Array(MX[L]*4),4); at[a].setUsage(T.DynamicDrawUsage); g.setAttribute(a,at[a]); } g.instanceCount=0;
    const M=new T.Mesh(g,mats[L]); M.frustumCulled=false; grupo.add(M); lotes.push({M,g,at,n:0,mx:MX[L],k,L}); }));
  // sombra de contacto
  const sg=new T.InstancedBufferGeometry(); sg.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,0,1,1,0,1,1,0,-1,-1,0,-1]),3)); sg.setIndex([0,1,2,0,2,3]); const sp=new T.InstancedBufferAttribute(new Float32Array(420*4),4); sg.setAttribute('iP',sp); sg.instanceCount=0;
  const som=new T.Mesh(sg,new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:{mir:U.mir},transparent:true,depthWrite:false,vertexShader:`in vec4 iP;out vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*viewMatrix*vec4(iP.xyz+vec3(position.x*.48,.02,position.z*.48),1.);}`,fragmentShader:`precision mediump float;in vec2 q;out vec4 o;uniform float mir;void main(){if(mir>.5)discard;float r=length(q);o=vec4(0.,0.,0.,.62*pow(max(1.-r,0.),1.3));}`})); som.frustumCulled=false; som.renderOrder=2; grupo.add(som);
  // lejanos: figuras planas sacadas de las mismas personas (andan, saltan y miran a donde toca)
  const NL=900,fg=new T.InstancedBufferGeometry(); fg.setAttribute('position',new T.BufferAttribute(new Float32Array([-.575,0,0,.575,0,0,.575,2.3,0,-.575,2.3,0]),3)); fg.setIndex([0,1,2,0,2,3]); const fa={}; for(const a of ['iP','iQ','iL']){ fa[a]=new T.InstancedBufferAttribute(new Float32Array(NL*4),4); fa[a].setUsage(T.DynamicDrawUsage); fg.setAttribute(a,fa[a]); } fg.instanceCount=0; const fm=new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:{...U,tC:{value:null}},vertexShader:`in vec4 iP,iQ,iL;out vec2 u;out vec3 lz,w;uniform vec3 camP;uniform float mir;void main(){vec3 p=iP.xyz;vec2 v=normalize(camP.xz-p.xz);float fr=dot(v,vec2(sin(iP.w),cos(iP.w))),la=dot(vec2(v.y,-v.x),vec2(sin(iP.w),cos(iP.w)));vec2 q=position.xy;p.xz+=vec2(v.y,-v.x)*q.x;p.y+=q.y;float f=iQ.y;if(fr<0.)f+=1.;u=vec2((iQ.x+q.x/1.15+.5)/8.,(f+q.y/2.3)/8.);float I=iL.w;vec3 c=mix(vec3(1.,.74,.48),vec3(.92,.97,1.),step(9.,I));if(I>9.)I-=10.;lz=c*I*.62+vec3(.02,.025,.04);w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
   fragmentShader:`precision highp float;in vec2 u;in vec3 lz,w;out vec4 o;uniform sampler2D tC;uniform vec3 camP;${LUCES}${NIEBLA}void main(){vec4 c=texture(tC,u);if(c.a<.42)discard;vec3 a=c.rgb/max(c.a,.01);o=vec4(nie(a*(lz+dyn(w,vec3(0.,.3,0.))),length(camP-w)),1.);}`}); const FM=new T.Mesh(fg,fm); FM.frustumCulled=false; grupo.add(FM);
  const alturas=tipos.map(t=>G.J[t].h);
  function pinta(L,cam,dir,lejos=75,cerca=13,medio=99){ for(const l of lotes) l.n=0; let ns=0,nl=0;
    for(const p of L){ if(p.ocu) continue; const dx=p.x-cam.x,dz=p.z-cam.z,d=Math.hypot(dx,dz); if((d>lejos&&!p.jug)||d<.35) continue; if(d>3&&(dx*dir.x+dz*dir.z)<-.15*d) continue; if(d>medio&&!p.jug&&p.co!==undefined){ if(nl>=NL) continue; const i=nl++*4; fa.iP.array.set([p.x,p.y+(p.a>3?Math.abs(Math.sin(p.f*12.57))*.10:0),p.z,p.r],i); fa.iQ.array.set([p.co,p.a<2?(p.f*2%1<.5?4:6):p.a>3?2:0,0,0],i); fa.iL.array.set(p.l||(p.l=luzEn(p.x,p.y,p.z)),i); continue; } let l=lotes[p.k*2+(d<cerca?0:1)]; if(l.n>=l.mx) l=lotes[p.k*2+1]; if(l.n>=l.mx) continue; const i=l.n++*4,a=l.at;
      a.iP.array.set([p.x,p.y,p.z,p.r],i); a.iA.array.set([p.k,p.a,p.f,p.e],i); a.iC1.array.set(p.c1,i); a.iC2.array.set([p.c2[0],p.c2[1],p.c2[2],alturas[p.k]],i); a.iK.array.set(p.v,i); a.iL.array.set(p.l||(p.l=luzEn(p.x,p.y,p.z)),i); if(ns<420&&d<40) sp.array.set([p.x,p.y,p.z,0],ns++*4); }
    for(const l of lotes){ l.g.instanceCount=l.n; l.M.visible=l.n>0; if(l.n) for(const a in l.at){ l.at[a].clearUpdateRanges(); l.at[a].addUpdateRange(0,l.n*4); l.at[a].needsUpdate=true; } } fg.instanceCount=nl; FM.visible=nl>0&&!!fm.uniforms.tC.value; if(nl) for(const a in fa){ fa[a].clearUpdateRanges(); fa[a].addUpdateRange(0,nl*4); fa[a].needsUpdate=true; } sg.instanceCount=ns; som.visible=ns>0; sp.needsUpdate=true; }
  return {grupo,pinta,lotes,mats,alturas,lejanos:fm,som,FM};
}
/* ---------- revelado: resplandor, exposición, grano ---------- */
export function revelado(r){
  const op={type:T.HalfFloatType,magFilter:T.LinearFilter,minFilter:T.LinearFilter,depthBuffer:false}; let S,B=[],E=null; const cam=new T.OrthographicCamera(-1,1,1,-1,0,1),q=new T.Mesh(new T.PlaneGeometry(2,2)); q.frustumCulled=false; const es=new T.Scene(); es.add(q);
  const vs=`out vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,sh=(f,u,x)=>new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:u,vertexShader:vs,fragmentShader:`precision highp float;in vec2 v;out vec4 o;`+f,depthTest:false,depthWrite:false,...x});
  const dn=sh(`uniform sampler2D t;uniform vec2 px;uniform float um;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 q=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=min(texture(t,v+q*px).rgb,vec3(40.));}c*=.25;if(um>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(um*.5,um*2.,m);}o=vec4(c,1.);}`,{t:{value:null},px:{value:new T.Vector2()},um:{value:0}});
  const up=sh(`uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture(t,v).rgb*4.;for(int i=0;i<4;i++){vec2 q=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=texture(t,v+q*px).rgb*2.;c+=texture(t,v+(i<2?vec2(q.x,0.):vec2(0.,q.x))*px*2.).rgb;}o=vec4(c/16.,1.);}`,{t:{value:null},px:{value:new T.Vector2()}},{blending:T.AdditiveBlending,transparent:true});
  const fi=sh(`uniform sampler2D t,b;uniform vec2 res;uniform float s,vi,ne,fl,dof;
   vec3 agx(vec3 c){c=max(c,0.);const mat3 A=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);const mat3 I=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);const mat3 R=mat3(vec3(.6274,.0691,.0164),vec3(.3293,.9195,.0880),vec3(.0433,.0113,.8956));const mat3 Q=mat3(vec3(1.6605,-.1246,-.0182),vec3(-.5876,1.1329,-.1006),vec3(-.0728,-.0083,1.1187));c=A*(R*c);c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.28));c=mix(vec3(l),c,1.28);c=I*c;c=pow(max(vec3(0.),c),vec3(2.2));return clamp(Q*c,0.,1.);}
   float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   void main(){vec2 d=v-.5;float r=dot(d,d);vec2 ca=d*r*.010;vec3 c=vec3(texture(t,v+ca).r,texture(t,v).g,texture(t,v-ca).b);vec3 g=texture(b,v).rgb;if(dof>0.){c=mix(c,g*1.6,dof);}c+=g*.10;c*=1.-vi*smoothstep(.10,.62,r);c=agx(c*EXPO);float l=dot(c,vec3(.3,.6,.1));c=mix(c,vec3(0.),ne);c=mix(c,vec3(1.),fl);c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(v*res+fract(s)*91.)-.5)*.035;o=vec4(c,1.);}`.replace('c=agx(c*EXPO)','c=agx(c*ex)').replace('uniform float s,','uniform float ex,s,'),{t:{value:null},b:{value:null},ex:{value:1},s:{value:0},res:{value:new T.Vector2()},vi:{value:.75},ne:{value:1},fl:{value:0},dof:{value:0}});
  const pasa=(m,d)=>{ q.material=m; r.setRenderTarget(d); r.render(es,cam); };
  return {fi:fi.uniforms,tam(w,h,ms){ S&&S.dispose(); B.forEach(b=>b.dispose()); S=new T.WebGLRenderTarget(w,h,{...op,depthBuffer:true,samples:ms}); B=[]; let a=w,b=h; for(let i=0;i<5;i++){ a=Math.max(2,a>>1); b=Math.max(2,b>>1); B.push(new T.WebGLRenderTarget(a,b,op)); } fi.uniforms.res.value.set(w,h); },
   get S(){return S;},
   fin(um,dest=null){ const ac=r.autoClear; r.autoClear=false; let s=S; B.forEach((b,i)=>{ dn.uniforms.t.value=s.texture; dn.uniforms.px.value.set(.5/s.width,.5/s.height); dn.uniforms.um.value=i?0:um; pasa(dn,b); s=b; }); for(let i=B.length-1;i>0;i--){ up.uniforms.t.value=B[i].texture; up.uniforms.px.value.set(1/B[i].width,1/B[i].height); pasa(up,B[i-1]); } fi.uniforms.t.value=S.texture; fi.uniforms.b.value=B[0].texture; pasa(fi,dest); r.autoClear=ac; }};
}
