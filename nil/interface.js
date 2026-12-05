"use strict";
(() => {
  const d=document,$=id=>d.getElementById(id);
  const el=(tag,txt=null,cls=null)=>{const a=d.createElement(tag);if(txt!==null)a.textContent=txt;if(cls)a.className=cls;return a;};
  const button=(label,fn)=>{const a=el("button",label);a.type="button";a.addEventListener("click",fn);return a;};
  const p=txt=>el("p",txt), group=(cls="controls")=>el("div",null,cls), name=id=>id+" · "+NIL_CARDS[id].name;
  const key="fr.enigm.nil.game.v1";
  const numberKinds=new Set(["code","combine","machines","hints","observations"]); const overlay=$("number-overlay"), panelHome=$("panel").parentNode;
  const machineFiles=new Set(["04","10","16","27","32","35","42","46"]);
  const hintCards={
    "10": [
      "Le plan 18 donne l\u2019ordre de lecture. Les cartes 38 et 15 servent \u00e0 lire et \u00e0 reconna\u00eetre les signes.",
      "Lisez la colonne I de haut en bas, puis la colonne II de haut en bas. Reportez les six symboles sur les tambours de gauche \u00e0 droite.",
      "De gauche \u00e0 droite : Soleil, Eau, Ibis, Scarab\u00e9e, Ankh, Plume."
    ],
    "16": [
      "Relisez les cartes 26, 43 et 50. Le rayon doit \u00e9clairer le Lotus, la Plume et l\u2019\u0152il dans cet ordre avant d\u2019atteindre le Soleil.",
      "Le rayon traverse le Lotus, puis le premier miroir en D4 le renvoie vers le nord, en direction de la Plume. Orientez la face r\u00e9fl\u00e9chissante vers le rayon entrant.",
      "Orientez la face r\u00e9fl\u00e9chissante du miroir en D4 vers le nord-ouest, en D1 vers le sud-est, en E1 vers le sud-ouest et en E4 vers le nord-est. Activez la source."
    ],
    "27": [
      "Relisez les cartes 17, 15, 50 et 07. Le sceau se r\u00e9sout en trois \u00e9tapes : symboles, anneaux, puis code.",
      "Placez l\u2019ibis dans le premier logement. En partant de z\u00e9ro, le premier anneau fait un quart de tour et chacun des deux suivants un quart de tour de plus que le pr\u00e9c\u00e9dent.",
      "Glissez Ibis, Ankh, \u0152il et Scarab\u00e9e de gauche \u00e0 droite. Tournez les anneaux ext\u00e9rieur, du milieu et int\u00e9rieur de 90\u00b0, 180\u00b0 et 270\u00b0 dans le sens horaire. Saisissez ensuite 2816."
    ],
    "32": [
      "Croisez le carnet 17 avec la carte 25 et les indications de la carte 09. Cherchez un trajet en quatre \u00e9tapes.",
      "Le premier d\u00e9placement est de trois cases vers le nord. Enregistrez chaque d\u00e9placement s\u00e9par\u00e9ment ; le deuxi\u00e8me change de direction vers l\u2019est.",
      "Enregistrez, dans cet ordre : Nord 3, Est 2, Nord 4, Ouest 1. Puis validez le trajet."
    ],
    "35": [
      "Croisez les cartes 08, 48 et 53. \u00c0 chaque symbole correspond un point cardinal ; seuls les pointeurs tournent.",
      "R\u00e9glez d\u2019abord l\u2019Ibis vers l\u2019ouest. Le Faucon, lui, pointe vers le nord.",
      "Ibis : Ouest ; Chacal : Sud ; Faucon : Nord ; Soleil : Est."
    ],
    "42": [
      "Relisez le jugement des morts (28) et l\u2019inventaire des poids sacr\u00e9s (23). C\u2019est le poids total qui compte.",
      "Il faut deux poids sur le plateau de droite. L\u2019un des deux est le Lotus.",
      "D\u00e9posez le Lotus et le Scarab\u00e9e sur le plateau de droite."
    ],
    "46": [
      "Comparez la st\u00e8le 22, les constellations 36 et le papyrus 38. Il faut r\u00e9gler une saison, un mois, un jour et une veille.",
      "La fin de la premi\u00e8re veille indique le passage \u00e0 la deuxi\u00e8me. La saison \u00e0 s\u00e9lectionner est Peret.",
      "R\u00e9glez Peret, mois 3, jour 17, deuxi\u00e8me veille. Validez."
    ],
    "47": [
      "Le journal de bord (21) est la cl\u00e9 du coffre. Examinez-le avant d\u2019essayer des chiffres au hasard.",
      "Le code commence par 73. Retrouvez les deux derniers chiffres dans le journal de bord.",
      "Saisissez 7392 dans \u00ab Code \u00bb."
    ],
    "55": [
      "Croisez les cartes 07, 13, 37 et 40. Une d\u00e9position seule ne suffit pas : reliez le suspect, son mobile et une preuve mat\u00e9rielle.",
      "Le mobile est li\u00e9 \u00e0 des antiquit\u00e9s contrefaites. Rapprochez le registre clandestin du document sign\u00e9 pour \u00e9tayer l\u2019accusation.",
      "Coupable : Victor Sorel. Mobile : dissimuler un trafic d\u2019antiquit\u00e9s contrefaites. Preuve : le registre clandestin rapproch\u00e9 du document sign\u00e9."
    ],
    "03": [
      "Reprenez les cartes 06 et 09 : elles donnent les rep\u00e8res n\u00e9cessaires au t\u00e9l\u00e9graphe.",
      "Le code commence par 68. Les cartes 06 et 09 permettent de retrouver les deux derniers chiffres.",
      "Saisissez 6841 dans \u00ab Code \u00bb."
    ],
    "04": [
      "Croisez les cartes 39, 41 et 44. Cherchez une route continue plut\u00f4t que de tourner toutes les salles.",
      "Partez du gardien en A1. Passez par B1, C1 puis C2, avant de revenir vers B2. Le serpent est \u00e0 \u00e9viter.",
      "Depuis \u00ab R\u00e9initialiser \u00bb, tournez B1, C2, C3 et D3 d\u2019un quart de tour dans le sens horaire, et B2 de deux quarts de tour. Traversez A1 \u2192 B1 \u2192 C1 \u2192 C2 \u2192 B2 \u2192 B3 \u2192 C3 \u2192 D3 \u2192 D4."
    ]
  };
  let state=null, panelType=null, openFrame=null, opener=null, localStatus=null;
  try{const saved=JSON.parse(localStorage.getItem(key));if(NIL.canLoad(saved))state=saved;}catch(_){}
  function save(){try{localStorage.setItem(key,JSON.stringify(state));}catch(_){announce("La sauvegarde locale est indisponible sur cet appareil.");}}
  function announce(txt){const f=$("feedback");f.textContent=txt;f.hidden=false; if(localStatus)localStatus.textContent=txt;}
  function clockLabel(){const s=NIL.time(state);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");}
  const clockNodes=Array.from(d.querySelectorAll(".clock"));
  let clockTimer=0;
  function tick(){
    window.clearTimeout(clockTimer);
    if(d.hidden)return;
    const label=clockLabel();
    for(const c of clockNodes)if(c.textContent!==label)c.textContent=label;
    if(state&&state.finishedAt===undefined){
      const remaining=state.end-Date.now();
      if(remaining>0)clockTimer=window.setTimeout(tick,(remaining%1000||1000)+12);
    }
  }
  function closePanel(){
    if(openFrame)window.NilHost?.machineRendering?.(false);
    const out=$("panel");delete out.dataset.kind;out.hidden=true;out.classList.remove("machine","is-full","with-return-footer","numeric");out.replaceChildren();
    overlay.hidden=true;if(out.parentNode!==panelHome)panelHome.insertBefore(out,overlay.nextSibling);
    $("session").inert=false;$("welcome").inert=false;openFrame=null;panelType=null;localStatus=null;
    opener?.focus?.({preventScroll:true});opener=null;
  }
  function visible(label,kind){
    const out=$("panel"), numeric=numberKinds.has(kind);out.dataset.kind=kind;
    out.classList.toggle("numeric",numeric);
    if(numeric){if(out.parentNode!==overlay)overlay.append(out);overlay.hidden=false;}
    else{if(out.parentNode!==panelHome)panelHome.insertBefore(out,overlay.nextSibling);overlay.hidden=true;}
    out.hidden=false;out.classList.remove("is-full");out.classList.toggle("machine",kind==="machine");
    if(!panelType)opener=d.activeElement;
    $("session").inert=true;$("welcome").inert=true;
    openFrame=null;panelType=kind;
    const toolbar=group("surface-head"),h=el("h2",label);
    const footerReturn=["code","combine","machines","hints","observations","settings"].includes(kind);
    out.classList.toggle("with-return-footer",footerReturn);
    if(kind!=="story"&&kind!=="quit"&&!footerReturn)toolbar.append(button("\u2190 Retour",closePanel));
    toolbar.append(h);
    localStatus=el("p","","local-status");
    localStatus.setAttribute("aria-live","polite");out.replaceChildren(toolbar);
    requestAnimationFrame(()=>{if(panelType===kind)window.NilHost?.refreshPanel?.();});
    if(!footerReturn)return out;
    const body=group("surface-body"),footer=el("footer",null,"story-footer");
    footer.append(button("Retour",closePanel));
    out.append(body,footer);
    return body;
  }
  function validIds(list,max=55){return Array.isArray(list)&&list.length<=max&&list.every(id=>typeof id==="string"&&Object.prototype.hasOwnProperty.call(NIL_CARDS,id));}
  function drawNotice(){
    const note=state?.notice;
    const take=validIds(note?.take)?note.take:[], discard=validIds(note?.discard)?note.discard:[];
    const showing=take.length||discard.length;
    for(const node of d.querySelectorAll(".card-start"))node.style.display=showing?"none":"";
    for(const node of d.querySelectorAll(".card-result"))node.style.display=showing?"":"none";
    for(const node of d.querySelectorAll(".cards-take")){
      node.textContent=take.join(" \u00b7 ")||"-";
      // Legacy saves may combine startup cards with the last unresolved notice.
      node.style.fontSize=take.length>6?(Number(node.getAttribute("font-size"))*6.5/take.length)+"px":"";
    }
    for(const node of d.querySelectorAll(".cards-discard"))node.textContent=discard.join(" · ")||"—";
    const pending=$("read-card"),actions=[];
    if(state?.finishedAt!==undefined)actions.push(button("Enquête résolue",showEnding));
    else if(state?.active.includes("55"))actions.push(button("Accusation finale",showAccusation));
    pending.hidden=!actions.length;
    pending.replaceChildren(...actions);
  }
  function apply(action) {
    const now=Date.now(),v=NIL.advance(state,action,now);
    if(!v.ok){announce(v.reason);return false;}
    if(v.repeat){if(panelType&&action.type!=="code")closePanel();announce("Déjà validé. Les actions sur les cartes restent inchangées.");return true;}
    const {take,discard}=commitProgress(v,now);
    if(panelType)closePanel();
    announce([take.length?"À prendre : "+take.join(", ")+".":"",discard.length?"À défausser : "+discard.join(", ")+".":""].filter(Boolean).join(" ")||"Action validée.");
    return true;
  }
  function options(xs,initial=""){const a=el("select");a.append(new Option("Choisir…",""));for(const s of xs){const value=Array.isArray(s)?s[0]:s;a.append(new Option(Array.isArray(s)?s[1]:s,value));}a.value=initial;return a;}
  function field(row,t,element){const l=el("label");l.append(el("span",t),element);row.append(l);return element;}
  function form(out,row,submit){
    const f=el("form");let b=el("button","Valider");b.type="submit";row.append(b);
    f.append(row);f.addEventListener("submit",e=>{e.preventDefault();submit();});out.append(f);
  }
  function numberForm(parent,specs,go){
    const f=group("number-form"),line=group("fields"),keypad=group("keypad");
    const inputs=specs.map(([max,label])=>{
      const input=el("input");
      input.type="text";input.inputMode="none";input.autocomplete="off";input.maxLength=max;
      input.required=true;
      return field(line,label,input);
    });
    let active=0;
    const focus=index=>inputs[index].focus({preventScroll:true});
    const next=index=>{if(index+1<inputs.length)focus(index+1);};
    for(const [index,input] of inputs.entries()){
      input.addEventListener("focus",()=>{active=index;});
      input.addEventListener("input",()=>{
        const value=input.value.replace(/\D/g,"").slice(0,input.maxLength);
        if(input.value!==value)input.value=value;
        if(value.length===input.maxLength&&input.selectionEnd===value.length)next(index);
      });
    }
    function edit(digit){
      const index=active,input=inputs[index],value=input.value;
      let start=input.selectionStart,end=input.selectionEnd;
      focus(index);
      if(!digit&&start===end)start=Math.max(0,start-1);
      if(value.length-end+start+digit.length>input.maxLength)return;
      input.setRangeText(digit,start,end,"end");
      if(digit&&input.value.length===input.maxLength&&input.selectionEnd===input.value.length)next(index);
    }
    for(const digit of "123456789")keypad.append(button(digit,()=>edit(digit)));
    const erase=button("\u232b",()=>edit(""));
    erase.setAttribute("aria-label","Effacer le dernier chiffre");
    function validate(){
      const values=inputs.map(input=>input.value);
      const incomplete=values.findIndex((value,i)=>{
        const [max,,min=max]=specs[i];
        return !/^[0-9]+$/.test(value)||value.length<min||value.length>max;
      });
      if(incomplete!==-1){
        focus(incomplete);
        announce(inputs[incomplete].maxLength===4?"Saisissez les quatre chiffres du code.":"Saisissez le num\u00e9ro de carte demand\u00e9.");
        return;
      }
      go(...values);
    }
    const ok=button("Valider",validate);
    ok.classList.add("keypad-submit");
    for(const input of inputs){
      input.addEventListener("keydown",e=>{
        if(e.key==="Enter"&&!e.isComposing&&!e.repeat){
          e.preventDefault();
          validate();
        }
      });
    }
    keypad.append(erase,button("0",()=>edit("0")),ok);f.append(line,keypad);
    parent.append(f);
    if(inputs.length>1)focus(0);
    return inputs;
  }
  function numberInput(parent,max,label,go){
    return numberForm(parent,[[max,label]],go)[0];
  }
  function showEnding(){
    const out=visible("Enquête résolue","ending");
    out.append(p("Votre accusation est confirmée. Prenez la carte 24 et lisez l’épilogue."));
  }
  function showAccusation(){
    if(!state?.active.includes("55")||state.finishedAt!==undefined)return;
    const out=visible("L’accusation finale","accusation"),row=group("fields");
    out.append(p("Désignez le coupable, le mobile et la preuve."));
    const choices=[
      ["Coupable",[["01","Eleanor Ashford"],["02","Leila Mansour"],["03","Victor Sorel"],["04","Gabriel Varenne"],["05","Hassan El-Masri"]]],
      ["Mobile",[["01","S’emparer de la découverte de Delcourt"],["02","Dissimuler un trafic d’antiquités contrefaites"],["03","Se venger d’un différend avec Delcourt"]]],
      ["Preuve",[["01","Les dépositions contradictoires"],["02","Le journal de bord"],["03","Les statuettes contrefaites"],["04","Le registre clandestin rapproché du document signé"]]],
    ];
    const selects=choices.map(([label,values])=>field(row,label,options(values)));
    selects.forEach(select=>{select.required=true;});
    form(out,row,()=>{if(apply({type:"accuse",value:selects.map(select=>select.value)}))showEnding();});
    out.append(localStatus);
  }
  function openMachine(id) {
    const out=visible(name(id),"machine");
    if(!state||!NIL.supported(id)||!machineFiles.has(id)){
      out.append(p("Cette machine n’est pas encore accessible."),localStatus);return;
    }
    const frame=el("iframe");frame.title=NIL_CARDS[id].name;
    // The bundled machines handle form submission locally; CSP forbids navigation.
    frame.setAttribute("sandbox","allow-scripts allow-forms");
    frame.src=(window.NilHost?"https://nil-machines.invalid/":"machines/")+id+".html";
    frame.addEventListener("load",()=>{
      if(openFrame?.frame===frame)window.NilHost?.machineRendering?.(true);
    },{once:true});
    openFrame={id,frame,pending:false};
    out.append(frame,localStatus);
  }
  window.addEventListener("message",e=>{
    const f=openFrame,m=e.data;
    if(!f||e.source!==f.frame.contentWindow||!m||m.id!==f.id)return;
    const waitsForAnimation=f.id==="32"||f.id==="46",isWall=f.id==="10",hasScene=isWall||waitsForAnimation;
    if(m.source==="enigm-nil-machine-animation-done"){
      if(waitsForAnimation&&f.pending)f.finishScene?.();
      return;
    }
    if(f.pending||m.source!=="enigm-nil-machine")return;
    const now=Date.now(),x=NIL.advance(state,{type:"machine",id:f.id,value:m.value},now);
    function sceneResult(ok,reason){
      f.frame.contentWindow.postMessage({source:"enigm-nil-machine-result",id:f.id,ok,reason},"*");
    }
    if(!x.ok){if(hasScene)sceneResult(false,x.reason);else announce(x.reason);return;}
    // Save immediately before the animation, even if the player leaves early.
    f.pending=true;
    const notice=x.repeat?null:commitProgress(x,now);
    let timer;
    f.finishScene=()=>{
      window.clearTimeout(timer);
      f.finishScene=null;
      if(openFrame!==f)return;
      closePanel();
      if(x.repeat){announce("M\u00e9canisme d\u00e9j\u00e0 valid\u00e9.");return;}
      const {take,discard}=notice;
      announce([take.length?"\u00c0 prendre : "+take.join(", ")+".":"",discard.length?"\u00c0 d\u00e9fausser : "+discard.join(", ")+".":""].filter(Boolean).join(" "));
    };
    // Each slower reveal is followed by a hold on its final frame.
    // 32 and 46 signal their actual completion; this longer timeout is only a guard.
    const revealHold={ "04":4200,"10":4600,"16":4400,"27":4300,"35":4400,"42":4200 };
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer=window.setTimeout(f.finishScene,waitsForAnimation?6800:reduced?1500:revealHold[f.id]);
    if(hasScene)sceneResult(true);
    else announce(x.repeat?"M\u00e9canisme d\u00e9j\u00e0 valid\u00e9.":"M\u00e9canisme valid\u00e9.");
  });
  function showObservation(id){
    if(!NIL.observations().includes(id)||!NIL_CARDS[id].image){announce("Cette carte Observation n’est pas disponible.");return;}
    const out=visible(name(id),"observation-card");
    const bar=group("ob-controls"),view=group("ob-view");
    const image=el("img");image.src=NIL_CARDS[id].image;image.alt=name(id);image.draggable=false;
    const zoomLabel=el("output","100 %");
    view.tabIndex=0;view.setAttribute("aria-label","Recto HD. Déplacez la carte avec les flèches ou un glissement.");view.append(image);
    const viewer=NIL_VIEWER.bind(view,image,zoomLabel);
    bar.append(button("Réduire",()=>viewer.zoom(1/1.4)),zoomLabel,button("Agrandir",()=>viewer.zoom(1.4)));
    out.append(view,bar,localStatus);
  }
  function renderPanel(tag){
    if(tag==="story"){
      const out=visible("Histoire","story"),body=group("story-body"),footer=el("footer",null,"story-footer");
      body.tabIndex=0;
      for(const para of NIL_STORY)body.append(p(para));
      footer.append(button("Retour",closePanel));
      out.append(body,footer);
      return;
    }
    if(!state)return;
    const out=visible({observations:"Observations",machines:"Machines",hints:"Indice",combine:"Combiner",code:"Code",settings:"Options"}[tag],tag);

    if(tag==="settings"){
      const row=group("options");
      const sound=button("",()=>{window.NilAudio?.setMuted(!window.NilAudio.muted);reflect();});
      function reflect(){sound.textContent=window.NilAudio?.muted?"Rétablir le son":"Couper le son";sound.disabled=!window.NilAudio;}
      reflect();
      row.append(sound,button("Quitter la partie",()=>leave(true)));
      out.append(row);return;
    }
    if(tag==="observations"){
      numberInput(out,2,"Numéro de carte",showObservation);
      out.append(localStatus);return;
    }
    if(tag==="machines"){
      out.append(localStatus);
      numberForm(out,[[2,"Num\u00e9ro de carte",1]],value=>{
        const id=value.padStart(2,"0");
        if(!Object.prototype.hasOwnProperty.call(NIL_CARDS,id)){announce("Num\u00e9ro de carte inconnu.");return;}
        if(!machineFiles.has(id)||!NIL.supported(id)){announce("Aucune machine pour la carte "+id+".");return;}
        openMachine(id);
      });
      return;
    }
    if(tag==="hints"){
      localStatus.classList.add("hint-status");
      const tell=message=>{localStatus.textContent=message;};
      out.append(localStatus);
      numberForm(out,[[2,"Num\u00e9ro de carte",1]],value=>{
        const id=value.padStart(2,"0");
        if(!Object.prototype.hasOwnProperty.call(NIL_CARDS,id)){tell("Num\u00e9ro de carte inconnu.");return;}
        const entry=Object.prototype.hasOwnProperty.call(hintCards,id)?hintCards[id]:null;
        if(!entry){tell("Aucun indice disponible pour la carte "+id+".");return;}
        const card=el("h3","Carte "+id,"hint-status");
        const actions=group("controls");
        let level=0;
        const change=button("Changer de carte",()=>renderPanel("hints"));
        const next=button("Voir l\u2019indice 2",()=>{
          if(level>=2)return;
          level++;
          reveal();
          if(level===2)change.focus({preventScroll:true});
        });
        function reveal(){
          localStatus.replaceChildren(
            el("strong",level===2?"Indice 3 sur 3 : solution":"Indice "+(level+1)+" sur 3"),
            el("br"),
            d.createTextNode(entry[level])
          );
          next.textContent=level===0?"Voir l\u2019indice 2":"R\u00e9v\u00e9ler la solution";
          next.toggleAttribute("hidden",level===2);
        }
        actions.append(next,change);
        out.replaceChildren(card,localStatus,actions);
        reveal();
        localStatus.tabIndex=-1;
        localStatus.focus({preventScroll:true});
      });
      return;
    }
    if(tag==="combine"){
      numberForm(out,[[2,"Num\u00e9ro carte 1"],[2,"Num\u00e9ro carte 2"]],
        (first,second)=>apply({type:"combine",ids:[first,second]}));
      out.append(localStatus);return;
    }
    if(tag==="code"){
      numberInput(out,4,"Code \u00e0 quatre chiffres",value=>apply({type:"code",value}));
      out.append(localStatus);
    }
  }

  function home(showWelcome=false){
    const showGame=Boolean(state)&&!showWelcome;
    $("welcome").hidden=showGame;$("session").hidden=!showGame;
    $("welcome").classList.toggle("resume-available",Boolean(state));
    for(const action of $("welcome").querySelectorAll('[data-action="new"]')){
      action.toggleAttribute("hidden",!state);
    }
    const label=state?"Reprendre la partie":"Commencer la partie";
    for(const action of $("welcome").querySelectorAll('[data-action="start"]')){
      action.setAttribute("aria-label",label);action.querySelector("text").textContent=label;
    }
    for(const caption of $("welcome").querySelectorAll(".welcome-card-start")){
      caption.toggleAttribute("hidden",Boolean(state));
    }
    drawNotice();tick();
  }
  // Apply the instructions of acquired cards without requiring a click.
  // Keep the triggering action and the cards to read in the same notice:
  // a card can be taken to read its instructions, then discarded.
  function readPendingCards(now=Date.now()){
    if(!state)return;
    let id=state.active.find(id=>NIL.canRead(state,id));
    if(!id)return;
    const take=new Set(validIds(state.notice?.take)?state.notice.take:[]);
    const discard=new Set(validIds(state.notice?.discard)?state.notice.discard:[]);
    while(id){
      const next=NIL.advance(state,{type:"read",id},now);
      if(!next.ok||next.repeat)break;
      next.take.forEach(card=>take.add(card));next.discard.forEach(card=>discard.add(card));
      state=next.state;state.notice={take:[...take],discard:[...discard]};
      id=state.active.find(id=>NIL.canRead(state,id));
    }
  }
  function commitProgress(result,now){
    state=result.state;state.notice={take:result.take,discard:result.discard};
    readPendingCards(now);save();drawNotice();tick();return state.notice;
  }
  function newGame(){const now=Date.now();state=NIL.game(now);readPendingCards(now);save();}
  function start(){if(!state)newGame();home();}
  function confirmNewGame(){
    if(!state||$("welcome").hidden)return;
    const out=visible("Nouvelle partie ?","new-game"),row=group("options");
    out.append(p("Commencer une nouvelle partie effacera la progression en cours."));
    row.append(button("Annuler",closePanel),button("Nouvelle partie",()=>{
      closePanel();newGame();home();
    }));
    out.append(row);
  }
  function finishLeaving(){
    if(window.NilHost)window.NilHost.leave();else if(location.pathname.includes("/nil/"))location.href="../index.html";
  }
  function returnToWelcome(){
    closePanel();
    home(true);
    [...$("welcome").querySelectorAll('[data-action="start"]')].find(b=>b.getClientRects().length)?.focus({preventScroll:true});
  }
  function leave(fromOptions=false){
    if(panelType&&!fromOptions){closePanel();return;}
    if(!$("welcome").hidden){finishLeaving();return;}
    const finish=fromOptions?returnToWelcome:finishLeaving;
    if(state&&state.finishedAt===undefined&&NIL.time(state)>0){
      const out=visible("Quitter la partie ?","quit"),row=group("options");
      out.append(p("Ta progression est conserv\u00e9e. Le chronom\u00e8tre continue."));
      row.append(button("Rester",()=>fromOptions?renderPanel("settings"):closePanel()),button("Quitter",finish));
      out.append(row);return;
    }
    if(state){state=null;save();}
    if(fromOptions)returnToWelcome();else{home();finishLeaving();}
  }
  window.nilBack=leave;
  d.querySelectorAll(".cmd[data-action],.cmd[data-panel]").forEach(b=>{
    const action=b.dataset.action||b.dataset.panel;
    const run=()=>action==="back"?leave():action==="start"?start():action==="new"?confirmNewGame():renderPanel(action);
    b.addEventListener("click",run);
    b.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();run();}});
  });
  const loaded=state;readPendingCards();if(state!==loaded)save();
  home();d.addEventListener("visibilitychange",tick);window.addEventListener("pageshow",tick);
})();
