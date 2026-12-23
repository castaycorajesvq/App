/* castaycorajesvq · Motor de punto: tela viva y bufanda en WebGL2, sin librerías. */
(function(){
'use strict';
const COM=`#version 300 es
precision highp float;precision highp int;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float nit(vec2 q){vec2 f=fwidth(q);return 1.-smoothstep(.22,.55,max(f.x,f.y));}
// un punto de media: dos patas en V. devuelve altura
float alt(vec2 q){float m=abs(fract(q.x)-.5);float s=fract(q.y+m*.95);float b=1.-pow(abs(m-.25)/.25,2.4);float a=pow(max(0.,sin(3.14159*s)),.45);return max(0.,b)*(.35+.65*a);}
vec2 celda(vec2 q){float m=abs(fract(q.x)-.5);return vec2(floor(q.x),floor(q.y+m*.95));}
vec3 luz(vec3 col,float oro,vec2 q,vec3 N,float bri,vec3 V,float ni){
 float e=.06,h=alt(q);float hx=alt(q+vec2(e,0.))-alt(q-vec2(e,0.)),hy=alt(q+vec2(0.,e))-alt(q-vec2(0.,e));
 vec3 n=normalize(N*1.25+vec3(-hx*1.1,hy*1.1,0.)*ni);
 vec3 L=normalize(vec3(-.45,.62,.72));float d=max(0.,dot(n,L));
 float m=abs(fract(q.x)-.5),fib=.93+.07*sin((q.y*1.0+m*2.6)*34.+m*50.);
 float ao=.46+.54*smoothstep(0.,.7,h);
 ao=mix(.86,ao,ni);fib=mix(1.,fib,ni);
 vec3 c=col*(.44+.92*d)*ao*fib;
 vec3 H=normalize(L+V);float sp=pow(max(0.,dot(n,H)),22.);
 float g=h2(celda(q)+floor(m*8.));
 c+=oro*vec3(1.,.86,.5)*(sp*.85+pow(max(0.,sin(g*40.+bri*7.+q.y*.21)),24.)*.75*h*ni);
 c+=(1.-oro)*sp*.05;
 return c;}
`;
const VF=`#version 300 es
in vec2 p;out vec2 v;void main(){v=p;gl_Position=vec4(p,.999,1.);}`;
const FF=COM+`in vec2 v;out vec4 o;uniform vec2 R;uniform float T,C,Q,B,G;uniform sampler2D X,Y,Z;uniform vec3 O[5];uniform vec3 D;
void main(){vec2 p=vec2(v.x,-v.y)*.5*R;              // px desde el centro, y hacia abajo
 vec2 g=vec2(0.);float u=1./max(R.x,1.);
 vec2 k=p*u*6.2832;                                   // pliegues lentos
 g+=vec2(1.1,.35)*cos(dot(k,vec2(1.1,.35))+T*.55)*.16;
 g+=vec2(-.5,1.)*cos(dot(k,vec2(-.5,1.))*1.3-T*.42)*.13;
 g+=vec2(1.7,-.9)*cos(dot(k,vec2(1.7,-.9))*.9+T*.7)*.05;
 g*=Q;
 for(int i=0;i<5;i++){vec2 r=p-O[i].xy;float a=T-O[i].z;if(a<0.||a>2.6)continue;float l=length(r)*u+1e-4;float w=l-a*.62;g+=normalize(r+1e-3)*(-w)*exp(-w*w*190.)*exp(-a*1.7)*26.;}
 {vec2 r=(p-D.xy)*u;float e=exp(-dot(r,r)*26.);g+=-r*e*D.z*9.;}
 vec2 q=((p-g*R.x*.035)/vec2(C,C*.82)+vec2(160.,256.))/G;
 vec2 c=celda(q);if(G>1.5)c=vec2(floor(q.x*2.),floor((q.y+abs(fract(q.x)-.5)*.95)*2.-.25));ivec2 i=ivec2(clamp(c,vec2(0.),vec2(319.,511.)));
 float t0=texelFetch(Z,i,0).r;float a=clamp((T-t0)/.34,0.,1.);
 vec4 x=a<.5?texelFetch(X,i,0):texelFetch(Y,i,0);float gi=abs(cos(3.14159*a));
 vec2 qq=q;float fx=fract(q.x)-.5;qq.x=floor(q.x)+.5+clamp(fx/max(gi,.12),-.5,.5);
 vec3 N=normalize(vec3(-g*1.15,1.));N.y=-N.y;
 vec3 col=luz(x.rgb,step(x.a,.9),qq,N,B+a*3.,vec3(0.,0.,1.),nit(q));
 col*=mix(.25,1.,gi);
 float vi=1.-dot(v*.62,v*.62)*.38;o=vec4(col*vi,1.);}`;
const VE=`#version 300 es
in vec3 p;in vec2 t;in vec3 n;in float k;out vec2 v;out vec3 N;out float K;uniform vec3 M;uniform vec2 R,G;uniform vec3 S;
vec3 gir(vec3 a){float cy=cos(G.x),sy=sin(G.x),cx=cos(G.y),sx=sin(G.y);a=vec3(a.x*cy+a.z*sy,a.y,-a.x*sy+a.z*cy);return vec3(a.x,a.y*cx-a.z*sx,a.y*sx+a.z*cx);}
void main(){v=t;K=k;vec3 a=gir(p+S);N=gir(n);float w=1.-a.z/2600.;vec2 q=(a.xy-M.xy)*M.z*2./R;gl_Position=vec4(q.x,-q.y,-a.z/3000.*w,w);}`;
const FC=COM+`in vec2 v;in vec3 N;in float K;out vec4 o;uniform sampler2D X;uniform float B;uniform vec2 G;uniform float P;
void main(){vec2 z=abs(v-.5)*vec2(1000.,1250.)-vec2(500.,625.)+46.;float d=length(max(z,0.))-46.;
 if(P>.5){float s=1.-smoothstep(-70.,46.,d);o=vec4(0.,0.,0.,.5*s);return;}
 if(d>0.)discard;vec4 c=texture(X,v);
 if(K>.5){o=vec4(c.rgb*.62,1.);return;}
 float f=dot(v-.5,vec2(.8,.6))+G.x*1.5+G.y*1.1;float s=exp(-pow(f*3.2-.55,2.)*7.);
 vec3 ir=.5+.5*cos(6.283*(v.x*.9+v.y*.7+G.x*1.7+G.y+vec3(0.,.33,.67)));
 float br=smoothstep(-6.,-2.,d);
 float mt=1.-c.a;                                      // alfa bajo: hilo metálico
 vec3 col=c.rgb+s*(.05+.10*ir)*(.35+min(1.,length(G)*3.));
 col+=mt*(ir*.55+.25)*pow(max(0.,sin(v.y*900.+h2(floor(v*vec2(300.,370.)))*30.+B*5.)),6.);
 col+=br*.12;o=vec4(col,1.);}`;
const FB=COM+`in vec2 v;in vec3 N;in float K;out vec4 o;uniform sampler2D X,W;uniform float B,F,P,E;uniform vec2 Z;
void main(){
 if(P>.5){float a=K>.5?.5:smoothstep(0.,.16,v.x)*smoothstep(1.,.84,v.x);if(v.y>F)discard;o=vec4(0.,0.,0.,.34*a);return;}
 vec3 n=normalize(N);n.y=-n.y;if(n.z<0.)n=-n;
 if(K>.5){if(F<Z.y)discard;float m=v.x-.5;float tw=sin((v.y*5.+m*1.3)*6.283);vec3 c=K<1.5?vec3(.97,.96,.94):vec3(.86,.83,.80);
  o=vec4(c*(.55+.45*sqrt(max(0.,1.-m*m*4.)))*(.8+.2*tw),1.);return;}
 vec2 q=vec2(v.x*Z.x,v.y);vec2 c=celda(q);if(c.y>=F||c.y<0.)discard;
 vec4 x=texelFetch(X,ivec2(clamp(c,vec2(0.),Z-1.)),0);float ni=nit(q);
 if(c.y>=E){                                        // remate: mismo punto, pero cada pata lleva su color y cada vuelta dos
  float m=abs(fract(q.x)-.5);vec2 l=vec2((floor(q.x*2.)+.5)/2.,(floor((q.y+m*.95)*2.)+.5)/2.-.24);vec2 fz=vec2(Z.x,Z.y-E);
  vec3 a=textureLod(W,vec2(l.x,l.y-E)/fz,.45).rgb,b=texture(W,vec2(q.x,q.y-E)/fz).rgb;x=vec4(mix(b,a,ni),1.);x.rgb=clamp((x.rgb-.5)*1.12+.5,0.,1.);}
 float nw=clamp((F-c.y)/3.,0.,1.);
 o=vec4(luz(x.rgb,step(x.a,.9),q,n,B,vec3(0.,0.,1.),ni)+(1.-nw)*.25,1.);}`;
window.Tela=function(cv){
 const gl=cv.getContext('webgl2',{antialias:true,alpha:false,preserveDrawingBuffer:false,powerPreference:'high-performance'});if(!gl)return null;
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
 const pr=(a,b)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,a));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,b));['p','t','n','k'].forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const k=gl.getActiveUniform(p,i).name;u[k.replace('[0]','')]=gl.getUniformLocation(p,k)}return{p,u}};
 const pf=pr(VF,FF),pc=pr(VE,FC),pb=pr(VE,FB);
 const TW=320,TH=512,viejo=new Uint8Array(TW*TH*4).fill(255),nuevo=new Uint8Array(TW*TH*4).fill(255),tm=new Float32Array(TW*TH).fill(-9);
 const tex=(w,h,i,f,t,d,lin)=>{const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);if(d!==undefined)gl.texImage2D(gl.TEXTURE_2D,0,i,w,h,0,f,t,d);const m=lin?gl.LINEAR:gl.NEAREST;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,m);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,m);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return x};
 const tV=tex(TW,TH,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,viejo),tN=tex(TW,TH,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,nuevo),tT=tex(TW,TH,gl.R32F,gl.RED,gl.FLOAT,tm);
 const tCara=tex(1,1,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4),1),tDorso=tex(1,1,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4),1),tFin=tex(1,1,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4),1),tBuf=tex(1,1,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
 const vF=gl.createVertexArray();gl.bindVertexArray(vF);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 const malla=(dat,idx,dyn)=>{const v=gl.createVertexArray(),b=gl.createBuffer(),e=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,dat,dyn?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);[[3,0],[2,12],[3,20],[1,32]].forEach(([n,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,36,o)});gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW);return{v,b,n:idx.length}};
 const plano=(z,k,esp)=>{const a=500,b=625,q=[];[[-a,-b,0,0],[a,-b,1,0],[-a,b,0,1],[a,b,1,1]].forEach(([x,y,u,w])=>q.push(x,y,z,esp?1-u:u,w,0,0,1,k));return malla(new Float32Array(q),new Uint16Array([0,1,2,1,3,2]))};
 const cara=plano(0,0),dorso=plano(-18,0,1),cantos=[-3,-6,-9,-12,-15].map(z=>plano(z,1)),sombra=plano(0,0);
 /* bufanda: cuerda de verlet con anchura */
 const NJ=44,NU=10,FL=22,FS=6,nv=(NJ+1)*(NU+1)+FL*(FS+1)*2,vd=new Float32Array(nv*9),ix=[];
 for(let j=0;j<NJ;j++)for(let i=0;i<NU;i++){const a=j*(NU+1)+i,b=a+NU+1;ix.push(a,a+1,b,a+1,b+1,b)}
 const f0=(NJ+1)*(NU+1);for(let f=0;f<FL;f++)for(let s=0;s<FS;s++){const a=f0+(f*(FS+1)+s)*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}
 const buf=malla(vd,new Uint16Array(ix),1),nod=[];let bz={cols:40,filas:10,ancho:300,largo:300,x:-280,y:-640};
 function cuelga(){nod.length=0;for(let j=0;j<=NJ+4;j++){const y=j*bz.largo/NJ;nod.push({x:0,y,z:8,px:0,py:y,pz:8})}}
 function fisica(t,fx,viento){const seg=bz.largo/NJ;for(let j=1;j<nod.length;j++){const a=nod[j],v=j/NJ;const vx=(a.x-a.px)*.965,vy=(a.y-a.py)*.965,vz=(a.z-a.pz)*.95;a.px=a.x;a.py=a.y;a.pz=a.z;
   a.x+=vx+fx*v+viento*.05*Math.sin(t*.9+v*2.2);a.y+=vy+.55;a.z+=vz+viento*(.10*Math.sin(t*1.7-v*5.)+.05*Math.sin(t*2.9-v*9.))}
  for(let r=0;r<7;r++)for(let j=1;j<nod.length;j++){const a=nod[j-1],b=nod[j];let dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,l=Math.hypot(dx,dy,dz)||1,k=(l-seg)/l;if(j>1){a.x+=dx*k*.5;a.y+=dy*k*.5;a.z+=dz*k*.5;k*=.5}b.x-=dx*k;b.y-=dy*k;b.z-=dz*k;if(b.z<8)b.z=8;if(b.z>150)b.z=150}}
 function levanta(t){let o=0;const W=bz.ancho,p=(j,u)=>{const a=nod[j],v=j/NJ,q=(u-.5),z=Math.min(1,v*2.2)*(6*Math.sin(u*8.+v*3.+t*.8)+5*Math.sin(u*4.-v*7.-t*.6));return[bz.x+a.x+q*W*(1-.03*Math.sin(v*6)),bz.y+a.y+q*a.x*.05,a.z+4+z]};
  const P=(j,u)=>{const a=p(j,u),b=p(j,Math.min(1,u+.05)),c=p(j,Math.max(0,u-.05)),d=p(Math.min(NJ+3,j+1),u),e=p(Math.max(0,j-1),u);const x=[b[0]-c[0],b[1]-c[1],b[2]-c[2]],y=[d[0]-e[0],d[1]-e[1],d[2]-e[2]];let n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];const l=Math.hypot(...n)||1;return[a,[n[0]/l*1.6,n[1]/l*1.6,n[2]/l]]};
  for(let j=0;j<=NJ;j++)for(let i=0;i<=NU;i++){const u=i/NU,[a,n]=P(j,u);vd.set([a[0],a[1],a[2],u,j/NJ*bz.filas,n[0],n[1],n[2],0],o);o+=9}
  const fl=Math.min(92,bz.ancho*.24),an=W/FL*.74;for(let f=0;f<FL;f++){const u=(f+.5)/FL,[a]=P(NJ,u),k=f%2?1:2;for(let s=0;s<=FS;s++){const v=s/FS,dx=(nod[NJ].x-nod[NJ-3].x)*v*1.6+Math.sin(f*2.3+t*1.3+v*2)*5*v,w=an*(1-.25*v);for(const m of[-1,1]){vd.set([a[0]+dx+m*w/2,a[1]-3+v*fl*(1-.06*(f%3)),a[2]+Math.sin(f+v*3+t)*3,(m+1)/2,v,0,0,1,k],o);o+=9}}}
  gl.bindBuffer(gl.ARRAY_BUFFER,buf.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,vd)}
 const est={t:0,celda:6,pliegue:1,brillo:0,ondas:Array.from({length:5},()=>[0,0,-9]),dedo:[0,0,0],escena:false,cam:[0,0,1],giro:[0,0],fila:0,sinTarjeta:0};let io=0,sucio=false;
 function subeTela(){[[tV,gl.RGBA,gl.UNSIGNED_BYTE,viejo],[tN,gl.RGBA,gl.UNSIGNED_BYTE,nuevo],[tT,gl.RED,gl.FLOAT,tm]].forEach(([x,f,t,d])=>{gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,TW,TH,f,t,d)});sucio=false}
 return{gl,est,TW,TH,
  teje(px,modo){ // px: Uint8Array RGBA nueva. modo: 'ya' | 'rapido' | 'ola'
   for(let y=0;y<TH;y++)for(let x=0;x<TW;x++){const i=y*TW+x,j=i*4;if(px[j]===nuevo[j]&&px[j+1]===nuevo[j+1]&&px[j+2]===nuevo[j+2]&&px[j+3]===nuevo[j+3])continue;for(let c=0;c<4;c++){viejo[j+c]=nuevo[j+c];nuevo[j+c]=px[j+c]}const r=((x*73856093^y*19349663)>>>0)%997/997;tm[i]=modo==='ya'?-9:est.t+(modo==='ola'?Math.hypot(x-160,(y-256)*.82)*.0095+r*.12:r*.16)}sucio=true},
  onda(x,y){est.ondas[io++%5]=[x,y,est.t]},
  cara(c){[[tCara,c.cara],[tDorso,c.dorso]].forEach(([t,k])=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,k);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)})},
  bufanda(b){bz=b;gl.bindTexture(gl.TEXTURE_2D,tBuf);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,b.cols,b.filas,0,gl.RGBA,gl.UNSIGNED_BYTE,b.px);gl.bindTexture(gl.TEXTURE_2D,tFin);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,b.fina);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);cuelga()},
  fisica,nodo:()=>nod,
  pinta(w,h,cel){if(sucio)subeTela();gl.viewport(0,0,w,h);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
   const U=(l,x,n)=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,x);gl.uniform1i(l,n)};
   let u=pf.u;gl.useProgram(pf.p);gl.uniform2f(u.R,w,h);gl.uniform1f(u.T,est.t);gl.uniform1f(u.C,cel);gl.uniform1f(u.G,est.doble?2:1);gl.uniform1f(u.Q,est.pliegue);gl.uniform1f(u.B,est.brillo+est.t*.3);gl.uniform3fv(u.O,est.ondas.flatMap(o=>[o[0]*est.dpr,o[1]*est.dpr,o[2]]));gl.uniform3f(u.D,est.dedo[0]*est.dpr,est.dedo[1]*est.dpr,est.dedo[2]);U(u.X,tV,0);U(u.Y,tN,1);U(u.Z,tT,2);gl.bindVertexArray(vF);gl.drawArrays(gl.TRIANGLES,0,3);
   if(!est.escena)return;levanta(est.t);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
   const com=(P,s,q)=>{gl.useProgram(P.p);gl.uniform3f(P.u.M,est.cam[0],est.cam[1],est.cam[2]*est.dpr);gl.uniform2f(P.u.R,w,h);gl.uniform2f(P.u.G,est.giro[0],est.giro[1]);gl.uniform3f(P.u.S,s[0],s[1],s[2]);gl.uniform1f(P.u.P,q);gl.uniform1f(P.u.B,est.brillo+est.giro[0]*4)};
   const dib=m=>{gl.bindVertexArray(m.v);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_SHORT,0)};
   gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);com(pc,[26,46,-90],1);dib(sombra);gl.depthMask(true);gl.disable(gl.BLEND);
   com(pc,[0,0,0],0);U(pc.u.X,tCara,0);cantos.forEach(dib);gl.enable(gl.CULL_FACE);gl.frontFace(gl.CW);gl.cullFace(gl.BACK);dib(cara);gl.cullFace(gl.FRONT);U(pc.u.X,tDorso,0);dib(dorso);gl.disable(gl.CULL_FACE);
   com(pb,[0,0,0],0);gl.uniform1f(pb.u.F,est.fila);gl.uniform2f(pb.u.Z,bz.cols,bz.filas);gl.uniform1f(pb.u.E,bz.filas-bz.fina.height/3);U(pb.u.X,tBuf,0);U(pb.u.W,tFin,1);
   if(Math.cos(est.giro[0])>0){com(pb,[16,20,0],1);gl.enable(gl.BLEND);gl.depthMask(false);dib(buf);gl.depthMask(true);gl.disable(gl.BLEND)}
   com(pb,[0,0,6],0);dib(buf)}
 }};
})();
