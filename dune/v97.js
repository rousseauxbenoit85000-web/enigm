(()=>{
 const input=$('card'),keys=$('hintKeys97'),list=$('hintList'),panel=$('hintPanel');
 function clearResult(){selected=null;window.lastHintSignature=null;list.replaceChildren();}
 for(const key of ['1','2','3','4','5','6','7','8','9','⌫','0','OK']){
  const b=document.createElement('button');b.type='button';b.textContent=key;
  if(key==='OK')b.className='hintConfirm97';
  b.setAttribute('aria-label',key==='⌫'?'Effacer':key==='OK'?'Rechercher les indices':key);
  b.onclick=()=>{if(key==='OK'){const n=Number(input.value);if(!/^\d{1,2}$/.test(input.value)||n<1||n>60){clearResult();list.textContent='Saisissez un numéro de carte de 1 à 60.';return;}$('findHint').onclick();return;}clearResult();input.value=key==='⌫'?input.value.slice(0,-1):(input.value+key).slice(0,2);};keys.append(b);
 }
 const original=$('hintToggle').onclick;$('hintToggle').onclick=function(){if(panel.hidden){input.value='';clearResult();}original.call(this);};
})();
