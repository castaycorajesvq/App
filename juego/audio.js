/* Motor de sonido común de los juegos: un solo contexto, volumen con compresor y reactivación en iPhone. */
(function(){
'use strict';
let ac=null,out=null,on=false,lastT=-1,lastW=0,mute=false;
try{ mute=localStorage.getItem('jgMute')==='1'; }catch(e){}
function make(){
 const C=window.AudioContext||window.webkitAudioContext; if(!C) return null;
 ac=new C(); out=ac.createGain(); out.gain.value=1.5;
 const k=ac.createDynamicsCompressor(); k.threshold.value=-14; k.ratio.value=6; const v=ac.createGain(); v.gain.value=.8; out.connect(k); k.connect(v); v.connect(ac.destination); lastT=-1;
 return ac;
}
/* 'playback' hace que el iPhone suene aunque lleve puesto el interruptor de silencio (como un vídeo). */
function session(t){ try{ if(navigator.audioSession) navigator.audioSession.type=t; }catch(e){} }
function wake(){
 if(document.hidden) return null;                         // escondida no suena ni se reactiva
 if(!ac||ac.state==='closed') make(); if(!ac) return null;
 if(ac.state!=='running'){ const p=ac.resume(); if(p&&p.catch) p.catch(()=>{}); }   // 'suspended' o 'interrupted'
 return ac;
}
function gesture(){                                     // cada toque: despierta el audio y, si se quedó colgado, lo rehace
 if(!on||mute) return;
 const a=wake(); if(!a) return;
 if(a.state==='running'){ const t=a.currentTime,w=performance.now(); if(w-lastW>400){ if(t===lastT){ try{ a.close(); }catch(e){} make(); wake(); } else{ lastT=t; lastW=w; } } }
 const s=ac.createBufferSource(); s.buffer=ac.createBuffer(1,1,22050); s.connect(ac.destination); s.start(0);
}
['touchend','click','keydown'].forEach(e=>document.addEventListener(e,gesture,true));
/* Al minimizar o bloquear el móvil, silencio total: el contexto se para (no basta con bajar el volumen) y se suelta la sesión de audio,
   porque mientras suena algo el teléfono mantiene viva la página. Al volver, sigue donde estaba. Las radios no pasan por aquí. */
function duerme(){ if(!on) return; session('auto'); if(ac&&ac.state!=='closed') ac.suspend().catch(()=>{}); }
function vuelve(){ if(!on||document.hidden) return; session('playback'); if(ac&&!mute&&ac.state!=='closed') ac.resume().catch(()=>{}); }
document.addEventListener('visibilitychange',()=>document.hidden?duerme():vuelve());
addEventListener('pagehide',duerme); addEventListener('pageshow',vuelve);

function tone(f,d,type,when,vol,to,dest){
 const t=ac.currentTime+(when||0),o=ac.createOscillator(),g=ac.createGain();
 o.type=type; o.frequency.setValueAtTime(f,t); if(to) o.frequency.exponentialRampToValueAtTime(to,t+d);
 g.gain.setValueAtTime(.0008,t); g.gain.exponentialRampToValueAtTime(vol,t+Math.min(.02,d*.2)); g.gain.exponentialRampToValueAtTime(.0008,t+d);
 o.connect(g); g.connect(dest||out); o.start(t); o.stop(t+d+.02);
}
function noise(d,f,when,vol,q,swell){
 const t=ac.currentTime+(when||0),n=Math.floor(ac.sampleRate*d),b=ac.createBuffer(1,n,ac.sampleRate),c=b.getChannelData(0);
 for(let i=0;i<n;i++) c[i]=Math.random()*2-1;
 const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();
 s.buffer=b; fl.type='bandpass'; fl.frequency.value=f; fl.Q.value=q||.8;
 g.gain.setValueAtTime(swell?.001:vol,t); if(swell) g.gain.exponentialRampToValueAtTime(vol,t+d*.2);
 g.gain.exponentialRampToValueAtTime(.0008,t+d); s.connect(fl); fl.connect(g); g.connect(out); s.start(t);
}
function voices(n,f0,f1,d,freq,vol,when){              // coro de grada
 const fl=ac.createBiquadFilter(),g=ac.createGain(); fl.type='bandpass'; fl.frequency.value=freq; fl.Q.value=1.1; g.gain.value=vol; fl.connect(g); g.connect(out);
 for(let i=0;i<n;i++){ const k=.86+Math.random()*.28; tone(f0*k,d*(.8+Math.random()*.2),'sawtooth',(when||0)+Math.random()*.12,.16,f1*k,fl); }
}
/* Murmullo continuo de estadio. Devuelve {level(v), stop()}. */
function crowd(){
 const n=ac.sampleRate*3,b=ac.createBuffer(1,n,ac.sampleRate),c=b.getChannelData(0); let p=0; for(let i=0;i<n;i++){ p=p*.97+(Math.random()*2-1)*.24; c[i]=p; }
 const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(); s.buffer=b; s.loop=true; f.type='bandpass'; f.frequency.value=620; f.Q.value=.5; g.gain.value=.0001;
 s.connect(f); f.connect(g); g.connect(out); s.start();
 return {ac,level(v,k){ g.gain.setTargetAtTime(Math.max(.0001,v),ac.currentTime,k||.25); },stop(){ try{ s.stop(); }catch(e){} }};
}
window.CYCAudio={
 tone,noise,voices,crowd,wake,
 play(fn){ if(mute) return; try{ if(wake()) fn(); }catch(e){} },
 enter(){ on=true; session('playback'); }, leave(){ on=false; session('auto'); if(ac&&ac.state==='running') ac.suspend().catch(()=>{}); },
 get ac(){ return ac; }, get out(){ return out; }, get mute(){ return mute; },
 toggle(){ mute=!mute; try{ localStorage.setItem('jgMute',mute?'1':'0'); }catch(e){} if(mute){ if(ac) ac.suspend().catch(()=>{}); } else{ gesture(); window.CYCAudio.play(()=>[660,880,1320].forEach((f,i)=>tone(f,.14,'square',i*.09,.12))); } return mute; }
};
})();
