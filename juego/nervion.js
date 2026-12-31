/* Llena Nervión · cinco preguntas al día, cinco gradas. Cuanto menos obvia la respuesta correcta, más gente entra.
   Las preguntas están en nervion/datos.js. El valor de cada respuesta es fijo: sale de lo conocido que es el jugador. */
(function(){
'use strict';
const V=(document.currentScript&&document.currentScript.src.split('?')[1])||'1';
const AFORO=43883, SEG=30, INICIO=Date.UTC(2026,11,28), KEY='cycNervion', WEB='https://castaycorajesvq.github.io/App/';
const GR=['Gol Sur','Fondo','Preferencia','Gol Norte alto','Gol Norte bajo'];
const ANTES='julio baptista|baptista|maradona|diego maradona|davor suker|suker|zamorano|ivan zamorano|polster|toni polster|dasaev|rinat dasaev|monchi|unzue|juan carlos unzue|simeone|diego simeone|bebeto|prosinecki|robert prosinecki|tsartas|vassilis tsartas|rafa paz|martagon|tevenet|marchena|carlos marchena|casquero|dario silva|marcelo gallardo|carlitos|antonito|nico olivera|olivera|juan arza|arza|campanal|biri biri|biri|pablo blanco|enrique lora|lora|enrique montero|montero|francisco lopez alfaro|busto|scotta|hector scotta|bertoni|daniel bertoni|pintinho|diego rodriguez|ramon vazquez|tristan|diego tristan|pineda|matias almeyda|manolo jimenez|achucarro|valero|buyo|paco buyo|juan carlos carcedo|hornos|toedtli|gerardo torrado|torrado|fredi|zalayeta|otero|loren|bango|conte'.split('|');
const $=s=>root.querySelector(s), esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mil=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const A=window.CYCAudio, QUIETO=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
let pri={},root=null,D=null,K=null,S=null,raf=0,abierto=false,carga=null;

/* ---------- guardado ---------- */
const lee=()=>{ try{ return JSON.parse(localStorage.getItem(KEY))||{}; }catch(e){ return {}; } };
const guarda=o=>{ try{ localStorage.setItem(KEY,JSON.stringify(o)); }catch(e){} };
function hoy(){ const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).split('-'); return Math.max(0,Math.round((Date.UTC(+p[0],p[1]-1,+p[2])-INICIO)/864e5)); }
function racha(){ const r=lee().r||{}; let d=hoy(),n=0; if(!r[d]) d--; while(r[d]){ n++; d--; } return n; }

/* ---------- entender lo que se escribe: sin tildes, vale el apellido, el apodo y alguna letra bailada ---------- */
const norm=t=>String(t).toLowerCase().replace(/ø/g,'o').replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
function indice(){
 pri={}; D.G.forEach(g=>{ const t=norm(g[0]).split(' '); if(t.length>1&&g[2]!==2) pri[t[0]]=(pri[t[0]]||0)+1; });
 K=D.G.map(g=>{ const n=norm(g[0]),t=n.split(' '),s=new Set([n]); g[1].split('|').forEach(a=>{ a=norm(a); if(a) s.add(a); });
  if(g[2]!==1){ for(let i=1;i<t.length;i++){ const x=t.slice(i).join(' '); if(x.length>2) s.add(x); } if(!g[2]&&t.length>1&&t[0].length>3&&pri[t[0]]===1) s.add(t[0]); }
  return [...s]; });
}
function dist(a,b,m){ const x=a.length,y=b.length; if(Math.abs(x-y)>m) return 9; let p=[],q=[...Array(y+1).keys()],r; for(let i=1;i<=x;i++){ r=[i]; for(let j=1;j<=y;j++){ const c=a[i-1]===b[j-1]?0:1; r[j]=Math.min(q[j]+1,r[j-1]+1,q[j-1]+c); if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]) r[j]=Math.min(r[j],p[j-2]+1); } p=q; q=r; } return q[y]; }
const tol=n=>n<5?0:n<8?1:n<12?2:3;
function busca(t,L){                                     // L = índices por orden de fama
 for(const i of L) if(K[i].includes(t)) return i;
 const w=t.split(' '); if(w.length>1) for(const i of L){ const n=K[i][0].split(' '); if(n.length>1&&n.every(x=>w.includes(x))) return i; }
 return -1;
}
function casi(t,L){ let m=9,r=-1; if(t.length<5) return -1; for(const i of L) for(const k of K[i]){ const u=Math.min(tol(t.length),tol(k.length)); if(!u) continue; const d=dist(t,k,u); if(d<=u&&d<m){ m=d; r=i; } } return r; }
function juzga(txt,q){
 let t=norm(txt).replace(/^(el|la|los|fc|cf|rcd|don) (?=.{3})/,''); if(t.length<2) return {k:'corto'};
 const ok=[],v={}; for(let i=0;i<q[2].length;i+=2){ ok.push(q[2][i]); v[q[2][i]]=q[2][i+1]; }
 const todos=D.G.map((g,i)=>i); let i=busca(t,ok); if(i>=0) return {k:'si',i,v:v[i]};
 if(t.length>3){ const n=ok.filter(j=>D.G[j][2]!==1&&norm(D.G[j][0]).split(' ')[0]===t); if(n.length===1) return {k:'si',i:n[0],v:v[n[0]]}; }   // el nombre de pila vale si en esa lista solo hay uno
 i=busca(t,todos); if(i>=0) return {k:'otro',i};
 if(ANTES.includes(t)) return {k:'antes'};
 if(pri[t]>1) return {k:'cual'};
 i=casi(t,ok); if(i>=0) return {k:'si',i,v:v[i]};
 i=casi(t,todos); if(i>=0) return {k:'otro',i};
 return {k:'no'};
}

/* ---------- imágenes: gradas y estadio en 3D (nervion/taller) y sevillistas animados ---------- */
const RUTA='juego/nervion/', FO=['sur','fondo','pref','norte','norte'], AN=[2,2,2,1,0];   // fondo de cada pregunta y anillo que se llena (2 = los dos)
const IM={},GE={}; let AIRE=null,listo=null;
const img=n=>new Promise((ok,no)=>{ const i=new Image(); i.onload=()=>{ IM[n]=i; (i.decode?i.decode():Promise.resolve()).then(ok,ok); }; i.onerror=()=>no(n); i.src=RUTA+n+'.webp?'+V; });
const rnd=(s=>()=>{ s|=0; s=s+0x6D2B79F5|0; let t=Math.imul(s^s>>>15,1|s); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; });
const mezcla=(a,b,u)=>a+(b-a)*u, suave=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
function traeTodo(){                                      // primero el estadio de la portada; luego gradas y gente
 if(listo) return listo; const pr0=[img('aire0'),fetch(RUTA+'gradas.json?'+V).then(r=>{ if(!r.ok) throw 0; return r.json(); }).then(j=>{ AIRE=j.aire; prepara(j); })];
 pr0[0].then(()=>{ if(abierto) mide(); },()=>{});
 listo=Promise.all([...pr0,img('gente'),img('sur'),img('fondo'),img('pref'),img('norte'),img('gente2')]).then(()=>{ if(abierto) mide(); }); listo.catch(()=>{ listo=null; }); return listo; }
function prepara(j){
 const r=rnd(1905);
 for(const k of ['sur','fondo','pref','norte']){ const d=j[k],puertas=d.p.map(p=>({a:p[0],x0:p[3],y0:p[4],x:p[5],y:p[6]}));
  const S_=d.s.map(a=>{ let b=null,m=9; for(const p of puertas) if(p.a===a[2]){ const q=Math.abs(p.x-a[0]); if(q<m){ m=q; b=p; } }
   const t=r(); return {x:a[0],y:a[1],a:a[2],f:a[3],e:a[4],p:b,d:m+Math.abs(b.y-a[1]),o:r()*.55+Math.abs(a[0]-.5)*.8,av:r()*12|0,ac:t<.44?0:t<.74?1:2,ph:r(),g:r()<.5,k:1.06+r()*.16,b:-1}; });
  GE[k]={s:S_,p:puertas}; }
 for(const k of ['g','t']){ const l=AIRE[k].map(a=>({x:a[0],y:a[1],z:a[2]<3?a[2]:a[3]?3:4,e:a[4],h:a[2]===1||a[2]===3?0:1,g:a[2]===3||a[2]===2,av:r()*12|0,ac:(n=>n<.42?0:n<.74?1:2)(r()),ph:r(),k:.94+r()*.14,o:r(),b:-1}));
  AIRE[k]={l:l.sort((a,b)=>a.y-b.y),z:[0,1,2,3,4].map(i=>l.filter(a=>a.z===i).sort((a,b)=>a.o-b.o))}; AIRE[k].z.forEach((z,i)=>z.forEach((a,n)=>{ a.u=(n+.5)/z.length; const pa=Math.max(4,Math.round(z.length/(k==='t'?4:7))); if(n%pa===3) a.b=((n/pa|0)*3+i*2)%7; })); }
}
/* banderas: se pintan una vez y ondean por tiras */
const BA=[];
function banderas(){
 if(BA.length) return; const R='#c8102e',W='#fbf7f0'; const f=d=>{ const c=document.createElement('canvas'); c.width=240; c.height=150; const x=c.getContext('2d'); d(x); BA.push(c); };
 const t=(x,s,z,y,col)=>{ x.fillStyle=col; x.textAlign='center'; x.textBaseline='middle'; x.font="italic 800 "+z+"px 'Barlow Condensed',sans-serif"; x.fillText(s,120,y||78,220); };
 f(x=>{ x.fillStyle=R; x.fillRect(0,0,240,150); t(x,'SEVILLA FC',66,78,W); });
 f(x=>{ for(let i=0;i<8;i++){ x.fillStyle=i%2?W:R; x.fillRect(i*30,0,30,150); } });
 f(x=>{ x.fillStyle=W; x.fillRect(0,0,240,150); x.fillStyle=R; x.fillRect(0,0,240,16); x.fillRect(0,134,240,16); t(x,'1890',112,80,R); });
 f(x=>{ x.fillStyle=W; x.fillRect(0,0,240,75); x.fillStyle=R; x.fillRect(0,75,240,75); });
 f(x=>{ x.fillStyle=R; x.fillRect(0,0,240,150); t(x,'CASTA Y',58,46,W); t(x,'CORAJE',58,104,W); });
 f(x=>{ x.fillStyle=W; x.fillRect(0,0,240,150); t(x,'NERVIÓN',72,78,R); });
 f(x=>{ x.fillStyle=R; x.fillRect(0,0,240,150); x.fillStyle=W; x.beginPath(); x.moveTo(0,0); x.lineTo(70,0); x.lineTo(240,110); x.lineTo(240,150); x.lineTo(170,150); x.lineTo(0,40); x.fill(); });
}
function ondea(c,b,x,y,w,t,ph,dir){                       // (x,y) = la mano; w = ancho del paño
 const h=w*.62,al=h*1.75,gi=Math.sin(t*2.1+ph*9)*.20,n=Math.max(12,Math.min(44,w/2.2|0)),im=BA[b],px=x+Math.sin(gi)*al*dir,py=y-Math.cos(gi)*al;
 c.strokeStyle='#efe3cf'; c.lineWidth=Math.max(.7,w*.028); c.beginPath(); c.moveTo(x,y); c.lineTo(px,py); c.stroke();
 for(let i=0;i<n;i++){ const u=i/n,o=Math.sin(t*7.5-u*5.5+ph*20)*h*.13*Math.sqrt(u+.04),cu=h*.20*u*u,xx=px+dir*u*w; const L=w/n+.6,X=dir>0?xx:xx-L;
  c.drawImage(im,(dir>0?u:1-u-1/n)*240,0,240/n,150,X,py+o+cu,L,h); const s=Math.cos(t*7.5-u*5.5+ph*20)*Math.min(1,u*2+.2); c.fillStyle=s>0?'rgba(255,255,255,'+(s*.16)+')':'rgba(30,0,6,'+(-s*.30)+')'; c.fillRect(X,py+o+cu,L,h); }
}

/* ---------- escena ---------- */
const E={cv:null,x:null,w:0,h:0,dpr:1,top:58,modo:'aire',i:0,fila:[],mov:[],ban:[],cam:{x:.5,y:.5,z:1},t0:0,dur:0,ene:0,lleno:[0,0,0,0,0],sucio:true,tiembla:0,sombra:0,conf:[]};
function mide(){ if(!E.cv||!abierto) return; const b=E.cv.parentNode.getBoundingClientRect(); if(b.width<20||b.height<20) return; const d=Math.min(3,window.devicePixelRatio||1),W=Math.round(b.width*d),H=Math.round(b.height*d); if(E.cv.width!==W||E.cv.height!==H){ E.cv.width=W; E.cv.height=H; } E.w=b.width; E.h=b.height; E.dpr=d; E.top=$('.nv-top').offsetHeight; E.sucio=true; pinta(performance.now()); }
/* grada de frente */
const RA=1584/1800, FILAS=[];
for(let i=12;i>=0;i--) FILAS.push([1,i]); for(let i=10;i>=0;i--) FILAS.push([0,i]);
function deLaGrada(i){ const s=GE[FO[i]].s; return (AN[i]===2?s:s.filter(q=>q.a===AN[i])).slice().sort((a,b)=>a.o-b.o); }
function ponGrada(i,v){                                   // deja la grada i como estaba (v = aficionados) y, en Gol Norte bajo, el anillo alto ya lleno
 E.modo='grada'; E.i=i; E.mov=[]; E.ban=[]; E.cam={x:.5,y:.5,z:1}; E.dur=0; E.ene=0; E.sombra=0; E.fila=FILAS.map(()=>[]);
 const mete=(l,n)=>l.slice(0,n).forEach(q=>sienta(q)); if(i===4){ const l=deLaGrada(3); mete(l,Math.round(l.length*E.lleno[3]/8777)); } if(v){ const l=deLaGrada(i); mete(l,Math.round(l.length*v/8777)); } reparte(); E.sucio=true; }
const nf=q=>q.a?12-q.f:13+10-q.f;
function sienta(q){ const l=E.fila[nf(q)]; l.push(q); }
function abanderados(t,n,sem){ const r=rnd(sem); t.forEach(q=>{ q.b=-1; }); for(let k=0;k<n&&t.length;k++){ const x=.10+.80*(((k*.618)%1)*.9+r()*.1); let m=null,d=9; for(let j=0;j<26;j++){ const q=t[r()*t.length|0],e=Math.abs(q.x-x); if(q.b<0&&e<d){ d=e; m=q; } } if(m) m.b=k%7; } }
function reparte(){ const t=[].concat(...E.fila); abanderados(t,Math.min(20,Math.round(t.length/70)),77+E.i); }
function entra(i,v){                                      // salen por las bocas con bufandas y banderas y van a su sitio
 const l=deLaGrada(i),n=Math.max(1,Math.round(l.length*Math.min(1,v/8777))),t=performance.now(),sel=l.slice(0,n),ps=GE[FO[i]].p.filter(p=>AN[i]===2||p.a===AN[i]); E.lleno[i]=v;
 const f=ps.slice().sort((a,b)=>(Math.abs(a.x-.5)+(a.a?0:.03))-(Math.abs(b.x-.5)+(b.a?0:.03)))[0]; E.foco=f; E.t0=t; E.dur=QUIETO?1:2500+900*(v/8777); E.ene=1; E.sombra=0;
 if(QUIETO){ sel.forEach(sienta); reparte(); E.sucio=true; return 600; }
 const r=rnd(5+i); abanderados(sel,Math.min(20,Math.max(2,n/70|0)),77+i);
 E.mov=sel.map(q=>{ const cer=q.p===f?0:.25+Math.abs(q.p.x-f.x)*.7,L=q.d,v0=.34+r()*.16; return {q,t:t+150+(cer+r()*.95+L*.5)*(E.dur-1500)*.62,d:380+L/v0*1000*.62}; });
 return E.dur; }
function camara(t){ if(!E.dur||!E.foco) return; const u=(t-E.t0)/E.dur,z=u<.14?suave(u/.14):u<.50?1:1-suave((u-.50)/.42),c=E.cam; if(u>=1){ c.x=.5; c.y=.5; c.z=1; return; } c.z=1+2.1*z; c.x=mezcla(.5,E.foco.x+.02*Math.sin(u*5),z); c.y=mezcla(.5,E.foco.y/1-.012,z); }
function gradaT(){                                        // transformación de la imagen (0..1) a la pantalla
 const libre=E.h-E.top,s0=Math.max(E.w/.985,Math.min(E.w/.77,E.h/RA)),c=E.cam,W=s0*c.z,H=W*RA,cy=E.top+libre*.5; let ox=E.w/2-(c.z>1.001?c.x:.5)*W,oy=cy-(c.z>1.001?c.y:.497)*H; ox=Math.min(0,Math.max(E.w-W,ox)); oy=H>=E.h?Math.min(0,Math.max(E.h-H,oy)):E.h-H; return [ox,oy,W,H]; }
const CW=72,CH=120;
function quien(c,q,x,y,u,t,ac,fr,salto){ const h=2.5*u*q.k,w=h*.6,cx=((ac*6+fr)*CW),cy=q.av*CH; if(q.g){ c.save(); c.translate(x,0); c.scale(-1,1); c.drawImage(IM.gente,cx,cy,CW,CH,-w/2,y-h*.965-salto,w,h); c.restore(); } else c.drawImage(IM.gente,cx,cy,CW,CH,x-w/2,y-h*.965-salto,w,h); }
function pintaGrada(c,t){
 const T=gradaT(); if(E.tiembla>t&&!QUIETO){ const k=(E.tiembla-t)/320*5; T[0]+=Math.sin(t/17)*k; T[1]+=Math.cos(t/13)*k*.5; }
 const [ox,oy,W,H]=T,fo=IM[FO[E.i]]; if(oy>0) c.drawImage(fo,0,0,fo.width,2,ox,0,W,oy+1); c.drawImage(fo,ox,oy,W,H); if(oy+H<E.h-1){ const y=oy+H,g=c.createLinearGradient(0,y-60,0,y); g.addColorStop(0,'rgba(18,7,12,0)'); g.addColorStop(1,'#12070c'); c.fillStyle=g; c.fillRect(0,y-60,E.w,E.h-y+61); } if(!IM.gente) return; const s=t/1000,mueve=[]; let fin=true;
 if(E.mov.length){ const q=[]; for(const m of E.mov){ const u=(t-m.t)/m.d; if(u>=1){ sienta(m.q); continue; } fin=false; q.push(m); if(u<=0) continue; const a=m.q,p=a.p,dv=Math.abs(p.y-a.y),dh=Math.abs(p.x-a.x),L=.02+dv+dh; let d=u*L,x,y; if(d<.02){ x=p.x0; x=mezcla(p.x0,p.x,d/.02); y=mezcla(p.y0,p.y,d/.02); } else if(d-.02<dv){ x=p.x+(a.g?.004:-.004); y=mezcla(p.y,a.y,(d-.02)/(dv||1)); } else{ x=mezcla(p.x,a.x,(d-.02-dv)/(dh||1)); y=a.y; }
   const fl=GFI[FO[E.i]],k=fl.reduce((b,z,i)=>z[0]===a.a&&Math.abs(z[1]-y)<Math.abs(fl[b][0]===a.a?fl[b][1]-y:9)?i:b,0); (mueve[k]||(mueve[k]=[])).push([a,x,y,u]); } E.mov=q; if(!q.length) E.finmov=t; }
 const ene=E.ene,ba=[],x0=-20,x1=E.w+20,y1=E.h+60;
 for(let k=0;k<E.fila.length;k++){
  for(const q of E.fila[k]){ const x=ox+q.x*W; if(x<x0||x>x1) continue; const y=oy+q.y*H; if(y>y1||y<-10) continue; const u=q.e*W,ph=q.ph*.35,b=s*2.1+ph,sa=ene>.02?Math.abs(Math.sin(b*Math.PI))*u*.42*ene*(q.ac===2?.35:1):0; quien(c,q,x,y,u,t,q.ac,((s*(5.2*(.35+.65*ene))+q.ph*6)%6)|0,sa); if(q.b>=0) ba.push([q,x+(q.g?-.3:.3)*u,y-1.7*u-sa,u]); }
  if(mueve[k]) for(const [q,x,y] of mueve[k]){ const X=ox+x*W,Y=oy+y*H,u=q.e*W; if(X<x0||X>x1||Y>y1) continue; quien(c,q,X,Y,u,t,3,((s*11+q.ph*6)%6)|0,Math.abs(Math.sin(s*17+q.ph*9))*u*.12); if(q.b>=0) ba.push([q,X+.3*u,Y-1.5*u,u]); }
 }
 for(const [q,x,y,u] of ba) ondea(c,q.b,x,y,u*(4.3+q.ph*1.7),s,q.ph,q.g?-1:1);
 if(E.sombra){ c.fillStyle='rgba(8,3,8,'+E.sombra+')'; c.fillRect(0,0,E.w,E.h); }
}
const GFI={}; function indiceFilas(){ for(const k in GE){ const m={}; GE[k].s.forEach(q=>{ if(Math.abs(q.x-.5)<.42) m[nf(q)]=[q.a,q.y]; }); GFI[k]=FILAS.map((f,i)=>m[i]||[f[0],9]); } }
/* el estadio entero, con público a escala de maqueta para que se distinga a cada aficionado */
const RB=1360/1600;
function aireT(w,h,top){ const l=h-top,W=Math.max(Math.min(w*1.04,l/RB*1.12),Math.min(w,l/RB)),H=W*RB,c=E.cam; let x=(w-W)/2,y=top+(l-H)/2; if(c.z>1.001){ const z=c.z,a=1-(z-1)/(E.zm-1||1); x=mezcla(w/2-c.x*W*z,x,a); y=mezcla(top+l/2-c.y*H*z,y,a); return [x,y,W*z,H*z]; } return [x,y,W,H]; }
function publico(c,T,cual,t,ene){                         // cada aficionado, de atrás adelante; devuelve cuántos hay
 const [ox,oy,W,H]=T,s=t/1000,ba=[]; let n=0; for(const q of AIRE[cual].l){ const f=Math.min(1,E.lleno[q.z]/8777); if(q.u>f) continue; const en=E.dur&&cual==='g'?(t-E.t0-300-E.orden[q.z]*560-q.u/f*760)/420:1; if(en<=0) continue; n++;
  const u=q.e*W*1.6,x=ox+q.x*W,h=2.2*u*q.k,w=h*.6,b=s*2.1+q.ph*.35,caer=en<1?(1-suave(en))*u*1.6:0,sa=(ene>.02?Math.abs(Math.sin(b*Math.PI))*u*.42*ene*(q.ac===2?.35:1):0)+caer,y=oy+q.y*H-sa; if(cual==='g'&&(x<-30||x>E.w+30)) continue;
  const cx=((q.h*3+q.ac)*6+((s*(5.2*(.35+.65*ene))+q.ph*6)%6|0))*48; if(en<1) c.globalAlpha=Math.min(1,en*2.5);
  if(q.g){ c.save(); c.translate(x,0); c.scale(-1,1); c.drawImage(IM.gente2,cx,q.av*80,48,80,-w/2,y-h*.837,w,h); c.restore(); } else c.drawImage(IM.gente2,cx,q.av*80,48,80,x-w/2,y-h*.837,w,h); c.globalAlpha=1;
  if(q.b>=0&&en>=1) ba.push([q,x,y-1.35*u,u]); }
 for(const [q,x,y,u] of ba) ondea(c,q.b,x,y,u*(1.9+q.ph*.7),s,q.ph,q.g?-1:1); return n; }
function penumbra(c,T,a){                                 // baja un poco la luz de los asientos (no la del césped) para que resalte la gente
 const P=q=>[T[0]+q[0]*T[2],T[1]+q[1]*T[3]],tr=l=>{ l.forEach((q,i)=>{ const v=P(q); i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1]); }); c.closePath(); };
 c.save(); c.beginPath(); tr(AIRE.fuera); tr(AIRE.dentro); c.clip('evenodd'); c.fillStyle='rgba(22,4,10,'+.40*a+')'; c.fillRect(T[0],T[1],T[2],T[3]); c.restore(); }
function pintaAire(c,t){
 if(!IM.aire0) return; if(E.dur){ const u=(t-E.t0)/E.dur,z=u<.55?1:1-suave((u-.55)/.4); E.cam.z=u>=1?1:1+(E.zm-1)*z; } const T=aireT(E.w,E.h,E.top*.7); c.drawImage(IM.aire0,...T); if(!IM.gente2||!AIRE) return; if(E.lleno.some(v=>v)) penumbra(c,T,E.dur?suave((t-E.t0)/900):1);
 const n=publico(c,T,'g',t,E.ene);
 if(E.ene>.02&&n>60&&!QUIETO) for(let k=0;k<3;k++){ const q=AIRE.g.l[Math.random()*AIRE.g.l.length|0]; if(q.u>E.lleno[q.z]/8777) continue; const x=T[0]+q.x*T[2],y=T[1]+q.y*T[3]-q.e*T[2]*1.3,R=2+Math.random()*4,g=c.createRadialGradient(x,y,0,x,y,R*2.4); g.addColorStop(0,'rgba(255,255,255,.95)'); g.addColorStop(.25,'rgba(255,250,235,.5)'); g.addColorStop(1,'rgba(255,240,220,0)'); c.fillStyle=g; c.fillRect(x-R*2.4,y-R*2.4,R*4.8,R*4.8); }
 if(E.conf.length){ for(const p of E.conf){ const u=(t-p.t)/1000; if(u<0) continue; const y=p.y+u*p.v,x=p.x+Math.sin(u*2+p.f)*14; if(y>E.h+10) continue; c.save(); c.translate(x,y); c.rotate(u*p.r+p.f); c.scale(1,Math.cos(u*6+p.f)); c.fillStyle=p.c; c.fillRect(-3,-2,6.5,4.5); c.restore(); } E.conf=E.conf.filter(p=>p.y+(t-p.t)/1000*p.v<E.h+10); }
}
function ponAire(animado){ E.modo='aire'; E.mov=[]; E.sombra=0; E.cam={x:.5,y:.36,z:1}; E.zm=1.75; E.orden=[4,2,3,1,0]; E.t0=performance.now(); E.dur=animado&&!QUIETO?5200:0; E.ene=animado?1:0; E.conf=[]; E.sucio=true;
 if(animado&&!QUIETO&&E.lleno.reduce((a,b)=>a+b)>.55*AFORO) for(let k=0;k<110;k++) E.conf.push({x:Math.random()*E.w,y:-12-Math.random()*40,v:55+Math.random()*70,t:E.t0+2600+Math.random()*2600,r:Math.random()*6-3,f:Math.random()*6,c:['#fff','#e3122f','#ffd58a'][k%3]}); }
function pinta(t){ const c=E.x; c.setTransform(E.dpr,0,0,E.dpr,0,0); c.clearRect(0,0,E.w,E.h); c.imageSmoothingQuality='high'; if(E.modo==='grada'&&IM[FO[E.i]]) pintaGrada(c,t); else pintaAire(c,t);
 let g=c.createLinearGradient(0,0,0,E.top+26); g.addColorStop(0,'rgba(14,6,12,.86)'); g.addColorStop(1,'rgba(14,6,12,0)'); c.fillStyle=g; c.fillRect(0,0,E.w,E.top+26); const b=Math.min(70,E.h*.2); g=c.createLinearGradient(0,E.h-b,0,E.h); g.addColorStop(0,'rgba(18,7,12,0)'); g.addColorStop(1,'#12070c'); c.fillStyle=g; c.fillRect(0,E.h-b,E.w,b+1); }
let ult=0;
function bucle(t){ if(!abierto) return; raf=requestAnimationFrame(bucle); if(S&&S.fase==='juega') reloj(t); if(S&&S.fase==='fin'){ if(t-ultCd>500){ ultCd=t; const e=$('.nv-cd'); if(e) e.textContent=reloj24(); } if(root.scrollTop>E.h+20) return; }   // si el estadio no se ve, no se dibuja
 if(S&&S.cuenta) cuenta(t);
 const vivo=E.modo==='grada'?(E.mov.length||E.tiembla>t||E.ene>.02||E.fila.some(l=>l.length)):(E.ene>.02||E.conf.length||E.dur&&t-E.t0<E.dur+200||E.lleno.some(v=>v));
 if(!vivo&&!E.sucio) return; const calma=!E.mov.length&&E.ene<=.02&&!E.conf.length&&!(E.modo==='aire'&&t-E.t0<E.dur); if(calma&&!E.sucio&&t-ult<66) return; ult=t; E.sucio=false;
 if(E.modo==='grada') camara(t); const fin=E.t0+E.dur+(E.modo==='aire'?4500:4200); if(E.ene>0&&t>fin) E.ene=Math.max(0,1-(t-fin)/1500); if(QUIETO) E.ene=0; pinta(t); }

/* ---------- sonido ---------- */
const AU={},NO=['buu','buu2','gol','ap','fin']; let sonando=[],rum=null;
function traeSon(){ if(!A||!A.ac) return; const tr=(n,u)=>{ if(AU[n]) return; AU[n]=1; fetch(u).then(r=>{ if(!r.ok) throw 0; return r.arrayBuffer(); }).then(b=>new Promise((ok,no)=>{ const p=A.ac.decodeAudioData(b,ok,no); if(p&&p.catch) p.catch(no); })).then(b=>{ AU[n]=b; if(n==='grada'&&abierto) ambiente(); }).catch(()=>{ AU[n]=0; }); }; NO.forEach(n=>tr(n,RUTA+n+'.mp3?'+V)); tr('grada','juego/pizjuan/audio/grada.mp3'); }
function suena(n,v,corta){ const b=AU[n]; if(!b||!b.duration) return false; const s=A.ac.createBufferSource(),g=A.ac.createGain(); s.buffer=b; g.gain.value=v; s.connect(g); g.connect(A.out); if(corta) callaYa(.12); s.start(); s._g=g; sonando.push(s); s.onended=()=>{ sonando=sonando.filter(x=>x!==s); }; return true; }
function callaYa(d){ sonando.forEach(s=>{ try{ s._g.gain.setTargetAtTime(.0001,A.ac.currentTime,d||.05); s.stop(A.ac.currentTime+(d||.05)*6); }catch(e){} }); sonando=[]; }
const SON={
 ya(){ A.tone(330,.12,'triangle',0,.16); A.tone(494,.2,'triangle',.11,.16); },
 gol(k){ if(!(k>=.25?suena('gol',.42+.4*k,1):suena('ap',.6,1))){ A.noise(1.2+k*1.5,850,0,.2+k*.3,.5,true); A.voices(5+Math.round(k*9),210,290,1+k*.9,560,.3+k*.35); } },
 no(){ if(!suena('buu2',.55,1)) A.voices(10,175,120,1,330,.7); },
 tic(){ A.tone(880,.05,'square',0,.07); },
 vacia(){ if(!suena('buu',.8,1)) A.voices(12,175,110,1.6,330,.9); },
 fin(k){ if(!suena(k>.2?'fin':'ap',.45+.35*k,1)) A.voices(12,215,300,2.2,560,.5); }
};
const son=(k,a)=>A&&A.play(()=>{ traeSon(); SON[k](a); });
function ambiente(){ if(!A) return; A.play(()=>{ traeSon(); const v=.05+.30*total()/AFORO; if(rum&&rum.ac===A.ac){ rum.g.gain.setTargetAtTime(v,A.ac.currentTime,.6); return; } const b=AU.grada; if(!b||!b.duration) return; const s=A.ac.createBufferSource(),g=A.ac.createGain(); s.buffer=b; s.loop=true; g.gain.value=.0001; s.connect(g); g.connect(A.out); s.start(); g.gain.setTargetAtTime(v,A.ac.currentTime,.8); rum={s,g,ac:A.ac}; }); }
const calla=()=>{ if(rum){ try{ rum.s.stop(); }catch(e){} rum=null; } if(A&&A.ac) callaYa(.05); };

/* ---------- partida ---------- */
const total=()=>S?Math.min(AFORO,S.r.reduce((a,x)=>a+(x?x.v:0),0)):0;
// al acabarse los días preparados, cada vuelta mezcla las preguntas de días distintos: nunca sale el mismo quinteto y no hay que tocar nada
const delDia=d=>{ const N=D.dias.length,c=d/N|0; return c?[0,1,2,3,4].map(j=>D.dias[(d+j*7*c)%N][j]):D.dias[d]; };
function nueva(dia,ensayo){ const g=lee().p; S={dia,ensayo:!!ensayo,q:delDia(dia),n:0,r:[],mal:[],fase:'',cuenta:null,visto:0};
 if(!ensayo&&g&&g.dia===dia&&g.r.length<5){ S.r=g.r; S.mal=g.mal||[]; S.n=g.r.length; S.quedan=g.quedan; S.malq=g.malq||0; }
 E.lleno=[0,1,2,3,4].map(i=>S.r[i]?S.r[i].v:0); S.visto=total(); }
function apunta(){ if(!S||S.ensayo) return; const o=lee(); if(S.r.length>=5){ o.r=o.r||{}; if(!o.r[S.dia]) o.r[S.dia]={t:total(),r:S.r,mal:S.mal}; const ks=Object.keys(o.r); if(ks.length>400) delete o.r[ks[0]]; delete o.p; } else o.p={dia:S.dia,r:S.r,mal:S.mal,quedan:S.fase==='juega'?Math.max(3000,S.fin-performance.now()):undefined}; guarda(o); }
function marca(t){ $('.nv-tot b').textContent=mil(t); $('.nv-tot i').style.transform='scaleX('+(t/AFORO)+')'; }
function cuenta(t){ const c=S.cuenta,u=Math.min(1,(t-c.t)/c.d),k=1-Math.pow(1-u,2.2); S.visto=c.a+(c.b-c.a)*k; marca(S.visto); if(u>=1) S.cuenta=null; }
function vista(v){ root.dataset.v=v; }
function gradas(){ $('.nv-gr').innerHTML=GR.map((g,i)=>'<li class="'+(S&&S.r[i]?(S.r[i].v?'ok':'ko'):S&&i===S.n?'ya':'')+'"><i style="transform:scaleX('+(S&&S.r[i]?S.r[i].v/8777:0)+')"></i></li>').join(''); }
function pregunta(){
 const q=S.q[S.n]; vista('juega'); S.fase='juega'; S.fin=performance.now()+(S.quedan||SEG*1000); S.quedan=0; S.seg=99; callaYa(.2); ponGrada(S.n,0);
 $('.nv-k').textContent='Grada '+(S.n+1)+' de 5 · '+GR[S.n]; $('.nv-q').textContent=q[0]; $('.nv-a').textContent=q[1]; $('.nv-a').hidden=!q[1];
 const f=$('.nv-msg'); f.textContent=''; f.className='nv-msg'; const i=$('.nv-in'); i.value=''; root.classList.remove('hecho'); gradas(); marca(S.visto); $('.nv-sig').textContent=S.n===4?'Ver cómo ha quedado':'Siguiente grada'; foco(); son('ya'); ambiente(); requestAnimationFrame(mide);
}
function foco(){ const i=$('.nv-in'); try{ i.focus({preventScroll:true}); }catch(e){ i.focus(); } }
function reloj(t){ const r=S.fin-t; $('.nv-t i').style.transform='scaleX('+Math.max(0,r/(SEG*1000))+')'; const s=Math.ceil(r/1000); if(s!==S.seg){ S.seg=s; $('.nv-s').textContent=Math.max(0,s); $('.nv-t').classList.toggle('prisa',s<=7); if(s<=5&&s>0) son('tic'); } if(r<=0) cierra(null); }
function dice(t,c){ const m=$('.nv-msg'); m.className='nv-msg '+(c||''); m.innerHTML=t; }
function prueba(){
 if(!S||S.fase!=='juega') return; const i=$('.nv-in'),txt=i.value.trim(); if(!txt) return; const j=juzga(txt,S.q[S.n]);
 if(j.k==='si') return cierra(j);
 if(j.k==='corto') return dice('Escribe algo más.');
 if(j.k==='cual') return dice('Hay varios <b>'+esc(txt)+'</b>. Pon también el apellido.');
 S.mal.push([S.n,txt.slice(0,40)]); son('no'); E.tiembla=performance.now()+320; E.sucio=true; const f=$('.nv-f'); f.classList.remove('tiembla'); void f.offsetWidth; f.classList.add('tiembla');
 dice(j.k==='otro'?'<b>'+esc(D.G[j.i][0])+'</b> no me cuadra aquí. Prueba con otro.':j.k==='antes'?'<b>'+esc(txt)+'</b> es de antes. Busca más acá.':'No me consta <b>'+esc(txt)+'</b>. Prueba con otro.','mal'); i.select();
}
function cierra(j){
 S.fase='hecho'; const i=$('.nv-in'),g=GR[S.n]; root.classList.add('hecho'); $('.nv-t').classList.remove('prisa');
 const a=total(); S.r[S.n]=j?{i:j.i,v:j.v}:{i:-1,v:0};
 if(j){ const k=j.v/8777,d=entra(S.n,j.v); i.value=D.G[j.i][0]; S.cuenta={a:S.visto,b:total(),t:performance.now(),d}; son('gol',k);
  dice('<strong>+'+mil(total()-a)+'</strong><span>'+(k>=.93?'¡'+esc(g)+', hasta la bandera!':k>=.6?'Muy buena. Esa no la dice cualquiera.':k>=.3?'Buena entrada en '+esc(g)+'.':'Vale, pero esa era fácil: entran pocos.')+'</span>','bien'); }
 else{ son('vacia'); E.sombra=.5; E.tiembla=performance.now()+320; E.sucio=true; const q=S.q[S.n][2]; dice('<strong>'+esc(g)+', sin un alma</strong><span>Valía, por ejemplo, '+esc(D.G[q[0]][0])+'.</span>','mal'); }
 try{ if(navigator.vibrate&&!A.mute) navigator.vibrate(j?[20,40,60]:90); }catch(e){}
 gradas(); ambiente(); apunta(); S.listo=performance.now()+(j?550:300);
}
function sigue(){ if(!S||S.fase!=='hecho'||performance.now()<S.listo) return; if(S.cuenta){ S.cuenta=null; S.visto=total(); } if(S.n<4){ S.n++; pregunta(); } else final(); }

/* ---------- usuario de X y ranking del día ----------
   El usuario no se comprueba: solo sirve para la tarjeta y el ranking. Cada día es una tabla: rankings/nervion<día>/puntos/x_<usuario en minúsculas>.
   Como la regla no deja modificar ni borrar, cada usuario entra una sola vez al día: vale su primer resultado, juegue desde donde juegue.
   Usa la regla general de Firebase para juegos futuros (nick de 3 a 14 letras, score, uid, ts): no hay que tocar las reglas. */
const CUENTA='castaycorajesvq';
const nick=()=>{ try{ return localStorage.getItem('cycX')||''; }catch(e){ return ''; } };
const limpia=t=>String(t).trim().replace(/^(https?:\/\/)?(www\.)?(x|twitter)\.com\//i,'').replace(/^@+/,'').replace(/[/?#].*$/,'');
function guardaNick(t){ t=limpia(t); if(t&&!/^[A-Za-z0-9_]{1,15}$/.test(t)) return false; try{ t?localStorage.setItem('cycX',t):localStorage.removeItem('cycX'); }catch(e){} return true; }
const campoNick=(id,txt)=>'<label class="nv-l" for="'+id+'">'+txt+'</label><div class="nv-u"><span aria-hidden="true">@</span><input id="'+id+'" class="nv-nick" type="text" inputmode="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="60" placeholder="tu usuario de X" value="'+esc(nick())+'"></div><p class="nv-e" role="alert" hidden>El usuario de X solo lleva letras, números y guion bajo, 15 como mucho.</p>';
function leeNick(){ const i=[...root.querySelectorAll('.nv-nick')].find(x=>x.offsetParent); if(!i) return true; const ok=guardaNick(i.value),e=i.closest('.nv-u').nextElementSibling; if(!ok) e.textContent='El usuario de X solo lleva letras, números y guion bajo, 15 como mucho.'; e.hidden=ok; if(!ok) i.focus(); return ok; }
let fb=null;
const FB_CONFIG={apiKey:"AIzaSyDrGjk49cWt4xtf8Pi3md6uXAncuqYWRYs",authDomain:"castaycorajesvq-e11b2.firebaseapp.com",projectId:"castaycorajesvq-e11b2",
 storageBucket:"castaycorajesvq-e11b2.firebasestorage.app",messagingSenderId:"984601775147",appId:"1:984601775147:web:e97bc7d221fed6bc6eee6e"};
const guion=(n,ok)=>ok()?Promise.resolve():new Promise((si,no)=>{ const e=document.createElement('script'); e.src='https://cdn.jsdelivr.net/npm/firebase@10.12.2/firebase-'+n+'-compat.js'; e.onload=si; e.onerror=()=>{ e.remove(); no(new Error('red')); }; document.head.appendChild(e); });
const base=()=>fb||(fb=(async()=>{ await guion('app',()=>!!(window.firebase&&firebase.app)); await guion('auth',()=>!!(window.firebase&&firebase.auth)); await guion('firestore',()=>!!(window.firebase&&firebase.firestore)); if(!firebase.apps.length) firebase.initializeApp(FB_CONFIG); await firebase.auth().signInAnonymously(); return firebase.firestore(); })().catch(e=>{ fb=null; throw e; }));
const tabla=(db,d)=>db.collection('rankings').doc('nervion'+d).collection('puntos');
const corto=n=>n.length>14?n.slice(0,13)+'…':n.length<3?('@'+n).padEnd(3):n, largo=n=>String(n||'').replace(/^@/,'').trim();   // la regla admite de 3 a 14 caracteres
// cuántos hay en la tabla del día (y cuántos por encima de unos puntos), sin descargarla entera
async function cuantos(d,mas){ const u='https://firestore.googleapis.com/v1/projects/'+FB_CONFIG.projectId+'/databases/(default)/documents/rankings/nervion'+d+':runAggregationQuery?key='+FB_CONFIG.apiKey,q={from:[{collectionId:'puntos'}]}; if(mas!==undefined) q.where={fieldFilter:{field:{fieldPath:'score'},op:'GREATER_THAN',value:{integerValue:String(mas)}}};
 const a=await fetch(u,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({structuredAggregationQuery:{structuredQuery:q,aggregations:[{alias:'n',count:{}}]}})}); if(!a.ok) throw 0; const j=await a.json(); return +j[0].result.aggregateFields.n.integerValue; }
const ficha=n=>'x_'+n.toLowerCase();
// ¿ese usuario ya tiene marca hoy? Devuelve sus puntos, null si no, o undefined si no se ha podido saber (y entonces no estorba)
async function yaJugo(n,d){ const c=new AbortController(),t=setTimeout(()=>c.abort(),2500); try{ const a=await fetch('https://firestore.googleapis.com/v1/projects/'+FB_CONFIG.projectId+'/databases/(default)/documents/rankings/nervion'+d+'/puntos/'+ficha(n)+'?key='+FB_CONFIG.apiKey,{signal:c.signal,cache:'no-store'}); if(a.status===404) return null; if(!a.ok) return; return +(await a.json()).fields.score.integerValue; }catch(e){}finally{ clearTimeout(t); } }
let avisado='';
async function puerta(b,sigue){                          // antes de empezar: si ese usuario ya ha jugado hoy en otro sitio, lo dice; se puede jugar, pero no cuenta
 const n=nick(),d=hoy(),k=d+ficha(n); if(!n||avisado===k||(lee().env||{})[d]) return sigue(); const txt=b.textContent; b.disabled=true; b.textContent='Un momento…'; const v=await yaJugo(n,d); b.disabled=false; b.textContent=txt; if(!abierto||!b.isConnected) return;
 if(typeof v!=='number') return sigue(); avisado=k; const e=$('#nvN1')&&$('#nvN1').closest('.nv-u').nextElementSibling; if(!e) return sigue();
 e.textContent='@'+n+' ya ha jugado hoy y metió a '+mil(v)+'. En el ranking solo cuenta la primera partida del día. Si no eres tú, revisa el usuario.'; e.hidden=false; b.textContent='Jugar sin que cuente';
}
async function ranking(){                                 // manda la marca del día (una por persona, no se puede repetir) y pinta la tabla
 const z=$('.nv-rk'); if(!z||!S||S.ensayo) return; const d=S.dia,n=nick(),pts=total(),vivo=()=>abierto&&S&&S.fase==='fin'&&S.dia===d&&$('.nv-rk')===z;
 z.innerHTML='<h3>Ranking de hoy</h3><p class="nv-ce">Cargando…</p>';
 try{ const db=await base(),yo=firebase.auth().currentUser.uid; let aviso='',ocupado=false;
  if(n&&!(lee().env||{})[d]){ const doc=tabla(db,d).doc(ficha(n)); try{ await doc.set({nick:corto(n),score:pts,uid:yo,ts:firebase.firestore.FieldValue.serverTimestamp()}); const o=lee(); o.env={[d]:1}; guarda(o); }
   catch(e){ const ya=await doc.get().catch(()=>null); if(ya&&ya.exists&&ya.data().uid!==yo) ocupado=true; else if(ya&&ya.exists){ const o=lee(); o.env={[d]:1}; guarda(o); } else if(e.code==='permission-denied') throw e; else aviso='No se ha podido enviar tu marca. Vuelve a entrar en un rato.'; } }
  // una fila por usuario: si hubiera dos del mismo (partidas de antes de este control), se queda la primera que jugó
  const crudo=(await tabla(db,d).orderBy('score','desc').limit(50).get()).docs.map(q=>{ const v=q.data(),c=largo(v.nick); return {id:q.id,uid:v.uid,k:q.id.startsWith('x_')?q.id.slice(2):c.toLowerCase(),nick:c,puntos:v.score,ts:v.ts&&v.ts.toMillis?v.ts.toMillis():0}; }); if(!vivo()) return;
  const L=crudo.filter(q=>!crudo.some(o=>o!==q&&o.k===q.k&&(o.ts<q.ts||(o.ts===q.ts&&crudo.indexOf(o)<crudo.indexOf(q))))),yk=n?n.toLowerCase():'',soy=q=>n?q.k===yk||q.k===largo(corto(n)).toLowerCase():q.uid===yo;
  const mia=L.findIndex(soy),lleno=crudo.length>=50; if(n&&mia>=0){ L[mia].nick=n; if(L[mia].uid!==yo) ocupado=true; }
  let pos=ocupado?0:mia+1,tot=lleno?0:L.length,mio=mia>=0?L[mia]:null;
  if(ocupado) aviso='@'+n+' ya había jugado hoy'+(mio?' y metió a '+mil(mio.puntos):'')+'. Solo cuenta la primera partida del día, así que esta no entra en el ranking.';
  if(!ocupado&&((lee().env||{})[d]||mio)){ if(lleno) try{ const [a,b]=await Promise.all([cuantos(d),cuantos(d,mio?mio.puntos:pts)]); tot=a; pos=b+1; if(!mio) mio={uid:yo,k:yk,nick:n,puntos:pts}; }catch(e){} if(!vivo()) return; }
  if(pos>0){ const e=$('.nv-pos'); e.hidden=false; e.innerHTML='Has quedado <b>'+mil(pos)+'.º</b>'+(tot?' de '+mil(tot):' en el ranking de hoy'); S.pos=pos; S.de=tot; }
  const fuera=mio&&pos>0&&(mia<0||mia>=10); S.rk={tot,filas:L.slice(0,10).map((q,i)=>({pos:i+1,nick:q.nick||'',puntos:q.puntos,yo:soy(q)})).concat(fuera?[{pos,nick:mio.nick||'',puntos:mio.puntos,yo:true}]:[])};
  const fila=(q,i)=>'<li'+(soy(q)?' class="yo"':'')+'><span>'+mil(i+1)+'</span><b>@'+esc(q.nick||'')+'</b><i>'+mil(q.puntos)+'</i></li>';
  z.innerHTML='<h3>Ranking de hoy</h3>'+(L.length?'<ol>'+L.slice(0,10).map(fila).join('')+(fuera?fila(mio,pos-1):'')+'</ol><button type="button" class="nv-b seg nv-crk" data-a="comparterk">Compartir ranking</button>':'<p class="nv-ce">Aún no hay nadie. Puedes ser el primero.</p>')+(aviso?'<p class="nv-ce">'+aviso+'</p>':'')+((n||mia>=0)&&!ocupado?'':'<form class="nv-ap">'+campoNick('nvN2',ocupado?'¿No eres tú? Escribe tu usuario de X':'Entra en el ranking con tu usuario de X')+'<button type="submit" class="nv-b seg">Entrar en el ranking</button></form>');
 }catch(e){ if(!vivo()) return; z.innerHTML='<h3>Ranking de hoy</h3><p class="nv-ce">'+(e.code==='permission-denied'?'Firebase no ha dado permiso para el ranking.':'No se ha podido cargar. Revisa la conexión.')+'</p><button type="button" class="nv-t2" data-a="rk">Reintentar</button>'; }
}

/* ---------- resultado ---------- */
const frase=t=>t>=AFORO?'Cartel de no hay billetes':t>=.8*AFORO?'Noche grande en Nervión':t>=.6*AFORO?'Casi lleno, esto suena':t>=.4*AFORO?'Media entrada larga':t>=.2*AFORO?'Un miércoles de invierno':'Se oye hasta al utillero';
function falta(){ const p=new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date()).split(':'),m=1440-(+p[0]*60+ +p[1]); return (m/60|0)+' h '+(m%60)+' min'; }
function raras(q,y){ const o=[]; for(let i=0;i<q[2].length;i+=2) if(q[2][i]!==y) o.push(q[2][i]); return o.slice(-3).reverse().map(i=>D.G[i][0]); }
const corta=t=>{ t=t.replace(/^Di una? /,''); return t[0].toUpperCase()+t.slice(1); };
const conResp=()=>{ try{ return localStorage.getItem('cycNvResp')==='1'; }catch(e){ return false; } };
function reloj24(){ const p=new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(new Date()).split(':').map(Number),q=86400-(p[0]*3600+p[1]*60+p[2]),d=n=>String(n).padStart(2,'0'); return d(q/3600|0)+':'+d((q/60|0)%60)+':'+d(q%60); }
let ultCd=0;
function final(){
 S.fase='fin'; const t=total(); $('.nv-in').blur(); vista('fin'); marca(t); llena(); ponAire(true); son('fin',t/AFORO);
 $('.nv-fin').innerHTML='<p class="nv-k">'+(S.ensayo?'Ensayo · ':'')+'Día '+(S.dia+1)+'</p><h2>'+frase(t)+'</h2><p class="nv-n"><b>'+mil(t)+'</b> de '+mil(AFORO)+' sevillistas'+(!S.ensayo&&racha()>1?' · '+racha()+' días seguidos':'')+'</p>'+
  '<div class="nv-tu"><p class="nv-pos" hidden></p><ol class="nv-res">'+S.q.map((q,i)=>{ const v=S.r[i]; return '<li><p><b>'+(v.i>=0?esc(D.G[v.i][0]):'Sin respuesta')+'</b><span>'+esc(corta(q[0]))+'</span></p><i'+(v.v?'':' class="no"')+'>'+mil(v.v)+'</i></li>'; }).join('')+'</ol>'+(S.ensayo?'':'<p class="nv-man">Próxima partida en <b class="nv-cd">'+reloj24()+'</b></p>')+'</div>'+
  '<button type="button" class="nv-sw" role="switch" data-a="resp" aria-checked="'+conResp()+'"><span>Incluir mis respuestas en la imagen</span><i aria-hidden="true"></i></button>'+
  '<div class="nv-ac"><button type="button" class="nv-b" data-a="comparte">Compartir</button><button type="button" class="nv-b seg" data-a="inicio">Volver</button></div>'+
  '<a class="nv-x2" href="https://x.com/intent/follow?screen_name='+CUENTA+'" target="_blank" rel="noopener">Sígueme en X <b>@'+CUENTA+'</b></a>'+
  (S.ensayo?'<div class="nv-rk"><h3>Ranking</h3><p class="nv-ce">Los ensayos no entran en el ranking.</p></div>':'<div class="nv-rk"></div>')+
  '<details class="nv-mas"><summary>Otras respuestas raras que valían</summary><ul>'+S.q.map((q,i)=>'<li><span>'+esc(corta(q[0]))+'</span>'+raras(q,S.r[i].i).map(esc).join(', ')+'</li>').join('')+'</ul></details>'+
  (S.mal.length?'<div class="nv-mal"><p>No te he dado por buenas: '+S.mal.map(m=>esc(m[1])).join(', ')+'.</p>'+(window.CYC_JEFE?'<button type="button" class="nv-t2" data-a="copia">¿Alguna valía? Cópialas para revisarlas</button>':'')+'</div>':'');
 $('.nv-fin').scrollTop=0; root.scrollTop=0; ranking(); adornos(); requestAnimationFrame(mide);
}
function inicio(){
 S=null; const h=hoy(),o=lee(),he=o.r&&o.r[h],me=o.p&&o.p.dia===h&&o.p.r.length; vista('ini'); E.lleno=he?[0,1,2,3,4].map(i=>he.r[i].v):me?[0,1,2,3,4].map(i=>o.p.r[i]?o.p.r[i].v:0):[0,0,0,0,0];
 ponAire(false); marca(E.lleno.reduce((a,b)=>Math.min(AFORO,a+b),0)); $('.nv-gr').innerHTML='';
 const c=racha();
 $('.nv-ini').innerHTML='<h1>Llena <span>Nervión</span></h1><p class="nv-lema">Cinco preguntas al día, cinco gradas. Cuanto menos obvia sea tu respuesta, más gente entra.</p>'+
  (he?'<p class="nv-hoy">Hoy metiste a <b>'+mil(he.t)+'</b>. La próxima, en '+falta()+'.</p><button type="button" class="nv-b" data-a="ver">Ver mi resultado</button>':campoNick('nvN1','Tu usuario de X, para el ranking y tu tarjeta (opcional)')+'<button type="button" class="nv-b" data-a="juega">'+(me?'Seguir donde lo dejaste':'Abrir puertas')+'</button>')+
  '<p class="nv-reg">'+SEG+' segundos por pregunta. Si fallas, vuelve a probar. Vale con el apellido.'+(c>0?' Llevas <b>'+c+(c===1?' día':' días seguidos')+'</b>.':'')+'</p>'+
  (window.CYC_JEFE?'<div class="nv-ens"><p>Solo tú ves esto. Prueba cualquier día sin que cuente:</p><div>'+D.dias.map((d,i)=>'<button type="button" data-e="'+i+'" aria-label="Ensayar el día '+(i+1)+'">'+(i+1)+'</button>').join('')+'</div></div>':'');
 requestAnimationFrame(mide);
}

/* ---------- compartir ---------- */
let escudo=null;                                          // logo y letra de la cabecera, cargados antes de tocar «Compartir»
function adornos(){ try{ document.fonts.load('66px Federant'); document.fonts.load("italic 800 104px 'Barlow Condensed'"); }catch(e){} if(!escudo){ const i=new Image(); i.onload=()=>{ escudo=i; }; i.src='logo.png'; } }
const llena=()=>{ E.lleno=[0,1,2,3,4].map(i=>S.r[i]?S.r[i].v:0); };   // el público sale siempre del resultado de la partida
function tarjeta(){
 llena();
 const W=1080,H=1350,c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d'),t=total(),F="'Barlow Condensed',sans-serif";
 let g=x.createLinearGradient(0,0,0,H); g.addColorStop(0,'#150a14'); g.addColorStop(.16,'#1d0a14'); g.addColorStop(.74,'#2b0912'); g.addColorStop(1,'#16060c'); x.fillStyle=g; x.fillRect(0,0,W,H);
 const n=nick(),T=190,R=conResp(); if(window.CYCCabecera){ x.save(); CYCCabecera(x,W,T,escudo); x.restore(); }
 const cabe=(tx,ma,z,st)=>{ do x.font=st+' '+z+'px '+F; while(x.measureText(tx).width>ma&&(z-=1)>16); return tx; };
 { const X=24,Y=214,w=600,h=510; x.save(); x.beginPath(); x.rect(0,T,X+w,h+30); x.clip(); x.drawImage(IM.aire0,X,Y,w,h); penumbra(x,[X,Y,w,h],1); publico(x,[X,Y,w,h],'t',400,.6); x.restore();
  const vela=(a,b,c1,d,x0,y0,w0,h0,col)=>{ const v=x.createLinearGradient(a,b,c1,d); v.addColorStop(0,'rgba('+col+',1)'); v.addColorStop(1,'rgba('+col+',0)'); x.fillStyle=v; x.fillRect(x0,y0,w0,h0); };
  vela(X,0,X+70,0,X-2,Y-2,72,h+4,'29,10,20'); vela(X+w,0,X+w-90,0,X+w-90,Y-2,92,h+4,'29,10,20'); vela(0,Y,0,Y+70,X-2,Y-2,w+4,72,'29,10,20'); vela(0,Y+h,0,Y+h-90,X-2,Y+h-90,w+4,92,'32,10,19'); }
 const cx=828; x.textAlign='center'; x.fillStyle='#fff'; cabe('Llena Nervión',400,84,'italic 800'); x.fillText('Llena Nervión',cx,330); x.fillStyle='#ffd9b0'; const su=(n?'@'+n+' · ':'')+'Día '+(S.dia+1); cabe(su,400,36,'600'); x.fillText(su,cx,378);
 x.fillStyle='#fff'; x.font='italic 800 168px '+F; x.fillText(mil(t),cx,548); x.fillStyle='#ffd9b0'; x.font='600 38px '+F; x.fillText('de '+mil(AFORO),cx,596); cabe(frase(t),410,38,'600'); x.fillText(frase(t),cx,642); if(S.pos){ x.fillStyle='#ffd58a'; const pu=mil(S.pos)+'.º'+(S.de?' de '+mil(S.de):' en el ranking'); cabe(pu,410,38,'700'); x.fillText(pu,cx,694); }
 x.fillStyle='#0f060ab8'; x.fillRect(44,742,W-88,510); S.q.forEach((q,i)=>{ const y=742+i*102,v=S.r[i],p=corta(q[0]); if(i){ x.fillStyle='#ffffff24'; x.fillRect(70,y,W-140,2); }
  x.textAlign='right'; x.fillStyle=v.v?'#ffd58a':'#ffffff80'; x.font='800 58px '+F; x.fillText(mil(v.v),W-72,y+71); x.textAlign='left';
  if(R){ const a=v.i>=0?D.G[v.i][0]:'Sin respuesta'; x.fillStyle='#fff'; cabe(a,730,46,'700'); x.fillText(a,72,y+50); x.fillStyle='#e6c9c1'; cabe(p,730,28,'500'); x.fillText(p,72,y+84); }
  else{ x.fillStyle='#fff'; cabe(p,730,36,'600'); x.fillText(p,72,y+64); } });
 x.textAlign='center'; x.fillStyle='#fff'; x.font='600 38px '+F; x.fillText(WEB.replace('https://','').replace(/\/$/,'')+'  ·  @'+CUENTA,W/2,1310); return c;
}
function texto(){ const f=v=>v<=0?'⬛':v>=8160?'🟥':v>=4300?'🟧':'⬜'; return 'Llena Nervión · Día '+(S.dia+1)+'\n'+S.r.map(r=>f(r.v)).join('')+' '+mil(total())+' de '+mil(AFORO)+'\n¿A cuántos metes tú?\n\nJuego de @'+CUENTA+'\n'+WEB; }
// el ranking del día en una imagen: cabecera, estadio, los diez primeros y, si queda más abajo, quien comparte
function tarjetaRk(){
 llena(); const R=S.rk.filas,n=R.length,W=1080,Y0=476,al=Math.max(74,Math.min(104,(1236-Y0)/n)),H=Math.round(Math.max(1080,Y0+n*al+114)),c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d'),F="'Barlow Condensed',sans-serif";
 const g=x.createLinearGradient(0,0,0,H); g.addColorStop(0,'#150a14'); g.addColorStop(.16,'#1d0a14'); g.addColorStop(.74,'#2b0912'); g.addColorStop(1,'#16060c'); x.fillStyle=g; x.fillRect(0,0,W,H);
 if(window.CYCCabecera){ x.save(); CYCCabecera(x,W,190,escudo); x.restore(); }
 const cabe=(tx,ma,z,st)=>{ do x.font=st+' '+z+'px '+F; while(x.measureText(tx).width>ma&&(z-=1)>16); return tx; };
 { const X=36,Y=202,w=306,h=260,k=document.createElement('canvas'); k.width=w*2; k.height=h*2; const y=k.getContext('2d'); y.scale(2,2); y.drawImage(IM.aire0,0,0,w,h); penumbra(y,[0,0,w,h],1); publico(y,[0,0,w,h],'t',400,.6);
  y.globalCompositeOperation='destination-in'; for(const v of [y.createLinearGradient(0,0,w,0),y.createLinearGradient(0,0,0,h)]){ v.addColorStop(0,'#0000'); v.addColorStop(.12,'#000'); v.addColorStop(.88,'#000'); v.addColorStop(1,'#0000'); y.fillStyle=v; y.fillRect(0,0,w,h); } x.drawImage(k,X,Y,w,h); }
 x.textAlign='left'; x.fillStyle='#ffd9b0'; x.font='600 40px '+F; x.fillText('Llena Nervión · Día '+(S.dia+1),378,272); x.fillStyle='#fff'; cabe('Ranking del día',640,112,'italic 800'); x.fillText('Ranking del día',374,372);
 const fe=new Intl.DateTimeFormat('es-ES',{timeZone:'UTC',day:'numeric',month:'long',year:'numeric'}).format(new Date(INICIO+S.dia*864e5)),su=fe+(S.rk.tot?' · '+mil(S.rk.tot)+(S.rk.tot===1?' jugador':' jugadores'):''); x.fillStyle='#ffd9b0'; cabe(su,640,38,'600'); x.fillText(su,378,428);
 x.fillStyle='#0f060ab8'; x.fillRect(44,Y0,W-88,n*al); R.forEach((q,i)=>{ const y=Y0+i*al,b=y+al/2+17; if(q.yo){ x.fillStyle='#e2122f'; x.fillRect(44,y,W-88,al); } else if(i&&!R[i-1].yo){ x.fillStyle='#ffffff24'; x.fillRect(70,y,W-140,2); }
  x.textAlign='left'; x.fillStyle=q.yo?'#fff':'#ffd58a'; const p=mil(q.pos); cabe(p,104,48,'800'); x.fillText(p,72,b); x.fillStyle='#fff'; cabe('@'+q.nick,600,46,'600'); x.fillText('@'+q.nick,190,b); x.textAlign='right'; x.fillStyle=q.yo?'#fff':'#ffd58a'; x.font='800 50px '+F; x.fillText(mil(q.puntos),W-72,b); });
 x.textAlign='center'; x.fillStyle='#fff'; x.font='600 38px '+F; x.fillText(WEB.replace('https://','').replace(/\/$/,'')+'  ·  @'+CUENTA,W/2,H-40); return c;
}
function textoRk(){ const y=S.rk.filas.find(q=>q.yo); return 'Ranking de Llena Nervión · Día '+(S.dia+1)+'\n'+(y?'Voy '+mil(y.pos)+'.º'+(S.rk.tot?' de '+mil(S.rk.tot):'')+' con '+mil(y.puntos)+' sevillistas\n':'')+'¿A cuántos metes tú?\n\nJuego de @'+CUENTA+'\n'+WEB; }
async function comparte(b,rk){
 b.disabled=true; try{ const cv=rk?tarjetaRk():tarjeta(),bl=await new Promise(ok=>cv.toBlob(ok,'image/png')),f=new File([bl],rk?'ranking-llena-nervion.png':'llena-nervion.png',{type:'image/png'}),text=rk?textoRk():texto();
  if(navigator.canShare&&navigator.canShare({files:[f]})) await navigator.share({files:[f],text}).catch(()=>{});
  else{ const u=URL.createObjectURL(bl),l=document.createElement('a'); l.href=u; l.download=f.name; l.click(); setTimeout(()=>URL.revokeObjectURL(u),4e3); window.open('https://x.com/intent/tweet?text='+encodeURIComponent(text),'_blank','noopener'); b.textContent='Imagen guardada: adjúntala al tuit'; } }
 finally{ b.disabled=false; } }

/* ---------- montaje ---------- */
function raiz(){
 if(root) return; root=document.createElement('div'); root.id='nervion'; root.className='nv'; root.hidden=true; root.setAttribute('role','dialog'); root.setAttribute('aria-label','Llena Nervión');
 root.innerHTML='<div class="nv-top"><button type="button" class="nv-x" data-a="x" aria-label="Salir"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button><div class="nv-tot"><p><b>0</b> <span>de '+mil(AFORO)+'</span></p><div><i></i></div></div><button type="button" class="nv-x" data-a="mute" aria-label="Sonido"><svg viewBox="0 0 24 24"><path d="M3 9.500h4l5-4.500v14l-5-4.500H3z"/><path class="w" d="M16 9q2.500 3 0 6M18.800 6.500q4.500 5.500 0 11"/></svg></button></div>'+
  '<div class="nv-est"><canvas aria-hidden="true"></canvas></div>'+
  '<div class="nv-ini"></div>'+
  '<div class="nv-pre"><ul class="nv-gr" aria-hidden="true"></ul><p class="nv-k"></p><h2 class="nv-q"></h2><p class="nv-a"></p><div class="nv-t"><div><i></i></div><b class="nv-s" aria-hidden="true">30</b></div>'+
   '<form class="nv-f" autocomplete="off"><input class="nv-in" type="text" aria-label="Tu respuesta" placeholder="Escribe un nombre" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="go" maxlength="60"><button type="submit" class="nv-b nv-ok">Vale</button></form><div class="nv-msg" role="status"></div><button type="button" class="nv-b nv-sig" data-a="sigue"></button></div>'+
  '<div class="nv-fin"></div>';
 document.body.appendChild(root); E.cv=$('canvas'); E.x=E.cv.getContext('2d'); 
 $('.nv-f').addEventListener('submit',e=>{ e.preventDefault(); if(S&&S.fase==='hecho') sigue(); else prueba(); });
 root.addEventListener('submit',e=>{ if(!e.target.closest('.nv-ap')) return; e.preventDefault(); if(leeNick()&&nick()) ranking(); });
 root.addEventListener('input',e=>{ const b=$('.nv-ini [data-a=juega]'); if(e.target.id==='nvN1'&&b&&avisado){ avisado=''; b.textContent='Abrir puertas'; e.target.closest('.nv-u').nextElementSibling.hidden=true; } });
 root.addEventListener('keydown',e=>{ if(e.key==='Enter'&&e.target.id==='nvN1'){ e.preventDefault(); if(leeNick()) e.target.blur(); } });
 $('.nv-in').addEventListener('input',e=>{ if(S&&S.fase==='hecho') e.target.value=S.r[S.n].i>=0?D.G[S.r[S.n].i][0]:e.target.defaultValue; });
 root.addEventListener('pointerdown',e=>{ if(e.target.closest('.nv-ok,.nv-sig')) e.preventDefault(); });   // el teclado del móvil no se cierra entre pregunta y pregunta
 root.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; const a=b.dataset.a;
  if(b.dataset.e||a==='juega'){ if(!leeNick()) return; const va=()=>arranca(b,()=>{ nueva(b.dataset.e?+b.dataset.e:hoy(),!!b.dataset.e); pregunta(); }); b.dataset.e?va():puerta(b,va); } else if(a==='resp'){ const v=!conResp(); try{ localStorage.setItem('cycNvResp',v?'1':'0'); }catch(e){} b.setAttribute('aria-checked',String(v)); } else if(a==='rk') ranking(); else if(a==='sigue') sigue(); else if(a==='comparte') comparte(b); else if(a==='comparterk'){ if(S&&S.rk) comparte(b,true); } else if(a==='inicio') inicio();
  else if(a==='ver'){ if(!IM.gente2||!AIRE) return arranca(b,()=>b.click()); const r=lee().r[hoy()]; nueva(hoy()); S.r=r.r; S.mal=r.mal||[]; S.n=4; final(); }
  else if(a==='copia'){ const t='Llena Nervión, día '+(S.dia+1)+': '+S.mal.map(m=>'«'+m[1]+'» en «'+S.q[m[0]][0]+'»').join('; '); navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>{ b.textContent='Copiado'; },()=>{}); }
  else if(a==='mute'){ b.setAttribute('aria-pressed',String(A.toggle())); if(!A.mute&&S) ambiente(); } else if(a==='x'){ if(S&&S.fase!=='fin'){ apunta(); if(S.fase==='juega'){ $('.nv-in').blur(); } calla(); inicio(); } else close(); } });
 if(window.ResizeObserver) new ResizeObserver(()=>mide()).observe($('.nv-est'));
 const vv=window.visualViewport, aj=()=>{ if(!abierto) return; if(vv){ root.style.height=vv.height+'px'; root.style.transform='translateY('+vv.offsetTop+'px)'; root.classList.toggle('tecl',vv.height<window.innerHeight*.78||vv.height<520); } };
 if(vv){ vv.addEventListener('resize',aj); vv.addEventListener('scroll',aj); } root._aj=aj;
}
function arranca(b,fn){                                   // si las gradas aún se están descargando, lo dice y espera
 if(IM.gente&&IM.norte&&IM.pref&&IM.fondo&&IM.sur&&IM.gente2&&AIRE){ if(!GFI.sur) indiceFilas(); return fn(); }
 const t=b.textContent; b.disabled=true; b.textContent=b.dataset.e?'…':'Abriendo el estadio…'; traeTodo().then(()=>{ b.disabled=false; b.textContent=t; if(abierto&&!S){ if(!GFI.sur) indiceFilas(); fn(); } },()=>{ b.disabled=false; b.textContent=b.dataset.e?t:'Sin conexión. Toca para reintentar'; }); }
function trae(){ if(window.NERVION) return Promise.resolve(); return carga||(carga=new Promise((ok,no)=>{ const s=document.createElement('script'); s.src='juego/nervion/datos.js?'+V; s.onload=ok; s.onerror=()=>{ carga=null; s.remove(); no(); }; document.head.appendChild(s); })); }
function open(){
 if(A) A.enter(); raiz(); abierto=true; root.hidden=false; document.documentElement.classList.add('par-lock'); $('[data-a=mute]').setAttribute('aria-pressed',String(!!(A&&A.mute))); banderas(); vista('ini'); root._aj(); if(A) A.play(traeSon); traeTodo();
 trae().then(()=>{ if(!abierto) return; D=window.NERVION; if(!K) indice(); inicio(); cancelAnimationFrame(raf); raf=requestAnimationFrame(bucle); }).catch(()=>{ if(abierto) $('.nv-ini').innerHTML='<h1>Llena <span>Nervión</span></h1><p class="nv-lema">No he podido traer las preguntas. Revisa la conexión y vuelve a entrar.</p>'; });
}
function close(){ stop(); if(window.CYCJuego&&CYCJuego.showHub) CYCJuego.showHub(); }
function stop(){ if(!abierto) return; if(S&&S.fase&&S.fase!=='fin') apunta(); abierto=false; cancelAnimationFrame(raf); calla(); S=null; $('.nv-in').blur(); root.hidden=true; document.documentElement.classList.remove('par-lock'); if(A) A.leave(); }
window.CYCNervion={open,close,stop,_t:{delDia,juzga:(t,d,p)=>juzga(t,D.dias[d][p]),get D(){return D;},get S(){return S;},E,tarjeta,texto,tarjetaRk,textoRk,ponAire,IM,GE}};
})();
