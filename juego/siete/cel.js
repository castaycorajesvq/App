/* Siete noches · personajes de acetato: tres tonos, borde de sombra encendido, línea de tinta que respira a 12 dibujos por segundo. */
(function(){
'use strict';
const INK='#1c1020';
let boil=0,amb=null,lx=-1,ly=-1;                         // boil: redibujado; amb: luz ambiente [color,cantidad]; lx/ly: de dónde viene la luz
const hx=c=>{ const n=parseInt(c.slice(1),16); return [n>>16,n>>8&255,n&255]; }, cc=new Map();
function mix(a,b,k){ const A=hx(a),B=hx(b); return '#'+((1<<24)|(Math.round(A[0]+(B[0]-A[0])*k)<<16)|(Math.round(A[1]+(B[1]-A[1])*k)<<8)|Math.round(A[2]+(B[2]-A[2])*k)).toString(16).slice(1); }
function tone(c,kind){                                  // sombra fría y saturada, luz cálida
 const key=c+kind+(amb?amb[0]+amb[1]:''); let r=cc.get(key); if(r) return r;
 let q=c; if(kind==='s') q=mix(mix(c,'#3a1448',.3),'#000000',.1); else if(kind==='e') q=mix(c,'#e0402a',.34); else if(kind==='h') q=mix(c,'#fff6d8',.6); else if(kind==='d') q=mix(c,'#1a0a2c',.55);
 if(amb) q=mix(q,amb[0],amb[1]*(kind==='s'||kind==='d'?1.25:kind==='h'?.35:1)); cc.set(key,q); if(cc.size>3000) cc.clear(); return q;
}
const pc=new Map(), rn=(i,b)=>{ const s=Math.sin(i*127.1+b*311.7)*43758.5453; return (s-Math.floor(s))*2-1; };
function parse(s){ let p=pc.get(s); if(!p){ p=[]; s.replace(/([MLCQZ])([^MLCQZ]*)/g,(m,c,a)=>{ p.push([c,...(a.match(/-?\d*\.?\d+/g)||[]).map(Number)]); return ''; }); pc.set(s,p); } return p; }
let jit=.55;
function pa(c,s){ const p=parse(s); let i=1; const J=v=>v+rn(i++,boil)*jit; c.beginPath(); for(const q of p){ const k=q[0]; if(k==='M') c.moveTo(J(q[1]),J(q[2])); else if(k==='L') for(let n=1;n<q.length;n+=2) c.lineTo(J(q[n]),J(q[n+1])); else if(k==='C') for(let n=1;n<q.length;n+=6) c.bezierCurveTo(J(q[n]),J(q[n+1]),J(q[n+2]),J(q[n+3]),J(q[n+4]),J(q[n+5])); else if(k==='Q') for(let n=1;n<q.length;n+=4) c.quadraticCurveTo(J(q[n]),J(q[n+1]),J(q[n+2]),J(q[n+3])); else c.closePath(); } }
let LW=2.6;
function cel(c,s,col,o){ o=o||{};                        // forma con sombra dura, borde de sombra y tinta gorda abajo a la derecha
 const d=o.d===undefined?7:o.d; pa(c,s); c.fillStyle=tone(col,'s'); c.fill();
 if(d){ c.save(); c.clip(); c.translate(lx*d,ly*d*.7); pa(c,s); c.lineWidth=2.4; c.strokeStyle=tone(col,'e'); c.stroke(); c.fillStyle=tone(col,'b'); c.fill(); if(o.hi){ c.translate(-lx*d*2.2,-ly*d*1.6); c.globalCompositeOperation='source-atop'; } c.restore(); }
 else{ c.fillStyle=tone(col,'b'); c.fill(); }
 if(o.line!==0){ const w=(o.line||1)*LW; pa(c,s); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle=INK; c.lineWidth=w; c.stroke(); if(LW>1.5&&!o.thin){ c.save(); c.translate(.7,.9); c.lineWidth=w*.7; pa(c,s); c.stroke(); c.restore(); } }
}
function line(c,s,w,col){ pa(c,s); c.lineCap='round'; c.lineJoin='round'; c.lineWidth=(w||1)*LW; c.strokeStyle=col||INK; c.stroke(); }
function blob(c,s,col){ pa(c,s); c.fillStyle=col; c.fill(); }

/* ---------- cara ---------- */
function eye(c,x,y,sx,sy,ch,ex,near){
 c.save(); c.translate(x,y); c.scale(sx,sy);
 const old=ch.old, col=ch.eye||'#6b3a1e';
 if(ex==='cerrar'||ex==='feliz'||ch._blink){ line(c,ex==='feliz'?'M -12,3 C -7,-8 7,-8 12,3':'M -12,-1 C -7,6 7,6 12,-1',1.3); if(ex!=='feliz') line(c,'M 9,3 L 14,7',.8); c.restore(); return; }
 const op=ex==='pasmo'?1.18:ex==='triste'?.86:old?.7:1; c.scale(1,op);
 blob(c,'M -11,-3 C -8,-13 7,-14 11,-5 C 12,3 9,11 3,12 C -5,13 -10,7 -11,-3 Z','#f6efe6');
 c.save(); pa(c,'M -11,-3 C -8,-13 7,-14 11,-5 C 12,3 9,11 3,12 C -5,13 -10,7 -11,-3 Z'); c.clip();
 blob(c,'M -12,-14 L 12,-14 L 12,-5 C 6,-8 -4,-8 -12,-3 Z','#c9bfe0');
 const ix=.8,ir=ex==='pasmo'?.72:1; c.save(); c.translate(ix,0); c.scale(ir,ir);
 c.beginPath(); c.ellipse(0,0,8.4,11.2,0,0,7); c.fillStyle=mix(col,'#14081e',.72); c.fill();
 c.beginPath(); c.ellipse(0,4.2,6.6,6,0,0,7); c.fillStyle=mix(col,'#14081e',.12); c.fill(); c.beginPath(); c.ellipse(0,7.4,4.2,2.4,0,0,7); c.fillStyle=mix(col,'#ffc47a',.45); c.fill();
 c.beginPath(); c.ellipse(0,-.5,3.8,5.4,0,0,7); c.fillStyle='#120814'; c.fill(); c.restore();
 c.restore();
 c.fillStyle='#fff'; c.beginPath(); c.ellipse(-2.4,-4.4,2.9,3.7,.2,0,7); c.fill(); c.beginPath(); c.arc(4,5,1.5,0,7); c.fill();
 if(ex==='triste'||ex==='llorar'){ c.beginPath(); c.ellipse(-1,9.5,6.5,2.6,0,0,7); c.fillStyle='rgba(225,245,255,.92)'; c.fill(); }
 blob(c,'M -15,0 C -12,-17 9,-19 15,-6 L 16,0 C 10,-9 -5,-11 -9,-3 L -12,5 Z',INK);
 if(ch.fem) blob(c,'M 11,-8 L 19,-11 L 13,-3 Z',INK); if(ch.fem) blob(c,'M 8,-11 L 14,-17 L 12,-7 Z',INK);
 line(c,'M -4,13 C 2,14 7,12 9,8',.55); if(!old) line(c,'M -9,-14 C -3,-19 6,-19 11,-14',.45);
 if(old&&near){ line(c,'M -11,15 C -5,19 4,18 9,14',.5); line(c,'M -17,-1 L -23,-5',.5); line(c,'M -17,3 L -24,3',.5); }
 c.restore();
}
const MOUTH={
 neutro:c=>line(c,'M -7,0 C -2,2 4,2 8,-1',.85), sonrisa:c=>{ line(c,'M -11,-3 C -5,5 6,5 11,-4',.95); line(c,'M -3,7 L 4,7',.5); },
 triste:c=>line(c,'M -8,3 C -3,-3 4,-3 8,3',.95), serio:c=>line(c,'M -8,0 L 7,0',.95),
 abierta:c=>{ blob(c,'M -11,-4 C -4,-2 5,-2 12,-5 C 12,9 5,15 0,15 C -6,15 -11,8 -11,-4 Z','#7c1226'); blob(c,'M -6,10 C -2,5 5,6 7,10 C 4,15 -3,15 -6,10 Z','#e8576a'); blob(c,'M -10,-4 C -4,-2 5,-2 11,-5 L 10,0 C 4,1 -4,1 -9,0 Z','#fff'); line(c,'M -11,-4 C -4,-2 5,-2 12,-5 C 12,9 5,15 0,15 C -6,15 -11,8 -11,-4 Z',.9); },
 habla:c=>{ blob(c,'M -6,-3 C -2,-4 4,-4 7,-3 C 7,5 3,8 0,8 C -4,8 -6,4 -6,-3 Z','#7c1226'); blob(c,'M -3,5 C 0,3 3,4 4,6 C 2,8 -2,8 -3,5 Z','#e8576a'); line(c,'M -6,-3 C -2,-4 4,-4 7,-3 C 7,5 3,8 0,8 C -4,8 -6,4 -6,-3 Z',.85); },
 o:c=>{ blob(c,'M 0,-6 C 6,-6 7,8 0,9 C -7,8 -6,-6 0,-6 Z','#7c1226'); line(c,'M 0,-6 C 6,-6 7,8 0,9 C -7,8 -6,-6 0,-6 Z',.9); },
 llorar:c=>{ blob(c,'M -12,4 C -8,-6 8,-7 12,3 C 9,9 -8,10 -12,4 Z','#7c1226'); blob(c,'M -9,-1 C -4,-5 5,-5 9,-1 L 8,1 C 2,-1 -3,-1 -8,2 Z','#fff'); line(c,'M -12,4 C -8,-6 8,-7 12,3 C 9,9 -8,10 -12,4 Z',.9); }
};
/* gestos: [boca, ceja dy, ceja giro, ojo] */
const EX={neutro:['neutro',0,0,''],feliz:['sonrisa',-3,0,''],risa:['abierta',-5,0,'feliz'],triste:['triste',-1,.3,'triste'],llorar:['llorar',0,.38,'llorar'],serio:['serio',3,-.2,''],pasmo:['o',-8,.05,'pasmo'],grito:['abierta',3,-.32,''],cerrar:['neutro',-1,.05,'cerrar'],paz:['sonrisa',-2,.05,'cerrar'],pillo:['sonrisa',1,-.22,'']};
const FACE={
 adulto:'M -45,-28 C -47,2 -44,24 -34,42 C -24,57 -6,71 8,73 C 19,72 27,61 33,46 C 40,30 43,12 42,-10 C 42,-34 36,-54 18,-63 C -10,-72 -42,-60 -45,-28 Z',
 nino:'M -47,-24 C -49,6 -44,24 -34,38 C -24,51 -6,61 7,62 C 20,60 31,49 38,34 C 45,20 46,6 44,-12 C 42,-36 34,-54 16,-62 C -12,-70 -44,-58 -47,-24 Z',
 ancha:'M -49,-26 C -52,4 -50,28 -41,45 C -30,62 -8,70 8,70 C 24,69 36,57 41,42 C 47,26 48,8 46,-12 C 44,-38 36,-56 18,-63 C -12,-72 -46,-60 -49,-26 Z',
 larga:'M -43,-30 C -46,4 -43,30 -33,50 C -23,67 -6,80 8,81 C 18,80 26,68 32,52 C 38,34 42,14 41,-10 C 40,-36 34,-56 17,-64 C -10,-72 -41,-62 -43,-30 Z'};
/* peinados: atrás, encima, brillo */
const HAIR={
 pinchos:{b:'M -52,8 C -70,-8 -66,-52 -46,-72 C -30,-94 22,-98 42,-74 C 60,-56 58,-22 48,2 C 34,-26 -30,-26 -44,4 Z',
  f:'M -53,12 L -60,-8 L -66,-16 L -58,-30 L -72,-46 L -52,-56 L -58,-80 L -34,-78 L -26,-100 L -8,-84 L 10,-104 L 20,-82 L 44,-90 L 42,-66 L 62,-58 L 52,-36 L 58,-14 L 47,-10 L 43,-30 L 34,-12 L 26,-36 L 10,-10 L 4,-38 L -14,-8 L -20,-34 L -36,-4 L -42,-16 Z',
  s:'M -44,-54 L -36,-62 L -30,-50 L -20,-64 L -10,-52 L 2,-66 L 10,-54 L 22,-64 L 28,-52 L 38,-56 L 34,-46 L 24,-42 L 14,-46 L 4,-42 L -8,-44 L -18,-40 L -30,-42 L -38,-40 Z'},
 raya:{b:'M -50,6 C -62,-20 -56,-62 -36,-76 C -10,-92 34,-88 46,-62 C 54,-42 50,-18 45,0 Z',
  f:'M -50,16 L -54,-6 C -62,-40 -50,-72 -22,-80 C 12,-92 46,-80 50,-50 C 52,-34 50,-20 46,-8 C 42,-26 38,-38 30,-44 C 6,-34 -22,-34 -34,-48 C -38,-32 -40,-10 -42,6 Z',
  s:'M -34,-60 C -14,-72 16,-72 34,-62 L 30,-54 C 12,-62 -12,-62 -28,-52 Z'},
 rizos:{b:'M -56,14 C -78,-2 -76,-44 -58,-62 C -56,-88 -22,-104 0,-94 C 26,-106 56,-88 56,-62 C 74,-44 70,-8 50,8 Z',
  f:'M -54,14 C -70,8 -74,-10 -64,-20 C -78,-32 -72,-54 -56,-56 C -60,-76 -40,-88 -26,-80 C -18,-98 8,-100 16,-84 C 32,-94 52,-80 48,-62 C 64,-56 66,-34 54,-26 C 62,-16 56,-2 46,-4 C 46,-16 42,-24 36,-26 C 32,-14 18,-14 14,-26 C 6,-12 -10,-14 -14,-26 C -22,-12 -36,-16 -38,-24 C -44,-18 -44,-4 -44,4 Z',
  s:'M -50,-46 C -46,-56 -38,-56 -34,-50 C -30,-62 -16,-64 -12,-54 C -4,-66 10,-64 12,-54 C 20,-62 34,-58 36,-48 C 26,-50 24,-44 14,-46 C 6,-50 0,-44 -10,-46 C -20,-48 -24,-40 -34,-42 C -42,-44 -44,-40 -50,-46 Z'},
 tazon:{b:'M -54,16 C -68,-20 -60,-66 -30,-80 C -2,-92 38,-84 50,-56 C 58,-34 54,-8 48,10 Z',
  f:'M -55,20 C -68,-22 -60,-68 -28,-82 C 4,-94 44,-82 52,-48 C 56,-28 52,-8 48,4 L 42,-12 L 34,-6 L 24,-14 L 12,-6 L 2,-14 L -10,-6 L -20,-14 L -32,-4 L -40,-10 L -44,10 Z',
  s:'M -46,-44 L -38,-56 L -30,-48 L -18,-60 L -6,-50 L 8,-60 L 18,-50 L 30,-56 L 40,-42 L 28,-40 L 16,-44 L 4,-40 L -8,-44 L -22,-38 L -34,-42 Z'},
 tupe:{b:'M -50,8 C -60,-22 -54,-60 -34,-72 C -8,-86 36,-80 46,-56 C 52,-36 50,-14 45,0 Z',
  f:'M -50,14 L -53,-14 C -58,-44 -50,-66 -36,-74 L -42,-88 L -18,-84 L -8,-102 L 10,-88 L 30,-100 L 36,-82 L 54,-78 L 48,-54 C 52,-38 50,-22 45,-8 C 42,-26 38,-40 28,-48 C 6,-54 -18,-54 -34,-46 C -40,-30 -41,-8 -43,6 Z',
  s:'M -30,-66 L -18,-76 L -10,-66 L 4,-78 L 12,-66 L 28,-76 L 34,-62 L 20,-58 L 6,-60 L -10,-58 L -24,-56 Z'},
 mono:{b:'M -52,16 C -64,-18 -58,-62 -32,-76 C -26,-104 8,-112 18,-90 C 24,-84 22,-80 20,-78 C 44,-74 54,-46 50,-16 C 48,0 46,8 44,10 Z',
  f:'M -50,14 C -64,-20 -56,-64 -26,-76 C 4,-88 42,-78 50,-46 C 52,-30 50,-14 46,-2 C 44,-28 34,-46 6,-56 C -20,-50 -38,-30 -42,6 Z M -22,-78 C -34,-104 6,-120 18,-94 C 22,-84 16,-78 8,-78 Z',
  s:'M -42,-46 C -32,-62 -14,-68 -2,-66 L -6,-58 C -20,-56 -30,-48 -36,-36 Z'},
 melena:{b:'M -54,-20 C -66,20 -70,60 -60,84 C -40,96 -30,80 -26,60 L 30,56 C 34,78 46,88 58,78 C 64,50 58,10 50,-20 Z',
  f:'M -54,58 C -70,10 -66,-54 -34,-76 C -4,-94 40,-84 52,-50 C 60,-20 58,20 52,46 L 44,12 C 46,-12 40,-34 22,-48 C 6,-28 -20,-22 -38,-24 C -46,-6 -46,20 -46,34 Z',
  s:'M -48,-34 L -40,-52 L -30,-44 L -18,-60 L -6,-50 L 8,-62 L 20,-54 L 34,-58 L 42,-38 L 30,-44 L 18,-42 L 6,-48 L -8,-40 L -20,-46 L -32,-34 Z'}
};
/* el gorro naranja de Eindhoven: chistera de trapo con tres balones encima */
function copa(c,back){ const K='M -41,-34 L -51,-112 C -22,-124 38,-124 60,-110 L 47,-34 Z'; for(const [x,y,q] of [[-20,-128,.2],[34,-128,1.3],[7,-140,.7]]){ c.save(); c.translate(x,y); cel(c,'M -21,0 C -21,-28 21,-28 21,0 C 21,28 -21,28 -21,0 Z','#fffaf0',{d:5}); c.save(); c.beginPath(); c.arc(0,0,20,0,7); c.clip(); c.rotate(q); c.fillStyle=INK; for(let i=0;i<6;i++){ const a=i*1.2566,R2=i===5?0:17; c.beginPath(); for(let j=0;j<5;j++) c.lineTo(Math.cos(a)*R2+Math.cos(j*1.2566+q)*6.6,Math.sin(a)*R2+Math.sin(j*1.2566+q)*6.6); c.fill(); } c.restore(); c.restore(); }
 cel(c,K,'#ff7a1a',{d:10}); c.save(); pa(c,K); c.clip(); for(const [y,col] of [[-90,'#fff4e6'],[-66,'#2a3a9a']]){ blob(c,`M -70,${y} C -20,${y-8} 30,${y-8} 80,${y} L 80,${y+25} C 30,${y+17} -20,${y+17} -70,${y+25} Z`,tone(col,'b')); } c.globalAlpha=.3; blob(c,'M 26,-130 L 70,-130 L 60,-20 L 30,-20 Z','#3a1448'); c.restore(); line(c,K,1);
 cel(c,back?'M -88,-32 C -60,-50 60,-50 88,-32 C 66,-14 -66,-14 -88,-32 Z':'M -86,-30 C -60,-50 60,-52 94,-33 C 80,-14 44,-24 4,-25 C -36,-25 -66,-12 -86,-30 Z','#ff7a1a',{d:5}); }
function head(c,ch,ex,o){ o=o||{}; const E=EX[ex]||EX.neutro, kid=ch.kid, face=FACE[ch.face||(kid?'nino':'adulto')], sk=ch.skin, h=HAIR[ch.hair], big=(kid?1.22:1)*(ch.eyeK||1);
 if(h) cel(c,h.b,ch.hairc,{d:5});
 cel(c,'M -44,-4 C -58,-14 -62,2 -56,13 C -52,23 -46,24 -41,20 Z',sk,{d:3}); line(c,'M -47,3 C -52,2 -54,7 -49,12',.5);
 cel(c,face,sk,{d:8});
 c.save(); pa(c,face); c.clip();                         // sombra del flequillo y del pómulo
 blob(c,'M -60,-80 L 60,-80 L 50,-14 L 38,-22 L 26,-14 L 8,-24 L -8,-12 L -26,-22 L -40,2 L -46,30 L -60,30 Z',tone(sk,'s')); c.restore();
 if(!ch.old){ c.globalAlpha=.5; blob(c,'M -30,24 C -24,19 -10,19 -6,24 C -10,31 -25,31 -30,24 Z',mix(sk,'#ff4a4a',.45)); blob(c,'M 24,24 C 27,20 36,20 38,24 C 36,29 27,29 24,24 Z',mix(sk,'#ff4a4a',.45)); c.globalAlpha=1; if(kid||ch.fem){ line(c,'M -24,22 L -27,28',.45,'#c0503f'); line(c,'M -18,22 L -21,28',.45,'#c0503f'); line(c,'M -12,22 L -15,28',.45,'#c0503f'); } }
 const ey=kid?6:3; eye(c,-15,ey,1.02*big,1.02*big,ch,E[3],1); eye(c,24,ey,.82*big,1.0*big,ch,E[3]);
 const bw=ch.brow||1,bc=ch.browc||mix(ch.hairc,'#120814',.35);
 for(const [x,s,k] of [[-15,1,1],[24,-1,.82]]){ c.save(); c.translate(x,(kid?-19:-17)+E[1]-(ch.old?1:0)); c.rotate(-E[2]*s); c.scale(k*s,bw); blob(c,'M -15,3 C -8,-5 4,-6 14,-2 L 14,3 C 4,0 -6,1 -15,3 Z',bc); c.restore(); }
 blob(c,kid?'M 9,24 L 15,28 L 8,30 Z':'M 9,10 L 17,28 L 7,31 L 12,26 Z',tone(sk,'s')); line(c,kid?'M 9,25 C 13,26 14,28 10,30':'M 11,12 C 13,18 18,26 16,28 L 9,31',.6);
 if(ch.barba){ c.save(); pa(c,face); c.clip(); blob(c,'M -60,2 C -46,8 -42,22 -33,31 C -24,36 -20,33 -12,34 C -4,29 20,29 27,34 C 34,33 38,24 41,10 L 60,2 L 60,90 L -60,90 Z',tone(ch.barba,'b')); blob(c,'M 14,90 C 30,70 40,48 42,16 L 60,2 L 60,90 Z',tone(ch.barba,'s')); c.restore(); line(c,'M -41,14 C -38,24 -33,31 -24,34 M 41,12 C 38,24 34,32 28,34',.5,mix(ch.barba,'#120814',.4)); blob(c,'M -9,42 C -4,38 22,38 27,42 C 26,54 -6,55 -9,42 Z',tone(sk,'b')); blob(c,'M 9,34 C 0,31 -14,34 -18,43 C -10,43 1,43 9,40 C 17,43 25,43 30,41 C 27,33 17,31 9,34 Z',tone(ch.barba,'b')); }
 c.save(); c.translate(9,(kid?44:49)+(ch.face==='larga'?4:0)); const mt=o.talk&&Math.floor(boil*1.4)%2?(E[0]==='abierta'||E[0]==='llorar'?E[0]:'habla'):E[0]; if(ch.big) c.scale(1.12,1.12); (MOUTH[mt]||MOUTH.neutro)(c); c.restore();
 if(ch.old){ line(c,'M -8,34 C -13,39 -14,46 -12,52',.55); line(c,'M 26,34 C 30,39 30,45 28,50',.55); line(c,'M -20,-36 C -8,-40 12,-40 24,-36',.45); }
 if(ch.stubble){ c.save(); pa(c,face); c.clip(); c.globalAlpha=.24; blob(c,'M -46,18 C -36,34 -14,34 -4,38 C 8,34 26,34 44,18 L 44,80 L -46,80 Z','#2c2440'); c.restore(); }
 if(ch.must) cel(c,'M 9,35 C 0,30 -14,33 -20,45 C -12,46 0,45 8,42 C 17,45 27,45 32,43 C 27,32 17,30 9,35 Z',ch.must,{d:3});
 if(E[3]==='llorar'){ const k=(boil%6)/6; for(const [x,w] of [[-17,1],[27,.8]]){ blob(c,`M ${x-4*w},14 C ${x-6*w},34 ${x-7*w},50 ${x-3*w},${64} L ${x+4*w},${62} C ${x+5*w},46 ${x+4*w},30 ${x+4*w},14 Z`,'rgba(190,232,255,.86)'); blob(c,`M ${x-2},${18+k*30} C ${x-3},${26+k*30} ${x},${30+k*30} ${x+1},${22+k*30} Z`,'#fff'); } }
 if(h){ cel(c,h.f,ch.hairc,{d:6}); if(h.s&&!o.lod){ c.globalAlpha=.85; blob(c,h.s,tone(ch.hairc,'h2')&&mix(ch.hairc,ch.hairhi||'#ffb27a',.42)); c.globalAlpha=1; } }
 if(ch.side) cel(c,'M -48,-24 C -58,-16 -56,4 -46,14 L -38,-2 L -40,-24 Z',ch.side,{d:3});
 if(ch.mask){ cel(c,'M -43,20 C -24,14 24,12 42,18 C 44,34 32,60 4,70 C -20,64 -42,44 -43,20 Z','#a8dcf0',{d:4}); line(c,'M -36,32 C -14,28 18,27 38,31 M -30,44 C -10,41 14,40 33,43',.6,'#5a98b8'); line(c,'M -43,21 L -52,8 M -40,40 L -50,20',.6,'#e8f4fa'); }
 if(ch.glasses){ c.lineWidth=2.4; c.strokeStyle=ch.glasses; c.fillStyle='rgba(210,235,255,.22)'; for(const [x,w] of [[-15,17],[25,13]]){ c.beginPath(); if(c.roundRect) c.roundRect(x-w,-9,w*2,26,7); else c.rect(x-w,-9,w*2,26); c.fill(); c.stroke(); } c.beginPath(); c.moveTo(2,1); c.lineTo(12,1); c.moveTo(-32,0); c.lineTo(-46,-2); c.stroke(); c.save(); c.globalAlpha=.55; blob(c,'M -26,-6 L -18,-6 L -26,12 L -30,12 Z','#fff'); blob(c,'M 17,-6 L 22,-6 L 16,8 L 14,8 Z','#fff'); c.restore(); }
 const H=o.hat||ch.hat;
 if(H==='mascota'){ cel(c,'M -56,-26 C -66,-66 -30,-94 8,-92 C 44,-90 62,-62 54,-34 C 34,-46 -24,-46 -56,-26 Z',ch.hatc||'#6d5646',{d:9}); cel(c,'M -20,-40 C 10,-50 44,-48 66,-30 C 74,-20 58,-18 44,-24 C 22,-32 2,-32 -20,-30 Z',ch.hatc||'#6d5646',{d:4}); line(c,'M 6,-90 C 2,-74 0,-58 2,-46',.5); c.save(); c.globalAlpha=.3; line(c,'M -40,-70 L -20,-52 M -26,-82 L 0,-58 M 22,-86 L 40,-60',.4); c.restore(); }
 if(H==='copa') copa(c);
 if(H==='cordobes'){ cel(c,'M -38,-40 L -34,-88 C -10,-96 24,-96 38,-86 L 42,-40 Z',ch.hatc||'#2c2430',{d:9}); blob(c,'M -38,-48 L 42,-48 L 42,-40 L -38,-40 Z','#0d0710'); cel(c,'M -84,-36 C -60,-52 60,-54 88,-38 C 70,-26 -58,-22 -84,-36 Z',ch.hatc||'#2c2430',{d:4}); }
 if(ch.flower){ for(const [x,y,r] of [[-40,-52,1],[-26,-64,.8]]){ c.save(); c.translate(x,y); c.scale(r,r); cel(c,'M 0,-15 C 9,-18 16,-9 13,-1 C 19,8 9,17 1,13 C -8,19 -18,10 -14,1 C -19,-9 -9,-18 0,-15 Z',ch.flower,{d:4}); line(c,'M -5,-3 C 0,-9 7,-4 4,2 C 1,7 -6,4 -4,0',.5); c.restore(); } }
 if(ch.ear) cel(c,'M -52,24 C -58,30 -56,38 -50,38 C -44,38 -44,30 -48,24 Z',ch.ear,{d:2});
}
/* ---------- busto para los diálogos ---------- */
function bust(c,id,ex,o){ const ch=CH[id]; o=o||{}; const w=ch.kid?.8:ch.wide||1, sk=ch.skin;
 c.save(); if(o.flip) c.scale(-1,1); LW=2.7; jit=.55;
 ch._blink=(ex!=='pasmo')&&((boil+id.length*7)%43)<1;
 const by=ch.kid?60:78; c.save(); c.translate(0,by);
 cel(c,'M -20,-30 L -22,22 L 26,22 L 22,-30 Z',sk,{d:0}); blob(c,'M -20,-22 C -6,2 14,4 22,-20 L 24,2 C 10,14 -8,12 -21,4 Z',tone(sk,'s'));
 c.scale(w,1);
 cel(c,'M -22,14 C -50,22 -84,28 -96,56 C -104,90 -106,140 -106,190 L 112,190 C 112,140 108,88 98,56 C 86,28 54,22 26,14 C 12,30 -10,30 -22,14 Z',ch.c1,{d:12});
 (ch.dress||(()=>{}))(c);
 line(c,'M -66,92 C -70,120 -70,150 -68,190',.8); line(c,'M 72,92 C 76,120 76,150 74,190',.8);
 if(ch.scarf&&!o.noscarf) scarf(c,ch.scarf);
 c.restore();
 c.save(); const bob=o.talk?Math.sin(boil*1.3)*1.2:Math.sin(boil*.35)*.8; c.translate(o.talk?0:0,bob); if(ch.big2) c.scale(ch.big2,1); head(c,ch,ex,o); c.restore(); c.restore(); }
function scarf(c,k){ const r=k[0],w=k[1]; cel(c,'M -36,8 C -20,26 24,28 42,6 L 48,28 C 26,52 -22,50 -44,30 Z',w,{d:4}); c.save(); pa(c,'M -36,8 C -20,26 24,28 42,6 L 48,28 C 26,52 -22,50 -44,30 Z'); c.clip(); for(let i=-3;i<4;i+=2) blob(c,`M ${i*12-4},0 L ${i*12+9},0 L ${i*13+9},60 L ${i*13-4},60 Z`,tone(r,'b')); c.restore(); line(c,'M -36,8 C -20,26 24,28 42,6 L 48,28 C 26,52 -22,50 -44,30 Z',1);
 const t='M 12,38 L 42,34 L 50,118 L 20,122 Z'; cel(c,t,w,{d:4}); c.save(); pa(c,t); c.clip(); for(let i=0;i<4;i++) blob(c,`M 6,${46+i*24} L 60,${40+i*24} L 60,${52+i*24} L 6,${58+i*24} Z`,tone(r,'b')); c.restore(); line(c,t,1); for(let i=0;i<5;i++) line(c,`M ${22+i*6.5},122 L ${23+i*6.5},132`,.8,INK); }
const D={
 camiseta(col,tr){ return c=>{ line(c,'M -24,16 C -10,36 14,36 28,16',2.6,tr); line(c,'M -28,18 C -12,42 16,42 32,18',.7); }; },
 rayas(a){ return c=>{ c.save(); pa(c,'M -22,14 C -50,22 -84,28 -96,56 C -104,90 -106,140 -106,190 L 112,190 C 112,140 108,88 98,56 C 86,28 54,22 26,14 C 12,30 -10,30 -22,14 Z'); c.clip(); for(let i=-4;i<5;i++) blob(c,`M ${i*28-6},0 L ${i*28+8},0 L ${i*29+8},200 L ${i*29-6},200 Z`,tone(a,'b')); c.restore(); line(c,'M -22,14 C -12,30 12,30 26,14',1.6); }; },
 camisa(tie){ return c=>{ cel(c,'M -24,10 L -6,32 L -26,48 L -44,24 Z','#ffffff',{d:3}); cel(c,'M 28,10 L 10,32 L 30,48 L 46,22 Z','#ffffff',{d:3}); if(tie){ cel(c,'M -6,30 L 10,30 L 8,46 L -4,46 Z',tie,{d:2}); cel(c,'M -4,46 L 8,46 L 18,130 L 4,150 L -12,130 Z',tie,{d:4}); } else line(c,'M 2,34 L 4,190',.7); }; },
 pajarita(col){ return c=>{ D.camisa()(c); cel(c,'M 2,32 L -22,20 L -22,48 L 2,38 L 26,48 L 28,20 Z',col,{d:3}); }; },
 cazadora(inn,tr){ return c=>{ cel(c,'M -20,14 C -8,30 14,30 26,14 L 34,190 L -24,190 Z',inn,{d:5}); cel(c,'M -22,12 L -44,24 L -30,70 L -14,34 Z',tr,{d:3}); cel(c,'M 28,12 L 48,24 L 38,70 L 18,34 Z',tr,{d:3}); line(c,'M -24,60 L -22,190 M 34,60 L 34,190',.9); }; },
 chaqueta(inn,lap){ return c=>{ cel(c,'M -20,14 C -8,30 14,30 26,14 L 30,190 L -18,190 Z',inn,{d:4}); cel(c,'M -24,12 L -48,26 L -40,70 L -18,120 L -8,60 Z',lap,{d:4}); cel(c,'M 30,12 L 52,26 L 46,70 L 26,120 L 14,60 Z',lap,{d:4}); }; },
 delantal(col,ap){ return c=>{ line(c,'M -24,16 C -10,36 14,36 28,16',2,tone(col,'d')); cel(c,'M -48,80 L 54,80 L 60,190 L -54,190 Z',ap,{d:5}); line(c,'M -48,80 L -34,24 M 54,80 L 40,24',2.4,ap); }; },
 volantes(col,lun,z=4.6){ return c=>{ c.fillStyle=lun; for(let i=0;i<(z>5?28:22);i++){ const x=z>5?-88+(i%7)*30+((i/7|0)%2)*15:-92+((i*61.8)%188),y=z>5?72+(i/7|0)*27:66+(i*37.3)%112; if(z>5&&Math.abs(x)>84) continue; c.beginPath(); c.arc(x,y,z,0,7); c.fill(); } cel(c,'M -40,18 C -20,40 24,42 46,16 L 66,40 C 60,52 50,44 42,56 C 32,62 26,50 14,62 C 4,66 -2,54 -14,62 C -24,64 -30,50 -42,54 C -54,54 -58,44 -62,38 Z',lun,{d:5}); }; },
 rebeca(inn){ return c=>{ cel(c,'M -20,14 C -8,30 14,30 26,14 L 18,120 L 2,190 L -10,120 Z',inn,{d:4}); for(let i=0;i<4;i++){ c.fillStyle='#ffe9b0'; c.beginPath(); c.arc(10+i*2,108+i*22,3.4,0,7); c.fill(); } }; }
};
const R='#e0162b',W='#fff7ea';
const CH={
 pep7:{n:'PEP',kid:1,skin:'#f6bd95',hair:'pinchos',hairc:'#4a2a1c',eye:'#8a4a22',c1:W,dress:D.rayas(R),p:1.75,k:.085,c2:'#3a5aa8',c3:R},
 pep:{n:'PEP',skin:'#f2b48c',hair:'pinchos',hairc:'#4a2a1c',eye:'#8a4a22',c1:'#4f72b8',dress:D.cazadora(R,'#6b8fd0'),scarf:[R,W],p:1.2,c2:'#39456e',c3:'#f3ead8'},
 pep23:{n:'PEP',skin:'#f2b48c',hair:'pinchos',hairc:'#4a2a1c',eye:'#8a4a22',c1:'#32427c',dress:D.chaqueta(W,'#465aa0'),p:1.12,c2:'#2a2436',c3:'#1c1422'},
 pepg:{n:'PEP',skin:'#f2b48c',hair:'pinchos',hairc:'#4a2a1c',eye:'#8a4a22',c1:'#32427c',dress:D.chaqueta(W,'#465aa0'),scarf:[R,W],p:1.12,c2:'#2a2436',c3:'#1c1422'},
 jose:{n:'JOSÉ',old:1,skin:'#e3a17c',hair:'raya',hairc:'#e9e4ea',hairhi:'#ffffff',eye:'#6a4a2a',must:'#f1ecf2',browc:'#d8d0da',brow:1.4,hat:'mascota',hatc:'#7a614c',c1:'#8a5a3a',dress:D.chaqueta('#efe3cc','#74492e'),scarf:[R,W],p:.72,c2:'#4f4338',c3:'#2b2019'},
 joseg:{n:'JOSÉ',old:1,skin:'#e3a17c',hair:'raya',hairc:'#e9e4ea',hairhi:'#ffffff',eye:'#6a4a2a',must:'#f1ecf2',browc:'#d8d0da',brow:1.4,hat:'cordobes',c1:'#33283c',dress:D.chaqueta(W,'#463650'),scarf:[R,W],p:.72,c2:'#5b5266',c3:'#1c1422'},
 ana:{n:'ANA',old:1,fem:1,skin:'#eeb692',hair:'mono',hairc:'#c9c0cf',hairhi:'#ffffff',browc:'#9a8ea6',eye:'#5a6a3a',ear:R,c1:'#a8203c',dress:D.rebeca(W),p:1.42,c2:'#5a3a5a',c3:'#2b2019',skirt:1},
 anag:{n:'ANA',old:1,fem:1,skin:'#eeb692',hair:'mono',hairc:'#c9c0cf',hairhi:'#ffffff',browc:'#9a8ea6',eye:'#5a6a3a',ear:'#ffd24a',flower:R,c1:'#c01834',dress:D.volantes('#c01834',W),p:1.42,c2:'#c01834',c3:'#2b2019',skirt:2},
 primi:{n:'PRIMITIVO',skin:'#eeb08a',hair:'raya',hairc:'#2e2434',hairhi:'#7a7aa8',eye:'#4a3a2a',glasses:'#2a1c2c',face:'larga',c1:'#9ec2e4',dress:D.camisa('#8a1a30'),stubble:1,p:.82,c2:'#4a4a5c',c3:'#201822'},
 espe:{n:'ESPERANZA',fem:1,skin:'#f6c09c',hair:'melena',hairc:'#7a3c22',eye:'#4a7a4a',ear:'#ffd24a',c1:'#e8b04a',dress:D.chaqueta(W,'#d0922e'),p:1.5,c2:'#7a3a5a',c3:'#5a1a30',skirt:1},
 espeg:{n:'ESPERANZA',fem:1,skin:'#f6c09c',hair:'melena',hairc:'#7a3c22',eye:'#4a7a4a',ear:'#ffd24a',flower:'#ffd24a',c1:'#c01834',dress:D.volantes('#c01834',W),p:1.5,c2:'#c01834',c3:'#5a1a30',skirt:2},
 manue7:{n:'MANUE',kid:1,skin:'#e8a578',hair:'tupe',hairc:'#241a2c',hairhi:'#6a7ac8',eye:'#3a2a22',brow:1.7,c1:'#f2a02c',dress:D.camiseta(0,'#fff2c8'),p:1.6,c2:'#3a7a6a',c3:W},
 manue:{n:'MANUE',skin:'#e8a578',hair:'tupe',hairc:'#241a2c',hairhi:'#6a7ac8',eye:'#3a2a22',brow:1.9,face:'larga',c1:'#f09a28',dress:D.cazadora('#fff2d8','#ffc04a'),p:1.0,c2:'#4a4a62',c3:W},
 fede7:{n:'FEDE',kid:1,face:'ancha',skin:'#fac6a0',hair:'tazon',hairc:'#b0662c',hairhi:'#ffe08a',eye:'#3a6a9a',c1:'#28a89a',dress:D.camiseta(0,'#ffe26a'),p:1.68,c2:'#8a4a2a',c3:'#e8e0d0',big:1},
 fede:{n:'FEDE',face:'ancha',skin:'#fac6a0',hair:'tazon',hairc:'#b0662c',hairhi:'#ffe08a',eye:'#3a6a9a',c1:'#28a89a',dress:D.camiseta(0,'#ffe26a'),scarf:[R,W],p:.92,c2:'#6a5a48',c3:'#e8e0d0',big:1,wide:1.1,big2:1.05},
 miki:{n:'MIKI',skin:'#dc9a6c',hair:'rizos',hairc:'#2a1a1c',hairhi:'#8a6a4a',eye:'#2c7a4a',brow:1.3,c1:'#2f9a54',dress:D.delantal('#2f9a54','#f4ecdc'),stubble:1,p:.88,c2:'#3a3a48',c3:'#201822'},
 lola:{n:'LA LOLA',fem:1,skin:'#e8a47c',hair:'mono',hairc:'#2a1620',hairhi:'#a86ac8',eye:'#2a8a7a',flower:'#ffd02a',ear:'#ffd24a',c1:'#1f8aa8',dress:D.volantes('#1f8aa8',W),p:1.62,c2:'#1f8aa8',c3:'#a01830',skirt:2},
 yeye:{n:'EL NEGRO',skin:'#c98a60',hair:'melena',hairc:'#1f1826',hairhi:'#6a7ac8',eye:'#4a3420',brow:1.4,stubble:1,must:'#241a2c',c1:'#6a2a7a',dress:D.camisa(),p:.78,c2:'#2a2436',c3:'#1c1422'},
 paco:{n:'PACO EL DEL CABALLO',old:1,skin:'#c88a62',hair:'raya',hairc:'#5a4a52',eye:'#4a3420',must:'#4a3a42',hat:'cordobes',hatc:'#c8b89a',c1:'#5a6a4a',dress:D.chaqueta(W,'#46563a'),p:.66,c2:'#8a7a6a',c3:'#3a2418'}
};
Object.assign(CH,{ pepn:Object.assign({},CH.pepg,{hat:'copa',c1:W,dress:D.camiseta(0,R)}), pepv:Object.assign({},CH.pepg,{hat:0}),
 mingo:{n:'MINGO',skin:'#eaa87e',hair:'tupe',hairc:'#6a3a20',hairhi:'#e0a060',eye:'#3a6a4a',brow:1.5,stubble:1,c1:'#7a4428',dress:D.cazadora('#fff2d8','#9a5a36'),scarf:[R,W],p:.95,c2:'#3a4a6a',c3:'#201822'},
 jesus:{n:'JESUSITO',skin:'#e6a67e',hair:'rizos',hairc:'#2a1c20',hairhi:'#9a7a90',eye:'#6a4a2a',stubble:1,c1:'#4a7a3a',dress:D.cazadora('#fff2d8','#6aa050'),scarf:[R,W],p:.8,c2:'#4a4a5a',c3:W},
 am1:{n:'ALFONSO',skin:'#f4bc96',hair:'rizos',hairc:'#c88a3a',hairhi:'#ffe08a',eye:'#3a7a9a',c1:'#e0162b',dress:D.camiseta(0,'#fff7ea'),scarf:[R,W],p:1.08,c2:'#4a4a62',c3:W,wide:1.06},
 am2:{n:'FITO',skin:'#d8956a',hair:'raya',hairc:'#1f1826',hairhi:'#6a7ac8',eye:'#4a3420',must:'#1f1826',c1:'#2a3a7a',dress:D.camiseta(0,'#fff7ea'),scarf:[R,W],p:.7,c2:'#3a3a48',c3:'#201822'},
 kike:{n:'KIKE',skin:'#efb088',hair:'raya',hairc:'#3a2018',hairhi:'#c87a4a',eye:'#5a3a22',brow:1.6,face:'ancha',c1:'#3a7a8a',dress:D.cazadora('#fff2d8','#5aa0b0'),scarf:[R,W],p:.9,c2:'#4a4030',c3:W},
 pepb:Object.assign({},CH.pepg,{hair:'tupe',hairc:'#5a3420',hairhi:'#d89a5a',barba:'#5a3422',brow:1.35,c1:'#3a4a86'}),
 zby:{n:'EL CAMARERO',skin:'#fad0b0',hair:'raya',hairc:'#c8a060',hairhi:'#fff0b8',eye:'#4a8ab0',face:'larga',brow:1.2,c1:'#fff4e8',dress:D.delantal('#fff4e8','#2a2438'),p:.74,c2:'#2a2438',c3:'#1c1020'},
 estela:{n:'ESTELA',fem:1,skin:'#f8cbaa',hair:'melena',hairc:'#d9a650',hairhi:'#fff0b0',eye:'#4a6a7a',ear:'#ffd24a',c1:'#3a5a8a',dress:D.chaqueta(W,'#5a86c0'),p:1.38,c2:'#3a3a52',c3:'#e0162b'},
 estelag:{n:'ESTELA',fem:1,skin:'#f8cbaa',hair:'mono',hairc:'#d9a650',hairhi:'#fff0b0',eye:'#4a6a7a',ear:'#ffc21a',flower:'#ffc21a',c1:'#fffaf0',dress:D.volantes('#fffaf0','#ffc21a',7.5),lun:'#ffc21a',p:1.38,c2:'#fffaf0',c3:'#5a1a30',skirt:2},
 barista:{n:'IL BARISTA',skin:'#e0a07a',hair:'raya',hairc:'#1c1820',hairhi:'#6a7ac8',eye:'#3a2a1c',must:'#1c1820',c1:'#fff4e0',dress:D.delantal('#fff4e0','#1c1020'),p:.72,c2:'#1c1820',c3:'#1c1020'},
 gelat:{n:'LA GELATAIA',fem:1,skin:'#f0b890',hair:'rizos',hairc:'#6a2a1c',hairhi:'#e08a5a',eye:'#3a6a4a',ear:'#ff7ac0',c1:'#ff9ac8',dress:D.delantal('#ff9ac8','#fff4e0'),p:1.6,c2:'#fff4e0',c3:'#d86a9a'},
 pesca:{n:'IL PESCIVENDOLO',old:1,skin:'#d8987a',hair:'raya',hairc:'#8a8490',hairhi:'#ffffff',eye:'#3a5a7a',must:'#a8a0aa',c1:'#2a6a9a',dress:D.delantal('#2a6a9a','#e8f0f4'),p:.62,c2:'#2a3a4a',c3:'#e8b04a',wide:1.1},
 cassa:{n:'LA CASSIERA',fem:1,skin:'#f4c4a4',hair:'mono',hairc:'#e0b050',hairhi:'#fff0a8',eye:'#5a7a3a',c1:'#2f8a4a',dress:D.camiseta(0,'#fff4e0'),p:1.5,c2:'#3a3a48',c3:W},
 maggie:{n:'LA ENCARGADA',fem:1,skin:'#fbd0b4',hair:'mono',hairc:'#c8502a',hairhi:'#ffb070',eye:'#3a8a5a',ear:'#ffd24a',c1:'#e0162b',dress:D.camiseta(0,'#ffd24a'),p:1.4,c2:'#3a4a6a',c3:W},
 holan:{n:'EL DEL COFFEESHOP',skin:'#f8c8a4',hair:'melena',hairc:'#d8a840',hairhi:'#fff0a8',eye:'#3a8ac0',must:'#d8a840',stubble:1,c1:'#2a6a4a',dress:D.camiseta(0,'#ffd24a'),p:.75,c2:'#4a4a62',c3:W,wide:1.1},
 am3:{n:'JUAN',skin:'#efb48e',hair:'tazon',hairc:'#5a3018',hairhi:'#d8904a',eye:'#3a6a8a',brow:1.5,stubble:1,c1:'#3a8a7a',dress:D.camiseta(0,'#fff7ea'),scarf:[R,W],p:.86,c2:'#4a4a3a',c3:W},
 am4:{n:'DAVID',skin:'#e2a078',hair:'tupe',hairc:'#1c1820',hairhi:'#6a7ac8',eye:'#3a2a1c',brow:1.6,barba:'#241c26',c1:'#e8e0d0',dress:D.camiseta(0,'#e0162b'),scarf:[R,W],p:.84,c2:'#3a4a6a',c3:W},
 am5:{n:'DANI',skin:'#f8c4a0',hair:'raya',hairc:'#b8762c',hairhi:'#ffe08a',eye:'#3a7a9a',glasses:'#1c1020',c1:'#5a4a8a',dress:D.camiseta(0,'#fff7ea'),scarf:[R,W],p:1.02,c2:'#4a4a4a',c3:W},
 am6:{n:'ANTONIO',skin:'#dc9a70',hair:'pinchos',hairc:'#2a1a18',hairhi:'#a86a4a',eye:'#4a3420',stubble:1,face:'ancha',c1:'#d8782a',dress:D.camiseta(0,'#fff7ea'),scarf:[R,W],p:.78,c2:'#3a3a48',c3:W,wide:1.08},
 curro:{n:'EL CAMARERO DE CONIL',skin:'#c8845a',hair:'rizos',hairc:'#2a1a1c',hairhi:'#a87a5a',eye:'#3a2a1c',c1:'#fff4e8',dress:D.delantal('#fff4e8','#3a6aa0'),p:.86,c2:'#2a3a5a',c3:'#1c1020'},
 zsofi:{n:'LA CAMARERA',fem:1,skin:'#fbd0b0',hair:'melena',hairc:'#7a2a34',hairhi:'#ff9a8a',eye:'#3a8a7a',ear:'#ffd24a',c1:'#2a3a4a',dress:D.delantal('#2a3a4a','#e8584a'),p:1.4,c2:'#3a2a3a',c3:'#1c1020'},
 nino:{n:'UN NIÑO',kid:1,skin:'#e8ae86',hair:'tazon',hairc:'#3a2420',hairhi:'#a87a5a',eye:'#3a6a4a',c1:W,dress:D.rayas(R),p:1.75,k:.085,c2:'#3a3a52',c3:R},
 zurdo:{n:'',kid:1,skin:'#d8956a',hair:'rizos',hairc:'#1f1620',hairhi:'#6a4a5a',eye:'#3a2418',c1:W,dress:D.rayas(R),p:1.75,k:.085,c2:'#fff4e8',c3:'#1c1020'},
 cajero:{n:'EL DE LA VENTANILLA',old:1,skin:'#eeb692',hair:'raya',hairc:'#8a8090',hairhi:'#ffffff',glasses:'#2a1c2c',eye:'#4a5a6a',c1:'#f4ecdc',dress:D.camisa('#2f7a4a'),p:.9,c2:'#4a4a5c',c3:'#201822'} });
/* Primi, el hermano: un año más que Pep. Con 8, de joven y de mayor */
Object.assign(CH,{ primi8:{n:'PRIMI',kid:1,skin:'#f4b98f',hair:'tazon',hairc:'#5a3422',hairhi:'#d89a5a',eye:'#5a6a3a',brow:1.25,c1:R,dress:D.rayas(W),p:1.62,k:.085,c2:'#4a4a5c',c3:W},
 primih:{n:'PRIMI',skin:'#f0b088',hair:'raya',hairc:'#5a3422',hairhi:'#d89a5a',eye:'#5a6a3a',brow:1.35,c1:'#2f7f8f',dress:D.cazadora(W,'#4aa0b0'),p:1.06,c2:'#39456e',c3:W},
 primi44:{n:'PRIMI',skin:'#f0b088',hair:'raya',hairc:'#5a3422',hairhi:'#d89a5a',eye:'#5a6a3a',brow:1.35,barba:'#5a3422',c1:'#2f5f7f',dress:D.camisa(R),p:1.0,c2:'#39456e',c3:W} });
Object.assign(CH,{padre:Object.assign({},CH.primi)});

/* ---------- cuerpo entero ---------- */
function limb(c,pts,w,col,lw){ c.lineCap='round'; c.lineJoin='round'; const go=()=>{ c.beginPath(); c.moveTo(pts[0],pts[1]); for(let i=2;i<pts.length;i+=2) c.lineTo(pts[i]+rn(i,boil)*.2,pts[i+1]); }; c.strokeStyle=INK; c.lineWidth=w+lw*2; go(); c.stroke(); c.strokeStyle=tone(col,'s'); c.lineWidth=w; go(); c.stroke(); c.save(); c.translate(lx*w*.18,ly*w*.12); c.strokeStyle=tone(col,'b'); c.lineWidth=w*.58; go(); c.stroke(); c.restore(); }
/* pose: quieto | andar | correr | alzar | palmas | sentado | baile · vista: lado | espalda */
function fig(c,id,x,y,o){ o=o||{}; const ch=CH[id],kid=ch.kid,H=o.h||(kid?66:108),hk=H*(kid?.37:.25)/150,u=H/100,ph=o.ph||0,pose=o.pose||'quieto',back=o.back,lw=o.lw||Math.max(.8,H*.0105);
 c.save(); c.translate(x,y); if(o.dir<0) c.scale(-1,1); if(o.sh!==0){ c.fillStyle='rgba(20,6,34,.34)'; c.beginPath(); c.ellipse(0,1,19*u,4.2*u,0,0,7); c.fill(); }
 const mv=pose==='andar'||pose==='correr',A=pose==='correr'?1.5:1,s=mv?Math.sin(ph):0,bob=mv?Math.abs(Math.cos(ph))*2.2*u*A:Math.sin(boil*.35+x)*.3*u;
 const hip=(kid?-30:-46)*u,sh=(kid?-57:-74)*u,lean=pose==='correr'?5*u:0; c.translate(0,-bob);
 const lp=(k,sg)=>{ const a=s*sg*A; return [sg*2.6*u,hip,(sg*2.6+a*8+(a>0?2:0))*u,hip*.52,(sg*3+a*14)*u,(a<0?-Math.abs(a)*7:0)*u-2*u+bob]; };
 const lwid=(kid?7.8:7.6)*u; const arm=(sg,ang,ben)=>{ const L=(kid?13:16)*u,sx=(sg*(kid?8:9.4))*u+lean,sy=sh+4*u,ex=sx+Math.sin(ang)*L,ey=sy+Math.cos(ang)*L,hx2=ex+Math.sin(ang+ben)*L*.95,hy=ey+Math.cos(ang+ben)*L*.95; limb(c,[sx,sy,ex,ey,(ex+hx2*3)/4,(ey+hy*3)/4],(kid?6.2:5.8)*u,ch.sleeve||ch.c1,lw); c.fillStyle=INK; c.beginPath(); c.arc(hx2,hy,3.9*u,0,7); c.fill(); c.fillStyle=tone(ch.skin,'b'); c.beginPath(); c.arc(hx2,hy,Math.max(.1,3.9*u-lw),0,7); c.fill(); return [hx2,hy]; };
 let aL=s*.75*A-(mv?0:.16),aR=-s*.75*A+(mv?0:.16),bL=mv?.45:.12,bR=mv?.45:-.12; const w=Math.sin(ph);
 if(pose==='alzar'){ aL=-2.62+w*.16; aR=2.62+w*.16; bL=-.12; bR=.12; } if(pose==='palmas'){ const q=Math.abs(w); aL=.9-q*.1; aR=.6; bL=1.2+q*.3; bR=1.4-q*.2; } if(pose==='baile'){ aL=-2.5+w*.5; aR=1.5+w*.7; bL=-.7; bR=1.1; } if(pose==='mano'){ aR=2.5; bR=.1; } if(pose==='cruz'){ aL=.5; bL=1.9; aR=-.3; bR=1.6; }
 if(o.arm!==undefined){ aR=o.arm; bR=o.ben||0; } if(o.armL!==undefined){ aL=o.armL; bL=0; }
 let hand; if(!back) hand=arm(1,aR,bR);
 if(!ch.skirt){ limb(c,lp(0,-1),lwid,ch.c2,lw); limb(c,lp(0,1),lwid,ch.c2,lw); for(const sg of [-1,1]){ const q=lp(0,sg); c.save(); c.translate(q[4]+2.2*u,q[5]); cel2(c,`M ${-5*u},${-2.5*u} C ${-4*u},${-6*u} ${4*u},${-5*u} ${7.5*u},${-.5*u} L ${7.5*u},${2.6*u} L ${-5*u},${2.6*u} Z`,ch.c3,lw); c.restore(); } }
 else{ for(const sg of [-1,1]) limb(c,[sg*3*u,hip,sg*3*u+s*sg*4*u,-3*u],4.4*u,ch.skin,lw*.8); const f=ch.skirt===2,sw=(pose==='baile'?w*6:s*3)*u,wd=(f?21:13)*u,bt=(f?-4:-20)*u; cel2(c,`M ${-8*u},${hip-4*u} L ${8*u},${hip-4*u} C ${11*u},${hip*.5} ${wd*.8+sw},${bt-8*u} ${wd+sw},${bt} C ${wd*.5+sw},${bt+4*u} ${-wd*.5+sw},${bt+4*u} ${-wd+sw},${bt} C ${-wd*.7+sw},${bt-8*u} ${-11*u},${hip*.5} ${-8*u},${hip-4*u} Z`,ch.c2,lw,3*u); if(f&&ch.lun){ const an=q=>(8+13*Math.pow(q,1.7))*u,yy=q=>hip-4*u+(bt-hip+4*u)*q,dx=q=>sw*q; c.fillStyle=ch.lun; [.1,.24,.38,.52,.75,.88].forEach((q,i)=>{ const n=i<2?2:i<4?3:4; for(let k=0;k<n;k++){ const x=((k+.5+(i%2?.22:-.22)*(n>2?1:.6))/n*2-1)*an(q)*.86; c.beginPath(); c.arc(dx(q)+x,yy(q),1.65*u,0,7); c.fill(); } }); for(const q of [.62,.97]){ const w2=an(q)*1.03,y=yy(q),n=q<.8?5:7; let d=`M ${dx(q)-w2},${y-3*u} Q ${dx(q)},${y+1*u} ${dx(q)+w2},${y-3*u} L ${dx(q)+w2+u},${y+1.4*u} `; for(let k=0;k<n;k++){ const x1=dx(q)+w2+u-(2*w2+2*u)*(k+1)/n,xm=dx(q)+w2+u-(2*w2+2*u)*(k+.5)/n,e=1-Math.pow((k+1)/n*2-1,2); d+=`Q ${xm},${y+7*u} ${x1},${y+1.4*u+e*2.6*u} `; } cel2(c,d+'Z',ch.lun,lw*.75,1.5*u); } } else if(f){ c.fillStyle='#fff7ea'; for(let i=0;i<9;i++){ c.beginPath(); c.arc(((i*8.3)%20-10)*u+sw*(i%3)*.3,hip*.8+(i*11.7%30)*u,1.2*u,0,7); c.fill(); } c.lineWidth=lw*1.6; c.strokeStyle='#fff7ea'; c.beginPath(); c.moveTo(-wd*.86+sw,bt-7*u); c.quadraticCurveTo(sw,bt-2*u,wd*.86+sw,bt-7*u); c.stroke(); } }
 c.save(); c.translate(lean*.4,0); const tw=(kid?8.6:10.4)*u*(ch.wide?1.14:1);
 cel2(c,`M ${-tw+lean},${sh+3*u} C ${-tw*.6+lean},${sh-3*u} ${tw*.6+lean},${sh-3*u} ${tw+lean},${sh+3*u} C ${tw*.95},${sh+14*u} ${tw*.7},${hip-6*u} ${tw*.74},${hip+3*u} L ${-tw*.74},${hip+3*u} C ${-tw*.7},${hip-6*u} ${-tw*.95},${sh+14*u} ${-tw+lean},${sh+3*u} Z`,ch.c1,lw,3.4*u);
 if(ch.lun){ c.fillStyle=ch.lun; for(const [x,y] of [[-4.5,.42],[3.5,.36],[-.5,.58],[-5,.76],[5,.7],[1,.88]]){ c.beginPath(); c.arc(x*u+lean*.6,sh+(hip-sh)*y,1.6*u,0,7); c.fill(); } cel2(c,`M ${-9*u+lean},${sh-.5*u} Q ${lean},${sh+5*u} ${9*u+lean},${sh-.5*u} L ${11*u+lean},${sh+5*u} Q ${7.5*u+lean},${sh+10*u} ${4*u+lean},${sh+7*u} Q ${lean},${sh+12*u} ${-4*u+lean},${sh+7*u} Q ${-7.5*u+lean},${sh+10*u} ${-11*u+lean},${sh+5*u} Z`,ch.lun,lw*.8,1.6*u); }
 if(id==='pep7'){ c.fillStyle=tone(R,'b'); for(const q of [-6,0,6]) c.fillRect((q-1.2)*u+lean*.5,sh+2*u,2.4*u,hip-sh); }
 if((ch.scarf||o.scarf)&&o.scarf!==0){ const sy=sh+1*u; c.lineWidth=5.4*u+lw*1.4; c.strokeStyle=INK; c.beginPath(); c.moveTo(-6*u+lean,sy-2*u); c.quadraticCurveTo(lean,sy+3*u,6*u+lean,sy-2*u); c.stroke(); c.lineCap='butt'; c.lineWidth=5.4*u; c.strokeStyle=tone(W,'b'); c.stroke(); c.setLineDash([3*u,3*u]); c.strokeStyle=tone(R,'b'); c.stroke(); c.setLineDash([]); if(back||o.tail){ const fl=mv?-10*u:-3*u,wv=Math.sin(boil*.9)*3*u; c.beginPath(); c.moveTo(-4*u+lean,sy); c.quadraticCurveTo(fl-6*u,sy+8*u+wv,fl-10*u,sy+18*u+wv); c.lineWidth=5*u+lw*1.4; c.strokeStyle=INK; c.stroke(); c.lineWidth=5*u; c.strokeStyle=tone(W,'b'); c.stroke(); c.setLineDash([3*u,3*u]); c.strokeStyle=tone(R,'b'); c.stroke(); c.setLineDash([]); } }
 c.restore();
 const hy=sh-(kid?15:13.5)*u; c.save(); c.translate(lean+(back?0:1*u),hy); c.scale(hk,hk); const pl=LW,pj=jit; LW=Math.max(2.2,lw*.82/hk); jit=1.1;
 if(back){ headBack(c,ch,o); } else head(c,ch,o.ex||'neutro',{lod:1,talk:o.talk,hat:o.hat}); LW=pl; jit=pj; c.restore();
 const h2=arm(-1,aL,bL); if(back) hand=arm(1,aR,bR);
 if(o.hold) o.hold(c,h2,hand,u);
 if(pose==='alzar'&&(ch.scarf||o.scarf)&&o.banner!==0){ c.lineCap='butt'; const [ax,ay]=h2,[bx,by]=hand,my=Math.min(ay,by)-4*u+Math.sin(ph*1.3)*2*u; c.beginPath(); c.moveTo(ax-6*u,ay); c.quadraticCurveTo((ax+bx)/2,my,bx+6*u,by); c.lineWidth=9*u+lw*1.6; c.strokeStyle=INK; c.stroke(); c.lineWidth=9*u; c.strokeStyle=tone(W,'b'); c.stroke(); c.setLineDash([4*u,5*u]); c.strokeStyle=tone(R,'b'); c.stroke(); c.setLineDash([]); }
 c.restore(); return hand; }
function cel2(c,s,col,lw,d){ pa(c,s); c.fillStyle=tone(col,'s'); c.fill(); c.save(); c.clip(); c.translate(lx*(d||1.5),ly*(d||1.5)*.6); pa(c,s); c.fillStyle=tone(col,'b'); c.fill(); c.restore(); pa(c,s); c.lineJoin='round'; c.strokeStyle=INK; c.lineWidth=lw*1.5; c.stroke(); }
function headBack(c,ch,o){ const h=HAIR[ch.hair]; cel(c,'M -20,30 L -22,90 L 22,90 L 20,30 Z',ch.skin,{d:0}); cel(c,'M -42,-20 C -46,20 -32,46 0,48 C 32,46 46,20 42,-20 Z',ch.skin,{d:8}); cel(c,'M -46,-4 C -60,-14 -62,8 -54,18 L -42,20 Z',ch.skin,{d:3}); cel(c,'M 44,-4 C 58,-14 60,8 52,18 L 40,20 Z',ch.skin,{d:3});
 if(((o&&o.hat)||ch.hat)!=='mascota') cel(c,ch.hair==='rizos'||ch.hair==='melena'?'M -56,30 C -78,-4 -70,-86 0,-96 C 70,-86 76,-4 54,30 C 36,48 -36,48 -56,30 Z':'M -50,16 C -66,-30 -52,-86 0,-92 C 52,-86 64,-30 48,16 C 40,34 24,40 14,34 L 4,42 L -8,34 L -20,40 C -34,38 -44,30 -50,16 Z',ch.hairc,{d:9});
 if(((o&&o.hat)||ch.hat)==='mascota') cel(c,'M -44,0 C -44,24 -30,38 -16,34 L -4,39 L 6,34 L 16,38 C 32,36 44,24 44,0 Z',ch.hairc,{d:4});
 if(ch.hair==='mono') cel(c,'M -22,-66 C -34,-100 34,-100 24,-66 C 16,-50 -14,-50 -22,-66 Z',ch.hairc,{d:6}); if(ch.hair==='pinchos'||ch.hair==='tupe') cel(c,'M -44,-60 L -56,-78 L -30,-76 L -24,-102 L -4,-84 L 14,-104 L 22,-80 L 46,-86 L 42,-58 Z',ch.hairc,{d:6});
 const H=(o&&o.hat)||ch.hat; if(H==='mascota') cel(c,'M -56,-2 C -64,-60 -36,-94 0,-94 C 38,-94 64,-60 56,-2 C 30,10 -30,10 -56,-2 Z',ch.hatc||'#6d5646',{d:10}); if(H==='copa') copa(c,1); if(H==='cordobes'){ cel(c,'M -40,-40 L -36,-90 L 36,-90 L 40,-40 Z',ch.hatc||'#2c2430',{d:8}); cel(c,'M -88,-36 C -60,-54 60,-54 88,-36 C 60,-22 -60,-22 -88,-36 Z',ch.hatc||'#2c2430',{d:4}); } }
window.N7Cel={CH,head,bust,fig,cel,cel2,line,blob,pa,limb,mix,tone,INK,R,W,HAIR,
 frame(t){ boil=Math.floor(t*8); }, light(x,y,a){ lx=x; ly=y; amb=a||null; }, get boil(){ return boil; }, set lw(v){ LW=v; }, get lw(){ return LW; }, set jit(v){ jit=v; }, get jit(){ return jit; }};
})();
