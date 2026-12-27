import * as T from 'three';
const V=(x,y,z)=>new T.Vector3(x,y,z);
export const U={t:{value:0},camP:{value:V(0,0,0)},mir:{value:0},res:{value:new T.Vector2(1,1)},ref:{value:null},refOn:{value:0},fogC:{value:new T.Color(.012,.014,.022)},fogK:{value:.006},dP:{value:Array.from({length:6},()=>V(0,-99,0))},dC:{value:Array.from({length:6},()=>V(0,0,0))},lmR:{value:8},tarj:{value:0},amb:{value:new T.Color(.17,.21,.30)},suel:{value:new T.Color(.10,.085,.08)},exc:{value:0},inf:{value:0}};
export async function gz(u){ const r=await fetch(u); if(!r.ok) throw Error(u+' '+r.status); if(!('DecompressionStream' in self)) throw Error('navegador antiguo'); return await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }
export const LUCES=`uniform vec3 dP[6];uniform vec3 dC[6];vec3 dyn(vec3 p,vec3 n){vec3 s=vec3(0.);for(int i=0;i<6;i++){vec3 l=dP[i]-p;float d2=dot(l,l);float w=max(0.,1.-d2/330.);s+=dC[i]*(max(dot(n,l)/sqrt(d2+.01),0.)*.8+.2)*w*w/(d2+3.6);}return s;}`;
export const NIEBLA=`uniform vec3 fogC;uniform float fogK;vec3 nie(vec3 c,float d){return mix(c,fogC,1.-exp(-d*fogK));}`;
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
  const suelo=['asfalto','acera','losa','albero'].includes(m)&&(k==='A'||k==='B'),muro=['ladrillo','crema','revoco'].includes(m), brillo={coche:.9,cristal:1.3,ventanas:1.7,bajos:1.1,liso:.12}[m]||0, f={coche:'liso',cristal:'liso'}[m]||m, nm=['ladrillo','crema','acera','asfalto','losa','albero','hormigon','revoco'].includes(m),cal=m==='calca';
  return new T.ShaderMaterial({ name:m, glslVersion:T.GLSL3, ...(cal?{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}:{}), uniforms:{...U,tC:{value:tx[f]},tN:{value:nm?tx[f+'_n']:null},tE:{value:tx[f+'_e']||tx[f]},tL:{value:tx['L'+k]},tR:{value:tx.ruido},env:{value:env},bri:{value:brillo}},
  defines:{...(suelo?{SUELO:1}:{}),...(m==='asfalto'?{ASF:1}:{}),...(m==='albero'?{ALB:1}:{}),...(muro?{MURO:1}:{}),...(cal?{CAL:1}:{}),...(brillo&&k!=='D'?{BRI:1}:{}),...(nm?{NM:1}:{}),...(['ventanas','bajos'].includes(m)?{EMT:1}:{}),...(m==='rotulos'?{ROT:1}:{}),...(m==='mosaico'?{MOS:1}:{}),...(m==='cesped'?{CES:1}:{}),...(k==='D'?{EST:1}:{}),...(k==='C'?{TUN:1}:{})},
  vertexShader:`in vec2 uvl;in vec3 col,emi;out vec2 u,ul;out vec3 vc,ve,wp,wn;void main(){u=uv;ul=uvl;vc=col*1.4167;ve=emi;vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;wn=normal;gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`precision highp float;in vec2 u,ul;in vec3 vc,ve,wp,wn;out vec4 o;uniform sampler2D tC,tN,tE,tL,tR,ref;uniform samplerCube env;uniform vec3 camP;uniform vec2 res;uniform float mir,refOn,bri,lmR,t;${LUCES}${NIEBLA}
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
   // manchas grandes, churretes de lluvia y zócalo sucio: rompen la repetición del material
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
  }`});
}
/* ---------- gente ---------- */
/* Personajes de Microsoft Rocketbox (licencia MIT), aligerados: 15 personas, 11 gestos, bufanda propia y camiseta que se tiñe. */
export const VAR={0:[0],1:[1,0],2:[2,6,10,2],3:[3],4:[4,7,4,8],5:[5,8,4,5]},RIT=[1,1,.27,.45,.30,.85,.24,.30,.42,.62,.37,.3,.42],PASO=[[1.09,.87,1.61],[1.34,1.13,1.60],[.87,.80,1.27]];
export function gente(G,luzEn,tx){
  const NB=G.J.nb,FR=G.J.fr,N0=G.J.na,NA=N0+2,tipos=G.J.tipos,NT=tipos.length,A=(C,o)=>new C(G.buf.slice(G.b+o[0],G.b+o[0]+o[1]*C.BYTES_PER_ELEMENT));
  const q16=A(Int16Array,G.J.q),RW=FR*NB*8,bt=new Float32Array(NT*NA*RW); for(let k=0;k<NT;k++){ const o=k*NA*RW,s=k*N0*RW; for(let i=0;i<N0*RW;i++) bt[o+i]=q16[s+i]/32767;
    const mu=k>=9&&k<=11,H=new T.Vector3(mu?-.572:-.633,mu?.988:.977,mu?.058:.10),SR=new T.Vector3(mu?-.175:-.202,mu?1.375:1.427,-.01),q=new T.Quaternion(),qr=new T.Quaternion(),a=new T.Vector3(),b=new T.Vector3(),t=new T.Vector3(),lee=(i,q,t)=>{ q.set(bt[i],bt[i+1],bt[i+2],bt[i+3]).normalize(); t.set(bt[i+4],bt[i+5],bt[i+6]).multiplyScalar(4); };
    for(let f=0;f<FR;f++){ const d=o+N0*RW+f*NB*8,e=o+3*RW+f*NB*8; for(let i=0;i<NB*8;i++) bt[d+i]=bt[e+i]; lee(e+18*8,q,t); a.copy(SR).applyQuaternion(q).add(t); lee(e+20*8,q,t); b.copy(H).applyQuaternion(q).add(t).sub(a).normalize(); qr.setFromUnitVectors(b,t.set(-.34,.40,.80).normalize()); for(let h=18;h<24;h++){ const i=e+h*8,j=d+h*8; lee(i,q,t); t.sub(a).applyQuaternion(qr).add(a).multiplyScalar(.25); q.premultiply(qr); bt.set([q.x,q.y,q.z,q.w,t.x,t.y,t.z],j); } }
    // fila 12: bufanda en alto con las dos manos, meciéndose
    for(let f=0;f<FR;f++){ const d=o+(N0+1)*RW+f*NB*8,e=o+2*RW+f*NB*8,w=Math.sin(f/FR*6.2832)*.26; for(let i=0;i<NB*8;i++) bt[d+i]=bt[e+i]; for(const z of [-1,1]){ const h0=z<0?18:7; lee(e+h0*8,q,t); a.set(z<0?SR.x:-SR.x,SR.y,SR.z).applyQuaternion(q).add(t); lee(e+(h0+2)*8,q,t); b.set(z<0?H.x:-H.x,H.y,H.z).applyQuaternion(q).add(t).sub(a).normalize(); const x=z*.52; t.set(x*Math.cos(w)+.80*Math.sin(w),.80*Math.cos(w)-x*Math.sin(w),.28).normalize(); qr.setFromUnitVectors(b,t); for(let h=h0;h<h0+6;h++){ const i=e+h*8,j=d+h*8; lee(i,q,t); t.sub(a).applyQuaternion(qr).add(a).multiplyScalar(.25); q.premultiply(qr); bt.set([q.x,q.y,q.z,q.w,t.x,t.y,t.z],j); } } } }
  const tb=new T.DataTexture(bt,NB*2,NT*NA*FR,T.RGBAFormat,T.FloatType); tb.needsUpdate=true;
  const mat=L=>new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:{...U,tb:{value:tb},tG:{value:tx.gente},tD:{value:tx.dorsal},imp:{value:0}},defines:{NW:L?2:4,CERCA:L?0:1},vertexShader:`
   in float mt;in vec2 tu;in vec4 jo,we;in vec4 iP,iA,iC1,iC2,iL,iK,iM;uniform sampler2D tb;out vec3 n,wp,rp;out vec2 u;flat out float m,ca;flat out vec4 c1,c2,vk;out vec4 vl;
   vec4 F(int c,float f){return texelFetch(tb,ivec2(c,int(f)),0);}
   vec3 giro(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
   void main(){float f=fract(iA.z)*${FR}.;float f0=floor(f),f1=mod(f0+1.,${FR}.),k=f-f0;float b=(iA.x*${NA}.+iA.y)*${FR}.;vec3 co=vec3(0.);float mb=0.,m0=0.,m1_=0.,mk_=0.;if(iM.z>.01){float g_=fract(iM.y)*${FR}.;m0=floor(g_);mk_=g_-m0;m1_=mod(m0+1.,${FR}.);mb=(iA.x*${NA}.+iM.x)*${FR}.;m0+=mb;m1_+=mb;vec3 P=vec3(0.,iC2.w*.54,0.);co=giro(normalize(F(0,m0)),P)+F(1,m0).xyz*4.-giro(normalize(F(0,b+f0)),P)-F(1,b+f0).xyz*4.;co*=iM.z;}
    vec3 p=position,nn=normal,q=vec3(0.),g=vec3(0.),q2=vec3(0.);float W=0.;
    for(int i=0;i<NW;i++){float w=we[i];if(w<.01)continue;W+=w;int c=int(jo[i])*2;vec4 a0=F(c,b+f0),a1=F(c,b+f1);if(dot(a0,a1)<0.)a1=-a1;vec4 r=normalize(mix(a0,a1,k));vec3 t=mix(F(c+1,b+f0).xyz,F(c+1,b+f1).xyz,k)*4.;vec3 qq=giro(r,p)+t;if(iM.z>.01){int h=c/2;if(h==0||(h>=13&&h<=16)||h>=24){vec4 a2=F(c,m0),a3=F(c,m1_);if(dot(a2,a3)<0.)a3=-a3;vec4 r3=normalize(mix(a2,a3,mk_));qq=mix(qq,giro(r3,p)+mix(F(c+1,m0).xyz,F(c+1,m1_).xyz,mk_)*4.,iM.z);if(iM.z>.5)r=r3;}else qq+=co;}q+=w*qq;g+=w*giro(r,nn);
     #if CERCA
     if(iK.w>.004){float bb=(iA.x*${NA}.+floor(iK.z))*${FR}.+floor(fract(iK.z)*${FR}.);vec4 r2=normalize(F(c,bb));q2+=w*(giro(r2,p)+F(c+1,bb).xyz*4.);}
     #endif
     }
    #if CERCA
    if(iK.w>.004)q=mix(q,q2,iK.w);
    #endif
    q/=W;q*=iA.w;if(mt>1.5){}if(mt>1.5&&iK.x<.5)q=vec3(0.,-50.,0.);float c=cos(iP.w),s=sin(iP.w);mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c);wp=R*q+iP.xyz;n=R*normalize(g+vec3(0.,1e-5,0.));rp=position;m=mt;u=tu;ca=iA.x;c1=iC1;c2=iC2;vl=iL;vk=iK;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
   fragmentShader:`precision highp float;precision highp sampler2DArray;in vec3 n,wp,rp;in vec2 u;flat in float m,ca;flat in vec4 c1,c2,vk;in vec4 vl;out vec4 o;uniform vec3 camP,amb,suel;uniform float mir,imp;uniform sampler2D tD;uniform sampler2DArray tG;${LUCES}${NIEBLA}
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
    o=vec4(nie(c,length(camP-wp)),1.);}`});
  const mats=[mat(0),mat(1)],MX=[26,120],lotes=[];
  const grupo=new T.Group();
  tipos.forEach((t,k)=>[0,1].forEach(L=>{ const q=t.lod[L],g=new T.InstancedBufferGeometry(),p=A(Int16Array,q.p),n=A(Int8Array,q.n),uu=A(Uint16Array,q.u),nv=p.length/3,pf=new Float32Array(p.length),nf=new Float32Array(p.length),uf=new Float32Array(uu.length); for(let a=0;a<p.length;a++){ pf[a]=p[a]/1e4; nf[a]=n[a]/127; } for(let a=0;a<uu.length;a++) uf[a]=uu[a]/8192;
    g.setAttribute('position',new T.BufferAttribute(pf,3)); g.setAttribute('normal',new T.BufferAttribute(nf,3)); g.setAttribute('tu',new T.BufferAttribute(uf,2)); g.setAttribute('mt',new T.BufferAttribute(Float32Array.from(A(Uint8Array,q.m)),1)); g.setAttribute('jo',new T.BufferAttribute(Float32Array.from(A(Uint8Array,q.j)),4)); g.setAttribute('we',new T.BufferAttribute(A(Uint8Array,q.w),4,true)); g.setIndex(new T.BufferAttribute(A(Uint16Array,q.i),1));
    const at={}; for(const a of ['iP','iA','iC1','iC2','iL','iK','iM']){ at[a]=new T.InstancedBufferAttribute(new Float32Array(MX[L]*4),4); at[a].setUsage(T.DynamicDrawUsage); g.setAttribute(a,at[a]); } g.instanceCount=0;
    const M=new T.Mesh(g,mats[L]); M.frustumCulled=false; grupo.add(M); lotes.push({M,g,at,n:0,mx:MX[L],k,L}); }));
  // sombra de contacto
  const sg=new T.InstancedBufferGeometry(); sg.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,0,1,1,0,1,1,0,-1,-1,0,-1]),3)); sg.setIndex([0,1,2,0,2,3]); const sp=new T.InstancedBufferAttribute(new Float32Array(420*4),4); sg.setAttribute('iP',sp); sg.instanceCount=0;
  const sd=new T.InstancedBufferAttribute(new Float32Array(420*4),4); sg.setAttribute('iD',sd); sd.setUsage(T.DynamicDrawUsage); const som=new T.Mesh(sg,new T.ShaderMaterial({glslVersion:T.GLSL3,side:T.DoubleSide,uniforms:{mir:U.mir},transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6,vertexShader:`in vec4 iP,iD;out vec2 q;flat out float f;void main(){vec2 d=iD.xy,s=vec2(-d.y,d.x);q=vec2(position.x*.62,mix(-.62,1.95,position.z*.5+.5));f=iD.z;vec2 w=d*q.y+s*q.x;gl_Position=projectionMatrix*viewMatrix*vec4(iP.xyz+vec3(w.x,.012,w.y),1.);}`,fragmentShader:`precision mediump float;in vec2 q;flat in float f;out vec4 o;uniform float mir;void main(){if(mir>.5)discard;float c=length(q*vec2(1./.40,1./.34)),h=.66*pow(max(1.-c*.72,0.),1.15)+.30*(1.-smoothstep(.2,1.,c));float y=max(q.y,0.)/1.8,an=.17+.10*y;float l=(1.-smoothstep(an*.35,an*1.7,abs(q.x)))*smoothstep(-.12,.12,q.y)*(1.-smoothstep(.15,1.,y))*.62*f;o=vec4(.010,.008,.012,1.-(1.-min(h,.86))*(1.-l));}`})); som.frustumCulled=false; som.renderOrder=2; grupo.add(som);
  // lejanos: figuras planas sacadas de las mismas personas (andan, saltan y miran a donde toca)
  const NL=900,fg=new T.InstancedBufferGeometry(); fg.setAttribute('position',new T.BufferAttribute(new Float32Array([-.575,0,0,.575,0,0,.575,2.3,0,-.575,2.3,0]),3)); fg.setIndex([0,1,2,0,2,3]); const fa={}; for(const a of ['iP','iQ','iL']){ fa[a]=new T.InstancedBufferAttribute(new Float32Array(NL*4),4); fa[a].setUsage(T.DynamicDrawUsage); fg.setAttribute(a,fa[a]); } fg.instanceCount=0; const fm=new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:{...U,tC:{value:null}},vertexShader:`in vec4 iP,iQ,iL;out vec2 u;out vec3 lz,w;uniform vec3 camP;uniform float mir;void main(){vec3 p=iP.xyz;vec2 v=normalize(camP.xz-p.xz);float fr=dot(v,vec2(sin(iP.w),cos(iP.w))),la=dot(vec2(v.y,-v.x),vec2(sin(iP.w),cos(iP.w)));vec2 q=position.xy;p.xz+=vec2(v.y,-v.x)*q.x;p.y+=q.y;float f=iQ.y;if(fr<0.)f+=1.;u=vec2((iQ.x+q.x/1.15+.5)/16.,(f+q.y/2.3)/8.);float I=iL.w;vec3 c=mix(vec3(1.,.74,.48),vec3(.92,.97,1.),step(9.,I));if(I>9.)I-=10.;lz=c*I*.62+vec3(.02,.025,.04);w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
   fragmentShader:`precision highp float;in vec2 u;in vec3 lz,w;out vec4 o;uniform sampler2D tC;uniform vec3 camP;${LUCES}${NIEBLA}void main(){vec4 c=texture(tC,u);if(c.a<.42)discard;vec3 a=c.rgb/max(c.a,.01);o=vec4(nie(a*(lz+dyn(w,vec3(0.,.3,0.))),length(camP-w)),1.);}`}); const FM=new T.Mesh(fg,fm); FM.frustumCulled=false; grupo.add(FM);
  const alturas=tipos.map(t=>t.h);
  function pinta(L,cam,dir,lejos=75,cerca=13,medio=99,tg=9){ const dl=Math.hypot(dir.x,dir.z)||1,ux=dir.x/dl,uz=dir.z/dl; for(const l of lotes) l.n=0; let ns=0,nl=0;
    for(const p of L){ if(p.ocu) continue; const dx=p.x-cam.x,dz=p.z-cam.z,d=Math.hypot(dx,dz); if((d>lejos&&!p.jug)||d<.55) continue; if(d>2){ const f=dx*ux+dz*uz; if(f<-.4||Math.abs(dx*uz-dz*ux)>f*tg+1.3) continue; } if(d>medio&&!p.jug&&p.co!==undefined){ if(nl>=NL) continue; const i=nl++*4; fa.iP.array.set([p.x,p.y+(p.a>3&&!p.mo?Math.abs(Math.sin(p.f*12.57))*.10:0),p.z,p.rr??p.r],i); fa.iQ.array.set([p.co,(p.loc?p.mo:p.a<2)?((p.loc?p.pf:p.f)*2%1<.5?4:6):p.a>3?2:0,0,0],i); fa.iL.array.set(p.l||(p.l=luzEn(p.x,p.y,p.z)),i); continue; } let l=lotes[p.k*2+(d<cerca?0:1)]; if(l.n>=l.mx) l=lotes[p.k*2+1]; if(l.n>=l.mx) continue; const i=l.n++*4,a=l.at;
      const giro_=p.rr??p.r; a.iP.array.set([p.x,p.y,p.z,giro_],i); a.iM.array.set(p.loc&&p.a>1&&p.mk>.01&&p.fila===undefined?[p.fw,p.pf,p.mk,0]:[0,0,0,0],i); { if(p.va===undefined){ p.va=p.anti||p.bfl?0:(p.f*97|0)%4; p.g=p.f; p.fp=p.f; } const V_=VAR[p.a],ro=p.fila??(p.loc&&p.a<2?(p.mo?p.fw:2):p.bfl&&p.a>3?12:p.a===0&&p.cor2?9:(p.ben||p.bd)&&p.a===5?5:V_[p.va%V_.length]),df=((p.f-p.fp)%1+1)%1; p.fp=p.f; { const tt=U.t.value; if(p.roA!==ro){ if(p.roA!==undefined&&tt-(p.tv||-9)<.2){ p.kv=p.roA+Math.min(.999,p.gA||0); p.tc=tt; } p.roA=ro; } p.tv=tt; p.mx=p.tc===undefined?0:Math.max(0,1-(tt-p.tc)/.42); p.mx=p.mx*p.mx*(3-2*p.mx); } p.g=(p.g+(p.loc&&p.a<2&&!p.mo?p.dt_*.2:df*RIT[ro]))%1; p.gA=p.fila!==undefined?p.f:p.loc&&p.mo&&p.a<2?p.pf:p.g; a.iA.array.set([p.k,ro,p.gA,p.e],i); } a.iC1.array.set(p.c1,i); a.iC2.array.set([p.c2[0],p.c2[1],p.c2[2],alturas[p.k]],i); p.ro_[2]=p.kv||0; p.ro_[3]=p.mx; a.iK.array.set(p.ro_,i); a.iL.array.set(p.l||(p.l=luzEn(p.x,p.y,p.z)),i); if(ns<420&&d<46){ const q=p.l,h=Math.hypot(q[0],q[2])||1,k=Math.min(1,h/(Math.abs(q[1])*.6+h+.01)); sd.array.set([-q[0]/h,-q[2]/h,q[3]>9?.25:k*Math.min(1,q[3]*.9),0],ns*4); sp.array.set([p.x,p.y,p.z,0],ns++*4); } }
    for(const l of lotes){ if(l.eq){ l.eq.geometry.instanceCount=l.n; l.eq.visible=l.n>0; } l.g.instanceCount=l.n; l.M.visible=l.n>0; if(l.n) for(const a in l.at){ l.at[a].clearUpdateRanges(); l.at[a].addUpdateRange(0,l.n*4); l.at[a].needsUpdate=true; } } fg.instanceCount=nl; FM.visible=nl>0&&!!fm.uniforms.tC.value; if(nl) for(const a in fa){ fa[a].clearUpdateRanges(); fa[a].addUpdateRange(0,nl*4); fa[a].needsUpdate=true; } sg.instanceCount=ns; som.visible=ns>0; sp.needsUpdate=sd.needsUpdate=true; }
  // dónde tiene la mano derecha (para poner un vaso en ella)
  const HR=20,vq=new T.Quaternion(),v0=new T.Vector3(),v1=new T.Vector3(),giro=(k,ro,f,o,iz)=>{ const b=((k*NA+ro)*FR+f)*NB*8+(iz?9:HR)*8; vq.set(bt[b],bt[b+1],bt[b+2],bt[b+3]).normalize(); const mu=k>=9&&k<=11; o.set((mu?-.572:-.633)*(iz?-1:1),mu?.988:.977,mu?.058:.10).applyQuaternion(vq); o.x+=bt[b+4]*4; o.y+=bt[b+5]*4; o.z+=bt[b+6]*4; return o; };
  function mano(p,o,iz){ if(p.roA===undefined) return null; const f=(p.gA%1+1)%1*FR,i=Math.floor(f)%FR; giro(p.k,p.roA,i,v0,iz).lerp(giro(p.k,p.roA,(i+1)%FR,v1,iz),f-Math.floor(f)); if(p.mx>.004) v0.lerp(giro(p.k,Math.floor(p.kv),Math.floor(p.kv%1*FR),v1,iz),p.mx); const R_=p.rr??p.r,c=Math.cos(R_),s=Math.sin(R_),e=p.e; o.set(p.x+(c*v0.x+s*v0.z)*e,p.y+v0.y*e,p.z+(-s*v0.x+c*v0.z)*e); return o; }
  /* Que nadie flote: el paso sale de lo que cada uno se ha movido de verdad, el cuerpo mira hacia donde anda
     y, si va cantando con los brazos en alto, las piernas siguen andando. */
  function andares(L,dt){ const ang=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)); for(const p of L){ p.dt_=dt; if(p.fijo||p.gr||p.cap||p.fila!==undefined){ p.loc=0; continue; } if(p.ocu&&!p.mo){ p.ax=undefined; continue; }
      if(p.ax===undefined||Math.abs(p.x-p.ax)+Math.abs(p.z-p.az)>.9){ p.ax=p.x; p.az=p.z; p.vx=p.vx||0; p.vz=p.vz||0; if(p.rr===undefined) p.rr=p.r; p.loc=1; p.pf=p.pf??p.f; p.mk=p.mk||0; p.fw=p.fw??0; continue; }
      const k=Math.min(1,dt*7); p.vx+=((p.x-p.ax)/dt-p.vx)*k; p.vz+=((p.z-p.az)/dt-p.vz)*k; p.ax=p.x; p.az=p.z; const v=Math.hypot(p.vx,p.vz); p.mo=p.mo?v>.16:v>.34; const g=p.k===12?2:p.k>=9&&p.k<=11?1:0;
      if(p.mo){ const f=v>(p.fw===9?1.85:2.1)?9:v<(p.fw===1?.98:.86)?1:0; if(f!==p.fw&&(p.tw=(p.tw||0)+dt)>.3){ p.fw=f; p.tw=0; } else if(f===p.fw) p.tw=0; p.pf=(p.pf+v*dt/(PASO[g][p.fw===9?2:p.fw]*p.e))%1; p.rr+=ang(p.rr,Math.atan2(p.vx,p.vz))*Math.min(1,dt*5); } else p.rr+=ang(p.rr,p.r)*Math.min(1,dt*3.5);
      p.mk+=((p.mo?1:0)-p.mk)*Math.min(1,dt*7); } }
  /* antidisturbios: casco, chaleco, espinilleras y escudo sobre el policía, pegados a sus huesos */
  { const P=[],N=[],C=[],B=[],I=[],mete=(g,m,c,h)=>{ g.applyMatrix4(m); const b=P.length/3,p=g.attributes.position,n=g.attributes.normal,ix=g.index; for(let i=0;i<p.count;i++){ P.push(p.getX(i),p.getY(i),p.getZ(i)); N.push(n.getX(i),n.getY(i),n.getZ(i)); C.push(...c); B.push(h); } for(let i=0;i<ix.count;i++) I.push(b+ix.getX(i)); },mx=(x,y,z,a=1,b=1,c=1,rx=0,ry=0,rz=0)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(a,b,c));
    const AZ=[.012,.018,.045,1],NE=[.016,.016,.019,1],GO=[.05,.05,.056,1]; mete(new T.SphereGeometry(1,20,12,0,6.2832,0,1.72),mx(-.016,1.705,.012,.146,.150,.172),AZ,5); mete(new T.SphereGeometry(1,20,6,0,3.1416,.72,.50),mx(-.016,1.735,.035,.156,.150,.172,-.35),[.10,.12,.14,1],5); mete(new T.TorusGeometry(1,.09,6,22,3.1416),mx(-.016,1.70,.012,.146,.146,.16,1.5708),GO,5); mete(new T.CylinderGeometry(1,1,1,18,1),mx(-.016,1.60,-.06,.105,.13,.085),NE,5);
    for(const [y,a,c,h] of [[1.39,.225,.180,.28],[1.13,.215,.182,.32]]) mete(new T.CylinderGeometry(1,1.0,1,20,1),mx(0,y,.0,a,h,c),y>1.3?AZ:NE,y>1.3?3:2); mete(new T.BoxGeometry(1,1,1),mx(0,1.43,.176,.22,.055,.03),[.62,.62,.62,1],3); mete(new T.BoxGeometry(1,1,1),mx(0,1.43,-.178,.27,.07,.03),[.62,.62,.62,1],3);
    for(const s of [-1,1]){ mete(new T.SphereGeometry(1,12,8),mx(s*.235,1.415,-.01,.095,.085,.10),NE,s<0?18:7); mete(new T.SphereGeometry(1,10,8),mx(s*.42,1.215,-.04,.065,.06,.065),GO,s<0?19:8); mete(new T.CylinderGeometry(.078,.062,.40,12,1,false,-1.35,2.7),mx(s*.10,.32,.012,1,1,1),NE,s<0?25:14); }
    mete(new T.CylinderGeometry(.62,.62,1.02,14,1,true,-.42,.84),mx(.20,.60,-.20),[.55,.62,.68,.30],-1); mete(new T.CylinderGeometry(.622,.622,.15,14,1,true,-.40,.80),mx(.20,.83,-.20),[.015,.03,.10,.95],-1); for(const y of [.10,1.10]) mete(new T.CylinderGeometry(.622,.622,.03,14,1,true,-.42,.84),mx(.20,y,-.20),[.04,.04,.045,1],-1);
    const g=new T.InstancedBufferGeometry(),l=[lotes[26],lotes[27]]; const hace=l=>{ const g=new T.InstancedBufferGeometry(); g.setAttribute('position',new T.BufferAttribute(new Float32Array(P),3)); g.setAttribute('normal',new T.BufferAttribute(new Float32Array(N),3)); g.setAttribute('col',new T.BufferAttribute(new Float32Array(C),4)); g.setAttribute('hu',new T.BufferAttribute(new Float32Array(B),1)); g.setIndex(I); for(const a of ['iP','iA','iL','iK']) g.setAttribute(a,l.at[a]); g.instanceCount=0;
      const M=new T.Mesh(g,new T.ShaderMaterial({glslVersion:T.GLSL3,side:T.DoubleSide,transparent:true,uniforms:{...U,tb:{value:tb}},vertexShader:`in vec4 col,iP,iA,iL,iK;in float hu;uniform sampler2D tb;out vec3 n,w;out vec4 c,l;vec4 F(int c,float f){return texelFetch(tb,ivec2(c,int(f)),0);}vec3 giro(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}void main(){c=col;l=iL;float f=fract(iA.z)*${FR}.,f0=floor(f),f1=mod(f0+1.,${FR}.),k=f-f0,b=(iA.x*${NA}.+iA.y)*${FR}.;vec3 q=position,m=normal;if(hu>-.5){int h=int(hu+.5)*2;vec4 a0=F(h,b+f0),a1=F(h,b+f1);if(dot(a0,a1)<0.)a1=-a1;vec4 r=normalize(mix(a0,a1,k));q=giro(r,q)+mix(F(h+1,b+f0).xyz,F(h+1,b+f1).xyz,k)*4.;m=giro(r,m);}q*=iA.w;float C=cos(iP.w),s=sin(iP.w);mat3 R=mat3(C,0.,-s,0.,1.,0.,s,0.,C);w=R*q+iP.xyz;n=R*m;if(iK.y<8.5)w=vec3(0.,-90.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
      fragmentShader:`precision highp float;in vec3 n,w;in vec4 c,l;out vec4 o;uniform vec3 camP,amb,suel;${LUCES}${NIEBLA}void main(){vec3 N=normalize(n),V=camP-w;float d=length(V);V/=d;if(dot(N,V)<0.)N=-N;float I=l.w>9.?l.w-10.:l.w;vec3 L=normalize(l.xyz+vec3(0.,.0001,0.)),lc=vec3(1.,.82,.60)*I;float k=max(dot(N,L)*.7+.3,0.);vec3 q=c.rgb*(lc*k*k*1.3+mix(suel,amb,N.y*.5+.5)+dyn(w,N));float F=pow(1.-max(dot(N,V),0.),4.);q+=(lc*.5+amb)*(F*.45+.03)+lc*pow(max(dot(N,normalize(L+V)),0.),50.)*.7+dyn(w,normalize(N+V))*.05;o=vec4(nie(q,d),min(1.,c.a+F*.4*step(c.a,.5)));}`})); M.frustumCulled=false; M.renderOrder=3; grupo.add(M); l.eq=M; }; l.forEach(hace); }
  return {andares,mano,grupo,pinta,lotes,mats,alturas,lejanos:fm,som,FM};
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
   void main(){vec2 d=v-.5;float r=dot(d,d);vec2 ca=d*r*.0035;vec3 c=vec3(texture(t,v+ca).r,texture(t,v).g,texture(t,v-ca).b);vec3 g=texture(b,v).rgb;if(dof>0.){c=mix(c,g*1.6,dof);}c+=g*.07;c*=1.-vi*smoothstep(.10,.62,r);c=agx(c*EXPO);float l=dot(c,vec3(.3,.6,.1));c=mix(c,vec3(0.),ne);c=mix(c,vec3(1.),fl);c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(v*res+fract(s)*91.)-.5)*.014;o=vec4(c,1.);}`.replace('c=agx(c*EXPO)','c=agx(c*ex)').replace('uniform float s,','uniform float ex,s,'),{t:{value:null},b:{value:null},ex:{value:1},s:{value:0},res:{value:new T.Vector2()},vi:{value:.75},ne:{value:1},fl:{value:0},dof:{value:0}});
  const pasa=(m,d)=>{ q.material=m; r.setRenderTarget(d); r.render(es,cam); };
  return {fi:fi.uniforms,tam(w,h,ms){ S&&S.dispose(); B.forEach(b=>b.dispose()); S=new T.WebGLRenderTarget(w,h,{...op,depthBuffer:true,samples:ms}); B=[]; let a=w,b=h; for(let i=0;i<5;i++){ a=Math.max(2,a>>1); b=Math.max(2,b>>1); B.push(new T.WebGLRenderTarget(a,b,op)); } fi.uniforms.res.value.set(w,h); },
   get S(){return S;},
   fin(um,dest=null){ const ac=r.autoClear; r.autoClear=false; let s=S; B.forEach((b,i)=>{ dn.uniforms.t.value=s.texture; dn.uniforms.px.value.set(.5/s.width,.5/s.height); dn.uniforms.um.value=i?0:um; pasa(dn,b); s=b; }); for(let i=B.length-1;i>0;i--){ up.uniforms.t.value=B[i].texture; up.uniforms.px.value.set(1/B[i].width,1/B[i].height); pasa(up,B[i-1]); } fi.uniforms.t.value=S.texture; fi.uniforms.b.value=B[0].texture; pasa(fi,dest); r.autoClear=ac; }};
}
