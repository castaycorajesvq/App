/* Hoy en Nervión: titulares de los medios y el tuit del día. Todo sale solo de noticias.json (rama «datos»), que rehace hoy/recoge.py. */
(function(){
'use strict';
const V=document.getElementById('v-hoy'); if(!V||window.CYC_PUB) return;
const N='https://raw.githubusercontent.com/castaycorajesvq/App/datos/noticias.json';
let D=null,T=0,mas=false,tuit=null,pidiendo=false;
const e=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),url=u=>/^https?:\/\//.test(u)?e(u):'#';
const hace=s=>{ const m=Math.max(0,Math.round((Date.now()/1000-s)/60)); return m<2?'ahora mismo':m<60?'hace '+m+' min':m<1440?'hace '+Math.round(m/60)+' h':m<2880?'ayer':'hace '+Math.floor(m/1440)+' días'; };
const link=(f,t,c)=>'<a'+(c?' class="'+c+'"':'')+' href="'+url(f.l)+'" target="_blank" rel="noopener">'+e(t)+'</a>';
const tema=(s,uno)=>'<li'+(uno?' class="uno"':'')+'>'+link(s.f[0],s.t,'hy-h')+'<div class="hy-m"><span>'+hace(s.h)+'</span>'+(s.n>1?'<b>Lo cuentan '+s.n+' medios</b>':'')+s.f.map(f=>link(f,f.m)).join('')+'</div></li>';
const lista=(l,p)=>'<ol class="hy-l">'+l.map((s,i)=>tema(s,p&&!i)).join('')+'</ol>';
function pinta(){
 if(!D){ V.innerHTML='<div class="hy-c"><h2>Hoy en Nervión</h2></div>'+(T<0?'<div class="msg">No se han podido cargar las noticias.<br><button type="button" data-otra>Reintentar</button></div>':'<div class="skel"></div>'.repeat(6)); return; }
 const viejo=Date.now()/1000-D.a>6*3600,q=D.temas.slice(5,mas?40:5);
 let tw=V.querySelector('.hy-tw'); if(tw) tw.remove();
 V.innerHTML='<div class="hy-c"><h2>Hoy en Nervión</h2><span>'+(viejo?'Sin novedades desde ':'Actualizado ')+hace(D.a)+'</span></div>'+lista(D.temas.slice(0,5),true)+'<div id="hy-tw"></div>'
  +(mas?'<h2 class="hy-t">Más titulares</h2>'+lista(q):D.temas.length>5?'<button type="button" class="hy-b" data-mas>Ver más titulares</button>':'')
  +'<p class="hy-n">Primero, lo que cuentan más medios; después, lo más reciente. Cada titular abre la noticia en el medio que la publica.</p>';
 if(tuit){ const h=document.getElementById('hy-tw'); h.innerHTML='<h2 class="hy-t">El tuit del día</h2>'; h.append(tw||embebe()); const q=D.tuit; h.insertAdjacentHTML('beforeend','<p class="hy-n">De @'+e(q.u)+'. Lo enlaza '+e(q.m.join(' y '))+' en <a href="'+url(q.l)+'" target="_blank" rel="noopener">'+e(q.t)+'</a>.</p>'); }
}
function embebe(){ const c=document.createElement('div'),o=matchMedia('(prefers-color-scheme: dark)').matches; c.className='hy-tw'; c.innerHTML='<a href="'+url(tuit)+'" target="_blank" rel="noopener">Ver el tuit en X</a>';
 const pon=()=>{ const t=document.createElement('div'); c.append(t); window.twttr.ready(x=>x.widgets.createTweet(tuit.split('/').pop(),t,{lang:'es',dnt:true,theme:o?'dark':'light',align:'center'}).then(z=>{ if(z) c.querySelector(':scope>a').remove(); }).catch(()=>{})); };
 if(window.twttr&&window.twttr.ready) pon(); else { const s=document.createElement('script'); s.src='https://platform.twitter.com/widgets.js'; s.async=true; s.onload=()=>{ if(window.twttr) pon(); }; document.head.append(s); } return c; }
async function j(u,o){ const r=await fetch(u,o); if(!r.ok) throw new Error(r.status); return r.json(); }
async function carga(){
 if(pidiendo||(T>0&&Date.now()-T<3e5)) return; pidiendo=true; if(!D){ T=0; pinta(); }
 try{ const d=await j(N+'?t='+Math.floor(Date.now()/3e5)); if(!d.temas||!d.temas.length) throw 0; D=d; T=Date.now(); try{ localStorage.setItem('cycHoy',JSON.stringify(d)); }catch(x){} }
 catch(x){ if(!D) try{ D=JSON.parse(localStorage.getItem('cycHoy')); }catch(y){} T=D?0:-1; }
 pidiendo=false; const q=D&&D.tuit,n=q&&Date.now()/1000-q.h<216000&&/^\w{1,15}$/.test(q.u)&&/^\d+$/.test(q.i)?'https://twitter.com/'+q.u+'/status/'+q.i:null;
 if(n!==tuit){ tuit=n; const w=V.querySelector('.hy-tw'); if(w) w.remove(); } pinta();
}
V.addEventListener('click',x=>{ if(x.target.closest('[data-mas]')){ mas=true; pinta(); return; } if(x.target.closest('[data-otra]')){ carga(); } });
const mira=()=>{ if(location.hash==='#hoy') carga(); }; addEventListener('hashchange',mira); document.addEventListener('visibilitychange',()=>{ if(!document.hidden) mira(); }); mira();
})();
