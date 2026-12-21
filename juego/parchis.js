/* Parchís · La guerra del sur. Sevilla, Betis, Cádiz y Málaga. De 2 a 4 jugadores en el mismo móvil o contra la máquina. */
(function(){
'use strict';

/* =====================================================================
   REGLAS (sin pantalla). pos: -1 casa · 0..63 recorrido · 64..70 pasillo · 71 meta
   ===================================================================== */
const META=71, FIN=63;
const sq=(k,p)=>(k*17+4+p)%68;                       // casilla 0..67 (la 0 es la número 1)
const isSafe=id=>{ const n=(id+1)%17; return n===5||n===12||n===0; };
function at(G,id){
 const r=[];
 G.t.forEach((t,k)=>{ if(t.mode!=='off') t.pos.forEach((p,i)=>{ if(p>=0&&p<=FIN&&sq(k,p)===id) r.push({k,i}); }); });
 return r;
}
const isWall=o=>o.length===2&&o[0].k===o[1].k;
function move(G,k,i,n){
 const p=G.t[k].pos[i], d=p+n;
 if(p<0||p===META||d>META) return null;
 for(let s=p+1;s<=Math.min(d,FIN);s++) if(isWall(at(G,sq(k,s)))) return null;
 let eat=null;
 if(d<=FIN){
  const id=sq(k,d), o=at(G,id);
  if(o.length>=2) return null;
  if(o.length===1&&o[0].k!==k&&!isSafe(id)) eat=o[0];
 }else if(d<META&&G.t[k].pos.filter(q=>q===d).length>=2) return null;
 return {k,i,from:p,to:d,eat};
}
function exit(G,k){
 const i=G.t[k].pos.indexOf(-1); if(i<0) return null;
 const o=at(G,sq(k,0));
 if(o.length>=2){
  if(o.every(x=>x.k===k)) return null;
  return {k,i,from:-1,to:0,eat:o.find(x=>x.k!==k)};
 }
 return {k,i,from:-1,to:0,eat:null};
}
/* Jugadas posibles. die=0 cuando es un premio (20 o 10). */
function options(G,k,n,die){
 if(die===5){ const e=exit(G,k); if(e) return [e]; }
 let L=G.t[k].pos.map((_,i)=>move(G,k,i,n)).filter(Boolean);
 if(die===6){                                          // con un 6 hay que abrir la barrera propia
  const w=L.filter(m=>m.from<=FIN&&isWall(at(G,sq(k,m.from))));
  if(w.length) L=w;
 }
 return L;
}
function apply(G,m){
 if(m.eat) G.t[m.eat.k].pos[m.eat.i]=-1;
 G.t[m.k].pos[m.i]=m.to;
 const wall=m.to<=FIN&&isWall(at(G,sq(m.k,m.to)));
 return {ate:m.eat,goal:m.to===META,wall,lane:m.from<=FIN&&m.to>FIN&&m.to<META,bonus:m.eat?20:(m.to===META?10:0),
         win:G.t[m.k].pos.every(p=>p===META)};
}
function danger(G,k,p){
 if(p<0||p>FIN||isSafe(sq(k,p))) return 0;
 const id=sq(k,p); let d=0;
 G.t.forEach((t,j)=>{ if(j===k||t.mode==='off') return;
  t.pos.forEach(q=>{ if(q>=0&&q<=FIN){ const gap=(id-sq(j,q)+68)%68; if(gap>0&&gap<=7&&q+gap<=FIN) d++; } }); });
 return d;
}
function think(G,L){
 let best=null,bs=-1e9;
 L.forEach(m=>{
  const t=G.t[m.k]; let s=m.to*.25+Math.random()*3;
  if(m.eat) s+=70+G.t[m.eat.k].pos[m.eat.i]*.6;
  if(m.to===META) s+=60; else if(m.to>FIN) s+=m.from<=FIN?32:-8;
  if(m.from>=0){ s+=danger(G,m.k,m.from)*(8+m.from*.35); if(m.from<=FIN&&isSafe(sq(m.k,m.from))) s-=7; }
  if(m.to<=FIN){
   s-=danger(G,m.k,m.to)*(8+m.to*.35);
   if(isSafe(sq(m.k,m.to))) s+=14;
   if(t.pos.some((p,i)=>i!==m.i&&p===m.to)) s+=16;
  }
  if(s>bs){ bs=s; best=m; }
 });
 return best;
}
const ENGINE={META,FIN,sq,isSafe,at,isWall,move,exit,options,apply,think};
if(typeof module!=='undefined'&&module.exports){ module.exports=ENGINE; return; }

/* =====================================================================
   EQUIPOS Y PANTALLA
   ===================================================================== */
const T=[
 {id:'sev',n:'Sevilla',a:'#e01b2f',b:'#fff6ec',d:'#8d0a1c',ink:'#fff',pat:'l'},
 {id:'bet',n:'Betis',  a:'#12a350',b:'#f4fff2',d:'#07602e',ink:'#fff',pat:'v'},
 {id:'cad',n:'Cádiz',  a:'#ffd220',b:'#1d50c8',d:'#c98a00',ink:'#160b12',pat:'s'},
 {id:'mal',n:'Málaga', a:'#2ba6ee',b:'#f2fbff',d:'#0f629c',ink:'#fff',pat:'v'}
];
const K='#160b12', SAVE='parchisPartida', CONF='parchisConf';
const REDUCE=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=id=>document.getElementById(id);
const rnd=(a,b)=>a+Math.random()*(b-a);
const store={get(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(_){ return null; } },
             set(k,v){ try{ v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v)); }catch(_){} }};

let root=null,cv=null,cx=null,G=null,V=null,U=0,DPR=1,raf=0,last=0;
let tw=[],parts=[],stars=[],cheer=[0,0,0,0],shakeT=0,choose=null,rollWait=null,fast=false,game=0;
let conf=store.get(CONF)||{modes:['human','cpu','cpu','cpu'],n:4};

/* ---------- reloj: todo pasa por el bucle, así al salir se corta sin restos ---------- */
function tween(ms,fn,raw){ return new Promise(res=>{ tw.push({t:0,ms:Math.max(1,raw||!fast?ms:ms*.45),fn,res}); }); }
const wait=ms=>tween(ms);
const ease=t=>1-Math.pow(1-t,3);

/* ---------- sonido ---------- */
const A=window.CYCAudio, tone=A.tone, noise=A.noise;
const SFX={
 tap(){ tone(520,.05,'square',0,.05); },
 roll(){ for(let i=0;i<7;i++) noise(.05,1800+Math.random()*1500,i*.085,.32,2); noise(.12,500,.66,.5,1); },
 hop(n){ tone(330+n*22,.07,'triangle',0,.16); },
 exit(){ [0,.13].forEach(w=>{ tone(2300,.1,'square',w,.05); tone(2380,.1,'square',w,.04); }); noise(1,900,.1,.16,.6,true); },
 wall(){ noise(.22,240,0,.8,.8); tone(150,.28,'sawtooth',0,.2,60); tone(620,.35,'square',.05,.05,580); },
 eat(){ noise(.16,1100,0,.8,.7); tone(420,.34,'sawtooth',.02,.2,55); [523,784,1046].forEach((f,i)=>tone(f,.12,'square',.32+i*.08,.08)); },
 lane(){ [523,659,784,1046].forEach((f,i)=>tone(f,.13,'square',i*.08,.08)); },
 goal(){ noise(2,850,0,.4,.5,true); [523,523,523,698,880].forEach((f,i)=>tone(f,i>2?.34:.1,'square',[0,.12,.24,.36,.58][i],.09)); },
 card(){ tone(2300,.5,'square',0,.06); tone(300,.5,'sawtooth',.35,.14,90); },
 none(){ tone(200,.12,'triangle',0,.16); tone(150,.18,'triangle',.12,.16); },
 win(){ noise(3.4,850,0,.45,.5,true); [523,659,784,1046,784,1046,1318].forEach((f,i)=>tone(f,.2,'square',i*.14,.1)); }
};
function sfx(k,a){ A.play(()=>SFX[k](a||0)); }
const buzz=p=>{ try{ if(!A.mute&&navigator.vibrate) navigator.vibrate(p); }catch(_){} };

/* ---------- escudos: los sirve la misma fuente que Jornada y Clasificación (ESPN). Si no llegan, se juega sin ellos ---------- */
const CREST=[null,null,null,null],CKEY='parchisEscudos2';
const WHO=[/^sevilla( fc)?$/,/^(real )?betis$/,/^cadiz( cf)?$/,/^malaga( cf)?$/];
const API='https://site.api.espn.com/apis/',LIGAS=['esp.1','esp.2','esp.copa_del_rey'];
const plain=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
/* Direcciones comprobadas en ESPN (Sevilla 243, Betis 244, Cádiz 3842, Málaga 99). Si una fallara, se busca por nombre. */
let crestUrl=store.get(CKEY)||[243,244,3842,99].map(n=>'https://a.espncdn.com/i/teamlogos/soccer/500/'+n+'.png'),crestP=null;
function findCrests(o){                                 // recorre la respuesta y apunta los equipos que buscamos
 if(!o||typeof o!=='object') return;
 const u=o.logo||(o.logos&&o.logos[0]&&o.logos[0].href);
 if(typeof u==='string'&&/^https:/.test(u)) WHO.forEach((r,k)=>{ if(!crestUrl[k]&&[o.displayName,o.shortDisplayName,o.name].some(n=>r.test(plain(n)))) crestUrl[k]=u; });
 Object.values(o).forEach(findCrests);
}
let retried=false;
function loadImg(k){
 if(CREST[k]||!crestUrl[k]) return;
 const im=new Image(); im.referrerPolicy='no-referrer';
 im.onload=()=>{ CREST[k]=im; root.dataset.crests='1'; if(G&&board){ buildBoard(); paintTeams(); } root.querySelectorAll('[data-crest="'+k+'"]').forEach(e=>{ e.innerHTML=crestTag(k); }); };
 im.onerror=()=>{ crestUrl[k]=null; if(!retried){ retried=true; loadCrests(); } };
 im.src=crestUrl[k];
}
function loadCrests(){
 [0,1,2,3].forEach(loadImg);
 if(crestP||[0,1,2,3].every(k=>crestUrl[k])) return;
 crestP=(async()=>{
  for(const l of LIGAS){
   if([0,1,2,3].every(k=>crestUrl[k])) break;
   try{ const r=await fetch(API+'site/v2/sports/soccer/'+l+'/teams'); if(r.ok){ findCrests(await r.json()); [0,1,2,3].forEach(loadImg); } }catch(_){}
  }
  if([0,1,2,3].every(k=>crestUrl[k])) store.set(CKEY,crestUrl); crestP=null;
 })();
}
const crestTag=k=>CREST[k]?'<img src="'+CREST[k].src.replace(/"/g,'&quot;')+'" alt="" referrerpolicy="no-referrer">':'';
function drawCrest(c,k,x,y,z){                          // encaja el escudo en un cuadro de lado z sin deformarlo
 const im=CREST[k]; if(!im) return; const q=z/Math.max(im.naturalWidth,im.naturalHeight),w=im.naturalWidth*q,h=im.naturalHeight*q;
 c.imageSmoothingQuality='high'; c.drawImage(im,x-w/2,y-h/2,w,h);
}

/* Contorno interior: resta el escudo consigo mismo desplazado y deja solo los cambios de color. Todo con mezclas del
   lienzo, sin leer píxeles, porque la imagen viene de otro dominio. Devuelve líneas claras sobre negro. */
function innerLines(k,n){
 const mk=()=>{ const m=document.createElement('canvas'); m.width=m.height=n; return m; },d=Math.max(1,n*.0085);
 const base=mk(),b=base.getContext('2d'); b.fillStyle='#777'; b.fillRect(0,0,n,n); drawCrest(b,k,n/2,n/2,n*.92);
 const out=mk(),o=out.getContext('2d'); o.fillStyle='#000'; o.fillRect(0,0,n,n);
 for(const [dx,dy] of [[d,0],[0,d],[d*.7,d*.7],[d*.7,-d*.7]]){
  const m=mk(),g=m.getContext('2d'); g.drawImage(base,-dx/2,-dy/2); g.globalCompositeOperation='difference'; g.drawImage(base,dx/2,dy/2);
  o.globalCompositeOperation='lighten'; o.drawImage(m,0,0);
 }
 const self=(op,t)=>{ for(let i=0;i<t;i++){ const m=mk(); m.getContext('2d').drawImage(out,0,0); o.globalCompositeOperation=op; o.drawImage(m,0,0); } };
 self('lighter',1); o.globalCompositeOperation='saturation'; o.fillStyle='#808080'; o.fillRect(0,0,n,n); self('multiply',1); self('lighter',3);
 return out;
}
function silhouette(c,k,x,y,z,col,edge,line){           // silueta del escudo en un solo color, con reborde y líneas interiores opcionales
 const im=CREST[k],n=Math.max(8,Math.round(z*U*DPR*1.5)),m=document.createElement('canvas'); m.width=m.height=n; const g=m.getContext('2d');
 if(im) drawCrest(g,k,n/2,n/2,n*.92);
 else{ g.translate(n/2,n*.48); g.scale(n/390,n/390); g.fill(SHIELD); g.setTransform(1,0,0,1,0,0); }  // mientras no llega, un escudo genérico
 g.globalCompositeOperation='source-in';
 const put=(f,o)=>{ g.fillStyle=f; g.fillRect(0,0,n,n); const w=z/.92; if(o) for(let i=0;i<16;i++) c.drawImage(m,x-w/2+Math.cos(i*.3927)*o,y-w/2+Math.sin(i*.3927)*o,w,w); else c.drawImage(m,x-w/2,y-w/2,w,w); };
 if(edge) put(edge,z*.032); put(col,0);
 if(line&&im){
  const L=innerLines(k,n),tint=(base,neg)=>{ const q=document.createElement('canvas'); q.width=q.height=n; const h=q.getContext('2d'); h.drawImage(L,0,0); if(neg){ h.globalCompositeOperation='difference'; h.fillStyle='#fff'; h.fillRect(0,0,n,n); } h.globalCompositeOperation='multiply'; h.fillStyle=base; h.fillRect(0,0,n,n); return q; };
  const f=tint(col,true),h=f.getContext('2d'); h.globalCompositeOperation='lighter'; h.drawImage(tint(line,false),0,0); h.globalCompositeOperation='destination-in'; h.drawImage(m,0,0);
  const w=z/.92; c.drawImage(f,x-w/2,y-w/2,w,w);
 }
}

/* ---------- geometría: tablero de 22 × 22, casillas de 2 × 1 como en el parchís clásico ---------- */
const S=22, MG=.62;                                   // MG: margen para que no se corten las fichas del borde
function turn90(k,x,y){ let dx=x-11,dy=y-11; for(let i=0;i<k;i++){ const a=dx; dx=dy; dy=-a; } return {x:11+dx,y:11+dy}; }
function cellXY(id){                                   // centro de la casilla y brazo al que pertenece
 const n=id+1; let k,x,y;
 const k0=Math.floor(n/17), m=n%17;
 if(m===0){ k=k0%4; x=11; y=21.5; }
 else if(m<=8){ k=k0%4; x=13; y=22.5-m; }
 else{ k=(k0+1)%4; x=9; y=14.5+(m-9); }
 const p=turn90(k,x,y); p.v=k%2===1; return p;
}
const laneXY=(k,c)=>{ const p=turn90(k,11,20.5-c); p.v=k%2===1; return p; };
const HOME=[[18,18],[18,4],[4,4],[4,18]];
function restOf(k,i){
 const p=G.t[k].pos[i];
 if(p<0) return {x:HOME[k][0]+(i%2?1.72:-1.72),y:HOME[k][1]+(i>1?1.92:-1.62),s:1};
 if(p===META){ const j=G.t[k].pos.slice(0,i).filter(q=>q===META).length; const q=turn90(k,11+[-.95,.95,-.0,0][j],[13.15,13.15,12.45,13.55][j]); return {x:q.x,y:q.y,s:.72}; }
 const c=p<=FIN?cellXY(sq(k,p)):laneXY(k,p-FIN-1);
 let g; if(p<=FIN) g=at(G,sq(k,p)); else g=G.t[k].pos.map((q,j)=>({k,i:j,q})).filter(o=>o.q===p);
 if(g.length<2) return {x:c.x,y:c.y,s:1};
 const o=(g.findIndex(z=>z.k===k&&z.i===i)?.52:-.52);
 return {x:c.x+(c.v?0:o),y:c.y+(c.v?o:0),s:.94};
}

/* ---------- dibujo ---------- */
const SHIELD=new Path2D('M-128,-150 Q0,-172 128,-150 Q142,-146 142,-130 L140,10 C136,96 70,146 0,184 C-70,146 -136,96 -140,10 L-142,-130 Q-142,-146 -128,-150Z');
let sprites=[],board=null,crowd=[];
function kit(c,t,w){                                    // la camiseta de cada equipo
 c.fillStyle=t.pat==='s'?t.a:t.b; c.fillRect(-w,-w,w*2,w*2);
 c.fillStyle=t.pat==='s'?t.b:t.a;
 if(t.pat==='l'){ c.fillRect(-w*.73,-w,w*.27,w*2); c.fillRect(w*.46,-w,w*.27,w*2); return; }   // blanca con una franja roja a cada lado
 if(t.pat==='s'){ c.save(); c.rotate(-.32); c.fillRect(-w*2,-w*.1,w*4,w*.36); c.restore(); }
 else{ const s=w*.36; for(let i=-3;i<=3;i++) c.fillRect(i*s-s*.27,-w,s*.54,w*2); }
}
function face(c,mood){
 c.lineCap='round'; c.strokeStyle=K; c.lineWidth=13;
 for(const s of [-1,1]){
  if(mood==='ko'){ c.lineWidth=16; c.beginPath(); c.moveTo(s*50-20,-60); c.lineTo(s*50+20,-20); c.moveTo(s*50+20,-60); c.lineTo(s*50-20,-20); c.stroke(); continue; }
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(s*50,-38,40,44,0,0,7); c.fill(); c.stroke();
  c.fillStyle=K; c.beginPath(); c.arc(s*50-s*7,-32,18,0,7); c.fill();
 }
 if(mood!=='ko'){ c.lineWidth=24; c.beginPath(); c.moveTo(-98,-104); c.lineTo(-18,-78); c.moveTo(98,-104); c.lineTo(18,-78); c.stroke(); }
 c.lineWidth=11; c.fillStyle=mood==='ko'?'#fff':'#6b0a1c'; c.beginPath(); c.ellipse(0,56,46,mood==='ko'?14:27,0,0,7); c.fill(); c.stroke();
}
function makeSprite(t,mood,px){
 const c=document.createElement('canvas'); c.width=px; c.height=Math.round(px*1.2);
 const g=c.getContext('2d'); g.translate(px/2,px*.565); g.scale(px/344,px/344);
 g.lineJoin='round'; g.strokeStyle=K; g.lineWidth=44; g.stroke(SHIELD);
 g.save(); g.clip(SHIELD); kit(g,t,176); g.fillStyle='rgba(20,5,20,.2)'; g.beginPath(); g.moveTo(80,-190); g.lineTo(180,-190); g.lineTo(180,200); g.lineTo(-30,200); g.quadraticCurveTo(110,70,80,-190); g.fill(); g.restore();
 g.strokeStyle='#ffcf3a'; g.lineWidth=16; g.stroke(SHIELD);
 face(g,mood); return c;
}
function rr(c,x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
function drawCell(c,p,fill,safe,star,num){
 const w=p.v?1:2,h=p.v?2:1;
 c.fillStyle=fill; rr(c,p.x-w/2+.04,p.y-h/2+.04,w-.08,h-.08,.16); c.fill();
 if(safe){ c.strokeStyle=star||'rgba(22,11,18,.55)'; c.lineWidth=.1; c.beginPath(); c.arc(p.x,p.y,.33,0,7); c.stroke(); }
 if(num&&!safe){ c.fillStyle='rgba(22,11,18,.4)'; c.font='700 .52px "Barlow Condensed",sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(num,p.x,p.y+.03); }
}
function buildBoard(){
 board=document.createElement('canvas'); board.width=board.height=cv.width;
 const c=board.getContext('2d'); c.scale(U*DPR,U*DPR); c.translate(MG,MG);
 c.fillStyle=K; rr(c,-.3,-.3,S+.6,S+.6,1); c.fill();
 // gradas
 crowd=[[],[],[],[]];
 HOME.forEach(([x,y],k)=>{
  const t=T[k],on=G.t[k].mode!=='off';
  c.save(); c.globalAlpha=on?1:.35; c.fillStyle=t.d; rr(c,x-3.86,y-3.86,7.72,7.72,.75); c.fill();
  c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=.09;
  for(let r=0;r<3;r++){ rr(c,x-3.5+r*.52,y-3.5+r*.52,7-r*1.04,7-r*1.04,.5); c.stroke(); }
  for(let r=0;r<2;r++){ const e=3.52-r*.56,n=12-r*2; for(let j=0;j<n;j++){ const u=-e+2*e*j/n;
   [[u,-e],[e,u],[-u,e],[-e,-u]].forEach(q=>crowd[k].push({x:x+q[0],y:y+q[1],f:Math.random()*6.28,c:[t.a,t.b,t.b,'#ffd9b0'][Math.floor(Math.random()*4)]})); } }
  c.fillStyle='#f6ecd8'; rr(c,x-2.55,y-2.75,5.1,5.5,.6); c.fill();
  c.save(); rr(c,x-2.55,y-2.75,5.1,5.5,.6); c.clip(); c.globalAlpha=.16; c.translate(x,y); kit(c,t,3.2); c.restore();
  c.strokeStyle=t.a; c.lineWidth=.2; rr(c,x-2.55,y-2.75,5.1,5.5,.6); c.stroke();
  for(let i=0;i<4;i++){ c.fillStyle='rgba(22,11,18,.13)'; c.beginPath(); c.ellipse(x+(i%2?1.72:-1.72),y+(i>1?2.32:-1.22),.6,.2,0,0,7); c.fill(); }
  silhouette(c,k,x,y,4.7,t.a,'#fff',k===2?t.b:'#fff');
  c.restore();
 });
 // recorrido
 for(let id=0;id<68;id++){
  const p=cellXY(id),m=(id+1)%17,own=Math.floor(id/17);
  const st=m===5;
  drawCell(c,p,st?T[own].a:(isSafe(id)?'#d9c7a6':'#fbf3e2'),isSafe(id)&&!st,null,st?'':String(id+1));
  if(st) silhouette(c,own,p.x,p.y,.88,'#fff');
 }
 for(let k=0;k<4;k++) for(let j=0;j<7;j++) drawCell(c,laneXY(k,j),T[k].a);
 // césped y porterías
 c.save(); rr(c,8,8,6,6,.2); c.clip();
 for(let i=0;i<6;i++){ c.fillStyle=i%2?'#2f9b46':'#36ab4f'; c.fillRect(8+i,8,1,6); }
 for(let k=0;k<4;k++){ const a=turn90(k,8,14),b=turn90(k,14,14); c.fillStyle=T[k].a; c.globalAlpha=.8; c.beginPath(); c.moveTo(a.x,a.y); c.lineTo(b.x,b.y); c.lineTo(11,11); c.fill(); }
 c.globalAlpha=1; for(let k=0;k<4;k++){ const p=turn90(k,11,12.98); drawCrest(c,k,p.x,p.y,1.5); }
 c.strokeStyle='#fff'; c.lineWidth=.12;
 c.beginPath(); c.moveTo(8,8); c.lineTo(14,14); c.moveTo(14,8); c.lineTo(8,14); c.stroke();
 c.fillStyle='#36ab4f'; c.beginPath(); c.arc(11,11,.85,0,7); c.fill(); c.stroke();
 c.fillStyle='#fff'; c.beginPath(); c.arc(11,11,.16,0,7); c.fill(); c.strokeRect(8.06,8.06,5.88,5.88); c.restore();
}
function size(){
 if(!root||!cv||!G) return;
 const box=$('parBoard'); const w=Math.floor(Math.min(box.clientWidth,box.clientHeight)); if(w<60) return;
 DPR=Math.min(3,window.devicePixelRatio||1); U=w/(S+MG*2);
 cv.style.width=cv.style.height=w+'px'; cv.width=cv.height=Math.round(w*DPR);
 const px=Math.ceil(U*DPR*2.1); sprites=T.map(t=>({ok:makeSprite(t,'ok',px),ko:makeSprite(t,'ko',px)}));
 buildBoard();
}
function drawTok(v,k,o){
 const w=1.5*v.s,h=w*1.2,z=v.z||0;
 cx.fillStyle='rgba(10,2,12,.38)'; cx.beginPath(); cx.ellipse(v.x,v.y+.42*v.s,w*.4*(1-Math.min(.5,z*.1)),.2*v.s,0,0,7); cx.fill();
 cx.save(); cx.translate(v.x,v.y-.22-z); if(v.r) cx.rotate(v.r); const q=v.q||0; cx.scale(1+q,1-q);
 if(o){ cx.shadowColor='#fff'; cx.shadowBlur=14*DPR; }
 cx.drawImage(sprites[k][v.ko?'ko':'ok'],-w/2,-h/2,w,h); cx.restore();
}
function frame(now){
 raf=requestAnimationFrame(frame);
 const dt=Math.min(50,now-last||16); last=now;
 for(const a of tw.slice()){ a.t+=dt; const p=Math.min(1,a.t/a.ms); if(a.fn) a.fn(p); if(p>=1){ tw.splice(tw.indexOf(a),1); a.res(); } }
 if(!G||!board||!V) return;
 cx.setTransform(1,0,0,1,0,0); cx.clearRect(0,0,cv.width,cv.height);
 shakeT=Math.max(0,shakeT-dt);
 const sh=REDUCE?0:shakeT/400*.34;
 cx.setTransform(DPR*U,0,0,DPR*U,(MG+rnd(-sh,sh))*U*DPR,(MG+rnd(-sh,sh))*U*DPR);
 cx.drawImage(board,-MG,-MG,S+MG*2,S+MG*2);
 // afición: bota la del turno y, más fuerte, la que celebra
 for(let k=0;k<4;k++){
  if(G.t[k].mode==='off') continue;
  cheer[k]=Math.max(0,cheer[k]-dt);
  const amp=cheer[k]>0?.42:(G.turn===k?.13:.0),sp=cheer[k]>0?.017:.007;
  for(const f of crowd[k]){ cx.fillStyle=f.c; const y=f.y-Math.abs(Math.sin(now*sp+f.f))*amp; cx.fillRect(f.x-.17,y-.19,.34,.38); }
 }
 if(G.turn>=0){ const [x,y]=HOME[G.turn]; cx.strokeStyle='#fff'; cx.lineWidth=.16+.08*Math.sin(now*.006); rr(cx,x-3.9,y-3.9,7.8,7.8,.8); cx.stroke(); }
 // destinos de las jugadas posibles
 if(choose) for(const m of choose.L){ const d=dest(m); const r=.62+.1*Math.sin(now*.008);
  cx.strokeStyle=K; cx.lineWidth=.34; cx.beginPath(); cx.arc(d.x,d.y,r,0,7); cx.stroke();
  cx.strokeStyle=m.eat?'#ff3b1f':'#fff'; cx.lineWidth=.17; cx.beginPath(); cx.arc(d.x,d.y,r,0,7); cx.stroke();
  cx.fillStyle=T[m.k].a; cx.beginPath(); cx.arc(d.x,d.y,.24,0,7); cx.fill(); }
 // fichas, de arriba abajo
 const L=[];
 G.t.forEach((t,k)=>{ if(t.mode!=='off') t.pos.forEach((_,i)=>{ const v=V[k][i];
  if(!v.busy){ const r=restOf(k,i),f=1-Math.pow(.99,dt); v.x+=(r.x-v.x)*f; v.y+=(r.y-v.y)*f; v.s+=(r.s-v.s)*f; }
  L.push({v,k,i}); }); });
 L.sort((a,b)=>(a.v.busy?1:0)-(b.v.busy?1:0)||a.v.y-b.v.y);
 for(const o of L){ const hot=choose&&choose.L.some(m=>m.k===o.k&&m.i===o.i);
  if(hot&&!o.v.busy) o.v.z=Math.abs(Math.sin(now*.0065))*.42; else if(!o.v.busy) o.v.z=0;
  drawTok(o.v,o.k,hot); }
 walls(now);
 for(const s of stars.slice()){ s.t+=dt; const p=s.t/s.ms; if(p>=1){ stars.splice(stars.indexOf(s),1); continue; }
  cx.save(); cx.translate(s.x,s.y); cx.rotate(s.r); const z=s.z*(p<.25?ease(p*4):1)*(p>.7?1-(p-.7)/.3:1); cx.scale(z,z); cx.lineJoin='round';
  for(const [m,c] of [[1,K],[.88,s.c],[.55,'#fff']]){ cx.fillStyle=c; cx.beginPath(); for(let i=0;i<22;i++){ const a=i*Math.PI/11,q=(i&1?.58:1)*m; cx.lineTo(Math.cos(a)*q,Math.sin(a)*q); } cx.fill(); } cx.restore(); }
 for(let i=parts.length-1;i>=0;i--){ const p=parts[i]; p.t+=dt; if(p.t>p.ms){ parts.splice(i,1); continue; }
  const e=dt/1000; p.vy+=p.g*e; p.x+=p.vx*e; p.y+=p.vy*e; p.vx*=p.f; if(p.smoke) p.vy*=p.f; const q=p.t/p.ms;
  cx.globalAlpha=p.smoke?.5*(1-q):Math.min(1,(1-q)*2.5); cx.fillStyle=p.c;
  if(p.smoke){ cx.beginPath(); cx.arc(p.x,p.y,p.w*(1+q*2.4),0,7); cx.fill(); }
  else{ cx.save(); cx.translate(p.x,p.y); cx.rotate(p.t*.01*p.k); cx.fillRect(-p.w/2,-p.w*.3,p.w,p.w*.6); cx.restore(); } }
 cx.globalAlpha=1;
}
function walls(now){                                    // vallas de barrera
 for(let k=0;k<4;k++){ const t=G.t[k]; if(t.mode==='off') continue; const seen={};
  t.pos.forEach((p,i)=>{ if(p<0||p>FIN) return; if(seen[p]===undefined){ seen[p]=i; return; }
   const a=V[k][seen[p]],b=V[k][i]; if(a.busy||b.busy) return;
   const c=cellXY(sq(k,p)),d=a.fence===undefined?0:a.fence;
   cx.save(); cx.translate(c.x,c.y+.52-d*3); if(c.v) cx.scale(.72,1);
   cx.fillStyle=K; rr(cx,-1.2,-.3,2.4,.6,.12); cx.fill();
   cx.save(); rr(cx,-1.1,-.2,2.2,.4,.06); cx.clip(); cx.fillStyle='#fff'; cx.fillRect(-1.2,-.3,2.4,.6);
   cx.fillStyle=k===2?T[2].b:T[k].a; for(let j=-3;j<4;j++){ cx.beginPath(); cx.moveTo(j*.6,.3); cx.lineTo(j*.6+.3,.3); cx.lineTo(j*.6+.6,-.3); cx.lineTo(j*.6+.3,-.3); cx.fill(); }
   cx.restore(); cx.restore(); }); }
}
/* ---------- efectos ---------- */
function burst(x,y,n,cols,v,g){ for(let i=0;i<(REDUCE?n*.3:n);i++){ const a=Math.random()*6.283,s=rnd(.25,1)*v; parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-v*.35,g:g===undefined?14:g,f:.985,w:rnd(.2,.46),c:cols[i%cols.length],t:0,ms:rnd(600,1500),k:rnd(-1,1)}); } }
function smoke(x,y,c,n){ for(let i=0;i<(REDUCE?n*.3:n);i++) parts.push({x:x+rnd(-.6,.6),y:y+rnd(-.3,.3),vx:rnd(-1.6,1.6),vy:rnd(-4,-.8),g:0,f:.975,w:rnd(.4,.9),c,t:-rnd(0,260),ms:rnd(900,1700),smoke:1,k:0}); }
function pow(x,y,z,c){ stars.push({x,y,z,c,r:Math.random(),t:0,ms:620}); }
function shout(big,small,k,cls,y){                      // y = altura de la jugada: el rótulo sale en la otra mitad
 const e=$('parShout'); e.className='par-shout'; void e.offsetWidth;
 e.style.setProperty('--y',y===undefined?'50%':y>10.5?'22%':'78%');
 e.style.setProperty('--c',k<0?'#ffd220':T[k].a); e.style.setProperty('--i',k<0?K:T[k].ink);
 e.innerHTML='<b></b><span></span>'; e.firstChild.textContent=big; e.lastChild.textContent=small||''; e.lastChild.hidden=!small;
 e.className='par-shout go '+(cls||'');
}
const say=t=>{ $('parMsg').textContent=t; };

/* ---------- dado: cubo 3D con caras SVG ---------- */
const PIP={1:[[50,50]],2:[[28,28],[72,72]],3:[[26,26],[50,50],[74,74]],4:[[28,28],[72,28],[28,72],[72,72]],5:[[27,27],[73,27],[50,50],[27,73],[73,73]],6:[[29,24],[71,24],[29,50],[71,50],[29,76],[71,76]]};
const FACE={1:'rotateY(0deg)',6:'rotateY(180deg)',3:'rotateY(90deg)',4:'rotateY(-90deg)',2:'rotateX(90deg)',5:'rotateX(-90deg)'};
const SHOW={1:[0,0],6:[0,180],3:[0,-90],4:[0,90],2:[-90,0],5:[90,0]};
let rx=-24,ry=32;
function dieHTML(){
 return Object.keys(PIP).map(n=>'<svg class="par-face" viewBox="0 0 100 100" style="transform:'+FACE[n]+' translateZ(var(--h))"><rect x="2" y="2" width="96" height="96" rx="17" fill="#fff" stroke="#160b12" stroke-width="5"/><path d="M12 84V26Q12 12 26 12H78" fill="none" stroke="#f0e2cc" stroke-width="5" stroke-linecap="round"/>'+
  PIP[n].map(p=>'<circle class="pip" cx="'+p[0]+'" cy="'+p[1]+'" r="'+(n==='1'?17:10)+'"/>').join('')+'</svg>').join('');
}
function setDie(){ $('parCube').style.transform='rotateX('+rx+'deg) rotateY('+ry+'deg)'; }
async function spin(n){
 const x0=rx,y0=ry,[tx,ty]=SHOW[n],turns=REDUCE?0:2+Math.floor(Math.random()*2);
 const near=(from,to,t)=>to+360*(Math.ceil((from-to)/360)+t);
 const x1=near(x0,tx,turns),y1=near(y0,ty,turns+1),el=$('parDie'),dir=Math.random()<.5?-1:1;
 sfx('roll'); buzz(20);
 await tween(REDUCE?250:(G.t[G.turn].mode==='cpu'?640:900),p=>{
  const e=1-Math.pow(1-p,2.6); rx=x0+(x1-x0)*e; ry=y0+(y1-y0)*e; setDie();
  const b=p<.62?Math.sin(p/.62*Math.PI):p<.86?Math.sin((p-.62)/.24*Math.PI)*.26:Math.sin((p-.86)/.14*Math.PI)*.07;
  const h=REDUCE?0:b*110; el.style.transform='translate('+(dir*Math.sin(p*Math.PI)*26).toFixed(1)+'px,'+(-h).toFixed(1)+'px) scale('+(1+b*.3).toFixed(3)+')';
  $('parShadow').style.transform='scale('+(1-b*.45).toFixed(3)+')'; $('parShadow').style.opacity=1-b*.6;
 });
 rx=tx; ry=ty; setDie(); el.style.transform='';
}

/* ---------- animación de las jugadas ---------- */
function dest(m){
 const c=m.to===META?turn90(m.k,11,13):(m.to<=FIN?cellXY(sq(m.k,m.to)):laneXY(m.k,m.to-FIN-1));
 return c;
}
async function fly(v,to,ms,h,spinN){
 const a={x:v.x,y:v.y,s:v.s};
 await tween(ms,p=>{ v.x=a.x+(to.x-a.x)*p; v.y=a.y+(to.y-a.y)*p; v.s=a.s+(to.s-a.s)*p+(spinN?Math.sin(p*Math.PI)*.7:0); v.z=Math.min(Math.sin(p*Math.PI)*h,Math.max(0,v.y-1.1)); v.r=(spinN||0)*p*6.283; });
 v.z=0; v.r=0;
}
async function sendHome(x){ const v=V[x.k][x.i]; v.busy=true; v.ko=true; await fly(v,restOf(x.k,x.i),820,6,3); v.busy=false; v.ko=false; }
async function play(m){
 const v=V[m.k][m.i],t=T[m.k]; v.busy=true;
 if(m.from<0){
  const c=dest(m); smoke(HOME[m.k][0],HOME[m.k][1],t.a,14); sfx('exit'); buzz([30,40,30]); cheer[m.k]=1500;
  shout('¡AL CAMPO!','Sale con un 5',m.k,'',c.y);
  await fly(v,{x:c.x,y:c.y,s:1},620,4.2,1); smoke(c.x,c.y,t.a,16); burst(c.x,c.y,18,[t.a,t.b,'#fff'],9); shakeT=160;
 }else{
  const long=m.to-m.from>8;
  for(let p=m.from+1;p<=m.to;p++){
   const c=dest({k:m.k,to:p}),a={x:v.x,y:v.y,s:v.s};
   sfx('hop',p-m.from);
   await tween(long?62:125,q=>{ v.x=a.x+(c.x-a.x)*q; v.y=a.y+(c.y-a.y)*q; v.s=a.s+(1-a.s)*q; v.z=Math.sin(q*Math.PI)*.75; v.q=q>.8?(q-.8)*.8:0; });
   v.q=0; v.z=0; if(long) parts.push({x:v.x,y:v.y,vx:0,vy:0,g:0,f:1,w:.32,c:t.a,t:0,ms:420,smoke:1,k:0});
   if(p===FIN+1&&m.to!==META){ sfx('lane'); burst(c.x,c.y,26,[t.a,'#fff','#ffd220'],10); shout('¡RECTA FINAL!','Aquí ya no te comen',m.k,'sm',c.y); cheer[m.k]=1200; }
  }
 }
 const r=apply(G,m);
 if(r.ate){
  const e=r.ate; sfx('eat'); buzz([60,30,120]); shakeT=400; pow(v.x,v.y,3.4,'#ffd220'); burst(v.x,v.y,34,[T[e.k].a,T[e.k].b,'#ffd220'],15);
  shout('¡PA CASA!',T[m.k].n+' se come a '+T[e.k].n+' · +20',m.k,'',v.y); cheer[m.k]=1800;
  sendHome(e); await wait(900);
 }
 v.busy=false; paintTeams();
 if(r.goal){
  sfx('goal'); buzz([40,40,40,40,160]); shakeT=300; cheer[m.k]=2600; const c=turn90(m.k,11,13);
  pow(c.x,c.y,2.8,t.a); burst(c.x,c.y,80,[t.a,t.b,'#ffd220','#fff'],17); shout('¡GOOOL!',r.win?'':'Ficha en la meta · +10',m.k,'',c.y); await wait(1000);
 }else if(r.wall){
  const f=G.t[m.k].pos.indexOf(m.to),w=V[m.k][f],c=cellXY(sq(m.k,m.to));
  await wait(110); w.fence=1; await tween(190,p=>{ w.fence=1-p*p; }); w.fence=0;
  sfx('wall'); buzz(90); shakeT=260; burst(c.x,c.y+.5,20,['#cbb592','#fff',t.a],8); shout('¡BARRERA!','Por aquí no pasa nadie',m.k,'',c.y); cheer[m.k]=1000; await wait(520);
 }else await wait(170);
 return r;
}

/* ---------- turnos ---------- */
function pick(L){
 return new Promise(res=>{ choose={L,res}; });
}
function onTap(e){
 if(!choose) return;
 const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)/U-MG,y=(e.clientY-b.top)/U-MG; let best=null,bd=1.9;
 for(const m of choose.L){ const v=V[m.k][m.i],d=dest(m);
  const q=Math.min(Math.hypot(v.x-x,v.y-.3-y),Math.hypot(d.x-x,d.y-y)); if(q<bd){ bd=q; best=m; } }
 if(best){ const r=choose.res; choose=null; sfx('tap'); r(best); }
}
function uniq(L){ const s={}; return L.filter(m=>s[m.from]?false:(s[m.from]=1)); }
async function decide(k,L){
 L=uniq(L);
 if(G.t[k].mode==='cpu'){ await wait(260); return think(G,L); }
 if(L.length===1){ await wait(160); return L[0]; }
 say('Toca la ficha que quieres mover'); return pick(L);
}
function askRoll(k){
 const d=$('parDie');
 if(G.t[k].mode==='cpu'){ say('Tira la máquina…'); return wait(240); }
 say(G.six?'¡Repites! Toca el dado':'Toca el dado para tirar'); d.classList.add('ready'); d.disabled=false; d.focus({preventScroll:true});
 return new Promise(res=>{ rollWait=()=>{ rollWait=null; d.classList.remove('ready'); d.disabled=true; res(); }; });
}
function save(){ store.set(SAVE,{t:G.t,turn:G.turn,six:G.six,lastI:G.lastI}); }
function setTurn(k){
 G.turn=k; root.dataset.team=T[k].id; root.style.setProperty('--c',T[k].a); root.style.setProperty('--i',T[k].ink);
 $('parWho').textContent=T[k].n; paintTeams();
}
function paintTeams(){
 $('parTeams').innerHTML=T.map((t,k)=>{ const g=G.t[k]; if(g.mode==='off') return '';
  const n=g.pos.filter(p=>p===META).length;
  return '<div class="par-team'+(G.turn===k?' on':'')+'" style="--c:'+t.a+';--i:'+t.ink+'"><em class="par-cr">'+crestTag(k)+'</em><b>'+t.n+'</b><span aria-label="'+n+' de '+g.pos.length+' en la meta">'+g.pos.map((_,i)=>'<i class="'+(i<n?'f':'')+'"></i>').join('')+'</span></div>'; }).join('');
}
async function loop(id){
 for(;;){
  if(id!==game) return;
  const k=G.turn; setTurn(k); save();
  await askRoll(k);
  const n=1+Math.floor(Math.random()*6); say('Rueda el dado…'); await spin(n);
  if(n===6) G.six++;
  if(n===6&&G.six===3){
   const i=G.lastI,p=i<0?-1:G.t[k].pos[i]; sfx('card'); buzz([200]);
   const hit=p>=0&&p<=FIN; shout('¡ROJA!',hit?'Tres seises: a casa la última ficha':'Tres seises: pierdes el turno',k,'roja');
   if(hit){ G.t[k].pos[i]=-1; await wait(500); await sendHome({k,i}); }
   await wait(900); next(); continue;
  }
  let val=n===6&&!G.t[k].pos.includes(-1)?7:n,die=n,r=null,win=false;
  while(val){
   const L=options(G,k,val,die);
   if(!L.length){ if(die){ say('Sale un '+n+': sin movimiento'); if(G.t[k].mode!=='cpu') sfx('none'); } else say('Premio de '+val+': ninguna ficha puede contarlo'); await wait(G.t[k].mode==='cpu'?450:750); break; }
   say(die?(val===7?'Un 6 con todas fuera: cuentas 7':'Sale un '+n):'Premio: cuentas '+val);
   const m=await decide(k,L); if(id!==game) return;
   r=await play(m); if(die||r.ate) G.lastI=m.i; if(r.win){ win=true; break; }
   val=r.bonus; die=0;
  }
  if(win){ await finish(k); return; }
  if(n===6) await wait(150); else next();
 }
}
function next(){ G.six=0; G.lastI=-1; do{ G.turn=(G.turn+1)%4; }while(G.t[G.turn].mode==='off'); }
async function finish(k){
 store.set(SAVE,null); sfx('win'); shout('¡CAMPEÓN!',T[k].n,k,'win'); say('¡Gana '+T[k].n+'!');
 for(let i=0;i<7;i++){ burst(rnd(4,18),rnd(4,16),46,[T[k].a,T[k].b,'#ffd220','#fff'],15); cheer[k]=2500; await tween(330,null,true); }
 const sum=t=>t.pos.reduce((a,p)=>a+p,0);
 const R=G.t.map((t,j)=>({j,t})).filter(o=>o.t.mode!=='off').sort((a,b)=>(b.j===k)-(a.j===k)||sum(b.t)-sum(a.t));
 const e=$('parEnd'); e.hidden=false; e.style.setProperty('--c',T[k].a); e.style.setProperty('--i',T[k].ink);
 e.innerHTML='<div class="par-card"><em class="par-cr">'+crestTag(k)+'</em><p class="par-k">Gana el derbi</p><h3>'+T[k].n+'</h3><ol>'+R.map(o=>'<li style="--c:'+T[o.j].a+';--i:'+T[o.j].ink+'"><b>'+T[o.j].n+'</b><span>'+o.t.pos.filter(p=>p===META).length+' de '+o.t.pos.length+' en meta</span></li>').join('')+'</ol>'+
  '<button type="button" class="cyc-btn" data-p="again">OTRA VEZ</button><button type="button" class="cyc-btn alt" data-p="menu">MENÚ</button></div>';
}

/* ---------- pantallas ---------- */
const MODES=[['human','Jugador'],['cpu','Máquina'],['off','Fuera']];
function menu(){
 halt(); G=null; $('parGame').hidden=true; $('parEnd').hidden=true; const h=$('parMenu'); h.hidden=false;
 root.dataset.team='sev'; const sv=store.get(SAVE);
 h.innerHTML='<img class="par-cover" src="juego/parchis-cover.jpg?v=2" width="1024" height="1024" alt="Parchís, la guerra del sur: cuatro escudos peleándose">'+
  '<div class="par-form"><h2 class="par-h">¿Quién juega?</h2>'+
  T.map((t,k)=>'<div class="par-row" style="--c:'+t.a+';--i:'+t.ink+'"><b><em class="par-cr" data-crest="'+k+'">'+crestTag(k)+'</em>'+t.n+'</b><div class="par-seg" role="group" aria-label="'+t.n+'">'+MODES.map(m=>'<button type="button" data-k="'+k+'" data-m="'+m[0]+'" aria-pressed="'+(conf.modes[k]===m[0])+'">'+m[1]+'</button>').join('')+'</div></div>').join('')+
  '<div class="par-row len"><b>Fichas</b><div class="par-seg" role="group" aria-label="Fichas por equipo">'+[[4,'4 · Clásica'],[2,'2 · Rápida']].map(m=>'<button type="button" data-n="'+m[0]+'" aria-pressed="'+(conf.n===m[0])+'">'+m[1]+'</button>').join('')+'</div></div>'+
  '<p class="par-warn" id="parWarn" role="status"></p>'+
  (sv?'<button type="button" class="cyc-btn" data-p="resume">CONTINUAR ▶︎</button><button type="button" class="cyc-btn alt" data-p="new">PARTIDA NUEVA</button>':'<button type="button" class="cyc-btn" data-p="new">JUGAR ▶︎</button>')+
  '<button type="button" class="cyc-btn alt" data-p="hub">◀︎ TODOS LOS JUEGOS</button>'+
  '<details class="par-rules"><summary>Reglas</summary><ul><li>Con un 5 sales de casa. Es obligatorio si puedes.</li><li>Comer una ficha rival cuenta 20. Meter una en la meta cuenta 10.</li><li>Dos fichas tuyas en la misma casilla hacen barrera: no pasa nadie, ni tú.</li><li>En las casillas con círculo no te pueden comer.</li><li>Con un 6 repites y, si tienes barrera, la abres. Con todas fuera de casa cuenta 7.</li><li>Al tercer 6 seguido, la última ficha movida vuelve a casa.</li><li>A la meta se entra con el número justo.</li></ul></details></div>';
 root.scrollTop=0;
}
function start(sv){
 halt(); G=sv||{t:conf.modes.map(m=>({mode:m,pos:Array(conf.n).fill(-1)})),turn:0,six:0,lastI:-1};
 if(!sv){ const on=G.t.map((t,k)=>k).filter(k=>G.t[k].mode!=='off'); G.turn=on[Math.floor(Math.random()*on.length)]; }
 $('parMenu').hidden=true; $('parEnd').hidden=true; $('parGame').hidden=false; root.scrollTop=0;
 V=G.t.map((t,k)=>t.pos.map((_,i)=>({...restOf(k,i),z:0})));
 size(); setTurn(G.turn); last=performance.now(); raf=requestAnimationFrame(frame);
 if(!sv) shout('¡A JUGAR!','Empieza '+T[G.turn].n,G.turn);
 const id=game; (sv?Promise.resolve():wait(1100)).then(()=>loop(id));
}
function halt(){ game++; if(raf) cancelAnimationFrame(raf); raf=0; tw=[]; parts=[]; stars=[]; choose=null; rollWait=null; shakeT=0; if(root){ const d=$('parDie'); d.classList.remove('ready'); d.disabled=true; d.style.transform=''; $('parShout').className='par-shout'; } }
function valid(s){ return s&&Array.isArray(s.t)&&s.t.length===4&&s.t.every(t=>Array.isArray(t.pos)&&t.pos.every(p=>Number.isInteger(p)&&p>=-1&&p<=META))&&s.t[s.turn]&&s.t[s.turn].mode!=='off'; }
function click(e){
 const b=e.target.closest('button'); if(!b) return;
 if(b.dataset.m){ conf.modes[+b.dataset.k]=b.dataset.m; press(b); }
 else if(b.dataset.n){ conf.n=+b.dataset.n; press(b); }
 else switch(b.dataset.p){
  case 'new': case 'again':
   if(conf.modes.filter(m=>m!=='off').length<2){ $('parWarn').textContent='Hacen falta al menos dos equipos.'; sfx('none'); return; }
   sfx('tap'); store.set(SAVE,null); start(); break;
  case 'resume': { const s=store.get(SAVE); if(valid(s)) start(s); else{ store.set(SAVE,null); menu(); } break; }
  case 'menu': menu(); break;
  case 'hub': close(); break;
  case 'fast': fast=!fast; b.setAttribute('aria-pressed',String(fast)); break;
  case 'mute': b.setAttribute('aria-pressed',String(!A.toggle())); break;
  case 'roll': if(rollWait) rollWait(); break;
 }
}
function press(b){ sfx('tap'); store.set(CONF,conf); $('parWarn').textContent=''; b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); }
function ensure(){
 if(root) return;
 root=document.createElement('div'); root.id='parchis'; root.className='par'; root.hidden=true;
 root.setAttribute('role','dialog'); root.setAttribute('aria-label','Parchís');
 root.innerHTML='<div class="par-kit" aria-hidden="true">'+T.map(t=>'<i class="k-'+t.id+'"></i>').join('')+'</div>'+
  '<div id="parMenu" class="par-menu"></div>'+
  '<div id="parGame" class="par-game" hidden>'+
   '<div class="par-top"><button type="button" class="par-ic" data-p="menu" aria-label="Volver al menú">✕</button><div class="par-turn"><small>Turno de</small><b id="parWho"></b></div>'+
   '<button type="button" class="par-ic" data-p="fast" aria-pressed="false" aria-label="Animaciones rápidas"><svg viewBox="0 0 24 24"><path d="M3 5l8 7-8 7zM12 5l8 7-8 7z"/></svg></button>'+
   '<button type="button" class="par-ic" data-p="mute" aria-pressed="true" aria-label="Sonido"><svg viewBox="0 0 24 24"><path d="M3 9h4l6-5v16l-6-5H3z"/><path class="w" d="M16 8.5q3 3.5 0 7M18.5 6q5 6 0 12" fill="none" stroke-width="2" stroke-linecap="round"/></svg></button></div>'+
   '<div class="par-teams" id="parTeams"></div>'+
   '<div class="par-board" id="parBoard"><canvas id="parCv" aria-label="Tablero de parchís"></canvas><div class="par-shout" id="parShout" aria-live="polite"></div></div>'+
   '<div class="par-tray"><p id="parMsg" class="par-msg" role="status"></p><div class="par-dwrap"><i id="parShadow"></i><button type="button" class="par-die" id="parDie" data-p="roll" aria-label="Tirar el dado" disabled><span class="par-cube" id="parCube">'+dieHTML()+'</span></button></div></div>'+
  '</div><div id="parEnd" class="par-end" hidden></div>';
 document.body.appendChild(root);
 cv=$('parCv'); cx=cv.getContext('2d'); setDie();
 root.addEventListener('click',click); cv.addEventListener('pointerdown',onTap);
 if(window.ResizeObserver) new ResizeObserver(()=>size()).observe($('parBoard')); else window.addEventListener('resize',size);
}
function open(){ A.enter(); ensure(); root.querySelector('[data-p=mute]').setAttribute('aria-pressed',String(!A.mute)); root.hidden=false; document.documentElement.classList.add('par-lock'); loadCrests(); menu(); }
function stop(){ if(!root||root.hidden) return; halt(); G=null; root.hidden=true; document.documentElement.classList.remove('par-lock'); A.leave(); }
function close(){ stop(); if(window.CYCJuego&&CYCJuego.showHub) CYCJuego.showHub(); }

window.CYCParchis={open,close,stop,_e:ENGINE,_s:()=>({G,V,U,choose,rollWait,start,play})};
})();
