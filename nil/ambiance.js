
"use strict";
(() => {
  const track=document.getElementById("nil-ambiance");
  if(!track)return;
  track.volume=.37;
  const storageKey="fr.enigm.nil.sound.muted";
  let muted=false;
  try{muted=localStorage.getItem(storageKey)==="1";}catch(_){}
  let foreground=true, pageActive=true;
  const sync=()=>{
    if(muted||!foreground||!pageActive||document.hidden){track.pause();return;}
    if(track.paused)track.play()?.catch(()=>{});
  };
  window.nilAudioForeground=enabled=>{foreground=enabled===true;sync();};
  window.NilAudio={get muted(){return muted;},setMuted(value){muted=value===true;try{localStorage.setItem(storageKey,muted?"1":"0");}catch(_){}sync();}};
  document.addEventListener("visibilitychange",sync);
  document.addEventListener("pointerup",sync,{passive:true});
  document.addEventListener("keydown",sync);
  window.addEventListener("pagehide",()=>{pageActive=false;sync();});
  window.addEventListener("pageshow",()=>{pageActive=true;sync();});
  sync();
})();
