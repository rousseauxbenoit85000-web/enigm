"use strict";
const nilLabyrinth=(()=>{
const OPENINGS=['ES','EO','ESO','O','NS','ES','NEO','O','NES','NEO','EO','SO','NE','EO','EO','NO'];
const SHUFFLE=[3,1,1,0,1,2,2,3,1,1,3,3,3,1,0,1];
const RECIPE=[0,1,2,6,5,9,10,11,15], GUARD=0, SNAKE=8, EXIT=15;
const DIRS='NESO', LABELS=['Nord','Est','Sud','Ouest'];
const coords=i=>'ABCD'[i%4]+(Math.floor(i/4)+1);
function ports(i,turn){return [...OPENINGS[i]].map(d=>DIRS[(DIRS.indexOf(d)+turn)%4]).join('');}
function advance(i,d){const col=i%4,row=i>>2,delta={N:[0,-1],E:[1,0],S:[0,1],O:[-1,0]}[d];if(!delta)return -1;const a=col+delta[0],b=row+delta[1];return a>=0&&a<4&&b>=0&&b<4?b*4+a:-1;}
function moveRule(trace,next,turns){
 if(!Number.isInteger(next)||next<0||next>=16)return 'closed';
 if(!trace.length)return next===GUARD?'ok':'start';
 const from=trace[trace.length-1];
 const dir=[...DIRS].find(d=>advance(from,d)===next);
 if(!dir||!OPENINGS[from].includes(dir)||!OPENINGS[next].includes(DIRS[(DIRS.indexOf(dir)+2)%4]))return 'closed';
 const back=DIRS[(DIRS.indexOf(dir)+2)%4];
 if(!ports(from,turns[from]).includes(dir)||!ports(next,turns[next]).includes(back))return 'closed';
 if(next===SNAKE)return 'snake';
 if(trace.includes(next))return 'repeat';
 return 'ok';
}
function solved(trace){return trace.length===RECIPE.length&&trace.every((step,i)=>step===RECIPE[i])&&trace[trace.length - 1]===EXIT;}

 return value=>{
  if(!value||!Array.isArray(value.cells)||!Array.isArray(value.turns)||value.turns.length!==16||
    !value.turns.every(x=>Number.isInteger(x)&&x>=0&&x<=3)||!solved(value.cells))return false;
  return value.cells.every((cell,i)=>moveRule(value.cells.slice(0,i),cell,value.turns)==='ok');
 };
})();
const nilMovingMirrors=(()=>{
const sockets=['B2','C2','D1','E1','F1','C3','D3','C4','D4','E4','E5','D5'];
const columns='ABCDEF',receivers={B4:'Lotus',D2:'Plume',E3:'Œil'},order=Object.values(receivers);
const delta=[[1,0],[0,1],[-1,0],[0,-1]];
// Normal (screen compass direction in which the polished face points).
const reverse=[2,3,0,1];
const mirrorFacing={
 N:{line:reverse,accept:[1],grazing:[0,2],angle:0,label:'nord'},
 NE:{line:[1,0,3,2],accept:[1,2],angle:45,label:'nord-est'},
 E:{line:reverse,accept:[2],grazing:[1,3],angle:90,label:'est'},
 SE:{line:[3,2,1,0],accept:[2,3],angle:135,label:'sud-est'},
 S:{line:reverse,accept:[3],grazing:[0,2],angle:180,label:'sud'},
 SW:{line:[1,0,3,2],accept:[0,3],angle:225,label:'sud-ouest'},
 O:{line:reverse,accept:[0],grazing:[1,3],angle:270,label:'ouest'},
 NW:{line:[3,2,1,0],accept:[0,1],angle:315,label:'nord-ouest'}
};
const facings=Object.keys(mirrorFacing);
function ray(mirrors){
 const path=['A4'],lit=[], bounced=[];let x=0,y=3,d=0;
 const stop=reason=>({path,lit,bounced,pass:false,reason});
 if(Object.keys(mirrors).length!==4||!Object.entries(mirrors).every(([k,v])=>sockets.includes(k)&&Object.prototype.hasOwnProperty.call(mirrorFacing,v)))return stop('pieces');
 for(let i=0;i<36;i++){
  x+=delta[d][0];y+=delta[d][1];if(x<0||x>5||y<0||y>5)return stop('hors');
  const k=columns[x]+(y+1);if(k==='C5'||path.includes(k))return stop('barriere');
  path.push(k);
  if(receivers[k]){
   if(receivers[k]!==order[lit.length])return stop('ordre');
   lit.push(receivers[k]);
  }
  if(k==='F4')return lit.length===3&&bounced.length===4?{path,lit,bounced,pass:true}:stop('incomplet');
  if(mirrors[k]){const face=mirrorFacing[mirrors[k]];if(!face.accept.includes(d))return stop(face.grazing?.includes(d)?'tangente':'dos');bounced.push(k);d=face.line[d];}
 }
 return stop('incomplet');
}

 return value=>!!value&&typeof value==="object"&&!Array.isArray(value)&&ray(value).pass;
})();
