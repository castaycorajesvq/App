/* Siete noches · se carga entero solo al abrirlo, para no pesar en la portada. */
(function(){
'use strict';
const V=(document.currentScript&&document.currentScript.src.split('?')[1])||'1',L=['fx','cel','fondos','musica','motor','juegos','viaje','portero','turin','varsovia','basilea','conil','budapest','derbi','portada','historia']; let p=null,want=false;
const one=n=>new Promise((ok,no)=>{ const s=document.createElement('script'); s.src='juego/siete/'+n+'.js?'+V; s.onload=ok; s.onerror=()=>{ s.remove(); no(); }; document.head.appendChild(s); });
const load=()=>p||(p=L.reduce((a,n)=>a.then(()=>window['_n7'+n]||one(n).then(()=>{ window['_n7'+n]=1; })),Promise.resolve()).catch(e=>{ p=null; throw e; }));
window.CYCSiete={ open(){ if(window.CYC_PUB) return; want=true; if(window.CYCAudio) CYCAudio.wake(); document.documentElement.classList.add('sn-load'); load().then(()=>{ document.documentElement.classList.remove('sn-load'); if(want) window.CYCSieteReal.open(); }).catch(()=>{ document.documentElement.classList.remove('sn-load'); alert('No se ha podido cargar el juego. Revisa la conexión y vuelve a probar.'); }); }, close(){ this.stop(); }, stop(){ want=false; if(window.CYCSieteReal) CYCSieteReal.stop(); } };
})();
