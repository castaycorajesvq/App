/* SFC Pursuit · trivial rojiblanco. Solo visible en modo completo (lo abre el hub de Juegos). */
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
 return {hitIdx:-1,lives:1,score:0,correct:0,streak:0,best:0,wedges:new Set(),count:{},challenge:null,
         used:new Set(),cur:null,opts:[],vida:false,busy:false,over:false,t0:0,last:null};
}

/* ---------- sonido 8 bits ---------- */
let AC=null;
function sfx(k){
 try{
  AC=AC||new (window.AudioContext||window.webkitAudioContext)();
  if(AC.state==='suspended') AC.resume();
  const seq={
   ok:[[660,.07,'square'],[880,.07,'square'],[1320,.2,'square']],
   bad:[[180,.12,'sawtooth'],[110,.25,'sawtooth']],
   wedge:[[523,.08,'square'],[659,.08,'square'],[784,.08,'square'],[1046,.3,'square']],
   end:[[440,.15,'triangle'],[330,.15,'triangle'],[220,.35,'triangle']]
  }[k]||[];
  let t=AC.currentTime;
  seq.forEach(([f,d,type])=>{
   const o=AC.createOscillator(), g=AC.createGain();
   o.type=type; o.frequency.setValueAtTime(f,t);
   g.gain.setValueAtTime(.05,t); g.gain.exponentialRampToValueAtTime(.001,t+d);
   o.connect(g).connect(AC.destination); o.start(t); o.stop(t+d); t+=d;
  });
 }catch(e){}
}

/* ---------- quesitos (SVG) ---------- */
function wheelSVG(){
 const cx=80, cy=80, r=72; let out='';
 ORDER.forEach((k,i)=>{
  const a0=(-90+60*i)*Math.PI/180, a1=(-90+60*(i+1))*Math.PI/180;
  const x0=cx+r*Math.cos(a0), y0=cy+r*Math.sin(a0), x1=cx+r*Math.cos(a1), y1=cy+r*Math.sin(a1);
  const mid=(a0+a1)/2, lx=cx+r*.62*Math.cos(mid), ly=cy+r*.62*Math.sin(mid);
  out+='<g class="pw-s" data-k="'+k+'" style="--c:'+COL[k].c+'"><path d="M'+cx+' '+cy+'L'+x0.toFixed(2)+' '+y0.toFixed(2)+'A'+r+' '+r+' 0 0 1 '+x1.toFixed(2)+' '+y1.toFixed(2)+'Z"/><circle cx="'+lx.toFixed(1)+'" cy="'+ly.toFixed(1)+'" r="5"/></g>';
 });
 return '<svg viewBox="0 0 160 160" class="pw" aria-label="Quesitos"><circle cx="80" cy="80" r="74" class="pw-ring"/>'+out+'<circle cx="80" cy="80" r="10" class="pw-hub"/></svg>';
}
function drawWheel(){
 const w=$('purWheel'); if(!w) return;
 if(!w.dataset.built){ w.innerHTML=wheelSVG(); w.dataset.built='1'; }
 w.querySelectorAll('.pw-s').forEach(g=>{
  const k=g.dataset.k;
  g.classList.toggle('on', !!S && S.wedges.has(k));
  g.classList.toggle('ch', !!S && S.challenge===k);
 });
}
/* Panel de categorías: progreso de aciertos por color (3 para el reto) y quesitos ganados. */
function drawCats(){
 const w=$('purCats'); if(!w) return;
 if(!w.dataset.built){
  w.innerHTML=ORDER.map(k=>'<div class="pc" data-k="'+k+'" style="--c:'+COL[k].c+'"><span class="pc-n"></span><span class="pips"><i></i><i></i><i></i></span></div>').join('');
  w.dataset.built='1';
 }
 w.querySelectorAll('.pc').forEach(el=>{
  const k=el.dataset.k, n=S?(S.count[k]||0):0;
  const done=!!S&&S.wedges.has(k), reto=!!S&&S.challenge===k;
  el.classList.toggle('done',done);
  el.classList.toggle('ch',reto);
  el.classList.toggle('active',!!S&&!!S.cur&&S.cur.c===k&&!S.over);
  el.querySelector('.pc-n').textContent=COL[k].n+(done?' ✔':reto?' · RETO':'');
  el.querySelectorAll('.pips i').forEach((i,j)=>i.classList.toggle('on',done||j<n));
 });
}
function hud(){
 if(!S) return;
 drawCats();
 $('purScore').textContent=S.score;
 $('purLives').innerHTML=Array.from({length:MAXL},(_,i)=>{const on=i<S.lives;const cls='pl'+(on?' on':' off')+(i===S.hitIdx?' hit':'');return '<span class="'+cls+'">'+(on?'♥':'♡')+'</span>';}).join('');
 $('purLife').style.width=(100*(S.correct%EVERY)/EVERY)+'%';
}

/* ---------- efectos ---------- */
function fxStart(){
 const c=$('purFx'); if(!c||!root) return;
 c.width=root.clientWidth; c.height=root.clientHeight;
 fxCtx=c.getContext('2d');
 if(!fxRAF) fxRAF=requestAnimationFrame(fxLoop);
}
function fxLoop(){
 const c=fxCtx; if(!c) { fxRAF=0; return; }
 c.clearRect(0,0,c.canvas.width,c.canvas.height);
 parts=parts.filter(p=>p.a>0.03);
 for(const p of parts){
  p.vy+=p.g; p.x+=p.vx; p.y+=p.vy; p.a-=.011;
  c.globalAlpha=Math.max(0,p.a); c.fillStyle=p.c; c.fillRect(p.x,p.y,p.s,p.s*1.7);
 }
 c.globalAlpha=1;
 fxRAF=parts.length?requestAnimationFrame(fxLoop):0;
}
function confetti(n,cols){
 fxStart();
 const w=root.clientWidth;
 for(let i=0;i<n;i++) parts.push({x:w/2+(Math.random()-.5)*80,y:220,vx:(Math.random()-.5)*11,vy:-Math.random()*10-4,g:.25,a:1,c:cols[i%cols.length],s:3+Math.random()*4});
 if(!fxRAF) fxRAF=requestAnimationFrame(fxLoop);
}
function pop(txt,kind){
 const p=$('purPop'); if(!p) return;
 p.className='pur-pop '+kind; p.textContent=txt; void p.offsetWidth; p.classList.add('show');
}
function floatTxt(txt){
 const f=document.createElement('div'); f.className='pur-float'; f.textContent=txt;
 root.appendChild(f); later(()=>f.remove(),1300);
}
function shakeAll(){ root.classList.remove('shake'); void root.offsetWidth; root.classList.add('shake'); }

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
 S.hitIdx=-1;
 if(S.wedges.size===6) return victory();
 const q=pickQ();
 S.used.add(q.id); S.cur=q; S.vida=S.lives===0; S.busy=false;
 S.opts=shuffle(q.a.map((t,i)=>({t,ok:i===0})));
 const cat=COL[q.c];
 $('purStage').innerHTML='<div class="pur-q" style="--c:'+cat.c+'">'+
  '<div class="pur-tags"><span class="pur-chip">'+esc(cat.n)+'</span>'+
   (S.vida?'<span class="pur-chip vida">PREGUNTA DE VIDA</span>':'')+
   (S.challenge?'<span class="pur-chip qz">QUESITO EN JUEGO</span>':'')+'</div>'+
  '<p class="pur-text">'+esc(q.q)+'</p>'+
  '<div class="pur-timer"><i id="purTm"></i></div>'+
  '<div class="pur-opts">'+S.opts.map((o,i)=>'<button type="button" class="pur-opt" data-i="'+i+'"><b>'+'ABCD'[i]+'</b>'+esc(o.t)+'</button>').join('')+'</div>'+
 '</div>';
 $('purStage').querySelectorAll('.pur-opt').forEach(b=>b.addEventListener('click',()=>answer(+b.dataset.i)));
 const tm=$('purTm');
 tm.style.animation='none'; void tm.offsetWidth; tm.style.animation='purTm '+TIME_MS+'ms linear forwards';
 S.t0=performance.now();
 later(()=>answer(-1),TIME_MS);
 hud(); drawWheel();
}
function answer(i){
 if(!S||S.busy||!S.cur||S.over) return;
 S.busy=true;
 clearLater();
 const q=S.cur, left=Math.max(0,TIME_MS-(performance.now()-S.t0));
 const ok=i>=0 && S.opts[i].ok;
 document.querySelectorAll('#purStage .pur-opt').forEach((b,j)=>{
  b.disabled=true;
  if(S.opts[j].ok) b.classList.add('good'); else if(j===i) b.classList.add('bad');
 });
 const tm=$('purTm'); if(tm) tm.style.animationPlayState='paused';

 if(ok){
  S.streak++; S.best=Math.max(S.best,S.streak); S.correct++;
  const pts=100+Math.min(S.streak,5)*20+Math.round(left/TIME_MS*50);
  S.score+=pts;
  const msgs=['+'+pts];
  if(S.vida){ S.lives=1; msgs.push('¡VIDA RECUPERADA!'); }
  if(S.challenge && q.c===S.challenge){
   S.wedges.add(q.c); S.score+=500; S.challenge=null;
   msgs.push('¡QUESITO '+COL[q.c].n.toUpperCase()+'!');
   sfx('wedge'); confetti(120,['#ffffff',COL[q.c].c,'#ffd400']);
  } else if(!S.vida && !S.challenge){
   S.count[q.c]=(S.count[q.c]||0)+1;
   if(S.count[q.c]>=3 && !S.wedges.has(q.c)){
    S.challenge=q.c; S.count[q.c]=0; msgs.push('¡QUESITO EN JUEGO!');
   }
  }
  if(S.correct%EVERY===0 && S.lives<MAXL){ S.lives++; msgs.push('+1 VIDA'); }
  sfx('ok'); confetti(40,['#ffd400','#ffffff',COL[q.c].c]);
  pop('¡GOOOL!','good'); floatTxt(msgs.join(' · '));
  later(afterAnswer,1700);
 } else {
  S.streak=0;
  const hadChallenge=!!S.challenge;
  S.challenge=null;
  sfx('bad'); shakeAll();
  if(S.vida){
   pop('¡SIN VIDA!','bad');
   later(gameOver,1500);
  } else {
   S.lives--; S.hitIdx=S.lives;
   pop(i<0?'¡TIEMPO!':'¡FALLO!','bad');
   floatTxt(hadChallenge?'Quesito perdido':'-1 VIDA');
   later(afterAnswer,1700);
  }
 }
 hud();
}
function afterAnswer(){ if(S && !S.over) nextQ(); }

/* ---------- pantallas ---------- */
function stopTimers(){ clearLater(); }
function bindStage(){
 $('purStage').querySelectorAll('[data-a]').forEach(b=>b.addEventListener('click',()=>{
  const a=b.dataset.a;
  if(a==='play') start();
  else if(a==='rank') showRank();
  else if(a==='home') screenHome();
  else if(a==='hub') close();
 }));
}
function screenHome(){
 stopTimers(); S=fresh(); S.lives=1;
 $('purStage').innerHTML='<div class="pur-home">'+
  '<img class="pur-cover" src="juego/pursuit-cover.png?v=1" alt="SFC Pursuit">'+
  '<p class="pur-p">Trivial rojiblanco. Preguntas de Historia, Jugadores, Estadio y ciudad, Títulos, Entrenadores y Afición.</p>'+
  '<ul class="pur-rules">'+
   '<li>Acierta 3 seguidas de un mismo color y juegas por su quesito.</li>'+
   '<li>Tienes 1 vida: un fallo la gasta. Sin vida, la siguiente pregunta es de vida.</li>'+
   '<li>Cada '+EVERY+' aciertos suma una vida (máximo '+MAXL+').</li>'+
  '</ul>'+
  '<button type="button" class="cyc-btn" data-a="play">JUGAR ▶︎</button>'+
  '<button type="button" class="cyc-btn alt" data-a="rank">RANKING</button>'+
  '<button type="button" class="cyc-btn alt" data-a="hub">◀︎ TODOS LOS JUEGOS</button>'+
 '</div>';
 bindStage(); hud(); drawWheel();
}
function start(){
 stopTimers(); S=fresh(); hud(); drawWheel(); nextQ();
}
function gameOver(){
 if(!S) return;
 S.over=true; stopTimers();
 endScreen({score:S.score,quesitos:S.wedges.size,correct:S.correct,best:S.best,victory:false});
}
function victory(){
 if(!S) return;
 S.over=true; S.score+=1000; stopTimers(); sfx('wedge'); confetti(160,['#ff2d55','#ffd400','#ffffff','#3d9bff']);
 endScreen({score:S.score,quesitos:6,correct:S.correct,best:S.best,victory:true});
}
function endScreen(r){
 S.last=r; sfx('end');
 $('purStage').innerHTML='<div class="pur-end">'+
  '<p class="pur-k">'+(r.victory?'¡SFC PURSUIT COMPLETADO!':'FIN DEL JUEGO')+'</p>'+
  '<div class="pur-big">'+r.score+'</div>'+
  '<p class="pur-p">'+r.quesitos+'/6 quesitos · '+r.correct+' aciertos · mejor racha '+r.best+'</p>'+
  '<label class="pur-l" for="purNick">Tu apodo</label>'+
  '<input id="purNick" class="pur-in" maxlength="14" autocomplete="off" placeholder="3 a 14 caracteres" value="'+esc(localStorage.getItem('jgNick')||'')+'">'+
  '<button type="button" class="cyc-btn" id="purSave">GUARDAR PUNTUACIÓN</button>'+
  '<button type="button" class="cyc-btn alt" data-a="play">OTRA VEZ</button>'+
  '<button type="button" class="cyc-btn alt" data-a="rank">RANKING</button>'+
  '<button type="button" class="cyc-btn alt" data-a="home">MENÚ</button>'+
  '<p class="pur-msg" id="purMsg"></p>'+
 '</div>';
 $('purSave').addEventListener('click',save);
 bindStage();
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
 const host=document.getElementById('v-juegos');
 root=document.createElement('div');
 root.id='pursuit'; root.className='pur'; root.hidden=true;
 root.innerHTML=
  '<div class="pur-bg"></div><canvas id="purFx"></canvas>'+
  '<div class="pur-top"><button type="button" class="pur-x" id="purX" aria-label="Salir">✕</button>'+
   '<div class="pur-hud"><div class="pur-lives" id="purLives"></div><div class="pur-score"><span id="purScore">0</span><small>PTS</small></div></div></div>'+
  '<div class="pur-lifebar"><i id="purLife"></i></div>'+
  '<div class="pur-wheel" id="purWheel"></div>'+
  '<div class="pur-cats" id="purCats"></div>'+
  '<div class="pur-stage" id="purStage"></div>'+
  '<div class="pur-pop" id="purPop"></div>';
 host.appendChild(root);
 $('purX').addEventListener('click',close);
 return root;
}
function open(){
 ensureRoot();
 const jg=document.querySelector('#v-juegos .jg'); if(jg) jg.hidden=true;
 root.hidden=false;
 screenHome();
}
function close(){
 stop();
 if(root) root.hidden=true;
 const jg=document.querySelector('#v-juegos .jg'); if(jg) jg.hidden=false;
 if(window.CYCJuego && CYCJuego.showHub) CYCJuego.showHub();
}
function stop(){
 stopTimers();
 if(fxRAF) cancelAnimationFrame(fxRAF); fxRAF=0; parts=[];
}

window.CYCPursuit={open,close,stop};
})();
