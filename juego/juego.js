/* castaycorajesvq · Sección Juegos. Para añadir un juego basta una línea en JUEGOS (y su carátula juego/consola/<id>.webp, 706×720):
   c = color del cartucho (rojo, crema, negro, oro, granate); g = objeto global con open/stop, o url = página propia. */
(function(){
'use strict';
const JUEGOS=[
 {id:'carne',t:'Tu vida de sevillista',d:'Tejemos tu bufanda año a año, con tus títulos, tus sequías y tus ídolos.',c:'granate',url:'carne/'},
 {id:'pizjuan',t:'El camino al Pizjuán',d:'Noche de derbi en 3D: la calle, la puerta 23 y la grada baja de Gol Norte.',c:'negro',url:'juego/pizjuan/'},
 {id:'siete',t:'Siete noches',d:'La historia de Pep, su familia, sus amigos y el Sevilla.',c:'crema',g:'CYCSiete',jefe:1,listo:()=>{ const s=document.querySelector('.sn'),c=document.querySelector('.sn-carga'); return !!s&&!s.hidden&&(!c||c.hidden); }},   // solo con el código superior
 {id:'nervion',t:'Llena Nervión',d:'Cinco preguntas al día. Cuanto menos obvia tu respuesta, más gente entra al Pizjuán.',c:'rojo',g:'CYCNervion',jefe:1},   // en pruebas: solo con el código superior
 {id:'penaltis',t:'Penalty Shootout',d:'Tiras y paras contra un portero de LaLiga. Encadena goles y sube al ranking.',c:'rojo',g:'CYCPenaltis'},
 {id:'pursuit',t:'SFC Pursuit',d:'Trivial rojiblanco: responde, colecciona quesitos y no pierdas la vida.',c:'crema',g:'CYCPursuit'},
 {id:'parchis',t:'Parchís',d:'Sevilla, Betis, Cádiz y Málaga a mamporros. De 1 a 4 jugadores en un móvil.',c:'oro',g:'CYCParchis'}
].filter(j=>!j.jefe||window.CYC_JEFE);
JUEGOS.forEach(j=>{ j.fuera=!!j.url; j.abre=()=>{ if(j.url){ location.href=j.url; return; } const g=window[j.g]; if(!g) return; if(window.CYCVisita) CYCVisita(j.id); g.open(); };
 if(j.url) j.antes=()=>{ if(document.querySelector('link[href="'+j.url+'"]')) return; const l=document.createElement('link'); l.rel='prefetch'; l.href=j.url; document.head.appendChild(l); }; });
let hecho=false;
function monta(){ if(hecho) return; const r=document.getElementById('v-juegos'); if(!r||!window.CYCConsola) return; hecho=true; CYCConsola.monta(r,JUEGOS); }
function show(){ monta(); if(hecho&&!CYCConsola.busy) CYCConsola.vuelve(); if(!window.CYC_JEFE) return; setTimeout(()=>window.CYCSiete&&CYCSiete.prepara(),700); }   // el juego grande se va descargando mientras se mira la estantería
function hide(){ if(hecho) CYCConsola.limpia(); JUEGOS.forEach(j=>{ if(j.g&&window[j.g]) window[j.g].stop(); }); }
window.CYCJuego={show,hide,showHub(){ monta(); if(hecho) CYCConsola.vuelve(); }};
if(location.hash==='#juegos') show();
})();
