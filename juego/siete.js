/* Siete noches · se carga entero solo al abrirlo, para no pesar en la portada. */
(function(){
'use strict';
const V=(document.currentScript&&document.currentScript.src.split('?')[1])||'1',L=['fx','cel','fondos','musica','motor','juegos','viaje','portero','tanda','turin','varsovia','basilea','conil','budapest','derbi','partida','portada','historia']; let p=null,want=false,abierto=false,capa=null;
/* se descargan todos a la vez y se ejecutan en orden */
const one=(n,av)=>new Promise((ok,no)=>{ const s=document.createElement('script'); s.async=false; s.src='juego/siete/'+n+'.js?'+V; s.onload=()=>{ av&&av(); ok(); }; s.onerror=()=>{ s.remove(); no(n); }; document.head.appendChild(s); });
let hechos=0; const pinta=()=>{ if(capa) capa.querySelector('i').style.transform='scaleX('+(.08+.92*hechos/L.length)+')'; };
const load=()=>{ if(p) return p; const F=L.filter(n=>!window['_n7'+n]); hechos=L.length-F.length; p=Promise.allSettled(F.map(n=>one(n,()=>{ hechos++; pinta(); }))).then(r=>{ const f=r.findIndex(x=>x.status==='rejected'); F.slice(0,f<0?F.length:f).forEach(n=>window['_n7'+n]=1); if(f>=0){ p=null; throw new Error(F[f]); } }); return p; };
/* pantalla de carga: aparece con el primer toque y evita que se vuelva a pulsar */
const espera=v=>{ if(v){ if(!capa){ capa=document.createElement('div'); capa.className='sn-carga'; capa.setAttribute('role','status'); capa.innerHTML='<b>SIETE NOCHES</b><span><i></i></span><em>Cargando…</em>'; document.body.appendChild(capa); } capa.hidden=false; pinta(); } else if(capa) capa.hidden=true; };
window.CYCSiete={ prepara(){ if(window.CYC_JEFE) load().catch(()=>{}); },
 open(){ if(!window.CYC_JEFE||want) return; want=true; if(window.CYCAudio) CYCAudio.wake(); espera(true); load().then(()=>new Promise(ok=>setTimeout(ok,60))).then(()=>{ if(want){ window.CYCSieteReal.open(); abierto=true; } espera(false); }).catch(()=>{ want=false; espera(false); alert('No se ha podido cargar el juego. Revisa la conexión y vuelve a probar.'); }); },
 close(){ this.stop(); }, stop(){ want=false; espera(false); if(abierto&&window.CYCSieteReal) CYCSieteReal.stop(); abierto=false; } };
})();
