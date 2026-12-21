/* castaycorajesvq · Penaltis. Pestaña solo visible en modo completo.
   Escena en Phaser 3 (CDN); menús, marcador y ranking en DOM. */
(function(){
'use strict';

/* Firebase (Firestore + acceso anónimo). */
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

/* Rivales: nivel 1 fácil, 3 difícil (afecta a sus porteros y a su puntería). */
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

/* Lienzo 240x320. Portería de frente, cámara detrás del lanzador. */
const W=240,H=320;
const GX0=60,GX1=180,GY0=92,GY1=140;
const CELLW=40,CELLH=24;
const KX=120,KY=GY1,SHX=120,SHY=238;
const SPOT={x:120,y:230};
const KICK_T=1800;                       /* ms de margen para elegir la parada */
const GOAL_PTS=[0,100,150,200];
const SAVE_LOW=[0,.8,.85,.9],SAVE_HIGH=[0,.25,.35,.45];
const CPU_WIDE=[0,.15,.10,.06];
const PLAYER_KEEP_LVL=2;
const MODE_TXT={
 tanda:'Tanda completa: tiras cinco penaltis y paras otros cinco. Si empatáis, muerte súbita.',
 racha:'Sigue tirando hasta fallar. Cada gol seguido suma más.'
};
const LKEY='jgRank2';
const KIT_KEEP_ME={shirt:0xffd400,shade:0xc9a000,short:0x1c1c1c,sock:0x111111};
const KIT_SHOOT_ME={shirt:0xc8102e,stripe:0xffffff,short:0xffffff,sock:0xc8102e};
const C={sk:0xf1c27d,hair:0x3b2412,shoe:0x0d0d0d,glove:0xf5f5f5,dark:0x111111};

const hx=c=>parseInt(c.slice(1),16);
const sh=(n,f=.7)=>(Math.round(((n>>16)&255)*f)<<16)|(Math.round(((n>>8)&255)*f)<<8)|Math.round((n&255)*f);
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const cellX=c=>GX0+CELLW/2+CELLW*c;
const cellY=r=>GY0+CELLH/2+CELLH*r;
const saveP=(lvl,row)=>row===1?SAVE_LOW[lvl]:SAVE_HIGH[lvl];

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

/* ---------- sonido 8 bits (sin archivos) ---------- */
let AC=null;
function sfx(k){
 try{
  AC=AC||new (window.AudioContext||window.webkitAudioContext)();
  if(AC.state==='suspended')AC.resume();
  const seq={
   kick:[[220,.05,'square'],[110,.09,'square']],
   pick:[[660,.05,'square']],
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

/* ---------- dibujo: sprites con contorno ---------- */
function paint(g,rects){
 g.fillStyle(0x0a0a10);
 for(const r of rects) g.fillRect(r[0]-1,r[1]-1,r[2]+2,r[3]+2);
 for(const r of rects){ g.fillStyle(r[4]); g.fillRect(r[0],r[1],r[2],r[3]); }
}
const mirror=rs=>rs.map(r=>[-(r[0]+r[2]),r[1],r[2],r[3],r[4]]);

/* Portero de frente (pose de pie, arriba con los brazos, y lanzamiento lateral). */
function keeperRects(pose,k){
 if(pose==='diveL'||pose==='diveR'){
  const D=[], a=(x,y,w,h,c)=>D.push([x,y,w,h,c]);
  a(4,-7,12,6,k.sock); a(15,-6,3,4,C.shoe);
  a(-6,-11,11,12,k.short);
  a(-20,-11,15,12,k.shirt); a(-20,-4,15,2,k.shade);
  a(-28,-12,8,9,C.sk); a(-28,-12,8,3,C.hair); a(-25,-8,1,2,C.dark);
  a(-40,-18,18,4,k.shirt); a(-46,-20,6,7,C.glove);
  a(-30,-7,10,3,k.shirt); a(-34,-8,4,5,C.glove);
  return pose==='diveL'?D:mirror(D);
 }
 const A=[], add=(x,y,w,h,c)=>A.push([x,y,w,h,c]);
 add(-4,-40,8,9,C.sk); add(-4,-40,8,3,C.hair);
 add(-2,-33,1,2,C.dark); add(1,-33,1,2,C.dark);
 add(-7,-31,14,15,k.shirt); add(-7,-18,14,2,k.shade);
 if(pose==='up'){
  add(-11,-47,4,17,k.shirt); add(7,-47,4,17,k.shirt);
  add(-12,-51,5,5,C.glove); add(7,-51,5,5,C.glove);
 }else{
  add(-11,-30,4,13,k.shirt); add(7,-30,4,13,k.shirt);
  add(-12,-18,5,6,C.glove); add(7,-18,5,6,C.glove);
 }
 add(-7,-16,14,8,k.short);
 add(-6,-8,5,7,k.sock); add(1,-8,5,7,k.sock);
 add(-7,-1,6,2,C.shoe); add(1,-1,6,2,C.shoe);
 return A;
}

/* Lanzador de espaldas: camiseta con franjas, dorsal visto desde atrás. */
function shooterRects(k){
 const r=[], A=(x,y,w,h,c)=>r.push([x,y,w,h,c]);
 A(-4,-46,8,9,C.hair);
 A(-2,-37,4,2,C.sk);
 A(-7,-37,14,16,k.shirt);
 [-5,-1,3].forEach(x=>A(x,-36,2,14,k.stripe));
 A(-11,-36,4,13,k.shirt); A(7,-36,4,13,k.shirt);
 A(-11,-24,4,3,C.sk); A(7,-24,4,3,C.sk);
 A(-7,-21,14,9,k.short);
 A(-6,-12,5,8,k.sock); A(1,-12,5,8,k.sock);
 A(-6,-4,6,4,C.shoe); A(1,-4,6,4,C.shoe);
 return r;
}

function actor(s,x,y){
 const c=s.add.container(x,y), shd=s.add.graphics(), g=s.add.graphics();
 c.add(shd); c.add(g); c.sh=shd; c.g=g;
 return c;
}
function drawActor(a,rects,shadowW){
 a.sh.clear().fillStyle(0x000000,.3).fillEllipse(0,1,shadowW||26,6);
 a.g.clear(); paint(a.g,rects);
}
function ballSprite(s){
 const c=s.add.container(SPOT.x,SPOT.y), g=s.add.graphics();
 g.fillStyle(0x0a0a10).fillCircle(0,0,3.6);
 g.fillStyle(0xffffff).fillCircle(0,0,2.8);
 g.fillStyle(0x111111).fillRect(-1,-1,2,2);
 c.add(g);
 return c;
}

/* Fondo: grada con público, paneles, campo en bandas y líneas del área. */
function stadium(s){
 const g=s.add.graphics();
 const band=[0x3a0a14,0x2a2a3a,0x4a1020,0x1d1d2b];
 for(let y=0;y<56;y+=4) for(let x=0;x<W;x+=4){ g.fillStyle(band[((x>>2)+(y>>2))%band.length]); g.fillRect(x,y,4,4); }
 const pal=[0xc8102e,0xffffff,0xf2c500,0x8ec5ea,0xc68642,0x111111,0xf1c27d];
 for(let i=0;i<300;i++){ g.fillStyle(pal[(Math.random()*pal.length)|0]); g.fillRect((Math.random()*W)|0,(Math.random()*50)|0,2,2); }
 for(let x=0;x<W;x+=24){ g.fillStyle(x%48?0xffffff:0xc8102e); g.fillRect(x,56,24,10); }
 g.fillStyle(0xf2c500).fillRect(0,66,W,2);
 let y=68,i=0;
 while(y<H){ const h=8+i*2; g.fillStyle(i%2?0x2d7a33:0x34883b).fillRect(0,y,W,h); y+=h; i++; }
 const l=s.add.graphics();
 l.lineStyle(2,0xffffff,.9);
 l.lineBetween(0,GY1,W,GY1); l.lineBetween(12,GY1,12,262); l.lineBetween(W-12,GY1,W-12,262); l.lineBetween(12,262,W-12,262);
 l.fillStyle(0xffffff).fillCircle(SPOT.x,SPOT.y,2);
}
/* Red de la portería con diagonales (en perspectiva) y marco blanco. */
function goal(s){
 const m=s.make.graphics({x:0,y:0,add:false});
 m.fillStyle(0xffffff).fillRect(GX0,GY0,GX1-GX0,GY1-GY0);
 const net=s.add.graphics().setDepth(1);
 net.fillStyle(0x0c2412).fillRect(GX0,GY0,GX1-GX0,GY1-GY0);
 net.lineStyle(1,0xffffff,.22);
 const dy=GY1-GY0;
 for(let x=GX0-dy;x<GX1;x+=6) net.lineBetween(x,GY0,x+dy,GY1);
 for(let x=GX0;x<GX1+dy;x+=6) net.lineBetween(x,GY0,x-dy,GY1);
 net.setMask(m.createGeometryMask());
 const fr=s.add.graphics().setDepth(2);
 fr.fillStyle(0xffffff).fillRect(GX0-4,GY0-4,4,GY1-GY0+4).fillRect(GX1,GY0-4,4,GY1-GY0+4).fillRect(GX0-4,GY0-4,GX1-GX0+8,4);
 fr.fillStyle(0x9aa0a6).fillRect(GX0,GY0,GX1-GX0,2);
 return net;
}

/* ---------- lógica de tiro ---------- */
function targetOf(a){
 return a.wide?{x:a.x,y:a.y}:{x:cellX(a.col),y:cellY(a.row)};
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
  a.wide=false; a.col=Math.floor((x-GX0)/CELLW); a.row=y<GY0+CELLH?0:1;
 }else{
  a.wide=true; a.x=clamp(x,1,W-1); a.y=clamp(y,1,H-1);
 }
}
function drawAim(s){
 const g=s.ret; g.clear();
 const st=s.st; if(!st) return;
 const cpuPick=st.phase==='cpu'&&!st.commit;
 if(st.phase!=='me'&&!cpuPick) return;
 const a=st.aim, t=targetOf(a), p=.6+.4*Math.sin(s.time.now/110);
 const col=st.phase==='me'?0xffd400:0x7cf7ff;
 g.lineStyle(1,col,p);
 if(!a.wide) g.strokeRect(GX0+CELLW*a.col+2,GY0+CELLH*a.row+2,CELLW-4,CELLH-4);
 else g.strokeRect(t.x-4,t.y-4,8,8);
 g.fillStyle(col,p).fillRect(t.x-1,t.y-1,2,2);
}
function drawBar(s){
 const g=s.bar; g.clear();
 const st=s.st; if(!st||st.phase!=='cpu'||st.commit) return;
 const k=clamp(1-(s.time.now-st.t0)/KICK_T,0,1);
 g.fillStyle(0x000000,.6).fillRect(56,296,128,10);
 g.fillStyle(0xffd400).fillRect(60,299,120*k,4);
}

function emit(s,msg){
 const st=s.st;
 s.cfg.onUpdate({mode:s.cfg.mode,score:st.score,goals:st.myGoals,streak:st.streak,
  me:st.me,them:st.them,myGoals:st.myGoals,cpuGoals:st.cpuGoals,msg:msg||''});
}
function say(s,txt,col){
 s.tweens.killTweensOf(s.msg);
 s.msg.setText(txt).setColor(col).setAlpha(1).setScale(1.4);
 s.tweens.add({targets:s.msg,scale:1,duration:180,ease:'Back.Out'});
 s.tweens.add({targets:s.msg,alpha:0,duration:250,delay:750});
}
function tip(t){ const el=$('jgTip'); if(el) el.textContent=t; }
function resetBall(s){ s.ball.setPosition(SPOT.x,SPOT.y).setScale(1).setAlpha(1); }

/* Pone cada equipo en su sitio: "me" = tú tiras; "cpu" = tú paras. */
function setKit(s,who){
 const r=s.cfg.rival, rc=hx(r.c);
 const rk={shirt:rc,shade:sh(rc),short:0x1c1c1c,sock:0x111111};
 const rs={shirt:rc,stripe:0xffffff,short:0x1c1c1c,sock:rc};
 if(who==='me'){ s.keeperKit=rk; drawActor(s.keeper,keeperRects('stand',rk)); drawActor(s.shooter,shooterRects(KIT_SHOOT_ME),30); }
 else{ s.keeperKit=KIT_KEEP_ME; drawActor(s.keeper,keeperRects('stand',KIT_KEEP_ME)); drawActor(s.shooter,shooterRects(rs),30); }
 s.keeper.setPosition(KX,KY); s.shooter.setPosition(SHX,SHY);
}
/* Mueve al portero hacia una zona con la pose adecuada. */
function keeperMove(s,col,row){
 const pose=col===0?'diveL':col===2?'diveR':(row===0?'up':'stand');
 drawActor(s.keeper,keeperRects(pose,s.keeperKit),pose.startsWith('dive')?30:26);
 s.tweens.add({targets:s.keeper,x:cellX(col),y:KY,duration:200,ease:'Quad.easeOut'});
}

function startMe(s){
 const st=s.st; st.phase='me'; st.commit=false; st.choice=null;
 st.aim={wide:false,col:1,row:1,x:W/2,y:110};
 setKit(s,'me'); resetBall(s);
 say(s,'TU TIRO','#ffd400');
 tip('Arrastra para apuntar y suelta para tirar.');
 emit(s,'Tu tiro');
}
function startCpu(s){
 const st=s.st; st.phase='cpu'; st.commit=false; st.choice=null; st.t0=s.time.now;
 st.aim={wide:false,col:1,row:1,x:W/2,y:110};
 setKit(s,'cpu'); resetBall(s);
 say(s,'¡ELIGE TU PARADA!','#7cf7ff');
 tip('Arrastra a la zona y suelta. Si no eliges, te quedas en el centro.');
 s.tweens.add({targets:s.shooter,y:SHY-8,duration:KICK_T*.8,ease:'Sine.easeIn'});
 s.time.delayedCall(KICK_T,()=>cpuShoot(s));
 emit(s,'Turno del rival');
}
function commitDive(s){
 const st=s.st; if(st.phase!=='cpu'||st.commit) return;
 st.commit=true;
 const a=st.aim, col=a.wide?1:a.col, row=a.wide?1:a.row;
 st.choice={col,row};
 keeperMove(s,col,row);
 sfx('pick');
 tip('¡Te has lanzado!');
}

function shootMe(s){
 const st=s.st; if(st.phase!=='me') return;
 st.phase='busy'; st.down=false;
 const a={...st.aim}, t=targetOf(a), lvl=levelFor(s), guess=keeperGuess(st,lvl);
 const saved=!a.wide && guess===a.col && Math.random()<saveP(lvl,a.row);
 const res=a.wide?'miss':saved?'save':'goal';
 st.last=a.wide?-1:a.col;
 tip('');
 sfx('kick');
 s.tweens.add({targets:s.shooter,x:SHX+3,duration:150,yoyo:true});
 keeperMove(s,guess,saved?a.row:1);
 flight(s,t,a.wide,saved,()=>conclude(s,'me',res));
}
function cpuShoot(s){
 const st=s.st; if(st.phase!=='cpu') return;
 st.phase='busy'; tip('');
 const lvl=s.cfg.rival.lvl;
 const wide=Math.random()<CPU_WIDE[lvl];
 const a=wide
  ? {wide:true,x:Math.random()<.5?GX0-14:GX1+14,y:GY0+8+Math.random()*30}
  : {wide:false,col:Math.floor(Math.random()*3),row:(lvl>=2&&Math.random()<.6)?(Math.random()<.5?0:1):Math.floor(Math.random()*2)};
 const t=targetOf(a);
 const ch=st.choice||{col:1,row:1};
 let saved=false;
 if(!wide){
  if(a.col===ch.col) saved=Math.random()<saveP(PLAYER_KEEP_LVL,a.row)*(st.commit?1:.5);
  else if(Math.abs(a.col-ch.col)===1&&a.row===1) saved=Math.random()<.12;
 }
 const res=wide?'miss':saved?'save':'goal';
 sfx('kick');
 if(saved && !wide && a.col!==ch.col) keeperMove(s,a.col,a.row);
 flight(s,t,wide,saved,()=>conclude(s,'cpu',res));
}
function flight(s,t,wide,saved,done){
 if(wide){
  s.tweens.add({targets:s.ball,x:t.x,y:t.y,scale:.6,duration:420,ease:'Sine.easeOut',onComplete:done});
 }else if(saved){
  s.tweens.add({targets:s.ball,x:t.x,y:t.y,scale:.8,duration:240,ease:'Sine.easeIn',
   onComplete:()=>s.tweens.add({targets:s.ball,x:t.x+(t.x<W/2?16:-16),y:t.y+20,duration:260,ease:'Quad.easeOut',onComplete:done})});
 }else{
  s.tweens.add({targets:s.ball,x:t.x,y:t.y,scale:.7,duration:320,ease:'Sine.easeOut',onComplete:done});
 }
}

function decided(st){
 const meTaken=Math.ceil(st.n/2), cpuTaken=Math.floor(st.n/2);
 if(st.n<=10){
  const meRem=5-meTaken, cpuRem=5-cpuTaken;
  if(st.myGoals>st.cpuGoals+cpuRem||st.cpuGoals>st.myGoals+meRem) return true;
  if(st.n===10) return st.myGoals!==st.cpuGoals;
  return false;
 }
 return st.n%2===0 && st.myGoals!==st.cpuGoals;
}
function nextTurn(s){
 if(s.cfg.mode==='racha'||s.st.n%2===0) startMe(s); else startCpu(s);
}
/* who: 'me' = tu tiro; 'cpu' = tu parada o su gol */
function conclude(s,who,res){
 const st=s.st, racha=s.cfg.mode==='racha';
 let msg,col;
 if(who==='me'){
  st.me.push(res==='goal'?'g':'x');
  if(res==='goal'){
   const lv=levelFor(s);
   st.myGoals++; st.streak++;
   if(racha) st.score+=GOAL_PTS[lv]+20*(st.streak-1);
   msg='GOOOL!'; col='#ffd400'; sfx('goal'); s.cameras.main.flash(160,255,220,80);
  }else if(res==='save'){ msg='PARADO'; col='#7cf7ff'; sfx('save'); }
  else { msg='FUERA'; col='#ff6b6b'; sfx('miss'); }
 }else{
  st.them.push(res==='goal'?'g':'x');
  if(res==='goal'){ st.cpuGoals++; msg='GOL RIVAL'; col='#ff6b6b'; sfx('save'); s.cameras.main.shake(200,.008); }
  else if(res==='save'){ st.saves++; msg='¡PARADÓN!'; col='#7cf7ff'; sfx('goal'); s.cameras.main.shake(120,.004); }
  else { msg='FALLA'; col='#7cf7ff'; sfx('miss'); }
 }
 st.n++;
 say(s,msg,col);
 emit(s,msg);
 const over=racha?res!=='goal':decided(st);
 s.time.delayedCall(1100,()=>{ if(over) finish(s); else nextTurn(s); });
}
function finish(s){
 const st=s.st, racha=s.cfg.mode==='racha';
 st.phase='over';
 let result;
 if(racha){ result='Racha · '+st.myGoals+' goles'; }
 else{
  const won=st.myGoals>st.cpuGoals;
  st.score=st.myGoals*100+st.saves*150+(won?300:0);
  result=(won?'VICTORIA ':'DERROTA ')+st.myGoals+'-'+st.cpuGoals;
 }
 emit(s,racha?'':result);
 s.cfg.onEnd({score:st.score,goals:st.myGoals,mode:s.cfg.mode,rival:s.cfg.rival.name,result,saves:st.saves});
}

/* ---------- escena Phaser ---------- */
function makeScene(){
 return class Match extends Phaser.Scene{
  constructor(){ super('match'); }
  init(d){ this.cfg=(d&&d.rival)?d:PENDING; }
  create(){
   const s=this;
   stadium(s);
   goal(s);
   s.keeper=actor(s,KX,KY).setDepth(3);
   s.shooter=actor(s,SHX,SHY).setDepth(2);
   s.ball=ballSprite(s).setDepth(6);
   s.ret=s.add.graphics().setDepth(7);
   s.bar=s.add.graphics().setDepth(8);
   s.msg=s.add.text(W/2,170,'',{fontFamily:"'Press Start 2P', monospace",fontSize:'9px',color:'#ffd400',stroke:'#000',strokeThickness:4,align:'center'}).setOrigin(.5).setDepth(9).setAlpha(0);
   s.st={phase:'idle',n:0,me:[],them:[],myGoals:0,cpuGoals:0,saves:0,streak:0,score:0,last:-1,down:false,commit:false,choice:null,t0:0,
         aim:{wide:false,col:1,row:1,x:W/2,y:110}};
   s.input.on('pointerdown',p=>{ const ph=s.st.phase; if(ph!=='me'&&ph!=='cpu')return; s.st.down=true; aimAt(s,p.worldX,p.worldY); });
   s.input.on('pointermove',p=>{ const st=s.st; if(st.phase==='me'||(st.phase==='cpu'&&!st.commit)) aimAt(s,p.worldX,p.worldY); });
   s.input.on('pointerup',()=>{
    const st=s.st; if(!st.down) return; st.down=false;
    if(st.phase==='me') shootMe(s); else if(st.phase==='cpu') commitDive(s);
   });
   ACTIVE=s;
   s.events.once('shutdown',()=>{ s.input.removeAllListeners(); if(ACTIVE===s) ACTIVE=null; s.st.phase='idle'; });
   s.time.delayedCall(250,()=>startMe(s));
  }
  update(){ drawAim(this); drawBar(this); }
 };
}

/* Teclado (PC): flechas para apuntar, espacio o intro para tirar o parar. */
function onKey(e){
 const s=ACTIVE; if(!s||!s.st) return;
 const st=s.st, ph=st.phase; if(ph!=='me'&&ph!=='cpu') return;
 const a=st.aim;
 const mv=(dc,dr)=>{ if(a.wide){ a.wide=false; a.col=1; a.row=1; } a.col=clamp(a.col+dc,0,2); a.row=clamp(a.row+dr,0,1); };
 const free=!(ph==='cpu'&&st.commit);
 if(e.key==='ArrowLeft'){ if(free) mv(-1,0); e.preventDefault(); }
 else if(e.key==='ArrowRight'){ if(free) mv(1,0); e.preventDefault(); }
 else if(e.key==='ArrowUp'){ if(free) mv(0,-1); e.preventDefault(); }
 else if(e.key==='ArrowDown'){ if(free) mv(0,1); e.preventDefault(); }
 else if(e.key===' '||e.key==='Enter'){ e.preventDefault(); if(ph==='me') shootMe(s); else commitDive(s); }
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
function dots(id,arr){
 const el=$(id); el.textContent='';
 const n=Math.max(5,arr.length);
 for(let i=0;i<n;i++){ const sp=document.createElement('span'); sp.className='jg-dot '+(arr[i]||''); el.appendChild(sp); }
}
function hud(d){
 $('jgScore').textContent=d.score;
 const tanda=d.mode==='tanda';
 $('jgBoard').hidden=!tanda;
 if(tanda){
  $('jgInfo').textContent=d.msg||'';
  dots('jgDotsMe',d.me); dots('jgDotsCpu',d.them);
  $('jgScMe').textContent=d.myGoals; $('jgScCpu').textContent=d.cpuGoals;
 }else{
  $('jgInfo').textContent='Racha '+d.streak+' · '+d.goals+' goles';
 }
}
function endGame(r){
 LAST=r;
 panel('end');
 $('jgEndScore').textContent=r.score;
 $('jgEndInfo').textContent=r.mode==='tanda'
  ? r.result+' · '+r.saves+' paradas · vs '+r.rival
  : 'Racha · '+r.goals+' goles';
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
 $('jgNameCpu').textContent=rival.name.toUpperCase();
 panel('game');
 hud({mode:lastMode,score:0,me:[],them:[],myGoals:0,cpuGoals:0,goals:0,streak:0,msg:''});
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

/* Handlers de teclado: solo actúan con la escena de penaltis activa. */
window.addEventListener('keydown',onKey);

function build(){
 if(built) return;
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
     '<span class="jg-card-d">Tanda completa contra un portero rival: tiras y paras. Encadena goles y sube al ranking.</span>'+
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
    '<button type="button" data-jmode="tanda" aria-pressed="true">TANDA COMPLETA</button>'+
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
   '<div class="jg-board" id="jgBoard" hidden>'+
    '<div class="jg-row"><span class="jg-name">TÚ</span><span class="jg-dots" id="jgDotsMe"></span><span class="jg-sc" id="jgScMe">0</span></div>'+
    '<div class="jg-row"><span class="jg-name" id="jgNameCpu">RIVAL</span><span class="jg-dots" id="jgDotsCpu"></span><span class="jg-sc" id="jgScCpu">0</span></div>'+
   '</div>'+
   '<div id="jgCanvas"></div>'+
   '<p class="jg-tip" id="jgTip"></p>'+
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
 root.querySelectorAll('[data-game]').forEach(b=>b.addEventListener('click',()=>{ if(b.dataset.game==='penaltis') panel('menu'); }));
 $('jgPlay').addEventListener('click',play);
 $('jgAgain').addEventListener('click',play);
 $('jgExit').addEventListener('click',showMenu);
 $('jgMenu2').addEventListener('click',showMenu);
 $('jgBack').addEventListener('click',showMenu);
 $('jgHubBack').addEventListener('click',()=>panel('hub'));
 $('jgRankBtn').addEventListener('click',()=>showRank());
 $('jgRank2').addEventListener('click',()=>showRank());
 $('jgSave').addEventListener('click',saveScore);
}

/* La ruta de la app llama a show() también con eventos de datos: si ya está visible, no reinicia. */
let shownNow=false;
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
