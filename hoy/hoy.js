/* Hoy en Nervión: titulares de los medios y el tuit del día. Todo sale solo de noticias.json (rama «datos»), que rehace hoy/recoge.py. */
(function(){
'use strict';
const V=document.getElementById('v-hoy'); if(!V||window.CYC_PUB) return;
const N='https://raw.githubusercontent.com/castaycorajesvq/App/datos/noticias.json';
let D=null,T=0,mas=false,tuit=null,pidiendo=false;
const e=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),url=u=>/^https?:\/\//.test(u)?e(u):'#';
const hace=s=>{ const m=Math.max(0,Math.round((Date.now()/1000-s)/60)); return m<2?'ahora mismo':m<60?'hace '+m+' min':m<1440?'hace '+Math.round(m/60)+' h':m<2880?'ayer':'hace '+Math.floor(m/1440)+' días'; };
const li=s=>'<li><a href="'+url(s.f[0].l)+'" target="_blank" rel="noopener">'+e(s.t)+'</a><p>'+hace(s.h)+(s.n>1?', en '+s.n+' medios':', en '+e(s.f[0].m))+'</p></li>';
const lista=l=>'<ol class="hy-l">'+l.map(li).join('')+'</ol>',vistos=new Set();
const fecha=()=>{ const t=new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',weekday:'long',day:'numeric',month:'long'}).format(new Date()).replace(',',''); return t[0].toUpperCase()+t.slice(1); };
const cartel=(s,i)=>'<article class="c'+i+'" data-t="'+e(s.t)+'">'+(i===0||i===2?'<div class="fo-i"></div>':'')
 +'<div class="cab">'+(i?'<span>'+hace(s.h)+'</span>':'<div><h2>Hoy en Nervión</h2><p>'+fecha()+'</p></div>')+'<span>'+(i?'':(Date.now()/1000-D.a>6*3600?'Sin novedades<br>desde ':'Actualizado<br>')+hace(D.a))+(i&&s.n>1?'Lo cuentan '+s.n+' medios':'')+'</span></div>'
 +'<h3><a href="'+url(s.f[0].l)+'" target="_blank" rel="noopener">'+e(s.t)+'</a></h3>'
 +'<div class="pie">'+s.f.slice(0,4).map(f=>'<a href="'+url(f.l)+'" target="_blank" rel="noopener">'+e(f.m)+'</a>').join('')+'</div></article>';
/* Titular de cartel: se prueban todos los repartos en líneas y se queda el que más llena la caja, con cada línea a todo el ancho */
const VACIA=/^(EL|LA|LOS|LAS|LO|UN|UNA|DE|DEL|AL|A|EN|Y|E|O|U|QUE|SE|SU|SUS|CON|POR|PARA|ES|HA|YA|NO|MÁS|SIN|SOBRE|ANTE|TRAS|COMO|LE|FC)$/;
const cx=document.createElement('canvas').getContext('2d');
function ajusta(){
 const L=[...V.querySelectorAll('.hc article')]; if(!L.length||!L[0].clientWidth) return; cx.font='700 100px "Barlow Condensed",sans-serif';
 const cajas=L.map(a=>{ const h=a.querySelector('h3'); h.firstElementChild.textContent=''; return h; }).map(h=>[h.clientWidth,h.clientHeight]);
 L.forEach((a,k)=>{ const [W,H]=cajas[k],P=a.dataset.t.toUpperCase().split(/\s+/),n=P.length,w=(i,j)=>cx.measureText(P.slice(i,j).join(' ')).width,M=[]; for(let i=0;i<n;i++){ M[i]=[]; for(let j=i+1;j<=n;j++) M[i][j]=w(i,j); }
  const tot=M[0][n],alto=t=>.8+(/[ÁÉÍÓÚÜÑ]/.test(t)?.15:0)+(/[QÇ,;]/.test(t)?.07:0),pena=(i,j)=>{ const x=P.slice(i,j); return (x.every(z=>VACIA.test(z))?1.6:0)+(j<n&&VACIA.test(x[x.length-1])?.06:0); }; let mejor=null;
  for(let q=1;q<=Math.min(n,11);q++){ const m=tot/q,C=Array.from({length:q+1},()=>Array(n+1).fill(1/0)),R=C.map(()=>[]); C[0][0]=0;
   for(let c=1;c<=q;c++) for(let j=c;j<=n;j++) for(let i=c-1;i<j;i++){ const v=C[c-1][i]+(Math.log(M[i][j]/m))**2+pena(i,j); if(v<C[c][j]){ C[c][j]=v; R[c][j]=i; } }
   if(C[q][n]===1/0) continue; const l=[]; for(let c=q,j=n;c>0;c--){ const i=R[c][j]; l.unshift([P.slice(i,j).join(' '),M[i][j]]); j=i; }
   const T=l.map(([t,x])=>[t,Math.min(W/x*100,H*.42)]); let h=T.reduce((z,[t,f])=>z+f*alto(t),0); const z=Math.min(1,H/h); const nota=(z<1?z*z:1)*Math.min(1,h/H)*Math.exp(-.35*C[q][n]);
   if(!mejor||nota>mejor.nota) mejor={nota,T:T.map(([t,f])=>[t,f*z])}; }
  const A=a.querySelector('h3 a'); A.setAttribute('aria-label',a.dataset.t);
  A.innerHTML=mejor.T.map(([t,f],i)=>'<span style="font-size:'+f.toFixed(2)+'px;padding:'+(/[ÁÉÍÓÚÜÑ]/.test(t)?.15:0)+'em 0 '+(/[QÇ,;]/.test(t)?.07:0)+'em;--n:'+i+';--s:'+(i%2?1:-1)+'"'+'>'+e(t)+'</span>').join(''); });
 mueve();
}
/* Al bajar: el cartel que queda debajo se hunde un poco y se oscurece */
const quieto=matchMedia('(prefers-reduced-motion:reduce)'); let cola=false;
function mueve(){ cola=false; if(V.hidden||quieto.matches||innerHeight<560) return; const L=[...V.querySelectorAll('.hc article')],R=L.map(a=>[a.parentNode.getBoundingClientRect().top+a.offsetTop,a.offsetHeight]);
 L.forEach((a,i)=>{ const s=R[i+1],r=s?Math.max(0,Math.min(1,1-(s[0]-R[i][0])/R[i][1])):0; a.style.transform=r?'scale('+(1-.08*r).toFixed(4)+')':''; a.style.setProperty('--o',(.6*r).toFixed(3)); const f=a.querySelector('.fo-i'); if(f&&!i) f.style.setProperty('--y',(-5*r).toFixed(2)+'%'); }); }
addEventListener('scroll',()=>{ if(!cola&&!V.hidden){ cola=true; requestAnimationFrame(mueve); } },{passive:true});
let an=0; addEventListener('resize',()=>{ if(innerWidth!==an&&!V.hidden){ an=innerWidth; ajusta(); } });
const ojo='IntersectionObserver' in window?new IntersectionObserver(l=>l.forEach(x=>{ if(x.isIntersecting){ ojo.unobserve(x.target); vistos.add(x.target.dataset.t); x.target.classList.add('va'); x.target.classList.remove('pre'); } }),{threshold:.3}):null;
function pinta(){
 if(!D){ V.innerHTML=T<0?'<div class="msg">No se han podido cargar las noticias.<br><button type="button" data-otra>Reintentar</button></div>':'<div class="hc"><article class="c0"><div class="fo-i"></div><div class="cab"><div><h2>Hoy en Nervión</h2><p>'+fecha()+'</p></div><span>Cargando…</span></div></article></div>'; return; }
 let tw=V.querySelector('.hy-tw'); if(tw) tw.remove(); const q=D.temas.slice(5,mas?40:13);
 V.innerHTML='<div class="hc">'+D.temas.slice(0,5).map(cartel).join('')+'</div><div id="hy-tw"></div>'
  +(q.length?'<h2 class="hy-t">También hoy</h2>'+lista(q):'')+(!mas&&D.temas.length>13?'<button type="button" class="hy-b" data-mas>Ver todos los titulares</button>':'')
  +'<p class="hy-n">Arriba sale lo que cuentan más medios, y lo nuevo va desbancando a lo de ayer. Cada titular abre la noticia en el medio que la publica. Las imágenes son de castaycorajesvq.</p>';
 if(tuit){ const h=document.getElementById('hy-tw'); h.innerHTML='<h2 class="hy-t">El tuit del día</h2>'; h.append(tw||embebe()); const q=D.tuit; h.insertAdjacentHTML('beforeend','<p class="hy-n">De @'+e(q.u)+'. Lo enlaza '+e(q.m.join(' y '))+' en <a href="'+url(q.l)+'" target="_blank" rel="noopener">'+e(q.t)+'</a>.</p>'); }
 if(ojo&&!quieto.matches) V.querySelectorAll('.hc article').forEach(a=>{ if(!vistos.has(a.dataset.t)){ a.classList.add('pre'); } });
 an=innerWidth; ajusta(); const F=document.fonts; const listo=()=>{ ajusta(); if(ojo) V.querySelectorAll('.hc .pre').forEach(a=>ojo.observe(a)); };
 F&&F.load?Promise.race([F.load('700 40px "Barlow Condensed"','AÁÑ'),new Promise(r=>setTimeout(r,1500))]).then(listo,listo):listo();
 if(F&&F.ready) F.ready.then(ajusta);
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
V.addEventListener('click',x=>{ if(x.target.closest('[data-mas]')){ mas=true; const y=scrollY; pinta(); scrollTo(0,y); return; } if(x.target.closest('[data-otra]')){ carga(); } });
const mira=()=>{ if(location.hash==='#hoy') carga(); }; addEventListener('hashchange',mira); document.addEventListener('visibilitychange',()=>{ if(!document.hidden) mira(); }); mira();
})();
