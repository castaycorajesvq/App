/* Llena Nervión · cinco preguntas al día, cinco gradas. Cuanto menos obvia la respuesta correcta, más gente entra.
   Las preguntas están en nervion/datos.js. El valor de cada respuesta es fijo: sale de lo conocido que es el jugador. */
(function(){
'use strict';
const V=(document.currentScript&&document.currentScript.src.split('?')[1])||'1';
const AFORO=43883, SEG=30, INICIO=Date.UTC(2026,11,28), KEY='cycNervion', WEB='https://castaycorajesvq.github.io/App/';
const GR=['Fondo bajo','Fondo alto','Preferencia','Gol Sur','Gol Norte'];
const ANTES='julio baptista|baptista|maradona|diego maradona|davor suker|suker|zamorano|ivan zamorano|polster|toni polster|dasaev|rinat dasaev|monchi|unzue|juan carlos unzue|simeone|diego simeone|bebeto|prosinecki|robert prosinecki|tsartas|vassilis tsartas|rafa paz|martagon|tevenet|marchena|carlos marchena|casquero|dario silva|marcelo gallardo|carlitos|antonito|nico olivera|olivera|juan arza|arza|campanal|biri biri|biri|pablo blanco|enrique lora|lora|enrique montero|montero|francisco lopez alfaro|busto|scotta|hector scotta|bertoni|daniel bertoni|pintinho|diego rodriguez|ramon vazquez|tristan|diego tristan|pineda|matias almeyda|manolo jimenez|achucarro|valero|buyo|paco buyo|juan carlos carcedo|hornos|toedtli|gerardo torrado|torrado|fredi|zalayeta|otero|loren|bango|conte'.split('|');
const $=s=>root.querySelector(s), esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mil=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const A=window.CYCAudio, QUIETO=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
let pri={},root=null,D=null,K=null,S=null,raf=0,rumor=null,abierto=false,carga=null;

/* ---------- guardado ---------- */
const lee=()=>{ try{ return JSON.parse(localStorage.getItem(KEY))||{}; }catch(e){ return {}; } };
const guarda=o=>{ try{ localStorage.setItem(KEY,JSON.stringify(o)); }catch(e){} };
function hoy(){ const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).split('-'); return Math.max(0,Math.round((Date.UTC(+p[0],p[1]-1,+p[2])-INICIO)/864e5)); }
function racha(){ const r=lee().r||{}; let d=hoy(),n=0; if(!r[d]) d--; while(r[d]){ n++; d--; } return n; }

/* ---------- entender lo que se escribe: sin tildes, vale el apellido, el apodo y alguna letra bailada ---------- */
const norm=t=>String(t).toLowerCase().replace(/ø/g,'o').replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
function indice(){
 pri={}; D.G.forEach(g=>{ const t=norm(g[0]).split(' '); if(t.length>1) pri[t[0]]=(pri[t[0]]||0)+1; });
 K=D.G.map(g=>{ const n=norm(g[0]),t=n.split(' '),s=new Set([n]); g[1].split('|').forEach(a=>{ a=norm(a); if(a) s.add(a); });
  if(!g[2]){ for(let i=1;i<t.length;i++){ const x=t.slice(i).join(' '); if(x.length>2) s.add(x); } if(t.length>1&&t[0].length>3&&pri[t[0]]===1) s.add(t[0]); }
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
 i=busca(t,todos); if(i>=0) return {k:'otro',i};
 if(ANTES.includes(t)) return {k:'antes'};
 if(pri[t]>1) return {k:'cual'};
 i=casi(t,ok); if(i>=0) return {k:'si',i,v:v[i]};
 i=casi(t,todos); if(i>=0) return {k:'otro',i};
 return {k:'no'};
}

/* ---------- el estadio: butacas en 3D proyectadas desde lo alto de Preferencia (Gol Norte queda a la izquierda) ---------- */
const E={cv:null,x:null,base:null,bx:null,w:0,h:0,s:1,ox:0,oy:0,dpr:1,sil:[],gente:[],vivos:[],lleno:[0,0,0,0,0],foco:-1,t:0};
const EL=69*Math.PI/180, DI=420, SE=Math.sin(EL), CE=Math.cos(EL);
function pr(x,y,z){ const yy=y*SE-z*CE, pro=DI-(-y*CE+z*SE)*1; const f=DI/pro; return [x*f,yy*f,f]; }   // y>0 = hacia quien mira
function aro(off,z,n){ const P=[],hx=52.5,hy=34,R=off,ar=Math.PI/2*R,seg=[2*hx,ar,2*hy,ar,2*hx,ar,2*hy,ar],L=seg.reduce((a,b)=>a+b); n=n||Math.round(L/2.15);
 for(let k=0;k<n;k++){ let d=k/n*L,i=0; while(d>seg[i]){ d-=seg[i]; i++; } const a=i%2?d/R:0; let x,y;
  if(i===0){ x=-hx+d; y=-hy-R; } else if(i===1){ x=hx+R*Math.sin(a); y=-hy-R*Math.cos(a); } else if(i===2){ x=hx+R; y=-hy+d; } else if(i===3){ x=hx+R*Math.cos(a); y=hy+R*Math.sin(a); }
  else if(i===4){ x=hx-d; y=hy+R; } else if(i===5){ x=-hx-R*Math.sin(a); y=hy+R*Math.cos(a); } else if(i===6){ x=-hx-R; y=hy-d; } else{ x=-hx-R*Math.cos(a); y=-hy-R*Math.sin(a); }
  P.push([x,y,z]); } return P; }
const zona=(x,y,alta)=>x<-50?4:x>50?3:y>0?2:alta?1:0;
const AN=[[7,1.5,31,14.5,13],[34,19,57,38,13]];          // anillo bajo y anillo alto: de, altura, hasta, altura, filas
const rnd=(s=>()=>{ s|=0; s=s+0x6D2B79F5|0; let t=Math.imul(s^s>>>15,1|s); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; });
function butacas(){
 const r=rnd(1890),col=['#fff','#fff','#fff','#f6efe6','#e3122f','#e3122f','#c40d26','#ff4b5c','#26161b','#f7d9c6'];
 const T=[[],[],[],[],[]]; AN.forEach((a,t)=>{ for(let f=0;f<a[4];f++){ const u=f/(a[4]-1),off=a[0]+(a[2]-a[0])*u,z=a[1]+(a[3]-a[1])*u; aro(off,z).forEach(p=>{ const b=zona(p[0],p[1],t),q=pr(p[0]+(r()-.5)*.7,p[1],p[2]);
  const m=b===3||b===4?Math.abs(p[1])/60:Math.abs(p[0])/60; T[b].push({x:q[0],y:q[1],f:q[2],c:col[r()*col.length|0],o:r()*.75+m*.35+u*.3,h:r()}); }); } });
 T.forEach(l=>l.sort((a,b)=>a.o-b.o)); E.sil=T;
}
function camino(c,P){ c.beginPath(); P.forEach((p,i)=>{ const q=pr(p[0],p[1],p[2]); i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]); }); c.closePath(); }
let caja=null;
function talla(w,h,dpr){ if(!caja){ caja=[1e3,1e3,-1e3,-1e3]; [[60,0],[60,20],[59,40]].forEach(a=>aro(a[0],a[1],90).forEach(p=>{ const q=pr(...p); caja=[Math.min(caja[0],q[0]),Math.min(caja[1],q[1]),Math.max(caja[2],q[0]),Math.max(caja[3],q[1])]; })); }
 E.w=w; E.h=h; E.dpr=dpr; E.s=Math.min((w-10)/(caja[2]-caja[0]),(h-12)/(caja[3]-caja[1])); E.ox=w/2; E.oy=h/2-E.s*(caja[1]+caja[3])/2; }
function dibujaBase(c){                                   // el campo y el cemento, sin gente
 c.setTransform(E.dpr,0,0,E.dpr,0,0); c.clearRect(0,0,E.w,E.h); c.translate(E.ox,E.oy); c.scale(E.s,E.s);
 const l=(P,col)=>{ camino(c,P); c.fillStyle=col; c.fill(); }, g=(a,b,y0,y1)=>{ const q=c.createLinearGradient(0,y0,0,y1); q.addColorStop(0,a); q.addColorStop(1,b); return q; };
 l(aro(60,0,160),'#1a0a10'); l(aro(60,20,160),'#2a0f18'); l(aro(59,40,160),g('#5a1524','#3a0d18',-110,90));
 l(aro(57.6,38.5,160),g('#7a1427','#5c0f1f',-110,90)); l(aro(33,18.5,160),'#1b080e'); l(aro(33,16.5,160),'#f1e9df'); l(aro(32.2,15.2,160),g('#8d1429','#6a1022',-80,80)); l(aro(6.4,1.2,160),'#f1e9df'); l(aro(5.8,0,160),'#0d4a2a');
 AN.forEach((a,t)=>{ for(let f=0;f<a[4];f++){ const u=f/(a[4]-1); camino(c,aro(a[0]+(a[2]-a[0])*u+.9,a[1]+(a[3]-a[1])*u,160)); c.strokeStyle='rgba(20,4,9,.28)'; c.lineWidth=.35; c.stroke(); } });
 c.strokeStyle='rgba(18,4,9,.55)'; c.lineWidth=.7;       // vomitorios y escaleras
 AN.forEach(a=>{ const p=aro(a[0],a[1],44),q=aro(a[2],a[3],44); p.forEach((v,i)=>{ const m=pr(...v),n=pr(...q[i]); c.beginPath(); c.moveTo(m[0],m[1]); c.lineTo(n[0],n[1]); c.stroke(); }); });
 for(let i=0;i<10;i++){ const x=-52.5+i*10.5; l([[x,-34,0],[x+10.5,-34,0],[x+10.5,34,0],[x,34,0]],i%2?'#1f8a4a':'#18793f'); }
 c.strokeStyle='rgba(255,255,255,.88)'; c.lineWidth=.55; const li=P=>{ camino(c,P); c.stroke(); };
 li([[-52.5,-34,0],[52.5,-34,0],[52.5,34,0],[-52.5,34,0]]); li([[0,-34,0],[0,34,0]]); li([...Array(40)].map((_,i)=>[9.15*Math.cos(i*Math.PI/20),9.15*Math.sin(i*Math.PI/20),0]));
 [-1,1].forEach(s=>{ li([[52.5*s,-20.2,0],[36*s,-20.2,0],[36*s,20.2,0],[52.5*s,20.2,0]]); li([[52.5*s,-9.2,0],[47*s,-9.2,0],[47*s,9.2,0],[52.5*s,9.2,0]]); c.save(); c.strokeStyle='#fff'; c.lineWidth=.8; const a=pr(52.5*s,-3.7,0),b=pr(52.5*s,-3.7,3.4),d=pr(52.5*s,3.7,3.4),e=pr(52.5*s,3.7,0); c.beginPath(); c.moveTo(a[0],a[1]); c.lineTo(b[0],b[1]); c.lineTo(d[0],d[1]); c.lineTo(e[0],e[1]); c.stroke(); c.restore(); });
 const luz=c.createRadialGradient(0,0,8,0,0,72); luz.addColorStop(0,'rgba(255,250,225,.2)'); luz.addColorStop(1,'rgba(255,250,225,0)'); c.fillStyle=luz; c.fillRect(-90,-70,180,140);
}
function focos(c){ c.save(); c.globalCompositeOperation='lighter'; for(const y of [-93,93]) for(let i=-3;i<=3;i++){ const q=pr(i*17,y,42),g=c.createRadialGradient(q[0],q[1],0,q[0],q[1],9); g.addColorStop(0,'rgba(255,248,226,.95)'); g.addColorStop(.16,'rgba(255,236,200,.45)'); g.addColorStop(1,'rgba(255,226,180,0)'); c.fillStyle=g; c.fillRect(q[0]-9,q[1]-9,18,18); } c.restore(); }   // focos de las cubiertas
function uno(c,p,dy,e){ const z=1.75*p.f*(e||1); c.fillStyle=p.c; c.fillRect(p.x-z/2,p.y-z*.55-dy,z,z*1.05); if(E.s>1.25){ c.fillStyle=p.h<.8?'#e8b795':'#8a5a42'; c.fillRect(p.x-z*.28,p.y-z*1.05-dy,z*.56,z*.55); } }
const cabe=i=>Math.round(E.sil[i].length*Math.min(1,E.lleno[i]/8777));
function monta(c){ dibujaBase(c); for(const i of [1,0,4,3,2]){ const n=cabe(i),l=E.sil[i].slice(0,n).sort((a,b)=>a.y-b.y); l.forEach(p=>uno(c,p,0)); } }
function mide(){ if(!E.cv||!abierto) return; const b=E.cv.parentNode.getBoundingClientRect(); if(b.width<20||b.height<20) return; const d=Math.min(3,window.devicePixelRatio||1); if(E.cv.width!==Math.round(b.width*d)||E.cv.height!==Math.round(b.height*d)){ E.cv.width=E.base.width=Math.round(b.width*d); E.cv.height=E.base.height=Math.round(b.height*d); } talla(b.width,b.height,d); if(!E.vivos.length) monta(E.bx); else rehaz(); pinta(performance.now()); }
function rehaz(){ const v=new Set(E.vivos.map(a=>a.p)); dibujaBase(E.bx); for(const i of [1,0,4,3,2]) E.sil[i].slice(0,cabe(i)).filter(p=>!v.has(p)).sort((a,b)=>a.y-b.y).forEach(p=>uno(E.bx,p,0)); }
function region(c,i){ c.beginPath(); const T=i===0?[AN[0]]:i===1?[AN[1]]:AN; T.forEach(a=>{ const o=aro(a[2],a[3],260).filter(p=>zona(p[0],p[1],i===1)===i),n=aro(a[0],a[1],260).filter(p=>zona(p[0],p[1],i===1)===i); const ord=l=>l.sort((p,q)=>{ const k=w=>i===4?w[1]:i===3?-w[1]:-w[0]; return k(p)-k(q); }); ord(o); ord(n).reverse(); o.concat(n).forEach((p,j)=>{ const q=pr(...p); j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]); }); c.closePath(); }); }
let fiesta=0;
function pinta(t){
 const c=E.x; c.setTransform(1,0,0,1,0,0); c.clearRect(0,0,E.cv.width,E.cv.height); c.drawImage(E.base,0,0);
 c.setTransform(E.dpr,0,0,E.dpr,0,0); c.translate(E.ox,E.oy); c.scale(E.s,E.s);
 if(E.foco>=0){ region(c,E.foco); const k=QUIETO?.6:.5+.5*Math.sin(t/330); c.fillStyle='rgba(255,236,200,'+(.05+.1*k)+')'; c.fill(); c.strokeStyle='rgba(255,226,150,'+(.55+.45*k)+')'; c.lineWidth=1.3; c.stroke(); }
 if(E.vivos.length){ const q=[]; for(const a of E.vivos){ const u=(t-a.t)/420; if(u<0){ q.push(a); continue; } if(u>=1){ E.bx.setTransform(E.dpr,0,0,E.dpr,0,0); E.bx.translate(E.ox,E.oy); E.bx.scale(E.s,E.s); uno(E.bx,a.p,0); uno(c,a.p,0); continue; } q.push(a); uno(c,a.p,Math.sin(u*Math.PI)*4.2,1+.5*(1-u)); } E.vivos=q; }
 if(fiesta>t&&!QUIETO){ const f=Math.min(1,(fiesta-t)/800); for(let i=0;i<5;i++){ const n=cabe(i),l=E.sil[i]; for(let j=(t/90|0)%5;j<n;j+=5){ const p=l[j]; uno(c,p,Math.abs(Math.sin(t/150+p.x*.09))*2.6*f); } }   // la ola
  for(let k=0;k<5;k++){ const i=Math.random()*5|0,n=cabe(i); if(!n) continue; const p=E.sil[i][Math.random()*n|0]; c.fillStyle='rgba(255,255,255,.95)'; c.beginPath(); c.arc(p.x,p.y,1.5+Math.random()*1.6,0,7); c.fill(); } }
 focos(c);
}
function bucle(t){ if(!abierto) return; raf=requestAnimationFrame(bucle); if(S&&S.fase==='juega') reloj(t); if(E.vivos.length||fiesta>t||E.foco>=0&&(t-E.t>40)){ E.t=t; pinta(t); } if(S&&S.cuenta) cuenta(t); }
function entra(i,v){                                      // la gente entra en la grada i
 const n0=cabe(i); E.lleno[i]=v; const n1=cabe(i),t=performance.now(),dur=QUIETO?1:700+1500*(v/8777); for(let k=n0;k<n1;k++) E.vivos.push({p:E.sil[i][k],t:t+Math.pow((k-n0)/(n1-n0||1),.8)*dur}); if(QUIETO){ E.vivos=[]; monta(E.bx); pinta(t); } return dur; }

/* ---------- sonido ---------- */
const SON={
 ya(){ A.tone(330,.12,'triangle',0,.2); A.tone(494,.2,'triangle',.11,.2); },
 gol(k){ A.noise(1.2+k*1.5,850,0,.2+k*.3,.5,true); A.voices(5+Math.round(k*9),210,290,1+k*.9,560,.3+k*.35); [523,659,784,1046,1318].slice(0,2+Math.round(k*3)).forEach((f,i)=>A.tone(f,.2,'triangle',.05+i*.09,.13)); },
 no(){ A.tone(150,.16,'sine',0,.4,85); A.noise(.1,220,0,.3,.9); },
 tic(){ A.tone(880,.05,'square',0,.07); },
 vacia(){ A.voices(10,175,110,1.3,330,.8); A.tone(196,.5,'triangle',.05,.15,130); },
 fin(){ [0,.3,.6].forEach((w,i)=>{ for(let j=0;j<(i===2?13:4);j++) A.tone(2350+(j%2)*120,.05,'square',w+j*.04,.07); }); A.noise(2.6,850,.7,.4,.5,true); A.voices(12,215,300,2.2,560,.5,.7); }
};
const son=(k,a)=>A&&A.play(()=>SON[k](a));
function ambiente(){ if(!A) return; A.play(()=>{ if(!rumor||rumor.ac!==A.ac){ rumor=A.crowd(); } rumor.level(.02+.2*total()/AFORO,.8); }); }
const calla=()=>{ if(rumor){ rumor.stop(); rumor=null; } };

/* ---------- partida ---------- */
const total=()=>S?Math.min(AFORO,S.r.reduce((a,x)=>a+(x?x.v:0),0)):0;
function nueva(dia,ensayo){ const g=lee().p; S={dia,ensayo:!!ensayo,q:D.dias[dia%D.dias.length],n:0,r:[],mal:[],fase:'',cuenta:null,visto:0};
 if(!ensayo&&g&&g.dia===dia&&g.r.length<5){ S.r=g.r; S.mal=g.mal||[]; S.n=g.r.length; S.quedan=g.quedan; S.malq=g.malq||0; }
 E.lleno=[0,1,2,3,4].map(i=>S.r[i]?S.r[i].v:0); E.vivos=[]; S.visto=total(); }
function apunta(){ if(!S||S.ensayo) return; const o=lee(); if(S.r.length>=5){ o.r=o.r||{}; if(!o.r[S.dia]) o.r[S.dia]={t:total(),r:S.r,mal:S.mal}; const ks=Object.keys(o.r); if(ks.length>400) delete o.r[ks[0]]; delete o.p; } else o.p={dia:S.dia,r:S.r,mal:S.mal,quedan:S.fase==='juega'?Math.max(3000,S.fin-performance.now()):undefined}; guarda(o); }
function marca(t){ $('.nv-tot b').textContent=mil(t); $('.nv-tot i').style.transform='scaleX('+(t/AFORO)+')'; }
function cuenta(t){ const c=S.cuenta,u=Math.min(1,(t-c.t)/c.d),k=1-Math.pow(1-u,2.2); S.visto=c.a+(c.b-c.a)*k; marca(S.visto); if(u>=1) S.cuenta=null; }
function vista(v){ root.dataset.v=v; }
function gradas(){ $('.nv-gr').innerHTML=GR.map((g,i)=>'<li class="'+(S&&S.r[i]?(S.r[i].v?'ok':'ko'):S&&i===S.n?'ya':'')+'"><i style="transform:scaleX('+(S&&S.r[i]?S.r[i].v/8777:0)+')"></i></li>').join(''); }
function pregunta(){
 const q=S.q[S.n]; vista('juega'); S.fase='juega'; S.fin=performance.now()+(S.quedan||SEG*1000); S.quedan=0; S.seg=99; E.foco=S.n;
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
 S.mal.push([S.n,txt.slice(0,40)]); son('no'); const f=$('.nv-f'); f.classList.remove('tiembla'); void f.offsetWidth; f.classList.add('tiembla');
 dice(j.k==='otro'?'<b>'+esc(D.G[j.i][0])+'</b> no me cuadra aquí. Prueba con otro.':j.k==='antes'?'<b>'+esc(txt)+'</b> es de antes. Busca más acá.':'No me consta <b>'+esc(txt)+'</b>. Prueba con otro.','mal'); i.select();
}
function cierra(j){
 S.fase='hecho'; E.foco=-1; const i=$('.nv-in'),g=GR[S.n]; root.classList.add('hecho'); $('.nv-t').classList.remove('prisa');
 const a=total(); S.r[S.n]=j?{i:j.i,v:j.v}:{i:-1,v:0};
 if(j){ const k=j.v/8777,d=entra(S.n,j.v); i.value=D.G[j.i][0]; S.cuenta={a:S.visto,b:total(),t:performance.now(),d}; son('gol',k); if(S.n===4) fiesta=performance.now()+d+2600;
  dice('<strong>+'+mil(total()-a)+'</strong><span>'+(k>=.93?'¡'+esc(g)+', hasta la bandera!':k>=.6?'Muy buena. Esa no la dice cualquiera.':k>=.3?'Buena entrada en '+esc(g)+'.':'Vale, pero esa era fácil: entran pocos.')+'</span>','bien'); }
 else{ son('vacia'); pinta(performance.now()); const q=S.q[S.n][2]; dice('<strong>'+esc(g)+', sin un alma</strong><span>Valía, por ejemplo, '+esc(D.G[q[0]][0])+'.</span>','mal'); }
 try{ if(navigator.vibrate&&!A.mute) navigator.vibrate(j?[20,40,60]:90); }catch(e){}
 gradas(); ambiente(); apunta(); S.listo=performance.now()+(j?550:300);
}
function sigue(){ if(!S||S.fase!=='hecho'||performance.now()<S.listo) return; if(E.vivos.length){ E.vivos=[]; monta(E.bx); } if(S.cuenta){ S.cuenta=null; S.visto=total(); } if(S.n<4){ S.n++; pregunta(); } else final(); }

/* ---------- resultado ---------- */
const frase=t=>t>=AFORO?'Cartel de no hay billetes':t>=.8*AFORO?'Noche grande en Nervión':t>=.6*AFORO?'Casi lleno, esto suena':t>=.4*AFORO?'Media entrada larga':t>=.2*AFORO?'Un miércoles de invierno':'Se oye hasta al utillero';
function falta(){ const p=new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date()).split(':'),m=1440-(+p[0]*60+ +p[1]); return (m/60|0)+' h '+(m%60)+' min'; }
function raras(q,y){ const o=[]; for(let i=0;i<q[2].length;i+=2) if(q[2][i]!==y) o.push(q[2][i]); return o.slice(-3).reverse().map(i=>D.G[i][0]); }
function final(){
 S.fase='fin'; const t=total(); $('.nv-in').blur(); vista('fin'); E.foco=-1; marca(t); fiesta=performance.now()+3000; son('fin');
 $('.nv-fin').innerHTML='<p class="nv-k">'+(S.ensayo?'Ensayo · ':'')+'Día '+(S.dia+1)+'</p><h2>'+frase(t)+'</h2><p class="nv-n"><b>'+mil(t)+'</b> de '+mil(AFORO)+' sevillistas'+(!S.ensayo&&racha()>1?' · '+racha()+' días seguidos':'')+'</p>'+
  '<div class="nv-ac"><button type="button" class="nv-b" data-a="comparte">Compartir</button><button type="button" class="nv-b seg" data-a="inicio">Volver</button></div>'+
  '<ol class="nv-res">'+S.q.map((q,i)=>{ const r=S.r[i]; return '<li><p><span>'+GR[i]+'</span><b>'+mil(r.v)+'</b></p><div class="nv-bar"><i style="transform:scaleX('+r.v/8777+')"></i></div><p class="nv-rq">'+esc(q[0])+'</p><p class="nv-ry">'+(r.i>=0?esc(D.G[r.i][0]):'Sin respuesta')+'</p><p class="nv-rr">Otras de las raras: '+raras(q,r.i).map(esc).join(', ')+'</p></li>'; }).join('')+'</ol>'+
  (S.mal.length?'<div class="nv-mal"><p>No te he dado por buenas: '+S.mal.map(m=>esc(m[1])).join(', ')+'.</p><button type="button" class="nv-t2" data-a="copia">¿Alguna valía? Cópialas para revisarlas</button></div>':'')+
  (S.ensayo?'':'<p class="nv-man">Mañana, cinco preguntas nuevas. Faltan '+falta()+'.</p>');
 $('.nv-fin').scrollTop=0; root.scrollTop=0; requestAnimationFrame(mide);
}
function inicio(){
 S=null; const h=hoy(),o=lee(),he=o.r&&o.r[h],me=o.p&&o.p.dia===h&&o.p.r.length; vista('ini'); E.foco=-1; E.vivos=[]; fiesta=0; E.lleno=he?[0,1,2,3,4].map(i=>he.r[i].v):me?[0,1,2,3,4].map(i=>o.p.r[i]?o.p.r[i].v:0):[0,0,0,0,0];
 marca(E.lleno.reduce((a,b)=>Math.min(AFORO,a+b),0)); $('.nv-gr').innerHTML='';
 const c=racha();
 $('.nv-ini').innerHTML='<h1>Llena <span>Nervión</span></h1><p class="nv-lema">Cinco preguntas al día, cinco gradas. Cuanto menos obvia sea tu respuesta, más gente entra.</p>'+
  (he?'<p class="nv-hoy">Hoy metiste a <b>'+mil(he.t)+'</b>. La próxima, en '+falta()+'.</p><button type="button" class="nv-b" data-a="ver">Ver mi resultado</button>':'<button type="button" class="nv-b" data-a="juega">'+(me?'Seguir donde lo dejaste':'Abrir puertas')+'</button>')+
  '<p class="nv-reg">'+SEG+' segundos por pregunta. Si fallas, vuelve a probar. Vale con el apellido.'+(c>0?' Llevas <b>'+c+(c===1?' día':' días seguidos')+'</b>.':'')+'</p>'+
  (window.CYC_JEFE?'<div class="nv-ens"><p>Solo tú ves esto. Prueba cualquier día sin que cuente:</p><div>'+D.dias.map((d,i)=>'<button type="button" data-e="'+i+'" aria-label="Ensayar el día '+(i+1)+'">'+(i+1)+'</button>').join('')+'</div></div>':'');
 requestAnimationFrame(mide);
}

/* ---------- compartir ---------- */
function tarjeta(){
 const W=1080,H=1350,c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d'),t=total(),F="'Barlow Condensed',sans-serif";
 const sv={w:E.w,h:E.h,s:E.s,ox:E.ox,oy:E.oy,dpr:E.dpr}, b=document.createElement('canvas'); b.width=W; b.height=760; talla(W,760,1); { const y=b.getContext('2d'); monta(y); focos(y); } Object.assign(E,sv);
 let g=x.createLinearGradient(0,0,0,H); g.addColorStop(0,'#150a14'); g.addColorStop(.55,'#3d0b18'); g.addColorStop(1,'#16060c'); x.fillStyle=g; x.fillRect(0,0,W,H);
 [[90,200],[990,200]].forEach(p=>{ g=x.createRadialGradient(p[0],p[1],0,p[0],p[1],420); g.addColorStop(0,'rgba(255,244,220,.5)'); g.addColorStop(.12,'rgba(255,230,190,.18)'); g.addColorStop(1,'rgba(255,230,190,0)'); x.fillStyle=g; x.fillRect(0,0,W,H); });
 x.textAlign='center'; x.fillStyle='#fff'; x.font="italic 800 128px "+F; x.fillText('Llena Nervión',W/2,150); x.font='600 42px '+F; x.fillStyle='#ffd9b0'; x.fillText('Día '+(S.dia+1),W/2,212);
 x.drawImage(b,0,215);
 x.fillStyle='#fff'; x.font='italic 800 170px '+F; x.fillText(mil(t),W/2,1100); x.font='600 44px '+F; x.fillStyle='#ffd9b0'; x.fillText('de '+mil(AFORO)+' · '+frase(t),W/2,1158);
 const a=172,h=26,x0=(W-a*5-20*4)/2; for(let i=0;i<5;i++){ const X=x0+i*(a+20); x.fillStyle='rgba(255,255,255,.18)'; x.fillRect(X,1200,a,h); x.fillStyle='#e3122f'; x.fillRect(X,1200,a*Math.min(1,S.r[i].v/8777),h); }
 x.fillStyle='#fff'; x.font='600 38px '+F; x.fillText(WEB.replace('https://','').replace(/\/$/,''),W/2,1302); return c;
}
function texto(){ const f=v=>v<=0?'⬛':v>=8160?'🟥':v>=4300?'🟧':'⬜'; return 'Llena Nervión · Día '+(S.dia+1)+'\n'+S.r.map(r=>f(r.v)).join('')+' '+mil(total())+' de '+mil(AFORO)+'\n¿A cuántos metes tú?\n'+WEB; }
async function comparte(b){
 b.disabled=true; try{ const cv=tarjeta(),bl=await new Promise(ok=>cv.toBlob(ok,'image/png')),f=new File([bl],'llena-nervion.png',{type:'image/png'}),text=texto();
  if(navigator.canShare&&navigator.canShare({files:[f]})) await navigator.share({files:[f],text}).catch(()=>{});
  else{ const u=URL.createObjectURL(bl),l=document.createElement('a'); l.href=u; l.download=f.name; l.click(); setTimeout(()=>URL.revokeObjectURL(u),4e3); try{ await navigator.clipboard.writeText(text); b.textContent='Imagen guardada y texto copiado'; }catch(e){} } }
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
 document.body.appendChild(root); E.cv=$('canvas'); E.x=E.cv.getContext('2d'); E.base=document.createElement('canvas'); E.bx=E.base.getContext('2d');
 $('.nv-f').addEventListener('submit',e=>{ e.preventDefault(); if(S&&S.fase==='hecho') sigue(); else prueba(); });
 $('.nv-in').addEventListener('input',e=>{ if(S&&S.fase==='hecho') e.target.value=S.r[S.n].i>=0?D.G[S.r[S.n].i][0]:e.target.defaultValue; });
 root.addEventListener('pointerdown',e=>{ if(e.target.closest('.nv-ok,.nv-sig')) e.preventDefault(); });   // el teclado del móvil no se cierra entre pregunta y pregunta
 root.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; const a=b.dataset.a;
  if(b.dataset.e){ nueva(+b.dataset.e,true); pregunta(); } else if(a==='juega'){ nueva(hoy()); pregunta(); } else if(a==='sigue') sigue(); else if(a==='comparte') comparte(b); else if(a==='inicio') inicio();
  else if(a==='ver'){ const r=lee().r[hoy()]; nueva(hoy()); S.r=r.r; S.mal=r.mal||[]; S.n=4; final(); }
  else if(a==='copia'){ const t='Llena Nervión, día '+(S.dia+1)+': '+S.mal.map(m=>'«'+m[1]+'» en «'+S.q[m[0]][0]+'»').join('; '); navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>{ b.textContent='Copiado'; },()=>{}); }
  else if(a==='mute'){ b.setAttribute('aria-pressed',String(A.toggle())); if(!A.mute&&S) ambiente(); } else if(a==='x'){ if(S&&S.fase!=='fin'){ apunta(); if(S.fase==='juega'){ $('.nv-in').blur(); } calla(); inicio(); } else close(); } });
 if(window.ResizeObserver) new ResizeObserver(()=>mide()).observe($('.nv-est'));
 const vv=window.visualViewport, aj=()=>{ if(!abierto) return; if(vv){ root.style.height=vv.height+'px'; root.style.transform='translateY('+vv.offsetTop+'px)'; root.classList.toggle('tecl',vv.height<window.innerHeight*.78||vv.height<520); } };
 if(vv){ vv.addEventListener('resize',aj); vv.addEventListener('scroll',aj); } root._aj=aj;
}
function trae(){ if(window.NERVION) return Promise.resolve(); return carga||(carga=new Promise((ok,no)=>{ const s=document.createElement('script'); s.src='juego/nervion/datos.js?'+V; s.onload=ok; s.onerror=()=>{ carga=null; s.remove(); no(); }; document.head.appendChild(s); })); }
function open(){
 if(!window.CYC_JEFE) return; if(A) A.enter(); raiz(); abierto=true; root.hidden=false; document.documentElement.classList.add('par-lock'); $('[data-a=mute]').setAttribute('aria-pressed',String(!!(A&&A.mute))); if(!E.sil.length) butacas(); vista('ini'); root._aj();
 trae().then(()=>{ if(!abierto) return; D=window.NERVION; if(!K) indice(); inicio(); cancelAnimationFrame(raf); raf=requestAnimationFrame(bucle); }).catch(()=>{ if(abierto) $('.nv-ini').innerHTML='<h1>Llena <span>Nervión</span></h1><p class="nv-lema">No he podido traer las preguntas. Revisa la conexión y vuelve a entrar.</p>'; });
}
function close(){ stop(); if(window.CYCJuego&&CYCJuego.showHub) CYCJuego.showHub(); }
function stop(){ if(!abierto) return; if(S&&S.fase&&S.fase!=='fin') apunta(); abierto=false; cancelAnimationFrame(raf); calla(); S=null; $('.nv-in').blur(); root.hidden=true; document.documentElement.classList.remove('par-lock'); if(A) A.leave(); }
window.CYCNervion={open,close,stop,_t:{juzga:(t,d,p)=>juzga(t,D.dias[d][p]),get D(){return D;},get S(){return S;},E,tarjeta,texto,talla,monta}};
})();
