const el = id => document.getElementById(id);
const saveKey = 'minuit-opera-1';
let session = null;
let mode = '';
let typed = '';
let previousFocus;
let inGame=false,foreground=true;
let soundOn=localStorage.getItem('opera-sound')!=='off';
let audioTarget='', gameLevel=.24;
function audioSync(){
 const home=el('music'), game=el('gameMusic');
 const enabled=soundOn&&foreground&&!document.hidden;
 const active=inGame&&session&&(mode==='unlock'||(!session.won&&Date.now()<session.deadline));
 const target=enabled?(inGame?(active?'game':''):'home'):'';
 el('sound').textContent=soundOn?'♪':'♪̸';el('sound').setAttribute('aria-label',soundOn?'Couper le son':'Activer le son');
 home.volume=.35;
 if(mode==='unlock')gameLevel=.07;else gameLevel=Math.min(.24,gameLevel+.035);
 game.volume=gameLevel;
 if(target!=='home')home.pause();if(target!=='game')game.pause();
 const next=target==='home'?home:target==='game'?game:null;
 if(next&&(audioTarget!==target||next.paused!==false))next.play().catch(()=>{});
 audioTarget=target;
}
window.operaForeground=function(v){foreground=v;audioSync();if(window.OperaFX)OperaFX.foreground(v)};
document.addEventListener('visibilitychange',audioSync);
document.addEventListener('pointerdown',audioSync);
function toggleSound(){soundOn=!soundOn;localStorage.setItem('opera-sound',soundOn?'on':'off');audioSync()}
function goHome(){inGame=false;closePanel();render();audioSync()}
function resumeGame(){if(!session)return;inGame=true;closePanel();render();audioSync()}
try {
  const saved = JSON.parse(localStorage.getItem(saveKey));
  if (saved && Number.isFinite(saved.deadline) && Array.isArray(saved.done) &&
    saved.done.every(key => Object.prototype.hasOwnProperty.call(actions, key))) session = saved;
} catch (_) {}
function save() {
  localStorage.setItem(saveKey, JSON.stringify(session));
}
function cardText(cards) {
  const number = n => String(n).padStart(2, '0');
  const parts = [];
  for (let i = 0; i < cards.length; i++) {
    const start = cards[i];
    while (i + 1 < cards.length && cards[i + 1] === cards[i] + 1) i++;
    const end = cards[i];
    parts.push(end === start ? number(start) : number(start) + ' à ' + number(end));
  }
  return parts.join(', ') || '—';
}
function actionText(key) {
  const [name, , added, discarded] = actions[key];
  return name + '\nPrenez ' + (added.length === 1 ? 'la carte ' : 'les cartes ') +
    cardText(added) + '.\nDéfaussez les cartes ' + cardText(discarded) + '.';
}
function render() {
 document.body.dataset.screen=inGame?"game":"home";el("timer").hidden=!inGame;
 const remaining=session?Math.max(0,Math.ceil((session.deadline-Date.now())/1000)):2700;
 const display=!inGame?2700:session?.won?(session.remainingAtWin??remaining):remaining;
 el('minuteHand').setAttribute('transform','rotate('+(display/10)+' 150 178)');
 el('secondHand').setAttribute('transform','rotate('+((display%60)*6)+' 150 178)');
 el('timer').setAttribute('aria-label',Math.floor(display/60)+' minutes '+display%60+' secondes restantes');
 el('timer').classList.toggle('urgent',inGame&&!session?.won&&remaining<180);
 el('home').hidden=inGame;el('game').hidden=!inGame;el('resume').disabled=!session;
 el('headline').textContent=session?.won?'Victoire':remaining?'Indications':'Temps écoulé';
 el('summary').textContent=session?.won?'Mission accomplie !':!remaining?'La partie est terminée. Revenez à l’accueil pour recommencer.':'Observez vos cartes physiques.';
 for(const button of el('game').querySelectorAll('[data-command]'))button.disabled=!session||!remaining||session.won;
}
function start() {
  session = newSession(Date.now());
  inGame=true;
  save();
  closePanel();
  render();
  audioSync();
}
function openPanel(nextMode, title, message = '') {
  previousFocus = el('overlay').hidden ? document.activeElement : previousFocus;
  mode = nextMode; el('unlockStage').hidden=true; if(window.OperaFX)OperaFX.stopUnlock();
  typed = '';
  el('main').setAttribute('inert', '');
  el('overlay').hidden = false;
  el('title').textContent = title;
  el('message').textContent = message;
  el('entry').hidden = !['code', 'combine', 'hint'].includes(mode);
  el('extra').hidden=true;el('extra').replaceChildren();
  el('keys').hidden = false;
  el('value').hidden = false;
  el('submit').textContent = 'Valider';
  el('value').textContent = '—';
  el('close').hidden=false;el('close').focus();fitPanel();audioSync();
}
function closePanel() {
 if(mode==='unlock')return; if(window.OperaFX)OperaFX.stopUnlock();
  el('overlay').hidden = true;mode='';
  el('main').removeAttribute('inert');audioSync();
  if (previousFocus?.isConnected) previousFocus.focus();
}
function input(key) {
  const limit = mode === 'hint' ? 2 : 4;
  if (key === 'back') typed = typed.slice(0, -1);
  else if (typed.length < limit) typed += key;
  el('value').textContent = mode==='combine'&&typed.length>2 ? typed.slice(0,2)+' + '+typed.slice(2) : typed || '—';
}
function submit() {
  if (mode === 'hint') {
    const card = Number(typed);
    el('message').textContent = !hints[card] ? 'Saisissez un numéro de carte entre 01 et 50.' :
      inventory(session)[0].includes(card) ? hints[card] : 'Cette carte n’est pas sur la table.';
    return;
  }
  const result = validate(session, mode, typed, Date.now());
  if (result.error) {
    el('message').textContent = result.error; if(window.OperaFX)OperaFX.sound('error',soundOn&&foreground);fitPanel();
    return;
  }
  session = result.session;
  if(session.won)session.remainingAtWin=Math.max(0,Math.ceil((session.deadline-Date.now())/1000));
  save();
  mode='unlock';render();
  const key=result.key; openPanel('unlock','Mécanisme déverrouillé'); el('close').hidden=true; el('unlockStage').hidden=false; fitPanel(); if(window.OperaFX){OperaFX.unlock(key, soundOn&&foreground,()=>showResult(key));}else setTimeout(()=>showResult(key),2400);
}
function showResult(key){if(mode!=='unlock')return;openPanel('result',session?.won?'Victoire !':'Validation',actionText(key));buttons([['Continuer',closePanel]]);fitPanel()}
function fitPanel(){const p=el('overlay').querySelector('.panel');if(el('overlay').hidden)return;p.style.transform='none';const s=Math.min(1,(innerHeight-22)/Math.max(1,p.offsetHeight),(innerWidth-22)/Math.max(1,p.offsetWidth));p.style.transform='scale('+s+')'}
window.addEventListener('resize',fitPanel);new MutationObserver(fitPanel).observe(el('message'),{childList:true,characterData:true,subtree:true});
for (const key of ['1','2','3','4','5','6','7','8','9','back','0','ok']) {
  const button = document.createElement('button');
  button.textContent = key === 'back' ? '⌫' : key==='ok'?'OK':key;
  if (key === 'back') button.setAttribute('aria-label', 'Effacer le dernier chiffre');
  button.addEventListener('click', () => {if(mode==='unlock')return;if(key==='ok')submit();else {input(key);if(window.OperaFX)OperaFX.sound('key',soundOn&&foreground)}});
  el('keys').append(button);
}
el('game').addEventListener('click', event => {
  const command = event.target.dataset.command;
  if (command === 'code') openPanel(command, 'Code');
  if (command === 'combine') openPanel(command, 'Combiner');
  if (command === 'hint') openPanel(command, 'Numéro de carte');
});
function buttons(items){const extra=el('extra');extra.replaceChildren();extra.hidden=false;for(const [label,fn] of items){const b=document.createElement('button');b.textContent=label;b.onclick=fn;extra.append(b)}fitPanel()}
function confirmStart(){if(!session||session.won||Date.now()>=session.deadline)return start();openPanel('restart','Nouvelle partie ?','La partie en cours sera remplacée.');buttons([['Confirmer',start],['Annuler',closePanel]])}
function leave(){foreground=false;audioSync();if(window.OperaHost)OperaHost.quit();else location.href='../index.html'}
function confirmReturn(){openPanel('return','Retour à ENIGM ?','Votre progression est sauvegardée. Le chronomètre continue.');buttons([['Retour à ENIGM',leave],['Annuler',closePanel]])}
window.operaBack=function(){if(!el('overlay').hidden)closePanel();else if(inGame)goHome();else confirmReturn()};
el('return').onclick=confirmReturn;el('sound').onclick=toggleSound;el('start').onclick=confirmStart;el('resume').onclick=resumeGame;el('homeButton').onclick=goHome;
el('options').onclick=()=>{openPanel('options','Options');buttons([[soundOn?'Couper la musique':'Activer la musique',()=>{toggleSound();closePanel()}],['Nouvelle partie',confirmStart],['Retour à ENIGM',confirmReturn]])};
el('submit').addEventListener('click', () => mode === 'restart' ? start() : submit());
el('close').addEventListener('click', closePanel);
document.addEventListener('keydown', event => {
  if (el('overlay').hidden) return;
  if (event.key === 'Escape') closePanel();
  if (['code', 'combine', 'hint'].includes(mode)) {
    if (/^\d$/.test(event.key)) input(event.key);
    if (event.key === 'Backspace') input('back');if(event.key==='Enter'){event.preventDefault();submit();}
  }
});
render();audioSync();
setInterval(()=>{render();audioSync()}, 250);
