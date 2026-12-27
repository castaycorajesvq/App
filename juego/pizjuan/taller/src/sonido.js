/* Sonido: solo grabaciones reales de uso libre (CC0): voces de gente, palmas, bombo, petardos, bengalas, vasos y silbato. Nada de ruido fabricado.
   Los cánticos de Biris Norte los pone el reproductor de YouTube (cantos.js). Si algún día hay grabación propia, basta con añadir
   "cantico_calle" y "cantico_grada" a audio/lista.json: suenan en lugar del vídeo, lejos o cerca según por dónde se vaya. */
export function sonido(){
  const C=window.CYCAudio,OF=self.OfflineAudioContext||self.webkitOfflineAudioContext,VA='?v=6'; let ac,out,sala,on=false,crudo={},BU={},GR={},tiene=false;
  function ini(){ if(on) return; C.enter(); if(!C.wake()) return; ac=C.ac; out=ac.createGain(); out.gain.value=.95; const co=ac.createDynamicsCompressor(); co.threshold.value=-12; co.ratio.value=5; out.connect(co); co.connect(C.out); on=true;
    // eco de estadio: dos rebotes largos, sin cola de ruido
    sala=ac.createGain(); sala.gain.value=0; for(const [t,g] of [[.17,.34],[.31,.24],[.52,.15]]){ const d=ac.createDelay(1),h=ac.createGain(),f=ac.createBiquadFilter(); d.delayTime.value=t; h.gain.value=g; f.type='lowpass'; f.frequency.value=2200; sala.connect(d); d.connect(f); f.connect(h); h.connect(out); } }
  function toca(k,v=.8,{t=0,pan=0,rate=1,corte=0,eco=0}={}){ if(!on||!BU[k]||v<.004) return 0; const s=ac.createBufferSource(),g=ac.createGain(); s.buffer=BU[k]; s.playbackRate.value=rate; g.gain.value=v; let x=s; if(corte){ const f=ac.createBiquadFilter(); f.type='lowpass'; f.frequency.value=corte; x.connect(f); x=f; } if(pan&&ac.createStereoPanner){ const p=ac.createStereoPanner(); p.pan.value=Math.max(-1,Math.min(1,pan)); x.connect(p); x=p; } x.connect(g); g.connect(out); if(eco) g.connect(sala); s.start(t||ac.currentTime); return s.buffer.duration/rate; }
  // paso: golpe grave muy corto
  function golpe(t,f0,f1,d,v,tipo='sine'){ const o=ac.createOscillator(),g=ac.createGain(); o.type=tipo; o.frequency.setValueAtTime(f0,t); o.frequency.exponentialRampToValueAtTime(f1,t+d); g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(v,t+.004); g.gain.exponentialRampToValueAtTime(.0001,t+d); o.connect(g); g.connect(out); o.start(t); o.stop(t+d+.03); }
  // bombo y palmas de grada: [tiempo, bombo, palmas] en ocho tiempos
  const B=.52,FR=[[[0,1,1],[1,1,1],[2,1,1],[2.5,1,1],[3,1,1],[4,0,1],[4.5,0,1],[5,0,1],[5.5,0,1],[6.5,1,1],[7,1,1]],[[0,1,0],[1,1,1],[2,1,0],[3,1,1],[4,1,0],[5,1,1],[6,1,0],[6.5,1,0],[7,1,1]]];
  let sig=0,nc=0,cant=0,vc=0,cor=16000,pul=0; const marca=[];
  return {ini,toca,yt:false,get on(){return on;},get listo(){return !!GR.gente;},get tiene(){return tiene;},
    async trae(base){ try{ const j=await (await fetch(base+'lista.json'+VA)).json(); tiene=!!(j.cantico_calle&&j.cantico_grada); await Promise.all(Object.entries(j).map(async([k,f])=>{ const r=await fetch(base+f+VA); if(!r.ok) return; const a=await r.arrayBuffer(); if(OF) try{ BU[k]=await new OF(1,1,44100).decodeAudioData(a.slice(0)); return; }catch(e){} crudo[k]=a; })); }catch(e){} },
    async prepara(){ if(!on) return; await Promise.all(Object.keys(crudo).map(async k=>{ try{ BU[k]=await ac.decodeAudioData(crudo[k]); }catch(e){} })); crudo={}; for(const k of ['gente','grada','cantico_calle','cantico_grada']) if(BU[k]){ const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(); s.buffer=BU[k]; s.loop=true; f.type='lowpass'; f.frequency.value=8000; g.gain.value=0; s.connect(f); f.connect(g); g.connect(out); s.start(0,k==='gente'?Math.random()*20:0); GR[k]={g,f}; } },
    /* nivel de cada fondo y cuánto muro hay delante */
    fondo(k,v,corte=9000,t=.5){ const q=GR[k]; if(!q) return; q.g.gain.setTargetAtTime(v,ac.currentTime,t); q.f.frequency.setTargetAtTime(corte,ac.currentTime,t); },
    eco(v){ if(on) sala.gain.setTargetAtTime(v,ac.currentTime,.4); },
    paso(v=.05,sec=0){ if(!on) return; golpe(ac.currentTime,sec?150:120,sec?70:58,.06,v*1.6); },
    pita(){ toca('pito',.5,{eco:1}); }, tin(){ toca('vaso',.75,{rate:.97+Math.random()*.06}); },
    bip(){ if(!on) return; const t=ac.currentTime; golpe(t,1560,1559,.10,.10,'square'); golpe(t+.14,2090,2089,.16,.10,'square'); golpe(t+.45,140,60,.09,.5); golpe(t+.62,110,50,.13,.5); },
    trago(){ if(!on) return; const t=ac.currentTime; for(let i=0;i<3;i++) golpe(t+i*.42,210,130,.13,.10); },
    bengala(v=.5,pan=0){ toca('bengala',v,{pan,rate:.9+Math.random()*.25}); },
    petardo(v=.6,pan=0){ toca('petardo',v,{pan,rate:.85+Math.random()*.3}); },
    cohete(v=.6,pan=0){ toca(Math.random()<.5?'cohete':'cohete2',v,{pan}); },
    rugido(v=.5,d=4){ toca('rugido',Math.min(1,v*1.1),{rate:d>5?.94:1.05,eco:1}); },
    palmas(v=.5){ if(!on) return; const t=ac.currentTime; for(let q=0;q<3;q++) toca('palmas'+(1+q),v,{t:t+q*.24}); },
    palmada(v=.6){ toca('palmas'+(1+(Math.random()*3|0)),v,{pan:Math.random()*.6-.3}); },
    sirena(v,dop=1,modo=0){ if(!on) return; if(!this.si){ if(v<.004) return; const o=ac.createOscillator(),o2=ac.createOscillator(),f=ac.createBiquadFilter(),h=ac.createBiquadFilter(),g=ac.createGain(); o.type='sawtooth'; o2.type='square'; f.type='bandpass'; f.frequency.value=1350; f.Q.value=.8; h.type='lowpass'; h.frequency.value=3200; g.gain.value=0; o.connect(f); o2.connect(f); f.connect(h); h.connect(g); g.connect(out); g.connect(sala); o.start(); o2.start(); this.si={o,o2,g,h}; }
      const t=ac.currentTime,s=this.si,ph=modo?(t*3.1)%1:(t*.31)%1,k=modo?(ph<.5?ph*2:2-ph*2):(ph<.38?Math.sin(ph/.38*1.5708):Math.cos((ph-.38)/.62*1.5708)),fr=(560+k*880)*dop; s.o.frequency.setTargetAtTime(fr,t,.012); s.o2.frequency.setTargetAtTime(fr*1.004,t,.012); s.g.gain.setTargetAtTime(v,t,.06); s.h.frequency.setTargetAtTime(900+Math.min(1,v*9)*3400,t,.1); },
    calla_s(){ if(this.si){ this.si.g.gain.setTargetAtTime(0,ac.currentTime,.3); } },
    corazon(){ toca('latido',.8); },
    canto(q,v,c=16000){ cant=q; vc=v; cor=c; },
    /* 0–1: lo cerca que cae ahora un golpe de bombo (para que la gente bote a compás) */
    pulso(){ if(!on) return 0; const t=ac.currentTime; while(marca.length&&marca[0]<t-.4) marca.shift(); let k=0; for(const m of marca) if(m<=t) k=Math.max(k,Math.exp(-(t-m)*9)); return k; },
    calla(t=1.5){ if(on) out.gain.setTargetAtTime(0,ac.currentTime,t/3); }, abre(){ if(on) out.gain.setTargetAtTime(.95,ac.currentTime,.2); },
    late(){ if(!on||!BU.bombo1) return; const t=ac.currentTime; if(!cant||this.yt||tiene){ sig=0; return; } if(sig<t-.5){ sig=t+.1; nc=0; }
      while(sig<t+.7){ const f=FR[(nc/4|0)%2]; for(const [q,b,p] of f){ const u=sig+q*B+Math.random()*.008; if(b){ toca(nc%2?'bombo1':'bombo2',vc*.95,{t:u,corte:cor,eco:1}); marca.push(u); } if(p&&cant>1) toca('palmas'+(1+(Math.random()*3|0)),vc*.8,{t:u,corte:cor,eco:1,pan:Math.random()*.5-.25}); } if(cant>1&&nc%4===3) toca('rugido',vc*.30,{t:sig+7*B,rate:1.12,corte:cor,eco:1}); nc++; sig+=8*B; } }};
}
