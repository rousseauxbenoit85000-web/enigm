/* Independent randomized effects, stopped when the scene is hidden. */
(function(){
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  function effect(id,inGame,cls,onRange,offRange,faulty){
    var el=document.getElementById(id);if(!el)return;
    var timer=null,on=false,pulses=0;
    function eligible(){return !document.hidden&&!reduced.matches&&document.body.classList.contains('manoir-playing')===inGame;}
    function reset(){clearTimeout(timer);timer=null;on=false;pulses=0;el.classList.remove(cls);}
    function rand(a){return a[0]+Math.random()*(a[1]-a[0]);}
    function queue(delay){timer=setTimeout(step,delay);}
    function step(){timer=null;if(!eligible()){reset();return;}
      on=!on;el.classList.toggle(cls,on);
      if(faulty){
        if(on&&pulses===0)pulses=2+Math.floor(Math.random()*2);
        if(on){queue(rand([220,510]));return;}
        if(--pulses>0){queue(rand([190,420]));return;}
        pulses=0;queue(rand(offRange));return;
      }
      queue(rand(on?onRange:offRange));
    }
    function sync(){if(!eligible())reset();else if(timer===null)queue(rand(offRange));}
    document.addEventListener('visibilitychange',sync);new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
    if(reduced.addEventListener)reduced.addEventListener('change',sync);sync();
  }
  effect('manoir-fenetre-haute',false,'eteinte',[1800,4100],[6300,15800],false);
  effect('manoir-lampe-entree',false,'eteinte',[220,510],[5500,14300],true);
  effect('manoir-crane',true,'allume',[1500,2800],[10000,27000],false);
})();
