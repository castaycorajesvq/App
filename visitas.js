/* castaycorajesvq · contador de visitas. Suma números por día y nada más: ni nombres, ni IP, ni cookies.
   En el dispositivo solo queda la fecha de la última visita. Los datos solo los puede leer la cuenta del dueño (visitas.html). */
(function(){
'use strict';
const URL='https://firestore.googleapis.com/v1/projects/castaycorajesvq-e11b2/databases/(default)/documents:commit?key=AIzaSyDrGjk49cWt4xtf8Pi3md6uXAncuqYWRYs',DOC='projects/castaycorajesvq-e11b2/databases/(default)/documents/visitas/';
let no=false; try{ no=localStorage.getItem('cycNoCuenta')==='1'; }catch(e){}
if(no||navigator.webdriver||location.protocol!=='https:') { window.CYCVisita=window.CYCSuma=()=>{}; return; }
const hoy=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const suma=l=>{ try{ fetch(URL,{method:'POST',keepalive:true,headers:{'Content-Type':'text/plain'},body:JSON.stringify({writes:[{transform:{document:DOC+hoy(),fieldTransforms:l.map(k=>({fieldPath:k,increment:{integerValue:'1'}}))}}]})}).catch(()=>{}); }catch(e){} };
// juegos: los cuatro primeros y el carné van en visitas/<día>; cualquier otro, en abiertos/<día>_<juego>, que admite nombres nuevos sin tocar las reglas
const FIJOS=['penaltis','pursuit','parchis','siete','carne'];
const juego=g=>{ g=String(g).toLowerCase().replace(/[^a-z0-9]/g,''); if(FIJOS.includes(g)) return suma(['g_'+g]); try{ fetch(URL,{method:'POST',keepalive:true,headers:{'Content-Type':'text/plain'},body:JSON.stringify({writes:[{transform:{document:DOC.replace('/visitas/','/abiertos/')+hoy()+'_'+g,fieldTransforms:[{fieldPath:'n',increment:{integerValue:'1'}}]}}]})}).catch(()=>{}); }catch(e){} };
const vistos=new Set(),una=k=>{ if(vistos.has(k)) return null; vistos.add(k); return k; };
const zona=()=>{ const h=(location.hash||'#sevilla').slice(1); return 's_'+(h==='radios'||h==='fondos'||h==='juegos'?h:'datos'); };
const pag=/\/carne\//.test(location.pathname)?'carne':(location.pathname.match(/\/juego\/([a-z0-9]+)\//)||[])[1];   // páginas propias: el carné y cualquier juego en juego/<nombre>/
 let pub=window.CYC_PUB; if(pub===undefined) try{ pub=localStorage.getItem('cycMode')!=='full'; }catch(e){ pub=true; }
const l=pag||location.hash==='#hoy'?[]:[una(zona())]; let ant=null; try{ ant=JSON.parse(localStorage.getItem('cycV')||'null'); }catch(e){}
if(!ant||Date.now()-ant.t>18e5){ l.push('v'); if(!ant) l.push('n'); if(!ant||ant.d!==hoy()) l.push('u'); if(!pub) l.push('c');
 let app=false; try{ app=navigator.standalone||matchMedia('(display-mode: standalone)').matches; }catch(e){} let r=''; try{ r=document.referrer?new window.URL(document.referrer).hostname:''; }catch(e){}
 l.push(app?'o_app':/(^|\.)(t\.co|x\.com|twitter\.com)$/.test(r)?'o_x':/(^|\.)google\./.test(r)?'o_google':r&&r!==location.hostname?'o_otra':'o_directo'); }
const marca=()=>{ try{ localStorage.setItem('cycV',JSON.stringify({d:hoy(),t:Date.now()})); }catch(e){} }; marca(); if(l.length) suma(l);
if(pag) juego(pag);                    // aparte: si las reglas aún no conocen este campo, la visita se cuenta igual
else addEventListener('hashchange',()=>{ marca(); if(location.hash==='#hoy') return; const k=una(zona()); if(k) suma([k]); });
window.CYCSuma=k=>{ marca(); suma([k]); };        // carné: k_hecho, k_comparte, k_reto
window.CYCVisita=g=>{ marca(); if(una('g_'+g)) juego(g); };
})();
