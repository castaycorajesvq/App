/* Hoy en Nervión: titulares de los medios (rama «datos» del repositorio), el tuit del día y lo más leído. */
(function(){
'use strict';
const V=document.getElementById('v-hoy'); if(!V||window.CYC_PUB) return;
const N='https://raw.githubusercontent.com/castaycorajesvq/App/datos/noticias.json',K='AIzaSyDrGjk49cWt4xtf8Pi3md6uXAncuqYWRYs',R='projects/castaycorajesvq-e11b2/databases/(default)/documents',B='https://firestore.googleapis.com/v1/'+R;
let D=null,T=0,mas=false,tuit=null,leidas=[],pidiendo=false; const gl=new Set();
const e=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),url=u=>/^https?:\/\//.test(u)?e(u):'#';
const dia=t=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(t));
const hace=s=>{ const m=Math.max(0,Math.round((Date.now()/1000-s)/60)); return m<2?'ahora mismo':m<60?'hace '+m+' min':m<1440?'hace '+Math.round(m/60)+' h':m<2880?'ayer':'hace '+Math.floor(m/1440)+' días'; };
const link=(f,t,c)=>'<a'+(c?' class="'+c+'"':'')+' href="'+url(f.l)+'" target="_blank" rel="noopener" data-i="'+e(f.i)+'" data-d="'+dia(f.h*1000)+'">'+e(t)+'</a>';
const tema=(s,uno)=>'<li'+(uno?' class="uno"':'')+'>'+link(s.f[0],s.t,'hy-h')+'<div class="hy-m"><span>'+hace(s.h)+'</span>'+(s.n>1?'<b>Lo cuentan '+s.n+' medios</b>':'')+s.f.map(f=>link(f,f.m)).join('')+'</div></li>';
const lista=(l,p)=>'<ol class="hy-l">'+l.map((s,i)=>tema(s,p&&!i)).join('')+'</ol>';
function pinta(){
 if(!D){ V.innerHTML='<div class="hy-c"><h2>Hoy en Nervión</h2></div>'+(T<0?'<div class="msg">No se han podido cargar las noticias.<br><button type="button" data-otra>Reintentar</button></div>':'<div class="skel"></div>'.repeat(6)); return; }
 const viejo=Date.now()/1000-D.a>6*3600,q=D.temas.slice(5,mas?40:5);
 let tw=V.querySelector('.hy-tw'); if(tw) tw.remove();
 V.innerHTML='<div class="hy-c"><h2>Hoy en Nervión</h2><span>'+(viejo?'Sin novedades desde ':'Actualizado ')+hace(D.a)+'</span></div>'+lista(D.temas.slice(0,5),true)+'<div id="hy-tw"></div>'
  +(leidas.length?'<h2 class="hy-t">Lo más leído aquí</h2>'+lista(leidas):'')
  +(mas?'<h2 class="hy-t">Más titulares</h2>'+lista(q):D.temas.length>5?'<button type="button" class="hy-b" data-mas>Ver más titulares</button>':'')
  +'<p class="hy-n">Primero, lo que cuentan más medios; después, lo más reciente. Cada titular abre la noticia en el medio que la publica.</p>';
 if(tuit){ const h=document.getElementById('hy-tw'); h.innerHTML='<h2 class="hy-t">El tuit del día</h2>'; h.append(tw||embebe()); }
}
function embebe(){ const c=document.createElement('div'),o=matchMedia('(prefers-color-scheme: dark)').matches; c.className='hy-tw'; c.innerHTML='<a href="'+url(tuit)+'" target="_blank" rel="noopener">Ver el tuit en X</a>';
 const pon=()=>{ const t=document.createElement('div'); c.append(t); window.twttr.ready(x=>x.widgets.createTweet(tuit.split('/').pop(),t,{lang:'es',dnt:true,theme:o?'dark':'light',align:'center'}).then(z=>{ if(z) c.querySelector(':scope>a').remove(); }).catch(()=>{})); };
 if(window.twttr&&window.twttr.ready) pon(); else { const s=document.createElement('script'); s.src='https://platform.twitter.com/widgets.js'; s.async=true; s.onload=()=>{ if(window.twttr) pon(); }; document.head.append(s); } return c; }
async function j(u,o){ const r=await fetch(u,o); if(!r.ok) throw new Error(r.status); return r.json(); }
async function carga(){
 if(pidiendo||(T>0&&Date.now()-T<3e5)) return; pidiendo=true; if(!D){ T=0; pinta(); }
 try{ const d=await j(N+'?t='+Math.floor(Date.now()/3e5)); if(!d.temas||!d.temas.length) throw 0; D=d; T=Date.now(); try{ localStorage.setItem('cycHoy',JSON.stringify(d)); }catch(x){} }
 catch(x){ if(!D) try{ D=JSON.parse(localStorage.getItem('cycHoy')); }catch(y){} T=D?0:-1; }
 pidiendo=false; pinta(); if(!D) return;
 const a=dia(Date.now()),b=dia(Date.now()-864e5);
 const [t,l]=await Promise.all([j(B+'/hoy/tuit?key='+K).catch(()=>null),j(B+':runQuery?key='+K,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({structuredQuery:{from:[{collectionId:'leidas'}],where:{fieldFilter:{field:{fieldPath:'d'},op:'IN',value:{arrayValue:{values:[{stringValue:a},{stringValue:b}]}}}},limit:300}})}).catch(()=>[])]);
 const f=t&&t.fields||{},u=f.u&&f.u.stringValue||'',nt=[a,b].includes(f.d&&f.d.stringValue)&&/^https:\/\/twitter\.com\/\w+\/status\/\d+$/.test(u)?u:null; if(nt!==tuit){ tuit=nt; const w=V.querySelector('.hy-tw'); if(w) w.remove(); }
 const S={}; D.temas.forEach(s=>s.f.forEach(q=>S[q.i]=s)); const P=new Map(); for(const q of l) if(q.document){ const s=S[q.document.name.split('/').pop()],n=+(q.document.fields.n||{}).integerValue||0; if(s) P.set(s,(P.get(s)||0)+n); }
 leidas=[...P].filter(q=>q[1]>1).sort((x,y)=>y[1]-x[1]).slice(0,3).map(q=>q[0]); if(leidas.length<3) leidas=[]; if(tuit||leidas.length) pinta();
}
V.addEventListener('click',x=>{ if(x.target.closest('[data-mas]')){ mas=true; pinta(); return; } if(x.target.closest('[data-otra]')){ carga(); return; }
 const a=x.target.closest('a[data-i]'); if(!a||gl.has(a.dataset.i)||window.CYCNoCuenta) return; gl.add(a.dataset.i);
 try{ fetch(B+':commit?key='+K,{method:'POST',keepalive:true,headers:{'Content-Type':'text/plain'},body:JSON.stringify({writes:[{update:{name:R+'/leidas/'+a.dataset.i,fields:{d:{stringValue:a.dataset.d}}},updateMask:{fieldPaths:['d']},updateTransforms:[{fieldPath:'n',increment:{integerValue:'1'}}]}]})}).catch(()=>{}); }catch(z){} });
const mira=()=>{ if(location.hash==='#hoy') carga(); }; addEventListener('hashchange',mira); document.addEventListener('visibilitychange',()=>{ if(!document.hidden) mira(); }); mira();
})();
