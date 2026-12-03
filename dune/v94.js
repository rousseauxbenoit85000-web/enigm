/* Dune V6.1 — seven direct-manipulation puzzles. Printed clues stay unchanged. */
const optical94={mirrors:[[1,3],[1,1],[4,1]],source:[0,3],lens:[4,2],target:[4,3]};
// 0=/, 1=\, 2=horizontal, 3=vertical. Ray follows specular reflections on the grid.
function trace94(m){let [x,y]=optical94.source,dx=1,dy=0,path=[[x,y]],seen=new Set(),throughLens=false;
 for(let i=0;i<32;i++){x+=dx;y+=dy;path.push([x,y]);if(x===4&&y===2&&dy===1)throughLens=true;
  if(x===4&&y===3)return {path,hit:dy===1,throughLens};if(x<0||x>5||y<0||y>4)break;
  let k=[x,y,dx,dy].join(',');if(seen.has(k))break;seen.add(k);const j=optical94.mirrors.findIndex(p=>p[0]===x&&p[1]===y);
  if(j>=0){switch(m[j]){case 0:[dx,dy]=[-dy,-dx];break;case 1:[dx,dy]=[dy,dx];break;case 2:dy=-dy;break;case 3:dx=-dx;break;}}
 }return {path,hit:false,throughLens};}
const hydraulicTargets94=[1,1,1];
function hydraulicLevels94(parts,opened){return parts.map((v,i)=>v===i&&opened[i]?1:0)}
function hydraulic94(parts,opened){return parts.every((v,i)=>v===i)&&opened.every(Boolean)}
// Restore the physical projection card and all the visual results of machine 36.
const receipt94base=receipt92;
receipt92=function(n,type){const r=receipt94base(n,type);if(n===6&&type==='combinaison')r.draw=state92()['machine:6']?'Aucune':'22';if(n===6&&type==='machine')r.discard='20 + 21 + 22';return r};
duneMachines[22][1]='Projection secrète';
duneMachines[26][1]='Cryptographe impérial';
puzzles[5].hints=['Installez la lentille, puis suivez le trajet du rayon.','Chaque miroir doit renvoyer le rayon vers le miroir suivant, puis vers le capteur.','M1 /, M2 /, M3 \\ ; installez la lentille et choisissez le faisceau étroit.'];
puzzles[14].hints=['Comparez les formes des cartes 37 à 39 aux logements.','Ouvrez les vannes pour alimenter les trois chambres de culture.','Placez le module, le cristal et le catalyseur dans leurs logements respectifs, puis ouvrez les trois vannes.'];
function el94(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function drawDuneMachine(card){
 setMachineContext89("work",card);
 disposeScene92();disposeScene92=()=>{};
 const [n,title]=duneMachines[card];
 $('machineTitle89').textContent='Carte '+String(card).padStart(2,'0')+' · '+title;
 machineBody.replaceChildren();
 if(state92()['machine:'+n]){machineBody.append(makeButton('Voir le résultat',()=>{closeDuneMachine();showReceipt92(receipt92(n,'machine'))}));return}
 const loading=el94('div','machineLoading94');
 loading.innerHTML='<div class="machineLoadingCard94"><div class="machineLoadingSpinner94" aria-hidden="true"></div><strong>Initialisation de la machine…</strong><span>Préparation du mécanisme 3D et des textures photoréalistes.</span></div>';
 machineBody.append(loading);
 const token=String(card);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(machineLayer.hidden||machineLayer.dataset.card!==token||!machineBody.isConnected)return;
  drawDuneMachineCore94(card);
 }));
}
function drawDuneMachineCore94(card){
 setMachineContext89("work",card);
 disposeScene92();disposeScene92=()=>{};const [n,title,type,count]=duneMachines[card];$('machineTitle89').textContent='Carte '+String(card).padStart(2,'0')+' · '+title;machineBody.replaceChildren();
 if(state92()['machine:'+n]){machineBody.append(makeButton('Voir le résultat',()=>{closeDuneMachine();showReceipt92(receipt92(n,'machine'))}));return}
 const work=el94('div','work94'),body=el94('div','body94'),status=el94('p','status94');status.setAttribute('role','status');work.append(body);machineBody.append(work);work.setAttribute('data-card',String(card));
 const models=card===7?null:window.createDuneModels94?.();if(models){work.setAttribute('data-renderer',models.backend);disposeScene92=()=>models.dispose()}
 function image(kind,value,extra){return models?.image(kind,value,extra)||''}
 function imageTag(){let img=el94('img','model94');img.alt='';img.draggable=false;img.hidden=true;return img}
 function updateImage(img,kind,value,extra){const url=image(kind,value,extra);img.hidden=!url;if(url&&img.src!==url)img.src=url}
 function button(t,f,cls){let b=makeButton(t,()=>{if(!window.duneUnlocking)f()});if(cls)b.className=cls;return b}
 function feedback(){try{beep(260,1)}catch(e){}}
 function instruction(t){body.append(el94('p','instruction94',t))}
 let reset,valid,raw,live103=null;
 function attach103(fallback,api){live103=card===22?window.mountOptics107?.(body,fallback,api):[7,15,36,46,58].includes(card)?window.mountPhoto113?.(card,body,fallback,api):window.mountDune103?.(card,body,fallback,api);if(live103){const old=disposeScene92;disposeScene92=()=>{live103.dispose();old()}}}
 if(card===22){
  const m=[2,3,0],symbols=['／','＼','—','│'];let lens=false,focus=0;
  instruction('Touchez les miroirs, la lentille et la molette. Glissez sur le socle pour tourner la vue ; pincez pour zoomer.');
  const plot=el94('div','diagram94'),controls=el94('div','optics94'),mb=[];body.append(plot,controls);
  function cycleMirror(i){m[i]=(m[i]+1)%4;feedback();refresh()}
  for(let i=0;i<3;i++){let b=button('',()=>cycleMirror(i));b.setAttribute('data-mirror-button',i);mb.push(b);controls.append(b)}
  const lensButton=button('',()=>{lens=!lens;feedback();refresh()}),focusButton=button('',()=>{focus=(focus+1)%3;feedback();refresh()});controls.append(lensButton,focusButton);
  const xy=p=>[58+p[0]*80,36+p[1]*63];const pt=p=>xy(p).join(',');
  const art=(kind,value,x,y,sz)=>{let url=image(kind,value);return url?`<image href="${url}" x="${x-sz/2}" y="${y-sz/2}" width="${sz}" height="${sz}"/>`:''};
  function refresh(){let r=trace94(m),points=r.path.map(pt).join(' '),pass=r.throughLens&&lens,hit=pass&&focus===2&&r.hit;let idx=r.path.findIndex(p=>p[0]===4&&p[1]===2);
   let beam=pass&&idx>=0?[[r.path.slice(0,idx+1),9],[r.path.slice(idx),[12,7,2][focus]]]:[[r.path,9]];
   const mirrorArt=optical94.mirrors.map((p,i)=>{const [x,y]=xy(p);let a=[-45,45,0,90][m[i]];return `<g data-mirror94="${i}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="26" fill="#4c2b13" stroke="#d5a35b" stroke-width="2"/>${art('mirror',m[i],x,y,74)}<path d="M${x-19} ${y}H${x+19}" transform="rotate(${a} ${x} ${y})" stroke="#f8e6bf" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="29" fill="transparent"/><text x="${x}" y="${y-32}" text-anchor="middle" fill="#ffe0a2" font-size="15">M${i+1}</text></g>`}).join('');
   let [sx,sy]=xy(optical94.source),[lx,ly]=xy(optical94.lens),[tx,ty]=xy(optical94.target);
   plot.innerHTML=`<svg viewBox="0 0 510 306" role="img" aria-label="Trajet optique. Les miroirs et la lentille sont manipulables."><defs><pattern id="grid94" width="40" height="31.5" patternUnits="userSpaceOnUse"><path d="M40 0H0V31.5" fill="none" stroke="#936b37" stroke-opacity=".19"/></pattern><filter id="ray94"><feGaussianBlur stdDeviation="3"/></filter><clipPath id="clip94"><rect x="12" y="10" width="486" height="286" rx="8"/></clipPath></defs><rect x="12" y="10" width="486" height="286" rx="8" fill="#201207" stroke="#bd8846"/><rect x="13" y="11" width="484" height="284" fill="url(#grid94)"/>${[20,490].map(x=>[18,288].map(y=>`<circle cx="${x}" cy="${y}" r="3" fill="#b58a54"/>`).join('')).join('')}
    <g clip-path="url(#clip94)">${beam.map(([p,w])=>`<polyline points="${p.map(pt).join(' ')}" fill="none" stroke="#ff9d22" stroke-width="${w*2}" filter="url(#ray94)"/><polyline points="${p.map(pt).join(' ')}" fill="none" stroke="#ffd77f" stroke-width="${w}" stroke-linejoin="round" opacity=".8"/>`).join('')}</g>
    <circle cx="${sx}" cy="${sy}" r="22" fill="#de8b23" stroke="#ffe0a2" stroke-width="3"/>${art('source',1,sx,sy,62)}<text x="${sx}" y="${sy+37}" fill="#ffe0a2" text-anchor="middle" font-size="12">SOURCE</text>${mirrorArt}
    <g data-lens94="1" style="cursor:pointer"><circle cx="${lx}" cy="${ly}" r="17" fill="${lens?'#74cbe8':'#3b2b1d'}" stroke="#deb76e" stroke-width="3"/>${art('lens',Number(lens),lx,ly,60)}<circle cx="${lx}" cy="${ly}" r="25" fill="transparent"/><text x="${lx+31}" y="${ly+5}" fill="#ffe0a2" font-size="12">LENTILLE</text></g>
    <circle cx="${tx}" cy="${ty}" r="19" fill="${hit?'#f8cb62':'#372510'}" stroke="#eac06d" stroke-width="3"/>${art('receiver',Number(hit),tx,ty,64)}<circle cx="${tx}" cy="${ty}" r="4" fill="${hit?'#fff5bf':'#100905'}" stroke="#e9b65a"/><text x="${tx}" y="${ty+37}" fill="#ffe0a2" text-anchor="middle" font-size="12">CAPTEUR</text></svg>`;
   mb.forEach((b,i)=>b.textContent='M'+(i+1)+' · '+symbols[m[i]]);lensButton.textContent=lens?'Lentille installée':'Installer la lentille';focusButton.textContent='Focalisation : '+['large','moyenne','étroite'][focus];live103?.sync();
  }
  plot.onclick=e=>{if(window.duneUnlocking)return;let node=e.target?.closest?.('[data-mirror94]');if(node)cycleMirror(+node.getAttribute('data-mirror94'));else if(e.target?.closest?.('[data-lens94]')){lens=!lens;refresh()}};
  reset=()=>{m.splice(0,3,2,3,0);lens=false;focus=0;refresh()};valid=()=>{let r=trace94(m);return lens&&focus===2&&r.hit&&r.throughLens};raw=()=> 'projecteur lentille';refresh();attach103([plot,controls],{state:()=>({m:m.slice(),lens,focus}),mirror:cycleMirror,lens:()=>{lens=!lens;refresh()},focus:d=>{focus=(focus+d+3)%3;refresh()}});
 }else if(card===26){
  const symbols=['☀','☾','△','◇','≈','★'],names=['Soleil','Lune','Triangle','Losange','Ondulations','Étoile'],values=[0,0,0];let view=null,unlocking=false;
  instruction('Faites tourner les anneaux. Alignez les signes sur les repères supérieurs, de l’extérieur vers le centre.');
  let fallback=null;
  function refresh(){if(!fallback)return;fallback.innerHTML=`<svg viewBox="0 0 360 360" aria-label="Trois anneaux rotatifs"><rect width="360" height="360" rx="8" fill="#9c7650"/>${[0,1,2].map(i=>{const r=155-i*46;return `<g data-ring="${i}"><circle cx="180" cy="180" r="${r}" fill="none" stroke="#51351d" stroke-width="40"/><circle cx="180" cy="180" r="${r}" fill="none" stroke="#b88a43" stroke-width="34"/>${symbols.map((symbol,j)=>{const a=(j-values[i])*Math.PI/3;return `<text x="${180+r*Math.sin(a)}" y="${180-r*Math.cos(a)+9}" text-anchor="middle" font-size="25" fill="#fff0c7">${symbol}</text>`}).join('')}</g>`}).join('')}<path d="M172 4H188L180 18Z" fill="#30e8e8"/><circle cx="180" cy="180" r="24" fill="#167f80"/></svg>`}
  function cycle(i,d){if(unlocking||window.duneUnlocking)return;values[i]=(values[i]+d+6)%6;feedback();refresh()}
  function showFallback(){if(fallback)return;fallback=el94('div','cipherFallback112');body.append(fallback);fallback.onclick=e=>{const g=e.target?.closest?.('[data-ring]');if(g)cycle(Number(g.getAttribute('data-ring')),1)};refresh()}
  view=window.mountCipher111?.(body,{symbols,state:()=>values.slice(),cycle,fallback:showFallback});if(view){const old=disposeScene92;disposeScene92=()=>{view.dispose();old()}}else showFallback();
  reset=()=>{if(!unlocking){values.fill(0);refresh()}};valid=()=>values[0]===1&&values[1]===5&&values[2]===2;raw=()=> 'lune etoile triangle';
  if(view){work.sealOpen109=done=>{if(unlocking)return;unlocking=true;view.open();setTimeout(()=>{if(work.isConnected)done()},1000)}}
 }else if(card===36){
  const parts=[1,2,0],opened=[false,false,false],symbols=['●','■','▲'],names=['Module énergétique','Cristal d’Épice','Catalyseur'],abc=['A','B','C'];let chosen=-1,drag=null,suppress=false;
  instruction('Touchez un composant puis un autre pour les échanger. Touchez chaque vanne pour ouvrir ou fermer l’eau.');
  const panel=el94('div','hydro94'),pipe=el94('div','hydroPipes94'),tanks=el94('div','hydroTanks94'),items=[],valves=[],tankItems=[];body.append(panel,pipe,tanks);
  function swap(i,j){[parts[i],parts[j]]=[parts[j],parts[i]];chosen=-1;feedback();refresh()}
  function choose(i){if(suppress){suppress=false;return}if(chosen===i)chosen=-1;else if(chosen>=0)swap(chosen,i);else chosen=i;refresh()}
  for(let i=0;i<3;i++){
   const branch=el94('div','hydroBranch94');branch.append(el94('span','socket94','Logement '+symbols[i]+' · '+abc[i]));
   const component=button('',()=>choose(i),'component94'),img=imageTag(),label=el94('span','componentLabel94');component.append(img,label);component.setAttribute('data-component94',i);items.push({component,img,label});
   component.addEventListener?.('pointerdown',e=>{drag={i,x:e.clientX,y:e.clientY};component.setPointerCapture?.(e.pointerId)});
   component.addEventListener?.('pointercancel',()=>{drag=null;suppress=false});
   component.addEventListener?.('pointerup',e=>{if(!drag)return;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>15){let target=document.elementFromPoint?.(e.clientX,e.clientY)?.closest?.('[data-component94]');if(target&&+target.getAttribute('data-component94')!==i){suppress=true;swap(i,+target.getAttribute('data-component94'));setTimeout(()=>{suppress=false},300)}}drag=null});
   const v=button('',()=>{opened[i]=!opened[i];feedback();refresh()},'valve94'),im=imageTag(),labelV=el94('span','valveLabel94');v.append(im,labelV);valves.push({v,im,labelV});const vr=el94('div','valveRow94 valveSingle98');vr.append(v);branch.append(component,vr);panel.append(branch);
   const tank=el94('div','tankPanel94'),tankView=el94('div','tank94'),tankArt=imageTag(),water=el94('div','water94'),gauge=el94('div','gauge94'),fill=el94('div','gaugeFill94'),mark=el94('div','gaugeMark94'),level=el94('span','level94');mark.style.bottom=(100)+'%';gauge.append(fill,mark);tankView.append(water,tankArt,gauge);tank.append(el94('span','socket94','Culture '+abc[i]),tankView,level);tanks.append(tank);tankItems.push({tank,tankArt,water,fill,level});
  }
  function refresh(){const levels=hydraulicLevels94(parts,opened);items.forEach((e,i)=>{e.label.textContent=names[parts[i]]+' '+symbols[parts[i]];e.component.setAttribute('aria-pressed',String(chosen===i));updateImage(e.img,'component',parts[i]);const v=valves[i];v.labelV.textContent=opened[i]?'Ouverte':'Fermée';v.v.setAttribute('aria-pressed',String(opened[i]));updateImage(v.im,'valve',opened[i]?1:0);});
   const paths=levels.map((live,i)=>{const x=50+i*100,path=`M${x} 0 V38`;return `<path d="${path}" fill="none" stroke="#ab7b3b" stroke-width="10"/><path class="${live?'flow94':''}" d="${path}" fill="none" stroke="${live?'#74d6ef':'#493c31'}" stroke-width="5"/>`}).join('');pipe.innerHTML=`<svg viewBox="0 0 300 38" preserveAspectRatio="none" aria-hidden="true">${paths}</svg>`;
   tankItems.forEach((e,i)=>{let v=levels[i];e.water.style.height=(v*100)+'%';e.fill.style.height=(v*100)+'%';e.level.textContent=v?'Alimentée':opened[i]?'Composant incompatible':'À alimenter';e.tank.setAttribute('data-level',v?'balanced':'low');updateImage(e.tankArt,'tank',v*3.2)});live103?.sync();
  }
  reset=()=>{parts.splice(0,3,1,2,0);opened.fill(false);chosen=-1;refresh()};valid=()=>hydraulic94(parts,opened);raw=()=> '● ■ ▲';refresh();attach103([panel,pipe,tanks],{state:()=>({parts:parts.slice(),opened:opened.slice()}),swap,valve:i=>{opened[i]=!opened[i];feedback();refresh()}});
 }else if(card===46){
  const choices=['314','852','741'],labels=['Étoile','Autel','Épice'],symbols=['✦','▥','◇'],values=[1,2,0],cells=[];
  instruction('Faites glisser chaque tambour vers le haut ou le bas pour régler sa coordonnée.');const grid=el94('div','direct94 coordinates98');body.append(grid);
  function refresh(){cells.forEach((e,i)=>{e.label.textContent=choices[values[i]];e.b.setAttribute('aria-label',labels[i]+' : '+e.label.textContent)});live103?.sync()}
  function cycle(i,d){values[i]=(values[i]+d+3)%3;feedback();refresh()}
  for(let i=0;i<3;i++){const cell=el94('div','dial94');cell.append(el94('span','coordSymbol98',symbols[i]),el94('span','dialLabel94',labels[i]));const up=button('▲',()=>cycle(i,1),'wheelArrow94'),b=button('',()=>cycle(i,1),'wheel94'),label=el94('span','digit94'),down=button('▼',()=>cycle(i,-1),'wheelArrow94');b.append(label);cells.push({b,label});cell.append(up,b,down);grid.append(cell)}
  reset=()=>{values.splice(0,3,1,2,0);refresh()};raw=()=>values.map(v=>choices[v]).join('');valid=()=>matches(n,raw());refresh();attach103([grid],{state:()=>({values:values.slice()}),cycle});
 }else{
  const choices=type==='numeric'?['0','1','2','3','4','5','6','7','8','9']:type==='direction'?['G','D']:['●','■','▲'];const values=Array(count).fill(0);const grid=el94('div','direct94 '+(card===46?'groups94':''));let cells=[],live07=null;
  instruction(type==='numeric'?(card===58?'Glissez chaque tambour vers le haut ou le bas pour changer le chiffre.':'Faites tourner les molettes.'):type==='direction'?'Basculez les cinq leviers à gauche ou à droite.':'Faites tourner le sceau pour sélectionner un symbole.');body.append(grid);
  function refresh(){cells.forEach((e,i)=>{let v=values[i];if(type==='numeric'){e.label.textContent=choices[v];e.b.setAttribute('aria-label','Molette '+(i+1)+' : '+choices[v]);/* valeur numérique seule */}else if(type==='direction'){e.label.textContent=v===0?'← Gauche':'Droite →';e.b.setAttribute('data-direction',v===0?'left':'right');e.b.setAttribute('aria-label','Levier '+(i+1)+' : '+e.label.textContent);updateImage(e.img,'lever',v)}else{let url=image('seal',v),symbolArt=choices.map((x,j)=>{const a=(-90+(j-v)*120)*Math.PI/180;return `<text x="${100+59*Math.cos(a)}" y="${100+59*Math.sin(a)+8}" text-anchor="middle" font-size="28" fill="#ffe4a0">${x}</text>`}).join('');e.art.innerHTML=`<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="92" fill="#20170c" stroke="#c6964d" stroke-width="6"/><circle cx="100" cy="100" r="78" fill="#382413" stroke="#956431"/>${url?`<image href="${url}" x="-28" y="-12" width="256" height="224"/>`:''}<circle cx="100" cy="100" r="25" fill="#68401a" stroke="#d8a85b" stroke-width="2"/>${symbolArt}<path d="M88 4H112L100 23Z" fill="#ffe8a6" stroke="#a56a24"/></svg>`;e.label.textContent='Sélection : '+choices[v];e.b.setAttribute('aria-label',e.label.textContent)}})}
  function cycle(i,d){values[i]=(values[i]+d+choices.length)%choices.length;feedback();refresh();live07?.sync(values);live103?.sync()}
  for(let i=0;i<count;i++){
   const cell=el94('div','dial94');cell.append(el94('span','dialLabel94',type==='direction'?'Levier '+(i+1):type==='shape'?'Sceau':card===46?['A','B','C'][Math.floor(i/3)]+' · '+(i%3+1):'Position '+(i+1)));
   if(type==='numeric'){
    const up=button('▲',()=>cycle(i,1),'wheelArrow94');up.setAttribute('aria-label','Augmenter la molette '+(i+1));const b=button('',()=>{if(suppress){suppress=false;return}cycle(i,1)},'wheel94'),label=el94('span','digit94'),down=button('▼',()=>cycle(i,-1),'wheelArrow94');down.setAttribute('aria-label','Diminuer la molette '+(i+1));let start=null,suppress=false;b.append(label);cells.push({b,label});cell.append(up,b,down);
    b.addEventListener?.('pointerdown',e=>{start=e.clientY;b.setPointerCapture?.(e.pointerId)});b.addEventListener?.('pointercancel',()=>{start=null;suppress=false});b.addEventListener?.('pointerup',e=>{if(start!==null&&Math.abs(e.clientY-start)>15){cycle(i,e.clientY<start?1:-1);suppress=true;setTimeout(()=>{suppress=false},300)}start=null});
   }else if(type==='direction'){
    const b=button('',()=>cycle(i,1),'lever94'),img=imageTag(),fallback=el94('span','leverFallback94'),label=el94('span','leverLabel94');b.append(img,fallback,label);cells.push({b,img,label});cell.append(b);
   }else{
    cell.className+=' sealCell94';const b=button('',()=>cycle(i,1),'seal94'),art=el94('span','sealArt94'),label=el94('span','sealLabel94');b.append(art,label);cells.push({b,art,label});const arrows=el94('div','sealArrows94');arrows.append(button('↶',()=>cycle(i,-1)),button('↷',()=>cycle(i,1)));cell.append(b,arrows);
   }grid.append(cell);
  }
  
  reset=()=>{values.fill(0);refresh();live07?.sync(values);live103?.sync()};raw=()=>values.map(v=>choices[v]).join(' ');valid=()=>matches(n,raw());refresh();if(card===7||card===15||card===26||card===58)attach103([grid],{state:()=>({values:values.slice()}),cycle});
 }
 const actions=el94('div','actions94');actions.append(button('Réinitialiser',reset),button('Valider',()=>{if(card===26&&work.sealOpen109&&work.sealBusy109)return;if(valid()){if(card===26&&work.sealOpen109){work.sealBusy109=true;work.sealOpen109(()=>acceptDune(n,raw(),'machine'))}else acceptDune(n,raw(),'machine');return}let c=cost();s.errors++;deduct(c);save();beep();status.textContent='− '+c+' min · erreur';tick();if(s.ended)closeDuneMachine()}));work.append(actions,status);
}
