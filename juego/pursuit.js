/* SFC Pursuit · trivial rojiblanco. Cada respuesta es un disparo: gol o abucheo. */
(function(){
'use strict';

const CFG={
 apiKey:"AIzaSyDrGjk49cWt4xtf8Pi3md6uXAncuqYWRYs",
 authDomain:"castaycorajesvq-e11b2.firebaseapp.com",
 projectId:"castaycorajesvq-e11b2",
 storageBucket:"castaycorajesvq-e11b2.firebasestorage.app",
 messagingSenderId:"984601775147",
 appId:"1:984601775147:web:e97bc7d221fed6bc6eee6e"
};
const SDK={
 app:'https://cdn.jsdelivr.net/npm/firebase@10.12.2/firebase-app-compat.js',
 auth:'https://cdn.jsdelivr.net/npm/firebase@10.12.2/firebase-auth-compat.js',
 db:'https://cdn.jsdelivr.net/npm/firebase@10.12.2/firebase-firestore-compat.js'
};
const COL={
 rojo:{n:'Historia',c:'#ff2d55'},
 azul:{n:'Jugadores',c:'#3d9bff'},
 verde:{n:'Estadio y ciudad',c:'#3ddc84'},
 amarillo:{n:'Títulos',c:'#ffd400'},
 rosa:{n:'Entrenadores',c:'#ff6ec7'},
 marron:{n:'Afición',c:'#c98a4b'}
};
const ORDER=Object.keys(COL);
const TIME_MS=15000, EVERY=8, MAXL=3, RANK_KEY='jgRankPursuit';
const BANK=(window.PURSUIT_Q||[]).map((r,i)=>({id:i,c:r[0],q:r[1],a:[r[2],r[3],r[4],r[5]]}));

const $=id=>document.getElementById(id);
const esc=t=>String(t).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

let root=null, S=null, timers=[], fxRAF=0, fxCtx=null, parts=[], fbP=null;

function later(fn,ms){ const id=setTimeout(()=>{ timers=timers.filter(t=>t!==id); fn(); },ms); timers.push(id); return id; }
function clearLater(){ timers.forEach(clearTimeout); timers=[]; }
function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }

function fresh(){
 return {hitIdx:-1,upIdx:-1,lives:1,score:0,correct:0,streak:0,best:0,wedges:new Set(),count:{},challenge:null,
         used:new Set(),cur:null,opts:[],vida:false,busy:false,over:false,t0:0,last:null};
}

/* ---------- sonido: golpeo, gol con grada, abucheo con pitos ---------- */
let AC=null, mute=false;
function tone(f,d,type,when,vol,to,dest){
 const t=AC.currentTime+when,o=AC.createOscillator(),g=AC.createGain();
 o.type=type; o.frequency.setValueAtTime(f,t); if(to) o.frequency.exponentialRampToValueAtTime(to,t+d);
 g.gain.setValueAtTime(.0008,t); g.gain.exponentialRampToValueAtTime(vol,t+Math.min(.08,d*.2)); g.gain.exponentialRampToValueAtTime(.0008,t+d);
 o.connect(g); g.connect(dest||AC.destination); o.start(t); o.stop(t+d+.02); return o;
}
function noise(d,f,when,vol,q,swell){
 const t=AC.currentTime+when,n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);
 for(let i=0;i<n;i++) c[i]=Math.random()*2-1;
 const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();
 s.buffer=b; fl.type='bandpass'; fl.frequency.value=f; fl.Q.value=q||.8;
 g.gain.setValueAtTime(swell?.001:vol,t); if(swell) g.gain.exponentialRampToValueAtTime(vol,t+d*.22);
 g.gain.exponentialRampToValueAtTime(.0008,t+d); s.connect(fl); fl.connect(g); g.connect(AC.destination); s.start(t);
}
function voices(n,f0,f1,d,freq,vol,when){                // coro de grada: muchas voces desafinadas por un filtro de vocal
 const fl=AC.createBiquadFilter(),g=AC.createGain(); fl.type='bandpass'; fl.frequency.value=freq; fl.Q.value=1.1; g.gain.value=vol; fl.connect(g); g.connect(AC.destination);
 for(let i=0;i<n;i++){ const k=.86+Math.random()*.28; tone(f0*k,d*(.8+Math.random()*.2),'sawtooth',(when||0)+Math.random()*.12,.16,f1*k,fl); }
}
const SFX={
 tap(){ tone(520,.06,'square',0,.05); },
 spin(){ for(let i=0,t=0;i<11;i++){ tone(900+i*30,.03,'square',t,.03); t+=.032+i*.006; } },
 kick(){ noise(.09,260,0,.9,.8); tone(150,.12,'sine',0,.35,50); },
 goal(l){ noise(1.7+l*.12,900,0,.42,.5,true); voices(9,235,300,1.25,560,.55); [523,659,784,1046,1318].slice(0,3+Math.min(2,l)).forEach((f,i)=>tone(f,.16,'square',.05+i*.09,.06)); },
 boo(){ voices(12,168,112,1.5,330,1.05); noise(1.5,300,0,.4,.6,true); [2700,2950,2520].forEach((f,i)=>{ for(let j=0;j<7;j++) tone(f+(j%2)*170,.055,'sine',.1+i*.27+j*.05,.035); }); },
 post(){ tone(1150,.5,'triangle',0,.3,1090); tone(1730,.35,'sine',0,.14); noise(.05,2000,0,.5,1); },
 ref(){ [0,.2].forEach(w=>{ for(let j=0;j<4;j++) tone(2350+(j%2)*120,.05,'square',w+j*.04,.035); }); },
 wedge(){ [523,659,784,1046,784,1046,1318].forEach((f,i)=>tone(f,.17,'square',i*.1,.07)); },
 life(){ [660,880,1320].forEach((f,i)=>tone(f,.14,'triangle',i*.09,.14)); },
 beat(){ tone(62,.13,'sine',0,.5,45); tone(58,.13,'sine',.17,.4,42); },
 end(){ [0,.32,.64].forEach((w,i)=>{ for(let j=0;j<(i===2?14:4);j++) tone(2350+(j%2)*120,.05,'square',w+j*.04,.035); }); }
};
function sfx(k,a){
 if(mute) return;
 try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==='suspended') AC.resume(); SFX[k](a||0); }catch(e){}
}
const buzz=p=>{ try{ if(!mute&&navigator.vibrate) navigator.vibrate(p); }catch(e){} };
const REDUCE=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const INK='#160b12';

/* ---------- el queso: ruleta de seis porciones con tres bocados cada una ---------- */
const ICON={
 rojo:'<path d="M4 5h6q2 0 2 2v13q0-2-2-2H4zM20 5h-6q-2 0-2 2v13q0-2 2-2h6z"/>',
 azul:'<path d="M8 3l-6 4 2 5 3-1v10h10V11l3 1 2-5-6-4q-4 4-8 0z"/>',
 verde:'<path d="M2 9q10-7 20 0v10h-6v-4q-4-4-8 0v4H2zM7 6V2l4 1.5L7 5"/>',
 amarillo:'<path d="M7 3h10v7q0 5-5 5t-5-5zM7 5H3q0 6 5 6M17 5h4q0 6-5 6M12 15v4M8 21h8"/>',
 rosa:'<path d="M9 9h12v4h-5.5A6 6 0 1 1 9 9zM9 5V2M5 6L3 4M13 6l2-2"/><circle cx="9.5" cy="15" r="1.6"/>',
 marron:'<path d="M3 10v5h4l10 5V5L7 10zM20 9q3 3.500 0 7M8 15l1 6h3l-1-4"/>'
};
const icon=k=>'<svg class="pur-i" viewBox="0 0 24 24" aria-hidden="true">'+ICON[k]+'</svg>';
const SHORT={rojo:'Historia',azul:'Jugadores',verde:'Estadio',amarillo:'Títulos',rosa:'Míster',marron:'Afición'};
const P=(r,a)=>{ const t=a*Math.PI/180; return (100+r*Math.cos(t)).toFixed(2)+' '+(100+r*Math.sin(t)).toFixed(2); };
function sector(r0,r1,a0,a1){
 return r0?'M'+P(r0,a0)+'L'+P(r1,a0)+'A'+r1+' '+r1+' 0 0 1 '+P(r1,a1)+'L'+P(r0,a1)+'A'+r0+' '+r0+' 0 0 0 '+P(r0,a0)+'Z'
          :'M100 100L'+P(r1,a0)+'A'+r1+' '+r1+' 0 0 1 '+P(r1,a1)+'Z';
}
function wheelSVG(){
 let w='';
 ORDER.forEach((k,i)=>{
  const a=-90+60*i,m=a+30,ux=Math.cos(m*Math.PI/180),uy=Math.sin(m*Math.PI/180);
  const hole=(r,d,z)=>{ const p=P(r,m+d).split(' '); return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+z+'"/>'; };
  const ic=P(56,m).split(' ');
  w+='<g class="qw" data-k="'+k+'" style="--c:'+COL[k].c+';--ux:'+(ux*13).toFixed(1)+'px;--uy:'+(uy*13).toFixed(1)+'px">'+
   '<path class="q0" d="'+sector(0,86,a+1.2,a+58.8)+'"/>'+
   '<path class="qb" d="'+sector(15,37,a+5,a+55)+'"/><path class="qb" d="'+sector(41,60,a+3.5,a+56.5)+'"/><path class="qb" d="'+sector(64,82,a+2.8,a+57.2)+'"/>'+
   '<g class="qf"><path d="'+sector(0,86,a+1.2,a+58.8)+'"/><g class="qh">'+hole(74,-20,5.5)+hole(77,15,4)+hole(31,8,4.5)+hole(46,-19,3.5)+'</g></g>'+
   '<g class="qi" transform="translate('+ic[0]+' '+ic[1]+') rotate('+(m+90)+') translate(-12 -12)">'+ICON[k]+'</g></g>';
 });
 return '<svg viewBox="0 0 200 214" class="qs" role="img" aria-label="Queso de seis porciones">'+
  '<ellipse cx="100" cy="196" rx="80" ry="14" fill="#0006"/><circle cx="100" cy="111" r="95" class="q-side"/><circle cx="100" cy="100" r="95" class="q-rim"/>'+
  '<g class="q-rot" id="purRot">'+w+'<circle cx="100" cy="100" r="13" class="q-hub"/><path d="M100 91.500l8 5.800-3 9.400h-10l-3-9.400z" fill="'+INK+'"/></g>'+
  '<path class="q-pin" d="M88 1h24l-12 21z"/></svg>';
}
let rot=0;
function spinTo(k){                                     // la porción de la categoría se para bajo la flecha
 const i=ORDER.indexOf(k), goal=-(30+60*i); let r=goal;
 while(r<=rot+(REDUCE?0:300)) r+=360;
 rot=r; $('purRot').style.transform='rotate('+rot+'deg)';
}
function drawWheel(){
 const w=$('purWheel'); if(!w) return;
 if(!w.dataset.built){ w.innerHTML=wheelSVG(); w.dataset.built='1'; }
 w.querySelectorAll('.qw').forEach(g=>{
  const k=g.dataset.k, won=!!S&&S.wedges.has(k), ch=!!S&&S.challenge===k, n=ch?3:(S&&S.count[k]||0);
  g.classList.toggle('won',won); g.classList.toggle('ch',ch); g.classList.toggle('cur',!!S&&!!S.cur&&S.cur.c===k&&!S.over);
  g.querySelectorAll('.qb').forEach((b,j)=>b.classList.toggle('on',!won&&j<n));
 });
}
/* Etiquetas a los lados: nombre, tres balones de progreso y quesito ganado. */
function drawCats(){
 const w=$('purCats'); if(!w) return;
 if(!w.dataset.built){
  w.innerHTML=ORDER.map(k=>'<div class="pc" data-k="'+k+'" style="--c:'+COL[k].c+'"><span class="pc-n">'+icon(k)+SHORT[k]+'</span><span class="pips"><i></i><i></i><i></i></span></div>').join('');
  w.dataset.built='1';
 }
 w.querySelectorAll('.pc').forEach(el=>{
  const k=el.dataset.k, done=!!S&&S.wedges.has(k), reto=!!S&&S.challenge===k, n=done||reto?3:(S&&S.count[k]||0);
  el.classList.toggle('done',done); el.classList.toggle('ch',reto);
  el.classList.toggle('active',!!S&&!!S.cur&&S.cur.c===k&&!S.over);
  el.setAttribute('aria-label',COL[k].n+': '+(done?'quesito ganado':reto?'quesito en juego':n+' de 3'));
  el.querySelectorAll('.pips i').forEach((i,j)=>i.classList.toggle('on',j<n));
 });
}
const HEART='M12 21C5 15.500 2 12 2 8a5 5 0 0 1 10-1.500A5 5 0 0 1 22 8c0 4-3 7.500-10 13z';
function hud(){
 if(!S) return;
 drawCats(); drawWheel();
 const sc=$('purScore'); if(sc.textContent!==String(S.score)){ countTo(sc,S.score); }
 $('purLives').innerHTML=Array.from({length:MAXL},(_,i)=>{ const on=i<S.lives, hit=i===S.hitIdx, up=i===S.upIdx;
  return '<span class="hl'+(on?' on':'')+(hit?' hit':'')+(up?' up':'')+'"><svg viewBox="0 0 24 24"><path class="h0" d="'+HEART+'"/><g class="hL"><path d="'+HEART+'"/></g><g class="hR"><path d="'+HEART+'"/></g></svg></span>'; }).join('');
 $('purLives').setAttribute('aria-label',S.lives+' de '+MAXL+' vidas');
 $('purLife').style.width=(100*(S.correct%EVERY)/EVERY)+'%';
 const st=$('purStreak'); st.hidden=S.streak<2; st.textContent='Racha ×'+S.streak;
}
function countTo(el,v){
 const a=+el.textContent||0, t0=performance.now(); el.dataset.v=v;
 if(v<a||REDUCE){ el.textContent=v; return; }
 (function f(){ if(+el.dataset.v!==v) return; const p=Math.min(1,(performance.now()-t0)/550); el.textContent=Math.round(a+(v-a)*p); if(p<1) requestAnimationFrame(f); })();
 el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
}

/* ---------- la grada y los efectos (canvas) ---------- */
let sc=null, scc=null, fans=[], spr=null, mood='idle', moodT=0, shot=null, last=0, dpr=1, SW=0, SH=0;
function fanSprite(shirt,skin,pose){
 const c=document.createElement('canvas'), z=dpr; c.width=26*z; c.height=38*z; const g=c.getContext('2d'); g.scale(z,z);
 g.lineCap='round'; g.strokeStyle=skin; g.lineWidth=3.600;
 g.beginPath();
 if(pose===1){ g.moveTo(7,23); g.lineTo(3,8); g.moveTo(19,23); g.lineTo(23,8); }
 else if(pose===2){ g.moveTo(7,25); g.lineTo(3,30); g.moveTo(19,23); g.lineTo(22,11); }
 else{ g.moveTo(7,24); g.lineTo(5,34); g.moveTo(19,24); g.lineTo(21,34); }
 g.stroke();
 g.fillStyle=shirt[0]; g.fillRect(6,20,14,18); if(shirt[1]){ g.fillStyle=shirt[1]; g.fillRect(8.500,20,3,18); g.fillRect(14.500,20,3,18); }
 g.fillStyle=skin; g.beginPath(); g.arc(13,14,6,0,7); g.fill();
 g.fillStyle=shirt[2]; g.beginPath(); g.arc(13,12.500,6.200,Math.PI,0); g.fill();
 g.fillStyle=INK; g.fillRect(10,14,1.700,1.700); g.fillRect(14.500,14,1.700,1.700);
 if(pose===0) g.fillRect(11.200,17.300,3.800,1); else{ g.beginPath(); g.ellipse(13,17.500,pose===1?2.200:1.700,pose===1?1.500:2,0,0,7); g.fill(); }
 if(pose===1){ g.fillStyle='#e01b2f'; g.fillRect(2,3,22,5); g.fillStyle='#fff'; for(let i=0;i<4;i++) g.fillRect(4+i*5.500,3,2.600,5); }
 return c;
}
function sizeFx(){
 const box=$('purScene'); if(!box||!root||root.hidden) return;
 dpr=Math.min(2.5,window.devicePixelRatio||1); SW=box.clientWidth; SH=box.clientHeight;
 sc.width=SW*dpr; sc.height=SH*dpr; scc=sc.getContext('2d');
 const c=$('purFx'); c.width=root.clientWidth*dpr; c.height=root.clientHeight*dpr; fxCtx=c.getContext('2d');
 const SK=['#ffd9b0','#e8b48a','#b97a50'], SHI=[['#fff6ec','#e01b2f','#3a1c14'],['#e01b2f',null,'#160b12'],['#fff6ec',null,'#8a4b22'],['#e01b2f','#fff6ec','#5a3420']];
 spr=[]; for(const s of SHI) for(const k of SK) spr.push([0,1,2].map(p=>fanSprite(s,k,p)));
 fans=[]; const rows=6, step=SH*.72/rows;
 for(let r=0;r<rows;r++){ const n=Math.ceil(SW/21)+1; for(let i=0;i<n;i++) fans.push({x:i*21-10+(r%2)*10,y:-6+r*step,s:spr[Math.floor(Math.random()*spr.length)],f:Math.random()*6.28,r}); }
}
function setMood(m,ms){ mood=m; moodT=ms||0; }
function loop(now){
 fxRAF=requestAnimationFrame(loop);
 const dt=Math.min(50,now-last||16); last=now;
 if(moodT>0){ moodT-=dt; if(moodT<=0){ mood='idle'; } }
 if(scc){
  const c=scc; c.setTransform(dpr,0,0,dpr,0,0); c.fillStyle='#4a0a18'; c.fillRect(0,0,SW,SH);
  const tense=S&&S.t0&&!S.busy&&!S.over&&(TIME_MS-(now-S.t0))<5000;
  let row=-1;
  for(const f of fans){
   if(f.r!==row){ row=f.r; c.fillStyle=row%2?'#6b1022':'#5a0d1d'; c.fillRect(0,f.y+27,SW,SH); }
   let y=0,x=0,p=0;
   if(mood==='goal'){ y=REDUCE?0:-Math.abs(Math.sin(now*.011+f.f*.5+f.x*.012))*13; p=1; }
   else if(mood==='boo'){ p=2; x=REDUCE?0:Math.sin(now*.02+f.f)*1.6; }
   else if(tense){ y=REDUCE?0:Math.sin(now*.02+f.f)*1.2; }
   else y=REDUCE?0:Math.sin(now*.0025+f.x*.03+f.r)*1.8;
   c.drawImage(f.s[p],f.x+x,f.y+y,26,38);
   if(mood==='boo'&&f.f>2.4){                            // pañolada
    const a=REDUCE?0:Math.sin(now*.018+f.f*3)*.7; c.save(); c.translate(f.x+22+x,f.y+11); c.rotate(a); c.fillStyle='#fff'; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(5,-9,12,-6); c.lineTo(10,3); c.quadraticCurveTo(5,1,0,0); c.fill(); c.restore();
   }
  }
  c.fillStyle=mood==='boo'?'rgba(10,4,20,.42)':mood==='goal'?'rgba(255,190,60,.10)':'rgba(22,6,16,.34)'; c.fillRect(0,0,SW,SH);
  const g=c.createLinearGradient(0,SH*.45,0,SH*.8); g.addColorStop(0,'rgba(22,6,16,0)'); g.addColorStop(1,'rgba(22,6,16,.75)'); c.fillStyle=g; c.fillRect(0,0,SW,SH);
 }
 const c=fxCtx; if(!c) return;
 c.setTransform(dpr,0,0,dpr,0,0); c.clearRect(0,0,root.clientWidth,root.clientHeight);
 for(let i=parts.length-1;i>=0;i--){ const p=parts[i]; p.t+=dt; if(p.t>p.ms){ parts.splice(i,1); continue; } if(p.t<0) continue;
  const e=dt/16.7,q=p.t/p.ms; p.vy+=p.g*e; p.x+=p.vx*e; p.y+=p.vy*e; p.vx*=Math.pow(p.f,e);
  if(p.smoke){ p.vy*=Math.pow(p.f,e); c.globalAlpha=.42*(1-q); c.fillStyle=p.c; c.beginPath(); c.arc(p.x,p.y,p.s*(1+q*2.6),0,7); c.fill(); continue; }
  c.globalAlpha=Math.min(1,(1-q)*3); c.save(); c.translate(p.x,p.y); c.rotate(p.r+p.t*.008*p.k); c.fillStyle=p.c;
  if(p.pad){ c.strokeStyle=INK; c.lineWidth=2.5; c.beginPath(); c.rect(-p.s,-p.s*.7,p.s*2,p.s*1.4); c.fill(); c.stroke(); }
  else{ c.scale(1,Math.cos(p.t*.012+p.k*5)); c.fillRect(-p.s/2,-p.s*.8,p.s,p.s*1.6); }
  c.restore();
 }
 c.globalAlpha=1;
 if(shot){ shot.t+=dt; const s=shot,p=Math.min(1,s.t/s.ms), b=s.path(p); s.trail.push([b.x,b.y,b.r]); if(s.trail.length>9) s.trail.shift();
  s.trail.forEach((q,i)=>{ c.globalAlpha=i/s.trail.length*.45; c.fillStyle='#fff'; c.beginPath(); c.arc(q[0],q[1],q[2]*(.35+.55*i/s.trail.length),0,7); c.fill(); }); c.globalAlpha=1;
  ball(c,b.x,b.y,b.r,s.t*.02); if(p>=1) shot=null; }
}
function ball(c,x,y,r,a){
 c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#fff'; c.strokeStyle=INK; c.lineWidth=Math.max(1.5,r*.16); c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
 c.fillStyle=INK; c.beginPath(); for(let i=0;i<5;i++){ const t=i*1.2566-1.57; c.lineTo(Math.cos(t)*r*.4,Math.sin(t)*r*.4); } c.fill();
 for(let i=0;i<5;i++){ const t=i*1.2566-1.57; c.beginPath(); c.moveTo(Math.cos(t)*r*.4,Math.sin(t)*r*.4); c.lineTo(Math.cos(t)*r*.72,Math.sin(t)*r*.72); c.stroke(); c.beginPath(); c.arc(Math.cos(t)*r*.92,Math.sin(t)*r*.92,r*.2,0,7); c.fill(); }
 c.restore();
}
const mid=el=>{ const a=el.getBoundingClientRect(),b=root.getBoundingClientRect(); return {x:a.left-b.left+a.width/2,y:a.top-b.top+a.height/2,w:a.width,h:a.height}; };
function confetti(n,cols,x,y,pow){
 if(REDUCE) n=Math.min(n,14);
 for(let i=0;i<n;i++){ const a=Math.random()*6.283,s=Math.random()*(pow||9)+2; parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-4,g:.22,f:.985,c:cols[i%cols.length],s:5+Math.random()*5,r:a,k:Math.random()*2-1,t:0,ms:1200+Math.random()*1200}); }
}
function rain(n,cols){ if(REDUCE) return; for(let i=0;i<n;i++) parts.push({x:Math.random()*root.clientWidth,y:-20,vx:Math.random()*2-1,vy:2+Math.random()*3,g:.03,f:.99,c:cols[i%cols.length],s:6+Math.random()*5,r:0,k:Math.random()*2-1,t:-Math.random()*900,ms:2600}); }
function flare(x,y,c){ if(REDUCE) return; for(let i=0;i<16;i++) parts.push({x:x+Math.random()*16-8,y,vx:Math.random()*2-1,vy:-1.5-Math.random()*3,g:0,f:.975,c,s:8+Math.random()*9,r:0,k:0,t:-Math.random()*500,ms:1300,smoke:1}); }
function pads(){ if(REDUCE) return; for(let i=0;i<9;i++) parts.push({x:Math.random()*root.clientWidth,y:-14,vx:Math.random()*4-2,vy:3+Math.random()*3,g:.24,f:.99,c:i%2?'#e01b2f':'#fff6ec',s:8+Math.random()*4,r:Math.random()*3,k:Math.random()*2-1,t:-Math.random()*600,ms:1500,pad:1}); } // almohadillas al campo
function shoot(from,ok,cb){                              // disparo desde la respuesta: a la escuadra o al larguero
 const w=mid($('purWheel')), a=mid(from), T=ok?{x:w.x,y:w.y-w.h*.23}:{x:w.x+(Math.random()<.5?-1:1)*w.w*.30,y:mid($('purGoal')).y-mid($('purGoal')).h/2+5};
 const side=(a.x-w.x)*.55, ms=REDUCE?120:430;
 sfx('kick'); buzz(18);
 shot={t:0,ms:ok?ms:ms+620,trail:[],path(p){
  if(!ok){ const c=ms/(ms+620); if(p>c){ const q=(p-c)/(1-c); return {x:T.x+(T.x-w.x)*1.7*q,y:T.y-210*q+330*q*q,r:11+q*7}; } p=p/c; }
  const q=1-p; return {x:q*q*a.x+2*q*p*(a.x+side)+p*p*T.x,y:q*q*a.y+2*q*p*(T.y+(a.y-T.y)*.25-70)+p*p*T.y,r:19-8*p};
 }};
 later(()=>cb(T),ms);
}
function shout(txt,sub,kind){
 const p=$('purPop'); if(!p) return;
 p.className='pur-pop'; p.innerHTML='<b aria-hidden="true">'+[...txt].map((c,i)=>'<i style="--i:'+i+'">'+esc(c)+'</i>').join('')+'</b><span></span>';
 p.lastChild.textContent=sub; p.setAttribute('aria-label',txt+' '+sub); p.style.setProperty('--n',txt.length); void p.offsetWidth; p.className='pur-pop show '+kind;
}
function kickCls(el,cls,ms){ el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); later(()=>el.classList.remove(cls),ms||900); }

/* ---------- preguntas ---------- */
function pickQ(){
 const cats=ORDER.filter(k=>!S.wedges.has(k));
 const pool=S.challenge ? BANK.filter(x=>x.c===S.challenge) : BANK.filter(x=>cats.includes(x.c));
 let libres=pool.filter(x=>!S.used.has(x.id));
 if(!libres.length){ pool.forEach(x=>S.used.delete(x.id)); libres=pool; }
 return libres[Math.floor(Math.random()*libres.length)];
}
function nextQ(){
 if(!S||S.over) return;
 S.hitIdx=S.upIdx=-1;
 if(S.wedges.size===6) return victory();
 const q=pickQ();
 S.used.add(q.id); S.cur=q; S.vida=S.lives===0; S.busy=true; S.t0=0;
 S.opts=shuffle(q.a.map((t,i)=>({t,ok:i===0})));
 const cat=COL[q.c]; setMood('idle'); root.classList.toggle('vida',S.vida); root.classList.toggle('reto',!!S.challenge);
 $('purStage').innerHTML='<div class="pur-q pre" id="purQ" style="--c:'+cat.c+'">'+
  '<div class="pur-card"><p class="pur-cat">'+icon(q.c)+esc(cat.n)+(S.vida?'<em>Pregunta de vida</em>':S.challenge?'<em>¡Por el quesito!</em>':'')+'</p>'+
  '<p class="pur-text">'+esc(q.q)+'</p></div>'+
  '<div class="pur-timer" aria-hidden="true"><i id="purTm"></i><b id="purBall"></b></div>'+
  '<div class="pur-opts">'+S.opts.map((o,i)=>'<button type="button" class="pur-opt" data-i="'+i+'" style="--d:'+i+'" disabled><b>'+'ABCD'[i]+'</b><span>'+esc(o.t)+'</span></button>').join('')+'</div>'+
 '</div>';
 hud(); spinTo(q.c); sfx('spin');
 $('purStage').querySelectorAll('.pur-opt').forEach(b=>b.addEventListener('click',()=>answer(+b.dataset.i)));
 later(()=>{
  $('purQ').classList.remove('pre'); S.busy=false; S.t0=performance.now();
  $('purStage').querySelectorAll('.pur-opt').forEach(b=>{ b.disabled=false; });
  $('purTm').style.animation='purTm '+TIME_MS+'ms linear forwards'; $('purBall').style.animation='purBall '+TIME_MS+'ms linear forwards';
  for(const s of [5,3.5,2]) later(()=>{ sfx('beat'); kickCls($('purQ'),'tick',350); },TIME_MS-s*1000);
  later(()=>answer(-1),TIME_MS);
 },REDUCE?150:820);
}
const SERIE=['','¡GOOOL!','¡DOBLETE!','¡HAT-TRICK!','¡PÓKER!','¡MANITA!'];
function answer(i){
 if(!S||S.busy||!S.cur||S.over) return;
 S.busy=true; clearLater();
 const left=Math.max(0,TIME_MS-(performance.now()-S.t0)), ok=i>=0&&S.opts[i].ok, btn=[...document.querySelectorAll('#purStage .pur-opt')];
 btn.forEach((b,j)=>{ b.disabled=true; b.classList.toggle('pick',j===i); });
 ['purTm','purBall'].forEach(id=>{ $(id).style.animationPlayState='paused'; });
 const show=()=>btn.forEach((b,j)=>{ if(S.opts[j].ok) b.classList.add('good'); else if(j===i) b.classList.add('bad'); else b.classList.add('dim'); });
 if(i<0){ sfx('ref'); later(()=>{ show(); wrong(true); },260); return; }
 shoot(btn[i].firstChild,ok,T=>{ show(); ok?right(left,T):wrong(false,T); });
}
function right(left,T){
 const q=S.cur, col=COL[q.c].c;
 S.streak++; S.best=Math.max(S.best,S.streak); S.correct++;
 const pts=100+Math.min(S.streak,5)*20+Math.round(left/TIME_MS*50); S.score+=pts;
 const msgs=['+'+pts]; let wedge=false, big=SERIE[S.streak]||'¡G'+'O'.repeat(Math.min(7,S.streak-2))+'L!';
 if(S.vida){ S.lives=1; S.upIdx=0; msgs.push('Vida recuperada'); sfx('life'); }
 if(S.challenge&&q.c===S.challenge){
  S.wedges.add(q.c); S.score+=500; S.challenge=null; wedge=true; big='¡QUESITO!'; msgs[0]='+'+(pts+500); msgs.push(COL[q.c].n);
 }else if(!S.vida&&!S.challenge){
  S.count[q.c]=(S.count[q.c]||0)+1;
  if(S.count[q.c]>=3&&!S.wedges.has(q.c)){ S.challenge=q.c; S.count[q.c]=0; msgs.push('¡Quesito en juego!'); }
 }
 if(S.correct%EVERY===0&&S.lives<MAXL){ S.upIdx=S.lives; S.lives++; msgs.push('+1 vida'); sfx('life'); }
 root.classList.remove('vida');
 setMood('goal',wedge?2600:1700); sfx('goal',S.streak); if(wedge) sfx('wedge'); buzz(wedge?[60,40,60,40,200]:[40,30,90]);
 kickCls($('purGoal'),'net',700); kickCls($('purWheel'),wedge?'party':'hop',wedge?1700:700); kickCls(root,'flash',500);
 confetti(wedge?120:34+S.streak*10,['#fff',col,'#ffd220','#e01b2f'],T.x,T.y,wedge?14:9);
 const w=root.clientWidth,h=$('purScene').offsetTop+$('purScene').clientHeight; flare(26,h-10,'#ff4a3d'); flare(w-26,h-10,'#ff4a3d'); if(S.streak>=3||wedge) rain(70,['#fff','#e01b2f','#ffd220']);
 shout(big,msgs.join(' · '),wedge?'good qz':'good'); hud();
 later(afterAnswer,wedge?2700:1750);
}
function wrong(timeout,T){
 S.streak=0; const had=!!S.challenge; S.challenge=null;
 setMood('boo',2200); sfx('boo'); if(!timeout) sfx('post'); buzz([180,60,180]); pads();
 kickCls(root,'shake',500); kickCls($('purGoal'),'bar',600); kickCls($('purWheel'),'sad',900);
 if(T) confetti(10,['#fff','#cbb'],T.x,T.y,5);
 if(S.vida){ shout('¡BUUUH!','Sin vidas. Final del partido','bad'); hud(); later(gameOver,2300); return; }
 S.lives--; S.hitIdx=S.lives;
 shout('¡BUUUH!',(timeout?'Se acabó el tiempo':'¡Al larguero!')+(had?' · Quesito perdido':'')+' · −1 vida','bad');
 hud(); later(afterAnswer,2300);
}
function afterAnswer(){ if(S && !S.over) nextQ(); }

/* ---------- pantallas ---------- */
function stopTimers(){ clearLater(); shot=null; }
function bindStage(){
 $('purStage').querySelectorAll('[data-a]').forEach(b=>b.addEventListener('click',()=>{
  const a=b.dataset.a; sfx('tap');
  if(a==='play') start();
  else if(a==='rank') showRank();
  else if(a==='home') screenHome();
  else if(a==='hub') close();
 }));
}
function view(v){ root.dataset.view=v; root.classList.remove('vida','reto'); root.scrollTop=0; $('purPop').className='pur-pop'; if(v!=='home') sizeFx(); }
function screenHome(){
 stopTimers(); S=fresh(); S.lives=1; view('home');
 $('purStage').innerHTML='<div class="pur-home">'+
  '<img class="pur-cover" src="juego/pursuit-cover.png?v=1" alt="SFC Pursuit">'+
  '<ul class="pur-rules">'+
   '<li><svg viewBox="0 0 24 24"><path d="M2 17L20 6q2 4 2 11z" fill="#ffd220"/><circle cx="16" cy="13" r="1.800" fill="#c98a00"/><circle cx="10" cy="15.500" r="1.300" fill="#c98a00"/></svg><span>Tres aciertos del mismo color ponen su quesito en juego. Junta los seis.</span></li>'+
   '<li><svg viewBox="0 0 24 24"><path d="'+HEART+'" fill="#e01b2f"/></svg><span>Empiezas con una vida. Si la pierdes, la siguiente pregunta es a vida o muerte.</span></li>'+
   '<li><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#fff"/><path d="M12 8l4 3-1.500 4.500h-5L8 11z" fill="#160b12" stroke="none"/></svg><span>Cada '+EVERY+' goles suma otra vida, hasta '+MAXL+'. Cuanto antes chutes, más puntos.</span></li>'+
  '</ul>'+
  '<button type="button" class="cyc-btn" data-a="play">JUGAR ▶︎</button>'+
  '<button type="button" class="cyc-btn alt" data-a="rank">RANKING</button>'+
  '<button type="button" class="cyc-btn alt" data-a="hub">◀︎ TODOS LOS JUEGOS</button>'+
 '</div>';
 bindStage(); hud();
}
function start(){
 stopTimers(); S=fresh(); S.upIdx=-1; $('purScore').textContent='0'; view('play'); hud(); nextQ();
}
function gameOver(){
 if(!S) return;
 S.over=true; stopTimers();
 endScreen({score:S.score,quesitos:S.wedges.size,correct:S.correct,best:S.best,victory:false});
}
function victory(){
 if(!S) return;
 S.over=true; S.score+=1000; stopTimers(); sfx('wedge');
 endScreen({score:S.score,quesitos:6,correct:S.correct,best:S.best,victory:true});
}
function endScreen(r){
 S.last=r; S.cur=null; S.challenge=null; view('end'); sfx('end');
 const bien=r.victory||r.quesitos>0||r.correct>=5;
 if(bien){ sfx('goal',2); rain(r.victory?200:80,['#fff','#e01b2f','#ffd220']); } setMood(bien?'goal':'idle',r.victory?9000:2600);
 $('purStage').innerHTML='<div class="pur-end">'+
  '<p class="pur-k">'+(r.victory?'¡Queso completo!':'Final del partido')+'</p>'+
  '<div class="pur-big">'+r.score+'<small>puntos</small></div>'+
  '<ul class="pur-stats"><li><b>'+r.quesitos+'/6</b>quesitos</li><li><b>'+r.correct+'</b>goles</li><li><b>'+r.best+'</b>mejor racha</li></ul>'+
  '<label class="pur-l" for="purNick">Tu apodo</label>'+
  '<input id="purNick" class="pur-in" maxlength="14" autocomplete="off" placeholder="3 a 14 caracteres" value="'+esc(localStorage.getItem('jgNick')||'')+'">'+
  '<button type="button" class="cyc-btn" id="purSave">GUARDAR PUNTUACIÓN</button>'+
  '<p class="pur-msg" id="purMsg" role="status"></p>'+
  '<button type="button" class="cyc-btn alt" data-a="play">OTRA VEZ</button>'+
  '<button type="button" class="cyc-btn alt" data-a="rank">RANKING</button>'+
  '<button type="button" class="cyc-btn alt" data-a="home">MENÚ</button>'+
 '</div>';
 $('purSave').addEventListener('click',save);
 bindStage(); hud(); if(r.victory) $('purWheel').classList.add('party');
 else $('purWheel').classList.remove('party');
}
function msg(t){ const m=$('purMsg'); if(m) m.textContent=t; }

/* ---------- ranking ---------- */
function localTop(){ try{ return JSON.parse(localStorage.getItem(RANK_KEY)||'[]'); }catch(e){ return []; } }
function saveLocal(e){
 const r=localTop().concat(e).sort((a,b)=>b.score-a.score).slice(0,20);
 try{ localStorage.setItem(RANK_KEY,JSON.stringify(r)); }catch(err){}
}
function load(src,test){
 if(test()) return Promise.resolve();
 return new Promise((res,rej)=>{
  const ex=document.querySelector('script[src="'+src+'"]');
  if(ex){ ex.addEventListener('load',res); ex.addEventListener('error',rej); return; }
  const s=document.createElement('script');
  s.src=src; s.onload=res; s.onerror=()=>rej(new Error('No se pudo cargar Firebase'));
  document.head.appendChild(s);
 });
}
function fbInit(){
 if(fbP) return fbP;
 fbP=(async()=>{
  await load(SDK.app,()=>!!(window.firebase&&firebase.app));
  await load(SDK.auth,()=>!!(window.firebase&&firebase.auth));
  await load(SDK.db,()=>!!(window.firebase&&firebase.firestore));
  if(!firebase.apps.length) firebase.initializeApp(CFG);
  await firebase.auth().signInAnonymously();
  return firebase.firestore();
 })();
 fbP.catch(()=>{ fbP=null; });
 return fbP;
}
async function fbSave(e){
 const db=await fbInit();
 await db.collection('pursuit_scores').add({
  nick:e.nick,score:e.score,quesitos:e.quesitos,correct:e.correct,
  uid:firebase.auth().currentUser.uid,
  ts:firebase.firestore.FieldValue.serverTimestamp()
 });
}
async function fbTop(){
 const db=await fbInit();
 const snap=await db.collection('pursuit_scores').orderBy('score','desc').limit(20).get();
 return snap.docs.map(d=>d.data());
}
async function save(){
 const r=S.last, nick=$('purNick').value.trim();
 if(!/^[\p{L}\p{N} _-]{3,14}$/u.test(nick)){ msg('El apodo tiene de 3 a 14 letras o números.'); return; }
 localStorage.setItem('jgNick',nick);
 const e={nick,score:r.score,quesitos:r.quesitos,correct:r.correct,ts:Date.now()};
 saveLocal(e);
 $('purSave').disabled=true;
 try{
  await fbSave(e);
  msg('Puntuación enviada al ranking.');
 }catch(err){
  msg('Guardada en este dispositivo. No se pudo enviar al ranking: '+(err.code||err.message||err));
  $('purSave').disabled=false;
 }
}
async function showRank(){
 stopTimers(); view('rank');
 $('purStage').innerHTML='<div class="pur-rank"><p class="pur-k">RANKING SFC PURSUIT</p>'+
  '<ol class="pur-list" id="purList"><li>Cargando…</li></ol>'+
  '<button type="button" class="cyc-btn alt" data-a="home">MENÚ</button></div>';
 bindStage();
 let rows;
 try{ rows=await fbTop(); }catch(e){ rows=localTop(); }
 const list=$('purList'); if(!list) return;
 list.innerHTML='';
 if(!rows.length){ list.innerHTML='<li>Aún no hay puntuaciones.</li>'; return; }
 rows.forEach((r,i)=>{
  const li=document.createElement('li');
  const p=document.createElement('span'); p.className='pos'; p.textContent=String(i+1);
  const n=document.createElement('span'); n.textContent=r.nick||'—';
  const sc=document.createElement('span'); sc.className='sc'; sc.textContent=String(r.score);
  li.append(p,n,sc); list.appendChild(li);
 });
}

/* ---------- montaje ---------- */
function ensureRoot(){
 if(root) return root;
 root=document.createElement('div');
 root.id='pursuit'; root.className='pur'; root.hidden=true; root.setAttribute('role','dialog'); root.setAttribute('aria-label','SFC Pursuit');
 root.innerHTML=
  '<div class="pur-in0"><div class="pur-top"><button type="button" class="pur-x" id="purX" aria-label="Salir">✕</button>'+
   '<div class="pur-lv"><div class="pur-lives" id="purLives" role="img"></div><div class="pur-lifebar" aria-hidden="true"><i id="purLife"></i></div></div>'+
   '<span class="pur-streak" id="purStreak" hidden></span><div class="pur-score"><span id="purScore">0</span></div>'+
   '<button type="button" class="pur-x" id="purMute" aria-pressed="true" aria-label="Sonido"><svg viewBox="0 0 24 24"><path d="M3 9h4l6-5v16l-6-5H3z" fill="currentColor"/><path class="w" d="M16 8.500q3 3.500 0 7M18.500 6q5 6 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div>'+
  '<div class="pur-scene" id="purScene"><canvas id="purSc" aria-hidden="true"></canvas><div class="pur-turf"></div><div class="pur-goal" id="purGoal"></div>'+
   '<div class="pur-wheel" id="purWheel"></div><div class="pur-cats" id="purCats"></div></div>'+
  '<div class="pur-stage" id="purStage"></div></div>'+
  '<canvas id="purFx" aria-hidden="true"></canvas><div class="pur-pop" id="purPop" role="status"></div>';
 document.body.appendChild(root); sc=$('purSc');
 $('purX').addEventListener('click',()=>{ sfx('tap'); root.dataset.view==='play'?screenHome():close(); });
 $('purMute').addEventListener('click',()=>{ mute=!mute; $('purMute').setAttribute('aria-pressed',String(!mute)); });
 if(window.ResizeObserver) new ResizeObserver(sizeFx).observe($('purScene')); else window.addEventListener('resize',sizeFx);
 return root;
}
function open(){
 ensureRoot(); root.hidden=false; document.documentElement.classList.add('par-lock');
 screenHome(); if(!fxRAF){ last=performance.now(); fxRAF=requestAnimationFrame(loop); }
}
function close(){ stop(); if(window.CYCJuego && CYCJuego.showHub) CYCJuego.showHub(); }
function stop(){
 stopTimers();
 if(fxRAF) cancelAnimationFrame(fxRAF); fxRAF=0; parts=[];
 if(root&&!root.hidden){ root.hidden=true; document.documentElement.classList.remove('par-lock'); }
}

window.CYCPursuit={open,close,stop,_s:()=>S};
})();
