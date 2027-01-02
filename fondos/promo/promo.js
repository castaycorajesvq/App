/* Fondos exclusivos: se ven borrosos y con marca de agua hasta que se escribe el código. El fondo está cifrado (AES-GCM) y el código es la llave:
   aquí no hay nada que saltarse. Al cumplirse su fecha, la acción «Hoy en Nervión» publica la llave en la rama «datos» y pasa a la galería de todos. */
(function(){'use strict';
const CARP='fondos/promo/',CUENTA='CastaYCorajeSVQ',SEGUIR='https://x.com/intent/follow?screen_name=castaycorajesvq',PERFIL='https://x.com/castaycorajesvq',ABIERTOS='https://raw.githubusercontent.com/castaycorajesvq/App/datos/abiertos.json';
const sec=document.getElementById('v-fondos'),grid=document.getElementById('grid'); if(!sec||!grid||!window.crypto||!crypto.subtle) return;
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),de64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0)),a64=b=>btoa(String.fromCharCode(...new Uint8Array(b)));
const mias=()=>{ try{ return JSON.parse(localStorage.cycFondos)||{}; }catch(e){ return {}; } },apunta=(i,k)=>{ try{ localStorage.cycFondos=JSON.stringify({...mias(),[i]:k}); }catch(e){} };
const CAND='<svg viewBox="0 0 24 24" aria-hidden="true"><path class="arco" d="M7.500 11V8a4.500 4.500 0 0 1 9 0v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="5" y="10.500" width="14" height="10" rx="2.600" fill="currentColor"/></svg>';
let F=[],LL={},pide=null; const gen=f=>f.k||LL[f.id],url={};

async function baja(f,ext,k){ const r=await fetch(CARP+f.id+ext); if(!r.ok) throw new Error('RED'); const d=new Uint8Array(await r.arrayBuffer()),c=await crypto.subtle.importKey('raw',de64(k),'AES-GCM',false,['decrypt']);
 return new Blob([await crypto.subtle.decrypt({name:'AES-GCM',iv:d.subarray(0,12),additionalData:new TextEncoder().encode(f.id)},c,d.subarray(12))],{type:ext==='.bin'?f.tipo:'image/webp'}); }
const mini=f=>url[f.id]||(url[f.id]=baja(f,'.mini',gen(f)||mias()[f.id]).then(b=>URL.createObjectURL(b)));
async function llave(f,cod){ const E=new TextEncoder(),t=cod.toUpperCase().replace(/[^A-Z0-9]/g,''); if(t.length<4) return null;
 const m=await crypto.subtle.importKey('raw',E.encode(t),'PBKDF2',false,['deriveKey']),d=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:de64(f.sal),iterations:f.it},m,{name:'AES-GCM',length:256},false,['decrypt']);
 for(const q of f.llaves){ const v=de64(q); try{ return a64(await crypto.subtle.decrypt({name:'AES-GCM',iv:v.subarray(0,12),additionalData:E.encode(f.id)},d,v.subarray(12))); }catch(e){} } return null; }

/* ---- la tarjeta de arriba ---- */
const zona=document.createElement('div'); zona.className='fx-z'; zona.hidden=true; grid.before(zona);
function pinta(){ const L=F.filter(f=>!gen(f)); zona.hidden=!L.length; zona.innerHTML=L.map(f=>{ const ya=mias()[f.id]; return '<button type="button" class="fx-c'+(ya?' ya':'')+'" data-i="'+f.id+'"><span class="fx-am" style="background-image:url('+CARP+f.id+'.webp)"></span><span class="fx-t1"><img src="'+CARP+f.id+'.webp" alt="" data-v="'+f.id+'"><i class="fx-can">'+CAND+'</i></span><span class="fx-tx"><small>'+(f.prueba?'Prueba, solo lo ves tú':ya?'Ya es tuyo':'Nuevo fondo')+'</small><b>'+esc(f.titulo)+'</b><em>'+(ya?'Ábrelo y guárdalo cuando quieras.':'Consíguelo antes que nadie.')+'</em><span class="fx-b">'+(ya?'Ver el fondo':'Abrir con código')+'</span></span></button>'; }).join('');
 for(const f of L) if(mias()[f.id]) mini(f).then(u=>{ const i=zona.querySelector('[data-v="'+f.id+'"]'); if(i) i.src=u; }).catch(()=>{}); rejilla(); }
/* los que ya son de todos van con los demás, los primeros */
function rejilla(){ grid.querySelectorAll('.fx-g').forEach(x=>x.remove()); if(!grid.querySelector('.wp')) return; for(const f of F.filter(gen).reverse()){ const b=document.createElement('button'); b.type='button'; b.className='wp fx-g'; b.dataset.i=f.id; b.dataset.n=f.archivo; b.innerHTML='<img alt="'+esc(f.titulo)+'"><span>'+esc(f.titulo)+'</span>'; grid.prepend(b); mini(f).then(u=>b.firstChild.src=u).catch(()=>b.remove()); } }
grid.addEventListener('click',async e=>{ const b=e.target.closest('.fx-g'); if(!b||b.dataset.u) return; e.stopImmediatePropagation(); const f=F.find(q=>q.id===b.dataset.i); if(b.dataset.w) return; b.dataset.w=1; b.classList.add('carga'); try{ b.dataset.u=URL.createObjectURL(await baja(f,'.bin',gen(f))); b.click(); }catch(x){} delete b.dataset.w; b.classList.remove('carga'); },true);
new MutationObserver(()=>{ if(grid.querySelector('.wp:not(.fx-g)')&&!grid.querySelector('.fx-g')&&F.some(gen)) rejilla(); }).observe(grid,{childList:true});

/* ---- la ventana ---- */
let D=null,act=null,foto=null,antes=null;
function abre(f){ cierra(); act=f; foto=null; antes=document.activeElement; const ya=mias()[f.id]; D=document.createElement('div'); D.className='fx'; D.setAttribute('role','dialog'); D.setAttribute('aria-modal','true'); D.setAttribute('aria-label',f.titulo);
 D.innerHTML='<div class="fx-am" style="background-image:url('+CARP+f.id+'.webp)"></div><button type="button" class="fx-x" data-a="x" aria-label="Cerrar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="fx-in"><div class="fx-tel" style="--r:'+f.w+'/'+f.h+'"><div class="fx-pan"><img class="fx-p" src="'+CARP+f.id+'.webp" alt="Vista borrosa de '+esc(f.titulo)+'"><i class="fx-lin"></i></div><i class="fx-can">'+CAND+'</i></div>'
 +'<h2 tabindex="-1">'+esc(f.titulo)+'</h2><form class="fx-e"><label for="fxC">Código de descarga</label><div><input id="fxC" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="go" maxlength="32" placeholder="CYC-····-····"><button>Abrir</button></div></form><p class="fx-av" role="status"></p>'
 +'<section class="fx-q"><h3>¿Aún no tienes código?</h3><ol><li><b>Sigue a @'+CUENTA+'</b><a class="fx-s" href="'+SEGUIR+'" target="_blank" rel="noopener">Seguir la cuenta</a></li><li><b>Comparte y comenta la publicación de este fondo</b><a href="'+esc(f.x||PERFIL)+'" target="_blank" rel="noopener">'+(f.x?'Ir a la publicación':'Buscarla en el perfil')+'</a></li><li><b>Recibe tu código en X</b><span>Cuando vea que has hecho las dos cosas, te lo mando.</span></li></ol></section>'
 +'<div class="fx-ya" hidden><button type="button" data-a="guarda">Guardar en Fotos</button><p>Pulsa y elige «Guardar imagen».</p></div></div>';
 document.body.append(D); document.documentElement.classList.add('fx-no'); D.querySelector('h2').focus({preventScroll:true}); if(ya) entra(f,ya,true); }
function cierra(){ if(!D) return; const i=D.querySelector('.fx-n'); if(i) URL.revokeObjectURL(i.src); D.remove(); D=null; act=null; foto=null; document.documentElement.classList.remove('fx-no'); if(antes&&antes.isConnected) antes.focus({preventScroll:true}); }
const avisa=t=>{ if(D) D.querySelector('.fx-av').textContent=t; };
async function prueba(){ const f=act,d=D,i=d.querySelector('#fxC'),b=d.querySelector('.fx-e button'); if(b.disabled) return; if(!i.value.trim()){ avisa('Escribe el código que has recibido en X.'); i.focus(); return; }
 b.disabled=true; b.textContent='Un momento'; avisa(''); await new Promise(r=>setTimeout(r,60)); let k=null; try{ k=await llave(f,i.value); }catch(e){} if(D!==d) return;
 if(!k){ b.disabled=false; b.textContent='Abrir'; avisa('Ese código no abre este fondo. Revisa que esté completo.'); const t=d.querySelector('.fx-e'); t.classList.remove('no'); void t.offsetWidth; t.classList.add('no'); i.select(); return; }
 i.blur(); await entra(f,k,false); if(D===d){ b.disabled=false; b.textContent='Abrir'; } }
async function entra(f,k,callado){ const d=D; d.classList.add('carga'); avisa('Abriendo el fondo…'); let b; try{ b=await baja(f,'.bin',k); }catch(e){ if(D===d){ d.classList.remove('carga'); avisa('El código es bueno, pero no se ha podido bajar el fondo. Revisa la conexión y prueba otra vez.'); } return; }
 if(D!==d) return; foto=new File([b],f.archivo,{type:f.tipo}); const im=new Image(); im.className='fx-n'; im.alt=f.titulo; im.src=URL.createObjectURL(b); try{ await im.decode(); }catch(e){} if(D!==d) return;
 if(!callado){ apunta(f.id,k); delete url[f.id]; pinta(); } avisa(''); d.querySelector('.fx-p').after(im); d.classList.remove('carga'); d.classList.add(callado?'listo':'abre'); d.querySelector('.fx-in').scrollTo({top:0,behavior:callado?'auto':'smooth'}); d.querySelector('.fx-e').hidden=d.querySelector('.fx-q').hidden=true; const y=d.querySelector('.fx-ya'); y.hidden=false;
 if(!callado){ if(!matchMedia('(prefers-reduced-motion:reduce)').matches) papelillos(d); setTimeout(()=>{ if(D===d){ d.classList.add('listo'); avisa('Ya es tuyo.'); y.querySelector('button').focus({preventScroll:true}); } },1500); } }
/* papelillos rojos y blancos, como cuando se despliega un tifo */
function papelillos(d){ const c=document.createElement('canvas'),W=c.width=innerWidth,H=c.height=innerHeight,x=c.getContext('2d'),t0=performance.now()+420,P=Array.from({length:110},(_,i)=>({x:W*(.5+(Math.random()-.5)*.5),y:H*.4,vx:(Math.random()-.5)*W*1.500,vy:-H*(.35+Math.random()*.75),g:Math.random()*6,w:5+Math.random()*6,c:i%2?'#e2122f':'#fff'})); c.className='fx-pa'; d.append(c);
 const f=n=>{ const t=(n-t0)/1000; if(t>3||!c.isConnected){ c.remove(); return; } x.clearRect(0,0,W,H); if(t>0) for(const p of P){ const r=1-Math.exp(-2*t); x.save(); x.globalAlpha=Math.min(1,3-t); x.translate(p.x+p.vx*r*.5,p.y+p.vy*r*.5+H*.24*t*t); x.rotate(p.g+t*5); x.scale(1,Math.cos(p.g+t*9)); x.fillStyle=p.c; x.fillRect(-p.w/2,-p.w*.8,p.w,p.w*1.600); x.restore(); } requestAnimationFrame(f); }; requestAnimationFrame(f); }
async function guarda(){ if(!foto) return; if(navigator.canShare&&navigator.canShare({files:[foto]})&&/iP|Android/.test(navigator.userAgent+(navigator.maxTouchPoints>1?'iP':''))){ try{ await navigator.share({files:[foto]}); }catch(e){} return; } const a=document.createElement('a'),u=URL.createObjectURL(foto); a.href=u; a.download=foto.name; document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),2e4); }

zona.addEventListener('click',e=>{ const b=e.target.closest('.fx-c'); if(b) abre(F.find(f=>f.id===b.dataset.i)); });
document.addEventListener('click',e=>{ if(!D||!D.contains(e.target)) return; const a=e.target.closest('[data-a]'); if(a) a.dataset.a==='x'?cierra():guarda(); });
document.addEventListener('submit',e=>{ if(D&&D.contains(e.target)){ e.preventDefault(); prueba(); } });
document.addEventListener('keydown',e=>{ if(!D) return; if(e.key==='Escape'){ cierra(); return; } if(e.key!=='Tab') return; const q=[...D.querySelectorAll('button,a,input')].filter(x=>x.offsetParent&&!x.disabled),p=q[0],u=q[q.length-1]; if(e.shiftKey&&(document.activeElement===p||!q.includes(document.activeElement))){ e.preventDefault(); u.focus(); }else if(!e.shiftKey&&document.activeElement===u){ e.preventDefault(); p.focus(); } });
addEventListener('hashchange',()=>{ if(location.hash!=='#fondos') cierra(); });
const carga=()=>pide||(pide=(async()=>{ try{ const r=await fetch(CARP+'promo.json?t='+Math.floor(Date.now()/6e4),{cache:'no-store'}); if(!r.ok) throw 0; F=(await r.json()).filter(f=>!f.prueba||window.CYC_JEFE); if(F.some(f=>!f.k&&f.abre*1000<Date.now())) try{ const a=await fetch(ABIERTOS+'?t='+Math.floor(Date.now()/3e5)); if(a.ok) LL=await a.json(); }catch(e){} pinta();
  const i=new URLSearchParams(location.search).get('fondo'),f=i&&F.find(q=>q.id===i); if(f&&!gen(f)) abre(f); }catch(e){ pide=null; } })());
new MutationObserver(()=>{ if(!sec.hidden) carga(); }).observe(sec,{attributes:true,attributeFilter:['hidden']}); if(!sec.hidden) carga();
window.CYCPromo={_t:{carga,abre,prueba,llave}};
})();
