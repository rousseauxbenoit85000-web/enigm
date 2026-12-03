'use strict';
const byId = id => document.getElementById(id);
const screen = byId('screen');
const modal = byId('modal');
const content = byId('modal-content');
const key = 'enigm-astreval-1.0.10';
const duration = 3600000;
const fresh = () => ({active:[1,2,3,4], discarded:[], done:[], errors:0, hints:0, deadline:0, receipt:'', final:false});
let state = fresh();
try { state = JSON.parse(localStorage.getItem(key)) || state; } catch {}
let sound = localStorage.getItem('enigm-astreval-sound') !== 'off';
let intro = true;
let unlocked = false;
let musicFile;
const music = new Audio();
music.loop = true;
music.volume = 0.35;
const save = () => localStorage.setItem(key, JSON.stringify(state));
const won = () => state.done.includes(moves.length - 1);
const playing = () => state.deadline > Date.now() && !won();
const number = card => String(card).padStart(2, '0');
const time = ms => {
  const seconds = Math.max(0, Math.floor(ms / 1000));
  return number(Math.floor(seconds / 60)) + ':' + number(seconds % 60);
};
const list = cards => cards.map(number).join(', ');
function syncMusic() {
  const file = intro || !playing() ? 'accueil' : 'partie';
  if (!unlocked || !sound || document.hidden || won()) { music.pause(); return; }
  if (file !== musicFile) {
    musicFile = file;
    music.src = '../native/astreval_' + file + '.ogg';
  }
  music.play().catch(() => {});
}
function effect(file) {
  if (!sound) return;
  const audio = new Audio('../native/astreval_' + file + '.wav');
  audio.volume = 0.6;
  audio.play().catch(() => {});
}
document.addEventListener('pointerup', () => { unlocked = true; syncMusic(); });
document.addEventListener('keydown', () => { unlocked = true; syncMusic(); });
document.addEventListener('visibilitychange', syncMusic);
window.addEventListener('pagehide', () => music.pause());
byId('sound').onclick = () => {
  sound = !sound;
  localStorage.setItem('enigm-astreval-sound', sound ? 'on' : 'off');
  updateSound();
  syncMusic();
};
function updateSound() {
  byId('sound').textContent = sound ? '♪' : '♪ ×';
  byId('sound').setAttribute('aria-pressed', String(sound));
}
byId('leave').onclick = () => {
  if (confirm('Souhaitez-vous revenir au lanceur ENIGM ? Le chronomètre continue si une partie est en cours.')) location.href = '../index.html';
};
function element(tag, value) {
  const node = document.createElement(tag);
  node.textContent = value;
  return node;
}
function button(label, run, primary = false) {
  const node = element('button', label);
  node.type = 'button';
  node.onclick = run;
  if (primary) node.className = 'primary';
  return node;
}
function open(title, ...nodes) {
  byId('modal-title').textContent = title;
  content.replaceChildren(...nodes);
  if (!modal.open) modal.showModal();
}
function message(title, text) {
  open(title, element('p', text), button('OK', () => modal.close(), true));
}
function start() {
  if (playing() && !confirm('Nouvelle partie ?')) return;
  state = fresh();
  state.deadline = Date.now() + duration;
  intro = false;
  save();
  render();
}
function render() {
  const welcome = !won() && (intro || !playing());
  document.body.classList.toggle('play', !welcome);
  byId('clock').hidden = welcome || won();
  byId('title').hidden = won();
  screen.replaceChildren();
  if (won()) {
    if (state.final) {
      screen.append(element('h2','Sort réussi'), element('p','Retournez la carte 50 — L’Aube d’Astréval'),
        button('Continuer', () => { state.final = false; save(); render(); effect('victoire'); }, true));
    } else {
      screen.append(element('h2','VICTOIRE'), element('p','Le nouveau serment est scellé.\nLe royaume d’Astréval est sauvé.'),
        element('p','Temps réalisé : ' + time(state.elapsed) + ' · Erreurs : ' + state.errors + ' · Indices : ' + state.hints),
        element('p',state.receipt), button('Nouvelle Aventure',start,true), button('Retour à ENIGM',byId('leave').onclick));
    }
  } else if (welcome) {
    const lore = element('p',state.deadline && !playing() ? 'Le temps est écoulé.' :
      'Au cœur du royaume d’Astréval, les anciens sceaux s’affaiblissent. Retrouvez les trois sceaux, déchiffrez les runes et empêchez le réveil d’une force oubliée.');
    lore.className = 'lore';
    const resume = button('Continuer', () => { intro = false; render(); });
    resume.disabled = !playing();
    screen.append(lore, button('Nouvelle Aventure',start,true), resume, button('Aide', () =>
      message('Aide','Utilisez les cartes physiques, les codes, les combinaisons et les sorts. Les indices sont accessibles pendant la partie.')));
  } else {
    const commands = document.createElement('div');
    commands.className = 'commands';
    commands.append(button('Codes',() => input('Code','code')), button('Combinaisons',() => input('Combinaison','combiner')),
      button('Runes / Sorts', spellMenu), button('Indices',() => input('Indices','indice'),true));
    screen.append(commands,button('Abandonner',() => {
      if (!confirm('Abandonner la partie ?')) return;
      state = fresh(); intro = true; save(); render();
    }));
  }
  updateClock();
  syncMusic();
}
function updateClock() {
  byId('clock').value = time(state.deadline - Date.now());
}
setInterval(() => {
  updateClock();
  if (!intro && !won() && state.deadline && !playing()) {
    modal.close(); intro = true; render();
  }
}, 250);
function hint(card) {
  if (card <= 0 || card >= titles.length) return 'Numéro de carte incorrect.';
  if (card === 24) return moves[state.done.includes(5) ? 6 : 5][5];
  if (card === 46) return moves[state.done.includes(13) ? 14 : 13][5];
  if ([2,3,4].includes(card)) {
    const routes = [[6,7,8,9],[17,18,19,20],[28,29,30,31]];
    if (routes[card - 2].some(n => !state.active.includes(n) && !state.discarded.includes(n))) {
      return 'Ouvrez cette piste depuis l’écran de jeu.';
    }
  }
  const clues = [[7,8,9],[13],[14],[18,19,20],[21,22,23],[],[25,26],[29,30,31],
    [32,33,34],[35,36,37],[5],[39,40,41,42],[43,44,45],[47],[48,49]];
  const index = clues.findIndex(cards => cards.includes(card));
  return index < 0 ? 'Relisez la carte et les indices déjà sur la table.' : moves[index][5];
}
function submit(mode, value) {
  if (!playing()) return 'Le temps est écoulé.';
  const index = moves.findIndex(move => move[0] === mode && move[1] === value);
  if (index < 0) { state.errors++; save(); return 'Saisie incorrecte.'; }
  if (state.done.includes(index)) return 'Cette énigme a déjà été résolue.';
  const [, , , show, discard, , result] = moves[index];
  const excluded = [...state.active, ...state.discarded, ...discard];
  const revealed = show.filter(card => card !== 50 && !excluded.includes(card));
  const removed = discard.filter(card => !state.discarded.includes(card));
  state.done.push(index);
  state.active = [...state.active.filter(card => !discard.includes(card)), ...revealed];
  state.discarded.push(...removed);
  if (![...state.active,...state.discarded].includes(5) && [16,27,38].every(card => state.active.includes(card))) {
    state.active.push(5);
    revealed.push(5);
  }
  if (won()) {
    state.active.push(50);
    revealed.push(50);
    state.final = true;
    state.elapsed = Math.min(duration, Math.max(0, duration - (state.deadline - Date.now())));
  }
  state.receipt = [won() ? 'Astréval est sauvé.' : result || 'Validation réussie.',
    revealed.length ? 'À retourner · ' + list(revealed) : '',
    removed.length ? 'À défausser · ' + list(removed) : ''].filter(Boolean).join('\n');
  save();
  if (mode === 'sort') {
    const rune = element('p',value.slice(0,2));
    rune.className = 'magic';
    open('Sort lancé',rune);
    lockMagic = true;
    effect('magie');
    setTimeout(() => {
      lockMagic = false;
      modal.close();
      render();
      if (!won()) message('Énigme résolue',state.receipt);
    },3000);
  } else {
    render();
    message('Énigme résolue',state.receipt);
  }
  return '';
}
let lockMagic = false;
modal.addEventListener('cancel', event => { if (lockMagic) event.preventDefault(); });
function spellMenu() {
  open('Lancer un sort',button('Saisir les numéros',() => input('Lancer un sort','sort')),
    button('Scanner',scan),button('Retour',() => modal.close()));
}
function input(title, mode) {
  const names = mode === 'sort' ? ['Rune','Carte cible'] : mode === 'combiner' ? ['Carte 1','Carte 2','Carte 3'] : ['Réponse'];
  const values = names.map(() => '');
  const limit = mode === 'code' ? 6 : 2;
  let active = 0;
  const fields = document.createElement('div');
  fields.className = 'fields';
  const display = names.map((name,index) => {
    const field = button('—',() => { active = index; refresh(); });
    field.setAttribute('aria-label',name);
    fields.append(field);
    return field;
  });
  const reply = element('p','');
  reply.setAttribute('role','status');
  function refresh() {
    display.forEach((field,index) => {
      field.textContent = values[index] || '—';
      field.setAttribute('aria-pressed', String(index === active));
    });
  }
  function press(key) {
    if (key === 'OK') {
      if (values.some(value => !value || (values.length > 1 && value.length !== limit))) {
        reply.textContent = 'Complétez la saisie.';
      } else if (mode === 'indice') {
        state.hints++; save();
        reply.textContent = hint(Number(values[0]));
      } else {
        reply.textContent = submit(mode,values.join(''));
      }
      return;
    }
    if (key === '⌫') {
      if (!values[active] && active) active--;
      values[active] = values[active].slice(0,-1);
    } else if (values[active].length < limit) {
      values[active] += key;
      if (values[active].length === limit && active < values.length - 1) active++;
    }
    reply.textContent = '';
    refresh();
  }
  const pad = document.createElement('div');
  pad.className = 'pad';
  for (const key of ['1','2','3','4','5','6','7','8','9','⌫','0','OK']) {
    pad.append(button(key,() => press(key),key === 'OK'));
  }
  refresh();
  open(title, element('p',mode === 'sort' ? 'Saisissez la rune et la carte cible' :
    mode === 'combiner' ? 'Saisissez les trois numéros de carte' : mode === 'indice' ?
    'Saisissez le numéro de la carte' : 'Saisissez la réponse'), fields, pad, reply,
    button('Annuler',() => modal.close()));
}
async function scan() {
  const manual = button('Saisir les numéros',() => input('Lancer un sort','sort'));
  if (!navigator.mediaDevices?.getUserMedia || !('TextDetector' in window)) {
    open('Scanner',element('p','La reconnaissance de texte est indisponible sur ce navigateur.'),manual,
      button('Retour',spellMenu));
    return;
  }
  const video = document.createElement('video');
  video.muted = true; video.playsInline = true; video.autoplay = true;
  const prompt = element('p','Cadrez les deux chiffres de la rune.');
  let rune, previous, repeats = 0, stream;
  function reset() { rune = previous = null; repeats = 0; prompt.textContent = 'Cadrez les deux chiffres de la rune.'; }
  open('Scanner',prompt,video,button('Recommencer le scan',reset),manual,button('Retour',spellMenu));
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  try {
    stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
    video.srcObject = stream;
    const detector = new window.TextDetector();
    while (video.isConnected && playing() && !document.hidden) {
      await new Promise(resolve => setTimeout(resolve,200));
      if (!video.isConnected || !video.videoWidth) continue;
      canvas.width = video.videoWidth * .44;
      canvas.height = video.videoHeight * .42;
      context.drawImage(video,video.videoWidth * .28,video.videoHeight * .36,canvas.width,canvas.height,
        0,0,canvas.width,canvas.height);
      const readings = (await detector.detect(canvas)).map(item => item.rawValue.trim()).filter(value => /^\d{2}$/.test(value));
      const card = readings.length === 1 ? readings[0] : null;
      repeats = card === previous ? repeats + 1 : 1;
      previous = card;
      if (!card || repeats !== 3) continue;
      if (rune == null) {
        if (!['10','11','12','15'].includes(card)) { prompt.textContent = 'Cadrez le numéro d’une rune.'; continue; }
        rune = card; prompt.textContent = titles[Number(card)] + ' sélectionnée. Cadrez le numéro de l’objet.';
      } else if (card !== rune) {
        if (!['13','14','24','32','46'].includes(card)) { prompt.textContent = 'Cadrez le numéro d’un objet enchanté.'; continue; }
        const error = submit('sort',rune + card);
        if (!error) break;
        reset(); prompt.textContent = error;
      }
    }
  } catch {
    if (video.isConnected) prompt.textContent = 'Caméra ou reconnaissance indisponible. Vous pouvez saisir les numéros.';
  } finally {
    stream?.getTracks().forEach(track => track.stop());
  }
}
updateSound();
render();