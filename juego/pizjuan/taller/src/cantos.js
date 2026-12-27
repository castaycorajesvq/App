/* Cánticos de Biris Norte: primeros cinco minutos de la grabación de raulalo (audio/canticos.mp3), en bucle durante todo el camino.
   Se va leyendo según suena, sin descomprimirla entera en memoria. Volumen y muro por delante los manda main.js. */
export function cantos(S,url){
  const C=window.CYCAudio; let el=null,f=null,g=null,ac=null,suena=false,fuera=false,mudo=C.mute,par=false;
  const va=()=>{ if(!el||mudo||par||!fuera) return; const p=el.play(); if(p&&p.catch) p.catch(()=>{}); };
  const pon=()=>{ if(el||!S.on) return; ac=C.ac; el=new Audio(url); el.loop=true; el.preload='auto'; el.setAttribute('playsinline','');
    const s=ac.createMediaElementSource(el); f=ac.createBiquadFilter(); g=ac.createGain(); f.type='lowpass'; f.frequency.value=3500; g.gain.value=0; s.connect(f); f.connect(g); S.mete(g);
    el.onplaying=()=>{ S.yt=suena=true; }; el.onpause=el.onerror=()=>{ S.yt=suena=false; }; };
  return { sale(){ fuera=true; try{ pon(); va(); }catch(e){ console.error(e); } },   // dentro del toque de «Salir de casa»: así el navegador deja que arranque
    nivel(v,corte=16000,t=.4){ if(!g) return; g.gain.setTargetAtTime(v,ac.currentTime,t); f.frequency.setTargetAtTime(corte,ac.currentTime,t); },
    mudo(m){ mudo=m; if(!el) { if(!m&&fuera) this.sale(); return; } m?el.pause():va(); },
    pausa(p){ par=p; if(el) p?el.pause():va(); },
    get suena(){ return suena; },get el(){ return el; } };
}
