/* Hoy en Nervión: titulares de los medios y el tuit del día. Todo sale solo de noticias.json (rama «datos»), que rehace hoy/recoge.py. */
(function(){
'use strict';
const V=document.getElementById('v-hoy'); if(!V) return; const COMPLETO=!window.CYC_PUB; // la sección es para todos; el artículo entero dentro de la web, solo con código
const N='https://raw.githubusercontent.com/castaycorajesvq/App/datos/noticias.json';
let D=null,T=0,mas=false,tuits=[],pintado='',pidiendo=false;
const e=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),url=u=>/^https?:\/\//.test(u)?e(u):'#';
const hace=s=>{ const m=Math.max(0,Math.round((Date.now()/1000-s)/60)); return m<2?'ahora mismo':m<60?'hace '+m+' min':m<1440?'hace '+Math.round(m/60)+' h':m<2880?'ayer':'hace '+Math.floor(m/1440)+' días'; };
const li=s=>'<li data-n="'+e(s.id)+'"><a href="'+url(s.f[0].l)+'" target="_blank" rel="noopener">'+e(s.t)+'</a><p>'+hace(s.h)+(s.n>1?', en '+s.n+' medios':', en '+e(s.f[0].m))+'</p></li>';
const lista=l=>'<ol class="hy-l">'+l.map(li).join('')+'</ol>',vistos=new Set();
const fecha=()=>{ const t=new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',weekday:'long',day:'numeric',month:'long'}).format(new Date()).replace(',',''); return t[0].toUpperCase()+t.slice(1); };
const JUEGO=()=>'ab'[Math.floor((Date.now()+36e5)/864e5)%2];      // dos juegos de fondos, uno cada día
const cartel=(s,i)=>'<article class="c'+i+'" data-n="'+e(s.id)+'" data-t="'+e(s.t)+'">'+'<div class="fo-i" style="background-image:url(hoy/f/'+JUEGO()+i+'.webp)"></div>'
 +'<div class="cab">'+(i?'<span>'+hace(s.h)+'</span>':'<div><h2>Hoy en Nervión</h2><p>'+fecha()+'</p></div>')+'<span>'+(i?'':(Date.now()/1000-D.a>6*3600?'Sin novedades<br>desde ':'Actualizado<br>')+hace(D.a))+(i&&s.n>1?'Lo cuentan '+s.n+' medios':'')+'</span></div>'
 +'<h3><a href="'+url(s.f[0].l)+'" target="_blank" rel="noopener">'+e(s.t)+'</a></h3>'
 +'<div class="pie">'+s.f.slice(0,4).map(f=>'<a href="'+url(f.l)+'" target="_blank" rel="noopener">'+e(f.m)+'</a>').join('')+'</div></article>';
const cartelTuit=(q,i)=>'<article class="tu'+(q.v?' med" data-tw="'+q.i:'')+'" data-t="'+e(q.x||q.i)+'"><div class="equis" aria-hidden="true">X</div><div class="cab"><h2>'+(i?'Más en X':!q.p&&Date.now()/1000-q.h>216000?'El último tuit':'El tuit del día')+'</h2><span>'+hace(q.h)+'</span></div>'
 +'<p class="tx'+(q.x.length<70?' cor':q.x.length>170?' lar':'')+'">'+e(q.x||'Foto o vídeo: míralo en X')+'</p>'
 +(q.v?'<button type="button" class="vm" data-ver>Ver foto o vídeo</button>':'')+'<div class="au"><p><b>'+e(q.a||q.u)+'</b>@'+e(q.u)+'</p><a href="'+url('https://twitter.com/'+q.u+'/status/'+q.i)+'" target="_blank" rel="noopener">Ver en X</a></div></article>';
/* Tuits con foto o vídeo: se enseña el propio tuit con el incrustado oficial de X. Si X no carga, se queda el texto. */
let wx=null; const X=()=>wx||(wx=new Promise((ok,no)=>{ const s=document.createElement('script'); s.src='https://platform.twitter.com/widgets.js'; s.async=true; s.onload=()=>window.twttr&&twttr.ready?twttr.ready(ok):no(); s.onerror=()=>{ wx=null; no(); }; document.head.append(s); }));
// nuestra tarjeta manda: el incrustado solo se abre al pulsar el botón, y se puede cerrar
const incrusta=b=>{ const a=b.closest('article'),v=a.querySelector('.px'); if(v){ v.remove(); a.classList.remove('ya'); b.textContent='Ver foto o vídeo'; return; }
 const c=document.createElement('div'); c.className='px'; a.querySelector('.cab').after(c); b.disabled=true; b.textContent='Cargando…'; const no=()=>{ c.remove(); b.disabled=false; b.textContent='No ha cargado. Reintentar'; };
 X().then(t=>t.widgets.createTweet(a.dataset.tw,c,{theme:'dark',lang:'es',dnt:true,conversation:'none',align:'center'})).then(k=>{ if(!k) return no(); a.classList.add('ya'); b.disabled=false; b.textContent='Cerrar'; a.scrollIntoView({block:'start',behavior:quieto.matches?'auto':'smooth'}); }).catch(no); };
/* Titular de cartel: se prueban todos los repartos en líneas y se queda el que más llena la caja, con cada línea a todo el ancho */
const VACIA=/^(EL|LA|LOS|LAS|LO|UN|UNA|DE|DEL|AL|A|EN|Y|E|O|U|QUE|SE|SU|SUS|CON|POR|PARA|ES|HA|YA|NO|MÁS|SIN|SOBRE|ANTE|TRAS|COMO|LE|FC)$/;
const cx=document.createElement('canvas').getContext('2d');
function ajusta(){
 const L=[...V.querySelectorAll('.hc article:not(.tu)')]; if(!L.length||!L[0].clientWidth) return; cx.font='700 100px "Barlow Condensed",sans-serif';
 const cajas=L.map(a=>{ const h=a.querySelector('h3'); h.firstElementChild.textContent=''; return h; }).map(h=>[h.clientWidth,h.clientHeight]);
 L.forEach((a,k)=>{ const [W,H]=cajas[k],P=a.dataset.t.toUpperCase().split(/\s+/),n=P.length,w=(i,j)=>cx.measureText(P.slice(i,j).join(' ')).width,M=[]; for(let i=0;i<n;i++){ M[i]=[]; for(let j=i+1;j<=n;j++) M[i][j]=w(i,j); }
  const HU=z=>VACIA.test(z)||!/[\p{L}\p{N}]/u.test(z),tot=M[0][n],alto=t=>.8+(/[ÁÉÍÓÚÜÑ]/.test(t)?.15:0)+(/[QÇ,;]/.test(t)?.07:0),pena=(i,j)=>{ const x=P.slice(i,j); return (x.every(HU)?1.6:0)+(j<n&&HU(x[x.length-1])?.06:0); }; let mejor=null;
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
 L.forEach((a,i)=>{ const s=R[i+1],r=s?Math.max(0,Math.min(1,1-(s[0]-R[i][0])/R[i][1])):0; a.style.transform=r?'scale('+(1-.08*r).toFixed(4)+')':''; a.style.setProperty('--o',(.6*r).toFixed(3)); const f=a.querySelector('.fo-i'); if(f) f.style.setProperty('--y',(-5*r).toFixed(2)+'%'); }); }
addEventListener('scroll',()=>{ if(!cola&&!V.hidden){ cola=true; requestAnimationFrame(mueve); } },{passive:true});
let an=0; addEventListener('resize',()=>{ if(innerWidth!==an&&!V.hidden){ an=innerWidth; ajusta(); } });
const ojo='IntersectionObserver' in window?new IntersectionObserver(l=>l.forEach(x=>{ if(x.isIntersecting){ ojo.unobserve(x.target); vistos.add(x.target.dataset.t); x.target.classList.add('va'); x.target.classList.remove('pre'); } }),{threshold:.3}):null;
function pinta(){
 if(!D){ V.innerHTML=T<0?'<div class="msg">No se han podido cargar las noticias.<br><button type="button" data-otra>Reintentar</button></div>':'<div class="hc"><article class="c0"><div class="fo-i" style="background-image:url(hoy/f/'+JUEGO()+'0.webp)"></div><div class="cab"><div><h2>Hoy en Nervión</h2><p>'+fecha()+'</p></div><span>Cargando…</span></div></article></div>'; return; }
 const q=D.temas.slice(5,mas?40:13);
 V.innerHTML='<div class="hc">'+D.temas.slice(0,5).map(cartel).join('')+tuits.map(cartelTuit).join('')+'</div>'
  +(q.length?'<h2 class="hy-t">También hoy</h2>'+lista(q):'')+(!mas&&D.temas.length>13?'<button type="button" class="hy-b" data-mas>Ver todos los titulares</button>':'')
  +'<p class="hy-n">Arriba sale lo que cuentan más medios, y lo nuevo va desbancando a lo de ayer. Cada titular abre su ficha, y desde ella se lee el artículo en el medio que lo publica. Las imágenes son de castaycorajesvq.</p>';
 if(ojo&&!quieto.matches) V.querySelectorAll('.hc article').forEach(a=>{ if(!vistos.has(a.dataset.t)){ a.classList.add('pre'); } });
 an=innerWidth; ajusta(); const F=document.fonts; const listo=()=>{ ajusta(); if(ojo) V.querySelectorAll('.hc .pre').forEach(a=>ojo.observe(a)); };
 F&&F.load?Promise.race([F.load('700 40px "Barlow Condensed"','AÁÑ'),new Promise(r=>setTimeout(r,1500))]).then(listo,listo):listo();
 if(F&&F.ready) F.ready.then(ajusta);
}
/* Modo Lector (iPhone y iPad): una web no puede activarlo, pero un atajo del propio usuario llamado «Lector» sí. Se recuerda en el dispositivo. */
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1); let lector=false; try{ lector=IOS&&localStorage.getItem('cycLector')==='1'; }catch(x){}
const ponLector=v=>{ lector=v; try{ v?localStorage.setItem('cycLector','1'):localStorage.removeItem('cycLector'); }catch(x){} const c=FI.querySelector('.fi-lt'); if(c) c.outerHTML=cajaLector(); };
const cajaLector=()=>!IOS?'':'<div class="fi-lt">'+(lector?'<p>Los artículos se abren en modo Lector. <button type="button" data-lt="no">Quitar</button></p>':'<details><summary>Abrir los artículos en modo Lector</summary><p>Se prepara una sola vez, con la app Atajos del iPhone:</p><ol><li>Pulsa «Crear el atajo» y busca la acción <b>Mostrar página web</b>.</li><li>En la dirección, elige la variable <b>Entrada del atajo</b>.</li><li>Despliega la acción y activa el <b>Lector de Safari</b>.</li><li>Ponle de nombre <b>Lector</b>, guarda y vuelve aquí.</li></ol><a href="shortcuts://create-shortcut">Crear el atajo</a><button type="button" data-lt="si">Ya lo tengo, activar</button></details>')+'</div>';
addEventListener('click',x=>{ if(!lector||x.defaultPrevented) return; const a=x.target.closest&&x.target.closest('.hc .pie a,.fi-l,.fi-o'); if(!a||!/^https?:/.test(a.href)) return; x.preventDefault(); location.href='shortcuts://run-shortcut?name=Lector&input=text&text='+encodeURIComponent(a.href); });
/* Ficha de lectura: lo que cada medio ofrece para compartir (entradilla, firma, minutos). El artículo completo se lee en su web. */
const FI=document.createElement('dialog'); FI.className='fi'; FI.setAttribute('aria-labelledby','fi-t'); document.body.append(FI); let abierta=null;
const firma=f=>[f.a?'Por '+e(f.a):'',f.n?f.n+' min de lectura':''].filter(Boolean).join(' · '),mejor=s=>s.f.slice().sort((x,y)=>(y.d||'').length*(y.n?1:.7)-(x.d||'').length*(x.n?1:.7))[0];
/* Artículo completo, solo de los medios que han dado permiso (PERMISO en recoge.py). No se guarda en ningún sitio: se pide al propio medio, por su canal público de WordPress, al abrir la ficha. */
const TX={},CASA={'orgullobiri.com':1,'www.vamosmisevillafc.com':1}; const intro=t=>{ const k=t.indexOf(': '); return k>3&&k<48&&!/["«“]/.test(t.slice(0,k))?'<b>'+e(t.slice(0,k+1))+'</b>'+e(t.slice(k+1)):e(t); };
function texto(b,f){ if(!b||!b.length) return f.d?'<p>'+e(f.d)+'</p>':''; let h='',ul=false; for(const [k,t] of b){ if(ul&&k!=='l'){ h+='</ul>'; ul=false; } if(k==='l'){ if(!ul){ h+='<ul>'; ul=true; } h+='<li>'+intro(t)+'</li>'; } else h+=k==='h'?'<h4>'+e(t)+'</h4>':k==='q'?'<blockquote>'+e(t)+'</blockquote>':'<p>'+intro(t)+'</p>'; } return h+(ul?'</ul>':''); }
const SOBRA=/^(lee(r)? (también|tambien|más|mas)|fuente preferida|te puede interesar|también te|síguenos|siguenos|únete|unete|suscríbete|compart(e|ir) |foto:|publicidad|más noticias|noticias relacionadas)/i,NOVA='figure,aside,nav,form,table,iframe,script,style,button,footer,.twitter-tweet,[class*=related],[class*=share],[class*=embed],[class*=newsletter],[class*=toc]';
function limpia(h){ const d=new DOMParser().parseFromString(h,'text/html'),b=[]; d.querySelectorAll(NOVA).forEach(x=>x.remove());
 d.body.querySelectorAll('p,h2,h3,h4,li,blockquote').forEach(x=>{ if(x.tagName!=='P'&&x.querySelector('p')) return; const t=x.textContent.replace(/[\s\u200b]+/g,' ').trim(); if(!t||SOBRA.test(t)) return; b.push([x.closest('blockquote')?'q':x.closest('li')?'l':/^H/.test(x.tagName)?'h':'p',t]); });
 while(b.length&&b[b.length-1][0]==='h') b.pop(); return b.reduce((n,q)=>n+q[1].split(' ').length,0)>=80?b:[]; }
async function trae(f){ let b=[]; try{ const u=new URL(f.l); if(!CASA[u.hostname]) throw 0; const c=new AbortController(),t=setTimeout(()=>c.abort(),12000); const r=await j(u.origin+'/wp-json/wp/v2/posts?_fields=content&slug='+encodeURIComponent(decodeURIComponent(u.pathname.split('/').filter(Boolean).pop())),{credentials:'omit',referrerPolicy:'strict-origin-when-cross-origin',signal:c.signal}); clearTimeout(t); b=limpia(r[0].content.rendered); }catch(x){}
 if(b.length) TX[f.i]=b; const c=FI.querySelector('[data-tx="'+f.i+'"]'); if(!c) return; c.innerHTML=texto(b,f); if(!b.length){ const a=FI.querySelector('.fi-l'); a.classList.remove('ori'); a.textContent='Seguir leyendo en '+f.m; } }
function ficha(id){
 const k=D?D.temas.findIndex(s=>s.id===id):-1; if(k<0) return false; const s=D.temas[k],f=COMPLETO&&s.f.find(x=>x.c)||(s.f[0].d?s.f[0]:mejor(s)),en=COMPLETO&&f.c,o=s.f.filter(x=>x!==f),sig=D.temas.slice(k+1,k+4),fo=k<5?k:[0,3,4][k%3];
 FI.innerHTML='<div class="fi-b"><button type="button" class="fi-x" data-cierra><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Hoy en Nervión</button></div>'
  +'<div class="fi-f" style="background-image:url(hoy/f/'+JUEGO()+fo+'.webp)"></div>'
  +'<div class="fi-c"><p class="fi-m"><b>'+e(f.m)+'</b> '+hace(f.h)+'</p><h2 id="fi-t" tabindex="-1">'+e(f.t)+'</h2>'+(firma(f)?'<p class="fi-a">'+firma(f)+'</p>':'')+(en?'<div class="fi-tx" data-tx="'+e(f.i)+'">'+(TX[f.i]?texto(TX[f.i],f):'<div class="skel"></div>'.repeat(7))+'</div>':(f.d?'<p class="fi-d">'+e(f.d)+'</p>':''))
  +'<a class="fi-l'+(en?' ori':'')+'" href="'+url(f.l)+'" target="_blank" rel="noopener">'+(en?'Ver el original en ':'Seguir leyendo en ')+e(f.m)+'</a>'+cajaLector()
  +(o.length?'<h3>Así lo cuentan los demás</h3>'+o.map(x=>'<a class="fi-o" href="'+url(x.l)+'" target="_blank" rel="noopener"><small>'+e(x.m)+(x.n?' · '+x.n+' min':'')+'</small><b>'+e(x.t)+'</b>'+(x.d?'<span>'+e(x.d)+'</span>':'')+'</a>').join(''):'')
  +(sig.length?'<h3>Siguiente noticia</h3>'+sig.map(x=>'<button type="button" class="fi-s" data-ir="'+e(x.id)+'"><b>'+e(x.t)+'</b><small>'+hace(x.h)+' en '+(x.n>1?x.n+' medios':e(x.f[0].m))+'</small></button>').join(''):'')+'</div>';
 if(en&&!TX[f.i]) trae(f); return true; }
function abre(id){ if(!ficha(id)) return false; const nueva=!FI.open; abierta=id; if(nueva){ history.pushState({ficha:id},''); document.documentElement.classList.add('leyendo'); FI.showModal(); } FI.scrollTop=0; document.getElementById('fi-t').focus({preventScroll:true}); return true; }
function cierra(){ if(!FI.open) return; FI.close(); document.documentElement.classList.remove('leyendo'); const a=V.querySelector('[data-n="'+abierta+'"] a'); abierta=null; if(a) a.focus({preventScroll:true}); }
const vuelve=()=>{ if(history.state&&history.state.ficha) history.back(); else cierra(); };
let fy=0; FI.addEventListener('scroll',()=>{ const y=FI.scrollTop; if(Math.abs(y-fy)<8&&y>120) return; FI.classList.toggle('lee',y>120&&y>fy); fy=y; },{passive:true});
addEventListener('popstate',cierra); addEventListener('hashchange',cierra); FI.addEventListener('cancel',x=>{ x.preventDefault(); vuelve(); });
FI.addEventListener('click',x=>{ if(x.target.closest('[data-cierra]')) return vuelve(); const l=x.target.closest('[data-lt]'); if(l) return ponLector(l.dataset.lt==='si'); const b=x.target.closest('[data-ir]'); if(b) abre(b.dataset.ir); });
if(history.state&&history.state.ficha) history.replaceState(null,'');
async function j(u,o){ const r=await fetch(u,o); if(!r.ok) throw new Error(r.status); return r.json(); }
const API='https://api.github.com/repos/castaycorajesvq/App/contents/noticias.json?ref=datos';   // sin la caché de 5 minutos de N, pero con cupo por hora: solo al tirar para actualizar
const fresco=()=>{ const c=new AbortController(),t=setTimeout(()=>c.abort(),8000); return j(API,{headers:{Accept:'application/vnd.github.raw+json'},cache:'no-store',signal:c.signal}).finally(()=>clearTimeout(t)); };
async function carga(tira){
 if(pidiendo||(!tira&&T>0&&Date.now()-T<3e5)) return false; pidiendo=true; let bien_=true; if(!D){ T=0; pinta(); }
 try{ const pide=()=>j(N+'?t='+Math.floor(Date.now()/3e5)); let d=await(tira?fresco().catch(pide):pide()); if(!d.temas||!d.temas.length) throw 0; if(D&&D.a>d.a) d=D; D=d; T=Date.now(); try{ localStorage.setItem('cycHoy',JSON.stringify(d)); }catch(x){} }
 catch(x){ bien_=false; if(!D) try{ D=JSON.parse(localStorage.getItem('cycHoy')); }catch(y){} T=D?0:-1; }
 pidiendo=false; const s=Date.now()/1000,bien=q=>q&&/^\w{1,15}$/.test(q.u)&&/^\d+$/.test(q.i)&&typeof q.x==='string',m=(D&&D.tuits||[]).filter(q=>bien(q)&&s-q.p<172800), a=D&&D.tuit;
 tuits=m.length?m:bien(a)&&a.x&&s-a.h<1296000?[a]:[]; const cl=JSON.stringify([D&&D.a,T<0,tuits.map(q=>q.i)]); if(cl!==pintado&&!(pintado&&D&&document.activeElement&&document.activeElement.tagName==='IFRAME'&&V.contains(document.activeElement))){ pintado=cl; pinta(); } return bien_;      // primero, los que comparte el dueño; si no hay, el automático
}
V.addEventListener('click',x=>{ const vb=x.target.closest('[data-ver]'); if(vb){ incrusta(vb); return; } if(x.target.closest('[data-mas]')){ mas=true; const y=scrollY; pinta(); scrollTo(0,y); return; } if(x.target.closest('[data-otra]')){ carga(); return; }
 const a=x.target.closest('h3 a,.hy-l a'),c=a&&a.closest('[data-n]'); if(c&&!x.metaKey&&!x.ctrlKey&&!x.shiftKey&&abre(c.dataset.n)) x.preventDefault(); });
/* Tirar hacia abajo desde arriba del todo busca novedades. El latido se dibuja con el dedo y late mientras se busca. */
(function(){
 const W=document,R=document.createElement('div'),TOPE=64; R.className='hy-r';
 R.innerHTML='<div><svg viewBox="0 0 120 28" aria-hidden="true"><path pathLength="100" d="M1 17h34l4-6 4 10 4-4h8l3-13q4.9 3.7 9 0 4.1 3.7 9 0l3 13h6l3-6 3 6h29"/></svg><p role="status"></p></div>'; V.before(R);
 const P=R.querySelector('p'); let x0=0,y0=0,h=0,on=false,tira=false,busca=false,fin=0;
 const di=t=>{ if(P.textContent!==t) P.textContent=t; },alto=v=>{ h=v; R.style.height=v+'px'; R.style.setProperty('--k',Math.min(1,v/TOPE).toFixed(3)); };
 const recoge=()=>{ clearTimeout(fin); R.classList.remove('tira','busca'); alto(0); };
 const suelta=async()=>{ busca=true; R.classList.remove('tira'); R.classList.add('busca'); alto(TOPE); di('Buscando novedades…');
  const antes=new Set(D?D.temas.map(s=>s.id):[]),a=D&&D.a,habia=!!D; const [ok]=await Promise.all([carga(true),new Promise(r=>setTimeout(r,700))]);
  const n=ok&&habia?D.temas.filter(s=>!antes.has(s.id)).length:0; R.classList.remove('busca'); busca=false;
  if(ok&&D.a===a&&!V.querySelector('.px')) pinta();      // refresca los «hace…»
  di(!ok?'No se ha podido actualizar':n?(n>1?n+' noticias nuevas':'1 noticia nueva'):D.a===a?'Ya tienes lo último':'Noticias actualizadas'); fin=setTimeout(recoge,1500); };
 W.addEventListener('touchstart',e=>{ on=false; if(V.hidden||FI.open||busca||e.touches.length!==1||scrollY>1||e.target.closest&&e.target.closest('.nav,.gate,dialog')) return; x0=e.touches[0].clientX; y0=e.touches[0].clientY; on=true; tira=false; },{passive:true});
 W.addEventListener('touchmove',e=>{ if(!on) return; if(e.touches.length!==1){ on=false; if(tira) recoge(); return; } const dy=e.touches[0].clientY-y0,dx=Math.abs(e.touches[0].clientX-x0);
  if(!tira){ if(dy<0||dx>Math.max(8,dy)){ on=false; return; } if(e.cancelable) e.preventDefault(); if(dy<8) return; tira=true; clearTimeout(fin); R.classList.add('tira'); }
  if(e.cancelable) e.preventDefault(); alto(Math.round(130*(1-Math.exp(-Math.max(0,dy-8)/190)))); di(h>=TOPE?'Suelta para actualizar':'Tira para actualizar'); },{passive:false});
 W.addEventListener('touchend',()=>{ if(!on) return; on=false; if(!tira) return; if(h>=TOPE) suelta(); else recoge(); });
 W.addEventListener('touchcancel',()=>{ if(on&&tira) recoge(); on=false; });
 addEventListener('hashchange',()=>{ on=false; if(!busca) recoge(); });
})();
const mira=()=>{ if(location.hash==='#hoy') carga(); }; addEventListener('hashchange',mira); document.addEventListener('visibilitychange',()=>{ if(!document.hidden) mira(); }); mira();
})();
