(() => {
  const welcome = document.getElementById('welcome');
  const dialog = document.getElementById('welcome-settings');
  const canvas = welcome.querySelector('canvas');
  const art = welcome.querySelector('img');
  const ctx = canvas.getContext('2d');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const tanks = [[0, 235, 185, 505], [228, 602, 237, 141], [615, 630, 81, 117],
    [729, 620, 82, 124], [840, 590, 86, 155]];
  const creatures = [[16, 344, 138, 248], [249, 615, 194, 116], [621, 645, 70, 89],
    [737, 621, 66, 94], [850, 598, 75, 120]];
  const logoEyes = [[341, 118], [446, 81], [502, 81], [606, 118]];
  const creatureEyes = [[121, 372], [343, 654], [361, 655], [888, 620]];
  const alarms = [[113, 90], [846, 355], [777, 433], [646, 604], [753, 586], [868, 561]];
  const particles = tanks.map((_, tank) => Array.from({ length: 5 }, (_, i) => ({
    lane: ((i * 43 + tank * 11) % 79 + 10) / 100,
    phase: ((i * 31 + tank * 7) % 100) / 100,
    speed: .035 + ((i * 7 + tank * 3) % 21) / 600,
    radius: 1.2 + ((i + tank) % 4) * .55
  })));
  const patch = document.createElement('canvas');
  patch.width = 200;
  patch.height = 250;
  const patchCtx = patch.getContext('2d');
  let frame = 0;
  let previous = 0;
  let elapsed = 0;

  function glow(x, y, radius, rgb, alpha, verticalScale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, verticalScale);
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    gradient.addColorStop(0, 'rgba(' + rgb + ',' + alpha + ')');
    gradient.addColorStop(1, 'rgba(' + rgb + ',0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
    ctx.restore();
  }

  function breathe([x, y, w, h], phase, index) {
    patchCtx.clearRect(0, 0, w, h);
    patchCtx.globalCompositeOperation = 'source-over';
    const twitch = index > 1 ? Math.pow(Math.max(0, Math.sin(phase * 2.3)), 16) : 0;
    patchCtx.drawImage(art, x, y, w, h, Math.sin(phase) * 1.1 + twitch * 1.2,
      Math.cos(phase) * .9, w, h + Math.sin(phase) * 1.8);
    patchCtx.globalCompositeOperation = 'destination-in';
    patchCtx.save();
    patchCtx.translate(w / 2, h / 2);
    patchCtx.scale(w / 2, h / 2);
    const feather = patchCtx.createRadialGradient(0, 0, .35, 0, 0, 1);
    feather.addColorStop(0, '#fff');
    feather.addColorStop(1, '#fff0');
    patchCtx.fillStyle = feather;
    patchCtx.fillRect(-1, -1, 2, 2);
    patchCtx.restore();
    ctx.drawImage(patch, 0, 0, w, h, x, y, w, h);
  }

  function paint(time) {
    ctx.clearRect(0, 0, 941, 1672);
    creatures.forEach((region, i) => breathe(region, time * (.75 + i * .12) + i * 1.9, i));
    tanks.forEach(([x, y, w, h], i) => {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, Math.min(20, w / 6));
      ctx.clip();
      glow(x + w * .6, y + h * .22, w * .6, '127,255,107',
        .06 + .04 * Math.sin(time * 1.1 + i), 1.8);
      for (const bubble of particles[i]) {
        const height = (bubble.phase + time * bubble.speed) % 1;
        const bx = x + w * bubble.lane + Math.sin(time * 2 + bubble.lane * 20) * 2;
        ctx.beginPath();
        ctx.ellipse(bx, y + h * (1 - height), bubble.radius, bubble.radius * 1.15, 0, 0, 7);
        ctx.strokeStyle = 'rgba(204,255,188,' + (.48 * Math.sin(height * Math.PI)) + ')';
        ctx.stroke();
      }
      ctx.restore();
    });
    logoEyes.forEach(([x, y], i) => glow(x, y, 13, '255,23,11', .25 + .16 * Math.sin(time * 1.7 + i)));
    creatureEyes.forEach(([x, y], i) => {
      const blink = Math.pow(Math.max(0, Math.sin(time * .82 + i + Math.sin(time * .27))), 42);
      glow(x, y, 5, '8,21,12', blink * .85);
      glow(x, y, 7, '255,157,49', (1 - blink) * (.2 + .12 * Math.sin(time * 2.1 + i)));
    });
    alarms.forEach(([x, y], i) => glow(x, y, i === 0 ? 53 : 20, '255,49,26',
      .12 + .12 * (1 + Math.sin(time * 1.3 + i * .7))));
    glow(327, 371, 55, '93,255,222', .08 + .10 * Math.pow(Math.max(0, Math.sin(time * 2.2 + Math.sin(time))), 18), .12);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(242, 395); ctx.lineTo(518, 420); ctx.lineTo(517, 493); ctx.lineTo(239, 473);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = '#80fff638';
    ctx.fillRect(240, 397 + (time * 13) % 94, 280, 2);
    for (let i = 0; i < 10; i++) {
      const value = (Math.floor(time * 3 + i * 17) * 13) % 17;
      ctx.fillRect(454 + i * 5, 455 - value, 2, value);
    }
    ctx.restore();
    for (let i = 0; i < 4; i++) {
      const drift = Math.sin(time * (.25 + i * .03) + i) * 48;
      glow(220 + i * 155 + drift, 1445 + 13 * i, 125, '144,213,209', .12, .17);
    }
  }

  function animate(now) {
    frame = requestAnimationFrame(animate);
    if (now - previous < 31) return;
    if (previous) elapsed += Math.min(now - previous, 80) / 1000;
    previous = now;
    paint(elapsed);
  }

  function syncMotion() {
    const running = art.complete && art.naturalWidth && !document.hidden &&
      !welcome.hidden && !motion.matches && localStorage.getItem('cerberusQuiet') !== '1';
    if (running && !frame) frame = requestAnimationFrame(animate);
    if (!running && frame) {
      cancelAnimationFrame(frame);
      frame = previous = 0;
      ctx.clearRect(0, 0, 941, 1672);
    }
  }

  const effects = document.getElementById('welcome-effects');
  const ambience = document.getElementById('welcome-ambience');
  function settingsState() {
    const enabled = localStorage.getItem('cerberusQuiet') !== '1';
    effects.textContent = 'Effets · ' + (enabled ? 'activés' : 'coupés');
    effects.setAttribute('aria-pressed', enabled);
    ambience.textContent = 'Ambiance horreur · ' + (ambienceEnabled() ? 'activée' : 'coupée');
    ambience.setAttribute('aria-pressed', ambienceEnabled());
    syncMotion();
  }
  document.getElementById('welcome-open-settings').addEventListener('click', () => {
    settingsState();
    dialog.showModal();
  });
  effects.addEventListener('click', () => { toggleEffects(); settingsState(); });
  ambience.addEventListener('click', () => { sound(); settingsState(); });
  function syncWelcome() {
    document.querySelectorAll('header, main').forEach(element => { element.inert = !welcome.hidden; });
    syncMotion();
  }
  new MutationObserver(syncWelcome).observe(welcome, { attributes: true, attributeFilter: ['hidden'] });
  document.addEventListener('visibilitychange', syncMotion);
  motion.addEventListener('change', syncMotion);
  art.addEventListener('load', syncMotion);
  syncWelcome();
})();

