const nexusEffects = (() => {
    const cues = {
        brief: [520], click:[680], key:[820], open:[240,480], machine07:[440,660,880], machine16:[150,300,600], machine19:[180,270,540], machine26:[620,780,1040], machine28:[210,420,840], machine38:[330,495,660], alert:[250,250],
        start: [130, 195, 260],
        success: [392, 523, 659],
        error: [180, 125],
        victory: [261, 330, 392, 523],
        timeout: [245, 180, 110]
    };
    let enabled = localStorage.getItem('nexus.sound') !== 'off';
    let context;
    function loop(file, volume) {
        const audio = new Audio(file);
        audio.loop = true;
        audio.preload = 'auto';
        audio.volume = volume;
        return audio;
    }

    const homeAmbience = loop('nexus-home.wav', 0.65);

    const shipAmbience=loop('nexus-ship.ogg',0.42);
    let audioState; let pausedByHost=false; let lastAlert=false;

    function updateHum() {
        for(const [audio,state] of [[homeAmbience,'home'],[shipAmbience,'mission']]) {
            if(enabled && audioState===state && !document.hidden && !pausedByHost) {if(audio.paused)audio.play().catch(()=>{});} else audio.pause();
        }
    }

    function unlock() {
        if (!enabled) return;
        updateHum();
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;
        try {
            if (!context) context = new Audio();
            if (context.state === 'suspended') context.resume().catch(() => {});
        } catch {
            // The independent ambience track and visual feedback can still play.
        }
    }
    function play(name) {
        if (!enabled || !context || document.hidden || pausedByHost || !cues[name]) return;
        const now = context.currentTime;
        cues[name].forEach((frequency, index) => {
            const start = now + index * 0.13;
            const oscillator = context.createOscillator();
            const envelope = context.createGain();
            oscillator.type = 'triangle';
            oscillator.frequency.value = frequency;
            envelope.gain.setValueAtTime(0, start);
            envelope.gain.linearRampToValueAtTime(0.11, start + 0.025);
            envelope.gain.exponentialRampToValueAtTime(0.001, start + 0.24);
            oscillator.connect(envelope).connect(context.destination);
            oscillator.start(start);
            oscillator.stop(start + 0.25);
        });
    }

    const toggle = document.getElementById('soundToggle');
    function updateToggle() {
        const icon = toggle.querySelector('img');
        if (icon) icon.src = enabled ? 'icons/sound-on.png' : 'icons/sound-off.png';
        const optionIcon = document.querySelector('#optionSound img');
        if (optionIcon) optionIcon.src = enabled ? 'icons/sound-on.png' : 'icons/sound-off.png';
        toggle.title = enabled ? 'Son activé' : 'Son coupé';
        toggle.setAttribute('aria-label', toggle.title);
        toggle.setAttribute('aria-pressed', String(enabled));
    }
    toggle.onclick = () => {
        enabled = !enabled;
        localStorage.setItem('nexus.sound', enabled ? 'on' : 'off');
        if (enabled) unlock(); else if(context?.state==='running')context.suspend().catch(()=>{});
        updateHum();
        updateToggle();
    };
    updateToggle();
    document.addEventListener('click', e=>{unlock();if(e.target.closest('#codeKeypad button'))play('key');else if(e.target.closest('button'))play('click');}, { capture: true });
    document.addEventListener('change',e=>{if(e.target.closest('#machineControls'))play('key')});
    window.addEventListener('nexus-machine-feedback',e=>{if(e.detail==='success')play('machine'+document.getElementById('machinePanel').dataset.machine)});
    window.nexusHostAudio=function(paused){pausedByHost=paused;updateHum();if(paused&&context?.state==='running')context.suspend().catch(()=>{});else if(!paused&&enabled)unlock();};
    new MutationObserver(()=>{if(document.getElementById('dialog').open)play('open')}).observe(document.getElementById('dialog'),{attributes:true,attributeFilter:['open']});
    document.addEventListener('visibilitychange', updateHum);
    window.addEventListener('pageshow', updateHum);
    window.addEventListener('nexus-brief-tick', () => play('brief'));
    window.addEventListener('pagehide', () => {
        homeAmbience.pause();shipAmbience.pause();

        if (context?.state === 'running') context.suspend().catch(() => {});
    });

    function animate(element, name) {
        if (!element.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const color = name === 'error' || name === 'timeout' ? '#ff846e' : '#8dfff7';
        element.animate([
            { opacity: 0.55, transform: 'translateY(7px)', textShadow: '0 0 26px ' + color },
            { opacity: 1, transform: 'translateY(0)', textShadow: '0 2px 8px #000' }
        ], { duration: name === 'victory' ? 850 : 420, easing: 'ease-out' });
    }

    return {
        setState(state) {
            if (state==='mission'){const parts=document.getElementById('clock').textContent.split(':').map(Number);const urgent=parts[0]<3;if(urgent&&!lastAlert)play('alert');lastAlert=urgent;}else lastAlert=false;
            if (audioState === state) return;
            audioState = state;
            updateHum();
        },
        signal(name, element) {
            play(name);
            animate(element, name);
        }
    };
})();
