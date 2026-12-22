/* Siete noches · la portada: el cartel de Alejandro, contado con la cámara.
   Empieza en el niño que llora, enciende las siete copas una a una y se abre hasta verlo todo. */
(function(){
'use strict';
const N=window.N7,F=window.N7Fondos,W=390,{clamp,lerp,ease,out}=N,{layer,put,G,rect,glow,rng}=F,IW=1122,IH=1402;
const src=(document.querySelector('script[src*="siete/portada.js"]')||{}).src||'',im=new Image(); im.src='juego/siete-portada.jpg?'+(src.split('?')[1]||'1');
const COPAS=[[757,182],[815,166],[857,162],[905,160],[955,170],[1004,188],[1056,208]],T0=2.9,PASO=.34,ABRE=5.5,FIN=7.6;
F.portada=()=>{ let base,H=0; const conf=[...Array(46)].map((_,i)=>{ const r=rng(i+3); r(); return {x:r()*W,p:r(),v:.05+r()*.07,a:r()*6,s:3+r()*5,c:['#e0162b','#fff4ec','#c01028','#ffffff'][r()*4|0]}; });
 const o={fin:FIN,get lista(){ return im.complete&&im.naturalWidth>0; },nota:i=>T0+i*PASO,mono:t=>1-ease(clamp((t-1.7)/1.1,0,1)),
  resize(h){ H=h; base=layer(W,H,c=>{ rect(c,0,0,W,H,G(c,0,0,0,H,['#2a1420','#1a0a14'])); }); },
  draw(c,t,t0,h){ if(!o.lista){ put(c,base); return; } const k=W/IW,y0=0,ih=IH*k; /* cámara: x,y en el cartel y aumento */
   const K=[[0,150,235,3.3],[1.9,172,285,2.75],[2.9,905,215,2.5],[ABRE,905,200,2.3],[FIN-.2,IW/2,h/2/k,1]]; let q=K[K.length-1]; for(let i=0;i<K.length-1;i++) if(t0<K[i+1][0]){ const a=K[i],b=K[i+1],u=ease(clamp((t0-a[0])/(b[0]-a[0]),0,1)); q=[0,lerp(a[1],b[1],u),lerp(a[2],b[2],u),Math.exp(lerp(Math.log(a[3]),Math.log(b[3]),u))]; break; } let [,cx,cy,z]=q; const re=clamp((t0-FIN)/2,0,1); z*=1+.007*re*(1-Math.cos(t*.35)); const vw=W/z/k,vh=h/z/k; cx=clamp(cx,vw/2,IW-vw/2); if(z>1.05) cy=Math.max(cy,vh/2);
   rect(c,0,0,W,h,'#1a0a14'); c.save(); c.translate(W/2,h/2); c.scale(z*k,z*k); c.translate(-cx,-cy); c.imageSmoothingQuality='high'; c.drawImage(im,0,y0,IW,IH);
   /* el cartel se funde con una grada viva */
   rect(c,-40,IH-250,IW+80,252,G(c,0,IH-250,0,IH,['#1a0a1400','#1a0a1488','#1a0a14'])); rect(c,-40,IH,IW+80,1600,'#1a0a14');
   for(let i=0;i<7;i++){ const e=t0-o.nota(i); if(e<0) continue; const [x,y]=COPAS[i],a=Math.exp(-e*2.2),b=.16+.1*Math.sin(t*1.8+i*1.3); glow(c,x,y,150*a+60,'#fff2c8',a+b); if(a>.05){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=a; c.translate(x,y); c.fillStyle='#fffbe8'; for(let j=0;j<4;j++){ c.rotate(1.5708); c.beginPath(); c.moveTo(-7,0); c.quadraticCurveTo(-1.5,-20,0,-150*(.5+a*.5)); c.quadraticCurveTo(1.5,-20,7,0); c.fill(); } c.restore(); } }
   if(t0<T0){ const a=1-clamp((t0-.1)/1.4,0,1); if(a>0){ c.globalAlpha=a; rect(c,-50,-50,IW+100,IH+1700,'#08060c'); c.globalAlpha=1; } } if(t0>FIN){ const u=((t*.13)%1)*3.2; if(u<1){ c.save(); c.globalCompositeOperation='lighter'; c.beginPath(); c.rect(105,840,940,370); c.clip(); const x=lerp(-60,1240,u); c.globalAlpha=.3; F.poly(c,[x,840,x+70,840,x-60,1210,x-130,1210],'#fff'); c.restore(); } }
   c.restore();
   const f=ease(clamp((t0-ABRE-.8)/1.2,0,1)); if(f>0){ c.save(); c.globalAlpha=f; const yg=ih+44; if(h-yg>60) F.publico(c,h,t,.55,{y:yg,seed:7}); rect(c,0,yg+40,W,h-yg-40,G(c,0,yg+40,0,h,['#1a0a1400','#1a0a14cc','#12060e'])); c.restore(); }
   const v=clamp((t0-T0)/1.2,0,1); if(v>0){ for(const p of conf){ const u=(p.p+t*p.v)%1,x=p.x+Math.sin(t*1.1+p.a)*16,y=u*(ih+40)-20; c.save(); c.globalAlpha=v*.9*clamp((1-u)*5,0,1); c.translate(x,y); c.rotate(t*1.4+p.a); c.scale(1,Math.cos(t*3+p.a)); rect(c,-p.s/2,-p.s*.35,p.s,p.s*.7,p.c); c.restore(); } } }};
 return o; };
})();
