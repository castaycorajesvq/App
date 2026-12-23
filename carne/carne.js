/* castaycorajesvq · Tu vida de sevillista. Todo se calcula en el móvil: no se envía ningún dato. */
(function(){
'use strict';
const $=id=>document.getElementById(id),HOY=new Date().getFullYear(),MIN=1920,QUIETO=matchMedia('(prefers-reduced-motion:reduce)').matches;
let modo='';try{modo=localStorage.getItem('cycMode')||''}catch(e){}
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
const I=[ // ídolos: nombre, llega, se va, tirón. Las fechas solo sirven para saber a quién enseñar a cada quinta
 ['Campanal',1929,1946,3],['López',1933,1948,1.6],['Raimundo',1938,1947,1.4],['Busto',1942,1958,2.2],['Arza',1943,1959,3.4],['Araujo',1945,1956,2],['Campanal II',1950,1966,3],['Pepillo',1953,1959,1.6],['Valero',1954,1966,1.4],['Achúcarro',1957,1967,2],['Ruiz Sosa',1956,1964,1.7],['Diéguez',1957,1966,1.5],['Agüero',1958,1964,1.4],['Gallego',1961,1965,1.5],
 ['Lora',1966,1977,3],['Acosta',1967,1976,2],['Berruezo',1969,1973,2],['Superpaco',1971,1980,1.7],['Biri Biri',1973,1978,4.4],['Scotta',1976,1980,3.2],['Pablo Blanco',1972,1984,2.4],['Montero',1974,1986,2.4],['Sanjosé',1970,1986,1.6],['Bertoni',1978,1980,2.4],['Pintinho',1980,1984,2],['Álvarez',1975,1988,1.6],
 ['Buyo',1980,1986,2.8],['Francisco',1981,1990,2.8],['Ramón',1984,1993,1.8],['Rafa Paz',1984,1997,2.6],['Jiménez',1984,1997,1.9],['Polster',1988,1991,3],['Dasaev',1988,1991,2.8],['Zamorano',1990,1992,3.4],['Unzué',1990,1997,2],['Šuker',1991,1996,5],['Maradona',1992,1993,7],['Simeone',1992,1994,3],['Monchi',1990,1999,2.6],['Tsartas',1996,2000,2.8],['Prosinečki',1996,1997,2.4],['Marchena',1997,2000,1.6],
 ['Olivera',2000,2003,2],['Reyes',2000,2004,4.4],['Pablo Alfaro',2000,2005,2.4],['Javi Navarro',2001,2009,2.2],['Alves',2002,2008,3.4],['Baptista',2003,2005,3.4],['Darío Silva',2003,2005,2.2],['Sergio Ramos',2004,2005,2.4],['Puerta',2004,2007,5.4],['Kanouté',2005,2012,4.6],['Luis Fabiano',2005,2011,3.4],['Palop',2005,2013,3.4],['Jesús Navas',2003,2024,2.6],['Renato',2004,2011,2],['Adriano',2005,2010,1.7],['Maresca',2005,2009,1.7],['Capel',2005,2011,1.4],
 ['Negredo',2009,2013,2.6],['Rakitić',2011,2014,3.4],['Bacca',2013,2015,3.6],['Gameiro',2013,2016,3],['M’Bia',2013,2015,4],['Beto',2013,2016,3],['Vitolo',2013,2017,2],['Coke',2011,2016,2.6],['Banega',2014,2020,3],['Reyes, el regreso',2012,2016,1.8],['Ben Yedder',2016,2019,2.6],['Mudo Vázquez',2016,2021,2],
 ['Ocampos',2019,2022,2.6],['Bono',2020,2023,3.8],['Koundé',2019,2022,2.6],['Diego Carlos',2019,2022,2],['Suso',2020,2025,1.8],['De Jong',2019,2021,3.4],['En-Nesyri',2020,2024,2.8],['Acuña',2020,2024,2],['Lamela',2021,2024,2.2],['Gudelj',2019,2026,1.4],
 ['Isaac Romero',2023,HOY,3.4],['Kike Salas',2023,HOY,1.8],['Carmona',2023,HOY,2],['Agoumé',2024,HOY,2],['Rubén Vargas',2025,HOY,2.4],['Juanlu',2022,2026,1.6]];
const N=[ // apodos por quinta: hasta qué año, nombre, frase
 [1946,'Memoria de Liga','Viste al Sevilla campeón de Liga. Eso lo puede decir muy poca gente.'],
 [1948,'Quinta de la Copa','Llegaste a tiempo para la Copa del 48. La siguiente fue en 2007.'],
 [1957,'Del viejo Nervión','Naciste cuando el Sánchez-Pizjuán todavía no existía.'],
 [1969,'Paciencia infinita','Creciste sin ver un título y volviste cada domingo.'],
 [1979,'Travesía del desierto','Media vida oyendo hablar del\u00a048. Y\u00a0entonces, Eindhoven.'],
 [1989,'Escuela de Segunda','Dos descensos en plena juventud. Lo de después estaba ganado.'],
 [1998,'Generación Eindhoven','Primero, Segunda. Luego, Europa entera.'],
 [2006,'Mala costumbre','Llegaste cuando empezaba lo bueno.'],
 [2013,'Cuna de campeones','Naciste con la vitrina llena y la has visto crecer.'],
 [2020,'Pañales de plata','Aprendiste a andar entre una UEFA y la siguiente.'],
 [2023,'Cosecha de la séptima','Budapest ya cuenta como tuya.'],
 [9999,'Por estrenar','Aún no has visto un título. La quinta del 49 esperó 57 años.']];


function vida(a,n){
 const t=T.filter(x=>x[0]>=a),f=F.filter(x=>x[0]>=a),d=D.filter(x=>x>=a),h=[a,...t.map(x=>x[0]),HOY];let s=[a,a];
 for(let i=1;i<h.length;i++) if(h[i]-h[i-1]>s[1]-s[0]) s=[h[i-1],h[i]];
 const g=N.find(x=>a<=x[0]),anos=s[1]-s[0];
 return {a,n,t,f,d,s,anos,id:[],sigue:s[1]===HOY&&!t.some(x=>x[0]===HOY),apodo:g[1],frase:g[2],aguante:anos+5*d.length+3*f.length};
}
function candidatos(a){const i=Math.min(a+5,HOY-1),j=Math.min(a+18,HOY);return I.map(x=>[x[0],Math.max(0,Math.min(5,Math.min(j,x[2])-Math.max(i,x[1])+1))*x[3],x[1]]).filter(x=>x[1]>0).sort((x,y)=>y[1]-x[1]).slice(0,12)}
const quinta=a=>a<2000?'Quinta del '+String(a).slice(2):'Quinta de '+a,deQ=a=>'la '+quinta(a).toLowerCase(),pl=(n,u,v)=>n+' '+(n===1?u:v);

/* ---------- Letras y colores de punto ---------- */
const CO={r:[200,14,28,255],R:[158,8,20,255],w:[247,245,241,255],W:[222,216,211,255],k:[26,20,22,255],K:[58,50,53,255],o:[226,170,52,200],p:[96,6,14,255],g:[150,142,140,255]};
const NUM=['0111110,1111111,1100011,1100011,1100011,1100011,1100011,1100011,1100011,1111111,0111110','0011000,0111000,1111000,0011000,0011000,0011000,0011000,0011000,0011000,1111110,1111110','0111110,1111111,1100011,0000011,0000111,0001110,0011100,0111000,1110000,1111111,1111111','0111110,1111111,1100011,0000011,0011110,0011111,0000011,0000011,1100011,1111111,0111110','0000110,0001110,0011110,0110110,1100110,1100110,1111111,1111111,0000110,0000110,0000110','1111111,1111111,1100000,1100000,1111110,1111111,0000011,0000011,1100011,1111111,0111110','0111110,1111111,1100011,1100000,1111110,1111111,1100011,1100011,1100011,1111111,0111110','1111111,1111111,0000011,0000110,0000110,0001100,0001100,0011000,0011000,0011000,0011000','0111110,1111111,1100011,1100011,0111110,1111111,1100011,1100011,1100011,1111111,0111110','0111110,1111111,1100011,1100011,1100011,1111111,0111111,0000011,1100011,1111111,0111110'].map(x=>x.split(','));
const MIN5={U:'99996',E:'F8E8F',F:'F8E88',A:'69F99',C:'78887',O:'69996',P:'E9E88',L:'8888F',I:'66666',G:'78B97',S:'7861E',R:'E9EA9',N:'9DB99',D:'E999E',0:'69996',1:'26227',2:'E168F',3:'E161E',4:'99F11',5:'F8E1E',6:'68E96',7:'F1244',8:'69696',9:'69716'};
const COPA=['1111111','1011101','1011101','0111110','0011100','0001000','0011100','0111110'];
let tela=null;const TW=320,TH=512;let px=new Uint8Array(TW*TH*4);
const pon=(b,w,h,x,y,c)=>{if(x<0||y<0||x>=w||y>=h)return;const i=(y*w+x)*4;b[i]=c[0];b[i+1]=c[1];b[i+2]=c[2];b[i+3]=c[3]};
const num=(b,w,h,t,x,y,c,e)=>{[...t].forEach((d,k)=>NUM[+d].forEach((f,j)=>[...f].forEach((v,i)=>{if(v==='1')for(let q=0;q<e;q++)for(let r=0;r<e;r++)pon(b,w,h,x+(k*8+i)*e+r,y+j*e+q,c)})))};
const peque=(b,w,h,t,x,y,c)=>{for(const d of t){if(d===' '){x+=3;continue}[...MIN5[d]].forEach((f,j)=>{const v=parseInt(f,16);for(let i=0;i<4;i++)if(v>>(3-i)&1)pon(b,w,h,x+i,y+j,c)});x+=5}};
const anchoP=t=>[...t].reduce((s,d)=>s+(d===' '?3:5),-1);
const sinRaros=t=>[...t].map(q=>q.charCodeAt(0)>255&&q!=='’'?q.normalize('NFD')[0]:q).join('');
const gotica=(()=>{const c=document.createElement('canvas');c.width=400;c.height=40;const x=c.getContext('2d',{willReadFrequently:true}),mem={};return t=>{t=sinRaros(t);if(mem[t])return mem[t];x.clearRect(0,0,400,40);x.font='24px "Jacquard 24"';x.fillStyle='#000';x.fillText(t,2,28);const w=Math.min(396,Math.ceil(x.measureText(t).width)+4),d=x.getImageData(0,0,w,40).data,p=[];for(let j=0;j<40;j++)for(let i=0;i<w;i++)if(d[(j*w+i)*4+3]>110)p.push([i,j]);return mem[t]={w,p}}})();
const got=(b,t,cx,y,c)=>{const g=gotica(t),x=Math.round(cx-g.w/2);g.p.forEach(q=>pon(b,TW,TH,x+q[0],y+q[1]-28,c));return g.w};
function fondo(f){px=new Uint8Array(TW*TH*4);for(let y=0;y<TH;y++)for(let x=0;x<TW;x++)pon(px,TW,TH,x,y,f(x-160,y-256))}
const greca=(y0,c)=>{for(let x=0;x<TW;x++)for(let j=0;j<9;j++){const m=Math.abs(((x-160)%8+8)%8-4),k=Math.abs(j-4);if(j===0||j===8||m+k===4||m+k===0)pon(px,TW,TH,x,y0+j,c)}};
const rombos=(a,b)=>(x,y)=>{const m=Math.abs(((x%16)+16)%16-8),k=Math.abs(((y%20)+20)%20-10);return m*1.25+k===10?b:a};
let ANCHO=390,ALTO=760,DPR=2,paso=0;
const filaDe=y=>Math.round(256+(y-ALTO/2)/(tela.est.celda*.82));

/* ---------- El estadio visto desde Preferencia (norte a la izquierda) y el escudo de la casa ---------- */
const GRADAS={n:'Gol Norte',f:'Fondo',s:'Gol Sur',p:'Preferencia'},nomG=g=>!g||g==='no'?'':g==='*'?'Por todo el estadio':GRADAS[g[0]]+', grada '+(g[1]==='a'?'alta':'baja');
/* Estadio en 3D sobre un lienzo. Se mira desde lo alto de Preferencia; cada zona es una malla de asientos.
   cx,cy: centro; S: puntos por metro; ay: puntos de alto por punto de ancho; ids: pinta códigos de zona para saber dónde se toca */
const ZID=['na','nb','fa','fb','sa','sb','pa','pb'],mia=(z,g)=>g==='*'||z===g;
const PER=(()=>{const p=[];const lin=(n,f)=>{for(let i=0;i<n;i++)p.push(f(i/n))};
 // lado: esquina base (x,z), normal hacia fuera, zona. Empieza en Fondo (z positiva) y gira
 const X=54,Z=36,arc=(x,z,a0,z1,z2)=>lin(10,t=>{const a=a0-t*Math.PI/2;return[x,z,Math.cos(a),Math.sin(a),t<.5?z1:z2]});
 lin(44,t=>[-X+2*X*t,Z,0,1,'f']);arc(X,Z,Math.PI/2,'f','s');lin(30,t=>[X,Z-2*Z*t,1,0,'s']);arc(X,-Z,0,'s','p');lin(44,t=>[X-2*X*t,-Z,0,-1,'p']);arc(-X,-Z,-Math.PI/2,'p','n');lin(30,t=>[-X,-Z+2*Z*t,-1,0,'n']);arc(-X,Z,Math.PI,'n','f');return p})();
function estadio(c,cx,cy,S,ay,sel,ids){
 const se=Math.sin(1.0),co=Math.cos(1.0),P=(x,z,y)=>{const d=z*co-y*se,k=1/(1+d/520);return[cx+x*k*S,cy+(-z*se-y*co)*k*S*ay]};
 const q=(pts,f)=>{c.fillStyle=f;c.strokeStyle=f;c.lineWidth=ids?0:.6;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();if(!ids)c.stroke()};
 const N=PER.length,R=(i,o,y)=>{const a=PER[(i+N)%N];return P(a[0]+a[2]*o,a[1]+a[3]*o,y)},mez=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),rgb=a=>`rgb(${a.map(v=>Math.max(0,Math.min(255,v|0)))})`;
 // orden: del fondo hacia nosotros
 const ord=[...Array(N).keys()].sort((a,b)=>PER[b][1]+PER[b][3]*20-PER[a][1]-PER[a][3]*20);
 const fach=i=>{if(ids)return;const p=PER[i];if(p[3]>.2)return;const l=.5-.5*p[3],m=i%4<2;q([R(i,43,33),R(i+1,43,33),R(i+1,45,-3),R(i,45,-3)],rgb(mez([70,62,62],m?[238,233,226]:[196,188,181],l)));if(p[4]==='p'&&Math.abs(p[0])<15&&p[3]===-1)q([R(i,44,31),R(i+1,44,31),R(i+1,45,4),R(i,45,4)],'#c8101e')};
 const anillo=(i,o0,o1,y0,y1,n,niv)=>{const p=PER[i],z=p[4]+niv,on=sel&&mia(z,sel);if(ids){q([R(i,o0,y0),R(i+1,o0,y0),R(i+1,o1,y1),R(i,o1,y1)],`rgb(${(ZID.indexOf(z)+1)*28},0,0)`);return}
  const cor=PER[(i+N-1)%N][4]!==p[4],pas=i%6===0,l=.80+.16*p[2]*-.6+.14*p[3];
  for(let r=0;r<n;r++){const a=r/n,b=(r+1)/n,o=t=>o0+(o1-o0)*t,y=t=>y0+(y1-y0)*t,v=(q=>q-Math.floor(q))(Math.sin(i*127.1+r*311.7+(niv==='a'?19:0))*43758.5);let k=on?(v>.86?[255,246,238]:mez([214,14,30],[255,52,58],v*.55)):mez([122,116,117],[186,179,177],v*.75);k=k.map(x=>x*(l+(r%2?.10:-.05))*(.86+.24*b));if(pas)k=on?[126,6,16]:[66,60,62];if(cor)k=[24,19,21];
   q([R(i,o(a),y(a)),R(i+1,o(a),y(a)),R(i+1,o(b),y(b)),R(i,o(b),y(b))],rgb(k))}};
 if(!ids){q(Array.from({length:N},(_,i)=>R(i,46,-3)),'#0c0809')}
 ord.filter(i=>PER[i][3]>=-.2).forEach(i=>{anillo(i,23,43,15,33,8,'a');if(!ids)q([R(i,22.4,9.5),R(i+1,22.4,9.5),R(i+1,22.8,14.8),R(i,22.8,14.8)],sel&&mia(PER[i][4]+'a',sel)?'#fff4ea':'#d8d1cd');anillo(i,5,22,1.5,9.5,7,'b')});
 // césped en franjas y líneas
 if(!ids){q([P(-58,-40,0),P(58,-40,0),P(58,40,0),P(-58,40,0)],'#2a2225');for(let i=0;i<14;i++)q([P(-52.5+i*7.5,-34,0),P(-45+i*7.5,-34,0),P(-45+i*7.5,34,0),P(-52.5+i*7.5,34,0)],i%2?'#6b1019':'#7d1420');
  c.strokeStyle='#fff8ef';c.lineWidth=Math.max(1,S*1.15);const l=(...a)=>{c.beginPath();a.forEach((p,i)=>i?c.lineTo(...P(p[0],p[1],0)):c.moveTo(...P(p[0],p[1],0)));c.stroke()};l([-52.5,-34],[52.5,-34],[52.5,34],[-52.5,34],[-52.5,-34],[-52.5,-33]);l([0,-34],[0,34]);l(...Array.from({length:33},(_,i)=>[9.15*Math.cos(i*Math.PI/16),9.15*Math.sin(i*Math.PI/16)]));for(const s of[-1,1]){l([s*52.5,-20],[s*36,-20],[s*36,20],[s*52.5,20]);l([s*52.5,-9],[s*47,-9],[s*47,9],[s*52.5,9])}}
 ord.filter(i=>PER[i][3]<-.2).forEach(i=>{anillo(i,5,22,1.5,9.5,7,'b');if(!ids)q([R(i,22.4,9.5),R(i+1,22.4,9.5),R(i+1,22.8,14.8),R(i,22.8,14.8)],sel&&mia(PER[i][4]+'a',sel)?'#fff4ea':'#d8d1cd');anillo(i,23,43,15,33,8,'a');fach(i)});
 if(!ids){c.strokeStyle='#f3ede6';c.lineWidth=Math.max(1,S*1.3);c.beginPath();for(let i=0;i<=N;i++){const p=R(i,43,33.6);i?c.lineTo(...p):c.moveTo(...p)}c.stroke()}
}
const sello=new Image();sello.src='escudo.png?v=3';
/* remate de la bufanda, en hilo tres veces más fino: 120 puntos de ancho */
const F1=132,F2=135;
function remate(g){const con=g&&g!=='no',h=(con?F1:0)+F2,k=document.createElement('canvas');k.width=120;k.height=h;const c=k.getContext('2d'),ay=1/.82;c.imageSmoothingQuality='high';c.fillStyle='#c8101e';c.fillRect(0,0,120,h);
 if(con){const gr=c.createRadialGradient(60,70,8,60,70,78);gr.addColorStop(0,'#4b0b13');gr.addColorStop(1,'#130d0f');c.fillStyle=gr;c.fillRect(0,0,120,F1);c.fillStyle='#f7f3ee';c.fillRect(0,0,120,2);c.fillRect(0,F1-2,120,2);
  c.save();c.scale(1,ay);const t=g==='*'?'NERVIÓN':GRADAS[g[0]].toUpperCase();c.font='700 17px '+BC;c.textAlign='center';c.fillStyle='#fff8ef';c.fillText(t,60,18);c.restore();estadio(c,60,83,.535,ay,g)}
 for(let y=con?F1:0;y<h;y++)for(let x=0;x<120;x++){const m=Math.abs(x%12-6),n=Math.abs((y-F1+240)%14-7);if(m*1.17+n===7){c.fillStyle='#ad0c18';c.fillRect(x,y,1,1)}}
 if(sello.naturalWidth){const w=100,a=w*sello.naturalHeight/sello.naturalWidth*ay;c.drawImage(sello,60-w/2,h-F2/2-a/2,w,a)}
 return k}

/* ---------- La bufanda: una vida, vuelta a vuelta ---------- */
function bufanda(v){
 const L=[],ban=[];let nor=0;for(let y=v.a;y<=HOY;y++){const t=v.t.filter(x=>x[0]===y),d=v.d.includes(y);if(t.length||d)ban.push(y);else nor++}
 const nb=v.t.length+v.d.length,alt=Math.max(2,Math.min(8,Math.round((118-nb*7)/Math.max(1,nor)))),anos=[];
 for(let y=v.a;y<=HOY;y++){const ini=L.length,t=v.t.filter(x=>x[0]===y),seco=y>v.s[0]&&y<v.s[1]||y===v.a&&v.s[0]===v.a&&!t.length&&v.anos>0;
  t.forEach(x=>L.push(...Array.from({length:7},(_,i)=>({g:1,i,x:(x[1]==='SUPERCOPA'?'SUPER':x[1])+' '+String(x[0]).slice(2)}))));
  if(v.d.includes(y))L.push(...Array.from({length:7},(_,i)=>({d:1,i})));
  if(L.length===ini){const f=v.f.some(x=>x[0]===y);for(let i=0;i<(seco&&v.anos>20?1:alt);i++)L.push({c:seco?((v.anos>20?y>>1:y)%2?CO.k:CO.K):(y%2?CO.r:CO.w),f:f&&i<2?(seco?CO.r:CO.k):0,i})}
  anos.push([y,ini,L.length])}
 const fina=remate(v.g),conE=L.length+(fina.height-F2)/3;for(let i=0;i<fina.height/3;i++)L.push({c:CO.r,i:9});
 const C=40,n=L.length,b=new Uint8Array(C*n*4);
 L.forEach((q,y)=>{for(let x=0;x<C;x++)pon(b,C,n,x,y,q.g?(q.i===6?CO.w:CO.o):q.d?(q.i===6?CO.K:CO.w):q.f&&(x+q.i)%2?q.f:q.c)});
 L.forEach((q,y)=>{if(q.i!==0)return;if(q.g)peque(b,C,n,q.x,Math.floor((C-anchoP(q.x))/2),y+1,CO.p);if(q.d)peque(b,C,n,'SEGUNDA',3,y+1,CO.k)});
 const cel=Math.min(9.6,1296/(n*.82)),ancho=cel*C;
 return{cols:C,filas:n,px:b,ancho,largo:n*cel*.82,x:-500+38+192,y:-633,anos,conE,fina};
}

/* ---------- Las dos caras del carné ---------- */
const TEMA={blanca:{f:'#faf8f5',t:'#17110f',s:'#5a4d48',a:'#c8101e',d:'#c8101e',dt:'#fff',num:'#c8101e',som:'#8e0913'},roja:{f:'#c20f1d',t:'#fff',s:'#ffd9d3',a:'#fff',d:'#17110f',dt:'#fff',num:'#fbf9f5',som:'#d8c9c2'},negra:{f:'#17110f',t:'#fff',s:'#cbbfba',a:'#ff4a4f',d:'#c8101e',dt:'#fff',num:'#d8121f',som:'#8e0913'}};
let tema='blanca';const logo=new Image();logo.src='../logo.png';
const BC='"Barlow Condensed",sans-serif',BA='Barlow,sans-serif',JA='"Jacquard 24",serif';
function letra(c,t,x,y,z,peso,fam,col,max,al){c.font=`${peso} ${z}px ${fam}`;while(max&&c.measureText(t).width>max&&z>14){z-=1;c.font=`${peso} ${z}px ${fam}`}c.fillStyle=col;c.textAlign=al||'left';c.fillText(t,x,y);return[c.measureText(t).width,z]}
function punto(c,x,y,w,h,col,som){for(const s of[-1,1]){c.save();c.translate(x+w/2+s*w*.235,y+h*.62);c.rotate(-s*.42);c.fillStyle=som;c.beginPath();c.ellipse(0,h*.07,w*.27,h*.78,0,0,7);c.fill();c.fillStyle=col;c.beginPath();c.ellipse(-w*.03,-h*.02,w*.21,h*.68,0,0,7);c.fill();c.restore()}}
function parte(c,t,z,max){c.font=`400 ${z}px ${JA}`;const f=m=>{const r=[];let l='';t.split(' ').forEach(w=>{if(l&&c.measureText(l+' '+w).width>m){r.push(l);l=w}else l=l?l+' '+w:w});r.push(l);return r};let r=f(max);const n=r.length;for(let m=max;m>max*.4;m-=12){const q=f(m);if(q.length>n||q.some(x=>c.measureText(x).width>m))break;r=q}return r}   // líneas equilibradas
function cara(v){
 const E=1.25,M=TEMA[tema],mk=()=>{const k=document.createElement('canvas');k.width=1000*E;k.height=1250*E;const c=k.getContext('2d');c.scale(E,E);c.textBaseline='alphabetic';return[k,c]},[k,c]=mk();
 c.fillStyle=M.f;c.fillRect(0,0,1000,1250);const X=462,A=496;
 if(logo.naturalWidth)c.drawImage(logo,X,44,72,72);
 {const g=nomG(v.g);if(g){letra(c,v.n||quinta(v.a),X+88,79,42,'700',BC,M.t,A-88);letra(c,g,X+88,113,29,'500',BA,M.s,A-88)}else{letra(c,'Tu vida de sevillista',X+88,75,27,'500',BA,M.s,A-88);letra(c,v.n||quinta(v.a),X+88,112,42,'700',BC,M.t,A-88)}}
 const q=String(v.a).slice(2),cw=16.4,ch=14.2;[...q].forEach((d,i)=>{for(let y=21;y>=0;y--)for(let x=0;x<14;x++)if(NUM[+d][y>>1][x>>1]==='1')punto(c,X+(i*16+x)*cw,142+y*ch,cw,ch,M.num,M.som)});
 const ln=parte(c,v.apodo,92,A);
 if(buf&&buf.largo<900){const x0=500+buf.x-buf.ancho/2,y0=buf.largo+70;c.strokeStyle=M.s;c.globalAlpha=.55;c.lineWidth=3;c.setLineDash([12,12]);c.beginPath();c.moveTo(x0+4,y0);c.lineTo(x0+4,1206);c.lineTo(x0+buf.ancho-4,1206);c.lineTo(x0+buf.ancho-4,y0);c.stroke();c.setLineDash([]);c.globalAlpha=1;const m=parte(c,'Queda bufanda por tejer',64,300);m.forEach((t,i)=>letra(c,t,x0+buf.ancho/2,(y0+1206)/2+20+(i-(m.length-1)/2)*62,64,'400',JA,M.s,330,'center'))}   // aún queda vida por tejer
 let y=542;ln.forEach(t=>{letra(c,t,X-4,y,92,'400',JA,M.t,A+4);y+=76});y=ln.length>1?694:626;
 const S=[[v.t.length,v.t.length===1?'título':'títulos'],[v.anos,(v.anos===1?'año':'años')+(v.sigue?' sin títulos, y contando':' de sequía')],[v.d.length,v.d.length===1?'descenso':'descensos'],[v.f.length,v.f.length===1?'final perdida':'finales perdidas']];
 const id=v.id.length?v.id:[],y1=1206-(id.length?id.length*50+44:0),paso=Math.min(88,(y1-y)/4);
 S.forEach((s,i)=>{const yy=y+paso*(i+.78);letra(c,String(s[0]),X+80,yy,82,'700',BC,i?M.t:M.a,0,'right');letra(c,s[1],X+98,yy-3,34,'600',BA,i?M.s:M.a,A-98)});
 if(id.length){letra(c,'Mis ídolos',X,1206-id.length*50-4,27,'500',BA,M.s);id.forEach((t,i)=>letra(c,t,X,1206-(id.length-1-i)*50,50,'700',BC,M.t,A))}
 const[k2,d]=mk();d.fillStyle=M.d;d.fillRect(0,0,1000,1250);
 for(let r=0;r<5;r++)for(let x=0;x<60;x++){const m=Math.abs(x%8-4);if((m+Math.abs(r-2))%4===0){punto(d,14+x*16.3,40+r*14,16.3,14,'#fff','#0004');punto(d,14+x*16.3,1140+r*14,16.3,14,'#fff','#0004')}}
 if(logo.naturalWidth)d.drawImage(logo,350,160,300,300);
 letra(d,String(v.aguante),500,690,230,'700',BC,M.dt,0,'center');letra(d,v.aguante===1?'punto de aguante':'puntos de aguante',500,742,40,'600',BA,M.dt,0,'center');
 const fr=parte(d,v.frase,60,840);fr.forEach((t,i)=>letra(d,t,500,862+i*62,60,'400',JA,M.dt,860,'center'));
 letra(d,'Tu vida de sevillista en castaycorajesvq.github.io/App',500,1096,32,'600',BA,M.dt,0,'center');
 return{cara:k,dorso:k2};
}

/* ---------- Pasos ---------- */
let V=null,sel=[],extra=[],carasV=null,buf=null,ano=1985,nombre='',reto=null,fichero=null,foto=0;
try{const m=/^#r=(\d{4})(?:~(.*))?$/.exec(location.hash);if(m&&+m[1]>=MIN&&+m[1]<=HOY)reto=vida(+m[1],decodeURIComponent(m[2]||'').slice(0,12))}catch(e){}
const muestra=n=>{paso=n;if(tela)tela.est.doble=n===6;document.body.dataset.paso=n;[1,2,3,4,5,6].forEach(i=>$('p'+i).hidden=i!==n);scrollTo(0,0);$('atras').textContent=n<=1?'← Volver':n===5?'← Cambiar':'← Atrás';$('atras').hidden=n===4;mide()};
const teje=m=>{if(tela)tela.teje(px,QUIETO?'ya':m)};
function telaAno(m){if(!tela)return;const c=y=>filaDe(y);fondo((x,y)=>CO.r);const yn=c(ALTO*.285);greca(yn-14,CO.w);greca(yn+27,CO.w);num(px,TW,TH,String(ano),160-31,yn,CO.w,2);
 T.forEach((t,i)=>{const f=i<8?0:1,x=(f?160-28:160-32)+(i-(f?8:0))*8,y=yn+41+f*10;COPA.forEach((l,j)=>[...l].forEach((v,k)=>{if(v==='1')pon(px,TW,TH,x+k,y+j,t[0]>=ano?CO.o:CO.R)}))});teje(m)}
function ponAno(a,m){a=Math.max(MIN,Math.min(HOY,a));const v=vida(a,''),p=(a-MIN)/(HOY-MIN);ano=a;$('a').value=a;const w=$('a').clientWidth-8;$('ovillo').style.transform=`translateX(${4+p*w}px) rotate(${p*w*2}deg)`;$('hilo').style.width=4+p*w+'px';
 $('dato').textContent=a===HOY?'Recién llegado: la primera copa está por venir':v.t.length?`Has visto ${v.t.length} de ${T.length} títulos`+(v.anos>9?` y ${v.anos} años de sequía`:''):`${pl(v.anos,'año','años')} esperando la primera copa`;$('a').setAttribute('aria-valuetext',a+'. '+$('dato').textContent);telaAno(m||'rapido')}
function telaNombre(m){if(!tela)return;const t=nombre||'¿Pepe?',g=gotica(t);celdaMeta=Math.max(ANCHO/316,Math.min(6,ANCHO/(g.w+8)));const y0=256+Math.round((ALTO*.3-ALTO/2)/(celdaMeta*.82));fondo((x,y)=>CO.w);got(px,t,160,y0+9,nombre?CO.r:CO.W);greca(y0-30,CO.r);greca(y0+24,CO.r);teje(m)}
let celdaMeta=6;
const SVGC=(n)=>{const e=n.replace(/[<&"]/g,''),L=e.length>9?` textLength="${Math.min(50,e.length*4.6)}" lengthAdjust="spacingAndGlyphs"`:'';return`<svg viewBox="0 0 100 104" aria-hidden="true"><path class="t" d="M31 9 14 15 1 38 16 47 23 38V100H77V38L84 47 99 38 86 15 69 9Q50 17 31 9Z"/><path class="r" d="M31 9Q50 17 69 9L66 7Q50 13 34 7ZM1 38 16 47 18 43.500 3 34.500ZM99 38 84 47 82 43.500 97 34.500ZM23 96H77V100H23Z"/><text class="nm" x="50" y="34"${L}>${e}</text><text class="in" x="50" y="78">${sinRaros(e[0])}</text><path d="M29 0h4v14h-4zM67 0h4v14h-4z" fill="#d9a95c" stroke="#7d5a26" stroke-width=".6"/></svg>`};
let camis=[];
function tiende(){const l=[...candidatos(ano).map(x=>x[0]),...extra],c=$('cuerda');c.replaceChildren();camis=[];
 for(let i=0;i<l.length;i+=3){const f=document.createElement('div');f.className='fila';f.innerHTML='<svg viewBox="0 0 390 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0Q195 18 390 0" fill="none" stroke="#e9dfd3" stroke-width="2.500" vector-effect="non-scaling-stroke"/></svg>';
  l.slice(i,i+3).forEach((n,k)=>{const b=document.createElement('button');b.type='button';b.className='cam';b.innerHTML=SVGC(n);b.setAttribute('aria-label',n);b.setAttribute('aria-pressed',sel.includes(n));b.style.marginTop=(k===1?9:4)+'px';const o={b,a:(Math.random()-.5)*14,v:0,m:.8+Math.random()*.4};camis.push(o);
   b.onclick=()=>{o.v+=7*(Math.random()<.5?-1:1);if(sel.includes(n))sel=sel.filter(x=>x!==n);else if(sel.length<3)sel.push(n);else{$('sub3').textContent='Ya tienes tres. Toca una roja para soltarla';return}b.setAttribute('aria-pressed',sel.includes(n));cuenta()};f.append(b)});c.append(f)}cuenta()}
function cuenta(){$('sub3').textContent=ano>HOY-12?'Los de ahora mismo':`Los que viste de ${ano+5} a ${Math.min(HOY,ano+18)}`;$('s3').textContent=sel.length?`Tejer mi carné con ${sel.length===1?'este ídolo':'estos '+sel.length}`:'Elegid por mí y a tejer'}
function telaOscura(){fondo(rombos(CO.k,CO.K));teje('ola')}
let grada=null,nivel='a',lad='';
const CE=()=>celdaMeta*.82,hueco=()=>{const a=document.querySelector('#p6 h1').getBoundingClientRect().bottom+8,b=document.querySelector('#p6 .abajo').getBoundingClientRect().top-8;return[(a+b)/2,b-a]};
const lz=document.createElement('canvas'),lid=document.createElement('canvas');lz.width=lid.width=TW;lz.height=lid.height=TH;const cz=lz.getContext('2d',{willReadFrequently:true}),cid=lid.getContext('2d',{willReadFrequently:true});
function telaEstadio(m){if(!tela)return;const h=hueco(),cy=256+(h[0]-ALTO/2)/CE(),S=Math.min((ANCHO-14)/celdaMeta/202,h[1]/celdaMeta/150),ay=1/.82,y=cy+6*S;cz.fillStyle='#160f11';cz.fillRect(0,0,TW,TH);
 const g=cz.createRadialGradient(160,y,10,160,y,150*S);g.addColorStop(0,'#5c0d17');g.addColorStop(1,'#160f11');cz.fillStyle=g;cz.fillRect(0,0,TW,TH);estadio(cz,160,y,S,ay,grada);cid.clearRect(0,0,TW,TH);estadio(cid,160,y,S,ay,null,1);
 px=new Uint8Array(cz.getImageData(0,0,TW,TH).data);teje(m)}
function toca(x,y){const X=Math.round(160+(x-ANCHO/2)/celdaMeta),Y=Math.round(256+(y-ALTO/2)/CE());let b='',bd=99;const d=cid.getImageData(X-5,Y-5,11,11).data;for(let j=0;j<11;j++)for(let i=0;i<11;i++){const v=d[(j*11+i)*4],k=Math.hypot(i-5,j-5);if(v&&d[(j*11+i)*4+3]>200&&k<bd&&ZID[Math.round(v/28)-1]){bd=k;b=ZID[Math.round(v/28)-1]}}return b}
function ponGrada(g,m){grada=g;if(g&&g.length===2&&g!=='no'){lad=g[0];nivel=g[1]}else lad=g||'';document.querySelectorAll('#gr button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===lad));document.querySelectorAll('#nv button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===nivel));$('nv').classList.toggle('off',!(g&&g.length===2&&g!=='no'));$('s6').disabled=!g;$('s6').textContent=g==='no'?'Seguir sin grada':g?g==='*'?'Un poco de cada una':'Este es mi sitio':'Toca tu grada';telaEstadio(m||'rapido')}
const FON={blanca:[CO.r,CO.R],roja:[CO.w,CO.W],negra:[CO.r,CO.R]};
function telaFin(m){const f=FON[tema];fondo(rombos(f[0],f[1]));teje(m||'ola')}

/* ---------- Cámara, tejido y carné en la mano ---------- */
let tj=null,gv=[0,0],gm=[0,0],cog=null,ult=0,viento=1;
function camFin(){const saf=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sa'))||0;const h=innerHeight,a=62+saf,b=158,s=Math.min(ANCHO*.94/1000,(h-a-b)/1350);const cy=a+(h-a-b)/2;return[0,48-(cy-ALTO/2)/s,s]}
function empieza(){
 V=vida(ano,nombre);V.g=grada;V.id=(sel.length?sel:candidatos(ano).slice(0,3).map(x=>x[0])).slice();buf=bufanda(V);carasV=cara(V);fichero=null;
 if(!tela)return acaba();
 tela.cara(carasV);tela.bufanda(buf);const e=tela.est;e.escena=true;e.giro=[0,0];gv=[0,0];gm=[0,0];e.fila=0;viento=.12;telaFin('ya');muestra(4);$('agujas').hidden=false;
 if(QUIETO)return acaba();
 tj={t:0,dur:Math.max(3.4,Math.min(8.4,2+buf.filas*.036)),fase:0,ev:''};
}
function acaba(){tj=null;if(tela){const e=tela.est;e.fila=buf.filas+1;e.cam=camFin();e.escena=true;viento=1}muestra(5);resultado()}
const sua=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
function tejiendo(dt){const e=tela.est,z=(ANCHO*1.02)/buf.ancho;tj.t+=dt;
 if(tj.fase===0){const k=Math.min(1,tj.t/tj.dur);e.fila=k*buf.filas;const nd=tela.nodo()[Math.min(44,Math.round(k*44))],y=buf.y+nd.y;tj.y=tj.y===undefined?y:tj.y+(y-tj.y)*Math.min(1,dt*14);e.cam=[buf.x+nd.x*.6,tj.y-ALTO*.07/z,z];const py=ALTO/2+(y-e.cam[1])*z/(1-(nd.z+10)/2600);const q=buf.anos.find(x=>e.fila<x[2])||[HOY];if(q.length===1){const m=e.fila<buf.conE?nomG(V.g):'Casta y coraje';if(tj.ano!==m){tj.ano=m;$('mAno').textContent=HOY;$('mTxt').textContent=m==='Por todo el estadio'||m==='Casta y coraje'?m:'Tu sitio: '+m}}else
  if(tj.ano!==q[0]){tj.ano=q[0];$('mAno').textContent=q[0];const t=V.t.filter(x=>x[0]===q[0]),f=V.f.filter(x=>x[0]===q[0]);const tx=t.length?t.map(x=>x[3])[t.length>1?0:0]+(t.length>1?` y ${pl(t.length-1,'título','títulos')} más`:''):V.d.includes(q[0])?'Descenso a Segunda':A.includes(q[0])?'De vuelta a Primera':f.length?f[0][1]:q[0]===1958?'Se inaugura el Sánchez-Pizjuán':'';if(tx)tj.ta=tj.t;if(tx||tj.t-(tj.ta||0)>.7)$('mTxt').textContent=tx||(q[0]>V.s[0]&&q[0]<V.s[1]&&V.anos>3?`${q[0]-V.s[0]} ${q[0]-V.s[0]===1?'año':'años'} sin título`:'')}
  $('agujas').style.transform=`translateY(${(py-ALTO*.56).toFixed(1)}px) translateX(${Math.sin(tj.t*9)*16}px) rotate(${Math.sin(tj.t*9)*2.2}deg)`;if(k>=1){$('agujas').hidden=true;tj.fase=1;tj.t=0;tj.c0=e.cam.slice();viento=1;$('mTxt').textContent=V.apodo;e.fila=buf.filas+1}}
 else{const k=sua(Math.min(1,tj.t/1.7)),f=camFin(),lz=Math.exp(Math.log(tj.c0[2])*(1-k)+Math.log(f[2])*k),kk=(1/lz-1/tj.c0[2])/(1/f[2]-1/tj.c0[2]);e.cam=[tj.c0[0]+(f[0]-tj.c0[0])*kk,tj.c0[1]+(f[1]-tj.c0[1])*kk,lz];e.giro[0]=Math.sin(k*3.1416)*-.42;e.giro[1]=Math.sin(k*3.1416)*.14;if(tj.t>1.7){gv=[0,0];acaba()}}
}
let lsy=0,acum=0,lento=0,tope=3e6;
function cuadro(ms){requestAnimationFrame(cuadro);const dt=Math.min(.05,(ms-ult)/1000||.016);ult=ms;if(document.hidden)return;
 if(paso===3){const vy=scrollY-lsy;lsy=scrollY;camis.forEach((o,i)=>{o.v+=(-o.a*46*o.m-o.v*2.1)*dt+Math.max(-6,Math.min(6,vy*.09))*(i%2?1:-1)*.6+Math.sin(ms*.001*o.m+i)*.05;o.a+=o.v*dt*6;o.b.style.transform=`rotate(${o.a.toFixed(2)}deg)`})}
 if(!tela||foto)return;lento=ms&&dt>.026?lento+1:Math.max(0,lento-1);if(lento>45&&tope>9e5){lento=0;tope*=.6;mide()}      // si el móvil va justo, menos resolución
if(paso===5&&scrollY>ALTO)return;const e=tela.est;e.t+=dt;e.celda+=(celdaMeta-e.celda)*Math.min(1,dt*9);e.dedo[2]+=((cog&&paso!==5?1:0)-e.dedo[2])*Math.min(1,dt*8);e.pliegue=QUIETO?.4:1;
 if(tj)tejiendo(dt);
 if(e.escena){if(paso===5){e.cam=camFin();let ag=0;if(!cog){for(const i of[0,1]){const meta=i?0:gm[0]+(QUIETO?0:Math.sin(e.t*.8)*.05);gv[i]+=((meta-e.giro[i])*34-gv[i]*6.5)*dt;e.giro[i]+=gv[i]*dt}}ag=gv[0]}
  acum=Math.min(acum+dt,.05);while(acum>=1/60){tela.fisica(e.t,cog&&paso===5?-cog.vx*.10:-gv[0]*.055,QUIETO?0:viento);acum-=1/60}if(cog)cog.vx*=.8}
 tela.pinta($('gl').width,$('gl').height,e.celda*DPR);
}
function mide(){const c=$('gl');ANCHO=c.clientWidth;ALTO=c.clientHeight;DPR=Math.min(2.5,devicePixelRatio||1);if(ANCHO*ALTO*DPR*DPR>tope)DPR=Math.sqrt(tope/(ANCHO*ALTO));const w=Math.round(ANCHO*DPR),h=Math.round(ALTO*DPR);if(c.width!==w||c.height!==h){c.width=w;c.height=h}if(tela)tela.est.dpr=DPR}

/* dedo sobre la tela */
const cv=$('gl');
cv.addEventListener('pointerdown',ev=>{if(!tela||paso===4)return;cog={x:ev.clientX,y:ev.clientY,x0:ev.clientX,y0:ev.clientY,t:performance.now(),vx:0,a:ano};cv.setPointerCapture(ev.pointerId);tela.est.dedo[0]=ev.clientX-ANCHO/2;tela.est.dedo[1]=ev.clientY-ALTO/2;if(paso===6){const z=toca(ev.clientX,ev.clientY);if(z)ponGrada(z)}if(paso!==5)tela.onda(ev.clientX-ANCHO/2,ev.clientY-ALTO/2)});
cv.addEventListener('pointermove',ev=>{if(!cog)return;const dx=ev.clientX-cog.x,dy=ev.clientY-cog.y;cog.x=ev.clientX;cog.y=ev.clientY;const e=tela.est;e.dedo[0]=ev.clientX-ANCHO/2;e.dedo[1]=ev.clientY-ALTO/2;
 if(paso===1){const a=Math.max(MIN,Math.min(HOY,cog.a+Math.round((cog.x-cog.x0)/9)));if(a!==ano)ponAno(a)}
 if(paso===5){e.giro[0]+=dx*.0085;e.giro[1]=Math.max(-.5,Math.min(.5,e.giro[1]-dy*.004));cog.vx=cog.vx*.6+dx*.4;gv=[cog.vx*.5,0]}});
const suelta=()=>{if(!cog)return;if(paso===5){const e=tela.est,q=Math.hypot(cog.x-cog.x0,cog.y-cog.y0)<8&&performance.now()-cog.t<350;gm[0]=q?gm[0]+Math.PI:Math.round((e.giro[0]+gv[0]*.16)/Math.PI)*Math.PI;$('gira').hidden=true}cog=null};
cv.addEventListener('pointerup',suelta);cv.addEventListener('pointercancel',suelta);

/* ---------- Imagen para compartir ---------- */
function plana(){const W=1080,H=1350,k=document.createElement('canvas');k.width=W;k.height=H;const c=k.getContext('2d');       // sin WebGL: versión dibujada
 c.fillStyle=`rgb(${FON[tema][0].slice(0,3)})`;c.fillRect(0,0,W,H);c.save();c.translate(54,14);c.scale(.972,.972);c.save();c.beginPath();c.roundRect(0,0,1000,1250,46);c.clip();c.drawImage(carasV.cara,0,0,1000,1250);c.restore();
 const w=buf.ancho/40,h=buf.largo/buf.filas,x0=500+buf.x-buf.ancho/2;for(let y=0;y<buf.filas;y++)for(let x=0;x<40;x++){const i=(y*40+x)*4,q=[...buf.px.slice(i,i+3)];c.fillStyle=`rgb(${q})`;c.fillRect(x0+x*w,y*h,w+.5,h+.5)}c.drawImage(buf.fina,x0,(buf.filas-buf.fina.height/3)*h,buf.ancho,buf.fina.height/3*h);for(let i=0;i<22;i++){c.fillStyle=i%2?'#c8101e':'#f6f4f0';c.fillRect(x0+(i+.13)*buf.ancho/22,buf.largo,buf.ancho/22*.74,64)}c.restore();return k}
function retrata(){return new Promise(ok=>{let k;if(!tela)k=plana();else{const g=$('gl'),e=tela.est,g0=e.giro,c0=e.cam,w0=g.width,h0=g.height,n=tela.nodo().map(a=>({...a})),ce=tela.nodo();foto=1;e.giro=[0,0];
  ce.forEach((a,j)=>{const v=j/44;a.x=9*Math.sin(v*4.2)*v;a.z=10+13*v*(1+Math.sin(v*9.5));a.y=j*buf.largo/44*.997});g.width=1080;g.height=1350;const d0=e.dpr,o0=e.ondas;e.ondas=o0.map(()=>[0,0,-9]);const de=e.dedo,t0=e.t;e.dedo=[0,0,0];e.dpr=1;e.t=t0+9;e.cam=[0,46,.94];tela.pinta(1080,1350,15);k=document.createElement('canvas');k.width=1080;k.height=1350;k.getContext('2d').drawImage(g,0,0);
  e.ondas=o0;e.dedo=de;e.t=t0;e.dpr=d0;e.giro=g0;e.cam=c0;g.width=w0;g.height=h0;ce.forEach((a,j)=>Object.assign(a,n[j]));tela.pinta(w0,h0,e.celda*DPR);foto=0}
  {const c=k.getContext('2d'),t='castaycorajesvq.github.io/App';c.font='600 31px '+BA;const w=c.measureText(t).width+52,x=1018-w,y=1258;c.save();c.shadowColor='#0008';c.shadowBlur=16;c.shadowOffsetY=6;c.fillStyle='#fbfaf8';c.fillRect(x,y,w,62);c.restore();c.strokeStyle='#c8101e90';c.lineWidth=2;c.setLineDash([7,5]);c.strokeRect(x+6,y+6,w-12,50);c.setLineDash([]);c.fillStyle='#17110f';c.textAlign='left';c.fillText(t,x+26,y+42)}   // etiqueta con la dirección
  if(window.__foto)window.__foto=k;k.toBlob(b=>{fichero=new File([b],'mi-vida-de-sevillista.png',{type:'image/png'});ok()},'image/png')})}
const quien=v=>v.n||deQ(v.a);
function resultado(){
 const v=V;$('gl').setAttribute('aria-label',`Carné de ${quien(v)}: ${v.apodo}. ${pl(v.t.length,'título','títulos')}, ${pl(v.anos,'año','años')} de sequía, ${pl(v.d.length,'descenso','descensos')}, ${pl(v.f.length,'final perdida','finales perdidas')} y ${v.aguante} puntos de aguante. ${nomG(v.g)?'Grada: '+nomG(v.g)+'. ':''}Ídolos: ${v.id.join(', ')}.`);
 document.querySelectorAll('.telas button').forEach(b=>b.setAttribute('aria-checked',b.dataset.t===tema));
 const l=[...v.t.map(x=>[x[0],x[3],'t']),...v.f.map(x=>[x[0],x[1],'']),...v.d.map(x=>[x,'Descenso a Segunda','']),...A.filter(x=>x>=v.a).map(x=>[x,'Ascenso a Primera',''])];
 if(v.a<=1958)l.push([1958,'Se inaugura el Ramón Sánchez-Pizjuán','']);
 l.sort((x,y)=>x[0]-y[0]);$('linea').replaceChildren(...l.map(x=>{const li=document.createElement('li'),b=document.createElement('b'),d=document.createElement('div'),s=document.createElement('strong'),m=document.createElement('small');li.className=x[2];b.textContent=x[0];s.textContent=x[1].replace(/(\d)-(\d)/g,'$1\u2060-\u2060$2');m.textContent=x[0]===v.a?'El año en que naciste':'El año que cumpliste '+(x[0]-v.a);d.append(s,m);li.append(b,d);return li}));
 if(!l.length){const li=document.createElement('li');li.style.display='block';li.textContent='Tu historia empieza ahora.';$('linea').append(li)}
 $('como').textContent=`Cuenta todo desde el año en que naciste. Tus ${v.aguante} puntos de aguante: ${v.anos} por tu sequía más larga, ${5*v.d.length} por descensos (5 cada uno) y ${3*v.f.length} por finales perdidas (3 cada una).`;
 if(reto){const r=reto,q=v.aguante-r.aguante,el=$('duelo');el.hidden=false;el.innerHTML='<p></p><table><thead><tr><th></th><th></th><th></th></tr></thead><tbody></tbody></table>';
  el.firstChild.textContent=q>0?'Has aguantado más: ganas el reto':q<0?(r.n||'Tu rival')+' ha aguantado más que tú':'Empate: habéis aguantado lo mismo';
  const h=el.querySelectorAll('thead th');h[1].textContent=v.n||'Tú';h[2].textContent=r.n||quinta(r.a);
  [['Años de sequía','anos'],['Descensos',x=>x.d.length],['Finales perdidas',x=>x.f.length],['Títulos',x=>x.t.length],['Puntos de aguante','aguante']].forEach(([n,k])=>{const g=x=>typeof k==='string'?x[k]:k(x),tr=el.querySelector('tbody').insertRow(),th=document.createElement('th');th.textContent=n;tr.append(th);[v,r].forEach((x,i)=>{const td=tr.insertCell();td.textContent=g(x);if(g(x)>g(i?v:r))td.className='g'})})}
 $('comp').textContent=puede()?'Compartir mi carné':'Publicar en X';$('gira').hidden=!tela;
 if(!tela){let i=$('sinGL');if(!i){i=document.createElement('img');i.id='sinGL';i.style.cssText='position:absolute;left:4%;width:92%;top:64px;max-height:calc(100dvh - 210px);object-fit:contain';$('p5').prepend(i)}i.alt=$('gl').getAttribute('aria-label');i.src=plana().toDataURL('image/jpeg',.9)}
 setTimeout(retrata,350);
}
const puede=()=>{try{return !!navigator.canShare&&navigator.canShare({files:[new File([''],'a.png',{type:'image/png'})]})}catch(e){return false}};
const enlace=()=>location.origin+location.pathname.replace(/index\.html$/,'')+'#r='+V.a+(V.n?'~'+encodeURIComponent(V.n):'');
const texto=()=>`${V.apodo}: ${pl(V.t.length,'título','títulos')}, ${pl(V.d.length,'descenso','descensos')} y ${pl(V.anos,'año','años')} de sequía. Esta es mi vida de sevillista. ¿Y la tuya?`;
const di=t=>{$('ok').textContent=t;if(t)$('ok').scrollIntoView({block:'center',behavior:'smooth'})};
const guarda=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(fichero);a.download=fichero.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
$('comp').onclick=async()=>{$('ok').textContent='';if(!fichero)return di('Preparando la imagen. Prueba otra vez.');
 if(puede()){try{await navigator.share({files:[fichero],text:texto()+' '+enlace()})}catch(e){if(e.name!=='AbortError')di('No se ha podido compartir. Prueba a guardar la imagen.')}}
 else{guarda();open('https://x.com/intent/tweet?text='+encodeURIComponent(texto())+'&url='+encodeURIComponent(enlace()),'_blank','noopener');di('Imagen descargada: adjúntala a la publicación.')}};
$('guar').onclick=async()=>{if(!fichero)return di('Preparando la imagen. Prueba otra vez.');
 if(puede()&&navigator.maxTouchPoints>1&&/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent)){try{await navigator.share({files:[fichero]})}catch(e){}}   // en iPhone, «Guardar imagen» está en el menú de compartir
 else{guarda();di('Imagen guardada.')}};
$('retar').onclick=async()=>{const t='Tengo '+V.aguante+' puntos de aguante sevillista. ¿Me ganas?';
 if(navigator.share){try{await navigator.share({text:t,url:enlace()})}catch(e){}}else{try{await navigator.clipboard.writeText(t+' '+enlace());di('Reto copiado. Pégalo donde quieras.')}catch(e){di(enlace())}}};
document.querySelectorAll('.telas button').forEach(b=>b.onclick=()=>{tema=b.dataset.t;fichero=null;carasV=cara(V);document.querySelectorAll('.telas button').forEach(x=>x.setAttribute('aria-checked',x===b));if(tela){tela.cara(carasV);telaFin('ola');gv[0]+=5;setTimeout(retrata,1900)}else resultado()});

const ir1=()=>{if(tela)tela.est.escena=false;tj=null;muestra(1);celdaMeta=Math.max(ANCHO/316,Math.min(ANCHO/70,ALTO/142));if(tela)tela.est.celda=celdaMeta;ponAno(ano,'ola')},ir2=()=>{if(tela)tela.est.escena=false;muestra(2);$('n').value=nombre;telaNombre('ola')},ir6=()=>{if(tela)tela.est.escena=false;muestra(6);celdaMeta=Math.max(2.3,ANCHO/316,ALTO/418);ponGrada(grada,'ola')},ir3=()=>{if(tela)tela.est.escena=false;celdaMeta=6;muestra(3);telaOscura();tiende()};
$('a').max=HOY;$('a').oninput=e=>ponAno(+e.target.value);$('menos').onclick=()=>ponAno(ano-1);$('mas').onclick=()=>ponAno(ano+1);
let anoId=0;$('s1').onclick=()=>{if(anoId!==ano){sel=[];extra=[];anoId=ano}ir2()};
$('n').oninput=e=>{nombre=e.target.value.trim().slice(0,12);telaNombre('rapido')};$('f2').onsubmit=e=>{e.preventDefault();$('n').blur();ir6()};
$('f3').onsubmit=e=>{e.preventDefault();const t=$('oi').value.trim().slice(0,14);if(!t)return $('oi').focus();const y=[...candidatos(ano).map(x=>x[0]),...extra].find(x=>x.toLowerCase()===t.toLowerCase())||t;if(!candidatos(ano).some(x=>x[0]===y)&&!extra.includes(y))extra.push(y);if(!sel.includes(y)&&sel.length<3)sel.push(y);$('oi').value='';$('oi').blur();tiende()};
document.querySelectorAll('#gr button').forEach(b=>b.onclick=()=>{const g=b.dataset.g;ponGrada(g==='*'||g==='no'?g:g+nivel)});document.querySelectorAll('#nv button').forEach(b=>b.onclick=()=>{nivel=b.dataset.n;ponGrada(lad+nivel)});$('s6').onclick=ir3;
$('s3').onclick=empieza;$('saltar').onclick=acaba;$('otro').onclick=()=>{nombre='';sel=[];extra=[];grada=null;$('duelo').hidden=true;ir1()};
$('atras').onclick=()=>{if(paso<=1)location.href='../index.html#juegos';else if(paso===2)ir1();else if(paso===6)ir2();else if(paso===3)ir6();else ir3()};
addEventListener('resize',()=>{const h=ALTO,w=ANCHO;mide();if(w!==ANCHO||Math.abs(h-ALTO)>90){if(paso===1)ir1();if(paso===2)telaNombre('ya');if(paso===6)ir6()}});

(async()=>{
 try{await Promise.race([Promise.all([sello.decode().catch(()=>0),'24px "Jacquard 24"','700 50px "Barlow Condensed"','600 30px Barlow','500 30px Barlow'].map(f=>document.fonts.load(f,'Šuker 1978'))),new Promise(r=>setTimeout(r,2500))])}catch(e){}
 try{tela=window.Tela&&!/sinGL/.test(location.search)?Tela($('gl')):null}catch(e){console.warn(e);tela=null}
 mide();$('gl').addEventListener('webglcontextlost',()=>{location.reload()});
 if(modo!=='full'){muestra(0);$('cerrado').hidden=false;if(tela){fondo(rombos(CO.r,CO.R));teje('ya')}}          // en pruebas: solo con código de acceso
 else{if(tela){fondo(()=>CO.r);teje('ya')}if(reto)$('h1').textContent=(reto.n||'Alguien de '+deQ(reto.a))+' te reta. ¿En qué año naciste?';ir1();document.fonts.ready.then(()=>paso===2&&telaNombre('ya'))}
 requestAnimationFrame(cuadro);
})();
})();
