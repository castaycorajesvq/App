/* castaycorajesvq · Datos en directo (fuente: API pública de ESPN) */
(()=>{
const B='https://site.api.espn.com/apis';
const SVQ='243';
const COMPS=[{lg:'esp.1',name:'LaLiga'},{lg:'esp.copa_del_rey',name:'Copa del Rey'}];
const TZ='Europe/Madrid';
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fD=(d,o)=>d.toLocaleString('es-ES',Object.assign({timeZone:TZ},o));
const hm=d=>fD(d,{hour:'2-digit',minute:'2-digit'});
const ymd=d=>d.toLocaleDateString('sv-SE',{timeZone:TZ}).replace(/-/g,'');
const dayKey=d=>d.toLocaleDateString('sv-SE',{timeZone:TZ});
const ini=a=>{const w=String(a).replace(/\(.*?\)/g,'').trim().split(/\s+/).filter(x=>x&&!/^(CF|CD|UD|AD|RCD|SD|FC|CP)$/i.test(x));return (w.length>1?w.map(x=>x[0]).join(''):(w[0]||'')).slice(0,3).toUpperCase()};
const img=(u,a='')=>u?`<img src="${esc(u)}" alt="${esc(a)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.visibility='hidden'">`:(a?`<span class="ini" aria-label="${esc(a)}">${esc(ini(a))}</span>`:'');
const RADIO_MIN=30;
const radioOpen=e=>e.state==='in'||(e.state==='pre'&&+e.date-Date.now()<=RADIO_MIN*6e4);
const radioBtn=(e,live)=>e.state==='post'?'':radioOpen(e)?`<button class="go" type="button" data-act="radio">${PLAY}${live?'Escúchalo en directo':'Escúchalo en la radio'}</button>`:`<button class="go off" type="button" disabled>${PLAY}Radio disponible a las ${hm(new Date(+e.date-RADIO_MIN*6e4))}</button>`;
const PLAY='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';

async function get(url){
 const c=new AbortController(),t=setTimeout(()=>c.abort(),12000);
 try{const r=await fetch(url,{signal:c.signal,cache:'no-store'});if(!r.ok)throw new Error(r.status);return await r.json()}
 finally{clearTimeout(t)}
}
const S={standings:null,events:[],svq:[],at:null,err:null,view:null,timer:null,tick:null,loading:false,svqAt:0};

/* ---------- parseo ---------- */
const scoreOf=x=>{const s=x&&x.score;if(s==null||s==='')return null;const v=typeof s==='object'?(s.displayValue??s.value):s;const n=parseInt(v,10);return isNaN(n)?null:n};
const logoOf=t=>t?(t.logo||(t.logos&&t.logos[0]&&t.logos[0].href)||''):'';
function parseEv(e,comp){
 const c=(e.competitions||[])[0]||{};const cs=c.competitors||[];
 const side=k=>{const x=cs.find(z=>z.homeAway===k)||{};const t=x.team||{};return{id:String(t.id||''),name:t.shortDisplayName||t.displayName||t.name||'',full:t.displayName||'',abbr:t.abbreviation||'',logo:logoOf(t),score:scoreOf(x),pso:(x.shootoutScore??null),color:t.color?'#'+String(t.color).replace('#',''):'',alt:t.alternateColor?'#'+String(t.alternateColor).replace('#',''):''}};
 const st=(c.status||e.status||{});const ty=st.type||{};
 const det=(c.details||[]).filter(d=>d.scoringPlay).map(d=>({team:String((d.team||{}).id||''),min:(d.clock||{}).displayValue||'',who:((d.athletesInvolved||[])[0]||{}).displayName||'',og:!!d.ownGoal,pen:!!d.penaltyKick}));
 return{id:String(e.id),date:new Date(e.date||c.date),state:(ty.completed||/FINAL|FULL/i.test(ty.name||'')||/^(FT|AET)|FT-PEN/i.test(ty.shortDetail||ty.detail||'')||(ty.state==='in'&&Date.now()-new Date(e.date||c.date)>210*6e4))?'post':(ty.state||'pre'),done:!!ty.completed,detail:ty.shortDetail||ty.detail||'',clock:st.displayClock||'',period:st.period||0,home:side('home'),away:side('away'),venue:(c.venue||{}).fullName||'',city:((c.venue||{}).address||{}).city||'',comp:comp?comp.name:'LaLiga',lg:comp?comp.lg:'esp.1',goals:det};
}
const statOf=(e,...ns)=>{for(const n of ns){const s=(e.stats||[]).find(x=>x.name===n||x.type===n);if(s&&s.value!=null)return +s.value}return 0};
function parseStandings(j){
 const g=(j.children&&j.children[0])||j;const en=((g.standings||{}).entries)||[];
 const rows=en.map(e=>{const t=e.team||{};return{id:String(t.id),name:t.shortDisplayName||t.displayName,abbr:t.abbreviation,logo:logoOf(t),gp:statOf(e,'gamesPlayed'),w:statOf(e,'wins'),d:statOf(e,'ties','draws'),l:statOf(e,'losses'),gf:statOf(e,'pointsFor','goalsFor'),ga:statOf(e,'pointsAgainst','goalsAgainst'),pts:statOf(e,'points'),rank:statOf(e,'rank'),note:e.note?{c:e.note.color,t:e.note.description}:null}});
 rows.forEach(r=>r.gd=r.gf-r.ga);
 rows.sort((a,b)=>(a.rank&&b.rank)?a.rank-b.rank:(b.pts-a.pts||b.gd-a.gd||b.gf-a.gf));
 rows.forEach((r,i)=>r.pos=i+1);
 return{name:g.name||j.name||'LaLiga',rows};
}

/* ---------- carga ---------- */
const dayCache=new Map();
async function loadDay(d,today){
 const k=ymd(d),c=dayCache.get(k);
 const fresh=c&&(k<today?Date.now()-c.at<18e5:(k>today?Date.now()-c.at<6e5:false));
 if(fresh)return c.ev;
 const j=await get(`${B}/site/v2/sports/soccer/esp.1/scoreboard?dates=${k}`);
 const ev=(j.events||[]).map(e=>parseEv(e,COMPS[0]));dayCache.set(k,{ev,at:Date.now()});return ev;
}
async function loadCore(){
 const now=Date.now(),today=ymd(new Date(now)),days=[];
 for(let o=-4;o<=4;o++)days.push(new Date(now+o*864e5));
 const [st,...sb]=await Promise.allSettled([get(`${B}/v2/sports/soccer/esp.1/standings`),...days.map(d=>loadDay(d,today))]);
 if(st.status==='fulfilled'){S.standings=parseStandings(st.value);old.st=false}
 const ok=sb.filter(r=>r.status==='fulfilled');
 if(ok.length){const m=new Map();ok.forEach(r=>r.value.forEach(e=>m.set(e.id,e)));S.events=[...m.values()].sort((x,y)=>x.date-y.date);S.evOk=true;old.ev=false}
 if(st.status==='rejected'&&!ok.length)throw st.reason;
}
async function loadSvq(){
 const urls=[];COMPS.forEach(c=>{urls.push([c,`${B}/site/v2/sports/soccer/${c.lg}/teams/${SVQ}/schedule`]);urls.push([c,`${B}/site/v2/sports/soccer/${c.lg}/teams/${SVQ}/schedule?fixture=true`])});
 // marcador de Copa de ayer, hoy y mañana: recoge el partido aunque el calendario del equipo no lo traiga
 const cp=COMPS.find(c=>c.lg==='esp.copa_del_rey');if(cp)for(let o=-1;o<=1;o++)urls.push([cp,`${B}/site/v2/sports/soccer/${cp.lg}/scoreboard?dates=${ymd(new Date(Date.now()+o*864e5))}`]);
 const res=await Promise.allSettled(urls.map(([,u])=>get(u)));
 const map=new Map();
 const rank={pre:0,in:1,post:2};
 res.forEach((r,i)=>{if(r.status!=='fulfilled')return;(r.value.events||[]).forEach(e=>{const p=parseEv(e,urls[i][0]);if(!(p.home.id===SVQ||p.away.id===SVQ||/^sevilla/i.test(p.home.name+' '+p.home.full)||/^sevilla/i.test(p.away.name+' '+p.away.full)))return;const old=map.get(p.id);if(!old||(rank[p.state]??0)>(rank[old.state]??0))map.set(p.id,p)})});
 // si alguna petición falla, conserva los partidos que ya teníamos (con su tanda de penaltis)
 S.svq.forEach(o=>{const n=map.get(o.id);if(!n)map.set(o.id,o);else if(n.home.pso==null&&o.home.pso!=null){n.home.pso=o.home.pso;n.away.pso=o.away.pso}});
 // los partidos de liga del marcador en vivo mandan sobre el calendario
 S.events.forEach(e=>{if(e.home.id===SVQ||e.away.id===SVQ)map.set(e.id,e)});
 if(map.size)S.svq=[...map.values()].sort((x,y)=>x.date-y.date);
 S.svqAt=Date.now();if(res.some(r=>r.status==='fulfilled'&&(r.value.events||[]).length))old.sv=false;
}
/* copia de reserva: los últimos datos buenos, guardados en el móvil. Solo se usa si la fuente falla, y siempre con su hora.
   No se guarda con partidos en juego, y al recuperarla se quitan los que ya debieron empezar: nunca sale un directo viejo */
const CK='cycDatos1',old={st:false,ev:false,sv:false};let copia;
const leeCopia=()=>{if(copia!==undefined)return copia;copia=null;try{const c=JSON.parse(localStorage.getItem(CK)||'null');
 if(c&&c.at){const vale=l=>(l||[]).map(e=>Object.assign(e,{date:new Date(e.date)})).filter(e=>e.state==='post'||(e.state==='pre'&&+e.date>Date.now()));
  copia={at:new Date(c.at),st:c.st,ev:vale(c.ev),sv:vale(c.sv),jn:c.jn,jr:vale(c.jr)}}}catch(e){}return copia};
function guardaCopia(){
 if(!S.standings||!S.evOk||!S.svq.length||old.st||old.ev||old.sv||anyLive())return;
 const r=J.rounds.get(J.n0),jr=r&&r.ev.every(e=>e.state!=='in')?r.ev:null,a=leeCopia();
 try{localStorage.setItem(CK,JSON.stringify({at:Date.now(),st:S.standings,ev:S.events,sv:S.svq,jn:jr?J.n0:a&&a.jn,jr:jr||(a&&a.jr)}))}catch(e){}
}
function usaCopia(){
 const c=leeCopia();if(!c)return;
 if(!S.standings&&c.st){S.standings=c.st;old.st=true}
 if(!S.evOk&&!S.events.length&&c.ev.length){S.events=c.ev;old.ev=true}
 if(!S.svq.length&&c.sv.length){S.svq=c.sv;old.sv=true}
}
function avisaCopia(){
 const el=$('viejo'),v=old.st||old.ev||old.sv||old.jr,at=v&&copia?copia.at:null;el.hidden=!at;
 if(at)el.firstElementChild.textContent=`Datos ${dayKey(at)===dayKey(new Date())?'de las '+hm(at):'del '+fD(at,{day:'numeric',month:'long'})+' a las '+hm(at)}`;
}
async function refresh(force){
 if(S.loading)return;S.loading=true;
 try{await loadCore();if(force||S.view==='sevilla'||!S.svq.length||Date.now()-S.svqAt>6e5||old.sv||anyLive())await loadSvq();S.err=null;S.at=new Date()}
 catch(e){S.err=e}
 usaCopia();S.loading=false;render();schedule();guardaCopia();fillCopaBadges();fillPens();
}
const anyLive=()=>S.events.some(e=>e.state==='in')||S.svq.some(e=>e.state==='in');
function schedule(){clearTimeout(S.timer);if(!S.view||document.hidden)return;S.timer=setTimeout(refresh,anyLive()?30000:300000)}   // escondida no se consulta nada
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(S.timer);return}if(S.view&&S.at){if(Date.now()-S.at>25000)refresh();else schedule()}});

/* ---------- clasificación en vivo ---------- */
function liveTable(){
 if(!S.standings)return null;
 const rows=S.standings.rows.map(r=>Object.assign({},r,{live:null,off:r.pos}));
 const by=Object.fromEntries(rows.map(r=>[r.id,r]));
 S.events.filter(e=>e.state==='in'&&e.home.score!=null).forEach(e=>{
  const h=by[e.home.id],a=by[e.away.id];if(!h||!a)return;
  const hs=e.home.score,as=e.away.score;
  [[h,hs,as,a],[a,as,hs,h]].forEach(([t,f,c,o])=>{t.gp++;t.gf+=f;t.ga+=c;t.gd=t.gf-t.ga;if(f>c){t.w++;t.pts+=3}else if(f===c){t.d++;t.pts+=1}else t.l++;t.live={f,c,vs:o.abbr||o.name,min:e.clock||e.detail}});
 });
 rows.sort((a,b)=>b.pts-a.pts||b.gd-a.gd||b.gf-a.gf||a.off-b.off);
 rows.forEach((r,i)=>r.pos=i+1);
 return rows;
}
function renderTabla(){
 const el=$('d-clasificacion');
 if(!S.standings){el.innerHTML=S.err||S.at?errBox():skel(10);return}
 const rows=liveTable(),live=rows.some(r=>r.live);
 const notes=[...new Map(rows.filter(r=>r.note).map(r=>[r.note.t,r.note.c])).entries()];
 el.innerHTML=`<div class="dhead"><b>${esc(S.standings.name.replace(/^\d{4}-\d{2}\s*/,'')||'LaLiga')}</b>${live?'<span class="live">EN DIRECTO</span>':(old.st?'':`<span>Actualizado ${S.at?hm(S.at):''}</span>`)}</div>
 <div class="tb"><div class="th"><span>#</span><span></span><span>Equipo</span><span>PJ</span><span>DG</span><span>Pts</span></div>
 ${rows.map(r=>{const fl=flagOf({name:r.name,full:r.name}),c=fl.find(x=>!/^#?fff(fff)?$/i.test(x))||fl[0],sv=r.id===SVQ;
  const mv=r.live&&r.pos!==r.off?`<em class="${r.pos<r.off?'up':'dn'}">${r.pos<r.off?'▲':'▼'}${Math.abs(r.off-r.pos)}</em>`:'';
  return `<div class="tr ${sv?'svq':'tap'} ${r.live?'lv':''}" style="--c:${esc(c)};--fl:${esc(flagCss(fl))};--z:${r.note?esc(r.note.c):'transparent'}" ${sv?'':`data-team="${esc(r.id)}" tabindex="0" role="button" aria-label="Historial del Sevilla contra ${esc(r.name)}"`}>
  <span class="ps">${r.pos}</span><span class="cr2">${img(r.logo,r.name)}</span>
  <span class="nm"><b>${esc(abbrOf(r))}</b>${r.live?`<small>${r.live.f}-${r.live.c} ${esc(r.live.min)}</small>`:''}${mv}</span>
  <span class="nu">${r.gp}</span><span class="nu">${r.gd>0?'+':''}${r.gd}</span><span class="pt">${r.pts}</span></div>`}).join('')}</div>
 ${notes.length?`<div class="legend">${notes.map(([t,c])=>`<span><i style="background:${esc(c)}"></i>${esc(t)}</span>`).join('')}</div>`:''}
 ${live?'<p class="legend">Clasificación provisional con los marcadores en juego.</p>':''}`;
}

/* ---------- jornada ---------- */
function clustersOf(ev){const cl=[];let cur=null,seen=null;
 ev.forEach(e=>{if(!cur||seen.has(e.home.id)||seen.has(e.away.id)){cur=[];seen=new Set();cl.push(cur)}cur.push(e);seen.add(e.home.id);seen.add(e.away.id)});return cl}
function pickCurrent(cl){
 const now=Date.now(),first=c=>+c[0].date,last=c=>+c[c.length-1].date+2*36e5;
 const live=cl.find(c=>c.some(e=>e.state==='in'));if(live)return live;
 const on=cl.find(c=>now>=first(c)&&now<=last(c));if(on)return on;
 const past=cl.filter(c=>last(c)<now).pop(),next=cl.find(c=>first(c)>now);
 // la jornada terminada se mantiene hasta el final del día de su último partido; al día siguiente, la próxima
 if(past&&next){const d=new Date(+past[past.length-1].date);const eod=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1);return now<+eod?past:next}
 return past||next||cl[cl.length-1];
}
function roundNo(c){
 if(!S.standings||!c)return 0;const gp=Object.fromEntries(S.standings.rows.map(r=>[r.id,r.gp])),cnt={};
 c.forEach(e=>[e.home.id,e.away.id].forEach(id=>{if(gp[id]==null)return;const n=gp[id]+(e.state==='post'?0:1);cnt[n]=(cnt[n]||0)+1}));
 const best=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];return best?+best[0]:0;
}

/* Jornada completa por número (TheSportsDB) + directo, escudos y goles (ESPN) */
const TSDB='https://www.thesportsdb.com/api/v1/json/123',LEAGUE=4335;
const J={n:0,n0:0,busy:false,focus:false,rounds:new Map(),fail:false};
const season=d=>{const y=+fD(d,{year:'numeric'}),m=+d.toLocaleString('en-US',{timeZone:TZ,month:'numeric'});return m>=7?`${y}-${y+1}`:`${y-1}-${y}`};
const STOP=new Set(['de','la','el','real','club','cf','fc','ud','cd','sd','rc','rcd','ca','deportivo','sociedad_','balompie']);
const toks=n=>String(n||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(t=>t.length>2&&!STOP.has(t));
const sim=(a,b)=>{const A=toks(a),B=toks(b);if(!A.length||!B.length)return 0;let n=0;A.forEach(t=>{if(B.some(u=>u===t||(t.length>4&&u.length>4&&(u.startsWith(t)||t.startsWith(u)))))n++});return n/Math.max(A.length,B.length)};
const tsState=s=>{s=String(s||'').toUpperCase();if(/^(FT|AET|PEN|AP|MATCH FINISHED|FINISHED)/.test(s))return'post';if(!s||/^(NS|NOT STARTED|TBD|PST|POSTPONED|CANC)/.test(s))return'pre';return'in'};
function tsEv(e){
 const d=e.strTimestamp?new Date(e.strTimestamp.replace(/Z?$/,'Z')):new Date((e.dateEvent||'')+'T'+(e.strTime||'00:00:00')+'Z');
 const st=tsState(e.strStatus),sc=v=>v==null||v===''?null:+v;
 const badge=u=>u?u+'/small':'';
 return{id:'t'+e.idEvent,date:d,state:st,done:st==='post',detail:e.strStatus||'',clock:st==='in'?(e.strProgress||e.strStatus||''):'',home:{id:'',name:e.strHomeTeam,full:e.strHomeTeam,abbr:'',logo:badge(e.strHomeTeamBadge),score:sc(e.intHomeScore)},away:{id:'',name:e.strAwayTeam,full:e.strAwayTeam,abbr:'',logo:badge(e.strAwayTeamBadge),score:sc(e.intAwayScore)},venue:e.strVenue||'',comp:'LaLiga',lg:'esp.1',goals:[],video:e.strVideo||'',postponed:/yes/i.test(e.strPostponed||'')};
}
async function rondaEspn(n){
 const l=ligaSvq(),e=l.find(x=>x.state==='in')||l.find(x=>x.state==='pre')||l[l.length-1];if(!e||roundNo([e])!==n)throw 0;
 const today=ymd(new Date()),q=await Promise.allSettled([-3,-2,-1,0,1,2,3].map(o=>loadDay(new Date(+e.date+o*864e5),today))),v=new Set(),ev=[];
 q.flatMap(x=>x.status==='fulfilled'?x.value:[]).sort((a,b)=>Math.abs(a.date-e.date)-Math.abs(b.date-e.date)).forEach(x=>{if(v.has(x.home.id)||v.has(x.away.id))return;v.add(x.home.id);v.add(x.away.id);ev.push(x)});
 if(ev.length<8)throw 0;J.rounds.set(n,{ev,at:Date.now()});return ev;
}
async function loadRound(n){
 const c=J.rounds.get(n);
 if(c&&Date.now()-c.at<(c.ev.every(e=>e.state==='post')?36e5:12e4))return c.ev;
 let j;try{j=await get(`${TSDB}/eventsround.php?id=${LEAGUE}&r=${n}&s=${season(new Date())}`)}catch(e){if(c)throw e;return rondaEspn(n)}
 const ev=(j.events||[]).map(tsEv);
 // días reales de ESPN para esos partidos (marcador en vivo, escudos, goles)
 const now=Date.now(),today=ymd(new Date(now)),days=[...new Set(ev.filter(e=>Math.abs(+e.date-now)<200*864e5).map(e=>ymd(e.date)))];
 await Promise.allSettled(days.map(k=>loadDay(new Date(k.slice(0,4)+'-'+k.slice(4,6)+'-'+k.slice(6)+'T12:00:00Z'),today)));
 J.rounds.set(n,{ev,at:Date.now()});return ev;
}
function espnPool(){const m=new Map();dayCache.forEach(c=>c.ev.forEach(e=>m.set(e.id,e)));return [...m.values()]}
function merged(n){
 const c=J.rounds.get(n);if(!c)return null;
 const pool=espnPool(),used=new Set();
 return c.ev.map(t=>{let best=null,bs=0;pool.forEach(e=>{if(used.has(e.id))return;const s1=sim(t.home.name,e.home.full||e.home.name)+sim(t.home.name,e.home.name),s2=sim(t.away.name,e.away.full||e.away.name)+sim(t.away.name,e.away.name);if(s1>0&&s2>0&&s1+s2>bs){bs=s1+s2;best=e}});
  if(best){used.add(best.id);return Object.assign({},best,{video:t.video})}return t}).sort((a,b)=>a.date-b.date);
}
/* Parones (Navidad, selecciones, verano): sin partidos cerca, la jornada sale de la tabla (la siguiente a los partidos que lleva
   la mayoría; así no engañan los aplazados ni los adelantados) y, si tampoco hay tabla, del calendario del Sevilla */
const ligaSvq=()=>S.svq.filter(e=>e.lg==='esp.1').sort((a,b)=>a.date-b.date);
function rondaSinPartidos(){
 if(S.standings&&S.standings.rows.length){
  const c={};S.standings.rows.forEach(t=>c[t.gp]=(c[t.gp]||0)+1);const g=+Object.entries(c).sort((a,b)=>b[1]-a[1]||a[0]-b[0])[0][0];
  if(g<38)return g+1;const m=+new Date().toLocaleString('en-US',{timeZone:TZ,month:'numeric'});return m>=7?1:38;   // en verano, la primera de la temporada nueva
 }
 const l=ligaSvq();if(!l.length)return 0;const i=l.findIndex(e=>e.state!=='post');return Math.min(38,i<0?l.length:i+1);
}
function currentRound(){
 const today=new Date().toDateString();if(J.n0&&J.n0d!==today){if(J.n===J.n0)J.n=0;J.n0=0}
 if(J.n0)return J.n0;
 const ev=S.events||[];if(!S.standings&&!S.svq.length)return 0;
 // 1) partido en juego → su jornada; 2) jornada con partidos terminados hoy → esa;
 // 3) si no, la jornada del primer partido pendiente (contada desde ese partido, sin mezclar con la anterior)
 const live=ev.filter(e=>e.state==='in');
 const todayPost=ev.filter(e=>e.state==='post'&&new Date(+e.date).toDateString()===today);
 const pre=ev.filter(e=>e.state==='pre'&&+e.date>Date.now()-3*36e5).sort((x,y)=>x.date-y.date);
 let n=0;
 if(live.length)n=roundNo(live);
 else if(todayPost.length)n=roundNo(todayPost);
 else if(pre.length)n=roundNo(clustersOf(pre)[0]);
 if(!(n>=1&&n<=38)){const cl=ev.some(e=>e.state!=='post')?clustersOf(ev):[];if(cl.length)n=roundNo(pickCurrent(cl))}
 if(!(n>=1&&n<=38))n=rondaSinPartidos();
 if(n>=1&&n<=38){J.n0=n;J.n0d=today;if(!J.n)J.n=n}return J.n0;
}
async function goRound(n){
 J.busy=true;renderJornada();
 try{await loadRound(n);J.fail=false;if(n===J.n0){old.jr=false;guardaCopia()}}
 catch(e){const r=J.rounds.get(n),c=leeCopia();if(r)r.at=Date.now();else if(c&&c.jn===n&&c.jr.length){J.rounds.set(n,{ev:c.jr,at:Date.now()});old.jr=true}else J.fail=true}
 J.busy=false;renderJornada();avisaCopia();
}
const status=e=>e.state==='in'?(e.detail&&/HT|Desc|Half/i.test(e.detail)?'Descanso':(e.clock||e.detail||'En juego')):e.state==='post'?'Final':hm(e.date);
const goalsLine=(e,id)=>e.goals.filter(g=>g.team===id).map(g=>`${esc(g.who.split(' ').slice(-1)[0])} ${esc(g.min)}${g.pen?' (p)':''}${g.og?' (pp)':''}`).join(', ');
const KIT=[['sevilla','#d10a11','#ffffff'],['betis','#0bb363','#ffffff'],['atletico','#cb3524','#262e61'],['real madrid','#f4f4f4','#febe10'],['madrid','#f4f4f4','#febe10'],['barcelona','#a50044','#004d98'],['valencia','#f2f2f2','#ee3524'],['athletic','#ee2523','#ffffff'],['sociedad','#0067b1','#ffffff'],['villarreal','#ffe667','#005187'],['celta','#8ac3ee','#ffffff'],['getafe','#005999','#ffffff'],['osasuna','#d91a21','#0a346f'],['espanyol','#007fc8','#ffffff'],['mallorca','#e20613','#000000'],['alaves','#0761af','#ffffff'],['rayo','#ffffff','#e53027'],['levante','#b4053f','#005c9e'],['elche','#05642c','#ffffff'],['oviedo','#0033a0','#ffffff'],['girona','#cd2534','#ffffff'],['racing','#00a650','#ffffff'],['malaga','#0f75bc','#ffffff'],['coruna','#0055a4','#ffffff'],['deportivo','#0055a4','#ffffff'],['palmas','#ffe400','#0055a4'],['valladolid','#921b88','#ffffff'],['leganes','#005ca9','#ffffff'],['granada','#c8102e','#ffffff'],['cadiz','#ffe500','#0045a7'],['almeria','#ee1119','#ffffff'],['eibar','#a50b31','#004a99']];
const FLAG=[['sevilla',['#ffffff','#d10a11']],['betis',['#0bb363','#ffffff','#0bb363']],['atletico',['#cb3524','#ffffff','#262e61']],['real madrid',['#ffffff','#00529f','#febe10']],['barcelona',['#004d98','#a50044']],['valencia',['#ffffff','#111111','#ee3524']],['athletic',['#ee2523','#ffffff']],['sociedad',['#0067b1','#ffffff']],['villarreal',['#ffe667','#005187']],['celta',['#8ac3ee','#ffffff']],['getafe',['#005999','#ffffff']],['osasuna',['#d91a21','#0a346f']],['espanyol',['#007fc8','#ffffff']],['mallorca',['#e20613','#111111','#ffd200']],['alaves',['#0761af','#ffffff']],['rayo',['#ffffff','#e53027']],['levante',['#b4053f','#005c9e']],['elche',['#05642c','#ffffff']],['oviedo',['#0033a0','#ffffff']],['girona',['#cd2534','#ffffff']],['racing',['#00a650','#ffffff']],['malaga',['#0f75bc','#ffffff']],['coruna',['#0055a4','#ffffff']],['deportivo',['#0055a4','#ffffff']],['palmas',['#ffe400','#0055a4']],['valladolid',['#921b88','#ffffff']],['leganes',['#005ca9','#ffffff']],['granada',['#c8102e','#ffffff']],['cadiz',['#ffe500','#0045a7']],['almeria',['#ee1119','#ffffff']],['eibar',['#a50b31','#004a99']]];
function flagOf(t){const n=toks(t.full||t.name).join(' ')||String(t.name||'').toLowerCase();const f=FLAG.find(([q])=>n.includes(q));if(f)return f[1];const c=teamColor(t);return [c,'#ffffff']}
function flagCss(cs){const n=cs.length,st=100/n;return `linear-gradient(115deg,${cs.map((c,i)=>`${c} ${(i*st).toFixed(1)}% ${((i+1)*st).toFixed(1)}%`).join(',')})`}
const kitOf=t=>{const n=toks(t.full||t.name).join(' ')||String(t.name||'').toLowerCase();const k=KIT.find(([q])=>n.includes(q));return k?[k[1],k[2]]:null};
const lum=h=>{h=String(h||'').replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const v=parseInt(h,16);if(isNaN(v))return .5;const f=x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4};return .2126*f(v>>16&255)+.7152*f(v>>8&255)+.0722*f(v&255)};
function teamColor(t){const k=kitOf(t);let c=t.color||(k&&k[0])||'#3a332d';if(/^#?(fff|ffffff|f4f4f4|f2f2f2)$/i.test(c)&&(t.alt||(k&&k[1])))c=t.alt&&!/^#?(fff|ffffff)$/i.test(t.alt)?t.alt:(k?k[1]:c);return c}
const abbrOf=t=>(t.abbr||toks(t.name)[0]||t.name||'').slice(0,3).toUpperCase();
function matchRow(e){
 const H=e.home,A=e.away,c1=teamColor(H),c2=teamColor(A),t1=lum(c1)>.45?'#140f0d':'#fff',t2=lum(c2)>.45?'#140f0d':'#fff';
 const svq=H.id===SVQ||A.id===SVQ||/^sevilla/i.test(H.name)||/^sevilla/i.test(A.name);
 const win=e.state==='post'&&H.score!=null?(H.score>A.score?'wh':H.score<A.score?'wa':'dr'):'';
 const mid=e.state==='pre'?`<div class="sc t">${hm(e.date)}</div><small>${fD(e.date,{weekday:'short'}).replace('.','')}</small>`:`<div class="sc">${H.score??0}<i>-</i>${A.score??0}</div><small>${esc(status(e))}${e.home.pso!=null&&e.away.pso!=null?` · PENALTIS ${e.home.pso}-${e.away.pso}`:''}</small>`;
 const gh=goalsLine(e,H.id),ga=goalsLine(e,A.id);
 return `<article class="mx ${e.state} ${win} ${svq?'svq':''}" ${svq&&e.state!=='pre'?`data-svq="${esc(e.id)}" data-day="${dayKey(e.date)}" role="button" tabindex="0" aria-label="Ver resumen del partido del Sevilla"`:''} style="--c1:${esc(c1)};--c2:${esc(c2)};--t1:${t1};--t2:${t2}">
 <div class="sd h">${H.logo?`<img class="wm" src="${esc(H.logo)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`:''}<span class="cr">${img(H.logo,H.name)}</span><b>${esc(abbrOf(H))}</b>${gh?`<em>${gh}</em>`:''}</div>
 <div class="md">${mid}${svq&&e.state==='post'?`<span class="rs">${PLAY}Resumen</span>`:''}</div>
 <div class="sd a">${A.logo?`<img class="wm" src="${esc(A.logo)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`:''}<span class="cr">${img(A.logo,A.name)}</span><b>${esc(abbrOf(A))}</b>${ga?`<em>${ga}</em>`:''}</div>
 </article>`;
}
function jHead(n,j,live){
 const a=j&&j[0]&&j[0].date,b=j&&j.length&&j[j.length-1].date;
 const rng=!j?'Cargando…':!j.length?'Sin fechas':`${fD(a,{day:'numeric',month:'short'}).replace('.','')} – ${fD(b,{day:'numeric',month:'short'}).replace('.','')}`;
 return `<div class="jnav" id="jnav"><button type="button" class="jb" data-j="-1" aria-label="Jornada anterior" ${n<=1?'disabled':''}>‹</button>
 <div class="jt"><b>${n?`Jornada ${n}`:'Jornada'}</b>
 <div class="jrow"><button type="button" class="jpill" data-act="cal" aria-label="Ver calendario del Sevilla"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg><span>${live?'<span class="live">EN DIRECTO</span>':rng}</span></button>${j&&n!==J.n0?'<button type="button" class="jh" data-j="0">Hoy</button>':''}</div></div>
 <button type="button" class="jb" data-j="1" aria-label="Jornada siguiente" ${n>=38?'disabled':''}>›</button></div>`}
function renderJornada(){
 const el=$('d-jornada');
 const n0=currentRound();
 if(!n0){el.innerHTML=S.err?errBox():(S.at?'<p class="msg">No se ha podido saber qué jornada se juega ahora.</p>':skel(6));return}
 if(!J.n)J.n=n0;
 const n=J.n,j=merged(n);
 if(!j){el.innerHTML=jHead(n,null)+(J.fail?'<div class="msg">No se ha podido cargar esta jornada.<br><button type="button" data-j="r">Reintentar</button></div>':skel(6));if(!J.busy&&!J.fail)goRound(n);return}
 if(!J.busy){const c=J.rounds.get(n);if(c&&Date.now()-c.at>(j.every(e=>e.state==='post')?36e5:12e4))goRound(n)}
 const live=j.some(e=>e.state==='in');
 const groups=new Map();j.forEach(e=>{const k=dayKey(e.date);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(e)});
 el.innerHTML=jHead(n,j,live)+(j.length?'':'<p class="msg">Los partidos de esta jornada todavía no están publicados.</p>')+[...groups.values()].map(g=>`<div class="jday"><b>${fD(g[0].date,{weekday:'long'})}</b><span>${fD(g[0].date,{day:'numeric'})}</span><small>${fD(g[0].date,{month:'long'})}</small></div>${g.map(matchRow).join('')}`).join('');
 if(J.slide){const d=J.slide;J.slide=0;el.querySelectorAll('.jday,.mx').forEach(x=>slideIn(x,d))}
 requestAnimationFrame(jSticky);
 if(J.focus&&!J.busy){J.focus=false;const m=el.querySelector('.mx.svq');requestAnimationFrame(()=>{if(m){const top=(document.getElementById('stabs').getBoundingClientRect().height||0)+(document.getElementById('jnav').offsetHeight||0);const y=m.getBoundingClientRect().top+scrollY-top-(innerHeight-top-150-m.offsetHeight)/2;window.scrollTo({top:Math.max(0,y),behavior:'smooth'})}else window.scrollTo({top:0,behavior:'smooth'})})}
}

/* ---------- Sevilla ---------- */
const svqSide=e=>e.home.id===SVQ?'home':'away';
const rival=e=>e.home.id===SVQ?e.away:e.home;
const us=e=>e.home.id===SVQ?e.home:e.away;
const res=e=>{if(e.state!=='post'||us(e).score==null)return null;const f=us(e).score,c=rival(e).score;return f>c?'W':f<c?'L':'D'};
const RES={W:'Victoria',D:'Empate',L:'Derrota'};
// tras tanda de penaltis: sello de victoria o derrota por penaltis
const penRes=e=>{const f=us(e).pso,c=rival(e).pso;return(res(e)==='D'&&f!=null&&c!=null&&f!==c)?(f>c?'W':'L'):null};
let sel=null;
function nextOrLive(){const l=S.svq.find(e=>e.state==='in');if(l)return l;return S.svq.find(e=>e.state==='pre'&&+e.date>Date.now()-3*36e5)}
function recentPost(){const now=Date.now();return S.svq.filter(e=>e.state==='post'&&+e.date<=now&&+e.date+26*36e5>now).sort((a,b)=>b.date-a.date)[0]}
function resultHero(e){const h=e.home,a=e.away,r=res(e);
 return `<div class="hero"><div class="k">Resultado final</div>
 <div class="vs"><div class="tm2">${img(h.logo,h.name)}${esc(h.name)}</div><div class="mid">${h.score??0}<span style="opacity:.5"> - </span>${a.score??0}<small>${esc(r?RES[r].toUpperCase():'FINAL')}${h.pso!=null&&a.pso!=null?` · PENALTIS ${h.pso}-${a.pso}`:''}</small></div><div class="tm2">${img(a.logo,a.name)}${esc(a.name)}</div></div>
 <div class="wh">${fD(e.date,{weekday:'long',day:'numeric',month:'long'})} · ${hm(e.date)}${e.venue?' · '+esc(e.venue):''}</div></div>`}
function heroHtml(){
 const rec=recentPost();if(rec&&!S.svq.some(e=>e.state==='in'))return resultHero(rec);
 const e=nextOrLive();
 if(!e){return `<div class="hero"><div class="k">Sevilla FC</div><p class="wh">No hay próximos partidos publicados todavía.</p></div>`}
 const live=e.state==='in',h=e.home,a=e.away;
 const mid=live?`${h.score??0}<span style="opacity:.5"> - </span>${a.score??0}<small>${esc(status(e))}</small>`:`VS<small>${esc(e.comp.toUpperCase())}</small>`;
 const evs=live?e.goals.map(g=>`<div>⚽ ${esc(g.min)} ${esc(g.who)}${g.pen?' (p)':''}${g.og?' (pp)':''} · ${g.team===h.id?esc(h.name):esc(a.name)}</div>`).join(''):'';
 const vq=e.venue||(h.full||h.name)+' estadio',vb=venueCache()[vq];
 return `<div class="hero hv" data-venue="${esc(vq)}"><div class="hbg${vb&&vb.u?' in':''}"${vb&&vb.u?` style="background-image:url('${esc(vb.u)}')"`:''}></div>${vb&&vb.f?credit(vb.f):''}<div class="k">${live?'<span class="live">EN DIRECTO</span>':'Próximo partido'}</div>${e.venue?`<div class="vnl"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>${esc(e.venue)}</div>`:''}
 <div class="vs"><div class="tm2">${img(h.logo,h.name)}${esc(h.name)}</div><div class="mid"${live?' data-act="stadium" role="button" tabindex="0" aria-label="Abrir modo estadio"':''}>${mid}</div><div class="tm2">${img(a.logo,a.name)}${esc(a.name)}</div></div>
 ${live?`<div class="ev">${evs}</div>`:''}
 <div class="mcard">${live?'':`<div class="cd" id="cd" data-t="${+e.date}"></div><div class="hl"></div>`}${infoHtml(e,live)}</div>
 ${radioBtn(e,live)}</div>`;
}
// bloque de día, hora y tiempo previsto
function infoHtml(e,live){
 const d=e.date,wd=fD(d,{weekday:'long'}).toUpperCase(),mo=fD(d,{month:'short'}).replace('.','').toUpperCase();
 const w=wxCache()[wxKey(e)];
 const cal='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>';
 const clk='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';
 return `<div class="info${live?' on':''}" data-wx="${esc(e.id)}">
  <div class="ib">${cal}<b>${d.getDate()} <i>${esc(mo)}</i></b><small>${esc(wd)}</small></div>
  <div class="ib">${clk}<b>${hm(d)}</b><small>${live?'<span class="lv">EN JUEGO</span>':'INICIO'}</small></div>
  <div class="ib wx">${w&&w.t!=null?wxHtml(w):wxNone()}</div>
 </div>`;
}
const wxNone=()=>'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+'<path d="M7 19h10a4.5 4.5 0 0 0 .5-9 6 6 0 0 0-11.6 1.8A3.6 3.6 0 0 0 7 19z"/>'+'</svg><b>—</b><small>SIN PREVISIÓN</small>';
// tiempo (Open-Meteo, sin clave)
const WK='cycWx1';
const wxCache=()=>{try{return JSON.parse(localStorage.getItem(WK)||'{}')}catch(_){return{}}};
const wxKey=e=>e.id+'@'+Math.floor(Date.now()/36e5);
const WXI={sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',pc:'<path d="M8 4.5v1.5M3.5 9H5M4.8 5.8l1 1M12.2 5.8l-1 1"/><path d="M5.6 11.5a3.5 3.5 0 0 1 6.4-2.6"/><path d="M7 20h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 20z"/>',cloud:'<path d="M7 19h10a4.5 4.5 0 0 0 .5-9 6 6 0 0 0-11.6 1.8A3.6 3.6 0 0 0 7 19z"/>',fog:'<path d="M7 14h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 14z"/><path d="M4 18h16M6 21h12"/>',rain:'<path d="M7 15h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 15z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/>',snow:'<path d="M7 15h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 15z"/><path d="M8 19h.01M12 21h.01M16 19h.01"/>',storm:'<path d="M7 14h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 14z"/><path d="M12.5 15l-2.5 4h3l-2 3"/>'};
const wxKind=(c,day)=>c===0||c===1?(day?'sun':'moon'):c===2?'pc':c===3?'cloud':c<=48?'fog':c<=67||(c>=80&&c<=82)?'rain':c<=77||c===85||c===86?'snow':'storm';
const WXT={sun:'Despejado',moon:'Despejado',pc:'Nubes y claros',cloud:'Nublado',fog:'Niebla',rain:'Lluvia',snow:'Nieve',storm:'Tormenta'};
const wxHtml=w=>{const k=wxKind(w.c,w.d);return `<svg class="ic wi ${k}" viewBox="0 0 24 24" role="img" aria-label="${WXT[k]}">${WXI[k]}</svg><b>${Math.round(w.t)}°</b><small>${WXT[k].toUpperCase()}${w.p>=30?` · ${w.p}%`:''}</small>`};
async function fillWeather(){
 const el=document.querySelector('.info[data-wx]');if(!el)return;
 const e=S.svq.find(x=>x.id===el.dataset.wx);if(!e)return;
 if(+e.date-Date.now()>15*864e5)return;
 const c=wxCache(),k=wxKey(e);if(c[k])return;
 try{
  const q=e.city||e.venue||(e.home.full||e.home.name);
  const g=await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&language=es&countryCode=ES`)).json();
  const r=(g.results||[])[0];if(!r)return;
  const f=await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${r.latitude}&longitude=${r.longitude}&hourly=temperature_2m,weather_code,precipitation_probability,is_day&timezone=UTC&forecast_days=16`)).json();
  const ts=(f.hourly&&f.hourly.time)||[];if(!ts.length)return;
  const target=+e.date;let bi=0,bd=Infinity;ts.forEach((t,i)=>{const dd=Math.abs(Date.parse(t+'Z')-target);if(dd<bd){bd=dd;bi=i}});
  if(bd>2*36e5)return;
  const h=f.hourly;const w={t:h.temperature_2m[bi],c:h.weather_code[bi],p:(h.precipitation_probability||[])[bi]||0,d:!!(h.is_day||[])[bi]};
  const n={};n[k]=w;try{localStorage.setItem(WK,JSON.stringify(n))}catch(_){}
  const box=document.querySelector('.info[data-wx] .wx');if(box)box.innerHTML=wxHtml(w);
 }catch(_){}
}
const credit=f=>`<a class="hcr" href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f)}" target="_blank" rel="noopener">Foto: Wikimedia Commons</a>`;
const VK='cycVenue2';
const venueCache=()=>{try{return JSON.parse(localStorage.getItem(VK)||'{}')}catch(_){return{}}};
// fotos de estadios de la galería de LaLiga (laliga.com/multimedia/los-estadios-de-la-liga-bbva-en-imagenes)
const LLS=[[/anoeta|reale arena/i,'09132508estadio-anoeta'],[/madrigal|cer[aá]mica/i,'09132510estadio-el-madrigal'],[/villamar/i,'09132512estadio-benito-villamar--n'],[/gran canaria/i,'09132514estadio-gran-canaria'],[/molin/i,'09132517estadio-el-molin--n'],[/rosaleda/i,'09132519estadio-la-rosaleda'],[/mestalla/i,'09132521estadio-mestalla'],[/c[aá]rmenes/i,'09132523estadio-nuevo-los-c--rmenes'],[/pizju/i,'09132525estadio-ram--n-s--nchez-pizju--n'],[/rcde|cornell/i,'09132526estadio-rcde-estadium'],[/riazor/i,'09132528estadio-riazor'],[/mam[eé]s/i,'09132530estadio-san-mames'],[/bernab/i,'09132532estadio-santiago-bernabeu'],[/vallecas/i,'09132534estadio-vallecas'],[/ciutat de val/i,'09132538estadio-ciutat-de-valencia'],[/alfonso p/i,'09132538estadio-alfonso-p--rez'],[/bala[ií]dos|abanca/i,'09132539estadio-balaidos'],[/camp nou|spotify/i,'09132539estadio-camp-nou'],[/ipur/i,'09132539estadio-ipur--a']];
const LLB='https://assets.laliga.com/assets/201605/';
const loadImg=u=>new Promise(r=>{const im=new Image();im.onload=()=>r(im.naturalWidth>40?u:null);im.onerror=()=>r(null);im.src=u});
async function fillVenueBg(){
 const el=document.querySelector('.hero.hv');if(!el)return;const q=el.dataset.venue;if(!q)return;
 const c=venueCache();let v=c[q];
 if(!v){
  const m=LLS.find(([re])=>re.test(q));let u=null;
  if(m)for(const pre of ['900x700_','','140x79_']){u=await loadImg(LLB+pre+m[1]+'.jpg');if(u)break}
  if(u)v={u,src:'LaLiga'};
  else{
   try{
    const w=`https://es.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrsearch=${encodeURIComponent(q)}&gsrlimit=4&prop=pageimages&piprop=thumbnail|name&pithumbsize=1280&pilicense=free`;
    const j=await (await fetch(w)).json();
    const ps=Object.values((j.query&&j.query.pages)||{}).sort((a,b)=>a.index-b.index).filter(p=>p.thumbnail&&p.pageimage&&!/\.svg$/i.test(p.pageimage)&&!/escudo|logo|crest|badge/i.test(p.pageimage));
    v=ps[0]?{u:ps[0].thumbnail.source,f:ps[0].pageimage}:{};
   }catch(_){return}
  }
  c[q]=v;try{localStorage.setItem(VK,JSON.stringify(c))}catch(_){}
 }
 const cur=document.querySelector('.hero.hv'),bg=cur&&cur.querySelector('.hbg');
 if(!bg||!v||!v.u||bg.classList.contains('in'))return;
 if(!(await loadImg(v.u)))return;
 bg.style.backgroundImage=`url('${v.u}')`;requestAnimationFrame(()=>bg.classList.add('in'));
 if(v.f&&!cur.querySelector('.hcr'))cur.insertAdjacentHTML('afterbegin',credit(v.f));
}

let wasOpen=null;
const stOn=()=>{const o=document.getElementById('stadium');return o&&!o.hidden};
function stadium(){const e=S.svq.find(x=>x.state==='in');if(!e){const o=document.getElementById('stadium');if(o)o.hidden=true;return}
 let o=document.getElementById('stadium');
 if(!o){o=document.createElement('div');o.id='stadium';o.className='stadium';o.addEventListener('click',()=>{o.hidden=true});document.body.appendChild(o)}
 const h=e.home,a=e.away;
 o.innerHTML=`<div class="st-in"><div class="st-k">EN DIRECTO · ${esc(status(e))}</div><div class="st-sc">${h.score??0}<i>-</i>${a.score??0}</div><div class="st-tm">${esc(h.name)}<span>vs</span>${esc(a.name)}</div><div class="st-ev">${e.goals.map(g=>`<div>⚽ ${esc(g.min)} ${esc(g.who)}${g.pen?' (p)':''}${g.og?' (pp)':''}</div>`).join('')}</div><small>Toca para cerrar</small></div>`;
 o.hidden=false}
document.addEventListener('click',ev=>{if(ev.target.closest('[data-act=stadium]'))stadium()});
function cdTick(){if(stOn())stadium();const n=S.view==='sevilla'&&nextOrLive();if(n){const o=radioOpen(n);if(wasOpen!==null&&o!==wasOpen){wasOpen=o;renderSevilla();return}wasOpen=o}const el=$('cd');if(!el)return;let s=Math.max(0,Math.floor((+el.dataset.t-Date.now())/1000));const d=Math.floor(s/86400);s%=86400;const h=Math.floor(s/3600);s%=3600;const m=Math.floor(s/60),x=s%60;const p=n=>String(n).padStart(2,'0');el.innerHTML=[[p(d),d===1?'DÍA':'DÍAS'],[p(h),'HORAS'],[p(m),'MIN'],[p(x),'SEG']].map(([v,l])=>`<div><b>${v}</b><small>${l}</small></div>`).join('<i>:</i>')}
let ecgUser=null;
// el pulso se abre con el último partido a la vista
function focusEcg(){const go=()=>{const ecg=$('ecg');if(!ecg||!ecg.clientWidth)return;ecg.scrollLeft=ecgUser!=null?ecgUser:ecg.scrollWidth};go();requestAnimationFrame(go);setTimeout(go,350)}
function pulseHtml(){
 const pl=S.svq.filter(e=>res(e));
 if(!pl.length)return '';
 const n=pl.length,step=34,W=Math.max(n*step+40,340),H=160,y0=78;
 let d=`M0 ${y0} L20 ${y0}`,beats='',x=20;
 pl.forEach((e,i)=>{const pr=penRes(e),r=pr||res(e),gd=pr?1:Math.abs(us(e).score-rival(e).score),amp=Math.min(58,24+gd*11),cx=x+step/2;
  if(r==='W')d+=` L${cx-8} ${y0} L${cx-5} ${y0+6} L${cx-1} ${y0-amp} L${cx+3} ${y0+14} L${cx+6} ${y0} L${x+step} ${y0}`;
  else if(r==='D')d+=` L${cx-8} ${y0} L${cx-4} ${y0-9} L${cx} ${y0+5} L${cx+4} ${y0-3} L${cx+7} ${y0} L${x+step} ${y0}`;
  else d+=` L${cx-8} ${y0} L${cx-4} ${y0-8} L${cx} ${y0+amp*.7} L${cx+4} ${y0-6} L${cx+7} ${y0} L${x+step} ${y0}`;
  const py=r==='W'?y0-amp:r==='L'?y0+amp*.7:y0-9;
  beats+=`<g class="bt" data-id="${esc(e.id)}"><rect x="${x}" y="0" width="${step}" height="${H}" fill="transparent"/><circle cx="${cx-(r==='W'?1:0)}" cy="${py}" r="4.5" class="b${r}"/>${rival(e).logo?`<image href="${esc(rival(e).logo)}" x="${cx-11}" y="${H-30}" width="22" height="22"/>`:`<circle cx="${cx}" cy="${H-19}" r="11" fill="#2a2320" stroke="#ffffff33"/><text x="${cx}" y="${H-19}" text-anchor="middle" dominant-baseline="central" style="font:800 9px 'Barlow Condensed',sans-serif;fill:#f3ede4">${esc(ini(rival(e).name))}</text>`}</g>`;
  x+=step});
 d+=` L${W} ${y0}`;
 const c={W:0,D:0,L:0};let gf=0,ga=0;pl.forEach(e=>{c[res(e)]++;gf+=us(e).score;ga+=rival(e).score});
 const last5=pl.slice(-5).map(e=>`<i class="${res(e)}">${{W:'V',D:'E',L:'D'}[res(e)]}</i>`).join('');
 const tb=S.standings&&liveTable(),me=tb&&tb.find(r=>r.id===SVQ);
 return `<div class="pulse"><h3>El pulso de la temporada</h3>
 <div class="ecg" id="ecg"><svg width="${W}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Resultados de la temporada del Sevilla como un electrocardiograma">
 ${[22,50,78,106,134].map(y=>`<line class="gr" x1="0" x2="${W}" y1="${y}" y2="${y}"/>`).join('')}
 <path class="ln" id="ecgp" d="${d}"/>${beats}</svg></div>
 <div class="tiles">${me?`<div><b>${me.pos}º</b><small>LaLiga</small></div><div><b>${me.pts}</b><small>puntos</small></div>`:''}<div><b>${c.W}<em>·</em>${c.D}<em>·</em>${c.L}</b><small>V·E·D</small><span class="tri"><i class="W" style="flex:${c.W}"></i><i class="D" style="flex:${c.D}"></i><i class="L" style="flex:${c.L}"></i></span></div><div><b>${gf}<em>:</em>${ga}</b><small>goles</small></div><div><span class="form">${last5}</span><small>racha</small></div></div></div>`;
}
function ticket(e){
 const r=res(e),R=rival(e),home=svqSide(e)==='home',live=e.state==='in';
 const main=e.state==='pre'?`${hm(e.date)}<small>${home?'Local':'Visitante'}</small>`:`${us(e).score??0} - ${R.score??0}<small>${live?esc(status(e)):(home?'en casa':'fuera')}</small>`;
 return `<button class="tk ${home?'':'away'} ${sel===e.id?'on':''}" type="button" data-id="${esc(e.id)}" aria-label="${esc((home?'Sevilla contra ':'Sevilla en campo del ')+R.full)}">
 <span class="stub">${fD(e.date,{month:'short'}).replace('.','')}<b>${fD(e.date,{day:'numeric'})}</b>${fD(e.date,{weekday:'short'}).replace('.','')}</span>
 <span class="bd"><span class="cp">${esc(e.comp)}</span><span class="rv">${img(R.logo,R.name)}${esc(R.name)}</span><span class="res">${main}</span><span class="vn">${esc(e.venue||(home?'Ramón Sánchez-Pizjuán':''))}</span></span>
 ${r?`<span class="stamp ${penRes(e)||r}">${penRes(e)?RES[penRes(e)].toUpperCase()+'<br>PENALTIS':RES[r].toUpperCase()}</span><span class="vchip" data-play="1">${PLAY}Resumen</span>`:live?'<span class="stamp N">EN JUEGO</span>':''}</button>`;
}
function renderSevilla(){
 const el=$('d-sevilla');
 if(!S.svq.length){el.innerHTML=S.err?errBox():(S.at?'<p class="msg">No hay partidos del Sevilla disponibles ahora mismo.</p>':skel(5));return}
 const keep=el.querySelector('.trow'),sl=keep?keep.scrollLeft:null;
 el.innerHTML=`<div class="stage">${heroHtml()}${pulseHtml()}
 <div class="tix"><h3>Las entradas</h3><p class="s">Desliza: a la izquierda lo jugado, a la derecha lo que viene. Toca una para ver el partido.</p>
 <div class="trow" id="trow">${S.svq.map(ticket).join('')}</div></div></div>`;
 cdTick();fillVenueBg();fillWeather();
 const row=$('trow');
 if(sl!=null)row.scrollLeft=sl;else{const n=nextOrLive();const t=n&&row.querySelector(`[data-id="${CSS.escape(n.id)}"]`);if(t)row.scrollLeft=t.offsetLeft-row.clientWidth/2+t.clientWidth/2}
 const ecg=$('ecg');if(ecg){ecg.addEventListener('pointerdown',()=>{ecg.dataset.u=1},{passive:true});ecg.addEventListener('touchstart',()=>{ecg.dataset.u=1},{passive:true});ecg.addEventListener('scroll',()=>{if(ecg.dataset.u)ecgUser=ecg.scrollLeft},{passive:true});focusEcg()}if(ecg&&sl==null){const p=$('ecgp');if(p&&p.getTotalLength&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p.getBoundingClientRect();p.style.transition='stroke-dashoffset 1.8s ease-out';p.style.strokeDashoffset=0}}
 abrePendiente();
}
// partido pedido en el enlace (#partido-<id>): se abre en cuanto llegan los datos
function abrePendiente(){const id=S.pide;if(!id||!S.svq.some(e=>e.id===id))return;S.pide=null;openSheet(id)}

/* ---------- ficha del partido ---------- */
let sheet;
function openSheet(id,play){
 const e=S.svq.find(x=>x.id===id);if(!e)return;
 sel=id;document.querySelectorAll('.tk,.bt').forEach(t=>t.classList.toggle('on',t.dataset.id===id));
 if(!sheet){sheet=document.createElement('div');sheet.className='sheet';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');document.body.appendChild(sheet);
  dragToClose(sheet,'.in',closeSheet);
  sheet.addEventListener('click',ev=>{if(ev.target===sheet||ev.target.closest('.x'))closeSheet();if(ev.target.closest('.shr')){const se=S.svq.find(x=>x.id===sel);if(se)shareCard(se,ev.target.closest('.shr'));return}const cp=ev.target.closest('.clip');if(cp&&window.CYC_PUB){window.open(cp.dataset.web,'_blank','noopener');return}if(cp){sheet.querySelectorAll('.clip').forEach(c=>c.classList.toggle('on',c===cp));const v=$('vplay');if(v){v.poster=cp.dataset.img;v.src=cp.dataset.src;v.nextElementSibling.textContent=cp.dataset.t;v.play().catch(()=>{});v.scrollIntoView({block:'center'})}return}const b=ev.target.closest('[data-act=radio]');if(b){closeSheet();window.CYC&&window.CYC.play()}})}
 const h=e.home,a=e.away,r=res(e);
 sheet.innerHTML=`<div class="in"><div class="grab"></div><button class="x" type="button" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>${e.state!=='pre'?'<button class="shr" type="button" aria-label="Compartir en X"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 7.5L12 3l4.5 4.5"/><path d="M5 12.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6.5"/></svg></button>':''}
 <div class="hero" style="padding:8px 0 4px"><div class="k">${esc(e.comp)} · ${fD(e.date,{weekday:'long',day:'numeric',month:'long'})}</div>
 <div class="vs"><div class="tm2">${img(h.logo,h.name)}${esc(h.name)}</div><div class="mid">${e.state==='pre'?hm(e.date):`${h.score??0} - ${a.score??0}`}<small>${e.state==='pre'?'HORA':penRes(e)?RES[penRes(e)].toUpperCase()+' EN PENALTIS':r?RES[r].toUpperCase():esc(status(e))}</small>${h.pso!=null&&a.pso!=null&&e.state==='post'?`<small class="pens">Penaltis ${h.pso} - ${a.pso}</small>`:''}</div><div class="tm2">${img(a.logo,a.name)}${esc(a.name)}</div></div>
 ${e.venue?`<div class="wh">${esc(e.venue)}</div>`:''}
 ${radioBtn(e,e.state==='in')}</div>
 <div id="sx">${e.state==='pre'?'':'<div class="skel"></div><div class="skel"></div>'}</div></div>`;
 sheet.hidden=false;sheet.querySelector('.x').focus();
 if(e.state!=='pre')loadSummary(e,play);
}
function closeSheet(){if(/^#partido-/.test(location.hash))history.replaceState(null,'','#sevilla');if(sheet){sheet.querySelectorAll('video').forEach(v=>v.pause());sheet.hidden=true}}
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'){if(sheet&&!sheet.hidden)closeSheet();else if(duel&&!duel.hidden)duel.hidden=true;else if(cal)cal.hidden=true}if(ev.key==='Enter'){const tr=ev.target.closest&&ev.target.closest('[data-team]');if(tr)openDuel(tr.dataset.team)}});
async function loadSummary(e,play){
 const box=()=>$('sx');
 try{
  const j=await get(`${B}/site/v2/sports/soccer/${e.lg}/summary?event=${encodeURIComponent(e.id)}`);
  const ke=(j.keyEvents||[]).filter(k=>k.scoringPlay||/goal|gol/i.test(((k.type||{}).text)||''));
  const goals=ke.map(k=>({team:String((k.team||{}).id||''),min:(k.clock||{}).displayValue||'',who:(((k.participants||[])[0]||{}).athlete||{}).displayName||((k.text||'').split('(')[0])}));
  const reds=(j.keyEvents||[]).filter(k=>/red card|roja/i.test(((k.type||{}).text)||'')).map(k=>({team:String((k.team||{}).id||''),min:(k.clock||{}).displayValue||'',who:(((k.participants||[])[0]||{}).athlete||{}).displayName||''}));
  const gameWeb=`https://www.espn.com/soccer/match/_/gameId/${encodeURIComponent(e.id)}`;
  const vids=(j.videos||[]).map(v=>{const L=v.links||{},src=L.source||{},mob=L.mobile||{};const mp4=(src.HD&&src.HD.href)||src.href||(mob.source&&mob.source.href)||'';const hls=(src.HLS&&src.HLS.href)||'';const web=(L.web&&L.web.href)||(L.mobile&&L.mobile.href)||gameWeb;return{t:v.headline||v.title||'',img:v.thumbnail||'',mp4,hls,web}}).filter(v=>v.mp4||v.hls);
  vids.sort((a,b)=>(/highlights|resumen/i.test(b.t)?1:0)-(/highlights|resumen/i.test(a.t)?1:0));
  const tms=((j.boxscore||{}).teams)||[];
  const st=id=>{const t=tms.find(x=>String((x.team||{}).id)===id);const o={};((t&&t.statistics)||[]).forEach(s=>o[s.name]=parseFloat(s.displayValue));return o};
  const H=st(e.home.id),A=st(e.away.id);
  const bars=[['possessionPct','Posesión','%'],['totalShots','Tiros',''],['shotsOnTarget','A puerta',''],['wonCorners','Córners',''],['foulsCommitted','Faltas','']].filter(([k])=>!isNaN(H[k])&&!isNaN(A[k]));
  const list=(arr,icon)=>arr.map(g=>`<div class="${g.team===e.away.id?'a':''}">${g.team===e.away.id?`${esc(g.who)} <b>${esc(g.min)}</b>`:`<b>${esc(g.min)}</b> ${icon} ${esc(g.who)}`}</div>`).join('');
  if(!box())return;
  box().innerHTML=`${vids.length?sec('Resumen','res',`<div class="vid"><video id="vplay" controls playsinline preload="metadata" poster="${esc(vids[0].img)}"><source src="${esc(vids[0].mp4||vids[0].hls)}" type="${vids[0].mp4?'video/mp4':'application/x-mpegURL'}"></video><p>${esc(vids[0].t)}</p></div>${vids.length>1?`<div class="clips">${vids.slice(0,6).map((v,i)=>`<button type="button" class="clip${i?'':' on'}" data-src="${esc(v.mp4||v.hls)}" data-img="${esc(v.img)}" data-t="${esc(v.t)}">${img(v.img)}<span>${i?esc(v.t):'▶ Resumen del partido'}</span></button>`).join('')}</div>`:''}`):(e.state==='post'?sec('Resumen','res','<p style="color:#cfb3a7">Todavía no hay vídeo resumen de este partido.</p>'):'')}
  ${goals.length?sec('Goles','gol',`<div class="gls">${list(goals,'')}</div>`):''}
  ${reds.length?sec('Expulsiones','exp',`<div class="gls">${list(reds,'🟥')}</div>`):''}
  ${bars.length?sec('Estadísticas','est',`<div class="stt">${bars.map(([k,l,u])=>{const t=H[k]+A[k]||1;return `<div><div class="l"><span>${H[k]}${u}</span><span>${l}</span><span>${A[k]}${u}</span></div><div class="br"><i style="width:${H[k]/t*100}%"></i><i style="width:${A[k]/t*100}%"></i></div></div>`}).join('')}</div>`):''}
  ${!goals.length&&!bars.length&&!vids.length?'<p class="wh" style="color:#cfb3a7">Sin más detalles para este partido.</p>':''}`;
  // versión sin código: los vídeos se abren en la web de ESPN
  if(window.CYC_PUB&&vids.length){const vp=$('vplay');if(vp){const a=document.createElement('a');a.className='vext';a.href=vids[0].web;a.target='_blank';a.rel='noopener';a.innerHTML=`${vids[0].img?`<img src="${esc(vids[0].img)}" alt="">`:''}<span class="pl">${PLAY}</span><span class="lb">Ver en ESPN</span>`;vp.replaceWith(a)}box().querySelectorAll('.clip').forEach((b,k)=>{b.dataset.web=vids[k]?vids[k].web:vids[0].web})}
  const vp=$('vplay');if(vp){vp.addEventListener('play',()=>{window.CYC&&window.CYC.pause&&window.CYC.pause()});vp.addEventListener('error',()=>{const c=vp.nextElementSibling;if(c)c.textContent='Este vídeo no se puede reproducir aquí (puede que no esté disponible en tu país). Prueba con otro.'},true);if(play){vp.scrollIntoView({block:'center'});vp.play().catch(()=>{})}}
 }catch(err){if(box())box().innerHTML='<p style="color:#cfb3a7">No se han podido cargar los detalles. Prueba en un rato.</p>'}
}

/* ---------- duelos: historial Sevilla vs rival ---------- */
const h2hSeasons=new Map();let duel=null;
const espnSeason=d=>{const y=+fD(d,{year:'numeric'}),m=+d.toLocaleString('en-US',{timeZone:TZ,month:'numeric'});return m>=7?y:y-1};
async function svqHistory(){
 const cur=espnSeason(new Date()),reqs=[];
 for(let y=cur;y>=cur-7;y--)reqs.push([COMPS[0],y]);
 for(let y=cur;y>=cur-3;y--)reqs.push([COMPS[1],y]);
 const out=new Map();
 await Promise.allSettled(reqs.map(async([c,y])=>{const k=c.lg+y;let ev=h2hSeasons.get(k);
  if(!ev){const j=await get(`${B}/site/v2/sports/soccer/${c.lg}/teams/${SVQ}/schedule?season=${y}`);ev=(j.events||[]).map(e=>parseEv(e,c));h2hSeasons.set(k,ev)}
  ev.forEach(e=>out.set(e.id,e))}));
 S.svq.forEach(e=>out.set(e.id,e));
 return [...out.values()];
}
const sumCache=new Map();
async function goalsOf(e){
 if(sumCache.has(e.id))return sumCache.get(e.id);
 const j=await get(`${B}/site/v2/sports/soccer/${e.lg}/summary?event=${encodeURIComponent(e.id)}`);
 const g=(j.keyEvents||[]).filter(k=>k.scoringPlay||/goal|gol/i.test(((k.type||{}).text)||'')).map(k=>({team:String((k.team||{}).id||''),min:(k.clock||{}).displayValue||'',who:(((k.participants||[])[0]||{}).athlete||{}).displayName||'',og:/own/i.test(((k.type||{}).text)||''),pen:/pen/i.test(((k.type||{}).text)||'')}));
 sumCache.set(e.id,g);return g;
}
async function openDuel(id){
 const row=S.standings&&S.standings.rows.find(r=>r.id===id);if(!row)return;
 if(!duel){duel=document.createElement('div');duel.className='duel';duel.setAttribute('role','dialog');duel.setAttribute('aria-modal','true');document.body.appendChild(duel);
  duel.addEventListener('click',ev=>{if(ev.target.closest('.dx'))duel.hidden=true;const it=ev.target.closest('.dl[data-id]');if(it&&it.dataset.state!=='post')openSheet(it.dataset.id)});dragToClose(duel,'.din',()=>{duel.hidden=true})}
 const me=S.standings.rows.find(r=>r.id===SVQ)||{name:'Sevilla',logo:''};
 const c1='#d10a11',c2=teamColor({name:row.name,full:row.name});
 duel.style.setProperty('--c2',c2);duel.style.setProperty('--t2',lum(c2)>.45?'#140f0d':'#fff');
 duel.dataset.team=id;duel.hidden=false;
 duel.innerHTML=`<div class="din"><div class="dtop"><button type="button" class="dx" aria-label="Cerrar">✕</button>
 <div class="dvs"><div class="dt">${img(me.logo,'Sevilla')}<b>SEV</b></div><div class="dmid"><span>DUELO</span><i>VS</i></div><div class="dt">${img(row.logo,row.name)}<b>${esc(abbrOf(row))}</b></div></div>
 <div class="dname">Sevilla · ${esc(row.name)}</div><div id="dbal" class="dbal"><div class="skel"></div></div></div>
 <div class="dlist" id="dlist">${skel(4)}</div></div>`;
 let all;try{all=await svqHistory()}catch(e){all=null}
 if(duel.dataset.team!==id||duel.hidden)return;
 if(!all){$('dlist').innerHTML='<p class="dmsg">No se ha podido cargar el historial.</p>';return}
 const vs=all.filter(e=>e.home.id===id||e.away.id===id).sort((a,b)=>b.date-a.date);
 const played=vs.filter(e=>e.state==='post'&&us(e).score!=null),next=vs.filter(e=>e.state!=='post').sort((a,b)=>a.date-b.date)[0];
 const c={W:0,D:0,L:0};let gf=0,ga=0;played.forEach(e=>{c[res(e)]++;gf+=us(e).score;ga+=rival(e).score});
 const tot=played.length||1;
 $('dbal').innerHTML=played.length?`<div class="dnum"><div><b>${c.W}</b><small>victorias</small></div><div><b>${c.D}</b><small>empates</small></div><div><b>${c.L}</b><small>derrotas</small></div></div>
 <div class="dbar"><i class="W" style="flex:${c.W||.0001}"></i><i class="D" style="flex:${c.D||.0001}"></i><i class="L" style="flex:${c.L||.0001}"></i></div>
 <div class="dgl"><span><b>${gf}</b> goles del Sevilla</span><span>${played.length} partido${played.length===1?'':'s'} desde ${fD(played[played.length-1].date,{year:'numeric'})}</span><span><b>${ga}</b> en contra</span></div>`:'<p class="dmsg">No hay enfrentamientos recientes registrados.</p>';
 const item=(e,i)=>{const r=res(e),home=svqSide(e)==='home',y=fD(e.date,{year:'numeric'});
  const sc=e.state==='pre'?`<b class="dsc t">${hm(e.date)}</b>`:`<b class="dsc">${e.home.score??0}<i>-</i>${e.away.score??0}</b>`;
  return `${i===0||y!==fD((list[i-1]||e).date,{year:'numeric'})?`<div class="dyr">${y}</div>`:''}<article class="dl ${r||'up'}" data-id="${esc(e.id)}" data-state="${e.state}">
  <div class="dmeta"><span>${esc(e.comp)}</span><span>${fD(e.date,{day:'numeric',month:'short'})}</span><span>${home?'Sánchez-Pizjuán':'Fuera'}</span></div>
  <div class="drow"><div class="dteam">${img(e.home.logo)}<b>${esc(abbrOf(e.home))}</b></div>${sc}<div class="dteam a"><b>${esc(abbrOf(e.away))}</b>${img(e.away.logo)}</div></div>
  ${r?`<span class="dtag">${RES[r]}</span>`:'<span class="dtag up">Próximo</span>'}
  <div class="dgoals" id="g-${esc(e.id)}">${e.state==='post'?'<div class="skel s"></div>':''}</div></article>`};
 const list=(next?[next]:[]).concat(played);
 $('dlist').innerHTML=list.length?list.map((e,i)=>item(e,i)).join(''):'';
 // goleadores (los 8 más recientes primero)
 played.slice(0,8).forEach(async e=>{try{const g=await goalsOf(e);const box=$('g-'+e.id);if(!box)return;
  const side=t=>g.filter(x=>x.team===t).map(x=>`<div>⚽ ${esc(x.who)} <b>${esc(x.min)}</b>${x.pen?' (p)':''}${x.og?' (pp)':''}</div>`).join('');
  box.innerHTML=g.length?`<div>${side(e.home.id)}</div><div class="a">${side(e.away.id)}</div>`:'<p>Sin goles</p>'}catch(err){const box=$('g-'+e.id);if(box)box.innerHTML=''}});
 played.slice(8).forEach(e=>{const box=$('g-'+e.id);if(box)box.innerHTML=''});
}

/* ---------- calendario mensual del Sevilla ---------- */
let cal=null,calM=null;
function openCal(){
 if(!cal){cal=document.createElement('div');cal.className='cal';cal.setAttribute('role','dialog');cal.setAttribute('aria-modal','true');cal.setAttribute('aria-label','Calendario del Sevilla');document.body.appendChild(cal);
  onSwipe(cal,d=>{if(onlySvq)return;calM=new Date(calM.getFullYear(),calM.getMonth()+d,1);drawCal();slideIn(cal.querySelector('.cgr'),d)});
  cal.addEventListener('change',ev=>{if(ev.target.id==='calSolo'){onlySvq=ev.target.checked;try{localStorage.setItem('cycSoloSvq',onlySvq?'1':'0')}catch(e){}drawCal()}});
  cal.addEventListener('click',ev=>{if(ev.target.closest('.cx')){cal.hidden=true;return}const sb=ev.target.closest('.csh');if(sb){shareCal(sb);return}const m=ev.target.closest('.cb[data-m]');if(m){calM=new Date(calM.getFullYear(),calM.getMonth()+(+m.dataset.m),1);drawCal();slideIn(cal.querySelector('.cgr'),+m.dataset.m);return}const d=ev.target.closest('[data-id]');if(d){openSheet(d.dataset.id)}})}
 if(!calM){const n=nextOrLive();const b=n?n.date:new Date();calM=new Date(+fD(b,{year:'numeric'}),+b.toLocaleString('en-US',{timeZone:TZ,month:'numeric'})-1,1)}
 cal.hidden=false;drawCal();if(!S.svq.length)refresh(true).then?.(()=>drawCal());
}
let onlySvq=false;try{onlySvq=localStorage.getItem('cycSoloSvq')==='1'}catch(e){}
function calHead(sub){
 return `<div class="chd">${onlySvq?'<span></span>':'<button type="button" class="cb" data-m="-1" aria-label="Mes anterior">‹</button>'}<div class="ct"><b>${sub[0]}</b><span>${sub[1]}</span></div>${onlySvq?'<span></span>':'<button type="button" class="cb" data-m="1" aria-label="Mes siguiente">›</button>'}<button type="button" class="cx" aria-label="Cerrar calendario">✕</button></div>
 <label class="ctg"><input type="checkbox" id="calSolo" ${onlySvq?'checked':''}><span class="sw" aria-hidden="true"></span>Solo el Sevilla<small>todas sus jornadas en lista</small></label>`;
}
function drawCal(){
 if(onlySvq)return drawSvqList();
 const y=calM.getFullYear(),m=calM.getMonth(),first=new Date(y,m,1),days=new Date(y,m+1,0).getDate(),lead=(first.getDay()+6)%7;
 const byDay={};S.svq.forEach(e=>{const k=dayKey(e.date);(byDay[k]=byDay[k]||[]).push(e)});
 const today=dayKey(new Date());const cells=[];
 for(let i=0;i<lead;i++)cells.push('<div class="cd0"></div>');
 for(let d=1;d<=days;d++){const k=`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`,es=byDay[k]||[];
  if(!es.length){cells.push(`<div class="cd1${k===today?' td':''}"><i>${d}</i></div>`);continue}
  const e=es[0],R=rival(e),home=svqSide(e)==='home',r=res(e),live=e.state==='in';
  const info=e.state==='pre'?hm(e.date):`${us(e).score??0}-${R.score??0}`;
  cells.push(`<button type="button" class="cd1 mt1 ${home?'hm':'aw'} ${r||''} ${live?'lv':''}${k===today?' td':''}" data-id="${esc(e.id)}" aria-label="${esc((home?'Sevilla contra ':'Sevilla en campo del ')+R.full+', '+info)}"><i>${d}</i>${R.logo?`<img src="${esc(R.logo)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`:''}<b>${esc(abbrOf(R))}</b><small>${live?esc(status(e)):info}</small></button>`)}
 while(cells.length%7)cells.push('<div class="cd0"></div>');
 const count=Object.keys(byDay).filter(k=>k.startsWith(`${y}-${String(m+1).padStart(2,'0')}`)).length;
 cal.innerHTML=`<div class="cin">${calHead([fD(first,{month:'long'}),`${y} · ${count} partido${count===1?'':'s'} del Sevilla`])}
 <div class="cwk">${['L','M','X','J','V','S','D'].map(w=>`<span>${w}</span>`).join('')}</div>
 <div class="cgr">${cells.join('')}</div>
 <div class="clg"><span><i class="hm"></i>En casa</span><span><i class="aw"></i>Fuera</span><span>Toca un partido para ver la ficha</span></div>${count?CSH:''}</div>`;preCrests(Object.keys(byDay).filter(k=>k.startsWith(calKey())).map(k=>byDay[k][0]));
}
function drawSvqList(){
 const lg=S.svq.filter(e=>e.lg==='esp.1').sort((a,b)=>a.date-b.date),jn=new Map(lg.map((e,i)=>[e.id,i+1]));
 const all=[...S.svq].sort((a,b)=>a.date-b.date),nx=nextOrLive();
 const rows=all.map(e=>{const R=rival(e),home=svqSide(e)==='home',r=res(e),live=e.state==='in';
  const right=e.state==='pre'?`<b class="lt">${hm(e.date)}</b>`:`<b class="ls ${r||''}">${us(e).score??0}-${R.score??0}</b>`;
  return `<button type="button" class="lr ${home?'hm':'aw'} ${r||''} ${live?'lv':''} ${nx&&nx.id===e.id?'nx':''}" data-id="${esc(e.id)}">
  <span class="lj">${e.lg==='esp.1'?`J${jn.get(e.id)}`:'COPA'}</span>
  <span class="ld"><b>${fD(e.date,{day:'numeric'})}</b>${fD(e.date,{month:'short'}).replace('.','')}</span>
  <span class="lrv">${img(R.logo,R.name)}<b>${esc(abbrOf(R))}</b><small>${home?'en casa':'fuera'} · ${fD(e.date,{weekday:'short'}).replace('.','')}</small></span>
  ${live?`<b class="ls lv">${us(e).score??0}-${R.score??0}<small>${esc(status(e))}</small></b>`:right}</button>`}).join('');
 cal.innerHTML=`<div class="cin">${calHead(['Temporada',`${all.length} partidos del Sevilla · ${lg.length} de LaLiga`])}${rows?CSH:''}<div class="clist" id="clist">${rows||'<p class="dmsg">Cargando partidos…</p>'}</div></div>`;
 const t=cal.querySelector('.lr.nx');if(t)t.scrollIntoView({block:'center'});
}

/* ---------- compartir el calendario ---------- */
const CSH='<button type="button" class="csh"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 7.5L12 3l4.5 4.5"/><path d="M5 12.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6.5"/></svg><span>Compartir calendario</span></button>';
const calKey=()=>`${calM.getFullYear()}-${String(calM.getMonth()+1).padStart(2,'0')}`;
// los escudos se piden al pintar el mes: así la hoja de compartir sale al momento (el iPhone la cancela si se tarda)
const crestC=new Map(),crest=u=>{if(!crestC.has(u))crestC.set(u,loadCrest(u));return crestC.get(u)},preCrests=L=>L.forEach(e=>crest(rival(e).logo));
function drawCalCard(L,cr,logo){
 const W=1080,T=190,BC='"Barlow Condensed",sans-serif',BA='Barlow,sans-serif',y=calM.getFullYear(),m=calM.getMonth(),lead=(new Date(y,m,1).getDay()+6)%7,days=new Date(y,m+1,0).getDate(),filas=Math.ceil((lead+days)/7);
 const G=10,X0=44,cw=(W-2*X0-6*G)/7,ch=164,medio=Math.ceil(L.length/2),rh=66,Y0=onlySvq?T+196:T+236,cuerpo=onlySvq?medio*rh:filas*(ch+G)-G,H=Math.round(Math.max(1080,Y0+cuerpo+166));
 const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 let g=x.createRadialGradient(W/2,T,40,W/2,T,H*.95);g.addColorStop(0,'#5d120c');g.addColorStop(.5,'#1d0d0a');g.addColorStop(1,'#0d0a09');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.save();cabecera(x,W,T,logo);x.restore();
 const caja=(a,b,w,h,r,f,st)=>{x.beginPath();x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h);x.fillStyle=f;x.fill();if(st){x.strokeStyle=st;x.lineWidth=2;x.stroke()}};
 const esc1=(im,cx,cy,s)=>{const q=Math.min(s/im.naturalWidth,s/im.naturalHeight),w=im.naturalWidth*q,h=im.naturalHeight*q;x.save();x.shadowColor='#0009';x.shadowBlur=8;x.shadowOffsetY=3;x.drawImage(im,cx-w/2,cy-h/2,w,h);x.restore()};
 const marca=e=>e.state==='pre'?hm(e.date):`${us(e).score??0}-${rival(e).score??0}`,RC={W:['#fff','#c8160d'],L:['#000','#fff'],D:['#8c7f77','#fff']};
 x.textAlign='center';x.fillStyle='#f4ead6';x.font=`italic 800 112px ${BC}`;x.fillText((onlySvq?'Temporada':fD(new Date(y,m,1,12),{month:'long'})+' '+y).toUpperCase(),W/2,T+112);
 x.fillStyle='#e9c3b6';x.font=`600 34px ${BA}`;x.fillText(`${L.length} partido${L.length===1?'':'s'} del Sevilla`,W/2,T+162);
 if(onlySvq){
  const lg=L.filter(e=>e.lg==='esp.1'),jn=new Map(lg.map((e,i)=>[e.id,i+1])),bw=(W-88-16)/2;
  L.forEach((e,i)=>{const a=44+(i>=medio?bw+16:0),b=Y0+(i%medio)*rh,home=svqSide(e)==='home',R=rival(e),ry=b+42,rr=res(e);caja(a,b,bw,rh-8,10,home?'#b81d14':'#2a1e1a',home?'#ff5a4f':'#ffffff26');
   x.textAlign='left';x.fillStyle=home?'#ffd9d2':'#ffb3aa';x.font=`italic 800 28px ${BC}`;x.fillText(e.lg==='esp.1'?'J'+jn.get(e.id):'COPA',a+14,ry);x.fillStyle='#fff';x.font=`600 27px ${BA}`;x.fillText(fD(e.date,{day:'numeric',month:'short'}).replace('.',''),a+82,ry);
   if(cr[i])esc1(cr[i],a+214,b+29,42);x.font=`italic 800 34px ${BC}`;x.fillText(abbrOf(R),a+246,ry+1);
   const t=marca(e);x.font=`italic 800 32px ${BC}`;const tw=x.measureText(t).width;x.textAlign='right';if(rr){caja(a+bw-tw-32,b+9,tw+22,40,7,RC[rr][0]);x.fillStyle=RC[rr][1]}x.fillText(t,a+bw-21,ry+1)});
 }else{
  x.font=`700 30px ${BC}`;x.fillStyle='#d9b9ae';['L','M','X','J','V','S','D'].forEach((w,i)=>x.fillText(w,X0+i*(cw+G)+cw/2,Y0-18));
  for(let d=1;d<=days;d++){const k=`${calKey()}-${String(d).padStart(2,'0')}`,n=lead+d-1,a=X0+(n%7)*(cw+G),b=Y0+Math.floor(n/7)*(ch+G),i=L.findIndex(e=>dayKey(e.date)===k),e=L[i],home=e&&svqSide(e)==='home';
   let f='#ffffff0b';if(e){f=x.createLinearGradient(a,b,a+cw*.5,b+ch);f.addColorStop(0,home?'#e3241b':'#45322b');f.addColorStop(1,home?'#9c120c':'#1f1512')}caja(a,b,cw,ch,16,f,e?(home?'#ff5a4f':'#ffffff3d'):'#ffffff14');
   x.textAlign='left';x.fillStyle=e?'#fff':'#a89a92';x.font=`700 27px ${BA}`;x.fillText(d,a+11,b+33);if(!e)continue;
   const cx=a+cw/2,R=rival(e),rr=res(e),t=marca(e);if(cr[i])esc1(cr[i],a+cw-41,b+44,62);
   x.textAlign='center';x.fillStyle='#fff';x.font=`italic 800 ${cr[i]?42:50}px ${BC}`;x.fillText(abbrOf(R),cx,b+113);x.font=`700 30px ${BA}`;if(rr){const tw=x.measureText(t).width;caja(cx-tw/2-10,b+121,tw+20,34,7,RC[rr][0]);x.fillStyle=RC[rr][1]}x.fillText(t,cx,b+149)}
 }
 {const ly=Y0+cuerpo+44;x.textAlign='left';x.font=`600 29px ${BA}`;caja(W/2-196,ly-24,28,28,6,'#e3241b');x.fillStyle='#f4ead6';x.fillText('En casa',W/2-156,ly);caja(W/2+50,ly-24,28,28,6,'#45322b','#ffffff59');x.fillStyle='#f4ead6';x.fillText('Fuera',W/2+90,ly);
 }
 x.textAlign='center';x.fillStyle='#fff';x.font=`600 33px ${BA}`;x.fillText('castaycorajesvq.github.io/App  ·  @castaycorajesvq',W/2,H-38);x.fillStyle='#e3241b';x.fillRect(0,H-10,W,10);
 return c;
}
async function shareCal(btn){
 if(btn.disabled)return;btn.disabled=true;
 try{
  const o=[...S.svq].sort((a,b)=>a.date-b.date),L=onlySvq?o:o.filter((e,i)=>dayKey(e.date).startsWith(calKey())&&o.findIndex(q=>dayKey(q.date)===dayKey(e.date))===i);if(!L.length)return;
  const mes=fD(new Date(calM.getFullYear(),calM.getMonth(),1,12),{month:'long'}),solo=onlySvq;
  try{await Promise.all([document.fonts.ready,document.fonts.load('66px Federant')])}catch(_){}
  const lg=await new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src='logo.png'}),tope=u=>Promise.race([crest(u),new Promise(r=>setTimeout(r,2500,null))]),cr=await Promise.all(L.map(e=>tope(rival(e).logo)));
  const blob=c=>new Promise((ok,ko)=>{try{c.toBlob(b=>b?ok(b):ko(new Error('blob')),'image/png')}catch(err){ko(err)}});
  let b;try{b=await blob(drawCalCard(L,cr,lg))}catch(_){b=await blob(drawCalCard(L,L.map(()=>null),lg))}
  const text=`${solo?'La temporada del Sevilla, partido a partido':`${mes[0].toUpperCase()+mes.slice(1)} del Sevilla: ${L.length} partido${L.length===1?'':'s'}`} 📅\n\nCalendario de @castaycorajesvq\nhttps://castaycorajesvq.github.io/App/`;
  const file=new File([b],`calendario-sevilla-${solo?'temporada':mes+'-'+calM.getFullYear()}.png`,{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[file]}))await navigator.share({files:[file],text}).catch(()=>{});
  else{const u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download=file.name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);window.open('https://x.com/intent/tweet?text='+encodeURIComponent(text),'_blank','noopener')}
 }finally{btn.disabled=false}
}

/* ---------- gestos táctiles ---------- */
function onSwipe(el,fn){
 let x0=0,y0=0,t0=0,on=false;
 el.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;const t=e.touches[0];x0=t.clientX;y0=t.clientY;t0=Date.now();on=true},{passive:true});
 el.addEventListener('touchend',e=>{if(!on)return;on=false;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;
  if(Date.now()-t0<700&&Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6)fn(dx<0?1:-1)},{passive:true});
}
function slideIn(el,dir){if(!el||matchMedia('(prefers-reduced-motion:reduce)').matches)return;el.classList.remove('sl-l','sl-r');void el.offsetWidth;el.classList.add(dir>0?'sl-l':'sl-r')}
function dragToClose(sh,panelSel,close){
 let y0=0,dy=0,drag=false,p=null;
 const whole=sh.classList.contains('duel');/* el duelo entero baja: se ve la página de atrás por arriba y el panel no se corta */
 sh.addEventListener('touchstart',e=>{p=sh.querySelector(panelSel);if(!p||e.touches.length!==1)return;
  const inPanel=e.target.closest(panelSel);if(!inPanel)return;
  if((p.scrollTop>0||sh.scrollTop>0)&&!e.target.closest('.grab'))return;
  y0=e.touches[0].clientY;dy=0;drag=true;(whole?sh:p).style.transition='none'},{passive:true});
 sh.addEventListener('touchmove',e=>{if(!drag)return;dy=e.touches[0].clientY-y0;if(dy<0){dy=0}(whole?sh:p).style.transform=`translate3d(0,${dy}px,0)`;if(!whole)sh.style.background=`rgba(0,0,0,${Math.max(0,.6-dy/600)})`;if(dy>0&&e.cancelable)e.preventDefault()},{passive:false});
 sh.addEventListener('touchend',()=>{if(!drag)return;drag=false;const T=whole?sh:p;T.style.transition='transform .22s ease';
  if(dy>110){T.style.transform='translateY(100%)';setTimeout(()=>{close();T.style.transform='';T.style.transition='';sh.style.background=''},200)}
  else{T.style.transform='';setTimeout(()=>{T.style.transition='';sh.style.background=''},220)}},{passive:true});
}

/* ---------- común ---------- */
const skel=n=>Array.from({length:n},()=>'<div class="skel"></div>').join('');
const errBox=()=>'<div class="msg">No se han podido cargar los datos ahora mismo.<br><button type="button" data-act="retry">Reintentar</button></div>';
/* Escudos de equipos de Copa fuera de primera: se buscan en TheSportsDB por nombre (una vez, con caché) */
const BK='cycBadges2';let bc={};try{bc=JSON.parse(localStorage.getItem(BK)||'{}')}catch(e){}
const badgeReq=new Map();
function badgeFor(name){
 if(name in bc)return Promise.resolve(bc[name]);
 if(badgeReq.has(name))return badgeReq.get(name);
 const STOP=/^(CD|UD|AD|RCD|SD|CF|FC|CP|CE|UE|AE|Club|de|del|la|el|Real|Atlético|Atletico|Deportivo|Sociedad)$/i;
 const words=name.replace(/[.()]/g,' ').split(/\s+/).filter(Boolean);
 const core=words.filter(w=>!STOP.test(w)).join(' ');
 const variants=[...new Set([name,core,core+' CF',...words.filter(w=>!STOP.test(w)&&w.length>=4).sort((a,b)=>b.length-a.length)].filter(Boolean))];
 const one=q=>fetch('https://www.thesportsdb.com/api/v1/json/123/searchteams.php?t='+encodeURIComponent(q))
  .then(r=>r.ok?r.json():null).then(j=>{const ts=(j&&j.teams)||[];const t=ts.find(x=>/spain/i.test(x.strCountry||'')&&x.strTeamBadge)||ts.find(x=>x.strTeamBadge);return t?t.strTeamBadge+'/small':''}).catch(()=>'');
 const seq=async()=>{for(const q of variants){const u=await one(q);if(u)return u}return ''};
 const p=seq().then(u=>{bc[name]=u;try{localStorage.setItem(BK,JSON.stringify(bc))}catch(e){}return u});
 badgeReq.set(name,p);return p;
}
function fillCopaBadges(){
 const teams=[...S.svq,...(S.events||[])].filter(e=>e.lg==='esp.copa_del_rey').flatMap(e=>[e.home,e.away]).filter(t=>t&&!t.logo&&t.name);
 const names=[...new Set(teams.map(t=>t.name))];if(!names.length)return;
 Promise.all(names.map(n=>badgeFor(n).then(u=>[n,u]))).then(res=>{
  let changed=false;
  res.forEach(([n,u])=>{if(!u)return;[...S.svq,...(S.events||[])].forEach(e=>[e.home,e.away].forEach(t=>{if(t&&t.name===n&&!t.logo){t.logo=u;changed=true}}))});
  if(changed)render();
 });
}
/* Tanda de penaltis: si el marcador de ESPN no la trae, se lee del resumen del partido (texto "Penaltis A 0(4), B 0(5)") */
async function fillPens(){
 const list=[...S.svq,...(S.events||[])].filter(e=>e.state==='post'&&e.lg==='esp.copa_del_rey'&&e.home.pso==null&&e.home.score!=null&&e.home.score===e.away.score);
 let changed=false;
 for(const e of list){
  try{
   const j=await get(`${B}/site/v2/sports/soccer/${e.lg}/summary?event=${encodeURIComponent(e.id)}`);
   const ha={};
   ((j.header&&j.header.competitions&&j.header.competitions[0]&&j.header.competitions[0].competitors)||[]).forEach(c=>{const n=c.team&&(c.team.displayName||c.team.name);if(n)ha[n]=c.homeAway});
   const sideOf=n=>{if(!n)return null;for(const k in ha){if(n===k||k.includes(n)||n.includes(k))return ha[k]}return null};
   const cnt={home:0,away:0},seen=new Set();
   const walk=o=>{
    if(!o||typeof o!=='object')return;
    if(Array.isArray(o)){o.forEach(walk);return}
    if(o.type&&o.type.type==='penalty---scored'&&o.period&&o.period.number===5&&o.id!=null){
     if(!seen.has(o.id)){seen.add(o.id);const s=sideOf(o.team&&o.team.displayName);if(s)cnt[s]++}
    }
    for(const k in o)walk(o[k]);
   };
   walk(j);
   if(cnt.home+cnt.away>0){e.home.pso=cnt.home;e.away.pso=cnt.away;changed=true}
  }catch(_){}
 }
 if(changed)render();
}
// apartados plegables del resumen del partido (recuerda si los dejaste cerrados)
const SK='cycSecs';
const secClosed=()=>{try{return JSON.parse(localStorage.getItem(SK)||'{}')}catch(_){return{}}};
function sec(t,k,body){return `<details class="sec" data-k="${k}"${secClosed()[k]?'':' open'}><summary><h4>${t}</h4><svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><div class="sb">${body}</div></details>`}
document.addEventListener('toggle',ev=>{const d=ev.target;if(!(d instanceof HTMLDetailsElement)||!d.classList.contains('sec'))return;const c=secClosed();if(d.open)delete c[d.dataset.k];else c[d.dataset.k]=1;try{localStorage.setItem(SK,JSON.stringify(c))}catch(_){}if(!d.open)d.querySelectorAll('video').forEach(v=>v.pause())},true);
// cuentas de X de los rivales (las que no estén aquí no se etiquetan)
const XH=[[/real madrid/,'@realmadrid'],[/barcelona|barça/,'@FCBarcelona'],[/atl[eé]tico|atleti/,'@Atleti'],[/athletic/,'@AthleticClub'],[/real sociedad/,'@RealSociedad'],[/betis/,'@RealBetis'],[/villarreal/,'@VillarrealCF'],[/valencia/,'@valenciacf'],[/celta/,'@RCCelta'],[/osasuna/,'@CAOsasuna'],[/getafe/,'@GetafeCF'],[/rayo/,'@RayoVallecano'],[/mallorca/,'@RCD_Mallorca'],[/girona/,'@GironaFC'],[/espanyol/,'@RCDEspanyol'],[/alav[eé]s/,'@Alaves'],[/las palmas/,'@UDLP_Oficial'],[/legan[eé]s/,'@CDLeganes'],[/valladolid/,'@realvalladolid'],[/elche/,'@elchecf'],[/levante/,'@LevanteUD'],[/oviedo/,'@RealOviedo'],[/racing/,'@realracingclub'],[/deportivo|coru[ñn]a/,'@RCDeportivo'],[/granada/,'@GranadaCdeF'],[/c[aá]diz/,'@Cadiz_CF'],[/m[aá]laga/,'@MalagaCF'],[/almer[ií]a/,'@UDAlmeriaSAD'],[/sporting/,'@RealSporting'],[/eibar/,'@SDEibar'],[/zaragoza/,'@RealZaragoza'],[/c[oó]rdoba/,'@CordobaCF'],[/cartagena/,'@FCCartagena_efs']];
const xHandle=t=>{const n=((t.full||'')+' '+(t.name||'')).toLowerCase();const m=XH.find(([re])=>re.test(n));return m?m[1]:''};
// tarjeta para compartir el partido (imagen 1080x1350 + hoja de compartir del sistema)
function loadCrest(u){return new Promise(r=>{if(!u)return r(null);const im=new Image();im.crossOrigin='anonymous';im.onload=()=>r(im);im.onerror=()=>r(null);im.src=u+(u.includes('?')?'&':'?')+'cyc=1'})}
// cabecera castaycorajesvq para cualquier tarjeta que se comparta (también la usan los juegos)
function cabecera(x,W,T,logo){
 const BA='Barlow,sans-serif';
 const hdg=x.createLinearGradient(0,0,0,T);hdg.addColorStop(0,'#120d0b');hdg.addColorStop(1,'#120d0bcc');x.fillStyle=hdg;x.fillRect(0,0,W,T);
 x.fillStyle='#e3241b';x.fillRect(0,T-4,W,4);
 const BF='Federant,serif';x.font=`400 66px ${BF}`;const tt='CASTAYCORAJESVQ',tw=x.measureText(tt).width,ls=130,gap=26,bx=(W-(ls+gap+tw))/2;
 if(logo){x.save();x.shadowColor='#0008';x.shadowBlur=16;x.shadowOffsetY=6;x.drawImage(logo,bx,(T-ls)/2-6,ls,ls);x.restore()}
 const tx=logo?bx+ls+gap:(W-tw)/2;x.textAlign='left';
 x.fillStyle='#a50f17';x.fillText(tt,tx,108);x.save();x.shadowColor='#d7261e';x.shadowBlur=18;x.fillStyle='#f4ead6';x.fillText(tt,tx,104);x.restore();
 x.fillStyle='#e9b7a9';x.font=`500 30px ${BA}`;x.fillText('Me late tu escudo',tx,152);
 // el mismo latido de la cabecera de la web, con la silueta del escudo en medio
 const lw=x.measureText('Me late tu escudo ').width;x.save();x.translate(tx+lw+4,123);x.scale(1.3,1.3);x.strokeStyle='#d7261e';x.lineWidth=2.2;x.lineJoin=x.lineCap='round';
 for(const d of ['M1 17h34l4-6 4 10 4-4h8l3-13q4.9 3.7 9 0 4.1 3.7 9 0l3 13h6l3-6 3 6h29','M58 4q4.9 3.7 9 0 4.1 3.7 9 0c.6 8.2-2.4 15.1-9 20-6.6-4.9-9.6-11.8-9-20z'])x.stroke(new Path2D(d));x.restore();
}
window.CYCCabecera=cabecera;
function drawCard(e,crests,logo){
 const T=210,gN=Math.min(6,Math.max(0,...[e.home.id,e.away.id].map(id=>(e.goals||[]).filter(z=>z.team===id).length))),sN=Math.min(5,sheet?sheet.querySelectorAll('.stt>div').length:0);
 const W=1080,H=Math.max(1350,T+600+gN*52+(sN?60+sN*96:0)+110),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const BC='"Barlow Condensed",sans-serif',BA='Barlow,sans-serif';
 let g=x.createRadialGradient(W/2,0,40,W/2,0,H*1.1);g.addColorStop(0,'#6a120d');g.addColorStop(.5,'#1b0c0a');g.addColorStop(1,'#0d0a09');x.fillStyle=g;x.fillRect(0,0,W,H);
 cabecera(x,W,T,logo);
 x.translate(0,T);
 const h=e.home,a=e.away;x.textAlign='center';x.textBaseline='alphabetic';
 x.fillStyle='#e9b7a9';x.font=`600 30px ${BA}`;x.letterSpacing='6px';
 x.fillText(`${e.comp} · ${fD(e.date,{weekday:'long',day:'numeric',month:'long'})}`.toUpperCase(),W/2,96);x.letterSpacing='0px';
 const side=(t,cx,im)=>{
  if(im){const s=230,r=Math.min(s/im.naturalWidth,s/im.naturalHeight);const w=im.naturalWidth*r,hh=im.naturalHeight*r;x.save();x.shadowColor='#000a';x.shadowBlur=30;x.shadowOffsetY=10;x.drawImage(im,cx-w/2,150+(s-hh)/2,w,hh);x.restore()}
  else{x.fillStyle='#2a2320';x.beginPath();x.arc(cx,265,105,0,7);x.fill();x.strokeStyle='#ffffff33';x.lineWidth=3;x.stroke();x.fillStyle='#f3ede4';x.font=`800 84px ${BC}`;x.textBaseline='middle';x.fillText(ini(t.name),cx,268);x.textBaseline='alphabetic'}
  x.fillStyle='#fff';x.font=`700 46px ${BC}`;x.fillText(t.name,cx,450);
 };
 side(h,230,crests[0]);side(a,W-230,crests[1]);
 x.fillStyle='#fff';x.font=`700 190px ${BC}`;x.fillText(`${h.score??0}-${a.score??0}`,W/2,345);
 const r=res(e),pr=penRes(e);
 x.fillStyle='#e9b7a9';x.font=`700 30px ${BA}`;x.letterSpacing='5px';
 x.fillText(e.state==='in'?status(e).toUpperCase():pr?RES[pr].toUpperCase()+' EN PENALTIS':r?RES[r].toUpperCase():'FINAL',W/2,400);
 if(h.pso!=null&&a.pso!=null){x.fillStyle='#fff';x.font=`700 34px ${BA}`;x.fillText(`PENALTIS ${h.pso} - ${a.pso}`,W/2,446)}
 x.letterSpacing='0px';
 let y=520;x.strokeStyle='#ffffff26';x.lineWidth=2;x.beginPath();x.moveTo(90,y);x.lineTo(W-90,y);x.stroke();y+=70;
 const gs=(e.goals||[]);const hg=gs.filter(z=>z.team===h.id),ag=gs.filter(z=>z.team===a.id);
 x.font=`500 34px ${BA}`;x.fillStyle='#f4ead6';
 const gl=z=>`${z.min} ${z.who}${z.pen?' (p)':''}${z.og?' (pp)':''}`;
 const rows=Math.min(6,Math.max(hg.length,ag.length));
 for(let i=0;i<rows;i++){x.textAlign='left';if(hg[i])x.fillText('⚽ '+gl(hg[i]),90,y);x.textAlign='right';if(ag[i])x.fillText(gl(ag[i])+' ⚽',W-90,y);y+=52}
 x.textAlign='center';
 const st=[...(sheet?sheet.querySelectorAll('.stt>div'):[])].slice(0,5).map(d=>[...d.querySelectorAll('.l span')].map(s=>s.textContent));
 if(st.length){if(rows)y+=20;x.beginPath();x.moveTo(90,y-34);x.lineTo(W-90,y-34);x.stroke();y+=20;
  st.forEach(([hv,l,av])=>{x.fillStyle='#fff';x.font=`700 38px ${BC}`;x.textAlign='left';x.fillText(hv,90,y);x.textAlign='right';x.fillText(av,W-90,y);x.textAlign='center';x.fillStyle='#e9b7a9';x.font=`600 26px ${BA}`;x.fillText(l.toUpperCase(),W/2,y-4);
   const hn=parseFloat(hv)||0,an=parseFloat(av)||0,t=hn+an||1,bw=W-180,by=y+16;x.fillStyle='#ffffff1a';x.fillRect(90,by,bw,10);x.fillStyle='#e3241b';x.fillRect(90,by,bw*hn/t-3,10);x.fillStyle='#f4ead6';x.fillRect(90+bw*hn/t+3,by,bw*an/t-3,10);y+=96})}
 x.setTransform(1,0,0,1,0,0);x.textAlign='center';x.fillStyle='#ffffff8c';x.font=`600 28px ${BA}`;x.letterSpacing='3px';x.fillText('castaycorajesvq.github.io/App  ·  @castaycorajesvq',W/2,H-50);x.letterSpacing='0px';
 x.fillStyle='#e3241b';x.fillRect(0,H-10,W,10);
 return c;
}
async function shareCard(e,btn){
 if(btn){btn.disabled=true;btn.classList.add('busy')}
 try{
  try{await document.fonts.ready}catch(_){}
  try{await document.fonts.load('66px Federant')}catch(_){}
  const lg=await new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src='logo.png'});
  const cr=await Promise.all([loadCrest(e.home.logo),loadCrest(e.away.logo)]);
  const toBlob=c=>new Promise((ok,ko)=>{try{c.toBlob(b=>b?ok(b):ko(new Error('blob')),'image/png')}catch(err){ko(err)}});
  let blob;try{blob=await toBlob(drawCard(e,cr,lg))}catch(_){blob=await toBlob(drawCard(e,[null,null],lg))}
  const h=e.home,a=e.away,R=rival(e),rh=xHandle(R),cm=e.lg==='esp.copa_del_rey'?'@rfef #CopaDelRey':'@LaLiga';
  const text=`${h.name} ${h.score??0}-${a.score??0} ${a.name}${h.pso!=null&&a.pso!=null?` (pen. ${h.pso}-${a.pso})`:''}\n\n@SevillaFC${rh?' '+rh:''} ${cm} #VamosMiSevilla\n\nhttps://castaycorajesvq.github.io/App/`;
  const file=new File([blob],`${h.name}-${a.name}.png`.replace(/\s+/g,'_'),{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text}).catch(()=>{})}
  else{const u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download=file.name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);window.open('https://x.com/intent/tweet?text='+encodeURIComponent(text),'_blank','noopener')}
 }finally{if(btn){btn.disabled=false;btn.classList.remove('busy')}}
}
function render(){if(S.view==='clasificacion')renderTabla();else if(S.view==='jornada')renderJornada();else if(S.view==='sevilla')renderSevilla();avisaCopia()}
document.addEventListener('click',ev=>{
 if(!ev.target.closest('#v-datos'))return;
 const jb=ev.target.closest('[data-j]');if(jb){const d=jb.dataset.j;if(d==='r'){J.fail=false}else{const nn=d==='0'?J.n0:Math.max(1,Math.min(38,J.n+(+d)));J.slide=nn>J.n?1:nn<J.n?-1:0;J.n=nn}J.focus=true;renderJornada();return}
 if(ev.target.closest('[data-act=retry]')){S.err=null;if(old.jr){const r=J.rounds.get(J.n0);if(r)r.at=0}render();refresh(true);return}
 if(ev.target.closest('[data-act=cal]')){openCal();return}
 const tr=ev.target.closest('[data-team]');if(tr){openDuel(tr.dataset.team);return}
 const mx=ev.target.closest('.mx[data-svq]');if(mx){const e=S.svq.find(x=>x.id===mx.dataset.svq)||S.svq.find(x=>dayKey(x.date)===mx.dataset.day);if(e){openSheet(e.id,e.state==='post')}return}
 if(ev.target.closest('.hero [data-act=radio]')){window.CYC&&window.CYC.play();return}
 const t=ev.target.closest('.tk,.bt');if(t)openSheet(t.dataset.id,!!ev.target.closest('[data-play]'));
});
let jq=false;
onSwipe($('d-jornada'),d=>{if(!J.n)return;const n=Math.max(1,Math.min(38,J.n+d));if(n===J.n)return;J.n=n;J.focus=true;J.slide=d;renderJornada()});
function jSticky(){jq=false;const jn=$('jnav'),st=$('stabs');if(!jn||!st)return;const sh=st.offsetHeight;document.documentElement.style.setProperty('--sth',sh+'px');
 jn.classList.toggle('mini',scrollY>60&&jn.getBoundingClientRect().top<=parseFloat(getComputedStyle(jn).top)+2)}
addEventListener('scroll',()=>{if(S.view==='jornada'&&!jq){jq=true;requestAnimationFrame(jSticky)}},{passive:true});
window.CYCDatos={show(v,partido){
 S.view=v;S.pide=partido||null;if(partido&&sheet)sheet.hidden=true;clearInterval(S.tick);if(v==='sevilla')ecgUser=null;
 if(!v){clearTimeout(S.timer);return}
 render();
 if(v==='sevilla')S.tick=setInterval(cdTick,1000);
 if(!S.at||Date.now()-S.at>25000||(v==='sevilla'&&!S.svq.length))refresh(v==='sevilla');else schedule();
}};
window.dispatchEvent(new Event('cycdatos'));
})();
