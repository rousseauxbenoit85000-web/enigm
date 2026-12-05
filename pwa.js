(() => {
  const base = new URL('.', document.currentScript.src);
  const atLauncher = location.pathname === base.pathname || location.pathname === base.pathname + 'index.html';
  const returnToLauncher = () => location.assign(new URL('index.html', base));
  const confirmReturn = () => {
    if (confirm('Souhaitez-vous revenir au lanceur ENIGM ? Le chronomètre continue si une partie est en cours.')) returnToLauncher();
  };
  if (location.pathname.startsWith(base.pathname + 'nexus/')) window.ENIGM = {back: confirmReturn};
  if (location.pathname.startsWith(base.pathname + 'alice/')) {
    const music = new Audio();
    music.loop = true;
    music.volume = 0.28;
    let track = 'none';
    function sync() {
      if (document.hidden || track === 'none') music.pause();
      else music.play().catch(() => {});
    }
    window.AliceAudio = {
      setMusic(mode, on) {
        const next = on && ['home', 'game'].includes(mode) ? mode : 'none';
        if (next !== track && next !== 'none') music.src = new URL('native/alice_' + next + '.ogg', base);
        track = next;
        sync();
      },
      exitGame: returnToLauncher,
    };
    document.addEventListener('visibilitychange', sync);
    document.addEventListener('pointerup', sync);
    document.addEventListener('keydown', sync);
    window.addEventListener('pagehide', () => music.pause());
  }
  if (!atLauncher) return;
  const intro = new Audio(new URL('native/enigm_intro.ogg', base));
  intro.loop = true;
  intro.volume = 0.35;
  const muteKey = 'fr.enigm.pwa.launcher.music.muted';
  let enabled = true;
  try { enabled = localStorage.getItem(muteKey) !== '1'; } catch (_) {}
  let active = true;
  function playIntro() {
    if (!enabled || !active || document.hidden) {
      intro.pause();
    } else if (intro.paused) {
      intro.play().catch(() => {});
    }
  }
  window.addEventListener('pagehide', () => { active = false; playIntro(); });
  window.addEventListener('pageshow', () => { active = true; playIntro(); });
  document.addEventListener('visibilitychange', playIntro);
  // If autoplay is blocked, start on the first ordinary trusted interaction.
  for (const event of ['pointerup', 'click', 'keydown']) {
    document.addEventListener(event, e => {
      if (e.isTrusted && !e.target.closest?.('[data-enigm-music]')) playIntro();
    }, true);
  }
  window.addEventListener('DOMContentLoaded', async () => {
    document.getElementById('launcherVersion').textContent = 'ENIGM · v2.3.25 PWA';
    const panel = document.createElement('aside');
    panel.className = 'pwa-tools';
    panel.innerHTML = '<button type="button" data-enigm-music aria-pressed="false">Musique</button><button type="button" hidden>Installer</button><span role="status"></span>';
    document.body.append(panel);
    const [sound, install, status] = panel.children;
    sound.setAttribute('aria-pressed', String(enabled));
    playIntro();
    sound.onclick = () => {
      enabled = !enabled;
      try { localStorage.setItem(muteKey, enabled ? '0' : '1'); } catch (_) {}
      sound.setAttribute('aria-pressed', String(enabled));
      playIntro();
    };
    let prompt;
    window.addEventListener('beforeinstallprompt', event => {
      event.preventDefault();
      prompt = event;
      install.hidden = false;
    });
    install.onclick = async () => {
      if (prompt) await prompt.prompt();
      prompt = null;
      install.hidden = true;
    };
    if (!('serviceWorker' in navigator)) {
      status.textContent = 'Utilisez HTTPS ou localhost pour installer ENIGM.';
      return;
    }
    try {
      const registration = await navigator.serviceWorker.register(new URL('sw.js', base), {updateViaCache: 'none'});
      function watch(worker) {
        if (!worker) return;
        function updateStatus() {
          if (worker.state === 'installed' && navigator.serviceWorker.controller) {
            status.textContent = 'Mise à jour prête. Fermez toutes les fenêtres ENIGM, puis rouvrez le jeu.';
          } else if (worker.state === 'redundant' && !registration.waiting) {
            status.textContent = 'Téléchargement interrompu. Revenez en ligne et rechargez.';
          }
        }
        worker.addEventListener('statechange', updateStatus);
        updateStatus();
      }
      status.textContent = navigator.serviceWorker.controller ? 'Prêt hors ligne' : 'Préparation hors ligne…';
      watch(registration.waiting || registration.installing);
      registration.addEventListener('updatefound', () => watch(registration.installing));
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        status.textContent = 'Prêt hors ligne';
      });
    } catch (error) {
      status.textContent = 'Cache hors ligne indisponible. Rechargez pour réessayer.';
      console.error(error);
    }
  });
})();