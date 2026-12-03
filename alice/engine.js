const hints=[['Relisez la note du Lapin.','Petite aiguille : poches ; grande : gants par poche.','Petite sur 7, grande sur 3.'],['La flamme est trop vive.','Le verre orangé filtre la lumière.','05 + 07, puis 12 + 03 et 12 + 06.'],['Alice doit d’abord manger du gâteau pour grandir et récupérer la clé. Elle ne doit boire qu’après avoir récupéré celle-ci.','Calculez d’abord le nombre de bouchées nécessaires pour atteindre une taille comprise entre 33 et 36 pouces. Ensuite, à partir de cette nouvelle taille, calculez le nombre de gorgées nécessaires pour atteindre une taille comprise entre 6 et 9 pouces.','Alice mange 2 bouchées de gâteau, récupère la clé, puis boit 9 gorgées pour pouvoir franchir la petite porte. Le premier chiffre correspond aux bouchées et le second aux gorgées. Code : 29.'],['Dessinez cinq places.','Souris, Canard, Lori, Aiglon, Dodo.','Lori 3, Dodo 5 : 35.'],['Le commencement est important.','Lisez la première lettre de chaque ligne.','SEC = 19 + 5 + 3 = 27.'],['C’est un prénom.','Le prénom de l’héroïne.','ALICE = 30.'],['Que réclame le Lapin ?','Réunissez ses deux affaires.','10 + 14 = 24.'],['Testez chaque chemin.','Comptez les affirmations vraies.','B : 40.'],['Observez les numéros des chaises.','Regardez la chaise du Loir, puis celle du Lièvre de Mars.','Le Loir est à la place 3 et le Lièvre à la place 4. Code : 34.'],['Le Loir connaît le total.','x + 2x + (x + 9) = 41.','Sept : 17.'],['Supposez chaque suspect coupable.','Si le Valet était coupable, la Cuisinière mentirait aussi. Si le Chapelier était coupable, la Reine mentirait aussi.','La Reine seule ment : 44.'],['Chaque ligne et chaque colonne doit contenir trois symboles différents.','Il manque un pique en haut et un cœur en bas.','Le pique vaut 4 et le cœur vaut 2. Saisissez 42.']];
const tartHints=['Le flamant sert de maillet.','Le hérisson sert de boule.','04 + 37 = 41.'];
hints[0]=['Relisez la note du Lapin.','Lisez les positions des aiguilles, petite puis grande.','7 puis 3 : 73.'];
const pad=n=>String(n).padStart(2,'0');
function start(mode,now=Date.now()){return {mode,end:now+mode*60000,status:'play',step:0,f:{},h:{},errors:0,indices:0,active:[1,2,5,7,13],notice:{take:[1,2,5,7,13],drop:[]}}}
function left(s,now=Date.now()){return Math.max(0,Math.ceil((s.end-now)/1000))}
function expire(s,now){if(s.status==='play'&&!left(s,now))s.status='lost';return s.status!=='play'}
function submitInternal(s,v,now=Date.now()){if(expire(s,now)||s.notice)return; if(!/^\d{2}$/.test(v))return;let n=Number(v),t=s.step,f=s.f,take=[],drop=[],ok=true;const next=(a,b)=>{take=a;drop=b;s.step++};
if(n===12&&t<=1&&!f.lamp){f.lamp=true;take=[12];drop=[5,7]}
else if(t===0&&n===73)next([21,3,6,9,16],[1,2,13]);
else if(t===1&&f.lamp&&n===15&&!f.drink){f.drink=true;take=[15];drop=[3]}
else if(t===1&&f.lamp&&n===18&&!f.cake){f.cake=true;take=[18];drop=[6]}
else if(t===2&&n===29)next([29,8],[9,15,16,18,21]);
else if(t===3&&n===35)next([35,11],[29,8]);
else if(t===4&&n===27)next([27,31],[35,11]);
else if(t===5&&n===30)next([30,10,14],[27,31]);
else if(t===6&&n===24)next([24,22,28,32],[10,14,30]);
else if(t===7&&n===40)next([40,20,25,33,36],[22,28,32,24]);
else if(t===8&&n===45&&!f.tea){f.tea=true;take=[45];drop=[20,25]}
else if(t===8&&n===34&&f.tea)next([34,4,37,38,39],[33,40,45]);
else if(t===9&&n===17&&!f.roses){f.roses=true;take=[17];drop=[36,38,39]}
else if(t===9&&n===41&&!f.proof){f.proof=true;take=[41];drop=[4,37]}
else if(t===10&&n===49&&!f.present){f.present=true;take=[49]}
else if(t===10&&n===44&&f.present)next([44,50],[41,43,46,47,48,49]);
else if(t===11&&n===42){take=[42];drop=[44,50];s.remaining=left(s,now);s.status='won'}
else ok=false;
if(!ok){s.errors++;let penalty=s.mode===45?2:3;s.end-=penalty*60000;s.notice={error:true,penalty,discardCard:t===7&&[19,23,26].includes(n)&&!f["discard"+n]?n:null,returnCard:null};if(s.notice.discardCard)f["discard"+s.notice.discardCard]=true;expire(s,now);return}
if(s.step===1&&f.drink&&f.cake){s.step=2;drop.push(12)}
if(s.step===9&&f.roses&&f.proof){s.step=10;take.push(43,46,47,48);drop.push(34,17)}
// Keep newly revealed cards until a later action, even if both garden objectives complete together.
if(take.includes(17)&&drop.includes(17)){drop=drop.filter(x=>x!==17);f.drop17=true}
if(t===10&&f.drop17&&n===49){drop.push(17);f.drop17=false}
s.active=[...new Set([...s.active,...take])].filter(x=>!drop.includes(x));s.notice={take,drop};}
function options(s){if(s.step===9)return [...(!s.f.roses?[['9','Cartes 36, 38, 39',hints[9]]]:[]),...(!s.f.proof?[['tarte','Cartes 04, 37',tartHints]]:[])];if(s.step===10&&!s.f.present)return [['preuve','',['Relisez la pièce à conviction.','Présentez la carte 41 au tribunal.','Saisissez 49.']]];if(s.step===8&&!s.f.tea)return [['the','',['La tasse est vide.','Associez la tasse et la théière.','20 + 25 = 45.']]];return [[String(s.step),'',hints[s.step]]];}
function hint(s,id,now=Date.now()){if(expire(s,now)||s.notice)return;let o=options(s).find(x=>x[0]===id),n=s.h[id]||0;if(!o||n>=3)return;s.h[id]=n+1;s.indices++;s.end-=(n+1)*60000;expire(s,now)}
// Les associations sont vérifiées par paire, jamais par addition libre.
const pairsAlice={'05:07':'12','03:12':'15','06:12':'18','10:14':'24','20:25':'45','04:37':'41'};
const combinationCodes=new Set(Object.values(pairsAlice));
function submit(s,v,now=Date.now()){if(!/^\d{2}$/.test(v))return;return submitInternal(s,combinationCodes.has(v)?'99':v,now)}
function combine(s,a,b,now=Date.now()){if(!/^\d{2}$/.test(a)||!/^\d{2}$/.test(b))return;const result=pairsAlice[[a,b].sort().join(':')];return submitInternal(s,result&&a!==b&&s.active.includes(Number(a))&&s.active.includes(Number(b))?result:'99',now)}
// Groupes d'indices du livret du maître de jeu, adaptés aux étapes du moteur.
function cardHintOptions(s,card){if(s.status!=='play'||s.notice||!s.active.includes(Number(card)))return [];const c=Number(card),t=s.step,f=s.f;let out=[];const add=(id,nums,hs)=>{if(nums.includes(c))out.push([id,'',hs])};
if(t<=1&&!f.lamp)add('lamp',[5,7],['La flamme est trop vive.','Associez le pot et la lanterne.','Combinez les cartes 05 et 07.']);
if(t===0)add('0',[2,13],hints[0]);
if(t===1&&f.lamp){if(!f.drink)add('drink',[3,12],['Éclairez le flacon.','Utilisez la lanterne de fortune.','Combinez les cartes 12 et 03.']);if(!f.cake)add('cake',[6,12],['Éclairez le gâteau.','Utilisez la lanterne de fortune.','Combinez les cartes 12 et 06.']);}
const groups={2:[9,15,16,18,21],3:[29,8],4:[35,11],5:[27,31],6:[30,10,14],7:[22,28,32],11:[44,50]};
if(groups[t])add(String(t),groups[t],hints[t]);
if(t===8){if(!f.tea)add('the',[20,25,40],['La tasse est vide.','Associez la tasse et la théière.','Combinez les cartes 20 et 25.']);else add('8',[33,40,45],hints[8]);}
if(t===9){if(!f.roses)add('9',[36,38,39],hints[9]);if(!f.proof)add('tarte',[4,37],tartHints);}
if(t===10){if(!f.present)add('preuve',[41,43],['Relisez la pièce à conviction.','Présentez la carte 41 au tribunal.','Saisissez 49.']);else add('10',[41,43,46,47,48,49],hints[10]);}
return out;}
function revealCardHint(s,card,id,now=Date.now()){if(expire(s,now)||s.notice)return;const o=cardHintOptions(s,card).find(x=>x[0]===id),n=s.h[id]||0;if(!o||n>=o[2].length)return;s.h[id]=n+1;s.indices++;s.end-=(n+1)*60000;expire(s,now)}
if(typeof module!=='undefined')module.exports={start,left,expire,submit,combine,cardHintOptions,revealCardHint,options,hint};
