/* Cánticos originales: el vídeo de YouTube suena en su propio reproductor oficial, siempre a la vista (lo exige YouTube).
   No se copia ni se extrae el audio. En iPhone el volumen lo manda el teléfono; en ordenador sube y baja con la distancia. */
const ID='gMhMEz3Zkjk';
export function cantos(S){
  const caja=document.querySelector('#cant'); let pl=null,ok=false,suena=false,vol=-1,parada=false;
  const quita=()=>{ S.yt=suena=false; try{ pl&&pl.destroy&&pl.destroy(); }catch(e){} pl=null; ok=false; caja.className=''; caja.hidden=true; };
  const abre=()=>{ if(!window.YT||!YT.Player) return; pl=new YT.Player('yt',{host:'https://www.youtube-nocookie.com',width:'100%',height:'100%',videoId:ID,playerVars:{playsinline:1,rel:0,loop:1,playlist:ID,origin:location.origin},events:{onReady(){ ok=true; caja.hidden=false; caja.classList.add('lista'); },onStateChange(e){ suena=e.data===1||e.data===3; S.yt=suena; caja.classList.toggle('suena',suena); if(e.data===1&&vol>=0) try{ pl.setVolume(vol); }catch(x){} },onError:quita}}); };
  if(window.YT&&YT.Player) abre(); else { window.onYouTubeIframeAPIReady=abre; const s=document.createElement('script'); s.src='https://www.youtube.com/iframe_api'; s.async=true; s.onerror=quita; document.head.append(s); }
  document.querySelector('#cantx').onclick=quita;
  return { sale(){ if(ok&&suena) caja.classList.add('juego'); else quita(); },
    nivel(v){ v=Math.round(v*100); if(ok&&pl&&Math.abs(v-vol)>2){ vol=v; try{ pl.setVolume(v); }catch(e){} } },
    mudo(m){ if(ok&&pl) try{ m?pl.mute():pl.unMute(); }catch(e){} },
    pausa(p){ if(!ok||!pl) return; try{ if(p){ if(suena){ parada=true; pl.pauseVideo(); } } else if(parada){ parada=false; pl.playVideo(); } }catch(e){} },
    get suena(){ return suena; } };
}
