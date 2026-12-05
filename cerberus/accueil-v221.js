(() => {
  const welcome = document.getElementById('welcome');
  const dialog = document.getElementById('welcome-settings');
  const canvas = welcome.querySelector('canvas');
  const art = welcome.querySelector('img');
  const ctx = canvas.getContext('2d');
  const landscapeArt = welcome.querySelector('.welcome-landscape-art');
  const landscapeCanvas = welcome.querySelector('.welcome-landscape-effects');
  const landscapeCtx = landscapeCanvas.getContext('2d');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const portrait = matchMedia('(orientation: portrait)');
  const landscapeLightSpeed = 1 / 3;
  const landscapeTubes = [
    { x: 224, y: 58, width: 108, height: 23, angle: .76, next: 1.1, dim: 0 },
    { x: 1237, y: 28, width: 76, height: 22, angle: -1.05, next: 2.4, dim: 0 }
  ];
  const landscapeBeacons = [
    { x: 402, y: 289, width: 15, height: 21, period: 1.6, phase: 0 },
    { x: 205, y: 342, width: 14, height: 22, period: 2.3, phase: .8 },
    { x: 835, y: 393, width: 39, height: 8, period: 2, phase: .65 },
    { x: 1173, y: 416, width: 9, height: 12, period: 2.8, phase: 1.3 },
    { x: 1359, y: 244, width: 14, height: 20, period: 2.1, phase: .37 },
    { x: 1074, y: 519, width: 22, height: 10, period: 2.5, phase: 1.8 }
  ];
  const landscapeCreatures = [[1453, 191, 176, 267], [1255, 335, 98, 154], [1197, 383, 45, 114]];
  const landscapeTanks = [[1436, 166, 207, 321], [1246, 316, 120, 176], [1191, 368, 56, 132]];
  const tanks = [[0, 235, 185, 505], [228, 602, 237, 141], [615, 630, 81, 117],
    [729, 620, 82, 124], [840, 590, 86, 155]];
  const creatures = [[16, 344, 138, 248], [249, 615, 194, 116], [621, 645, 70, 89],
    [737, 621, 66, 94], [850, 598, 75, 120]];
  const logoEyes = [[341, 118], [446, 81], [502, 81], [606, 118]];
  const creatureEyes = [[121, 372], [343, 654], [361, 655], [888, 620]];
  const alarms = [[846, 355], [777, 433], [646, 604], [753, 586], [868, 561]];
  const tubes = [
    { x: 804, y: 29, width: 76, height: 23, angle: .43, next: .7 },
    { x: 331, y: 373, width: 58, height: 12, angle: .13, next: 1.8 },
    { x: 536, y: 401, width: 51, height: 12, angle: .13, next: 3.1 },
    { x: 536, y: 652, width: 33, height: 9, angle: -.16, next: 4.5 }
  ];
  for (const tube of tubes) {
    tube.level = 0;
    tube.retries = 0;
  }
  const particlesFor = (regions, count) => regions.map((_, tank) => Array.from({ length: count }, (_, i) => ({
    lane: ((i * 43 + tank * 11) % 79 + 10) / 100,
    phase: ((i * 31 + tank * 7) % 100) / 100,
    speed: .035 + ((i * 7 + tank * 3) % 21) / 600,
    radius: 1.2 + ((i + tank) % 4) * .55
  })));
  const particles = particlesFor(tanks, 5);
  const landscapeParticles = particlesFor(landscapeTanks, 8);
  const patch = document.createElement('canvas');
  patch.width = 200;
  patch.height = 267;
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

  function landscapeLight(x, y, width, height, angle, color, opacity) {
    landscapeCtx.save();
    landscapeCtx.translate(x, y);
    landscapeCtx.rotate(angle);
    landscapeCtx.scale(width, height);
    const light = landscapeCtx.createRadialGradient(0, 0, .52, 0, 0, 1);
    light.addColorStop(0, 'rgba(' + color + ',' + opacity + ')');
    light.addColorStop(1, 'rgba(' + color + ',0)');
    landscapeCtx.fillStyle = light;
    landscapeCtx.fillRect(-1, -1, 2, 2);
    landscapeCtx.restore();
  }

  function paintLandscapeDna(time) {
    const screen = landscapeCtx;
    screen.save();
    // Axes du petit panneau ADN dans la perspective du moniteur.
    screen.transform(1, .22, .08, 1, 75, 331);
    screen.beginPath();
    screen.rect(-20, -1, 40, 100);
    screen.clip();
    screen.fillStyle = '#03202b';
    screen.fillRect(-20, -1, 40, 100);
    const offset = y => 13 * Math.cos(y * Math.PI / 48 + time * .95);
    screen.strokeStyle = '#469cae';
    screen.lineWidth = 1;
    screen.beginPath();
    for (let y = 2; y < 100; y += 6) {
      const x = offset(y);
      screen.moveTo(-x, y);
      screen.lineTo(x, y);
    }
    screen.stroke();
    for (const strand of [-1, 1]) {
      screen.strokeStyle = strand === 1 ? '#8df4ff' : '#40bace';
      screen.lineWidth = 1.7;
      screen.beginPath();
      screen.moveTo(strand * offset(-1), -1);
      for (let y = 0; y <= 99; y++) screen.lineTo(strand * offset(y), y);
      screen.stroke();
    }
    screen.restore();
  }

  function paintLandscape(elapsed) {
    landscapeCtx.clearRect(0, 0, landscapeCanvas.width, landscapeCanvas.height);
    paintLandscapeDna(elapsed);
    landscapeCreatures.forEach((region, i) => {
      breathe(region, elapsed * (.85 + i * .16) + i * 2.2, i, landscapeArt, landscapeCtx, i === 0 ? 3.8 : 2);
    });
    landscapeTanks.forEach(([x, y, w, h], i) => {
      for (const bubble of landscapeParticles[i]) {
        const rise = (bubble.phase + elapsed * bubble.speed * 1.8) % 1;
        const bx = x + w * bubble.lane + Math.sin(elapsed * 1.8 + bubble.lane * 20) * 2;
        const by = y + h * (1 - rise);
        landscapeCtx.beginPath();
        landscapeCtx.arc(bx, by, bubble.radius * (i === 0 ? 1.45 : .9), 0, Math.PI * 2);
        landscapeCtx.strokeStyle = 'rgba(177,255,209,' + (.64 * Math.sin(rise * Math.PI)) + ')';
        landscapeCtx.stroke();
      }
    });
    const time = elapsed * landscapeLightSpeed;
    for (const tube of landscapeTubes) {
      if (time >= tube.next) {
        tube.dim = tube.dim ? 0 : .58 + Math.random() * .28;
        tube.next = time + (tube.dim ? .18 + Math.random() * .31 : .35 + Math.random() * 4.1);
      }
      if (tube.dim) {
        landscapeLight(tube.x, tube.y, tube.width * 1.35, tube.height * 2,
          tube.angle, '5,12,17', tube.dim * .36);
        landscapeLight(tube.x, tube.y, tube.width, tube.height, tube.angle, '5,12,17', tube.dim);
      }
    }
    for (const {x, y, width, height, period, phase} of landscapeBeacons) {
      const pulse = (1 + Math.cos(2 * Math.PI * (time + phase) / period)) / 2;
      landscapeLight(x, y, width, height, 0, '25,8,11', .18 * (1 - pulse));
      landscapeLight(x, y, width * 3, height * 2.6, 0, '255,43,20', .12 + .22 * pulse);
    }
  }

  function breathe([x, y, w, h], phase, index, image = art, target = ctx, amplitude = 1) {
    patchCtx.clearRect(0, 0, w, h);
    patchCtx.globalCompositeOperation = 'source-over';
    const twitch = index > 1 ? Math.pow(Math.max(0, Math.sin(phase * 2.3)), 16) : 0;
    patchCtx.drawImage(image, x, y, w, h, (Math.sin(phase) * 1.1 + twitch * 1.2) * amplitude,
      Math.cos(phase) * .9 * amplitude, w, h + Math.sin(phase) * 1.8 * amplitude);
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
    target.drawImage(patch, 0, 0, w, h, x, y, w, h);
  }

  // La toile suit le même cadrage que le fond laboratoire.jpg.
  const missionHeader = document.getElementById('missionHeader');
  const tankCanvas = document.createElement('canvas');
  tankCanvas.className = 'mission-tank-motion';
  tankCanvas.setAttribute('aria-hidden', 'true');
  tankCanvas.width = 1672;
  tankCanvas.height = 941;
  missionHeader.after(tankCanvas);
  const tankCtx = tankCanvas.getContext('2d');
  const lab = new Image();
  const missionTanks = [[1230, 318, 96, 130], [1456, 181, 160, 264]];
  const missionBubbles = particlesFor(missionTanks, 9);
  let tankFrame = 0;
  let lastTankPaint = -Infinity;

  function paintMissionTanks(now) {
    tankFrame = requestAnimationFrame(paintMissionTanks);
    if (now - lastTankPaint < 40) return;
    lastTankPaint = now;
    const time = now / 1000;
    tankCtx.clearRect(1200, 160, 440, 300);
    missionTanks.forEach((region, i) => {
      const [x, y, w, h] = region;
      breathe(region, time * .95 + i, i, lab, tankCtx, 2.8);
      for (const bubble of missionBubbles[i]) {
        const rise = (bubble.phase + time * bubble.speed) % 1;
        tankCtx.beginPath();
        tankCtx.arc(x + w * bubble.lane + 2 * Math.sin(time + bubble.phase * 9),
          y + h * (1 - rise), bubble.radius, 0, Math.PI * 2);
        tankCtx.strokeStyle = 'rgba(180,255,219,' + .7 * Math.sin(Math.PI * rise) + ')';
        tankCtx.stroke();
      }
    });
  }

  function syncMissionTanks() {
    const active = !missionHeader.hidden && !document.hidden &&
      !motion.matches && !document.body.classList.contains('quiet') && lab.naturalWidth;
    if (active && !tankFrame) tankFrame = requestAnimationFrame(paintMissionTanks);
    if (!active && tankFrame) {
      cancelAnimationFrame(tankFrame);
      tankFrame = 0;
      tankCtx.clearRect(1200, 160, 440, 300);
    }
  }
  const missionObserver = new MutationObserver(syncMissionTanks);
  missionObserver.observe(missionHeader, { attributes: true, attributeFilter: ['hidden'] });
  missionObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('visibilitychange', syncMissionTanks);
  portrait.addListener(syncMissionTanks);
  motion.addListener(syncMissionTanks);
  lab.onload = syncMissionTanks;
  lab.src = 'laboratoire.jpg';

  function flickerTube(tube, time) {
    if (time >= tube.next) {
      if (tube.level) {
        tube.level = 0;
        tube.next = time + (tube.retries ? .18 + Math.random() * .28 : 1.3 + Math.random() * 4.8);
      } else {
        tube.retries = tube.retries ? tube.retries - 1 : Number(Math.random() < .44);
        tube.level = .55 + Math.random() * .42;
        tube.next = time + .18 + Math.random() * .39;
      }
    }
    if (!tube.level) return;

    ctx.save();
    ctx.translate(tube.x, tube.y);
    ctx.rotate(tube.angle);
    glow(0, 0, tube.width * 1.55, '3,10,15', tube.level * .42,
      tube.height * 2.8 / (tube.width * 1.55));
    ctx.scale(tube.width, tube.height);
    const shadow = ctx.createRadialGradient(0, 0, .68, 0, 0, 1);
    shadow.addColorStop(0, 'rgba(4,13,19,' + tube.level + ')');
    shadow.addColorStop(1, 'rgba(4,13,19,0)');
    ctx.fillStyle = shadow;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }

  function paint(time) {
    ctx.clearRect(0, 0, 941, 1672);
    creatures.forEach((region, i) => breathe(region, time * (.75 + i * .12) + i * 1.9, i));
    tanks.forEach(([x, y, w, h], i) => {
      ctx.save();
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, w, h, Math.min(20, w / 6));
      else ctx.rect(x, y, w, h);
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
    alarms.forEach(([x, y], i) => glow(x, y, 20, '255,49,26',
      .12 + .12 * (1 + Math.sin(time * 1.3 + (i + 1) * .7))));
    if (time % 4.8 < 2.4) {
      glow(113, 90, 53, '255,49,26', .42);
    } else {
      glow(113, 90, 91, '11,6,9', .67);
      glow(113, 90, 49, '11,6,9', .96);
    }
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
      glow(220 + i * 155 + drift, 1351 + 13 * i, 125, '144,213,209', .12, .17);
    }
    tubes.forEach(tube => flickerTube(tube, time));
  }

  function animate(now) {
    frame = requestAnimationFrame(animate);
    if (now - previous < 31) return;
    if (previous) elapsed += Math.min(now - previous, 80) / 1000;
    previous = now;
    if (portrait.matches) paint(elapsed);
    else paintLandscape(elapsed);
  }

  function syncMotion() {
    const currentArt = portrait.matches ? art : landscapeArt;
    const running = currentArt.complete && currentArt.naturalWidth && !document.hidden &&
      !welcome.hidden && !motion.matches && localStorage.getItem('cerberusQuiet') !== '1';
    if (running && !frame) frame = requestAnimationFrame(animate);
    if (!running && frame) {
      cancelAnimationFrame(frame);
      frame = previous = 0;
      ctx.clearRect(0, 0, 941, 1672);
      landscapeCtx.clearRect(0, 0, landscapeCanvas.width, landscapeCanvas.height);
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
  if (motion.addEventListener) motion.addEventListener('change', syncMotion);
  else if (motion.addListener) motion.addListener(syncMotion);
  if (portrait.addEventListener) portrait.addEventListener('change', syncMotion);
  else if (portrait.addListener) portrait.addListener(syncMotion);
  art.addEventListener('load', syncMotion);
  landscapeArt.addEventListener('load', syncMotion);
  syncWelcome();
})();

