// Card pairs are taken from the existing puzzle data, not from text aliases.
const dunePairs91=new Map([[3,10],[20,21],[25,26],[29,30]].map((pair,i)=>[pair.join('+'),[3,6,9,11][i]]));
function validateDunePair(a,b,status){
 if(!s||s.ended||window.duneUnlocking||!$('cardResult').hidden)return false;
 if(!/^\d{1,2}$/.test(a)||!/^\d{1,2}$/.test(b)||+a<1||+b<1||+a>60||+b>60||+a===+b){status.textContent='Saisissez deux numéros de carte distincts.';return false}
 const pair=[+a,+b].sort((x,y)=>x-y).join('+'),n=dunePairs91.get(pair);
 if(!n){let c=cost();s.errors++;deduct(c);save();beep();status.textContent='− '+c+' min · combinaison incorrecte';tick();return false}
 if(s.done.includes(n)){showCardResult(n);return true}
 acceptDune(n,pair,'combinaison');return true;
}
function renderDuneCombination(content){
 let active=0,values=['',''];const row=document.createElement('div');row.className='pair91';const fields=[];
 const update=()=>fields.forEach((f,i)=>{f.textContent=values[i]||'––';f.setAttribute('aria-pressed',String(i===active))});
 for(let i=0;i<2;i++){if(i){let plus=document.createElement('span');plus.textContent='+';row.append(plus)}let f=makeButton('––',()=>{active=i;update()});f.setAttribute('aria-label','Carte '+(i+1));fields.push(f);row.append(f)}
 const status=document.createElement('p');status.className='pairStatus91';status.setAttribute('role','status');const pad=document.createElement('div');pad.className='pad89 pairPad91';
 for(const k of ['1','2','3','4','5','6','7','8','9','⌫','0','→'])pad.append(makeButton(k,()=>{if(k==='→')active=1-active;else if(k==='⌫')values[active]=values[active].slice(0,-1);else if(values[active].length<2){values[active]+=k;if(active===0&&values[0].length===2)active=1}status.textContent='';update()}));
 const submit=makeButton('Valider',()=>validateDunePair(values[0],values[1],status));submit.className='primary pairValidate91';content.append(row,pad,submit,status);update();
}
