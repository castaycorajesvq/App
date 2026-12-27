/* Cánticos originales de Biris Norte: suenan durante todo el camino con el reproductor oficial de YouTube, en una esquina y siempre a la vista
   (YouTube obliga a que se vea y no deja sacar solo el audio). No se copia nada. En iPhone el volumen lo manda el teléfono. */
const ID='gMhMEz3Zkjk';
export function cantos(S){
  const caja=document.querySelector('#cant'); let pl=null,ok=false,suena=false,vol=-1,parada=false,fuera=false,espera=0;
  const quita=()=>{ S.yt=suena=false; clearTimeout(espera); try{ pl&&pl.destroy&&pl.destroy(); }catch(e){} pl=null; ok=false; caja.className=''; caja.hidden=true; };
  const pon=()=>{ if(!ok||!fuera) return; caja.classList.add('juego'); try{ pl.playVideo(); }catch(e){} espera=setTimeout(()=>{ if(ok&&!suena) caja.classList.add('pide'); },2600); };
  const abre=()=>{ if(!window.YT||!YT.Player) return; caja.hidden=false; pl=new YT.Player('yt',{host:'https://www.youtube-nocookie.com',width:'100%',height:'100%',videoId:ID,playerVars:{playsinline:1,rel:0,loop:1,playlist:ID,origin:location.origin},events:{onReady(){ ok=true; pon(); },onStateChange(e){ suena=e.data===1||e.data===3; S.yt=suena; if(suena) caja.classList.remove('pide'); if(e.data===1&&vol>=0) try{ pl.setVolume(vol); }catch(x){} },onError:quita}}); };
  if(window.YT&&YT.Player) abre(); else { window.onYouTubeIframeAPIReady=abre; const s=document.createElement('script'); s.src='https://www.youtube.com/iframe_api'; s.async=true; s.onerror=quita; document.head.append(s); }
  document.querySelector('#cantx').onclick=quita;
  return { sale(){ fuera=true; pon(); },        // dentro del toque de «Salir de casa»: así el navegador deja que arranque solo
    nivel(v){ v=Math.round(v*100); if(ok&&pl&&Math.abs(v-vol)>2){ vol=v; try{ pl.setVolume(v); }catch(e){} } },
    mudo(m){ if(ok&&pl) try{ m?pl.mute():pl.unMute(); }catch(e){} },
    pausa(p){ if(!ok||!pl) return; try{ if(p){ if(suena){ parada=true; pl.pauseVideo(); } } else if(parada){ parada=false; pl.playVideo(); } }catch(e){} },
    get suena(){ return suena; } };
}
