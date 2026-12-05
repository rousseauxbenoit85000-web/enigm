"use strict";
const NIL = (() => {
  const DUREE_MINUTES = 60;
  const ms = DUREE_MINUTES * 60 * 1000;
  const read = {
    "01":[["31","49","21","37"],["01"]],
    "30":[["51","47","20","14","06"],[]],
    "12":[["34","25","09"],[]],
    "33":[["54","48"],["33"]],
    "05":[["22","46","19","38","45","36"],[]],
    "52":[["28","42","23"],[]],
    "26":[["16"],[]],
    "07":[["27"],[]],
  };
  const combos = {
    "31+49":[["30"],["31","49"]],
    "11+20":[["12"],["20","11"]],
    "34+54":[["05"],["34","54"]],
    "19+25":[["18"],["19"]],
    "14+45":[["15"],["14","45"]],
    "25+29":[["44"],["25","29"]],
    "02+51":[["07"],["51","02"]],
  };
  const codes = {
    "47":{key:"7392",gain:["11","03","17"],drop:["47","30"]},
    "03":{key:"6841",gain:["32"],drop:["03"]},
  };
  const machine = {
    "32":{gain:["33"],drop:["32","09"],valid:a=>same(a,["N3","E2","N4","O1"])},
    "46":{gain:["10"],drop:["46","22","36"],valid:a=>same(a,["Peret","3","17","2"])},
    "10":{gain:["53","08","35"],drop:["10","06","18","38"],valid:a=>same(a,["Soleil","Eau","Ibis","Scarabée","Ankh","Plume"])},
    "35":{gain:["52"],drop:["35","08","48","53"],valid:a=>same(a,["O","S","N","E"])},
    "42":{gain:["39","29","41","04"],drop:["42","28","23"],valid:a=>Array.isArray(a)&&same([...a].sort(),["Lotus","Scarabée"])},
    "04":{gain:["26","43","50"],drop:["04","39","41","44"],valid:nilLabyrinth},
    "16":{gain:["02","13","40"],drop:["16","26","43"],valid:nilMovingMirrors},
    "27":{gain:["55"],drop:["27","17","15","50"],valid:a=>!!a&&same(a.glyphs,["ibis","ankh","eye","beetle"])&&same(a.rotations,[90,180,270])&&a.code==="2816"},
  };
  const same = (a,b) => Array.isArray(a)&&a.length===b.length&&a.every((v,i)=>v===b[i]);
  const game = (now=Date.now())=>({version:1,end:now+ms,active:["01"],seen:["01"],discarded:[],solved:[]});
  const time = (s,now=Date.now())=>s?Math.max(0,Math.ceil((s.end-(s.finishedAt??now))/1000)):DUREE_MINUTES * 60;
  const ids = xs=>Array.isArray(xs)&&new Set(xs).size===xs.length&&xs.every(id=>Object.prototype.hasOwnProperty.call(NIL_CARDS,id));
  const marks=new Set(["a55",...Object.keys(read).map(id=>"r"+id),...Object.keys(combos).map(id=>"c"+id),...Object.keys(codes).map(id=>"k"+id),...Object.keys(machine).map(id=>"m"+id)]);
  const canLoad = s=>s?.version===1&&Number.isSafeInteger(s.end)&&s.end>0&&ids(s.active)&&ids(s.seen)&&ids(s.discarded)&&s.seen.includes("01")&&s.active.every(id=>s.seen.includes(id)&&!s.discarded.includes(id))&&s.discarded.every(id=>s.seen.includes(id))&&Array.isArray(s.solved)&&s.solved.every(v=>marks.has(v))&&(s.solved.includes("a55")?Number.isSafeInteger(s.finishedAt)&&s.finishedAt<s.end&&s.seen.includes("24"):s.finishedAt===undefined);
  const canRead = (s,id)=>s?.active.includes(id)&&Object.prototype.hasOwnProperty.call(read,id)&&!s.solved.includes("r"+id);
  const observations = () => Object.keys(NIL_CARDS).filter(id=>NIL_CARDS[id].type==="Observation"&&NIL_CARDS[id].image).sort();
  const fail=(state,reason)=>({ok:false,state,reason});
  const advance = (s,action,now=Date.now())=>{
    if(s?.finishedAt!==undefined)return fail(s,"Cette partie est terminée.");
    if(!s||!time(s,now))return fail(s,"Le temps est écoulé.");
    if(!action||!Array.isArray(s.active))return fail(s,"Action impossible.");
    let tag, gain, drop;
    if(action.type==="read"){
      const id=String(action.id);
      if(!canRead(s,id))return fail(s,"Cette carte n’est pas à lire ici.");
      tag="r"+id;[gain,drop]=read[id];
    }else if(action.type==="combine"){
      const pair=Array.isArray(action.ids)?[...action.ids].sort():[];
      if(pair.length!==2||pair[0]===pair[1]||!pair.every(id=>typeof id==="string"&&Object.prototype.hasOwnProperty.call(NIL_CARDS,id)))return fail(s,"Choisissez deux cartes différentes.");
      const key=pair.join("+");
      if(!Object.prototype.hasOwnProperty.call(combos,key))return fail(s,"Ces cartes ne se combinent pas.");
      tag="c"+key;[gain,drop]=combos[key];
    }else if(action.type==="code"){
      const id=action.id===undefined
        ?Object.keys(codes).find(id=>codes[id].key===action.value)
        :String(action.id);
      if(id===undefined)return fail(s,"Code incorrect.");
      if(!Object.prototype.hasOwnProperty.call(codes,id))return fail(s,"Ce code n’est pas encore accessible.");
      const entry=codes[id];
      if(entry.key!==action.value)return fail(s,"Code incorrect.");
      tag="k"+id;gain=entry.gain;drop=entry.drop;
    }else if(action.type==="machine"){
      const id=String(action.id);
      if(!Object.prototype.hasOwnProperty.call(machine,id))return fail(s,"Cette machine n’est pas accessible.");
      const entry=machine[id];
      if(!entry.valid)return fail(s,"Cette machine n’est pas encore jouable dans cette maquette.");
      tag="m"+id;
      if(!entry.valid(action.value))return fail(s,"Réglage incorrect.");
      gain=entry.gain;drop=entry.drop;
    }else if(action.type==="accuse"){
      tag="a55";gain=["24"];drop=[];
      if(!s.active.includes("55"))return fail(s,"L’accusation finale n’est pas encore accessible.");
      if(!same(action.value,["03","02","04"]))return fail(s,"Cette accusation ne concorde pas avec les preuves.");
    }else return fail(s,"Action inconnue.");
    if(s.solved.includes(tag))return {ok:true,take:[],discard:[],state:s,repeat:true};
    const take=gain.filter(id=>!s.seen.includes(id)),trackedDiscard=drop.filter(id=>s.active.includes(id));
    const discard=action.type==="read"?trackedDiscard:drop;
    return {ok:true,take,discard,state:{...s,active:[...s.active.filter(id=>!trackedDiscard.includes(id)),...take],seen:[...s.seen,...take],discarded:[...s.discarded,...trackedDiscard],solved:[...s.solved,tag],...(tag==="a55"?{finishedAt:now}:{})}};
  };
  const mirrorKeys=["C4","C2","E2","E4"];
  const receivers={B4:"Lotus",D2:"Plume",E3:"Œil"};
  const rays={"/":[3,2,1,0],"\\":[1,0,3,2],"-":[0,1,2,3]};
  function ray(values) {
    const cells=["A4"], lit=[];
    if(!Array.isArray(values)||values.length!==4||!values.every(v=>Object.prototype.hasOwnProperty.call(rays,v)))return {cells,lit,pass:false};
    const dir=[[1,0],[0,1],[-1,0],[0,-1]];
    let x=0,y=3,d=0;
    for(let i=0;i<36;i++){
      x+=dir[d][0];y+=dir[d][1];
      if(x<0||x>5||y<0||y>5)break;
      const pos="ABCDEF"[x]+(y+1);
      if(pos==="C5"||cells.includes(pos))break;
      cells.push(pos);
      if(receivers[pos])lit.push(receivers[pos]);
      if(pos==="F4")return {cells,lit,pass:same(lit,["Lotus","Plume","Œil"])};
      const index=mirrorKeys.indexOf(pos);
      if(index!==-1)d=rays[values[index]][d];
    }
    return {cells,lit,pass:false};
  }
  return {game,time,canLoad,canRead,observations,advance,ray,mirrorKeys,receivers,
    supported:id=>Object.prototype.hasOwnProperty.call(machine,id)&&!!machine[id].valid,
    codes:Object.keys(codes)};
})();
