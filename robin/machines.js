// Graphismes vectoriels embarqués, sans bibliothèques ni accès réseau.
let ms=null,selected=null,lastRotation=null,lastArrowZone=0;
const arrowNames=['Flèche blanche','Flèche bleue','Flèche verte','Flèche rouge'],arrowColors=['#fff7dd','#378de1','#58b35b','#e74e42'];
const rings=['#e9b837','#b83c30','#296cb4','#548a3c','#e5d2a4'];
function initMachine(id){selected=null;lastRotation=null;lastArrowZone=0;if(id===16)selected=0;ms=id===6?[4,2,5,0]:id===16?[0,0,0,0]:id===24?[0,0,0]:{left:[],right:[]};}
function redraw(){const stage=document.getElementById('machine-stage');if(stage)stage.innerHTML=machineArt(machine.id);msg('');}
function rotateWheel(i,d){const previous=ms[i];ms[i]=(ms[i]+d+6)%6;lastRotation={i,from:-previous*60,to:-previous*60-d*60};redraw();lastRotation=null;}
let swipeStart=null;
function wheelDown(e,i){swipeStart={i,x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture?.(e.pointerId)}
function wheelUp(e,i){if(swipeStart?.i!==i)return;const dx=e.clientX-swipeStart.x,dy=e.clientY-swipeStart.y;swipeStart=null;rotateWheel(i,Math.abs(dx)>12||Math.abs(dy)>12?(Math.abs(dx)>Math.abs(dy)?(dx>0?-1:1):(dy>0?-1:1)):1)}
function glyph(i){return [
'<circle r="8"/><path d="M0 -15V-11 M0 11V15 M-15 0H-11 M11 0H15 M-11 -11L-8 -8 M11 -11L8 -8 M-11 11L-8 8 M11 11L8 8"/>',
'<path d="M-5 -3L-10 -7L-12 -14 M-10 -7L-15 -9 M-8 -8L-5 -13 M5 -3L10 -7L12 -14 M10 -7L15 -9 M8 -8L5 -13 M-5 -3L-11 0L-5 5L-3 12Q0 16 3 12L5 5L11 0L5 -3Z"/>',
'<path d="M0 13V0 M-5 13H5 M0 3L-7 -4 M0 0L7 -7 M-10 2Q-17 -3 -10 -9Q-12 -15 -3 -14Q1 -20 6 -13Q15 -15 14 -6Q20 1 11 5Q6 10 0 5Q-5 9 -10 2Z"/>',
'<path d="M7 -13A15 15 0 1 0 7 13A15 15 0 0 1 7 -13Z"/>',
'<path d="M-13 9L-16 -7L-7 0L0 -12L7 0L16 -7L13 9Z M-13 13H13"/>',
'<path d="M0 -15Q-8 -6 0 3Q-8 -10 -14 -3Q-18 6 -9 8Q-12 3 -6 3L-2 8H2L6 3Q12 3 9 8Q18 6 14 -3Q8 -10 0 3 M-6 8H6 M0 8V15"/>' ][i]}
function wheelSVG(i){const value=ms[i];return `<svg viewBox="0 0 180 190" role="img" aria-label="Roue ${i+1}, ${machine.options[value]}" onpointerdown="wheelDown(event,${i})" onpointerup="wheelUp(event,${i})" onpointercancel="swipeStart=null"><defs><clipPath id="wheelclip${i}"><circle r="79"/></clipPath><radialGradient id="rim${i}"><stop offset=".8" stop-color="#9e8d70"/><stop offset=".94" stop-color="#51483b"/><stop offset="1" stop-color="#aa9675"/></radialGradient><radialGradient id="axle${i}"><stop stop-color="#d4b674"/><stop offset=".55" stop-color="#866037"/><stop offset="1" stop-color="#392819"/></radialGradient></defs><circle cx="90" cy="99" r="85" fill="url(#rim${i})" stroke="#453a2c" stroke-width="2"/><g transform="translate(90 99)"><g transform="rotate(${-value*60})">${lastRotation?.i===i?`<animateTransform attributeName="transform" type="rotate" from="${lastRotation.from} 0 0" to="${lastRotation.to} 0 0" dur="0.16s" fill="remove"/>`:''}<image href="stone159.webp" x="-79" y="-79" width="158" height="158" preserveAspectRatio="xMidYMid slice" clip-path="url(#wheelclip${i})"/><circle r="76" fill="none" stroke="#594938" stroke-width="3"/><circle r="72" fill="none" stroke="#c2b198" stroke-opacity=".6" stroke-width="1"/>${Array.from({length:6},(_,j)=>`<g transform="rotate(${j*60}) translate(0 -53)"><circle r="23" fill="#24190f" opacity=".65"/><image href="symbol159-${j}.webp" x="-22" y="-22" width="44" height="44"/></g>`).join('')}<circle r="17" fill="url(#axle${i})" stroke="#48321d" stroke-width="2"/><circle r="7" fill="#513921" stroke="#bb9354"/></g></g><path d="M76 5H104L90 27Z" fill="#b89046" stroke="#50361c" stroke-width="2"/></svg>`;}
function chooseArrow(i){selected=i;redraw()}
function placeArrow(z){if(selected===null){msg('Choisissez d’abord une flèche.');return}if(ms.some((x,i)=>x===z&&i!==selected)){msg('Cette zone est déjà occupée.');return}ms[selected]=z;lastArrowZone=z;selected=ms.indexOf(0);if(selected<0)selected=null;redraw();try{if(typeof soundOn!=='undefined'&&soundOn){const hit=new Audio('impact-fleche.wav');hit.volume=.6;hit.play().catch(()=>{});}}catch(e){}}
// V16.2 — photographic scene; calibrated elliptical target, five concentric zones.
const photoTarget={cx:736,cy:505,rx:426,ry:433,limits:[.235,.375,.515,.735,1]};
function archeryZone(x,y){const {cx,cy,rx,ry,limits}=photoTarget;const r=Math.hypot((x-cx)/rx,(y-cy)/ry);const i=limits.findIndex(v=>r<=v);return i<0?0:i+1;}
let arrowImpact=null;
function targetTap(e){const svg=e.currentTarget,pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const p=pt.matrixTransform(svg.getScreenCTM().inverse());const z=archeryZone(p.x,p.y);if(!z)return;arrowImpact=selected;placeArrow(z);arrowImpact=null;}
function targetSVG(){const {cx,cy,rx,ry,limits}=photoTarget;return `<svg viewBox="0 0 1448 1086" role="img" aria-label="Cible en paille à cinq zones, du centre vers l’extérieur" onpointerup="targetTap(event)"><image href="archery167-target.webp" width="1448" height="1086"/>${ms.map((z,i)=>{if(!z)return '';const angle=[-146,-48,150,-12][i]*Math.PI/180,r=(limits[z-1]+(limits[z-2]||0))/2,x=cx+rx*r*Math.cos(angle),y=cy+ry*r*Math.sin(angle);const rot=[-56,60,-79,74][i];return `<g transform="translate(${x} ${y}) rotate(${rot})"><g ${arrowImpact===i?'class="arrow-hit162"':''}><image href="arrow162-${i}.webp" x="-38" y="-260" width="76" height="260" preserveAspectRatio="xMidYMax meet" style="filter:drop-shadow(5px 7px 3px #0008)"/></g></g>`}).join('')}</svg>`;}
function gearSVG(n){return n?`<img class="gear-photo163" style="--gear-size:${55+n*1.6}%" src="gear163-${n}.webp" alt="">`:'';}
const gearPositions163=[[409,266],[857,608],[1172,266]];
function gearBoard163(){return `<div class="gear-scene163"><img class="gear-back163" src="gears163-board.webp" alt="Mécanisme médiéval en bois et fer patiné">${ms.map((n,i)=>`<button class="gear-axis163" style="left:${gearPositions163[i][0]/1672*100}%;top:${gearPositions163[i][1]/941*100}%" aria-label="Axe ${i+1}${n?', '+n+' dents':''}" onclick="placeGear(${i})">${gearSVG(n)}<span class="gear-label163">Axe ${i+1}${n?' · '+n+' dents':''}</span></button>`).join('')}</div>`;}
function chooseGear(n){selected=n;redraw()}
function placeGear(i){if(selected===null){if(ms[i]){ms[i]=0;redraw()}else msg('Choisissez un engrenage.');return}const old=ms.indexOf(selected);if(old>=0)ms[old]=0;ms[i]=selected;selected=null;redraw()}
// V16.4 — Pointer Events: même geste à la souris, au doigt et au stylet.
let weightDrag164=null, balanceFrom164=null;
function chooseWeight(n){selected=n;redraw()}
function balanceTilt164(){const l=23+ms.left.reduce((a,b)=>a+b,0),r=ms.right.reduce((a,b)=>a+b,0);return Math.max(-12,Math.min(12,(r-l)*.45));}
function moveWeight164(n,side){
 if(!machine.options.includes(n)||!['left','right','tray'].includes(side))return;
 balanceFrom164=balanceTilt164();
 ms.left=ms.left.filter(x=>x!==n);ms.right=ms.right.filter(x=>x!==n);
 if(side!=='tray')ms[side].push(n);
 selected=null;redraw();balanceFrom164=null;
}
function placeWeight(side){if(selected===null){msg('Choisissez un poids.');return}const old=side!=='tray'&&ms[side].includes(selected);moveWeight164(selected,old?'tray':side)}
function weightDrop164(x,y){const el=document.elementFromPoint(x,y);return el?.closest('[data-weight-drop]')?.getAttribute('data-weight-drop')||null;}
function weightDown164(e,n){
 if(weightDrag164||e.button!==0||e.isPrimary===false||!machine.options.includes(n))return;
 const stage=document.getElementById('machine-stage');if(!stage)return;
 e.preventDefault();e.stopPropagation();
 const ghost=document.createElement('img');ghost.src='weight159-'+n+'.webp';ghost.className='weight-ghost164';ghost.alt='';ghost.setAttribute('aria-hidden','true');ghost.draggable=false;
 const source=e.currentTarget;source.classList.add('weight-drag-source164');
 const drag={n,id:e.pointerId,stage,source,ghost,x:e.clientX,y:e.clientY,moved:false,drop:null};weightDrag164=drag;
 document.body.appendChild(ghost);
 function position(ev){ghost.style.left=ev.clientX+'px';ghost.style.top=ev.clientY+'px';}
 position(e);
 function clearHighlight(){stage.querySelectorAll('.weight-drop-hover164').forEach(el=>el.classList.remove('weight-drop-hover164'));}
 function move(ev){if(weightDrag164!==drag||ev.pointerId!==drag.id)return;ev.preventDefault();position(ev);if(Math.hypot(ev.clientX-drag.x,ev.clientY-drag.y)>5)drag.moved=true;clearHighlight();drag.drop=weightDrop164(ev.clientX,ev.clientY);if(drag.drop)stage.querySelectorAll('[data-weight-drop="'+drag.drop+'"]').forEach(el=>el.classList.add('weight-drop-hover164'));}
 function finish(ev,cancel=false){if(weightDrag164!==drag||ev.pointerId!==drag.id)return;ev.preventDefault();const side=cancel?null:weightDrop164(ev.clientX,ev.clientY);const moved=drag.moved||Math.hypot(ev.clientX-drag.x,ev.clientY-drag.y)>5;
  weightDrag164=null;clearHighlight();source.classList.remove('weight-drag-source164');ghost.remove();stage.removeEventListener('pointermove',move);stage.removeEventListener('pointerup',up);stage.removeEventListener('pointercancel',abort);stage.removeEventListener('lostpointercapture',abort);if(stage.hasPointerCapture?.(drag.id))stage.releasePointerCapture(drag.id);
  if(cancel)return;if(moved){if(side)moveWeight164(n,side);}else chooseWeight(n);
 }
 function up(ev){finish(ev)}function abort(ev){finish(ev,true)}
 stage.addEventListener('pointermove',move,{passive:false});stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',abort);stage.addEventListener('lostpointercapture',abort);
 try{stage.setPointerCapture(e.pointerId)}catch(err){abort(e)}
}
function balanceSVG(){const l=23+ms.left.reduce((a,b)=>a+b,0),r=ms.right.reduce((a,b)=>a+b,0),tilt=balanceTilt164(),rad=tilt*Math.PI/180,dy=110*Math.sin(rad),dx=110*Math.cos(rad);const anim=balanceFrom164!==null&&balanceFrom164!==tilt,oldRad=(balanceFrom164??tilt)*Math.PI/180,oldDx=110*Math.cos(oldRad),oldDy=110*Math.sin(oldRad);
 const weights=(arr,x,y)=>arr.map((n,i)=>{const xx=x+(i-(arr.length-1)/2)*29-14;return `<image href="weight159-${n}.webp" x="${xx}" y="${y-32}" width="28" height="32" preserveAspectRatio="xMidYMax meet" ${n===23?'pointer-events="none"':`class="pan-weight164" role="button" tabindex="0" aria-label="Déplacer ${n} livres" onpointerdown="weightDown164(event,${n})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();chooseWeight(${n})}"`} />`}).join('');
 return `<svg viewBox="0 0 460 210" role="group" aria-label="Balance, gauche ${l} livres, droite ${r} livres"><image href="scale-stand159.webp" x="188" y="15" width="84" height="150" preserveAspectRatio="none"/><g transform="rotate(${tilt} 230 37)">${anim?`<animateTransform attributeName="transform" type="rotate" from="${balanceFrom164} 230 37" to="${tilt} 230 37" dur=".32s" fill="remove"/>`:''}<image href="scale-beam159.webp" x="110" y="20" width="240" height="33" preserveAspectRatio="none"/></g>${[[230-dx,-dy,[23,...ms.left],l,'left',dx-oldDx,dy-oldDy],[230+dx,dy,ms.right,r,'right',oldDx-dx,oldDy-dy]].map(([x,y,a,sum,side,ox,oy])=>`<g data-weight-drop="${side}">${anim?`<animateTransform attributeName="transform" type="translate" from="${ox} ${oy}" to="0 0" dur=".32s" fill="remove"/>`:''}<image href="scale-pan159.webp" x="${x-58}" y="${37+y}" width="116" height="111" preserveAspectRatio="none"/><rect class="pan-hit164" x="${x-69}" y="${50+y}" width="138" height="112" rx="8" fill="transparent" onclick="if(selected!==null)placeWeight('${side}')"/>${weights(a,x,130+y)}<text x="${x}" y="${169+y}" text-anchor="middle" font-size="15" font-weight="bold" fill="#fff1cd" stroke="#20170d" stroke-width=".6" paint-order="stroke" pointer-events="none">${sum} livres</text></g>`).join('')}</svg>`}
function machineArt(id){if(id===6)return `<div class="wheel-grid">${ms.map((v,i)=>`<div class="wheel-unit">${wheelSVG(i)}<div class="wheel-control"><button aria-label="Roue ${i+1} précédent" onclick="rotateWheel(${i},-1)">‹</button><span class="wheel-label">${machine.options[v]}</span><button aria-label="Roue ${i+1} suivant" onclick="rotateWheel(${i},1)">›</button></div></div>`).join('')}</div>`;
if(id===16)return `<div class="arrow-list">${arrowNames.map((n,i)=>`<button onclick="chooseArrow(${i})" aria-pressed="${selected===i}"><span class="arrow-dot" style="background:${arrowColors[i]}"></span>${n}<strong>${ms[i]?'Zone '+ms[i]:'—'}</strong></button>`).join('')}</div><div class="target-wrap">${targetSVG()}</div>`;
if(id===24)return `${gearBoard163()}<div class="gear-tray gear-tray163">${machine.options.map(n=>`<button aria-pressed="${selected===n}" onclick="chooseGear(${n})">${gearSVG(n)}<span>${n} dents${ms.includes(n)?' ✓':''}</span></button>`).join('')}</div>`;
return `${balanceSVG()}<div class="weight-tray" data-weight-drop="tray">${machine.options.map(n=>{const side=ms.left.includes(n)?'Gauche':ms.right.includes(n)?'Droite':null;return `<button data-weight="${n}" ${side?'disabled class="weight-used165"':`aria-pressed="${selected===n}" onpointerdown="weightDown164(event,${n})" onclick="if(event.detail===0)chooseWeight(${n})"`}><img draggable="false" class="weight-art159" src="weight159-${n}.webp" alt="">${n} livres<small>${side||'Libre'}</small></button>`}).join('')}</div><div class="pan-buttons"><button onclick="placeWeight('left')">Gauche</button><button onclick="placeWeight('tray')">Retirer</button><button onclick="placeWeight('right')">Droite</button></div>`;}
function machineView(){const id=machine.id,sub={6:'Touchez ou faites tourner les roues. Alignez les quatre symboles sous les repères.',16:'Sélectionnez une flèche, puis touchez sa zone directement sur la cible.',24:'Choisissez un engrenage puis un axe. Touchez un axe seul pour le vider.',40:'Glissez les poids sur les plateaux. Pour les retirer, ramenez-les dans la réserve. Deux à gauche, trois à droite.'}[id];return `<h2>${fmt(id)} · ${machine.name}</h2><p class="machine-sub">${sub}</p><div id="machine-stage" class="machine-stage machine-${id} ${id===16?'archery-stage':id===24?'gear-stage':id===40?'balance-stage':''}">${machineArt(id)}</div><div class="machine-controls"><button onclick="initMachine(machine.id);redraw()">Réinitialiser</button><button class="gold" onclick="checkMachine()">${id===24?'Tourner la manivelle':'Valider'}</button></div>`;}
function machineValue(){return machine.id===6?ms.map(i=>machine.options[i]):ms;}
