/* Penalty Shootout · pixel art de 16 bits dibujado por código: grada viva, jugadores articulados y red que se mueve. */
(function(){
'use strict';
const A=window.CYCAudio, tone=A.tone, noise=A.noise, voices=A.voices;
const FB_CONFIG={apiKey:"AIzaSyDrGjk49cWt4xtf8Pi3md6uXAncuqYWRYs",authDomain:"castaycorajesvq-e11b2.firebaseapp.com",projectId:"castaycorajesvq-e11b2",
 storageBucket:"castaycorajesvq-e11b2.firebasestorage.app",messagingSenderId:"984601775147",appId:"1:984601775147:web:e97bc7d221fed6bc6eee6e"};
const FB=['app','auth','firestore'].map(n=>'https://cdn.jsdelivr.net/npm/firebase@10.12.2/firebase-'+n+'-compat.js');

/* Rivales de LaLiga con su nombre oficial. lvl: 1 fácil, 3 difícil. k: camiseta, dibujo, segundo color, pantalón y medias. */
const RIVALS=[
 {id:'rma',name:'Real Madrid C.F.',s:'R. Madrid',lvl:3,k:['#f4f4f8','','#e3b23c','#f4f4f8','#f4f4f8'],g:['#2fbf71','','#14301f','#2fbf71','#2fbf71']},
 {id:'fcb',name:'FC Barcelona',s:'Barcelona',lvl:3,k:['#a50044','v','#1b4a9c','#16336e','#16336e']},
 {id:'atm',name:'Club Atlético de Madrid',s:'Atlético',lvl:3,k:['#d3202e','v','#ffffff','#1f3f94','#d3202e']},
 {id:'rbb',name:'Real Betis Balompié',s:'Betis',lvl:2,k:['#0b9a4d','v','#ffffff','#ffffff','#0b9a4d']},
 {id:'vil',name:'Villarreal CF',s:'Villarreal',lvl:2,k:['#ffd91a','','#1e5aa8','#ffd91a','#ffd91a']},
 {id:'ath',name:'Athletic Club',s:'Athletic',lvl:2,k:['#d3202e','v','#ffffff','#181820','#181820']},
 {id:'val',name:'Valencia CF',s:'Valencia',lvl:2,k:['#f6f6f6','','#f58220','#181820','#f6f6f6'],g:['#f58220','','#181820','#181820','#f58220']},
 {id:'get',name:'Getafe CF',s:'Getafe',lvl:1,k:['#1458b8','','#ffffff','#1458b8','#1458b8']},
 {id:'cel',name:'RC Celta de Vigo',s:'Celta',lvl:1,k:['#8ec9ee','','#ffffff','#ffffff','#8ec9ee']},
 {id:'osa',name:'CA Osasuna',s:'Osasuna',lvl:1,k:['#c4161f','','#16224d','#16224d','#16224d']}
];
const SEV={shot:['#fbfbfd','','#d8152a','#fbfbfd','#1a1a22'],gk:['#ffd21c','','#1a1a22','#ffd21c','#ffd21c'],gk2:['#1fc2ae','','#0f3a4a','#1fc2ae','#1fc2ae']};
const INK='#140a1c', LKEY='jgRank2', KICK_T=2300, REDUCE=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const GOAL_PTS=[0,100,150,200],SAVE_LOW=[0,.8,.85,.9],SAVE_HIGH=[0,.25,.35,.45],CPU_WIDE=[0,.15,.10,.06],KEEP_LVL=2;
const saveP=(l,row)=>row===1?SAVE_LOW[l]:SAVE_HIGH[l];
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t, rnd=(a,b)=>a+Math.random()*(b-a), ri=n=>Math.floor(Math.random()*n);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const buzz=p=>{ try{ if(!A.mute&&navigator.vibrate) navigator.vibrate(p); }catch(e){} };
const mk=(w,h)=>{ const c=document.createElement('canvas'); c.width=Math.max(1,Math.round(w)); c.height=Math.max(1,Math.round(h)); return c; };
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const mul=(h,f)=>'rgb('+rgb(h).map(v=>Math.min(255,Math.round(v*f))).join(',')+')';

/* ---------- sonido ---------- */
let bed=null, chantAt=0;
const SFX={
 tap(){ tone(520,.06,'square',0,.13); },
 whistle(){ [0,.22].forEach((w,i)=>{ for(let j=0;j<(i?9:4);j++) tone(2350+(j%2)*130,.05,'square',w+j*.04,.09); }); },
 step(){ noise(.05,320,0,.22,.9); },
 kick(p){ noise(.1,240,0,1.1,.8); tone(170,.14,'sine',0,.6,45); if(p>.75) noise(.25,1600,.02,.2,.6); },
 net(){ noise(.35,2600,0,.35,.5); },
 glove(){ noise(.12,700,0,1,.8); tone(120,.12,'sine',0,.5,60); },
 post(){ tone(1150,.5,'triangle',0,.4,1090); tone(1730,.35,'sine',0,.2); },
 goal(){ noise(2.4,900,0,.6,.5,true); voices(12,232,305,1.6,560,.75); [523,659,784,1046,784,1046,1318].forEach((f,i)=>tone(f,.15,'square',.1+i*.09,.11)); },
 save(){ noise(1.8,900,0,.55,.5,true); voices(9,250,310,1.1,600,.6); [784,1046,1318].forEach((f,i)=>tone(f,.14,'square',.08+i*.08,.12)); },
 sad(){ voices(11,230,150,1.3,420,.8); [330,277,220].forEach((f,i)=>tone(f,.24,'triangle',i*.2,.2)); },
 boo(){ voices(10,168,118,1.5,330,.8); for(let i=0;i<4;i++) for(let j=0;j<6;j++) tone(2550+i*120+(j%2)*170,.05,'sine',.05+i*.24+j*.05,.07); },
 chant(){ [0,.42,.84,1.05,1.26].forEach(w=>{ tone(92,.16,'sine',w,.5,50); noise(.07,1500,w+.01,.3,.7); }); voices(8,196,220,.34,600,.42,1.6); voices(8,196,196,.3,560,.42,1.98); voices(8,262,247,.6,640,.46,2.34); },
 win(){ [523,523,523,698,880,784,698,784,1046].forEach((f,i)=>tone(f,.2,'square',[0,.13,.26,.39,.62,.85,.98,1.11,1.3][i],.12)); }
};
const sfx=(k,a)=>A.play(()=>SFX[k](a||0));
function bedOn(){ A.play(()=>{ if(bed&&bed.ac!==A.ac) bed=null; if(!bed) bed=A.crowd(); bed.level(.16); }); }
const bedLv=v=>A.play(()=>{ if(bed&&bed.ac===A.ac) bed.level(v); });

/* =====================================================================
   PIXEL ART
   ===================================================================== */
let W=270,H=560,cv=null,cx=null,G=null,Y={};            // lienzo de baja resolución que el navegador amplía sin suavizar
/* Recorta el borde suave, da volumen por el canto y perfila en tinta: convierte un dibujo en sprite. */
function pixelize(c){
 const g=c.getContext('2d'),w=c.width,h=c.height,im=g.getImageData(0,0,w,h),d=im.data,on=new Uint8Array(w*h);
 for(let i=0;i<on.length;i++) on[i]=d[i*4+3]>118?1:0;
 for(let y=0;y<h;y++) for(let x=0;x<w;x++){
  const i=y*w+x,p=i*4;
  if(on[i]){
   let f=1; if(x+3>=w||!on[i+3]||!on[i+2]) f=.72; else if(x<2||!on[i-1]||!on[i-2]||y<1||!on[i-w]) f=1.12;
   for(let k=0;k<3;k++) d[p+k]=Math.min(255,Math.round(d[p+k]*f/17)*17); d[p+3]=255;
  }else if((x>0&&on[i-1])||(x<w-1&&on[i+1])||(y>0&&on[i-w])||(y<h-1&&on[i+w])){ d[p]=20; d[p+1]=10; d[p+2]=28; d[p+3]=255; }
  else d[p+3]=0;
 }
 g.putImageData(im,0,0); return c;
}
const FONT='"Press Start 2P",monospace';
function ptext(t,col,bg,pad,sz){                         // texto de píxel nítido
 const s=sz||8,c=mk(t.length*s+(pad||0)*2,s+(pad||0)*2),g=c.getContext('2d',{willReadFrequently:true});
 g.font=s+'px '+FONT; g.textBaseline='top'; g.fillStyle=col; g.fillText(t,pad||0,(pad||0),c.width-(pad||0)*2);
 const im=g.getImageData(0,0,c.width,c.height),d=im.data,k=rgb(col),b=bg?rgb(bg):null;
 for(let i=0;i<d.length;i+=4){ const o=d[i+3]>105,q=o?k:b; if(q){ d[i]=q[0]; d[i+1]=q[1]; d[i+2]=q[2]; d[i+3]=255; } else d[i+3]=0; }
 g.putImageData(im,0,0); return c;
}

/* ---------- aficionados: 20 x 30 píxeles, cinco posturas ---------- */
const SKIN=['#f6c9a0','#e8ae80','#c98a5c','#8f5a3a'],HAIR=['#2a1812','#5a3218','#a8642a','#e0b050','#15121c','#8a8a92'];
function fan(o,pose){                                    // 0 quieto · 1 brazos arriba · 2 bufanda en alto · 3 manos a la cabeza · 4 palmas · 5 pañuelo
 const c=mk(22,32),g=c.getContext('2d'),r=(x,y,w,h,k)=>{ g.fillStyle=k; g.fillRect(x+1,y+1,w,h); };
 const sk=o.skin,sd=mul(sk,.78),R='#d8152a',Wt='#fbf7f2';
 const body=()=>{ const b=o.kit; r(5,16,10,14,b===1?R:b===2?'#1d1a26':Wt);
  if(b===0){ r(6,16,2,14,R); r(10,16,2,14,R); r(14,16,1,14,R); }
  if(b===1){ r(9,16,2,14,Wt); } if(b===3){ r(5,16,10,1,R); r(8,20,4,1,R); r(8,22,4,1,R); r(8,20,1,3,R); }
  if(b===2){ r(5,20,10,2,R); r(5,23,10,1,Wt); } r(13,17,2,13,'rgba(20,10,28,.28)'); };
 const slv=o.kit===1?R:o.kit===2?'#1d1a26':Wt, cuff=o.kit===1?Wt:R;
 body();
 if(o.scarf&&pose!==2){ r(5,15,10,3,R); r(7,15,2,3,Wt); r(11,15,2,3,Wt); r(6,18,3,7,R); r(6,20,3,2,Wt); r(6,24,3,1,Wt); }
 // cabeza
 const hy=pose===1||pose===2?5:6;
 r(8,hy+9,4,2,sd); r(6,hy,8,9,sk); r(5,hy+3,1,3,sd); r(14,hy+3,1,3,sd); r(12,hy+1,2,8,sd);
 const h=o.hair;
 if(o.hat===1){ r(5,hy-3,10,4,R); r(5,hy-1,10,1,Wt); r(9,hy-5,2,2,Wt); }                    // gorro con pompón
 else if(o.hat===2){ r(5,hy-2,10,3,R); r(13,hy,4,1,mul(R,.7)); r(8,hy-2,3,2,Wt); }           // visera
 else if(o.hat===3){ r(5,hy-3,2,4,R); r(8,hy-4,2,5,Wt); r(11,hy-4,2,5,R); r(13,hy-3,2,4,Wt); r(5,hy,10,1,R); } // gorro de arlequín
 else if(o.long){ r(5,hy-2,10,3,h); r(4,hy,2,10,h); r(14,hy,2,10,h); }
 else{ r(6,hy-2,8,3,h); r(5,hy-1,1,4,h); r(14,hy-1,1,4,h); }
 const ey=hy+4;
 if(o.glass){ r(6,ey-1,3,3,'#1d1a26'); r(11,ey-1,3,3,'#1d1a26'); r(9,ey,2,1,'#1d1a26'); }
 else if(pose===3){ r(7,ey,2,1,INK); r(11,ey,2,1,INK); } else{ r(7,ey-1,2,2,'#fff'); r(11,ey-1,2,2,'#fff'); r(8,ey-1,1,2,INK); r(11,ey-1,1,2,INK); }
 if(o.paint){ r(6,ey+2,2,1,R); r(6,ey+3,2,1,Wt); r(12,ey+2,2,1,R); r(12,ey+3,2,1,Wt); }
 if(o.beard){ r(6,ey+2,8,3,h); }
 if(pose===1||pose===2||pose===5){ r(8,ey+2,4,3,'#6a0f1c'); r(8,ey+2,4,1,'#fff'); } else if(pose===3) r(8,ey+3,4,1,'#6a0f1c'); else r(8,ey+2,4,1,'#a04a3a');
 // brazos
 if(pose===0){ r(3,17,2,8,slv); r(15,17,2,8,slv); r(3,24,2,1,cuff); r(15,24,2,1,cuff); r(3,25,2,3,sk); r(15,25,2,3,sk); }
 else if(pose===1){ r(3,11,2,8,slv); r(15,11,2,8,slv); r(2,4,2,8,sk); r(16,4,2,8,sk); r(1,2,3,3,sk); r(16,2,3,3,sk); }
 else if(pose===2){ r(3,10,2,9,slv); r(15,10,2,9,slv); r(2,4,2,7,sk); r(16,4,2,7,sk); r(0,0,20,5,R); for(let i=0;i<4;i++) r(2+i*5,0,2,5,Wt); r(0,5,1,2,Wt); r(19,5,1,2,Wt); }
 else if(pose===3){ r(3,13,2,6,slv); r(15,13,2,6,slv); r(4,8,2,6,sk); r(14,8,2,6,sk); r(5,hy-1,3,3,sk); r(12,hy-1,3,3,sk); }
 else if(pose===4){ r(4,18,3,3,slv); r(13,18,3,3,slv); r(7,17,3,3,sk); r(10,17,3,3,sk); }
 else{ r(3,17,2,8,slv); r(3,25,2,3,sk); r(15,11,2,8,slv); r(16,4,2,8,sk); r(15,0,6,5,'#fff'); r(16,4,4,2,'#d8d4e0'); }
 return pixelizeFan(c);
}
function pixelizeFan(c){                                 // solo contorno
 const o=mk(c.width,c.height),g=o.getContext('2d'); const s=mk(c.width,c.height),q=s.getContext('2d'); q.drawImage(c,0,0); q.globalCompositeOperation='source-in'; q.fillStyle=INK; q.fillRect(0,0,s.width,s.height);
 [[1,0],[-1,0],[0,1],[0,-1]].forEach(d=>g.drawImage(s,d[0],d[1])); g.drawImage(c,0,0); return o;
}
function scaled(c,k,dark){
 const o=mk(c.width*k,c.height*k),g=o.getContext('2d'); g.imageSmoothingEnabled=false; g.drawImage(c,0,0,o.width,o.height);
 if(dark){ g.globalCompositeOperation='source-atop'; g.fillStyle='rgba(28,8,40,'+dark+')'; g.fillRect(0,0,o.width,o.height); } return o;
}
let SPR=null,rows=[],flags=[],signs=[],cloths=[],bgc=null,LED=null,smokeC={};
function buildFans(){
 const base=[]; for(let i=0;i<26;i++) base.push([0,1,2,3,4,5].map((o=>p=>fan(o,p))({skin:SKIN[ri(4)],hair:HAIR[ri(6)],kit:[0,0,0,1,3,3,2][ri(7)],hat:[0,0,0,0,1,2,3][ri(7)],long:Math.random()<.35,glass:Math.random()<.14,beard:Math.random()<.2,paint:Math.random()<.22,scarf:Math.random()<.55})));
 SPR={L:base,M:base.map(f=>f.map(c=>scaled(c,.78,.16))),S:base.map(f=>f.map(c=>scaled(c,.55,.38)))};
}
function clothBanner(t,a,b){                             // pancarta de tela colgada
 const x=ptext(t,b,null,0),c=mk(x.width+14,17),g=c.getContext('2d'); g.fillStyle=INK; g.fillRect(0,0,c.width,17); g.fillStyle=a; g.fillRect(1,1,c.width-2,15);
 g.fillStyle='rgba(0,0,0,.18)'; for(let i=9;i<c.width;i+=23) g.fillRect(i,1,3,15); g.fillStyle='rgba(255,255,255,.2)'; for(let i=14;i<c.width;i+=23) g.fillRect(i,1,2,15);
 g.fillStyle=b; g.fillRect(1,2,c.width-2,1); g.fillRect(1,14,c.width-2,1); g.drawImage(x,7,5); return c;
}
function sign(t,a,b){ const x=ptext(t,b,null,0),c=mk(x.width+8,30),g=c.getContext('2d'); g.fillStyle='#8a5a2c'; g.fillRect(c.width/2-1,14,3,16); g.fillStyle=INK; g.fillRect(0,0,c.width,16); g.fillStyle=a; g.fillRect(1,1,c.width-2,14); g.fillStyle='rgba(0,0,0,.15)'; g.fillRect(1,12,c.width-2,3); g.drawImage(x,4,4); return c; }
function flagTex(k){
 const c=mk(46,30),g=c.getContext('2d'),R='#d8152a',Wt='#fbf7f2';
 if(k===0) for(let i=0;i<6;i++){ g.fillStyle=i%2?Wt:R; g.fillRect(i*8,0,8,30); }
 else if(k===1){ g.fillStyle=Wt; g.fillRect(0,0,46,30); g.fillStyle=R; g.fillRect(0,0,46,7); g.fillRect(0,23,46,7); g.drawImage(ptext('1890',R),7,11); }
 else if(k===2){ g.fillStyle=R; g.fillRect(0,0,46,30); g.drawImage(ptext('SFC',Wt),12,11); }
 else for(let y=0;y<4;y++) for(let x=0;x<6;x++){ g.fillStyle=(x+y)%2?Wt:R; g.fillRect(x*8,y*8,8,8); }
 return c;
}
function layout(){                                       // coloca grada, vallas, portería y campo según el alto de la pantalla
 const gl=Math.round(H*.475); Y={gl,spot:Math.round(H*.765),bd:gl-31};
 G={x0:36,x1:234,y0:gl-80,y1:gl}; G.cw=(G.x1-G.x0)/3; G.ch=(G.y1-G.y0)/2;
 rows=[]; const add=(k,y,st,off)=>{ const n=Math.ceil(W/st)+1,r=[]; for(let i=0;i<n;i++) r.push({x:Math.round(i*st-st*.5+(off?st/2:0)+rnd(-1,1)),i:ri(SPR.L.length),f:Math.random()*6.28,p:Math.random()}); rows.push({k,y,r}); };
 let y=Y.bd-31, i=0; add('L',y,18,0); y-=17; add('L',y,18,1); y-=17; add('L',y,18,0); const r1=y-13; y=r1-22;
 for(i=0;i<3;i++){ add('M',y,15,i%2); y-=13; } const r2=y+3; y=r2-16;
 for(i=0;y>-16;i++){ add('S',y,11,i%2); y-=9; }
 rows.reverse(); Y.r1=r1; Y.r2=r2;
 cloths=[{c:clothBanner('VAMOS MI SEVILLA','#d8152a','#ffffff'),x:3,y:r1},{c:clothBanner('NERVIÓN','#fbf7f2','#d8152a'),x:W-73,y:r1},{c:clothBanner('CASTA Y CORAJE','#1d1a26','#ffd21c'),x:8,y:r2},{c:clothBanner('SEVILLISTAS','#fbf7f2','#d8152a'),x:W-108,y:r2}];
 flags=[[10,Y.r1+2,1,0],[W-12,Y.r1+2,1,2],[84,Y.r2+2,1,1],[W-78,Y.r2+2,1,3]].map((f,j)=>({x:f[0],y:f[1],s:f[2],t:flagTex(f[3]),f:j*1.7}));
 signs=[{c:sign('¡GOL!','#ffd21c','#d8152a'),x:4},{c:sign('PÁRALO','#ffffff','#1d1a26'),x:W-60},{c:sign('♥','#d8152a','#ffffff'),x:118}].map((s,j)=>({...s,f:j*2}));
 // fijo: cemento, vallas y césped
 bgc=mk(W,H); const g=bgc.getContext('2d'); g.fillStyle='#2a0d22'; g.fillRect(0,0,W,Y.bd);
 for(let q=0;q<Y.bd;q+=9){ g.fillStyle='#3a1430'; g.fillRect(0,q,W,2); }
 for(const x of [64,W-72]){ g.fillStyle='#4a2140'; g.fillRect(x,0,9,Y.bd); }
 for(const q of [r1,r2]){ g.fillStyle='#5a2a4a'; g.fillRect(0,q-2,W,2); g.fillStyle=INK; g.fillRect(0,q,W,17); }
 let yy=Y.bd+15,n=0; const top=yy; while(yy<H){ const h=Math.max(4,Math.round(5+n*2.6)); g.fillStyle=n%2?'#2f9140':'#3aa54c'; g.fillRect(0,yy,W,h); g.fillStyle=n%2?'#2a8439':'#349a45'; for(let u=0;u<W*h/26;u++) g.fillRect(ri(W),yy+ri(h),1+ri(2),1); yy+=h; n++; }
 for(let u=0;u<90;u++){ g.fillStyle=u%3?'#4fc062':'#247532'; const yq=top+ri(H-top); g.fillRect(ri(W),yq,1,1+Math.round((yq-top)/90)); }
 for(let u=0;u<46;u++){ g.fillStyle=['#fff','#f2dcdc','#e9707c'][u%3]; const yq=top+2+Math.pow(Math.random(),2)*(H-top)*.6; g.fillRect(ri(W),yq,2,1); } // papelillos
 g.fillStyle='rgba(10,4,24,.28)'; g.fillRect(0,top,W,5);
 g.fillStyle='#f4fff2'; g.fillRect(0,gl,W,2); const L=(x0,y0,x1,y1)=>line(g,x0,y0,x1,y1,2);
 const ay=Y.gl+(Y.spot-Y.gl)*.42; L(18,gl,4,ay); L(W-18,gl,W-4,ay); L(4,ay,W-4,ay); L(-30,H,-2,ay+60);
 const by=Math.min(H-2,Y.spot+(H-Y.spot)*.72); L(0,by,W,by);
 g.fillRect(W/2-4,Y.spot+3,9,3); g.fillRect(W/2-2,Y.spot+2,5,5);
 led('CASTAYCORAJESVQ  ♥  ME LATE TU ESCUDO  ♥  ¡VAMOS MI SEVILLA!  ♥  ','#ff4a4a');
}
function led(t,c){ LED={t,c:ptext(t,c),x:0}; }
function line(g,x0,y0,x1,y1,w){ const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0; for(let i=0;i<=n;i++) g.fillRect(Math.round(lerp(x0,x1,i/(n||1))),Math.round(lerp(y0,y1,i/(n||1))),w||1,w&&w>1?2:1); }

/* ---------- jugadores: esqueleto articulado ---------- */
/* Ángulos en grados: 0 abajo, 90 derecha, -90 izquierda, 180 arriba. t = giro del cuerpo. s* = acortamiento por perspectiva. */
const PZ=(o)=>Object.assign({t:0,h:0,la:-22,lf:-14,ra:22,rf:14,lt:-7,ls:-3,rt:7,rs:3,lk:1,rk:1,sq:1,z:0},o);
const POSE={
 idle:PZ({}), idle2:PZ({la:-26,lf:-20,ra:26,rf:20,sq:.98}),
 run1:PZ({t:5,la:-48,lf:-130,ra:30,rf:62,lt:-10,ls:-4,rt:12,rs:26,rk:.62,z:2}), run2:PZ({t:-3,la:-30,lf:-62,ra:48,rf:130,lt:-12,ls:-26,lk:.62,rt:8,rs:3,z:2}),
 back:PZ({t:9,h:-6,la:-82,lf:-104,ra:58,rf:44,lt:-13,ls:-2,rt:30,rs:78,rk:.86}),
 kick:PZ({t:-10,h:6,la:-104,lf:-128,ra:66,rf:96,lt:-4,ls:2,rt:-24,rs:-38,rk:.8,z:1}), follow:PZ({t:-14,h:8,la:-96,lf:-112,ra:74,rf:104,lt:0,ls:4,rt:-46,rs:-62,rk:.74,z:3}),
 watch:PZ({la:-30,lf:22,ra:30,rf:-22,lt:-10,rt:10}),
 joy:PZ({la:-142,lf:-172,ra:142,rf:172,lt:-20,ls:18,rt:20,rs:-18,z:10}), joy2:PZ({la:-150,lf:-150,ra:150,rf:150,lt:-10,rt:10,sq:.94}),
 sad:PZ({t:0,h:0,la:-128,lf:138,ra:128,rf:-138,lt:-9,rt:9}), knees:PZ({h:4,la:-20,lf:18,ra:20,rf:-18,lt:-30,ls:30,rt:30,rs:-30,sq:.8}),
 gk1:PZ({la:-58,lf:-34,ra:58,rf:34,lt:-28,ls:6,rt:28,rs:-6,sq:.97}), gk2:PZ({la:-70,lf:-52,ra:70,rf:52,lt:-32,ls:12,rt:32,rs:-12,sq:.9}),
 gkwave:PZ({la:-128,lf:-150,ra:128,rf:150,lt:-24,ls:4,rt:24,rs:-4}),
 low:PZ({t:-80,h:-4,la:-96,lf:-92,ra:-112,rf:-100,lt:62,ls:88,rt:84,rs:52,rk:.8}), mid:PZ({t:-58,h:-2,la:-112,lf:-118,ra:-132,rf:-124,lt:40,ls:72,rt:66,rs:20,rk:.8}), high:PZ({t:-40,la:-136,lf:-142,ra:-150,rf:-146,lt:24,ls:44,rt:44,rs:4,rk:.8}),
 up:PZ({la:-168,lf:-176,ra:168,rf:176,lt:-8,ls:4,rt:14,rs:28}), block:PZ({la:-30,lf:26,ra:30,rf:-26,lt:-40,ls:34,rt:40,rs:-34,sq:.86})
};
const flip=p=>Object.assign({},p,{t:-p.t,h:-p.h,la:-p.ra,lf:-p.rf,ra:-p.la,rf:-p.lf,lt:-p.rt,ls:-p.rs,rt:-p.lt,rs:-p.ls,lk:p.rk,rk:p.lk});
const mix=(a,b,t)=>{ const o={}; for(const k in a) o[k]=lerp(a[k],b[k],t); return o; };
const V=(p,a,l)=>[p[0]+Math.sin(a*Math.PI/180)*l,p[1]+Math.cos(a*Math.PI/180)*l];
function bones(p){                                       // puntos del esqueleto con los pies en y=0
 const t=p.t,up=l=>q=>V(q,180-t,l),hip=[0,0],per=(q,l)=>[q[0]+Math.cos(t*Math.PI/180)*l,q[1]+Math.sin(t*Math.PI/180)*l];
 const nk=up(29*p.sq)(hip),sL=per(up(26*p.sq)(hip),-12),sR=per(up(26*p.sq)(hip),12),hL=per(hip,-5.5),hR=per(hip,5.5);
 const eL=V(sL,p.la,13),eR=V(sR,p.ra,13),wL=V(eL,p.lf,12),wR=V(eR,p.rf,12),kL=V(hL,p.lt,21*p.lk*p.sq),kR=V(hR,p.rt,21*p.rk*p.sq),fL=V(kL,p.ls,21*p.lk*p.sq),fR=V(kR,p.rs,21*p.rk*p.sq);
 const hd=V(nk,180-t-p.h,9), B={hip,nk,sL,sR,hL,hR,eL,eR,wL,wR,kL,kR,fL,fR,hd}, low=Math.max(fL[1],fR[1],hip[1]+8,sL[1]+4,sR[1]+4)+3;
 for(const k in B) B[k]=[B[k][0],B[k][1]-low]; return B;
}
const DIG={'9':'111101111001111','1':'010110010010111','7':'111001010010010'};
function figure(p,kit,o){                                // o: {s escala, back, num, gk, hair, skin, stache}
 const s=o.s,z=Math.ceil(170*s),c=mk(z,z),g=c.getContext('2d',{willReadFrequently:true}),B=bones(p),sk=o.skin||'#efb98a',[sh,pat,ac,st,so]=kit;
 g.translate(z/2,z*.8); g.scale(s,s); g.lineCap='round'; g.lineJoin='round';
 const seg=(a,b,w,col,cap)=>{ g.lineCap=cap||'round'; g.strokeStyle=INK; g.lineWidth=w+1.9; g.beginPath(); g.moveTo(a[0],a[1]); g.lineTo(b[0],b[1]); g.stroke(); g.strokeStyle=col; g.lineWidth=w; g.beginPath(); g.moveTo(a[0],a[1]); g.lineTo(b[0],b[1]); g.stroke(); };
 const at=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
 const leg=(h,k,f,ang,side)=>{
  seg(h,k,8.5,sk); seg(k,f,6.4,sk); seg(at(k,f,.22),f,7,so); g.lineCap='butt'; g.strokeStyle=o.gk?'#fff':ac; g.lineWidth=7; const q=at(k,f,.24),q2=at(k,f,.34); g.beginPath(); g.moveTo(q[0],q[1]); g.lineTo(q2[0],q2[1]); g.stroke();
  const d=o.back?V(f,ang*.6+(side<0?-28:28),4):V(f,side<0?-52:52,6); seg(V(f,0,1),d,6.4,'#17131f'); g.strokeStyle='#fff'; g.lineWidth=1.6; const m=at(f,d,.5); g.beginPath(); g.moveTo(m[0]-1.5,m[1]-2); g.lineTo(m[0]+1.5,m[1]+1); g.stroke();
  seg(h,at(h,k,.66),11.5,st,'butt');
 };
 leg(B.hL,B.kL,B.fL,p.ls,-1); leg(B.hR,B.kR,B.fR,p.rs,1);
 seg([B.hL[0],B.hL[1]-1],[B.hR[0],B.hR[1]-1],11,st);
 const arm=(a,e,w)=>{ if(o.gk){ seg(a,e,8,mulh(sh,.86)); seg(e,w,7,mulh(sh,.86)); const h=V(w,Math.atan2(w[0]-e[0],w[1]-e[1])*180/Math.PI,3.5); g.fillStyle=INK; dot(h,7.4); g.fillStyle='#fff'; dot(h,6.3); g.fillStyle=ac==='#ffffff'?'#d8152a':ac; g.fillRect(h[0]-3.5,h[1]-1,7,2.4); }
  else{ seg(a,e,7,sk); seg(e,w,5.8,sk); g.fillStyle=INK; dot(w,4.6); g.fillStyle=sk; dot(w,3.7); seg(a,at(a,e,.72),9,sh); g.strokeStyle=ac; g.lineWidth=9; const q=at(a,e,.62),q2=at(a,e,.74); g.lineCap='butt'; g.beginPath(); g.moveTo(q[0],q[1]); g.lineTo(q2[0],q2[1]); g.stroke(); } };
 const dot=(q,r)=>{ g.beginPath(); g.arc(q[0],q[1],r,0,7); g.fill(); }, mulh=(h,f)=>{ const v=rgb(h).map(x=>Math.round(x*f)); return 'rgb('+v+')'; };
 // torso
 g.save(); g.translate(B.hip[0],B.hip[1]); g.rotate(p.t*Math.PI/180); const th=29*p.sq;
 const T=()=>{ g.beginPath(); g.moveTo(-9,2); g.lineTo(-10,-10); g.lineTo(-14.5,-th+6); g.quadraticCurveTo(-14,-th,-7,-th-.5); g.lineTo(7,-th-.5); g.quadraticCurveTo(14,-th,14.5,-th+6); g.lineTo(10,-10); g.lineTo(9,2); g.closePath(); };
 T(); g.strokeStyle=INK; g.lineWidth=2.4; g.stroke(); g.fillStyle=sh; g.fill(); g.save(); T(); g.clip();
 if(pat==='v'){ g.fillStyle=ac; for(let i=-2;i<=2;i++) g.fillRect(i*6.6-1.7,-th-3,3.4,th+8); }
 g.fillStyle='rgba(30,8,50,.2)'; g.beginPath(); g.moveTo(5,-th); g.lineTo(16,-th); g.lineTo(16,4); g.lineTo(2,4); g.quadraticCurveTo(9,-12,5,-th); g.fill();
 g.strokeStyle='rgba(30,8,50,.28)'; g.lineWidth=1.2; g.beginPath(); g.moveTo(-8,-5); g.lineTo(-2,-8); g.moveTo(8,-4); g.lineTo(3,-8); g.moveTo(-10,-14); g.lineTo(-5,-13); g.stroke();
 g.fillStyle=pat==='v'?'#fff':ac; g.fillRect(-6,-th-1,12,2.4);
 if(o.num&&o.back){ const bg=pat==='v'; if(bg){ g.fillStyle=sh; g.fillRect(-7,-th+6,14,16); } g.fillStyle=bg?'#fff':ac; [...DIG[o.num]].forEach((b,i)=>{ if(b==='1') g.fillRect(-4.2+(i%3)*2.9,-th+7+((i/3)|0)*2.8,3.3,3.2); }); g.fillStyle=ac; if(!bg) g.fillRect(-7,-th+3,14,1.5); }
 if(o.gk){ g.fillStyle=ac; g.fillRect(-15,-th+8,30,2.6); g.fillRect(-15,-th+12.5,30,1.4); }
 g.restore(); g.restore();
 arm(B.sL,B.eL,B.wL); arm(B.sR,B.eR,B.wR);
 // cabeza
 seg(B.nk,at(B.nk,B.hd,.5),6,sk); g.save(); g.translate(B.hd[0],B.hd[1]); g.rotate((p.t+p.h)*Math.PI/180); const hr=o.hair||'#2a1812';
 g.fillStyle=INK; g.beginPath(); g.ellipse(0,0,9,10,0,0,7); g.fill(); g.fillStyle=sk; g.fillRect(-9,-1,3,5); g.fillRect(6,-1,3,5); g.beginPath(); g.ellipse(0,0,7.8,8.8,0,0,7); g.fill();
 g.fillStyle=hr;
 if(o.back){ g.beginPath(); g.ellipse(0,-2,8.4,8.4,0,0,7); g.fill(); g.fillRect(-5.5,3,11,4); g.fillStyle='rgba(255,220,180,.25)'; g.fillRect(-5,-7,4,2); g.fillRect(0,-8.500,3,2); g.fillRect(-6,-3,2,2); }
 else{
  g.beginPath(); g.ellipse(0,-4.500,8.4,5.6,0,Math.PI,0); g.fill(); g.fillRect(-8.4,-5,3,6.500); g.fillRect(5.4,-5,3,6.500); g.fillRect(-5,-5,10,1.800);
  g.fillStyle='#fff'; g.fillRect(-5,-1.500,4,3); g.fillRect(1,-1.500,4,3); g.fillStyle=INK; const lk=(o.look||0)*1; g.fillRect(-3.600+lk,-1.500,1.800,3); g.fillRect(1.800+lk,-1.500,1.800,3); g.fillRect(-5.500,-3.200,4.600,1.400); g.fillRect(1,-3.200,4.600,1.400);
  if(o.stache){ g.fillStyle=hr; g.fillRect(-4,3,8,2); g.fillRect(-5,4,2,2); g.fillRect(3,4,2,2); } g.fillStyle=o.open?'#6a0f1c':'#9a4a34'; g.fillRect(-2,5,4,o.open?3:1);
 }
 g.restore();
 pixelize(c); c.ox=z/2; c.oy=z*.8; return c;
}

/* =====================================================================
   ESCENA
   ===================================================================== */
let root=null,raf=0,last=0,tw=[],parts=[],st=null,cfg=null,run=0,TS=1,shk=0,mood='idle',moodT=0,mosaic=0,bub=null,bubT=1500,net={t:9e9,x:0,y:0,a:0},netC=null,now=0,view='menu';
let kp=null,sh=null,ball=null,trail=[],LAST=null,lastMode='tanda',rankMode='tanda',rival='get',fbP=null;
const tween=(ms,fn)=>new Promise(r=>tw.push({t:0,ms:Math.max(1,ms),fn,r,id:run}));
const wait=ms=>tween(ms);
const eo=t=>1-Math.pow(1-t,3), R0=Math.round;

function actor(kit,o){ return {kit,o,x:0,y:0,z:0,a:POSE.idle,b:POSE.idle,pt:1,pms:1,img:null,age:99}; }
function pose(q,p,ms){ q.a=q.pt<q.pms?mix(q.a,q.b,eo(q.pt/q.pms)):q.b; q.b=typeof p==='string'?POSE[p]:p; q.pt=0; q.pms=ms||120; }
function stepActor(q,dt){
 q.pt+=dt; q.age+=dt; if(q.img&&q.age<38) return; q.age=0;
 q.img=figure(q.pt<q.pms?mix(q.a,q.b,eo(q.pt/q.pms)):q.b,q.kit,q.o);
}
function drawActor(q,sw){
 if(!q.img) return; cx.fillStyle='rgba(12,6,30,.36)'; const w=sw*(1-Math.min(.45,q.z*.012)); ell(q.x,q.y+1,w,w*.24);
 cx.drawImage(q.img,R0(q.x-q.img.ox),R0(q.y-q.z-q.img.oy));
}
function ell(x,y,a,b){ for(let j=-Math.ceil(b);j<=b;j++){ const w=a*Math.sqrt(Math.max(0,1-(j*j)/(b*b||1))); cx.fillRect(R0(x-w),R0(y+j),R0(w*2),1); } }
const KEEP=()=>Y.gl+3, cellX=c=>G.x0+G.cw*(c+.5), cellY=r=>G.y0+G.ch*(r+.5);
function setMood(m,ms){ mood=m; moodT=ms||0; bedLv(m==='goal'?.5:m==='sad'?.09:m==='boo'?.34:m==='tense'?.1:.16); }

function drawCrowd(dt){
 const m=mood, wave=(now*.07)%(W+520)-140;
 for(const r of rows){
  const S=SPR[r.k],amp=r.k==='L'?1:r.k==='M'?.8:.6;
  for(const f of r.r){
   let p=0,y=0,x=0; const b=S[f.i];
   if(m==='goal'){ y=-Math.abs(Math.sin(now*.0105+f.f))*8*amp; p=f.p<.38?2:1; x=Math.sin(now*.006+f.f)*1.2; }
   else if(m==='sad'){ p=f.p<.72?3:0; y=1; }
   else if(m==='boo'){ p=f.p<.45?5:f.p<.75?1:0; x=Math.sin(now*.018+f.f)*1.4; }
   else if(m==='tense'){ y=Math.sin(now*.016+f.f)*.6; p=f.p<.16?3:0; }
   else{
    const d=Math.abs(f.x-wave); if(d<26){ p=1; y=-(1-d/26)*6*amp; }                       // la ola
    else if(f.p<.2){ p=2; x=Math.sin(now*.0032)*2.2; } else if(f.p<.62&&Math.sin(now*.0095)>0) p=4; else y=Math.sin(now*.0032+f.x*.05)*1.1;
   }
   cx.drawImage(b[p],R0(f.x+x),R0(r.y+y));
   if(mosaic>0&&r.k!=='L'){ const c=Math.floor(f.x/30)%2; cx.fillStyle=INK; const z=r.k==='M'?12:9; cx.fillRect(R0(f.x+x)+1,R0(r.y+y)-1,z+1,z); cx.fillStyle=c?'#d8152a':'#fbf7f2'; cx.fillRect(R0(f.x+x)+2,R0(r.y+y),z-1,z-2); }
  }
  // pancartas y banderas entre alturas
  for(const c of cloths) if((c.y===Y.r1&&r===rows[rows.length-4])||(c.y===Y.r2&&r===rows[rows.length-7])) cx.drawImage(c.c,c.x,c.y);
 }
 const fa=m==='goal'?2.6:m==='sad'?.25:1;
 for(const f of flags){ const a=Math.sin(now*.0022*(m==='goal'?2.4:1)+f.f)*.35*Math.min(1.6,fa),L=34*f.s,tx=f.x+Math.sin(a)*L,ty=f.y-Math.cos(a)*L;
  cx.fillStyle='#d9b98a'; line(cx,R0(f.x),R0(f.y),R0(tx),R0(ty),2); const w=f.t.width*f.s,h=f.t.height*f.s, dir=f.x>W/2?-1:1;
  for(let i=0;i<w;i++){ const q=i/w,o=Math.sin(now*.008*Math.min(2,fa)-q*5+f.f)*3.4*q*Math.min(1.5,fa)+q*(m==='sad'?16:3); cx.drawImage(f.t,dir>0?i:f.t.width-1-i,0,1,f.t.height,R0(tx+dir*i),R0(ty+o),1,R0(h)); if(Math.sin(now*.008*Math.min(2,fa)-q*5+f.f)<-.3){ cx.fillStyle='rgba(30,8,50,.2)'; cx.fillRect(R0(tx+dir*i),R0(ty+o),1,R0(h)); } } }
 const L=rows[rows.length-1]; for(const s of signs) cx.drawImage(s.c,R0(s.x),R0(L.y-13+(m==='goal'?-Math.abs(Math.sin(now*.011+s.f))*9:m==='sad'?12:Math.sin(now*.004+s.f)*2)));
 if(m==='goal'&&!REDUCE&&Math.random()<dt*.02) for(const x of [20,W-20]) parts.push({k:'smoke',x:x+rnd(-5,5),y:L.y+6,vx:rnd(-.25,.25),vy:rnd(-1,-.5),g:0,s:rnd(4,8),c:Math.random()<.5?'#ff5648':'#d8152a',t:0,ms:1100});
 if((m==='tense'||m==='goal')&&Math.random()<dt*.012) parts.push({k:'flash',x:ri(W),y:rnd(20,L.y),vx:0,vy:0,g:0,s:3,c:'#fff',t:0,ms:110});
 // cánticos
 bubT-=dt; if(bubT<0&&!bub&&(m==='idle'||m==='goal'||m==='boo')){ const T={idle:['¡VAMOS!','¡SEVILLA!','¡OLÉ!','¡A POR ELLOS!','¡CASTA!'],goal:['¡GOL!','¡TOMA!','¡SEVILLA!'],boo:['¡FUERA!','¡BUUU!']}[m]; const t=ptext(T[ri(T.length)],'#140a1c','#ffffff',3,8); bub={c:t,x:clamp(ri(W),2,W-t.width-4),y:rnd(Y.r2-6,Y.r1-12),t:0}; }
 if(bub){ bub.t+=dt; const q=bub.t<120?bub.t/120:1; cx.fillStyle=INK; const x=R0(bub.x),y=R0(bub.y-q*5); cx.fillRect(x-1,y-1,bub.c.width+2,bub.c.height+2); cx.drawImage(bub.c,x,y); cx.fillStyle='#fff'; cx.fillRect(x+9,y+bub.c.height,4,2); cx.fillRect(x+10,y+bub.c.height+2,2,1); if(bub.t>1150){ bub=null; bubT=m==='goal'?160:rnd(900,2600); } }
}
function drawBoards(dt){
 const y=Y.bd; cx.fillStyle=INK; cx.fillRect(0,y,W,16); cx.fillStyle='#0d0512'; cx.fillRect(0,y+1,W,13); LED.x=(LED.x+dt*.045)%LED.c.width;
 for(let x=-LED.x;x<W;x+=LED.c.width) cx.drawImage(LED.c,R0(x),y+4); cx.fillStyle='rgba(13,5,18,.5)'; for(let x=0;x<W;x+=2) cx.fillRect(x,y+1,1,13); cx.fillStyle='#8d8798'; cx.fillRect(0,y,W,1);
 cx.fillStyle='rgba(12,6,30,.35)'; cx.fillRect(0,y+16,W,3);
}
function netInto(g,a){
 const nx=19,ny=8,x0=G.x0+9,x1=G.x1-9,y0=G.y0+8,y1=G.y1-9,P=[];
 for(let j=0;j<=ny;j++) for(let i=0;i<=nx;i++){ let x=lerp(x0,x1,i/nx),y=lerp(y0,y1,j/ny)+Math.sin(i/nx*Math.PI)*(j<2?1.5:0); if(a){ const dx=x-net.x,dy=y-net.y,d=Math.hypot(dx,dy)||1,e=a*Math.exp(-(d*d)/900); x+=dx/d*e*.75; y+=dy/d*e*.75-e*.25; } P.push([R0(x),R0(y)]); }
 g.fillStyle='rgba(16,6,26,.42)'; g.fillRect(G.x0,G.y0,G.x1-G.x0,G.y1-G.y0-1); g.fillStyle='rgba(255,255,255,.5)'; const at=(i,j)=>P[j*(nx+1)+i],L=(p,q)=>line(g,p[0],p[1],q[0],q[1]);
 for(let j=0;j<=ny;j++) for(let i=0;i<=nx;i++){ if(i<nx) L(at(i,j),at(i+1,j)); if(j<ny) L(at(i,j),at(i,j+1)); }
 g.fillStyle='rgba(255,255,255,.34)'; for(let j=0;j<=ny;j++){ const y=lerp(G.y0,G.y1,j/ny); L([G.x0,y],at(0,j)); L([G.x1,y],at(nx,j)); } for(let i=0;i<=nx;i++) L([lerp(G.x0,G.x1,i/nx),G.y0],at(i,0));
}
function drawGoal(dt){
 net.t+=dt; const a=net.a*Math.exp(-net.t/420)*Math.cos(net.t/85);
 if(Math.exp(-net.t/420)*net.a>.5) netInto(cx,a); else{ if(!netC){ netC=mk(W,H); netInto(netC.getContext('2d'),0); } cx.drawImage(netC,0,0); }
 const {x0,x1,y0,y1}=G,b=net.bar&&net.t<420?Math.sin(net.t*.09)*2*(1-net.t/420):0, yb=R0(y0+b);
 cx.fillStyle=INK; cx.fillRect(x0-6,yb-6,x1-x0+12,7); cx.fillRect(x0-6,yb-6,7,y1-yb+8); cx.fillRect(x1-1,yb-6,7,y1-yb+8);
 cx.fillStyle='#fff'; cx.fillRect(x0-5,yb-5,x1-x0+10,5); cx.fillRect(x0-5,yb-5,5,y1-yb+6); cx.fillRect(x1,yb-5,5,y1-yb+6);
 cx.fillStyle='#b9b4cc'; cx.fillRect(x0-4,yb-1,x1-x0+8,1); cx.fillRect(x0-1,yb,1,y1-yb); cx.fillRect(x1+3,yb-4,2,y1-yb+5);
}
let BALLS=null;
function ballSprite(r,f){
 if(!BALLS) BALLS={}; const k=r+'_'+f; if(BALLS[k]) return BALLS[k]; const z=r*2+6,c=mk(z,z),g=c.getContext('2d',{willReadFrequently:true}); g.translate(z/2,z/2); g.fillStyle='#fff'; g.beginPath(); g.arc(0,0,r,0,7); g.fill(); g.save(); g.clip(); g.rotate(f*Math.PI/8); g.fillStyle=INK;
 const pen=(x,y,q)=>{ g.beginPath(); for(let i=0;i<5;i++){ const a=i*1.2566; g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q); } g.fill(); }; pen(0,0,r*.42); for(let i=0;i<5;i++) pen(Math.cos(i*1.2566+.63)*r*.95,Math.sin(i*1.2566+.63)*r*.95,r*.36); g.restore(); return BALLS[k]=pixelize(c);
}
function drawBall(){
 if(!ball||ball.a===0) return; cx.fillStyle='rgba(12,6,30,.34)'; ell(ball.x,ball.gy+1,ball.r*.95,ball.r*.3);
 trail.forEach((q,i)=>{ const f=i/trail.length,z=Math.max(1,R0(q[2]*1.5*f)); cx.globalAlpha=.25+.55*f; cx.fillStyle=ball.hot?(f>.7?'#fff':f>.4?'#ffd21c':'#ff5a1c'):(f>.6?'#fff':'#ffd21c'); cx.fillRect(R0(q[0]-z/2),R0(q[1]-z/2),z,z); }); cx.globalAlpha=1;
 const c=ballSprite(Math.max(3,R0(ball.r)),Math.floor(((ball.rot%8)+8)%8)); cx.drawImage(c,R0(ball.x-c.width/2),R0(ball.y-c.height/2));
}
function drawParts(dt){
 for(let i=parts.length-1;i>=0;i--){ const p=parts[i],e=dt/16.7; p.t+=dt; if(p.t>p.ms){ parts.splice(i,1); continue; } if(p.t<0) continue; p.vy+=p.g*e; p.x+=p.vx*e; p.y+=p.vy*e; const q=p.t/p.ms; cx.fillStyle=p.c;
  if(p.k==='smoke'){ const r=p.s*(1+q*1.8); cx.globalAlpha=q<.5?.62:.34; for(let y=-r;y<=r;y+=2){ const w=Math.sqrt(r*r-y*y); for(let x=-w+((R0(y/2)&1)?2:0);x<w;x+=q<.4?3:4) cx.fillRect(R0(p.x+x),R0(p.y+y),2,2); } cx.globalAlpha=1; }
  else if(p.k==='flash'){ cx.fillRect(R0(p.x)-3,R0(p.y),7,1); cx.fillRect(R0(p.x),R0(p.y)-3,1,7); cx.fillRect(R0(p.x)-1,R0(p.y)-1,3,3); }
  else if(p.k==='paper'){ p.vx+=Math.sin(p.t*.006+p.s*9)*.03*e; const f=Math.abs(Math.sin(p.t*.012+p.s)); cx.fillRect(R0(p.x),R0(p.y),3,f>.5?3:1); }
  else cx.fillRect(R0(p.x),R0(p.y),p.s,p.s); }
}
const burst=(x,y,n,cs,v,g)=>{ for(let i=0;i<n;i++){ const a=Math.random()*6.28,s=rnd(.3,1)*v; parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-v*.35,g:g===undefined?.12:g,s:1+ri(3),c:cs[i%cs.length],t:0,ms:rnd(350,900)}); } };
const paper=n=>{ if(REDUCE) n/=6; for(let i=0;i<n;i++) parts.push({k:'paper',x:ri(W),y:rnd(-30,Y.r2),vx:rnd(-.4,.4),vy:rnd(.4,1.3),g:.004,s:Math.random(),c:['#fff','#d8152a','#ffd21c','#fbf7f2'][ri(4)],t:-ri(700),ms:3200}); };
function drawAim(){
 const p=st.phase,bl=Math.sin(now*.012)>-.3;
 if(p==='me'){
  const k=st.stroke, t=k?strokeShot(k.pts,now-k.t0):st.key?keyShot():null;
  if(!t){ const q=(now*.0011)%1; cx.fillStyle='#fff'; for(let i=0;i<6;i++){ const u=(q+i/6)%1,x=W/2,y=lerp(Y.spot-18,Y.gl+30,u); cx.globalAlpha=(1-u)*.8; cx.fillRect(x-1,R0(y),3,3); cx.fillRect(x-4,R0(y)+3,3,3); cx.fillRect(x+2,R0(y)+3,3,3); } cx.globalAlpha=1; return; }
  const n=15; for(let i=1;i<n;i++){ const b=curvePt(t,i/n),z=i%2?2:3; cx.fillStyle=INK; cx.fillRect(R0(b[0]-z/2)-1,R0(b[1]-z/2)-1,z+2,z+2); cx.fillStyle=t.power>.75?'#ff5a1c':'#ffd21c'; cx.fillRect(R0(b[0]-z/2),R0(b[1]-z/2),z,z); }
  const c=t.wide?'#ff4a4a':'#ffd21c'; cross(clamp(t.x,8,W-8),t.y,c,9+Math.sin(now*.01)*1.5);
  const bx=W-17,by=Y.spot-74; cx.fillStyle=INK; cx.fillRect(bx-2,by-2,13,79); cx.fillStyle='#3a1430'; cx.fillRect(bx,by,9,75); const v=R0(t.power*25); for(let i=0;i<v;i++){ cx.fillStyle=i>18?'#ff3a2a':i>12?'#ffd21c':'#3ddc64'; cx.fillRect(bx+1,by+72-i*3,7,2); }
 }else if(p==='cpu'){
  const c=st.choice||st.aim,x=R0(G.x0+G.cw*c.col),y=R0(G.y0+G.ch*c.row),w=R0(G.cw),h=R0(G.ch); cx.fillStyle='rgba(124,247,255,'+(st.choice?.34:.2)+')'; cx.fillRect(x+2,y+2,w-4,h-4); cx.fillStyle=st.choice?'#fff':'#7cf7ff';
  if(bl||st.choice) for(const [a,b,sx,sy] of [[x+1,y+1,1,1],[x+w-2,y+1,-1,1],[x+1,y+h-2,1,-1],[x+w-2,y+h-2,-1,-1]]){ for(let i=0;i<11;i++) cx.fillRect(a+sx*i,b+(sy<0?-1:0),1,3); for(let i=0;i<11;i++) cx.fillRect(a+(sx<0?-1:0),b+sy*i,3,1); }
  const q=clamp(1-(now-st.t0)/KICK_T,0,1); cx.fillStyle=INK; cx.fillRect(W/2-52,Y.gl+13,104,9); cx.fillStyle=q<.3?'#ff3a2a':'#7cf7ff'; cx.fillRect(W/2-50,Y.gl+15,R0(100*q),5);
 }
}
function cross(x,y,c,r){ x=R0(x); y=R0(y); for(const [k,w] of [[INK,4],[c,2]]){ cx.fillStyle=k; for(let a=0;a<44;a++){ const t=a/44*6.283; if(a%11<7) cx.fillRect(R0(x+Math.cos(t)*r-w/2),R0(y+Math.sin(t)*r-w/2),w,w); } cx.fillRect(x-w/2,y-w/2,w,w); } }

function frame(t){
 raf=requestAnimationFrame(frame); const rd=Math.min(48,t-last||16); last=t; const dt=rd*TS; now+=dt;
 for(const a of tw.slice()){ if(a.id!==run){ tw.splice(tw.indexOf(a),1); continue; } a.t+=dt; const p=Math.min(1,a.t/a.ms); if(a.fn) a.fn(p); if(p>=1){ tw.splice(tw.indexOf(a),1); a.r(); } }
 if(view!=='play'||!st||!bgc) return;
 if(moodT>0&&(moodT-=rd)<=0) setMood('idle'); mosaic-=rd; shk=Math.max(0,shk-rd);
 if(mood==='idle'&&now>chantAt){ chantAt=now+rnd(8500,12500); sfx('chant'); }
 if(kp.auto){ kp.x=W/2+Math.sin(now*.0021)*13; kp.o.look=Math.sin(now*.0021)>0?1:0; if(kp.pt>=330) pose(kp,kp.b===POSE.gk1?(Math.random()<.2?'gkwave':'gk2'):'gk1',220); }
 if(sh.auto&&sh.pt>=520) pose(sh,sh.b===POSE.idle?'idle2':'idle',480);
 if(ball.live){ trail.push([ball.x,ball.y,ball.r]); if(trail.length>13) trail.shift(); ball.rot+=dt*.03; } else if(trail.length) trail.shift();
 stepActor(kp,dt); stepActor(sh,dt);
 const q=REDUCE?0:shk/300*4; cx.setTransform(1,0,0,1,R0(rnd(-q,q)),R0(rnd(-q,q)));
 cx.drawImage(bgc,0,0); drawCrowd(rd); drawBoards(rd); cx.drawImage(bgc,0,Y.bd+19,W,H-Y.bd-19,0,Y.bd+19,W,H-Y.bd-19); drawGoal(dt);
 if(ball.in) drawBall(); drawActor(kp,17); if(st.phase==='cpu'||st.phase==='me') drawAim();
 const front=ball.gy<sh.y-6; if(front&&!ball.in) drawBall(); drawActor(sh,25); if(!front&&!ball.in) drawBall(); drawParts(dt);
}
function zoom(k){ if(!REDUCE&&cv) cv.style.transform=k>1?'scale('+k+')':''; }

/* =====================================================================
   TIRO, PARADA Y MARCADOR (mismas probabilidades y puntos de siempre)
   ===================================================================== */
function levelNow(){ return Math.min(3,cfg.rival.lvl+(cfg.mode==='racha'?Math.floor(st.streak/2):0)); }
function strokeShot(pts,dt){
 const a=pts[0],b=pts[pts.length-1],f=360/W,dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy),LEN=len*f;
 if(LEN<16) return {x:cellX(1),y:cellY(1),row:1,power:.45,curve:0,wide:false};
 const power=clamp(LEN/260*.6+clamp(LEN/Math.max(60,dt)/1.1,0,1)*.4,.15,1),ux=dx/len,uy=dy/len; let dev=0;
 for(const p of pts){ const d=(p.x-a.x)*uy-(p.y-a.y)*ux; if(Math.abs(d)>Math.abs(dev)) dev=d; }
 const curve=clamp(dev*f/45,-1,1),row=power>.55?0:1;
 if(dy*f>-20) return {x:clamp(W/2+dx*1.5,10,W-10),y:Y.gl+34,row,power,curve,wide:true,weak:true};
 const y=cellY(row),x=W/2+dx*(Y.spot-y)/(-dy)+curve*24; return {x:clamp(x,-14,W+14),y,row,power,curve,wide:x<G.x0-5||x>G.x1+5};
}
const keyShot=()=>({x:cellX(st.aim.col),y:cellY(st.aim.row),row:st.aim.row,power:.7,curve:0,wide:false});
function curvePt(t,p){ const x0=W/2,y0=Y.spot-6,mx=(x0+t.x)/2+t.curve*52,my=Math.min(y0,t.y)-22-t.power*26+(y0-t.y)*.36,q=1-p; return [q*q*x0+2*q*p*mx+p*p*t.x,q*q*y0+2*q*p*my+p*p*t.y]; }
function fly(t,ms){
 ball.live=true; ball.hot=t.power>.78; ball.in=false;
 return tween(ms,p=>{ const b=curvePt(t,p); ball.x=b[0]; ball.y=b[1]; ball.r=lerp(8,4.6,p); ball.gy=lerp(Y.spot,Y.gl+2,p); if(ball.hot&&Math.random()<.6) parts.push({x:ball.x,y:ball.y,vx:rnd(-.4,.4),vy:rnd(-.2,.5),g:0,s:2,c:Math.random()<.5?'#ff5a1c':'#ffd21c',t:0,ms:260}); });
}
function dive(col,row,T){                                // T: punto que alcanzan los guantes
 kp.auto=false; kp.o.look=0; let P=col===1?(row===0?POSE.up:POSE.block):(row===0?POSE.high:POSE.low); if(col===2) P=flip(P);
 const B=bones(P),s=kp.o.s,hx=(B.wL[0]+B.wR[0])/2*s,hy=(B.wL[1]+B.wR[1])/2*s,x1=col===1?lerp(kp.x,T.x-hx,.85):T.x-hx,z1=Math.max(0,KEEP()+hy-T.y),x0=kp.x;
 pose(kp,P,190); burst(kp.x,KEEP(),6,['#4fc062','#2a8439'],1.4);
 return tween(270,p=>{ kp.x=lerp(x0,x1,eo(p)); kp.z=z1*Math.sin(Math.min(1,p*1.05)*Math.PI/2); }).then(()=>tween(210,p=>{ kp.z=z1*(1-p*p); kp.x=x1+(col-1)*5*p; })).then(()=>{ if(z1>5||col!==1){ burst(kp.x,KEEP(),9,['#4fc062','#2a8439','#fff'],1.5); } });
}
function shoutTxt(t,sub,kind){ const e=$('penPop'); e.className='pen-pop'; e.innerHTML='<b aria-hidden="true">'+[...t].map((c,i)=>'<i style="--i:'+i+'">'+esc(c)+'</i>').join('')+'</b><span></span>'; e.lastChild.textContent=sub||''; e.lastChild.hidden=!sub; e.style.setProperty('--n',Math.max(5,t.length)); void e.offsetWidth; e.className='pen-pop show '+(kind||''); }
const tip=t=>{ $('penTip').textContent=t; };
function place(who){
 const r=cfg.rival.k; kp=actor(who==='me'?(cfg.rival.g||r):cfg.rival.id==='vil'?SEV.gk2:SEV.gk,who==='me'?{s:.77,gk:1,hair:'#3a2214',skin:SKIN[1]}:{s:.77,gk:1,stache:1,hair:'#20120e',skin:SKIN[0]});
 sh=actor(who==='me'?SEV.shot:r,who==='me'?{s:1.32,back:1,num:'9',hair:'#5a3218',skin:SKIN[0]}:{s:1.32,back:1,num:'7',hair:'#1a1014',skin:SKIN[1]});
 kp.x=W/2; kp.y=KEEP(); kp.auto=true; pose(kp,'gk1',1); sh.x=W/2-50; sh.y=Y.spot+44; sh.auto=true; pose(sh,'idle',1);
 ball={x:W/2,y:Y.spot-6,gy:Y.spot,r:8,rot:0,live:false,in:false,hot:false}; trail=[]; net.a=0; net.bar=0; netC=null; zoom(1); TS=1;
}
function startMe(){
 st.phase='me'; st.stroke=null; st.key=false; st.aim={col:1,row:1}; place('me'); setMood('idle'); hud('Tira el Sevilla FC'); sfx('whistle');
 tip('Desliza hacia la portería. Más largo y rápido, más fuerte; con curva, coge efecto.');
}
function startCpu(){
 st.phase='cpu'; st.choice=null; st.t0=now; st.aim={col:1,row:1}; place('cpu'); setMood('boo'); hud('Tira el '+cfg.rival.s); sfx('whistle'); sfx('boo');
 shoutTxt('¡PÁRALO!','','mini'); tip('Arrastra hasta la zona donde quieres lanzarte y suelta.');
 const id=run; wait(KICK_T-470).then(()=>{ if(id===run) runUp().then(()=>{ if(id===run) cpuShoot(); }); });
}
async function runUp(){                                  // carrera de tres pasos y golpeo
 sh.auto=false; const x0=sh.x,y0=sh.y,x1=W/2-13,y1=Y.spot+7;
 ['run1','run2','run1'].forEach((p,i)=>wait(i*118).then(()=>{ pose(sh,p,95); sfx('step'); burst(sh.x,sh.y,4,['#4fc062','#2a8439'],1); }));
 await tween(355,p=>{ sh.x=lerp(x0,x1,p); sh.y=lerp(y0,y1,p); }); pose(sh,'back',85); await wait(95); pose(sh,'kick',55); await wait(40); wait(70).then(()=>pose(sh,'follow',110));
}
async function shootMe(t){
 if(st.phase!=='me') return; const id=run; st.phase='busy'; st.stroke=null; tip(''); setMood('tense');
 const lvl=levelNow(),guess=lvl>=3&&st.last>=0&&Math.random()<.35?st.last:ri(3),col=t.wide?-1:clamp(Math.floor((t.x-G.x0)/G.cw),0,2);
 let p=saveP(lvl,t.row); if(t.power>.8) p*=.75; if(t.power<.35) p*=1.3; p*=1-.15*Math.abs(t.curve);
 const saved=!t.wide&&guess===col&&Math.random()<clamp(p,0,.95),res=t.wide?'miss':saved?'save':'goal'; st.last=col; t.y+=t.weak?0:rnd(-7,7);
 await runUp(); if(id!==run) return; await strike(t,saved,guess,res,id); if(id===run) conclude('me',res);
}
async function strike(t,saved,gc,res,id,row){            // vuelo del balón, estirada y desenlace
 sfx('kick',t.power); buzz(20); zoom(1.07); burst(W/2,Y.spot,9,['#fff','#4fc062','#2a8439'],1.8); parts.push({k:'flash',x:W/2,y:Y.spot-6,vx:0,vy:0,g:0,s:3,c:'#fff',t:0,ms:90});
 const ms=640-290*t.power, T=saved?{x:t.x,y:t.y}:{x:cellX(gc)+(1-gc)*15,y:cellY(row===undefined?(t.row===0&&Math.random()<.5?0:1):row)+(t.row===0?13:-6)};
 wait(Math.max(0,ms-285)).then(()=>{ if(id===run) dive(gc,saved?t.row:(row===undefined?(T.y<cellY(1)-10?0:1):row),T); });
 const close=saved||gc===Math.floor((t.x-G.x0)/G.cw)||t.wide; if(close&&!REDUCE) wait(ms*.7).then(()=>{ if(id===run){ TS=.38; zoom(1.14); } });
 await fly(t,ms); if(id!==run) return; TS=1; ball.live=false; ball.r=4.6;
 if(res==='goal'){
  ball.in=true; net={t:0,x:ball.x,y:ball.y,a:16,bar:0}; sfx('net'); shk=180; burst(ball.x,ball.y,14,['#fff','#ffd21c'],2); const y0=ball.y,x0=ball.x; TS=.5; await wait(60); TS=1;
  tween(420,q=>{ ball.y=lerp(y0,Y.gl-7,q*q); ball.x=x0+(W/2-x0)*.06*q; ball.gy=Y.gl-4; });
 }else if(saved){
  sfx('glove'); shk=220; buzz(60); burst(ball.x,ball.y,20,['#fff','#7cf7ff','#ffd21c'],2.6); TS=.15; await wait(14); TS=1; const x0=ball.x,y0=ball.y,d=x0<W/2?-1:1;
  tween(620,q=>{ ball.live=q<.5; ball.x=x0+d*52*q; ball.y=lerp(y0,Y.gl+26,q)-Math.sin(q*Math.PI)*30; ball.gy=Y.gl+26*q+4; ball.r=4.6+q*1.6; ball.rot+=.25; });
 }else{
  const x0=ball.x,y0=ball.y,d=x0<W/2?-1:1,post=!t.weak&&Math.min(Math.abs(x0-G.x0),Math.abs(x0-G.x1))<16;
  if(post){ sfx('post'); net.t=0; net.bar=1; net.a=0; shk=160; burst(x0,y0,10,['#fff'],2); }
  if(!t.weak) tween(520,q=>{ ball.live=q<.6; ball.x=x0+(post?d*36:d*24)*q; ball.y=post?lerp(y0,Y.gl+42,q)-Math.sin(q*Math.PI)*34:y0+(Y.bd+8-y0)*q; ball.r=post?4.6+2*q:4.6-1.4*q; ball.gy=post?Y.gl+42*q+4:Y.bd+18; });
 }
}
async function cpuShoot(){
 if(st.phase!=='cpu') return; const id=run; st.phase='busy'; tip(''); const lvl=cfg.rival.lvl,wide=Math.random()<CPU_WIDE[lvl],ch=st.choice||st.aim,com=!!st.choice;
 const col=ri(3),row=lvl>=2&&Math.random()<.6?(Math.random()<.5?0:1):ri(2); let saved=false,gc=ch.col,gr=ch.row;
 if(!wide){ if(col===ch.col) saved=Math.random()<saveP(KEEP_LVL,row)*(com?1:.5); else if(Math.abs(col-ch.col)===1&&row===1) saved=Math.random()<.12; }
 if(saved){ gc=col; gr=row; }
 const t=wide?{x:Math.random()<.5?G.x0-12:G.x1+12,y:cellY(0)+rnd(-8,14),row:0,power:rnd(.6,.95),curve:rnd(-.6,.6),wide:true}:{x:cellX(col)+rnd(-13,13),y:cellY(row)+rnd(-7,7),row,power:rnd(.5,.95),curve:rnd(-.5,.5),wide:false};
 const res=wide?'miss':saved?'save':'goal'; setMood('tense'); await strike(t,saved,gc,res,id,gr); if(id===run) conclude('cpu',res);
}
function decided(){
 const me=Math.ceil(st.n/2),cp=Math.floor(st.n/2);
 if(st.n<=10){ if(st.myGoals>st.cpuGoals+5-cp||st.cpuGoals>st.myGoals+5-me) return true; return st.n===10&&st.myGoals!==st.cpuGoals; }
 return st.n%2===0&&st.myGoals!==st.cpuGoals;
}
const SERIE=['','¡GOOOL!','¡DOBLETE!','¡HAT-TRICK!','¡PÓKER!','¡MANITA!'];
function conclude(who,res){
 const racha=cfg.mode==='racha',id=run; let good=false,big='',sub='',ms=2100;
 if(who==='me'){
  st.me.push(res==='goal'?'g':'x');
  if(res==='goal'){ const lv=levelNow(); st.myGoals++; st.streak++; good=true; if(racha){ const p=GOAL_PTS[lv]+20*(st.streak-1); st.score+=p; sub='+'+p; } big=SERIE[racha?st.streak:1]||'¡GOOOOOL!'; }
  else{ big=res==='save'?'¡PARADA!':'¡FUERA!'; sub=res==='save'?'La saca '+cfg.rival.s:''; if(!racha) st.streak=0; }
 }else{ st.them.push(res==='goal'?'g':'x'); if(res==='goal'){ st.cpuGoals++; big='GOL RIVAL'; } else{ good=true; if(res==='save'){ st.saves++; big='¡PARADÓN!'; } else big='¡LA FALLA!'; } }
 st.n++; zoom(good?1.1:1);
 if(good){
  setMood('goal',2600); sfx(who==='me'?'goal':'save'); buzz([40,30,120]); paper(who==='me'?90:50); led(who==='me'?'¡GOOOOOL!  ★  SEVILLA  ★  ':'¡PARADÓN!  ★  ','#ffd21c'); if(st.streak>=3||decided()) mosaic=2600;
  if(who==='me'){ if(!REDUCE){ root.classList.remove('flash'); void root.offsetWidth; root.classList.add('flash'); }
   wait(120).then(()=>{ pose(sh,'joy',150); const x=sh.x; for(let i=0;i<3;i++) wait(i*430).then(()=>{ pose(sh,i%2?'joy':'joy2',140); tween(400,p=>{ sh.z=Math.sin(p*Math.PI)*15; sh.x=x-(i+p)*11; }); }); }); wait(330).then(()=>pose(kp,'knees',200)); }
  else wait(650).then(()=>{ kp.o.open=1; pose(kp,'joy',180); for(let i=0;i<3;i++) wait(i*380).then(()=>tween(360,p=>{ kp.z=Math.sin(p*Math.PI)*12; })); pose(sh,'sad',220); });
 }else{ setMood('sad',2000); sfx('sad'); if(who==='me'){ wait(200).then(()=>pose(sh,'sad',240)); if(res==='save') wait(650).then(()=>pose(kp,'joy',200)); } else{ wait(500).then(()=>pose(kp,'knees',240)); wait(120).then(()=>pose(sh,'joy',180)); } }
 shoutTxt(big,sub,good?'good':'bad'); hud(big);
 const over=racha?res!=='goal':decided(); wait(ms).then(()=>{ if(id!==run) return; led('CASTAYCORAJESVQ  ♥  ME LATE TU ESCUDO  ♥  ¡VAMOS MI SEVILLA!  ♥  ','#ff4a4a'); over?finish():racha||st.n%2===0?startMe():startCpu(); });
}
function finish(){
 const racha=cfg.mode==='racha',won=!racha&&st.myGoals>st.cpuGoals; if(!racha) st.score=st.myGoals*100+st.saves*150+(won?300:0);
 LAST={score:st.score,goals:st.myGoals,mode:cfg.mode,rival:cfg.rival.name,saves:st.saves,won,res:st.myGoals+' - '+st.cpuGoals};
 st.phase='over'; hud(''); tip('');
 const id=run; if(won){ sfx('win'); setMood('goal',4000); mosaic=4000; paper(160); shoutTxt('¡VICTORIA!',LAST.res,'good'); place('me'); pose(sh,'joy',200); sh.auto=false; ball.a=0; sh.x=W/2; for(let i=0;i<5;i++) wait(i*430).then(()=>tween(400,p=>{ sh.z=Math.sin(p*Math.PI)*16; })); wait(2700).then(()=>{ if(id===run) endScreen(); }); }
 else wait(300).then(()=>{ if(id===run) endScreen(); });
}

/* ---------- interfaz ---------- */
const dots=(a,fresh)=>Array.from({length:Math.max(5,a.length)},(_,i)=>'<i class="'+(a[i]||'')+(fresh&&i===a.length-1?' n':'')+'"></i>').slice(-7).join('');
function hud(msg){
 const t=cfg.mode==='tanda',b=$('penBoard'); b.className='pen-board'+(t?'':' solo');
 b.innerHTML=t?'<div><b>Sevilla</b><span>'+dots(st.me,msg&&st.n%2===1&&st.phase==='busy')+'</span><strong>'+st.myGoals+'</strong></div><div><b>'+esc(cfg.rival.s)+'</b><span>'+dots(st.them,msg&&st.n%2===0&&st.phase==='busy')+'</span><strong>'+st.cpuGoals+'</strong></div>'
  :'<div><b>Racha</b><strong>'+st.streak+'</strong></div><div><b>Puntos</b><strong>'+st.score+'</strong></div>';
 b.setAttribute('aria-label',t?'Sevilla '+st.myGoals+', '+cfg.rival.name+' '+st.cpuGoals:'Racha '+st.streak+', '+st.score+' puntos');
}
function show(v){ view=v; root.dataset.view=v; root.scrollTop=0; if(v!=='play'){ run++; tw=[]; TS=1; if(bed){ A.play(()=>bed.level(.0001)); } $('penPop').className='pen-pop'; zoom(1); } }
function menu(){
 show('menu'); const thumb=r=>{ const c=figure(POSE.gk1,r.k,{s:.62,hair:'#3a2214',skin:SKIN[1]}),o=mk(58,66); o.getContext('2d').drawImage(c,R0(29-c.ox),R0(62-c.oy)); return o.toDataURL(); };
 $('penPanel').innerHTML='<img class="pen-cover" src="juego/banner.webp" alt="Penalty Shootout"><div class="pen-form"><div class="pen-seg" role="group" aria-label="Modo">'+[['tanda','Tanda completa'],['racha','Racha']].map(m=>'<button type="button" data-mode="'+m[0]+'" aria-pressed="'+(lastMode===m[0])+'">'+m[1]+'</button>').join('')+'</div><p class="pen-desc" id="penDesc"></p>'+
  '<div class="pen-riv" role="group" aria-label="Rival">'+RIVALS.map(r=>'<button type="button" data-riv="'+r.id+'" aria-pressed="'+(rival===r.id)+'" aria-label="'+esc(r.name)+', dificultad '+r.lvl+' de 3"><img src="'+thumb(r)+'" alt="" width="58" height="66"><b>'+esc(r.s)+'</b><span>'+'★'.repeat(r.lvl)+'<i>'+'★'.repeat(3-r.lvl)+'</i></span></button>').join('')+'</div>'+
  '<button type="button" class="cyc-btn" data-a="play">JUGAR ▶︎</button><button type="button" class="cyc-btn alt" data-a="rank">RANKING</button><button type="button" class="cyc-btn alt" data-a="hub">◀︎ TODOS LOS JUEGOS</button></div>';
 desc(); const on=$('penPanel').querySelector('[data-riv][aria-pressed=true]'); if(on) on.parentNode.scrollLeft=on.offsetLeft-on.parentNode.clientWidth/2+40;
}
const desc=()=>{ $('penDesc').textContent=lastMode==='tanda'?'Tiras cinco y paras cinco. Si hay empate, muerte súbita.':'Tira hasta fallar. Cada gol seguido vale más.'; };
async function play(){
 cfg={mode:lastMode,rival:RIVALS.find(r=>r.id===rival)}; st={phase:'wait',n:0,me:[],them:[],myGoals:0,cpuGoals:0,saves:0,streak:0,score:0,last:-1,aim:{col:1,row:1}};
 show('play'); run++; const id=run; hud(''); tip(''); parts=[]; bedOn(); chantAt=now+2600;
 try{ await Promise.race([document.fonts.load('8px "Press Start 2P"','¡♥★Á'),new Promise(r=>setTimeout(r,900))]); }catch(e){} if(id!==run) return;
 H=0; size(); place('me'); setMood('goal',1300); paper(60); shoutTxt('¡A POR ELLOS!','Contra '+cfg.rival.name,'mini'); wait(1500).then(()=>{ if(id===run) startMe(); });
}
function size(){
 const b=$('penStage'); if(!b||view!=='play'||!b.clientWidth) return; const h=clamp(R0(W*b.clientHeight/b.clientWidth),380,660); if(h===H) return; H=h; cv.width=W; cv.height=H; cx=cv.getContext('2d'); cx.imageSmoothingEnabled=false;
 if(!SPR) buildFans(); layout(); netC=null; if(kp&&st){ kp.y=KEEP(); sh.y=Y.spot+44; if(ball&&!ball.live){ ball.y=Y.spot-6; ball.gy=Y.spot; } }
}
function endScreen(){
 const r=LAST; show('end'); const t=r.mode==='tanda';
 $('penPanel').innerHTML='<div class="pen-form"><p class="pen-k">'+(t?(r.won?'¡Victoria!':'Derrota'):'Fin de la racha')+'</p>'+(t?'<p class="pen-res"><span>Sevilla</span><b>'+r.res+'</b><span>'+esc(cfg.rival.s)+'</span></p>':'')+
  '<p class="pen-big">'+r.score+'<small>puntos</small></p><p class="pen-desc">'+r.goals+(r.goals===1?' gol':' goles')+(t?' y '+r.saves+(r.saves===1?' parada':' paradas'):(r.goals===1?'':' seguidos')+' contra '+esc(r.rival))+'</p>'+
  '<label class="pen-l" for="penNick">Tu apodo</label><input id="penNick" class="pen-in" maxlength="14" autocomplete="off" placeholder="3 a 14 caracteres" value="'+esc(localStorage.getItem('jgNick')||'')+'"><button type="button" class="cyc-btn" data-a="save" id="penSave">GUARDAR PUNTUACIÓN</button><p class="pen-msg" id="penMsg" role="status">Se publican tu apodo y tu puntuación. <a href="privacidad.html" style="color:inherit">Privacidad</a></p>'+
  '<button type="button" class="cyc-btn alt" data-a="play">OTRA VEZ</button><button type="button" class="cyc-btn alt" data-a="rank">RANKING</button><button type="button" class="cyc-btn alt" data-a="menu">MENÚ</button></div>';
}
/* ---------- ranking: dispositivo y Firestore ---------- */
const localRank=()=>{ try{ return JSON.parse(localStorage.getItem(LKEY)||'{}'); }catch(e){ return {}; } };
function saveLocal(m,e){ const r=localRank(); r[m]=(r[m]||[]).concat(e).sort((a,b)=>b.score-a.score).slice(0,20); try{ localStorage.setItem(LKEY,JSON.stringify(r)); }catch(x){} }
const loadScript=(src,ok)=>ok()?Promise.resolve():new Promise((res,rej)=>{ const s=document.createElement('script'); s.src=src; s.onload=res; s.onerror=()=>rej(new Error('No se pudo cargar Firebase')); document.head.appendChild(s); });
function fbInit(){
 return fbP||(fbP=(async()=>{ await loadScript(FB[0],()=>!!(window.firebase&&firebase.app)); await loadScript(FB[1],()=>!!(window.firebase&&firebase.auth)); await loadScript(FB[2],()=>!!(window.firebase&&firebase.firestore));
  if(!firebase.apps.length) firebase.initializeApp(FB_CONFIG); await firebase.auth().signInAnonymously(); return firebase.firestore(); })().catch(e=>{ fbP=null; throw e; }));
}
async function save(){
 const r=LAST,nick=$('penNick').value.trim(),m=t=>{ const e=$('penMsg'); if(e) e.textContent=t; }; if(!/^[\p{L}\p{N} _-]{3,14}$/u.test(nick)){ m('El apodo tiene de 3 a 14 letras o números.'); return; }
 localStorage.setItem('jgNick',nick); saveLocal(r.mode,{nick,score:r.score,goals:r.goals,rival:r.rival,ts:Date.now()}); const b=$('penSave'); b.disabled=true;
 try{ const db=await fbInit(); await db.collection('penaltis_'+r.mode).add({nick,score:r.score,goals:r.goals,rival:r.rival,uid:firebase.auth().currentUser.uid,ts:firebase.firestore.FieldValue.serverTimestamp()}); m('Puntuación enviada al ranking.'); }
 catch(e){ m('Guardada en este dispositivo. No se pudo enviar al ranking: '+((e&&(e.code||e.message))||e)); b.disabled=false; }
}
async function rank(mode){
 rankMode=mode||rankMode; const want=rankMode; show('rank');
 $('penPanel').innerHTML='<div class="pen-form"><p class="pen-k">Ranking</p><div class="pen-seg" role="group" aria-label="Modo">'+[['tanda','Tanda'],['racha','Racha']].map(m=>'<button type="button" data-rank="'+m[0]+'" aria-pressed="'+(rankMode===m[0])+'">'+m[1]+'</button>').join('')+'</div><ol class="pur-list" id="penList"><li>Cargando…</li></ol><button type="button" class="cyc-btn alt" data-a="menu">MENÚ</button></div>';
 let L; try{ const db=await fbInit(); L=(await db.collection('penaltis_'+want).orderBy('score','desc').limit(20).get()).docs.map(d=>d.data()); }catch(e){ L=localRank()[want]||[]; }
 const o=$('penList'); if(!o||rankMode!==want) return; o.innerHTML=L.length?L.map((r,i)=>'<li><span class="pos">'+(i+1)+'</span><span>'+esc(r.nick||'—')+'</span><span class="sc">'+esc(r.score)+'</span></li>').join(''):'<li>Aún no hay puntuaciones.</li>';
}
/* ---------- entrada ---------- */
const pt=e=>{ const b=cv.getBoundingClientRect(); return {x:(e.clientX-b.left)/b.width*W,y:(e.clientY-b.top)/b.height*H}; };
const aimAt=p=>{ st.aim={col:clamp(Math.floor((p.x-G.x0)/G.cw),0,2),row:p.y<G.y0+G.ch?0:1}; };
function down(e){ if(!st) return; const p=pt(e); if(st.phase==='me'){ st.key=false; st.stroke={pts:[p],t0:now,id:e.pointerId}; try{ cv.setPointerCapture(e.pointerId); }catch(x){} } else if(st.phase==='cpu'&&!st.choice){ st.down=true; aimAt(p); } e.preventDefault(); }
function moveP(e){ if(!st) return; const p=pt(e); if(st.phase==='me'&&st.stroke){ const L=st.stroke.pts,l=L[L.length-1]; if(Math.hypot(p.x-l.x,p.y-l.y)>1.5){ L.push(p); if(L.length>80) L.splice(1,1); } } else if(st.phase==='cpu'&&st.down&&!st.choice) aimAt(p); }
function upP(e){ if(!st) return; if(st.phase==='me'&&st.stroke){ const k=st.stroke,p=pt(e),q=k.pts.concat([p]); if(Math.hypot(p.x-k.pts[0].x,p.y-k.pts[0].y)<12){ st.stroke=null; tip('Desliza el dedo desde el balón hacia la portería.'); return; } shootMe(strokeShot(q,now-k.t0)); } else if(st.phase==='cpu'&&st.down&&!st.choice){ st.down=false; lock(); } }
function lock(){ st.choice={...st.aim}; sfx('tap'); tip('Elegido. ¡Aguanta!'); pose(kp,st.choice.col===1?'gk2':st.choice.col===0?mix(POSE.gk2,POSE.low,.12):flip(mix(POSE.gk2,POSE.low,.12)),200); }
window.addEventListener('keydown',e=>{
 if(!root||root.hidden||view!=='play'||!st||(st.phase!=='me'&&st.phase!=='cpu')) return; const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
 if(d){ if(!st.choice){ st.aim={col:clamp(st.aim.col+d[0],0,2),row:clamp(st.aim.row+d[1],0,1)}; st.key=true; } e.preventDefault(); }
 else if(e.key===' '||e.key==='Enter'){ if(e.target.closest&&e.target.closest('button')) return; e.preventDefault(); if(st.phase==='me') shootMe(keyShot()); else if(!st.choice) lock(); }
});
function click(e){
 const b=e.target.closest('button'); if(!b) return; const d=b.dataset,pr=()=>b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 if(d.mode){ lastMode=d.mode; pr(); desc(); sfx('tap'); } else if(d.riv){ rival=d.riv; pr(); sfx('tap'); } else if(d.rank){ sfx('tap'); rank(d.rank); }
 else{ if(d.a&&d.a!=='mute') sfx('tap'); ({play,menu,save,rank:()=>rank(lastMode),hub:close,mute(){ b.setAttribute('aria-pressed',String(!A.toggle())); if(!A.mute&&view==='play') bedOn(); },x(){ view==='menu'?close():menu(); }})[d.a]?.(); }
}
function ensure(){
 if(root) return; root=document.createElement('div'); root.id='penaltis'; root.className='pen'; root.hidden=true; root.setAttribute('role','dialog'); root.setAttribute('aria-label','Penalty Shootout');
 root.innerHTML='<div class="pen-top"><button type="button" class="pur-x" data-a="x" aria-label="Salir">✕</button><div class="pen-board" id="penBoard" role="img"></div><button type="button" class="pur-x" data-a="mute" id="penMute" aria-label="Sonido"><svg viewBox="0 0 24 24"><path d="M3 9h4l6-5v16l-6-5H3z" fill="currentColor"/><path class="w" d="M16 8.5q3 3.5 0 7M18.5 6q5 6 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div>'+
  '<div class="pen-stage" id="penStage"><canvas id="penCv" aria-label="Campo de juego"></canvas><div class="pen-pop" id="penPop" role="status"></div><p class="pen-tip" id="penTip"></p></div><div class="pen-panel" id="penPanel"></div>';
 document.body.appendChild(root); cv=$('penCv'); root.addEventListener('click',click); cv.addEventListener('pointerdown',down); cv.addEventListener('pointermove',moveP); cv.addEventListener('pointerup',upP); cv.addEventListener('pointercancel',()=>{ if(st){ st.stroke=null; st.down=false; } });
 if(window.ResizeObserver) new ResizeObserver(size).observe($('penStage')); else window.addEventListener('resize',size);
}
function open(){ A.enter(); ensure(); $('penMute').setAttribute('aria-pressed',String(!A.mute)); root.hidden=false; document.documentElement.classList.add('par-lock'); rival=RIVALS[ri(RIVALS.length)].id; menu(); if(!raf){ last=performance.now(); raf=requestAnimationFrame(frame); } }
function stop(){ if(!root||root.hidden) return; run++; tw=[]; parts=[]; st=null; if(raf) cancelAnimationFrame(raf); raf=0; if(bed){ bed.stop(); bed=null; } root.hidden=true; document.documentElement.classList.remove('par-lock'); A.leave(); }
function close(){ stop(); if(window.CYCJuego&&CYCJuego.showHub) CYCJuego.showHub(); }
window.CYCPenaltis={open,close,stop,_s:()=>({st,G,Y,W,H,kp,ball,mood,view}),_fig:(p,k,o)=>figure(POSE[p],k,o),_P:Object.keys(POSE),_K:SEV,_R:RIVALS};
})();
