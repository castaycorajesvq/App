/* castaycorajesvq · Penaltis. Pestaña solo visible en modo completo.
   La escena va en Phaser 3 (CDN); menús, ranking y envío de puntuaciones en DOM. */
(function(){
'use strict';

/* Firebase (Firestore + acceso anónimo). Pegar aquí el objeto de configuración de la consola.
   Mientras sea null, el ranking se guarda solo en este dispositivo. */
const FB_CONFIG = {
  apiKey: "AIzaSyDrGjk49cWt4xtf8Pi3md6uXAncuqYWRYs",
  authDomain: "castaycorajesvq-e11b2.firebaseapp.com",
  projectId: "castaycorajesvq-e11b2",
  storageBucket: "castaycorajesvq-e11b2.firebasestorage.app",
  messagingSenderId: "984601775147",
  appId: "1:984601775147:web:e97bc7d221fed6bc6eee6e"
};

const CDN={
 phaser:'https://cdn.jsdelivr.net/npm/phaser@3.80.1/dist/phaser.min.js',
 fbApp:'https://cdn.jsdelivr.net/npm/firebase@10.12.2/firebase-app-compat.js',
 fbAuth:'https://cdn.jsdelivr.net/npm/firebase@10.12.2/firebase-auth-compat.js',
 fbDb:'https://cdn.jsdelivr.net/npm/firebase@10.12.2/firebase-firestore-compat.js'
};

/* Rivales: nivel 1 fácil, 3 difícil. El portero reacciona más en niveles altos. */
const RIVALS=[
 {id:'real',name:'Real Madrid',lvl:3,c:'#f5f5f5'},
 {id:'bar',name:'FC Barcelona',lvl:3,c:'#a50044'},
 {id:'atm',name:'Atlético',lvl:3,c:'#c8102e'},
 {id:'bet',name:'Betis',lvl:2,c:'#0b8f4d'},
 {id:'vil',name:'Villarreal',lvl:2,c:'#f2c500'},
 {id:'ath',name:'Athletic',lvl:2,c:'#b3122e'},
 {id:'val',name:'Valencia',lvl:2,c:'#f58220'},
 {id:'get',name:'Getafe',lvl:1,c:'#0055a4'},
 {id:'cel',name:'Celta',lvl:1,c:'#8ec5ea'},
 {id:'osa',name:'Osasuna',lvl:1,c:'#b5121b'}
];

const W=180,H=240,GX0=36,GX1=144,GY0=40,GY1=82,SPX=90,SPY=150;
const GOAL_PTS=[0,100,150,200];
const SAVE_LOW=[0,.8,.85,.9],SAVE_HIGH=[0,.25,.35,.45];
const MODE_TXT={tanda:'Cinco penaltis. Suma los goles y sus puntos.',racha:'Sigue tirando hasta fallar. Cada gol seguido suma más.'};
const LKEY='jgRank2';

const hx=c=>parseInt(c.slice(1),16);
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

let ACTIVE=null,PENDING=null,GAME=null,SceneCls=null,phP=null,fbP=null,LAST=null,lastMode='tanda',rankMode='tanda',built=false;

/* ---------- carga de Phaser ---------- */
function loadScript(src){
 return new Promise((res,rej)=>{
  const s=document.createElement('script');
  s.src=src; s.onload=res; s.onerror=()=>rej(new Error('No se pudo cargar '+src));
  document.head.appendChild(s);
 });
}
function ensurePhaser(){
 if(window.Phaser) return Promise.resolve();
 return phP||(phP=loadScript(CDN.phaser));
}

/* ---------- sonido de 8 bits (sin archivos) ---------- */
let AC=null;
function sfx(k){
 try{
  AC=AC||new (window.AudioContext||window.webkitAudioContext)();
  if(AC.state==='suspended')AC.resume();
  const seq={
   kick:[[220,.05,'square'],[110,.09,'square']],
   goal:[[523,.09,'square'],[659,.09,'square'],[784,.09,'square'],[1046,.24,'square']],
   save:[[300,.08,'sawtooth'],[120,.25,'sawtooth']],
   miss:[[160,.12,'triangle'],[110,.2,'triangle']]
  }[k]||[];
  let t=AC.currentTime;
  seq.forEach(([f,d,type])=>{
   const o=AC.createOscillator(),g=AC.createGain();
   o.type=type; o.frequency.setValueAtTime(f,t);
   g.gain.setValueAtTime(.06,t); g.gain.exponentialRampToValueAtTime(.001,t+d);
   o.connect(g).connect(AC.destination); o.start(t); o.stop(t+d); t+=d;
  });
 }catch(e){}
}

/* ---------- dibujo pixel art ---------- */
function pitch(s){
 const g=s.add.graphics();
 for(let y=0,i=0;y<H;y+=24,i++) g.fillStyle(i%2?0x2d7a33:0x34883b).fillRect(0,y,W,24);
 for(let x=0,i=0;x<W;x+=6,i++) g.fillStyle(i%2?0xc8102e:0xf2f2f2).fillRect(x,0,6,28);
 g.fillStyle(0x0a1f0d).fillRect(0,28,W,2);
 g.fillStyle(0x0f2a12).fillRect(GX0,GY0,GX1-GX0,GY1-GY0);
 g.fillStyle(0xffffff,.16);
 for(let x=GX0+6;x<GX1;x+=6) g.fillRect(x,GY0,1,GY1-GY0);
 for(let y=GY0+6;y<GY1;y+=6) g.fillRect(GX0,y,GX1-GX0,1);
 g.fillStyle(0xffffff);
 g.fillRect(GX0-2,GY0-2,2,GY1-GY0+2).fillRect(GX1,GY0-2,2,GY1-GY0+2).fillRect(GX0-2,GY0-2,GX1-GX0+4,2);
 g.lineStyle(1,0xffffff,.85).strokeRect(20,GY1,140,96);
 g.fillCircle(SPX,SPY,1.2);
}
function figure(s,x,y,shirt,isShooter){
 const c=s.add.container(x,y), g=s.add.graphics();
 const sk=0xf1c27d, dark=0x1c1c1c, sh=hx(shirt);
 g.fillStyle(0x3b2412).fillRect(-2,-16,4,1);
 g.fillStyle(sk).fillRect(-2,-15,4,4);
 g.fillStyle(sh).fillRect(-3,-11,6,6).fillRect(-5,-11,2,6).fillRect(3,-11,2,6);
 g.fillStyle(isShooter?sk:0xfff27a).fillRect(-6,-5,3,3).fillRect(3,-5,3,3);
 g.fillStyle(isShooter?0xffffff:dark).fillRect(-3,-5,6,3);
 g.fillStyle(sk).fillRect(-3,-2,2,2).fillRect(1,-2,2,2);
 g.fillStyle(isShooter?0xc8102e:dark).fillRect(-3,0,2,1).fillRect(1,0,2,1);
 if(isShooter) g.fillStyle(0xffffff).fillRect(-3,-9,6,1);
 c.add(g);
 return c;
}
function ballSprite(s,x,y){
 const c=s.add.container(x,y), g=s.add.graphics();
 g.fillStyle(0xffffff).fillCircle(0,0,2.6);
 g.fillStyle(0x111111).fillRect(-1,-1,2,2);
 g.lineStyle(1,0x111111,.8).strokeCircle(0,0,2.6);
 c.add(g);
 return c;
}

/* ---------- lógica de tiro ---------- */
function targetOf(a){
 return a.wide?{x:a.x,y:a.y}:{x:GX0+18+36*a.col,y:GY0+10.5+21*a.row};
}
function levelFor(s){
 return Math.min(3,s.cfg.rival.lvl+(s.cfg.mode==='racha'?Math.floor(s.st.streak/2):0));
}
function keeperGuess(st,lvl){
 if(lvl>=3 && st.last>=0 && Math.random()<.35) return st.last; /* el portero aprende de tu último tiro */
 return Math.floor(Math.random()*3);
}
function aimAt(s,x,y){
 const a=s.st.aim;
 if(x>=GX0&&x<GX1&&y>=GY0&&y<GY1){
  a.wide=false; a.col=Math.floor((x-GX0)/36); a.row=y<GY0+21?0:1;
 }else{
  a.wide=true; a.x=clamp(x,1,W-1); a.y=clamp(y,1,H-1);
 }
}
function drawAim(s){
 const g=s.ret; g.clear();
 if(!s.st||s.st.state!=='aim')return;
 const a=s.st.aim, t=targetOf(a), p=.6+.4*Math.sin(s.time.now/110);
 g.lineStyle(1,0xffd400,p);
 if(!a.wide) g.strokeRect(GX0+36*a.col+2,GY0+21*a.row+2,32,17);
 else g.strokeRect(t.x-4,t.y-4,8,8);
 g.fillStyle(0xffd400,p).fillRect(t.x-1,t.y-1,2,2);
}
function emit(s){
 const st=s.st;
 s.cfg.onUpdate({score:st.score,kicks:st.kicks,goals:st.goals,streak:st.streak,mode:s.cfg.mode});
}
function say(s,txt,col){
 s.tweens.killTweensOf(s.msg);
 s.msg.setText(txt).setColor(col).setAlpha(1).setScale(1.5);
 s.tweens.add({targets:s.msg,scale:1,duration:180,ease:'Back.Out'});
 s.tweens.add({targets:s.msg,alpha:0,duration:250,delay:750});
}
function start(s){
 s.st.state='aim';
 say(s,'TU TURNO','#ffffff');
 emit(s);
}
function reset(s){
 s.tweens.add({targets:s.keeper,x:SPX,y:84,angle:0,duration:220,ease:'Quad.easeOut'});
 s.ball.setPosition(SPX,SPY).setScale(1);
 start(s);
}
function end(s){
 s.st.state='over'; emit(s);
 s.cfg.onEnd({score:s.st.score,goals:s.st.goals,mode:s.cfg.mode,rival:s.cfg.rival.name});
}
function finish(s,res,lvl){
 const st=s.st, mode=s.cfg.mode;
 st.kicks++;
 if(res==='goal'){
  st.goals++; st.streak++;
  st.score+=GOAL_PTS[lvl]+(mode==='racha'?20*(st.streak-1):0);
  say(s,'GOOOL!','#ffd400'); sfx('goal'); s.cameras.main.flash(160,255,220,80);
 }else if(res==='save'){
  say(s,'PARADA','#7cf7ff'); sfx('save'); s.cameras.main.shake(180,.006);
 }else{
  say(s,'FUERA','#ff6b6b'); sfx('miss');
 }
 emit(s);
 const over=mode==='tanda'?st.kicks>=5:res!=='goal';
 s.time.delayedCall(1100,()=>{ if(over) end(s); else reset(s); });
}
function shoot(s){
 const st=s.st;
 if(st.state!=='aim')return;
 st.state='flying'; st.down=false;
 const a={...st.aim}, t=targetOf(a), lvl=levelFor(s), guess=keeperGuess(st,lvl);
 const saved=!a.wide && guess===a.col && Math.random()<(a.row===1?SAVE_LOW[lvl]:SAVE_HIGH[lvl]);
 const res=a.wide?'miss':saved?'save':'goal';
 st.last=a.wide?-1:a.col;
 sfx('kick');
 s.tweens.add({targets:s.shooter,y:166,duration:120,yoyo:true,ease:'Quad.easeOut'});
 const kx=GX0+18+36*guess;
 const k=saved
  ? {x:t.x,y:a.row===0?66:84,angle:a.row===1?(t.x<SPX?-75:75):0}
  : {x:kx,y:84,angle:guess===1?0:(guess===0?-60:60)};
 s.tweens.add({targets:s.keeper,x:k.x,y:k.y,angle:k.angle,duration:240,ease:'Quad.easeOut'});
 const done=()=>finish(s,res,lvl);
 if(a.wide){
  s.tweens.add({targets:s.ball,x:t.x,y:t.y,scale:.6,duration:420,ease:'Sine.easeOut',onComplete:done});
 }else if(saved){
  s.tweens.add({targets:s.ball,x:t.x,y:t.y,scale:.8,duration:240,ease:'Sine.easeIn',
   onComplete:()=>s.tweens.add({targets:s.ball,x:t.x+(t.x<SPX?16:-16),y:t.y+20,duration:260,ease:'Quad.easeOut',onComplete:done})});
 }else{
  s.tweens.add({targets:s.ball,x:t.x,y:t.y,scale:.7,duration:320,ease:'Sine.easeOut',onComplete:done});
 }
}

/* ---------- escena Phaser ---------- */
function makeScene(){
 return class Match extends Phaser.Scene{
  constructor(){ super('match'); }
  init(d){ this.cfg=(d&&d.rival)?d:PENDING; }
  create(){
   const s=this;
   pitch(s);
   s.keeper=figure(s,SPX,84,s.cfg.rival.c,false);
   s.shooter=figure(s,SPX,172,'#c8102e',true);
   s.ball=ballSprite(s,SPX,SPY).setDepth(5);
   s.ret=s.add.graphics().setDepth(6);
   s.msg=s.add.text(SPX,118,'',{fontFamily:"'Press Start 2P', monospace",fontSize:'8px',color:'#ffd400',stroke:'#000',strokeThickness:3,align:'center'}).setOrigin(.5).setDepth(9).setAlpha(0);
   s.st={state:'idle',kicks:0,goals:0,streak:0,score:0,last:-1,down:false,aim:{wide:false,col:1,row:1,x:SPX,y:110}};
   s.input.on('pointerdown',p=>{ if(s.st.state!=='aim')return; s.st.down=true; aimAt(s,p.worldX,p.worldY); });
   s.input.on('pointermove',p=>{ if(s.st.state==='aim') aimAt(s,p.worldX,p.worldY); });
   s.input.on('pointerup',()=>{ if(s.st.down){ s.st.down=false; shoot(s); } });
   ACTIVE=s;
   s.events.once('shutdown',()=>{
    s.input.removeAllListeners();
    if(ACTIVE===s) ACTIVE=null;
    s.st.state='idle';
   });
   s.time.delayedCall(250,()=>start(s));
  }
  update(){ drawAim(this); }
 };
}

/* Portada de minijuegos: arte pixel de la portería con balón animado. */
function goalArt(){
 let net='';
 for(let x=13;x<51;x+=4) net+='<rect x="'+x+'" y="8" width="1" height="18" fill="#fff" opacity=".28"/>';
 for(let y=12;y<26;y+=4) net+='<rect x="12" y="'+y+'" width="40" height="1" fill="#fff" opacity=".28"/>';
 let stripes='';
 for(let x=0;x<64;x+=8) stripes+='<rect x="'+x+'" y="0" width="8" height="5" fill="'+(x%16?'#f2f2f2':'#c8102e')+'"/>';
 return '<svg viewBox="0 0 64 40" shape-rendering="crispEdges" aria-hidden="true">'+
  '<rect width="64" height="40" fill="#34883b"/>'+
  stripes+
  '<rect x="12" y="8" width="40" height="18" fill="#0f2a12"/>'+net+
  '<rect x="10" y="6" width="2" height="21" fill="#fff"/><rect x="52" y="6" width="2" height="21" fill="#fff"/><rect x="10" y="6" width="44" height="2" fill="#fff"/>'+
  '<rect x="4" y="30" width="56" height="1" fill="#fff" opacity=".8"/>'+
  '<g class="jg-ball"><rect x="30" y="31" width="4" height="4" fill="#fff"/><rect x="31" y="32" width="2" height="2" fill="#111"/></g>'+
  '</svg>';
}

/* ---------- ranking: local y Firestore ---------- */
function localRank(){ try{ return JSON.parse(localStorage.getItem(LKEY)||'{}'); }catch(e){ return {}; } }
function saveLocal(mode,e){
 const r=localRank();
 r[mode]=(r[mode]||[]).concat(e).sort((a,b)=>b.score-a.score).slice(0,20);
 try{ localStorage.setItem(LKEY,JSON.stringify(r)); }catch(err){}
}
function fbInit(){
 if(!FB_CONFIG) return null;
 if(fbP) return fbP;
 fbP=(async()=>{
  await loadScript(CDN.fbApp); await loadScript(CDN.fbAuth); await loadScript(CDN.fbDb);
  if(!firebase.apps.length) firebase.initializeApp(FB_CONFIG);
  await firebase.auth().signInAnonymously();
  return firebase.firestore();
 })();
 return fbP;
}
async function fbSave(mode,e){
 const db=await fbInit();
 await db.collection('penaltis_'+mode).add({
  nick:e.nick,score:e.score,goals:e.goals,rival:e.rival,
  uid:firebase.auth().currentUser.uid,
  ts:firebase.firestore.FieldValue.serverTimestamp()
 });
}
async function fbTop(mode){
 const db=await fbInit();
 const snap=await db.collection('penaltis_'+mode).orderBy('score','desc').limit(20).get();
 return snap.docs.map(d=>d.data());
}

/* ---------- interfaz DOM ---------- */
function panel(name){
 const map={hub:'jgHub',menu:'jgMenu',game:'jgGame',end:'jgEnd',rank:'jgRankBox'};
 Object.values(map).forEach(id=>{ $(id).hidden=id!==map[name]; });
}
function setMode(m){
 lastMode=m;
 document.querySelectorAll('[data-jmode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.jmode===m)));
 $('jgDesc').textContent=MODE_TXT[m];
}
function hud(d){
 $('jgScore').textContent=d.score;
 $('jgInfo').textContent=d.mode==='tanda'
  ? 'Tiro '+Math.min(d.kicks+1,5)+'/5 · '+d.goals+' goles'
  : 'Racha '+d.streak+' · '+d.goals+' goles';
}
function endGame(r){
 LAST=r;
 panel('end');
 $('jgEndScore').textContent=r.score;
 $('jgEndInfo').textContent=(r.mode==='tanda'?'Tanda de 5':'Racha')+' · '+r.goals+' goles · vs '+r.rival;
 $('jgEndMsg').textContent='';
 $('jgSave').disabled=false;
 $('jgNick').value=localStorage.getItem('jgNick')||'';
}
function showMenu(){
 if(GAME) GAME.scene.stop('match');
 panel('menu');
}
async function play(){
 build();
 const rival=RIVALS.find(r=>r.id===$('jgRival').value)||RIVALS[0];
 const cfg={mode:lastMode,rival,onUpdate:hud,onEnd:endGame};
 panel('game');
 hud({score:0,kicks:0,goals:0,streak:0,mode:lastMode});
 try{ await ensurePhaser(); }
 catch(e){ panel('menu'); $('jgDesc').textContent='No se pudo cargar el juego. Revisa la conexión y vuelve a intentarlo.'; return; }
 if(!SceneCls) SceneCls=makeScene();
 PENDING=cfg;
 if(!GAME){
  GAME=new Phaser.Game({
   type:Phaser.AUTO,width:W,height:H,parent:'jgCanvas',backgroundColor:'#0a1f0d',
   pixelArt:true,audio:{noAudio:true},
   scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},
   scene:[SceneCls]
  });
 }else{
  GAME.scene.start('match',cfg);
 }
}
async function saveScore(){
 if(!LAST) return;
 const nick=$('jgNick').value.trim();
 if(!/^[\p{L}\p{N} _-]{3,14}$/u.test(nick)){ $('jgEndMsg').textContent='El apodo tiene de 3 a 14 letras o números.'; return; }
 localStorage.setItem('jgNick',nick);
 const e={nick,score:LAST.score,goals:LAST.goals,rival:LAST.rival,ts:Date.now()};
 saveLocal(LAST.mode,e);
 $('jgSave').disabled=true;
 if(!FB_CONFIG){ $('jgEndMsg').textContent='Puntuación guardada en este dispositivo.'; return; }
 try{
  await fbSave(LAST.mode,e);
  $('jgEndMsg').textContent='Puntuación enviada al ranking.';
 }catch(err){
  $('jgEndMsg').textContent='Guardada en este dispositivo. No se pudo enviar al ranking.';
  $('jgSave').disabled=false;
 }
}
async function showRank(m){
 if(m) rankMode=m;
 build();
 panel('rank');
 document.querySelectorAll('[data-rank]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.rank===rankMode)));
 const list=$('jgList');
 list.textContent='';
 const loading=document.createElement('li'); loading.textContent='Cargando…'; list.appendChild(loading);
 let rows;
 try{ rows=FB_CONFIG?await fbTop(rankMode):(localRank()[rankMode]||[]); }
 catch(e){ rows=localRank()[rankMode]||[]; }
 list.textContent='';
 if(!rows.length){ const li=document.createElement('li'); li.textContent='Aún no hay puntuaciones.'; list.appendChild(li); return; }
 rows.forEach((r,i)=>{
  const li=document.createElement('li');
  const p=document.createElement('span'); p.className='pos'; p.textContent=String(i+1);
  const n=document.createElement('span'); n.textContent=r.nick||'—';
  const sc=document.createElement('span'); sc.className='sc'; sc.textContent=String(r.score);
  li.append(p,n,sc); list.appendChild(li);
 });
}

/* Teclado (PC): flechas para apuntar, espacio o intro para tirar. */
function onKey(e){
 const s=ACTIVE; if(!s||!s.st||s.st.state!=='aim')return;
 const a=s.st.aim;
 const mv=(dc,dr)=>{ if(a.wide){ a.wide=false; a.col=1; a.row=1; } a.col=clamp(a.col+dc,0,2); a.row=clamp(a.row+dr,0,1); };
 if(e.key==='ArrowLeft'){ mv(-1,0); e.preventDefault(); }
 else if(e.key==='ArrowRight'){ mv(1,0); e.preventDefault(); }
 else if(e.key==='ArrowUp'){ mv(0,-1); e.preventDefault(); }
 else if(e.key==='ArrowDown'){ mv(0,1); e.preventDefault(); }
 else if(e.key===' '||e.key==='Enter'){ e.preventDefault(); shoot(s); }
}

function build(){
 if(built) return;
 window.addEventListener('keydown',onKey);
 const root=$('v-juegos'); if(!root) return;
 built=true;
 root.innerHTML=
 '<div class="jg">'+
  '<div id="jgHub">'+
   '<div class="jg-banner"><div class="jg-scan"></div>'+
    '<p class="jg-kicker">CASTAYCORAJESVQ · ARCADE</p>'+
    '<h2 class="jg-banner-t">MINI<br>JUEGOS</h2>'+
    '<p class="jg-press">▶ PRESS START</p>'+
   '</div>'+
   '<div class="jg-grid">'+
    '<button type="button" class="jg-card" data-game="penaltis">'+
     '<span class="jg-tag">NUEVO</span>'+
     '<span class="jg-art">'+goalArt()+'</span>'+
     '<span class="jg-card-t">PENALTIS</span>'+
     '<span class="jg-card-d">Tanda contra un portero rival. Encadena goles y sube al ranking.</span>'+
     '<span class="jg-btn-s">JUGAR ▶</span>'+
    '</button>'+
    '<div class="jg-card jg-locked" aria-hidden="true">'+
     '<span class="jg-art jg-q">?</span>'+
     '<span class="jg-card-t">PRÓXIMAMENTE</span>'+
     '<span class="jg-card-d">Nuevo minijuego en camino.</span>'+
    '</div>'+
   '</div>'+
  '</div>'+
  '<div class="jg-box" id="jgMenu">'+
   '<div class="jg-h"><h2 class="jg-title">PENALTIS</h2><p class="jg-sub">Tu tanda contra el portero del rival</p></div>'+
   '<span class="jg-lbl">Modo</span>'+
   '<div class="jg-seg" role="group" aria-label="Modo de juego">'+
    '<button type="button" data-jmode="tanda" aria-pressed="true">TANDA DE 5</button>'+
    '<button type="button" data-jmode="racha" aria-pressed="false">RACHA</button>'+
   '</div>'+
   '<p class="jg-desc" id="jgDesc"></p>'+
   '<label class="jg-lbl" for="jgRival">Rival</label>'+
   '<select class="jg-sel" id="jgRival"></select>'+
   '<button type="button" class="jg-btn" id="jgPlay">JUGAR</button>'+
   '<p class="jg-center"><button type="button" class="jg-link" id="jgRankBtn">Ver ranking</button></p>'+
   '<p class="jg-center"><button type="button" class="jg-link" id="jgHubBack">← Todos los juegos</button></p>'+
  '</div>'+
  '<div id="jgGame" hidden>'+
   '<div class="jg-hud"><span class="jg-score" id="jgScore">0</span><span class="jg-info" id="jgInfo"></span></div>'+
   '<div id="jgCanvas"></div>'+
   '<p class="jg-tip">Arrastra para apuntar y suelta para tirar. Soltar fuera de la portería es tiro fuera. En PC: flechas y espacio.</p>'+
   '<p class="jg-center"><button type="button" class="jg-link" id="jgExit">Salir al menú</button></p>'+
  '</div>'+
  '<div class="jg-box jg-end" id="jgEnd" hidden>'+
   '<p class="jg-sub">Resultado</p>'+
   '<div class="jg-big" id="jgEndScore">0</div>'+
   '<p class="jg-sub" id="jgEndInfo"></p>'+
   '<label class="jg-lbl" for="jgNick">Tu apodo</label>'+
   '<input class="jg-in" id="jgNick" maxlength="14" autocomplete="off" placeholder="3 a 14 caracteres">'+
   '<button type="button" class="jg-btn" id="jgSave">GUARDAR PUNTUACIÓN</button>'+
   '<button type="button" class="jg-btn alt" id="jgAgain">OTRA VEZ</button>'+
   '<p class="jg-center"><button type="button" class="jg-link" id="jgRank2">Ver ranking</button> <button type="button" class="jg-link" id="jgMenu2">Menú</button></p>'+
   '<p class="jg-msg" id="jgEndMsg"></p>'+
  '</div>'+
  '<div class="jg-box" id="jgRankBox" hidden>'+
   '<p class="jg-sub">Mejores puntuaciones</p>'+
   '<div class="jg-seg jg-tabs" role="group" aria-label="Ranking">'+
    '<button type="button" data-rank="tanda" aria-pressed="true">TANDA</button>'+
    '<button type="button" data-rank="racha" aria-pressed="false">RACHA</button>'+
   '</div>'+
   '<ol class="jg-list" id="jgList"></ol>'+
   '<p class="jg-center"><button type="button" class="jg-link" id="jgBack">Volver</button></p>'+
  '</div>'+
 '</div>';

 const sel=$('jgRival');
 RIVALS.forEach(r=>{ const o=document.createElement('option'); o.value=r.id; o.textContent=r.name; sel.appendChild(o); });
 sel.value=RIVALS[Math.floor(Math.random()*RIVALS.length)].id;
 $('jgNick').value=localStorage.getItem('jgNick')||'';
 setMode(lastMode);

 root.querySelectorAll('[data-jmode]').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.jmode)));
 root.querySelectorAll('[data-rank]').forEach(b=>b.addEventListener('click',()=>showRank(b.dataset.rank)));
 $('jgPlay').addEventListener('click',play);
 $('jgAgain').addEventListener('click',play);
 $('jgExit').addEventListener('click',showMenu);
 $('jgMenu2').addEventListener('click',showMenu);
 $('jgBack').addEventListener('click',showMenu);
 $('jgRankBtn').addEventListener('click',()=>showRank());
 $('jgRank2').addEventListener('click',()=>showRank());
 $('jgSave').addEventListener('click',saveScore);
 root.querySelectorAll('[data-game]').forEach(b=>b.addEventListener('click',()=>{ if(b.dataset.game==='penaltis') panel('menu'); }));
 $('jgHubBack').addEventListener('click',()=>panel('hub'));
}

let shownNow=false;
/* show() se llama también al recibir eventos de datos: si ya está visible, no reinicia la partida. */
function show(){
 if(window.CYC_PUB) return;
 build();
 if(!built||shownNow) return;
 shownNow=true;
 if(GAME) GAME.scene.stop('match');
 panel('hub');
}
function hide(){
 shownNow=false;
 if(GAME) GAME.scene.stop('match');
}

window.CYCJuego={show,hide};
if(location.hash==='#juegos') show();
})();
