/* castaycorajesvq · Sección Juegos: portada con los cartuchos. Cada juego vive en su archivo. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const GAMES={penaltis:'CYCPenaltis',pursuit:'CYCPursuit',parchis:'CYCParchis',siete:'CYCSiete'};
let built=false;
function build(){
 if(built) return;
 const root=$('v-juegos'); if(!root) return;
 built=true;
 root.innerHTML=
 '<div class="jg">'+
  '<div id="jgHub">'+
   '<div class="jg-banner">'+
    '<p class="jg-ribbon">CASTAYCORAJESVQ PRESENTA</p>'+
    '<h2 class="jg-logo">MINI<br>JUEGOS</h2>'+
    '<p class="jg-subl">Edición Sevilla FC · '+(window.CYC_PUB?3:4)+' cartuchos</p>'+
    '<span class="jg-sticker">NUEVO</span>'+
    '<p class="jg-press">▶︎ PRESS START</p>'+
   '</div>'+
   '<div class="jg-grid">'+
    (window.CYC_PUB?'':                          // Tu vida de sevillista y Siete noches: solo con código de acceso
    '<button type="button" class="jg-card jg-carne">'+
     '<span class="jg-art" style="aspect-ratio:4/5"><img src="carne/portada.jpg?v=1" alt="Carné de ejemplo de la quinta del 78" style="width:100%;height:100%;object-fit:cover;display:block"></span>'+
     '<span class="jg-card-t">TU VIDA DE SEVILLISTA</span>'+
     '<span class="jg-card-d">Pon tu año de nacimiento y saca tu carné: lo que has ganado, lo que has sufrido y quién aguanta más.</span>'+
     '<span class="cyc-btn">SACAR CARNÉ ▶︎</span>'+
    '</button>'+
    '<button type="button" class="jg-card" data-game="siete">'+
     '<span class="jg-art" style="aspect-ratio:4/5"><img src="juego/siete-cover.jpg?v=1797933904" alt="Siete noches" style="width:100%;height:100%;object-fit:cover;display:block"></span>'+
     '<span class="jg-card-t">SIETE NOCHES</span>'+
     '<span class="jg-card-d">La historia de Pep, su familia, sus amigos… y el Sevilla Fútbol Club.</span>'+
     '<span class="cyc-btn">JUGAR ▶︎</span>'+
    '</button>')+
    '<button type="button" class="jg-card" data-game="penaltis">'+
     '<span class="jg-art"><img src="juego/banner.png?v=2" alt="Penalty Shootout" style="width:100%;height:100%;object-fit:cover;display:block"></span>'+
     '<span class="jg-card-t">PENALTY SHOOTOUT</span>'+
     '<span class="jg-card-d">Tanda completa contra un portero de LaLiga: tiras y paras. Encadena goles y sube al ranking.</span>'+
     '<span class="cyc-btn">JUGAR ▶︎</span>'+
    '</button>'+
    '<button type="button" class="jg-card" data-game="pursuit">'+
    '<span class="jg-art"><img src="juego/pursuit-cover.png?v=1" alt="SFC Pursuit" style="width:100%;height:100%;object-fit:cover;display:block"></span>'+
    '<span class="jg-card-t">SFC PURSUIT</span>'+
    '<span class="jg-card-d">Trivial rojiblanco: responde, colecciona quesitos y no pierdas la vida.</span>'+
    '<span class="cyc-btn">JUGAR ▶︎</span>'+
   '</button>'+
   '<button type="button" class="jg-card" data-game="parchis">'+
    '<span class="jg-art"><img src="juego/parchis-cover.jpg?v=2" alt="Parchís, la guerra del sur" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block"></span>'+
    '<span class="jg-card-t">PARCHÍS</span>'+
    '<span class="jg-card-d">Sevilla, Betis, Cádiz y Málaga a mamporros. De 1 a 4 jugadores en el mismo móvil.</span>'+
    '<span class="cyc-btn">JUGAR ▶︎</span>'+
   '</button>'+
   '</div>'+
  '</div>';
 const cn=root.querySelector('.jg-carne'); if(cn) cn.addEventListener('click',()=>{ location.href='carne/'; });
 root.querySelectorAll('[data-game]').forEach(b=>b.addEventListener('click',()=>{ const g=window[GAMES[b.dataset.game]]; if(g){ if(window.CYCVisita) CYCVisita(b.dataset.game); g.open(); } }));
}
function show(){ build(); if(window.CYC_PUB) return; const f=()=>window.CYCSiete&&CYCSiete.prepara(); setTimeout(f,700); }   // el juego grande se va descargando mientras se mira la portada
function hide(){ Object.values(GAMES).forEach(g=>{ if(window[g]) window[g].stop(); }); }
window.CYCJuego={show,hide,showHub:build};
if(location.hash==='#juegos') show();
})();
