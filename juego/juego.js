/* castaycorajesvq · Penaltis. Pestaña solo visible en modo completo.
   Escena en Phaser 3 (CDN) con dibujo vectorial; menús, marcador y ranking en DOM. */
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

/* Rivales de LaLiga con su nombre oficial. Nivel 1 fácil, 3 difícil. */
const RIVALS=[
 {id:'rma',name:'Real Madrid C.F.',lvl:3,c:'#f5f5f5'},
 {id:'fcb',name:'FC Barcelona',lvl:3,c:'#a50044'},
 {id:'atm',name:'Club Atlético de Madrid',lvl:3,c:'#c8102e'},
 {id:'rbb',name:'Real Betis Balompié',lvl:2,c:'#0b8f4d'},
 {id:'vil',name:'Villarreal CF',lvl:2,c:'#f2c500'},
 {id:'ath',name:'Athletic Club',lvl:2,c:'#b3122e'},
 {id:'val',name:'Valencia CF',lvl:2,c:'#f58220'},
 {id:'get',name:'Getafe CF',lvl:1,c:'#0055a4'},
 {id:'cel',name:'RC Celta de Vigo',lvl:1,c:'#8ec5ea'},
 {id:'osa',name:'CA Osasuna',lvl:1,c:'#b5121b'}
];
const SEVILLA='Sevilla FC';

/* Lienzo 360x480 (3:4). */
const W=360,H=480;
const GX0=90,GX1=270,GY0=138,GY1=210;
const CELLW=60,CELLH=36;
const KX=180,KY=GY1,SHX=180,SHY=358;
const SPOT={x:180,y:345};
const KICK_T=1800;
const GOAL_PTS=[0,100,150,200];
const SAVE_LOW=[0,.8,.85,.9],SAVE_HIGH=[0,.25,.35,.45];
const CPU_WIDE=[0,.15,.10,.06];
const PLAYER_KEEP_LVL=2;
const MODE_TXT={
 tanda:'Tanda completa: el Sevilla FC tira cinco penaltis y para otros cinco. Si empatan, muerte súbita.',
 racha:'Sigue tirando hasta fallar. Cada gol seguido suma más.'
};
const LKEY='jgRank2';
const KIT_KEEP_ME={shirt:0xffd400,shade:0xc9a000,light:0xfff27a,short:0x1c1c1c,sock:0x111111};
const KIT_SHOOT_ME={shirt:0xc8102e,stripe:0xffffff,short:0xffffff,sock:0xc8102e};
const C_SK=0xf1c27d, C_HAIR=0x3b2412, C_SHOE=0x0d0d0d, C_GLOVE=0xf5f5f5, C_DARK=0x111111, OUT=0x0b0b14;
const U=1.5;

const hx=c=>parseInt(c.slice(1),16);
const shade=(n,f=.7)=>(Math.round(((n>>16)&255)*f)<<16)|(Math.round(((n>>8)&255)*f)<<8)|Math.round((n&255)*f);
const lighten=(n,f=1.35)=>(Math.min(255,Math.round(((n>>16)&255)*f))<<16)|(Math.min(255,Math.round(((n>>8)&255)*f))<<8)|Math.min(255,Math.round((n&255)*f));
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const cellX=c=>GX0+CELLW/2+CELLW*c;
const cellY=r=>GY0+CELLH/2+CELLH*r;
const saveP=(lvl,row)=>row===1?SAVE_LOW[lvl]:SAVE_HIGH[lvl];
const rng=seed=>{ let n=seed; return ()=>{ n=(n*16807)%2147483647; return (n-1)/2147483646; }; };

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

/* ---------- dibujo vectorial: formas con contorno y sombreado ---------- */
/* Formas en unidades de diseño; se escalan con U. r = rectángulo, c = círculo, e = elipse (centro). */
const R=(x,y,w,h,r,c,o=true)=>({t:'r',x,y,w,h,r:r||0,c,o});
const C=(x,y,r,c,o=true)=>({t:'c',x,y,r,c,o});
const E=(x,y,w,h,c,a=1,o=true)=>({t:'e',x,y,w,h,c,a,o});
const mirrorS=L=>L.map(s=>{ const m={...s}; if(s.t==='r') m.x=-(s.x+s.w); else m.x=-s.x; return m; });
function drawShape(g,sp,outline){
 const e=outline?1.4*U:0;
 g.fillStyle(outline?OUT:sp.c, outline?1:(sp.a??1));
 if(sp.t==='r') g.fillRoundedRect(sp.x*U-e,sp.y*U-e,sp.w*U+2*e,sp.h*U+2*e,Math.max(0,sp.r*U+e));
 else if(sp.t==='c') g.fillCircle(sp.x*U,sp.y*U,sp.r*U+e);
 else g.fillEllipse(sp.x*U,sp.y*U,sp.w*U+2*e,sp.h*U+2*e);
}
function paintShapes(g,L){
 for(const s of L) if(s.o) drawShape(g,s,true);
 for(const s of L) drawShape(g,s,false);
}

/* Portero de frente. Poses: stand (de pie), up (brazos arriba), diveL/diveR (lanzamiento). */
function keeperShapes(pose,k){
 if(pose==='diveL'||pose==='diveR'){
  const D=[];
  D.push(R(-6,-13,12,13,3,k.short));
  D.push(R(-22,-13,18,14,4,k.shirt)); D.push(R(-22,-5,18,3,1,k.shade));
  D.push(C(-29,-12,6,C_SK)); D.push(E(-30,-17,13,7,C_HAIR));
  D.push(R(-42,-22,22,5,2.5,k.shirt)); D.push(C(-45,-21,4.5,C_GLOVE));
  D.push(R(-34,-10,12,5,2.5,k.shirt)); D.push(C(-37,-7,4,C_GLOVE));
  D.push(R(5,-8,14,6,3,k.sock)); D.push(R(17,-8,5,8,2,C_SHOE));
  return pose==='diveL'?D:mirrorS(D);
 }
 const L=[];
 L.push(R(-2,-32,4,4,1,C_SK,false));
 L.push(C(0,-37,5.5,C_SK));
 L.push(E(0,-41.5,11,6,C_HAIR));
 L.push(C(-2,-36.5,.9,C_DARK,false)); L.push(C(2,-36.5,.9,C_DARK,false));
 L.push(R(-7,-30,14,17,4,k.shirt));
 L.push(R(-7,-16,14,3,1,k.shade));
 L.push(R(-5,-29,3,10,1.5,k.light));
 if(pose==='up'){
  L.push(R(-12,-50,5,23,2.5,k.shirt)); L.push(R(7,-50,5,23,2.5,k.shirt));
  L.push(C(-9.5,-52,4.5,C_GLOVE)); L.push(C(9.5,-52,4.5,C_GLOVE));
 }else{
  L.push(R(-12,-29,5,15,2.5,k.shirt)); L.push(R(7,-29,5,15,2.5,k.shirt));
  L.push(C(-9.5,-12,4,C_GLOVE)); L.push(C(9.5,-12,4,C_GLOVE));
 }
 L.push(R(-7,-14,14,9,2,k.short));
 L.push(R(-6,-6,5,8,2,k.sock)); L.push(R(1,-6,5,8,2,k.sock));
 L.push(R(-7,1,7,3,1.5,C_SHOE)); L.push(R(0,1,7,3,1.5,C_SHOE));
 return L;
}

/* Lanzador de espaldas: camiseta con franjas y dorsal visto desde atrás. */
function shooterShapes(k){
 const L=[];
 L.push(R(-6,-12,5,11,2,k.sock)); L.push(R(1,-12,5,11,2,k.sock));
 L.push(R(-7,-2,7,4,2,C_SHOE)); L.push(R(0,-2,7,4,2,C_SHOE));
 L.push(R(-8,-22,16,11,3,k.short));
 L.push(R(-8,-40,16,20,4,k.shirt));
 [-5,-0.5,4].forEach(x=>L.push(R(x,-39,2.6,18,1,k.stripe)));
 L.push(R(-3,-43,6,4,2,C_SK));
 L.push(C(-6.5,-46,1.8,C_SK)); L.push(C(6.5,-46,1.8,C_SK));
 L.push(C(0,-49,6.5,C_HAIR));
 L.push(R(-13,-38,5,17,2.5,k.shirt)); L.push(R(8,-38,5,17,2.5,k.shirt));
 L.push(C(-10.5,-19,3,C_SK)); L.push(C(10.5,-19,3,C_SK));
 return L;
}

function actor(s,x,y){
 const c=s.add.container(x,y), shd=s.add.graphics(), g=s.add.graphics();
 c.add(shd); c.add(g); c.sh=shd; c.g=g;
 return c;
}
function drawActor(a,L,shadowW){
 a.sh.clear().fillStyle(0x000000,.28).fillEllipse(0,U*1,U*(shadowW||26),U*7);
 a.g.clear(); paintShapes(a.g,L);
}
function pentagon(g,cx,cy,r,rot){
 const pts=[];
 for(let i=0;i<5;i++){ const a=rot+i*Math.PI*2/5-Math.PI/2; pts.push({x:cx+Math.cos(a)*r,y:cy+Math.sin(a)*r}); }
 g.fillPoints(pts,true);
}
function ballSprite(s){
 const c=s.add.container(SPOT.x,SPOT.y), g=s.add.graphics();
 g.fillStyle(0x000000,.3).fillEllipse(0,U*6,U*11,U*3);
 g.fillStyle(OUT).fillCircle(0,0,U*5.4);
 g.fillStyle(0xffffff).fillCircle(0,0,U*4.8);
 g.fillStyle(0x151515);
 pentagon(g,0,0,U*1.7,0);
 pentagon(g,U*4.6*0.9,0,U*1.1,0.3);
 pentagon(g,-U*4.6*0.9,0,U*1.1,0.9);
 pentagon(g,0,U*4.6*0.9,U*1.1,1.4);
 pentagon(g,0,-U*4.6*0.9,U*1.1,2.2);
 c.add(g);
 return c;
}

/* Fondo: grada con público, banderas, paneles y campo en bandas. */
function stadium(s){
 const g=s.add.graphics(), rnd=rng(7);
 for(let i=0;i<26;i++) g.fillStyle(shade(0x2a0a18,1+i*0.02)).fillRect(0,i*4,W,4);
 const pal=[0xc8102e,0xffffff,0xf2c500,0x8ec5ea,0xc68642,0x2a2a2a,0xf1c27d,0x5a1a2a];
 for(let row=0;row<24;row++) for(let x=0;x<W;x+=7){
  if(rnd()<.85){ g.fillStyle(pal[(rnd()*pal.length)|0],.95); g.fillCircle(x+rnd()*4,row*4+2+rnd()*2,1.6+rnd()*0.9); }
 }
 for(const fx of [34,300]){
  g.fillStyle(0x222222).fillRect(fx,14,2,70);
  g.fillStyle(0xc8102e).fillTriangle(fx+2,14,fx+24,22,fx+2,30);
  g.fillStyle(0xffffff).fillTriangle(fx+2,30,fx+20,36,fx+2,42);
 }
 for(let x=0;x<W;x+=40){ g.fillStyle(0x111111).fillRect(x,104,38,14); g.fillStyle(x%80?0xc8102e:0xffffff).fillRect(x+3,107,32,8); }
 const top=118; let y=top,i=0;
 while(y<H){ const h=10+i*2.2; g.fillStyle(i%2?0x2f8036:0x3a9340).fillRect(0,y,W,Math.ceil(h)); y+=h; i++; }
 for(let k=0;k<220;k++){ g.fillStyle(0x1f5e26,.3); g.fillRect(rnd()*W,top+rnd()*(H-top),1+rnd()*3,1); }
 g.fillStyle(0xffffff,.04).fillRect(0,top,W,(H-top)*.35);
 const l=s.add.graphics();
 l.lineStyle(3,0xffffff,.92);
 l.lineBetween(0,GY1,W,GY1);
 l.lineBetween(24,GY1,24,388); l.lineBetween(W-24,GY1,W-24,388); l.lineBetween(24,388,W-24,388);
 l.fillStyle(0xffffff).fillCircle(SPOT.x,SPOT.y,2.5);
}
/* Portería: red con rombos, sombra bajo el larguero y marco blanco con sombra. */
function goal(s){
 const m=s.make.graphics({x:0,y:0,add:false});
 m.fillRect(GX0,GY0,GX1-GX0,GY1-GY0);
 const net=s.add.graphics().setDepth(1);
 net.fillStyle(0x0a1f10).fillRect(GX0,GY0,GX1-GX0,GY1-GY0);
 for(let i=0;i<14;i++){ net.fillStyle(0x000000,.4*(1-i/14)); net.fillRect(GX0,GY0+i*1.4,GX1-GX0,1.4); }
 net.lineStyle(1.2,0xffffff,.22);
 const dy=GY1-GY0, step=10;
 for(let x=GX0-dy;x<GX1;x+=step) net.lineBetween(x,GY0,x+dy,GY1);
 for(let x=GX0;x<GX1+dy;x+=step) net.lineBetween(x,GY0,x-dy,GY1);
 net.setMask(m.createGeometryMask());
 const fr=s.add.graphics().setDepth(2);
 fr.fillStyle(0x000000,.35).fillRect(GX0-4,GY0-2,6,GY1-GY0+6).fillRect(GX1+2,GY0-2,6,GY1-GY0+6).fillRect(GX0-4,GY0-2,GX1-GX0+12,6);
 fr.fillStyle(0xffffff).fillRect(GX0-6,GY0-6,6,GY1-GY0+6).fillRect(GX1,GY0-6,6,GY1-GY0+6).fillRect(GX0-6,GY0-6,GX1-GX0+12,6);
 fr.fillStyle(0xe6e6e6).fillRect(GX0-6,GY0-6,2,GY1-GY0+6).fillRect(GX1+4,GY0-6,2,GY1-GY0+6);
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
 if(lvl>=3 && st.last>=0 && Math.random()<.35) return st.last;
 return Math.floor(Math.random()*3);
}
/* Parada: cualquier punto del dedo elige una zona; si está fuera de la portería, cuenta el borde más cercano. */
function aimAt(s,x,y){
 const a=s.st.aim;
 x=clamp(x,GX0,GX1-1); y=clamp(y,GY0,GY1-1);
 a.wide=false;
 a.col=clamp(Math.floor((x-GX0)/CELLW),0,2);
 a.row=y<GY0+CELLH?0:1;
}
function drawTarget(g,sh,p){
 const x=clamp(sh.x,4,W-4), y=clamp(sh.y,4,H-4);
 if(sh.wide){ g.lineStyle(2,0xff6b6b,p); g.strokeCircle(x,y,6); return; }
 g.lineStyle(3,0xffd400,p); g.strokeCircle(x,y,10);
 g.fillStyle(0xffd400,p).fillCircle(x,y,3);
}
function drawAim(s){
 const g=s.ret; g.clear();
 const st=s.st; if(!st) return;
 const p=.6+.4*Math.sin(s.time.now/110);
 if(st.phase==='me'){
  const k=st.stroke;
  if(k){
   const pts=k.pts;
   for(let i=1;i<pts.length;i++){ g.lineStyle(2+4*i/pts.length,0xffd400,.25+.7*i/pts.length); g.lineBetween(pts[i-1].x,pts[i-1].y,pts[i].x,pts[i].y); }
   drawTarget(g,strokeShot(pts,s.time.now-k.t0),p);
  }else if(st.keyAim){
   const a=st.aim;
   drawTarget(g,a.wide?{x:a.x,y:a.y,wide:true}:{x:cellX(a.col),y:cellY(a.row)},p);
  }
  return;
 }
 if(st.phase==='cpu'&&!st.commit){
  const a=st.aim, t=targetOf(a), col=0x7cf7ff;
  g.lineStyle(2,col,p);
  if(!a.wide) g.strokeRect(GX0+CELLW*a.col+3,GY0+CELLH*a.row+3,CELLW-6,CELLH-6);
  else g.strokeRect(t.x-6,t.y-6,12,12);
  g.fillStyle(col,p).fillCircle(t.x,t.y,2.5);
 }
}
function drawBar(s){
 const g=s.bar; g.clear();
 const st=s.st; if(!st) return;
 if(st.phase==='me'&&st.stroke){
  const pv=strokeShot(st.stroke.pts,s.time.now-st.stroke.t0);
  g.fillStyle(0x000000,.6).fillRect(110,450,140,12);
  g.fillStyle(pv.power>.75?0xff6b6b:0xffd400).fillRect(113,453,134*pv.power,6);
  return;
 }
 if(st.phase!=='cpu'||st.commit) return;
 const k=clamp(1-(s.time.now-st.t0)/KICK_T,0,1);
 g.fillStyle(0x000000,.6).fillRect(110,450,140,12);
 g.fillStyle(0xffd400).fillRect(113,453,134*k,6);
}

function emit(s,msg){
 const st=s.st;
 s.cfg.onUpdate({mode:s.cfg.mode,score:st.score,goals:st.myGoals,streak:st.streak,
  me:st.me,them:st.them,myGoals:st.myGoals,cpuGoals:st.cpuGoals,msg:msg||''});
}
function say(s,txt,col){
 s.tweens.killTweensOf(s.msg);
 s.msg.setText(txt).setColor(col).setAlpha(1).setScale(1.3);
 s.tweens.add({targets:s.msg,scale:1,duration:180,ease:'Back.Out'});
 s.tweens.add({targets:s.msg,alpha:0,duration:250,delay:750});
}
function tip(t){ const el=$('jgTip'); if(el) el.textContent=t; }
function resetBall(s){ s.ball.setPosition(SPOT.x,SPOT.y).setScale(1).setAlpha(1); }

/* Equipos en pantalla: "me" = el Sevilla tira (el rival para); "cpu" = el Sevilla para. */
function setKit(s,who){
 const r=s.cfg.rival, rc=hx(r.c);
 const rk={shirt:rc,shade:shade(rc),light:lighten(rc),short:0x1c1c1c,sock:0x111111};
 const rs={shirt:rc,stripe:0xffffff,short:0x1c1c1c,sock:rc};
 if(who==='me'){ s.keeperKit=rk; drawActor(s.keeper,keeperShapes('stand',rk)); drawActor(s.shooter,shooterShapes(KIT_SHOOT_ME),30); }
 else{ s.keeperKit=KIT_KEEP_ME; drawActor(s.keeper,keeperShapes('stand',KIT_KEEP_ME)); drawActor(s.shooter,shooterShapes(rs),30); }
 s.keeper.setPosition(KX,KY); s.shooter.setPosition(SHX,SHY);
}
function keeperMove(s,col,row){
 const pose=col===0?'diveL':col===2?'diveR':(row===0?'up':'stand');
 drawActor(s.keeper,keeperShapes(pose,s.keeperKit),pose.startsWith('dive')?46:26);
 s.tweens.add({targets:s.keeper,x:cellX(col),y:KY,duration:200,ease:'Quad.easeOut'});
}

function startMe(s){
 const st=s.st; st.phase='me'; st.commit=false; st.choice=null; st.stroke=null; st.keyAim=false;
 st.aim={wide:false,col:1,row:1,x:W/2,y:150};
 setKit(s,'me'); resetBall(s);
 say(s,'TIRO DEL SEVILLA','#ffd400');
 tip('Desliza hacia la portería: la dirección apunta, la longitud da fuerza y la curva da efecto.');
 emit(s,'Tira el Sevilla FC');
}
function startCpu(s){
 const st=s.st; st.phase='cpu'; st.commit=false; st.choice=null; st.t0=s.time.now;
 st.aim={wide:false,col:1,row:1,x:W/2,y:150};
 setKit(s,'cpu'); resetBall(s);
 say(s,'¡ELIGE PARADA!','#7cf7ff');
 tip('Arrastra a la zona donde se lanza el portero y suelta. Sin elegir, se queda en el centro.');
 s.tweens.add({targets:s.shooter,y:SHY-10,duration:KICK_T*.8,ease:'Sine.easeIn'});
 s.time.delayedCall(KICK_T,()=>cpuShoot(s));
 emit(s,'Tira el rival');
}
function commitDive(s){
 const st=s.st; if(st.phase!=='cpu'||st.commit) return;
 st.commit=true;
 const a=st.aim, col=a.wide?1:a.col, row=a.wide?1:a.row;
 st.choice={col,row};
 keeperMove(s,col,row);
 sfx('pick');
 tip('¡Te lanzas!');
}

/* Tiro del Sevilla. sh = {x,y,row,power,curve,wide}: destino en la portería, potencia 0..1, efecto -1..1. */
function shootMe(s,sh){
 const st=s.st; if(st.phase!=='me') return;
 st.phase='busy'; st.stroke=null; tip('');
 s.trailOn=true; s.trailCol=0xffd400; s.trail.length=0;
 const lvl=levelFor(s), guess=keeperGuess(st,lvl);
 const col=sh.wide?-1:clamp(Math.floor((sh.x-GX0)/CELLW),0,2);
 let pSave=saveP(lvl,sh.row);
 if(sh.power>.8) pSave*=.75;
 if(sh.power<.35) pSave*=1.3;
 pSave*=1-.15*Math.abs(sh.curve);
 const saved=!sh.wide && guess===col && Math.random()<clamp(pSave,0,.95);
 const res=sh.wide?'miss':saved?'save':'goal';
 st.last=col;
 sfx('kick');
 s.tweens.add({targets:s.shooter,x:SHX+4,duration:150,yoyo:true});
 keeperMove(s,guess,saved?sh.row:1);
 flightCurve(s,sh,saved,()=>conclude(s,'me',res));
}
/* Interpreta el trazo del dedo: dirección, potencia y efecto. */
function strokeShot(pts,dt){
 const a=pts[0], b=pts[pts.length-1];
 const dx=b.x-a.x, dy=b.y-a.y, len=Math.hypot(dx,dy);
 if(len<16) return {x:cellX(1),y:cellY(1),row:1,power:.45,curve:0,wide:false};
 const speed=len/Math.max(60,dt);
 const power=clamp(len/260*.6+clamp(speed/1.1,0,1)*.4,.15,1);
 const ux=dx/len, uy=dy/len;
 let dev=0;
 for(const p of pts){ const px=p.x-a.x, py=p.y-a.y; const d=px*uy-py*ux; if(Math.abs(d)>Math.abs(dev)) dev=d; }
 const curve=clamp(dev/45,-1,1);
 const row=power>.55?0:1;
 if(dy>-20) return {x:clamp(SPOT.x+dx*2,1,W-1),y:GY1+40,row,power,curve,wide:true};
 const k=(SPOT.y-GY1)/(-dy);
 const x=SPOT.x+dx*k+curve*30;
 const wide=x<GX0-6||x>GX1+6;
 return {x:clamp(x,1,W-1),y:cellY(row),row,power,curve,wide};
}
function cpuShoot(s){
 const st=s.st; if(st.phase!=='cpu') return;
 st.phase='busy'; tip('');
 s.trailOn=true; s.trailCol=0xffffff; s.trail.length=0;
 const lvl=s.cfg.rival.lvl;
 const wide=Math.random()<CPU_WIDE[lvl];
 const a=wide
  ? {wide:true,x:Math.random()<.5?GX0-18:GX1+18,y:GY0+10+Math.random()*40}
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
   onComplete:()=>s.tweens.add({targets:s.ball,x:t.x+(t.x<W/2?20:-20),y:t.y+26,duration:260,ease:'Quad.easeOut',onComplete:done})});
 }else{
  s.tweens.add({targets:s.ball,x:t.x,y:t.y,scale:.7,duration:320,ease:'Sine.easeOut',onComplete:done});
 }
}

function flightCurve(s,sh,saved,done){
 const p0={x:SPOT.x,y:SPOT.y}, t={x:sh.x,y:sh.y};
 const cx=(p0.x+t.x)/2+sh.curve*70, cy=Math.min(p0.y,t.y)-30-sh.power*30;
 const prog={p:0};
 s.tweens.add({targets:prog,p:1,duration:560-300*sh.power,ease:'Sine.easeIn',
  onUpdate:()=>{
   const p=prog.p, q=1-p;
   s.ball.setPosition(q*q*p0.x+2*q*p*cx+p*p*t.x, q*q*p0.y+2*q*p*cy+p*p*t.y);
   s.ball.setScale(1-.3*p);
  },
  onComplete:()=>{
   if(sh.wide){ s.tweens.add({targets:s.ball,alpha:0,duration:300,onComplete:done}); return; }
   if(saved){ s.tweens.add({targets:s.ball,x:t.x+(t.x<W/2?20:-20),y:t.y+26,duration:260,ease:'Quad.easeOut',onComplete:done}); }
   else done();
  }});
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
/* who: 'me' = tiro del Sevilla; 'cpu' = tiro del rival */
function conclude(s,who,res){
 const st=s.st, racha=s.cfg.mode==='racha';
 s.trailOn=false;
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
   s.trailG=s.add.graphics().setDepth(5);
   s.trail=[]; s.trailOn=false; s.trailCol=0xffd400;
   s.keeper=actor(s,KX,KY).setDepth(3);
   s.shooter=actor(s,SHX,SHY).setDepth(2);
   s.ball=ballSprite(s).setDepth(6);
   s.ret=s.add.graphics().setDepth(7);
   s.bar=s.add.graphics().setDepth(8);
   s.msg=s.add.text(W/2,255,'',{fontFamily:"'Press Start 2P', monospace",fontSize:'12px',color:'#ffd400',stroke:'#000',strokeThickness:5,align:'center'}).setOrigin(.5).setDepth(9).setAlpha(0);
   s.st={phase:'idle',n:0,me:[],them:[],myGoals:0,cpuGoals:0,saves:0,streak:0,score:0,last:-1,down:false,commit:false,choice:null,t0:0,
         aim:{wide:false,col:1,row:1,x:W/2,y:150}};
   s.input.on('pointerdown',p=>{
    const st=s.st;
    if(st.phase==='me'){ st.keyAim=false; st.stroke={pts:[{x:p.worldX,y:p.worldY}],t0:s.time.now}; return; }
    if(st.phase!=='cpu') return;
    st.down=true; aimAt(s,p.worldX,p.worldY);
   });
   s.input.on('pointermove',p=>{
    const st=s.st;
    if(st.phase==='me'&&st.stroke){
     const pts=st.stroke.pts, q={x:p.worldX,y:p.worldY}, l=pts[pts.length-1];
     if(Math.hypot(q.x-l.x,q.y-l.y)>2){ pts.push(q); if(pts.length>80) pts.shift(); }
     return;
    }
    if(st.phase==='cpu'&&st.down&&!st.commit) aimAt(s,p.worldX,p.worldY);
   });
   s.input.on('pointerup',p=>{
    const st=s.st;
    if(st.phase==='me'&&st.stroke){
     const pts=st.stroke.pts.concat([{x:p.worldX,y:p.worldY}]);
     shootMe(s,strokeShot(pts,s.time.now-st.stroke.t0));
     return;
    }
    if(!st.down) return;
    st.down=false;
    if(st.phase==='cpu') commitDive(s);
   });
   ACTIVE=s;
   s.events.once('shutdown',()=>{ s.input.removeAllListeners(); if(ACTIVE===s) ACTIVE=null; s.st.phase='idle'; });
   s.time.delayedCall(250,()=>startMe(s));
  }
  update(){
   drawAim(this); drawBar(this);
   const L=this.trail, b=this.ball;
   if(this.trailOn){
    const last=L[L.length-1];
    if(!last||Math.hypot(last.x-b.x,last.y-b.y)>1.5){ L.push({x:b.x,y:b.y}); if(L.length>48) L.shift(); }
   }else if(L.length) L.shift();
   const g=this.trailG; g.clear();
   for(let i=1;i<L.length;i++){
    const f=i/L.length;
    g.lineStyle(1+4*f,this.trailCol,.15+.7*f);
    g.lineBetween(L[i-1].x,L[i-1].y,L[i].x,L[i].y);
   }
  }
 };
}

/* Teclado (PC): flechas para apuntar, espacio o intro para tirar o parar. */
function onKey(e){
 const s=ACTIVE; if(!s||!s.st) return;
 const st=s.st, ph=st.phase; if(ph!=='me'&&ph!=='cpu') return;
 const a=st.aim;
 const mv=(dc,dr)=>{ if(a.wide){ a.wide=false; a.col=1; a.row=1; } a.col=clamp(a.col+dc,0,2); a.row=clamp(a.row+dr,0,1); if(ph==='me') st.keyAim=true; };
 const free=!(ph==='cpu'&&st.commit);
 if(e.key==='ArrowLeft'){ if(free) mv(-1,0); e.preventDefault(); }
 else if(e.key==='ArrowRight'){ if(free) mv(1,0); e.preventDefault(); }
 else if(e.key==='ArrowUp'){ if(free) mv(0,-1); e.preventDefault(); }
 else if(e.key==='ArrowDown'){ if(free) mv(0,1); e.preventDefault(); }
 else if(e.key===' '||e.key==='Enter'){
  e.preventDefault();
  if(ph==='me'){
   shootMe(s,a.wide?{x:a.x,y:a.y,wide:true,row:1,power:.7,curve:0}
                   :{x:cellX(a.col),y:cellY(a.row),wide:false,row:a.row,power:.7,curve:0});
  }else commitDive(s);
 }
}
window.addEventListener('keydown',onKey);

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

/* ---------- portadas (SVG) ---------- */
function penCover(){
 const rays=[];
 for(let i=0;i<16;i++){ const a=i*Math.PI/8; rays.push('<line x1="150" y1="150" x2="'+(150+Math.cos(a)*400)+'" y2="'+(150+Math.sin(a)*400)+'" stroke="#ffd400" stroke-opacity=".13" stroke-width="22"/>'); }
 let net=''; for(let x=0;x<=180;x+=12) net+='<line x1="'+(60+x)+'" y1="110" x2="'+(60+x)+'" y2="210" stroke="#fff" stroke-opacity=".22"/>';
 return '<svg viewBox="0 0 300 300" aria-hidden="true" preserveAspectRatio="xMidYMid slice">'+
  '<defs>'+
   '<radialGradient id="jgSun" cx="50%" cy="48%" r="72%"><stop offset="0" stop-color="#ff5a3c"/><stop offset=".5" stop-color="#8a0d22"/><stop offset="1" stop-color="#12000a"/></radialGradient>'+
   '<linearGradient id="jgShirt" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff34d"/><stop offset="1" stop-color="#b98c00"/></linearGradient>'+
   '<radialGradient id="jgBall" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#8d939a"/></radialGradient>'+
   '<linearGradient id="jgGrass" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1f6a2a"/><stop offset="1" stop-color="#3fa04e"/></linearGradient>'+
  '</defs>'+
  '<rect width="300" height="300" fill="url(#jgSun)"/>'+
  rays.join('')+
  '<rect y="214" width="300" height="86" fill="url(#jgGrass)"/>'+
  '<rect x="60" y="110" width="180" height="100" fill="#0a1f10"/>'+net+
  '<rect x="54" y="104" width="192" height="8" fill="#fff"/><rect x="54" y="104" width="8" height="106" fill="#fff"/><rect x="238" y="104" width="8" height="106" fill="#fff"/>'+
  '<g fill="url(#jgShirt)" stroke="#111" stroke-width="2.5" stroke-linejoin="round">'+
   '<path d="M118 140 Q150 124 182 140 L190 214 L110 214 Z"/>'+
   '<path d="M120 142 L84 104 L76 112 L112 160 Z"/><path d="M180 142 L216 104 L224 112 L188 160 Z"/>'+
  '</g>'+
  '<rect x="128" y="206" width="44" height="22" rx="3" fill="#111"/>'+
  '<circle cx="150" cy="122" r="15" fill="#f1c27d" stroke="#111" stroke-width="2.5"/>'+
  '<path d="M135 118 Q150 100 165 118 Q150 110 135 118Z" fill="#3b2412"/>'+
  '<circle cx="72" cy="98" r="8" fill="#fff" stroke="#111" stroke-width="2"/><circle cx="228" cy="98" r="8" fill="#fff" stroke="#111" stroke-width="2"/>'+
  '<circle cx="232" cy="240" r="18" fill="url(#jgBall)" stroke="#111" stroke-width="2"/>'+
  '<path d="M232 228 l7 5 -3 8 h-8 l-3 -8z" fill="#111"/>'+
  '<g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"><line x1="196" y1="236" x2="210" y2="236"/><line x1="200" y1="248" x2="212" y2="248"/></g>'+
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
   pixelArt:false,resolution:Math.min(2,window.devicePixelRatio||1),audio:{noAudio:true},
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
  $('jgEndMsg').textContent='Guardada en este dispositivo. No se pudo enviar al ranking: '+((err&&(err.code||err.message))||err);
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

function build(){
 if(built) return;
 const root=$('v-juegos'); if(!root) return;
 built=true;
 root.innerHTML=
 '<div class="jg">'+
  '<div id="jgHub">'+
   '<div class="jg-banner">'+
    '<p class="jg-ribbon">CASTAYCORAJESVQ PRESENTA</p>'+
    '<h2 class="jg-logo">MINI<br>JUEGOS</h2>'+
    '<p class="jg-subl">Edición Sevilla FC · 5 cartuchos</p>'+
    '<span class="jg-sticker">NUEVO</span>'+
    '<p class="jg-press">▶︎ PRESS START</p>'+
   '</div>'+
   '<div class="jg-grid">'+
    '<button type="button" class="jg-card" data-game="penaltis">'+
     '<span class="jg-art"><img src="juego/banner.png?v=2" alt="Penalty Shootout" style="width:100%;height:100%;object-fit:cover;display:block"></span>'+
     '<span class="jg-card-t">PENALTY SHOOTOUT</span>'+
     '<span class="jg-card-d">Tanda completa contra un portero de LaLiga: tiras y paras. Encadena goles y sube al ranking.</span>'+
     '<span class="cyc-btn">JUGAR ▶︎</span>'+
    '</button>'+
    '<button type="button" class="jg-card" data-game="pursuit">'+
    '<span class="jg-art"><img src="juego/pursuit-cover.png?v=1" alt="SFC Pursuit" style="width:100%;height:100%;object-fit:cover;display:block"></span>'+
    '<span class="jg-card-t">SFC PURSUIT</span>'+
    '<span class="jg-card-d">Trivial rojiblanco: responde, colecciona quesitos y no pierdas la vida.</span>'+
    '<span class="cyc-btn">JUGAR ▶︎</span>'+
   '</button>'+
   '<button type="button" class="jg-card" data-game="parchis">'+
    '<span class="jg-art"><img src="juego/parchis-cover.jpg?v=2" alt="Parchís, la guerra del sur" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block"></span>'+
    '<span class="jg-card-t">PARCHÍS</span>'+
    '<span class="jg-card-d">Sevilla, Betis, Cádiz y Málaga a mamporros. De 1 a 4 jugadores en el mismo móvil.</span>'+
    '<span class="cyc-btn">JUGAR ▶︎</span>'+
   '</button>'+
   '</div>'+
  '</div>'+
  '<div class="jg-box" id="jgMenu">'+
   '<div class="jg-h"><h2 class="jg-title">PENALTY SHOOTOUT</h2><p class="jg-sub">El Sevilla FC contra el portero del rival</p></div>'+
   '<span class="jg-lbl">Modo</span>'+
   '<div class="jg-seg" role="group" aria-label="Modo de juego">'+
    '<button type="button" data-jmode="tanda" aria-pressed="true">TANDA COMPLETA</button>'+
    '<button type="button" data-jmode="racha" aria-pressed="false">RACHA</button>'+
   '</div>'+
   '<p class="jg-desc" id="jgDesc"></p>'+
   '<label class="jg-lbl" for="jgRival">Rival</label>'+
   '<select class="jg-sel" id="jgRival"></select>'+
   '<button type="button" class="cyc-btn" id="jgPlay">JUGAR ▶︎</button>'+
   '<button type="button" class="cyc-btn alt" id="jgRankBtn">RANKING</button>'+
   '<button type="button" class="cyc-btn alt" id="jgHubBack">◀︎ TODOS LOS JUEGOS</button>'+
  '</div>'+
  '<div id="jgGame" hidden>'+
   '<div class="jg-hud"><span class="jg-score" id="jgScore">0</span><span class="jg-info" id="jgInfo"></span></div>'+
   '<div class="jg-board" id="jgBoard" hidden>'+
    '<div class="jg-row"><span class="jg-name" id="jgNameMe">'+SEVILLA.toUpperCase()+'</span><span class="jg-dots" id="jgDotsMe"></span><span class="jg-sc" id="jgScMe">0</span></div>'+
    '<div class="jg-row"><span class="jg-name" id="jgNameCpu">RIVAL</span><span class="jg-dots" id="jgDotsCpu"></span><span class="jg-sc" id="jgScCpu">0</span></div>'+
   '</div>'+
   '<div id="jgCanvas"></div>'+
   '<p class="jg-tip" id="jgTip"></p>'+
   '<button type="button" class="cyc-btn alt" id="jgExit">MENÚ</button>'+
  '</div>'+
  '<div class="jg-box jg-end" id="jgEnd" hidden>'+
   '<p class="jg-sub">Resultado</p>'+
   '<div class="jg-big" id="jgEndScore">0</div>'+
   '<p class="jg-sub" id="jgEndInfo"></p>'+
   '<label class="jg-lbl" for="jgNick">Tu apodo</label>'+
   '<input class="jg-in" id="jgNick" maxlength="14" autocomplete="off" placeholder="3 a 14 caracteres">'+
   '<button type="button" class="cyc-btn" id="jgSave">GUARDAR PUNTUACIÓN</button>'+
   '<button type="button" class="cyc-btn alt" id="jgAgain">OTRA VEZ</button>'+
   '<button type="button" class="cyc-btn alt" id="jgRank2">RANKING</button>'+
   '<button type="button" class="cyc-btn alt" id="jgMenu2">MENÚ</button>'+
   '<p class="jg-msg" id="jgEndMsg"></p>'+
  '</div>'+
  '<div class="jg-box" id="jgRankBox" hidden>'+
   '<p class="jg-sub">Mejores puntuaciones</p>'+
   '<div class="jg-seg jg-tabs" role="group" aria-label="Ranking">'+
    '<button type="button" data-rank="tanda" aria-pressed="true">TANDA</button>'+
    '<button type="button" data-rank="racha" aria-pressed="false">RACHA</button>'+
   '</div>'+
   '<ol class="jg-list" id="jgList"></ol>'+
   '<button type="button" class="cyc-btn alt" id="jgBack">MENÚ</button>'+
  '</div>'+
 '</div>';

 const sel=$('jgRival');
 RIVALS.forEach(r=>{ const o=document.createElement('option'); o.value=r.id; o.textContent=r.name; sel.appendChild(o); });
 sel.value=RIVALS[Math.floor(Math.random()*RIVALS.length)].id;
 $('jgNick').value=localStorage.getItem('jgNick')||'';
 setMode(lastMode);

 root.querySelectorAll('[data-jmode]').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.jmode)));
 root.querySelectorAll('[data-rank]').forEach(b=>b.addEventListener('click',()=>showRank(b.dataset.rank)));
 root.querySelectorAll('[data-game]').forEach(b=>b.addEventListener('click',()=>{
  if(b.dataset.game==='penaltis') panel('menu');
  else if(b.dataset.game==='pursuit' && window.CYCPursuit) CYCPursuit.open();
  else if(b.dataset.game==='parchis' && window.CYCParchis) CYCParchis.open();
 }));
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

 build();
 if(!built||shownNow) return;
 shownNow=true;
 if(GAME) GAME.scene.stop('match');
 panel('hub');
}
function hide(){
 shownNow=false;
 if(GAME) GAME.scene.stop('match');
 if(window.CYCPursuit) CYCPursuit.stop();
 if(window.CYCParchis) CYCParchis.stop();
}

window.CYCJuego={show,hide,showHub:()=>panel('hub')};
if(location.hash==='#juegos') show();
})();
