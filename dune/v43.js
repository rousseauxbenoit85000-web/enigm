(()=>{
const main=document.querySelector('main');
const overlay=document.createElement('div');overlay.id='overlay43';overlay.hidden=true;overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.innerHTML='<div id="dialog43"><div id="content43"></div><button id="close43">Fermer</button></div>';document.body.append(overlay);
const dialog=$('dialog43'),content=$('content43');let current=null, marker=null;
function close(){if(current){current.hidden=true;if(marker)marker.replaceWith(current);current=null;marker=null;}content.replaceChildren();overlay.hidden=true;}
$('close43').onclick=close;
function show(el){close();marker=document.createComment('panel');el.before(marker);current=el;content.append(el);el.hidden=false;overlay.hidden=false;fit();}
for(const [button,id] of [['hintToggle','hintPanel'],['machineToggle','machinePanel']]){const b=$(button),el=$(id),original=b.onclick;b.onclick=()=>{if(current===el){close();return}close();original.call(b);if(!el.hidden)show(el);};}
const viewport=()=>window.visualViewport?.height||innerHeight;
function fit(){let height=viewport(),onHome=!$('home').hidden;document.body.classList.toggle('home-screen',onHome);let reserved=onHome?height*.34:0,available=Math.max(80,height-reserved-4);let scale=Math.min(1,available/Math.max(1,main.offsetHeight));main.style.transform=`translateX(-50%) scale(${scale})`;main.style.top=(reserved+Math.max(0,(available-main.offsetHeight*scale)/2))+'px';if(!overlay.hidden){dialog.style.transform=`scale(${Math.min(1,(height-12)/Math.max(1,dialog.offsetHeight))})`;}let card=$('cardResult').querySelector('section');if(!$('cardResult').hidden)card.style.transform=`scale(${Math.min(1,(height-12)/Math.max(1,card.offsetHeight))})`;}
const ro=new ResizeObserver(fit);[main,dialog,$('cardResult').querySelector('section')].forEach(el=>ro.observe(el));window.addEventListener('resize',fit);window.visualViewport?.addEventListener('resize',fit);
new MutationObserver(()=>{if(current&&current.hidden)close();if(!$('cardResult').hidden&&!overlay.hidden)close();fit()}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['hidden']});
let prevHome=home;home=function(){closeConfirm45();close();prevHome();fit()};$('back').onclick=home;let prevFinish=finish;finish=function(win){closeConfirm45();close();prevFinish(win);fit()};fit();
})();

let confirmAction45=null;
function closeConfirm45(){ $('confirm45').hidden=true;confirmAction45=null; }
function ask45(title,message,detail,cancel,accept,action){$('confirmTitle').textContent=title;$('confirmText').textContent=message;$('confirmDetail').textContent=detail;$('confirmCancel').textContent=cancel;$('confirmAccept').textContent=accept;confirmAction45=action;$('confirm45').hidden=false;$('confirmCancel').focus();}
$('confirmCancel').onclick=closeConfirm45;$('confirmAccept').onclick=()=>{let action=confirmAction45;closeConfirm45();if(action)action()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('confirm45').hidden)closeConfirm45()});
