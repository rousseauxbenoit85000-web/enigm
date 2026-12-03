/* Fenetre gauche : alternance non periodique, sans GIF. */
(function(){
  var el=document.getElementById('manoir-fenetre-gauche');
  if(!el)return;
  var timer=null, off=false;
  function stop(){clearTimeout(timer);timer=null;off=false;el.classList.remove('eteinte');}
  function schedule(){if(timer!==null)return;var min=off?1800:3500,max=off?5700:12000;timer=setTimeout(function(){timer=null;if(document.hidden||document.body.classList.contains('manoir-playing')){stop();return;}off=!off;el.classList.toggle('eteinte',off);schedule();},min+Math.random()*(max-min));}
  function sync(){if(document.hidden||document.body.classList.contains('manoir-playing'))stop();else schedule();}
  document.addEventListener('visibilitychange',sync);
  new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
  sync();
})();
