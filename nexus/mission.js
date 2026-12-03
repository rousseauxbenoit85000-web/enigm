const byId = id => document.getElementById(id);
const dialog = byId('dialog');
const first = byId('first');
const second = byId('second');
const result = byId('result');
const fields = byId('fields');
const keypad = byId('codeKeypad');
const validate = byId('validate');
const nextHint = byId('nextHint');
let hintPages = [];
let hintStep = 0;
let hasSolution = false;
const key = 'nexus.deadline.v036';
let deadline = Number(localStorage.getItem(key)) || 0;
const progressKey = 'nexus.progress.v036';
let progress = {};
try {
    progress = JSON.parse(localStorage.getItem(progressKey)) || {};
} catch {
    localStorage.removeItem(progressKey);
}
function markProgress(fields) {
    Object.assign(progress, fields);
    localStorage.setItem(progressKey, JSON.stringify(progress));
}
function actionAvailable(action) {
    return Object.prototype.hasOwnProperty.call(prerequisites, action) &&
        prerequisites[action].every(required => progress.completed?.[required] === true);
}
function completeAction(action) {
    markProgress({ completed: { ...progress.completed, [action]: true } });
}
function rejectUnavailable() {
    result.textContent = 'Accès indisponible pour le moment.';
}
let mode = '';
let previousState;
let landing = true;
// The result transition is independent of the WebGL renderer and sound engine.
const machineUnlockDuration = 5000;
let machineUnlock = null;
let machineUnlockTimer = null;
window.nexusUnlockInProgress = () => Boolean(machineUnlock);
function beginMachineUnlock(id, message) {
    if (machineUnlock || mode !== 'Machines') return;
    completeAction('m:' + id);
    machineUnlock = { id, message, until: Date.now() + machineUnlockDuration };
    mode = 'Déverrouillage';
    const panel = byId('machinePanel');
    panel.classList.add('machine-unlocking');
    dialog.classList.add('unlock-cinematic');
    byId('returnEnigm').disabled = true;
    for (const control of byId('machineControls').querySelectorAll('button, input, select')) control.disabled = true;
    validate.disabled = true;
    byId('close').disabled = true;
    byId('title').textContent = 'DÉVERROUILLAGE';
    result.textContent = 'MACHINE ' + id + ' — DÉVERROUILLAGE EN COURS…';
    // Schedule first: even an exception in audio or WebGL cannot block the result.
    machineUnlockTimer = setTimeout(finishMachineUnlock, machineUnlockDuration);
    try { nexusEffects.signal('success', result); } catch (error) { console.warn('Nexus audio:', error); }
    try { window.dispatchEvent(new CustomEvent('nexus-machine-feedback', {detail:'success'})); }
    catch (error) { console.warn('Nexus animation:', error); }
}
function finishMachineUnlock() {
    if (!machineUnlock) return;
    const {id, message} = machineUnlock;
    clearTimeout(machineUnlockTimer);
    machineUnlockTimer = null;
    machineUnlock = null;
    const panel = byId('machinePanel');
    panel.classList.remove('machine-unlocking', 'machine-activated');
    dialog.classList.remove('unlock-cinematic');
    byId('returnEnigm').disabled = false;
    panel.hidden = true;
    for (const control of byId('machineControls').querySelectorAll('button, input, select')) control.disabled = false;
    fields.hidden = true;
    keypad.hidden = true;
    nextHint.hidden = true;
    validate.hidden = true;
    validate.disabled = false;
    byId('close').disabled = false;
    byId('close').textContent = 'Continuer';
    byId('title').textContent = 'MACHINE DÉVERROUILLÉE';
    byId('successMachine').textContent = 'MACHINE ' + id + ' — ' + machines[id].title;
    byId('successMessage').textContent = message;
    const action = cardActions.machine[id] || {};
    const format = cards => cards?.length ? cards.map(card => String(card).padStart(2, '0')).join(' · ') : 'Aucune';
    byId('successTake').textContent = format(action.take);
    byId('successDiscard').textContent = format(action.discard);
    result.textContent = '';
    byId('machineSuccess').hidden = false;
    dialog.classList.add('machine-result');
    mode = 'Machine réussie';
    if (!dialog.open) dialog.showModal();
    byId('close').focus();
}
function resetMachineResult() {
    byId('machineSuccess').hidden = true;
    dialog.classList.remove('machine-result');
    byId('close').textContent = 'Fermer';
    byId('close').disabled = false;
    validate.disabled = false;
}


function feedback(success) {
    nexusEffects.signal(success ? 'success' : 'error', result);
    if (mode === 'Machines') window.dispatchEvent(new CustomEvent('nexus-machine-feedback',{detail:success?'success':'error'}));
}

function render() {
    const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    const won = Number.isFinite(progress.finishedIn);
    const resumable = remaining > 0 && !won;
    const active = resumable && !landing;
    document.body.classList.toggle('mission', active);
    for (const id of ['clock', 'actions', 'controls']) byId(id).hidden = !active;
    for (const id of ['subtitle', 'start', 'version']) byId(id).hidden = active;
    byId('subtitle').textContent = won ? 'Mission réussie' : deadline && !resumable ? 'Temps écoulé' : 'Le Secret des Anciens';
    byId('resumeMission').hidden = !(landing && resumable);
    byId('finish').hidden = !won;
    byId('brief').hidden = active || won || (deadline !== 0 && !resumable);
    if (won) {
        const minutes = Math.floor(progress.finishedIn / 60);
        const seconds = progress.finishedIn % 60;
        const time = [minutes, seconds].map(part => String(part).padStart(2, '0')).join(':');
        byId('finish').textContent = resolutionText('Temps restant : ' + time, cardActions.code['6408']);
    }
    byId('clock').textContent = [Math.floor(remaining / 60), remaining % 60]
        .map(part => String(part).padStart(2, '0')).join(':');
    if (machineUnlock && Date.now() >= machineUnlock.until) finishMachineUnlock();
    if (!resumable && dialog.open && !machineUnlock && mode !== 'Machine réussie') dialog.close();
    nexusEffects.setState(active ? 'mission' : won || deadline ? 'end' : 'home');
    const state = won ? 'victory' : active ? 'start' : deadline ? 'timeout' : 'home';
    if (previousState !== undefined && previousState !== state && state !== 'home') {
        nexusEffects.signal(state, byId(state === 'start' ? 'clock' : 'subtitle'));
    }
    previousState = state;
}

function setDeadline(value) {
    deadline = value;
    progress = {};
    localStorage.removeItem(progressKey);
    if (value) localStorage.setItem(key, String(value));
    else localStorage.removeItem(key);
    render();
}

function openPanel(nextMode) {
    if (machineUnlock) return;
    resetMachineResult();
    if (Date.now() >= deadline) { render(); return; }
    mode = nextMode;
    nextHint.hidden = true;
    const isAccess = mode === 'Accès machine';
    const isCode = mode === 'Code' || isAccess;
    const isAbandon = mode === 'Abandonner';
    byId('title').textContent = isAbandon ? 'Abandonner la mission en cours ?' : mode;
    const isMachine = mode === 'Machines';
    fields.hidden = isAbandon || isMachine;
    keypad.hidden = fields.hidden;
    selectCodeField(first);
    byId('machinePanel').hidden = !isMachine;
    if (isMachine) renderMachine();
    second.hidden = mode !== 'Combiner';
    first.value = '';
    second.value = '';
    first.maxLength = isAccess ? 2 : isCode ? 4 : 2;
    first.placeholder = isAccess ? 'Numéro de carte' : isCode ? 'Code ou numéro' : 'Numéro de carte';
    first.setAttribute('aria-label', mode === 'Combiner' ? 'Première carte' : first.placeholder);
    validate.hidden = !fields.hidden;
    validate.textContent = isAbandon ? 'Abandonner' : 'Valider';
    result.textContent = '';
    if (!dialog.open) dialog.showModal();
    byId('dialogBody').scrollTop = 0;
}

function cardNumber(value) {
    const number = Number(value);
    return /^[0-9]{1,2}$/.test(value) && number >= 1 && number <= scenario.cardCount ? number : 0;
}

byId('entry').addEventListener('submit', event => {
    event.preventDefault();
    if (machineUnlock || mode === 'Machine réussie') return;
    if (Date.now() >= deadline) { render(); return; }
    const value = first.value.trim();
    if (mode === 'Abandonner') { setDeadline(0); return; }
    if (mode === 'Machines') {
        const machine = machines[machineSelect.value];
        if (!actionAvailable('m:' + machineSelect.value)) { rejectUnavailable(); return; }
        if (machine.energy) {
            const inputs = [...byId('machineControls').querySelectorAll('input[type=number]')];
            const [archives, security, vault] = inputs.map(input => Number(input.value));
            if (inputs.some(input => !input.value || !input.checkValidity())) {
                result.textContent = 'Saisissez un pourcentage valide pour chaque circuit.';
                return;
            }
            const total = archives + security + vault;
            if (total !== 100) {
                result.textContent = 'Énergie répartie : ' + total.toLocaleString('fr-FR') + ' % sur 100 %.';
                return;
            }
            const correct = archives === 2 * security && vault === security + 10;
            if (correct) beginMachineUnlock(machineSelect.value, cardActions.machine[machineSelect.value].message);
            else { feedback(false); result.textContent = 'Répartition incorrecte.'; }
            return;
        }
        const values = Array.from(byId('machineControls').querySelectorAll('select, .astralite-socket'), field => field.value);
        if (values.includes('')) {
            result.textContent = 'Complétez la configuration de la machine.';
            return;
        }
        if (values.join('') !== machine.answer) {
            feedback(false);
            result.textContent = 'Configuration incorrecte.';
            return;
        }
        const navigation = machineSelect.value === '38';
        if (navigation) markProgress({ navigation: true });
        beginMachineUnlock(machineSelect.value, cardActions.machine[machineSelect.value].message);
        return;
    }
    if (mode === 'Code' || mode === 'Accès machine') {
        const machineId = /^[0-9]{1,2}$/.test(value) ? value.padStart(2, '0') : '';
        if (Object.prototype.hasOwnProperty.call(machines, machineId)) {
            machineSelect.value = machineId;
            openPanel('Machines');
            return;
        }
        if (mode === 'Accès machine') {
            feedback(false);
            result.textContent = 'Numéro de machine incorrect.';
            return;
        }
        if (!scenario.codes.has(value)) {
            feedback(false);
            result.textContent = 'Code incorrect.';
            return;
        }
        if (!actionAvailable('c:' + value)) { rejectUnavailable(); return; }
        completeAction('c:' + value);
        if (value === '6408') {
            if (!progress.navigation || !progress.hangar) {
                result.textContent = 'Autorisation finale indisponible. Validez la navigation et ouvrez le hangar.';
                return;
            }
            const remaining = Math.ceil((deadline - Date.now()) / 1000);
            if (remaining > 0) markProgress({ finishedIn: remaining });
            render();
            return;
        }
        if (value === '5729') markProgress({ hangar: true });
        feedback(true);
        result.textContent = resolutionText(value === '5729' ? 'Hangar ouvert.' : 'Code accepté.', cardActions.code[value]);
        return;
    }
    const card = cardNumber(value);
    const other = cardNumber(second.value.trim());
    if (!card || (mode === 'Combiner' && !other)) {
        result.textContent = 'Saisissez un numéro de carte de 01 à 40.';
        return;
    }
    if (mode === 'Indices') {
        hintPages = [scenario.hints[card], ...(hintDetails[card] || [])].filter(Boolean);
        hintStep = 0;
        hasSolution = Boolean(hintDetails[card]) && card !== 2;
        showHint();
        return;
    }
    const pair = [Math.min(card, other), Math.max(card, other)].join('+');
    const action = cardActions.pair[pair];
    if (action && !actionAvailable('p:' + pair)) { rejectUnavailable(); return; }
    if (action) completeAction('p:' + pair);
    feedback(scenario.pairs.has(pair));
    result.textContent = scenario.pairs.has(pair)
        ? resolutionText(action.message, { take: action.take, discard: [Math.min(card, other), Math.max(card, other)] })
        : 'Combinaison incorrecte.';
});

function showHint() {
    result.textContent = hintPages[hintStep] || 'Aucun indice disponible pour cette carte.';
    nextHint.hidden = hintStep >= hintPages.length - 1;
    nextHint.textContent = hasSolution && hintStep === hintPages.length - 2
        ? 'Voir la solution' : 'Indice suivant';
}

nextHint.onclick = () => {
    if (Date.now() >= deadline) { render(); return; }
    hintStep += 1;
    showHint();
};

first.addEventListener('input', () => {
    if (mode === 'Indices') {
        nextHint.hidden = true;
        result.textContent = '';
    }
});

byId('start').onclick = () => { if (landing && deadline > Date.now() && !Number.isFinite(progress.finishedIn)) { openPanel('Abandonner'); return; } landing = false; setDeadline(Date.now() + scenario.duration); };
byId('resumeMission').onclick = () => { landing = false; render(); };
byId('abandon').onclick = () => openPanel('Abandonner');
byId('close').onclick = () => {
    if (machineUnlock) return;
    if (mode === 'Machine réussie') { resetMachineResult(); mode = ''; }
    dialog.close();
    render();
};
dialog.addEventListener('cancel', event => { if (machineUnlock) event.preventDefault(); });
dialog.addEventListener('close', () => {
    if (mode === 'Machine réussie') { resetMachineResult(); mode = ''; }
});
for (const button of document.querySelectorAll('[data-mode]')) {
    button.onclick = () => openPanel(button.dataset.mode);
}
window.addEventListener('pageshow', render);
document.addEventListener('visibilitychange', render);
window.setInterval(render, 250);
render();

const machineSelect = byId('machine');


function renderMachine() {
    const controls = byId('machineControls');
    controls.replaceChildren();
    result.textContent = '';
    const id = machineSelect.value;
    const machine = machines[id];
    byId('machinePanel').dataset.machine = id;
    byId('machineTitle').textContent = 'MACHINE ' + id + ' — ' + machine.title;
    controls.classList.toggle('astralite-grid', id === '26');
    controls.classList.toggle('console-grid', id !== '26');
    byId('consoleDisplay').hidden = id === '26';
    byId('astraliteInstruction').hidden = id !== '26';
    if (id === '26') {
        renderAstralite(controls, machine);
        return;
    }

    renderConsole(controls, id, machine);
}

function renderAstralite(controls, machine) {
    const directions = ['Droite', 'Gauche'];
    for (const [name, options] of machine.controls) {
        const socket = document.createElement('button');
        socket.type = 'button';
        socket.className = 'astralite-socket';
        socket.value = '';

        const label = document.createElement('strong');
        label.textContent = name;
        const crystal = document.createElement('span');
        crystal.className = 'machine-crystal';
        crystal.setAttribute('aria-hidden', 'true');
        const status = document.createElement('span');
        status.className = 'astralite-status';
        status.textContent = '—';
        socket.setAttribute('aria-label', name + ' : orientation à choisir');

        let orientation = -1;
        socket.onclick = () => {
            orientation = (orientation + 1) % options.length;
            socket.value = options[orientation];
            socket.dataset.position = String(orientation);
            crystal.dataset.tilt = orientation === 0 ? 'right' : 'left';
            status.textContent = directions[orientation];
            socket.setAttribute('aria-label', name + ' : ' + directions[orientation]);
            result.textContent = '';
        };
        socket.append(label, crystal, status);
        controls.append(socket);
    }
}
function renderConsole(controls, id, machine) {
    const displays = {
        '07': 'Symboles et séquence de synchronisation',
        '16': 'Réparation des circuits',
        '19': 'Énergie répartie',
        '28': 'Orientation du noyau',
        '38': 'Navigation subspatiale'
    };
    const display = byId('consoleDisplay');
    const lamp = document.createElement('span');
    lamp.className = 'console-lamp';
    lamp.setAttribute('aria-hidden', 'true');
    const readout = document.createElement('span');
    readout.textContent = displays[id];
    if (id === '38') readout.textContent += ' · Liaisons : Nemor/Orion 4 · K-47/Veyra 3 · Orion/Sanctuaire 3 · Veyra/Nemor 2 · K-47/Orion 5 · Veyra/Sanctuaire 7.';
    display.replaceChildren(lamp, readout);

    const orbit = document.createElement('span');
    const core = document.createElement('span');
    if (id === '28') {
        orbit.className = 'nexus-orbit';
        core.className = 'nexus-core';
        for (const mark of ['△', '☀', '✧', '○', '◇', '☾']) {
            const face = document.createElement('span');
            face.className = 'nexus-core-face';
            face.textContent = mark;
            core.append(face);
        }
        orbit.append(core);
        readout.className = 'nexus-orientation';
        readout.setAttribute('aria-live', 'polite');
        readout.textContent = 'Devant △ · Dessus ◇ · Droite ✧';
        orbit.setAttribute('aria-hidden', 'true');
        display.append(orbit);
    }

    if (machine.energy) {
        renderEnergy(controls, machine.labels, readout);
        return;
    }

    for (const [name, options] of machine.controls) {
        const cell = document.createElement('div');
        cell.className = 'machine-cell';
        const caption = document.createElement('span');
        caption.textContent = name;
        const choice = document.createElement('button');
        choice.type = 'button';
        choice.className = 'console-choice';

        choice.textContent = '—';
        choice.setAttribute('aria-label', name + ' : à choisir');
        let index = -1;

        // Use a native picker for longer lists such as route stops and fuel.
        const select = document.createElement('select');
        select.add(new Option('—', ''));
        for (const option of options) select.add(new Option(option, option));
        select.setAttribute('aria-label', name);
        const longList = id === '38';
        select.hidden = !longList;

        function update() {
            result.textContent = '';
            if (id !== '28') return;
            const [axis, angle] = Array.from(controls.querySelectorAll('select'), field => field.value);
            const degrees = parseInt(angle, 10) || 0;
            let [front, back, top, bottom, right, left] = ['△', '☀', '◇', '☾', '✧', '○'];
            for (let i = 0; axis && i < degrees / 90; i++) {
                if (axis === 'Horizontal') [front, back, top, bottom] = [bottom, top, front, back];
                else [front, back, right, left] = [left, right, front, back];
            }
            readout.textContent = 'Devant ' + front + ' · Dessus ' + top + ' · Droite ' + right;
            const view = 'rotateX(-20deg) rotateY(-27deg)';
            const rotation = axis && angle
                ? (axis === 'Vertical' ? ' rotateY(' : ' rotateX(') + degrees + 'deg)'
                : '';
            core.style.transform = view + rotation;
        }
        select.onchange = update;
        choice.onclick = () => {
            index = (index + 1) % options.length;
            select.value = options[index];
            choice.textContent = select.value;
            choice.dataset.selected = 'true';
            choice.setAttribute('aria-label', name + ' : ' + select.value);
            update();
        };
        cell.append(caption);
        if (!longList) cell.append(choice);
        cell.append(select);
        controls.append(cell);
    }
}

function renderEnergy(controls, labels, readout) {
    const fields = [];
    function showTotal() {
        const total = fields.reduce((sum, field) => sum + (Number(field.value) || 0), 0);
        readout.textContent = 'Énergie répartie · ' + total.toLocaleString('fr-FR') + ' / 100 %';
        result.textContent = '';
    }
    for (const name of labels) {
        const cell = document.createElement('div');
        cell.className = 'machine-cell';
        const caption = document.createElement('span');
        caption.textContent = name + ' (%)';
        const input = document.createElement('input');
        input.type = 'number';
        input.inputMode = 'none';
        input.readOnly = true;
        input.value = '0';
        input.min = '0';
        input.max = '100';
        input.step = '0.5';
        input.placeholder = '0 à 100';
        input.setAttribute('aria-label', name + ' (%)');
        fields.push(input);

        const slider = document.createElement('input');
        slider.type = 'range';
        slider.className = 'console-slider';
        slider.min = input.min;
        slider.max = input.max;
        slider.step = input.step;
        slider.value = '0';
        slider.setAttribute('aria-label', 'Curseur ' + name);
        slider.oninput = () => { input.value = slider.value; showTotal(); };
        input.oninput = () => { slider.value = input.value || '0'; showTotal(); };
        const stepper = document.createElement('div');
        stepper.className = 'energy-stepper';
        function adjust(delta) {
            if (machineUnlock || input.disabled) return;
            const halfUnits = Math.round(Number(input.value) * 2) + delta;
            input.value = String(Math.max(0, Math.min(200, halfUnits)) / 2);
            slider.value = input.value;
            showTotal();
            input.dispatchEvent(new Event('input', {bubbles:true}));
        }
        for (const [label, delta] of [['−', -1], ['+', 1]]) {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = label;
            button.setAttribute('aria-label', name + (delta < 0 ? ' : diminuer de 0,5 %' : ' : augmenter de 0,5 %'));
            button.onclick = () => adjust(delta);
            if (delta < 0) stepper.append(button, input); else stepper.append(button);
        }
        cell.append(caption, stepper, slider);
        controls.append(cell);
    }
    showTotal();
}

let activeCodeField = first;

function selectCodeField(field) {
    activeCodeField = field;
    first.classList.toggle('code-active', field === first);
    second.classList.toggle('code-active', field === second);
}

first.addEventListener('click', () => selectCodeField(first));
second.addEventListener('click', () => selectCodeField(second));

for (const button of keypad.querySelectorAll('button[data-key]')) {
    button.addEventListener('click', () => {
        const key = button.dataset.key;
        if (key === 'clear') {
            first.value = '';
            second.value = '';
            selectCodeField(first);
        } else if (key === 'back') {
            if (activeCodeField === second && !second.value) selectCodeField(first);
            activeCodeField.value = activeCodeField.value.slice(0, -1);
        } else if (activeCodeField.value.length < activeCodeField.maxLength) {
            activeCodeField.value += key;
            if (mode === 'Combiner' && activeCodeField === first &&
                first.value.length === first.maxLength && !second.value) {
                selectCodeField(second);
            }
        }
        result.textContent = '';
        nextHint.hidden = true;
    });
}
