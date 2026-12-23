/* castaycorajesvq · Tu vida de sevillista. Todo se calcula en el móvil: no se envía ningún dato. */
(function(){
'use strict';
const $=id=>document.getElementById(id),HOY=new Date().getFullYear();
let modo='';try{modo=localStorage.getItem('cycMode')||''}catch(e){}
if(modo!=='full'){ $('cerrado').hidden=false; return; }          // en pruebas: solo con código de acceso

/* ---------- Historia ---------- */
const T=[ // títulos: año, sello, sitio, texto
 [1935,'COPA','Madrid','Copa en Chamartín: 3-0 al Sabadell'],
 [1939,'COPA','Barcelona','Copa en Montjuïc: 6-2 al Racing de Ferrol'],
 [1946,'LIGA','1945-46','Campeones de Liga'],
 [1948,'COPA','Madrid','La tercera Copa'],
 [2006,'UEFA','Eindhoven','La primera UEFA: 4-0 al Middlesbrough'],
 [2006,'SUPERCOPA','Mónaco','Supercopa de Europa: 3-0 al Barcelona'],
 [2007,'UEFA','Glasgow','La segunda UEFA, al Espanyol en los penaltis'],
 [2007,'COPA','Madrid','Copa en el Bernabéu: 1-0 al Getafe'],
 [2007,'SUPERCOPA','España','Supercopa de España, con un 3-5 en el Bernabéu'],
 [2010,'COPA','Barcelona','Copa en el Camp Nou: 2-0 al Atlético'],
 [2014,'UEFA','Turín','La tercera, al Benfica en los penaltis'],
 [2015,'UEFA','Varsovia','La cuarta: 3-2 al Dnipro'],
 [2016,'UEFA','Basilea','La quinta: 3-1 al Liverpool'],
 [2020,'UEFA','Colonia','La sexta: 3-2 al Inter'],
 [2023,'UEFA','Budapest','La séptima, a la Roma en los penaltis']];
const F=[ // finales perdidas
 [1955,'Final de Copa perdida con el Athletic'],[1962,'Final de Copa perdida con el Real Madrid'],
 [2007,'Supercopa de Europa perdida con el Milan'],[2010,'Supercopa de España perdida con el Barcelona'],
 [2014,'Supercopa de Europa perdida con el Real Madrid'],[2015,'Supercopa de Europa perdida con el Barcelona'],
 [2016,'Final de Copa perdida con el Barcelona'],[2016,'Supercopa de Europa perdida con el Real Madrid'],[2016,'Supercopa de España perdida con el Barcelona'],
 [2018,'Final de Copa perdida con el Barcelona'],[2018,'Supercopa de España perdida con el Barcelona'],
 [2020,'Supercopa de Europa perdida con el Bayern'],[2023,'Supercopa de Europa perdida con el Manchester City']];
const D=[1968,1972,1997,2000],A=[1969,1975,1999,2001];              // descensos y ascensos
const I=[ // ídolos: nombre, llega, se va, peso
 ['Campanal',1929,1946,3],['Arza',1943,1959,3],['Busto',1943,1958,2],['Marcelo Campanal',1950,1966,3],['Achúcarro',1958,1968,2],['Ruiz Sosa',1957,1964,1.5],
 ['Lora',1966,1977,3],['Gallego',1961,1965,1.2],['Biri Biri',1973,1978,4],['Scotta',1976,1980,3],['Pablo Blanco',1972,1984,2.4],['Montero',1974,1986,2],['Sanjosé',1970,1986,1.6],
 ['Buyo',1980,1986,2.6],['Francisco',1981,1990,2.6],['Rafa Paz',1984,1997,2.4],['Jiménez',1984,1997,1.8],['Šuker',1991,1996,4.4],['Unzué',1990,1997,1.8],['Maradona',1992,1993,6],
 ['Reyes',2000,2004,3.4],['Alves',2003,2008,3],['Puerta',2004,2007,4],['Kanouté',2005,2012,4],['Luis Fabiano',2005,2011,3],['Palop',2005,2013,3],['Jesús Navas',2003,2013,2.6],
 ['Rakitić',2011,2014,3],['Bacca',2013,2015,3],['Gameiro',2013,2016,2.6],['Banega',2014,2020,2.4],['Navas',2017,2024,3],['Ben Yedder',2016,2019,2],['Ocampos',2019,2022,2],['Bono',2020,2023,3],['En-Nesyri',2020,2024,2.2]];
const N=[ // apodos por quinta: hasta qué año, nombre, frase
 [1946,'Memoria de Liga','Viste al Sevilla campeón de Liga. Eso lo puede decir muy poca gente.'],
 [1948,'Quinta de la Copa','Llegaste a tiempo para la Copa del 48. La siguiente fue en 2007.'],
 [1957,'Del viejo Nervión','Naciste cuando el Sánchez-Pizjuán todavía no existía.'],
 [1969,'Paciencia infinita','Creciste sin ver un título y volviste cada domingo.'],
 [1979,'Travesía del desierto','Media vida oyendo hablar del 48. Y entonces, Eindhoven.'],
 [1989,'Escuela de Segunda','Dos descensos en plena juventud. Lo de después estaba ganado.'],
 [1998,'Generación Eindhoven','Primero, Segunda. Luego, Europa entera.'],
 [2006,'Mala costumbre','Llegaste cuando empezaba lo bueno.'],
 [2013,'Cuna de campeones','Naciste con la vitrina llena y la has visto crecer.'],
 [2020,'Pañales de plata','Aprendiste a andar entre una UEFA y la siguiente.'],
 [2023,'Cosecha de la séptima','Budapest ya cuenta como tuya.'],
 [9999,'Por estrenar','Aún no has visto un título. La quinta del 49 esperó 57 años.']];

function vida(a,n,p){
 const t=T.filter(x=>x[0]>=a),f=F.filter(x=>x[0]>=a),d=D.filter(x=>x>=a);
 const h=[a,...t.map(x=>x[0]),HOY];let s=[a,a];
 for(let i=1;i<h.length;i++) if(h[i]-h[i-1]>s[1]-s[0]) s=[h[i-1],h[i]];
 const sigue=s[1]===HOY&&!t.some(x=>x[0]===HOY),anos=s[1]-s[0];
 const ini=a+7,fin=a+14,id=I.map(x=>[x[0],Math.max(0,Math.min(fin,x[2])-Math.max(ini,x[1]))*x[3],x[1]]).filter(x=>x[1]>0).sort((x,y)=>y[1]-x[1]).slice(0,3).sort((x,y)=>x[2]-y[2]).map(x=>x[0]);
 const g=N.find(x=>a<=x[0]);
 return {a,n,p,t,f,d,s,sigue,anos,id,apodo:g[1],frase:g[2],aguante:anos+5*d.length+3*f.length};
}
const quinta=a=>a<2000?'Quinta del '+String(a).slice(2):'Quinta de '+a;
const pl=(n,u,v)=>n+' '+(n===1?u:v);

/* ---------- Dibujo del carné ---------- */
const R='#b5121b',K='#1d1412',W=1080,H=1350,cv=$('c'),c=cv.getContext('2d'),logo=new Image();logo.src='../logo.png';
const caja=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
const letra=(t,x,y,f,col,al,max)=>{let m=/(\d+)px/.exec(f),z=+m[1];c.font=f;while(max&&c.measureText(t).width>max&&z>12){z-=2;c.font=f.replace(m[0],z+'px')}c.fillStyle=col;c.textAlign=al||'left';c.fillText(t,x,y);return c.measureText(t).width};
const BC='"Barlow Condensed",sans-serif',BA='Barlow,sans-serif',FE='Federant,serif';
function dibuja(v,ano,golpe){                                        // ano: hasta dónde ha avanzado la vida; golpe[i]: 0..1 de cada sello
 c.textBaseline='alphabetic';c.setLineDash([]);
 for(let i=0;i<12;i++){c.fillStyle=i%2?'#a81018':R;c.fillRect(i*90,0,90,H)}
 c.fillStyle='#fffaf2';caja(44,44,W-88,1208,34);c.fill();
 c.strokeStyle='#b5121b40';c.lineWidth=2;caja(58,58,W-116,1180,24);c.stroke();
 if(logo.naturalWidth) c.drawImage(logo,84,78,92,92);
 letra('TU VIDA DE SEVILLISTA',196,120,'700 38px '+BC,K);
 letra(quinta(v.a)+(v.p?'  ·  En Nervión desde '+v.p:''),196,160,'500 28px '+BA,'#5f4e49','left',560);
 letra(String(ano),996,156,'700 92px '+BC,R,'right');
 c.fillStyle='#e6d6cd';c.fillRect(84,192,912,2);
 if(v.n) letra(v.n,84,256,'600 50px '+BA,K,'left',912);
 letra(v.apodo,82,v.n?352:318,'400 '+(v.n?94:112)+'px '+FE,R,'left',914);
 const nt=v.t.filter(x=>x[0]<=ano).length,nf=v.f.filter(x=>x[0]<=ano).length,nd=v.d.filter(x=>x<=ano).length;
 [[nt,nt===1?'título':'títulos'],[nf,nf===1?'final perdida':'finales perdidas'],[nd,nd===1?'descenso':'descensos']].forEach((q,i)=>{const x=[84,352,738][i],w=letra(String(q[0]),x,494,'700 134px '+BC,i?K:R);letra(q[1],x+w+14,494,'600 32px '+BA,i?'#5f4e49':R,'left')});
 c.fillStyle='#e6d6cd';caja(84,524,912,82,12);c.fill();                // sequía: la línea de tu vida
 const X=y=>84+912*(y-v.a)/Math.max(1,HOY-v.a),s1=Math.min(ano,v.s[1]);
 c.save();caja(84,524,912,82,12);c.clip();
 if(s1>v.s[0]){c.fillStyle=K;c.fillRect(X(v.s[0]),524,X(s1)-X(v.s[0]),82)}
 c.fillStyle=R;v.t.forEach(x=>{if(x[0]<=ano)c.fillRect(Math.min(988,X(x[0])),524,8,82)});c.restore();
 if(ano>=v.s[1]&&v.anos>0){const q=pl(v.anos,'año','años'),an=X(v.s[1])-X(v.s[0]);c.font='700 40px '+BC;
  const m=[q+(v.sigue?' sin títulos, y contando':' sin ver un título'),q+' sin títulos',q].find(x=>c.measureText(x).width<an-34)||q;
  letra(m,(X(v.s[0])+X(v.s[1]))/2+3,579,'700 40px '+BC,'#fff','center',an-22)}
 T.forEach((t,i)=>{                                                    // los quince sellos
  const w=170,h=134,x=84+(i%5)*185.5+w/2,y=634+Math.floor(i/5)*148+h/2,si=t[0]>=v.a,g=si?golpe[i]:0;
  c.save();c.translate(x,y);
  if(!si||g<=0){c.setLineDash([7,7]);c.lineWidth=2.5;c.strokeStyle='#cbb8ae';caja(-w/2,-h/2,w,h,14);c.stroke();c.setLineDash([]);letra(String(t[0]),0,14,'700 44px '+BC,'#b7a399','center')}
  else{const e=1+(1-g)*(1-g)*.9;c.globalAlpha=Math.min(1,g*2.5);c.rotate((((i*37)%7)-3)*.012);c.scale(e,e);c.fillStyle=t[1]==='LIGA'?K:R;caja(-w/2,-h/2,w,h,14);c.fill();c.strokeStyle='#ffffff90';c.lineWidth=2;caja(-w/2+7,-h/2+7,w-14,h-14,9);c.stroke();
   letra(t[1],0,-28,'600 25px '+BA,'#fff','center',w-28);letra(String(t[0]),0,26,'700 62px '+BC,'#fff','center');letra(t[2],0,51,'500 22px '+BA,'#fff','center',w-28)}
  c.restore()});
 if(ano>=HOY){
  if(v.id.length){letra(v.a>HOY-12?'Tus primeros ídolos':'Los ídolos de tu infancia',84,1118,'500 26px '+BA,'#5f4e49');letra(v.id.join(' · '),84,1166,'700 46px '+BC,K,'left',650)}
  else {letra('Tus ídolos',84,1118,'500 26px '+BA,'#5f4e49');letra('Están por llegar',84,1166,'700 46px '+BC,K)}
  letra('Puntos de aguante',996,1118,'500 26px '+BA,'#5f4e49','right');letra(String(v.aguante),996,1196,'700 92px '+BC,R,'right');
 }
 letra('castaycorajesvq.github.io/App',W/2,1314,'600 36px '+BA,'#fff','center');
}

/* ---------- Pantallas ---------- */
let V=null,fichero=null,raf=0,reto=null;
try{const m=/^#r=(\d{4})(?:~(.*))?$/.exec(location.hash);if(m&&+m[1]>=1920&&+m[1]<=HOY)reto=vida(+m[1],decodeURIComponent(m[2]||'').slice(0,16),0)}catch(e){}
const quien=v=>v.n||quinta(v.a).toLowerCase().replace('quinta','la quinta');
function pide(){ $('sale').hidden=true;$('pide').hidden=false;scrollTo(0,0);if(reto){$('reto').textContent=(reto.n?reto.n+', de '+quinta(reto.a).toLowerCase().replace('quinta','la quinta')+',':'Alguien de '+quinta(reto.a).toLowerCase().replace('quinta','la quinta'))+' te reta: ¿quién ha aguantado más por el Sevilla?';$('reto').hidden=false} }
function anima(){
 cancelAnimationFrame(raf);$('tras').hidden=true;fichero=null;
 const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,tot=HOY-V.a,dur=Math.min(5200,1200+tot*70),golpe=T.map(()=>0),nace=T.map(()=>0);let t0=0,ult=0,fin=quieto;
 const acaba=()=>{cancelAnimationFrame(raf);dibuja(V,HOY,T.map(()=>1));cv.onclick=null;resultado()};
 cv.onclick=()=>{fin=true};
 const paso=t=>{if(!t0){t0=t;ult=t}if(fin)return acaba();const k=Math.min(1,(t-t0)/dur),ano=Math.min(HOY,V.a+Math.floor(tot*k+.0001));let orden=0;
  T.forEach((x,i)=>{if(x[0]>=V.a&&x[0]<=ano){if(!nace[i])nace[i]=t+90*orden++;golpe[i]=Math.max(0,Math.min(1,(t-nace[i])/220))}});ult=t;
  dibuja(V,ano,golpe);if(k>=1&&T.every((x,i)=>x[0]<V.a||golpe[i]>=1))return acaba();raf=requestAnimationFrame(paso)};
 raf=requestAnimationFrame(paso);
}
function resultado(){
 const v=V;cv.setAttribute('aria-label',`Carné de ${quien(v)}: ${v.apodo}. ${pl(v.t.length,'título','títulos')}, ${pl(v.f.length,'final perdida','finales perdidas')}, ${pl(v.d.length,'descenso','descensos')}, ${pl(v.anos,'año','años')} de sequía y ${v.aguante} puntos de aguante.`);
 cv.toBlob(b=>{fichero=new File([b],'mi-vida-de-sevillista.png',{type:'image/png'})},'image/png');
 const l=[...v.t.map(x=>[x[0],x[3],'t']),...v.f.map(x=>[x[0],x[1],'']),...v.d.map(x=>[x,'Descenso a Segunda','']),...A.filter(x=>x>=v.a).map(x=>[x,'Ascenso a Primera',''])];
 if(v.a<=1958)l.push([1958,'Se inaugura el Ramón Sánchez-Pizjuán','']);if(v.p)l.push([v.p,'Tu primera vez en Nervión','t']);
 l.sort((x,y)=>x[0]-y[0]);$('linea').replaceChildren(...l.map(x=>{const li=document.createElement('li'),b=document.createElement('b'),d=document.createElement('div'),s=document.createElement('strong'),m=document.createElement('small');li.className=x[2];b.textContent=x[0];s.textContent=x[1].replace(/(\d)-(\d)/g,'$1\u2060-\u2060$2');m.textContent=x[0]===v.a?'El año en que naciste':'El año que cumpliste '+(x[0]-v.a);d.append(s,m);li.append(b,d);return li}));
 if(!l.length){const li=document.createElement('li');li.style.display='block';li.textContent='Tu historia empieza ahora.';$('linea').append(li)}
 $('como').textContent=`${v.frase} Cuenta todo desde el año en que naciste. Puntos de aguante: ${v.anos} de tu sequía más larga, ${5*v.d.length} por descensos (5 cada uno) y ${3*v.f.length} por finales perdidas (3 cada una).`;
 if(reto){const r=reto,q=v.aguante-r.aguante,el=$('duelo');el.hidden=false;el.innerHTML='<p></p><table><thead><tr><th></th><th></th><th></th></tr></thead><tbody></tbody></table>';
  el.firstChild.textContent=q>0?'Has aguantado más: ganas el reto':q<0?(r.n||'Tu rival')+' ha aguantado más que tú':'Empate: habéis aguantado lo mismo';
  const h=el.querySelectorAll('thead th');h[1].textContent=v.n||'Tú';h[2].textContent=r.n||quinta(r.a);
  [['Años de sequía','anos'],['Descensos',x=>x.d.length],['Finales perdidas',x=>x.f.length],['Títulos',x=>x.t.length],['Puntos de aguante','aguante']].forEach(([n,k])=>{const g=x=>typeof k==='string'?x[k]:k(x),tr=el.querySelector('tbody').insertRow(),th=document.createElement('th');th.textContent=n;tr.append(th);[v,r].forEach((x,i)=>{const td=tr.insertCell();td.textContent=g(x);if(g(x)>g(i?v:r))td.className='g'})})}
 $('tras').hidden=false;$('comp').textContent=puede()?'Compartir mi carné':'Publicar en X';
}
const puede=()=>{try{return !!navigator.canShare&&navigator.canShare({files:[new File([''],'a.png',{type:'image/png'})]})}catch(e){return false}};
const base=()=>location.origin+location.pathname.replace(/index\.html$/,''),enlace=()=>base()+'#r='+V.a+(V.n?'~'+encodeURIComponent(V.n):'');
const texto=()=>`${V.apodo}: ${pl(V.t.length,'título','títulos')}, ${pl(V.d.length,'descenso','descensos')} y ${pl(V.anos,'año','años')} de sequía. Esta es mi vida de sevillista. ¿Y la tuya?`;
const di=t=>{$('ok').textContent=t};
const guarda=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(fichero);a.download=fichero.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
$('comp').onclick=async()=>{di('');if(!fichero)return di('Preparando la imagen. Prueba otra vez.');
 if(puede()){try{await navigator.share({files:[fichero],text:texto()+' '+enlace()})}catch(e){if(e.name!=='AbortError')di('No se ha podido compartir. Prueba a guardar la imagen.')}}
 else{guarda();open('https://x.com/intent/tweet?text='+encodeURIComponent(texto())+'&url='+encodeURIComponent(enlace()),'_blank','noopener');di('Imagen descargada: adjúntala a la publicación.')}};
$('guar').onclick=async()=>{di('');if(!fichero)return di('Preparando la imagen. Prueba otra vez.');
 if(puede()&&/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1){try{await navigator.share({files:[fichero]})}catch(e){}}   // en iPhone, «Guardar imagen» está en el menú de compartir
 else{guarda();di('Imagen guardada.')}};
$('retar').onclick=async()=>{di('');const t='Tengo '+V.aguante+' puntos de aguante sevillista. ¿Me ganas?';
 if(navigator.share){try{await navigator.share({text:t,url:enlace()})}catch(e){}}else{try{await navigator.clipboard.writeText(t+' '+enlace());di('Reto copiado. Pégalo donde quieras.')}catch(e){di(enlace())}}};
$('otro').onclick=()=>{$('a').value=$('n').value=$('p').value='';pide();$('a').focus()};
$('f').onsubmit=async e=>{e.preventDefault();const a=+$('a').value.trim(),p=$('p').value.trim(),n=$('n').value.trim().slice(0,16),mal=(t,q)=>{$('err').textContent=t;$('err').hidden=false;q.focus()};$('err').hidden=true;
 if(!/^\d{4}$/.test($('a').value.trim())||a<1920||a>HOY)return mal('Escribe tu año de nacimiento, entre 1920 y '+HOY+'.',$('a'));
 if(p&&(!/^\d{4}$/.test(p)||+p<a||+p>HOY))return mal('Tu primer año en Nervión tiene que estar entre '+a+' y '+HOY+'.',$('p'));
 V=vida(a,n,+p||0);document.activeElement.blur();
 try{await Promise.race([Promise.all(['400 90px Federant','700 90px "Barlow Condensed"','600 30px Barlow','500 30px Barlow'].map(f=>document.fonts.load(f,'Šuker 1978'))),new Promise(r=>setTimeout(r,2500))])}catch(e){}
 $('pide').hidden=true;$('sale').hidden=false;scrollTo(0,0);anima()};
pide();
})();
