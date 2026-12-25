/* Todo el sonido se fabrica aquí: murmullo de gente, pasos, bombo, cánticos inventados, bengalas y pitido. */
export function sonido(){
  const C=window.CYCAudio; let ac,out,rev,N,M,on=false,capas={},amb={};
  const nada=()=>{};
  function ini(){ if(on) return; C.enter(); if(!C.wake()) return; ac=C.ac; out=ac.createGain(); out.gain.value=.9; out.connect(C.out); on=true;
    const sr=ac.sampleRate; N=ac.createBuffer(1,sr*4,sr); { const c=N.getChannelData(0); for(let i=0;i<c.length;i++) c[i]=Math.random()*2-1; }
    // murmullo: 16 "voces" con sílabas y dos formantes
    const r=22050,L=r*7; M=ac.createBuffer(2,L,r); for(let ch=0;ch<2;ch++){ const c=M.getChannelData(ch); for(let v=0;v<9;v++){ const f0=95+Math.random()*130,g=.25+Math.random()*.6; let i=Math.random()*r|0; while(i<L){ const d=(.07+Math.random()*.16)*r|0,F1=300+Math.random()*500,F2=900+Math.random()*1300,b=f0*(.88+Math.random()*.3); let y1=0,y2=0,z1=0,z2=0,ph=0; const r1=.965,r2=.955,a1=2*r1*Math.cos(6.283*F1/r),a2=2*r2*Math.cos(6.283*F2/r); for(let k=0;k<d&&i+k<L;k++){ ph+=b/r; let x=0; if(ph>=1){ ph-=1; x=1; } x+=(Math.random()-.5)*.03; const y=x+a1*y1-r1*r1*y2; y2=y1; y1=y; const z=y*.5+a2*z1-r2*r2*z2; z2=z1; z1=z; c[i+k]+=z*g*.016*Math.sin(Math.PI*k/d); } i+=d+(Math.random()<.14?Math.random()*.9*r:Math.random()*.04*r)|0; } } }
    const ir=ac.createBuffer(2,sr*2.4,sr); for(let ch=0;ch<2;ch++){ const c=ir.getChannelData(ch); for(let i=0;i<c.length;i++) c[i]=(Math.random()*2-1)*Math.pow(1-i/c.length,3.2); } rev=ac.createConvolver(); rev.buffer=ir; const rg=ac.createGain(); rg.gain.value=.55; rev.connect(rg); rg.connect(out);
    const capa=(k,b,rate,tipo,f,q)=>{ const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain(); s.buffer=b; s.loop=true; s.playbackRate.value=rate; fl.type=tipo; fl.frequency.value=f; fl.Q.value=q; g.gain.value=0; s.connect(fl); fl.connect(g); g.connect(out); s.start(0,Math.random()*3); capas[k]={g,fl}; };
    capa('calle',N,.5,'lowpass',240,.3); capa('gente',M,1,'highshelf',3000,0); capa('bar',M,1.13,'peaking',1500,1); capa('masa',M,.72,'lowpass',900,.4); capa('mar',N,1,'bandpass',620,.45); capa('siseo',N,1,'highpass',3800,.5); capa('motor',N,.22,'lowpass',130,3); }
  const niv=(k,v,t=.5)=>{ if(on&&capas[k]) capas[k].g.gain.setTargetAtTime(v,ac.currentTime,t); };
  const env=(g,t,a,v,d)=>{ g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(v,t+a); g.gain.exponentialRampToValueAtTime(.0001,t+a+d); };
  function ruido(t,d,tipo,f,q,v,a=.004,rv=0){ if(!on) return; const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain(); s.buffer=N; fl.type=tipo; fl.frequency.value=f; fl.Q.value=q; env(g,t,a,v,d); s.connect(fl); fl.connect(g); g.connect(out); if(rv) g.connect(rev); s.start(t,Math.random()*3,a+d+.05); }
  function tono(t,f0,f1,d,v,tipo='sine',rv=0,a=.004){ if(!on) return; const o=ac.createOscillator(),g=ac.createGain(); o.type=tipo; o.frequency.setValueAtTime(f0,t); o.frequency.exponentialRampToValueAtTime(f1,t+d); env(g,t,a,v,d); o.connect(g); g.connect(out); if(rv) g.connect(rev); o.start(t); o.stop(t+a+d+.05); }
  function coro(t,f,d,v,vo=700,n=9){ if(!on) return; const g=ac.createGain(),a=ac.createBiquadFilter(),b=ac.createBiquadFilter(),m=ac.createGain(); a.type=b.type='bandpass'; a.frequency.value=vo; a.Q.value=2.4; b.frequency.value=vo*1.75; b.Q.value=4; m.gain.value=.5; g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(v,t+.09); g.gain.setValueAtTime(v,t+d*.72); g.gain.linearRampToValueAtTime(.0001,t+d); a.connect(g); b.connect(m); m.connect(g); g.connect(out); g.connect(rev);
    for(let i=0;i<n;i++){ const o=ac.createOscillator(); o.type='sawtooth'; const k=(i%3===2?.5:1)*(1+(Math.random()-.5)*.035),e=Math.random()*.07; o.frequency.setValueAtTime(f*k*.94,t+e); o.frequency.linearRampToValueAtTime(f*k,t+e+.08); const h=ac.createGain(); h.gain.value=.16; o.connect(h); h.connect(a); h.connect(b); o.start(t+e); o.stop(t+d+.1); } }
  // cántico propio: ocho compases, sin parecido buscado con ninguno real
  const MEL=[[0,1],[0,.5],[3,.5],[5,1],[3,1],[7,1.5],[5,.5],[3,2],[0,1],[0,.5],[3,.5],[5,1],[7,1],[8,1.5],[7,.5],[5,2]];
  let sig=0,ix=0,bat=0,cant=0,vc=0,vuelta=0;
  const VOC={e:[490,1850],i:[310,2250],a:[790,1280],o:[520,900]};
  function voz(t,vo,f,d,v,n=12,cae=1){ const [F1,F2]=VOC[vo],g=ac.createGain(); g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(v,t+.05); g.gain.setValueAtTime(v,t+d*.6); g.gain.exponentialRampToValueAtTime(.0004,t+d); g.connect(out); g.connect(rev); const fs=[[F1,3,1],[F2,6,.55],[2900,5,.22]].map(([F,q,k])=>{ const a=ac.createBiquadFilter(),h=ac.createGain(); a.type='bandpass'; a.frequency.value=F; a.Q.value=q; h.gain.value=k; a.connect(h); h.connect(g); return a; }); for(let i=0;i<n;i++){ const o=ac.createOscillator(); o.type='sawtooth'; const k=f*(.82+Math.random()*.42),e=Math.random()*.05; o.frequency.setValueAtTime(k*1.02,t+e); o.frequency.linearRampToValueAtTime(k*cae,t+d); const h=ac.createGain(); h.gain.value=.22; o.connect(h); fs.forEach(a=>h.connect(a)); o.start(t+e); o.stop(t+d+.08); } ruido(t,d*.8,'bandpass',F2,2,v*.10,.04,1); }
  const grito=(t,v,B)=>{ ruido(t-.06,.09,'highpass',5200,.7,v*.35,.02,1); voz(t,'e',168,B*.62,v); voz(t+B*.75,'i',196,B*.62,v); voz(t+B*1.5,'a',182,B*1.5,v*1.1,14,.86); };
  let GR={},gk=null,crudo={};
  return {ini,niv,get on(){return on;},t(){return on?ac.currentTime:0;},
    paso(v=.05,sec=0){ if(!on) return; const t=ac.currentTime; ruido(t,.07,'lowpass',sec?520:380,.8,v*2.2,.003,sec?1:0); ruido(t+.02,.05,'bandpass',sec?1500:2900,.9,v*(sec?.5:.8)); },
    pita(){ if(!on) return; const t=ac.currentTime+.05; for(const [a,d] of [[0,1.1]]) for(let i=0;i<d*30;i++) tono(t+a+i/30,2850+(i%2)*170,2800+(i%2)*170,.045,.12,'triangle',1); },
    tin(){ if(!on) return; const t=ac.currentTime; [2350,3710,5230].forEach((f,i)=>tono(t+i*.004,f,f*.998,.7-i*.12,.07/(i+1),'sine',1)); ruido(t,.03,'highpass',4000,.7,.10); },
    bip(){ if(!on) return; const t=ac.currentTime; tono(t,1560,1560,.10,.12,'square'); tono(t+.14,2090,2090,.16,.12,'square'); ruido(t+.45,.09,'lowpass',420,2,.5,.003,1); ruido(t+.62,.13,'lowpass',260,2,.5,.003,1); },
    trago(){ if(!on) return; const t=ac.currentTime; for(let i=0;i<3;i++) tono(t+i*.42,210,130,.13,.10,'sine'); },
    bengala(){ if(!on) return; ruido(ac.currentTime,.7,'highpass',2500,.7,.16,.02,1); },
    claxon(){ if(!on) return; const t=ac.currentTime; for(const [a,d] of [[0,.22],[.3,.22],[.6,.7]]) for(const f of [311,392]) tono(t+a,f,f,d,.045,'sawtooth',1,.02); },
    rugido(v=.5,d=4){ if(!on) return; const t=ac.currentTime; ruido(t,d*.8,'bandpass',760,.5,v,.5,1); ruido(t,d*.7,'bandpass',1500,.7,v*.45,.7,1); for(let i=0;i<6;i++) coro(t+i*.05,190+i*47+Math.random()*30,d*.7,v*.05,820,4); },
    corazon(){ if(!on) return; const t=ac.currentTime; tono(t,62,38,.16,.6); tono(t+.24,54,34,.18,.42); },
    canto(q,v){ cant=q; vc=v; },
    /* grabaciones reales: si existen en audio/lista.json suenan en lugar de los cánticos fabricados */
    async trae(base){ try{ const j=await (await fetch(base+'lista.json')).json(); await Promise.all(Object.entries(j).map(async([k,f])=>{ const r=await fetch(base+f); if(r.ok) crudo[k]=await r.arrayBuffer(); })); }catch(e){} },
    async prepara(){ for(const k in crudo) try{ const b=await ac.decodeAudioData(crudo[k]); const s=ac.createBufferSource(),g=ac.createGain(); s.buffer=b; s.loop=true; g.gain.value=0; s.connect(g); g.connect(out); s.start(); GR[k]=g; }catch(e){} crudo={}; if(gk) this.fase(gk); },
    fase(k){ gk=k; if(!on) return; for(const q in GR) GR[q].gain.setTargetAtTime(q===k?1:0,ac.currentTime,.8); },
    megafono(){ if(!on) return; const t=ac.currentTime; ['o','e','a','e'].forEach((v,i)=>voz(t+i*.21,v,210+i*12,.2,.10,2)); },
    late(){ if(!on) return; const t=ac.currentTime,B=.46; if(!cant||GR[gk]){ sig=0; return; } if(sig<t-.5){ sig=t+.12; ix=0; bat=0; vuelta=0; } while(sig<t+.6){ if(vuelta%2===0){ // «¡Se-vi-lla!» y palmas
        if(cant>1) grito(sig,vc*.15,B); for(let k=0;k<8;k++){ const u=sig+k*B; if(k<3||k===4||k===5||k===6) { tono(u,86,44,.28,vc*.85,'sine',1); ruido(u,.05,'lowpass',900,.7,vc*.3); } if(k>=4&&k<7) for(let c=0;c<9;c++) ruido(u+Math.random()*.03,.03,'bandpass',1300+Math.random()*900,1.3,vc*.13,.002,1); } sig+=8*B; if(++ix>=4){ ix=0; vuelta++; } continue; }
      const [n,d]=MEL[ix]; if(cant>1) coro(sig,196*Math.pow(2,n/12),d*B*.97,vc*.075,ix%4===3?560:760); for(let k=0;k<d*2;k++){ const u=sig+k*B/2; if((bat+k)%2===0){ tono(u,88,46,.26,vc*.75,'sine',1); ruido(u,.05,'lowpass',900,.7,vc*.25); } else if((bat+k)%4===3) for(let c=0;c<5;c++) ruido(u+Math.random()*.02,.03,'bandpass',1500+Math.random()*600,1.4,vc*.10,.002,1); } bat+=d*2; sig+=d*B; if(++ix>=MEL.length){ ix=0; vuelta++; } } },
    calla(t=1.5){ if(on) out.gain.setTargetAtTime(0,ac.currentTime,t/3); },abre(){ if(on) out.gain.setTargetAtTime(.9,ac.currentTime,.2); }};
}
