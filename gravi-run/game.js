/* Gravi Run - one-tap gravity-flip runner. */
(() => {
  'use strict';
  const E = window.Engine;

  E.addStrings({
    en: {
      tagline: 'Flip gravity · Match the gates',
      howto: 'Press <b>Space</b> or <b>click</b> to flip gravity. Your color flips too!<br>Only pass through gates of <b>your color</b>. Dodge the red hazards.',
      howtoTouch: '<b>Tap</b> the screen to flip gravity. Your color flips too!<br>Only pass through gates of <b>your color</b>. Dodge the red hazards.',
      matchColor: 'Match the color!',
    },
    tr: {
      tagline: 'Yerçekimini çevir · Rengini eşleştir',
      howto: '<b>Boşluk</b> tuşuna bas ya da <b>tıkla</b>: yerçekimi ve rengin ters döner!<br>Sadece <b>kendi rengindeki</b> kapılardan geç. Kırmızı engellerden kaç.',
      howtoTouch: 'Ekrana <b>dokun</b>: yerçekimi ve rengin ters döner!<br>Sadece <b>kendi rengindeki</b> kapılardan geç. Kırmızı engellerden kaç.',
      matchColor: 'Rengi eşleştir!',
    },
    es: {
      tagline: "Invierte la gravedad · Cruza tu color",
      matchColor: "¡Iguala el color!",
      howto: "Pulsa <b>Espacio</b> o haz <b>clic</b> para invertir la gravedad. ¡Tu color también cambia!<br>Solo puedes cruzar las puertas de <b>tu color</b>. Esquiva los peligros rojos.",
      howtoTouch: "<b>Toca</b> la pantalla para invertir la gravedad. ¡Tu color también cambia!<br>Solo puedes cruzar las puertas de <b>tu color</b>. Esquiva los peligros rojos.",
    },
    pt: {
      tagline: "Inverta a gravidade · Combine a cor",
      matchColor: "Combine a cor!",
      howto: "Aperte <b>Espaço</b> ou <b>clique</b> para inverter a gravidade. Sua cor também muda!<br>Só passe pelos portões da <b>sua cor</b>. Desvie dos perigos vermelhos.",
      howtoTouch: "<b>Toque</b> na tela para inverter a gravidade. Sua cor também muda!<br>Só passe pelos portões da <b>sua cor</b>. Desvie dos perigos vermelhos.",
    },
    de: {
      tagline: "Schwerkraft umkehren · Farbe treffen",
      matchColor: "Gleiche Farbe!",
      howto: "Drücke die <b>Leertaste</b> oder <b>klicke</b>, um die Schwerkraft umzukehren. Deine Farbe wechselt mit!<br>Fliege nur durch Tore in <b>deiner Farbe</b>. Weiche den roten Gefahren aus.",
      howtoTouch: "<b>Tippe</b> auf den Bildschirm, um die Schwerkraft umzukehren. Deine Farbe wechselt mit!<br>Fliege nur durch Tore in <b>deiner Farbe</b>. Weiche den roten Gefahren aus.",
    },
    fr: {
      tagline: "Inverse la gravité · Suis ta couleur",
      matchColor: "Même couleur !",
      howto: "Appuie sur <b>Espace</b> ou <b>clique</b> pour inverser la gravité. Ta couleur change aussi !<br>Ne traverse que les portes de <b>ta couleur</b>. Évite les pièges rouges.",
      howtoTouch: "<b>Touche</b> l’écran pour inverser la gravité. Ta couleur change aussi !<br>Ne traverse que les portes de <b>ta couleur</b>. Évite les pièges rouges.",
    },
    it: {
      tagline: "Inverti la gravità · Abbina il colore",
      matchColor: "Abbina il colore!",
      howto: "Premi <b>Spazio</b> o <b>clicca</b> per invertire la gravità. Cambia anche il tuo colore!<br>Attraversa solo i portali del <b>tuo colore</b>. Evita i pericoli rossi.",
      howtoTouch: "<b>Tocca</b> lo schermo per invertire la gravità. Cambia anche il tuo colore!<br>Attraversa solo i portali del <b>tuo colore</b>. Evita i pericoli rossi.",
    },
    pl: {
      tagline: "Odwróć grawitację · Dopasuj kolor",
      matchColor: "Dopasuj kolor!",
      howto: "Naciśnij <b>Spację</b> lub <b>kliknij</b>, aby odwrócić grawitację. Twój kolor też się zmienia!<br>Przelatuj tylko przez bramy w <b>twoim kolorze</b>. Unikaj czerwonych przeszkód.",
      howtoTouch: "<b>Dotknij</b> ekranu, aby odwrócić grawitację. Twój kolor też się zmienia!<br>Przelatuj tylko przez bramy w <b>twoim kolorze</b>. Unikaj czerwonych przeszkód.",
    },
    ru: {
      tagline: "Переверни гравитацию · Попади в цвет",
      matchColor: "Подбери цвет!",
      howto: "Нажми <b>Пробел</b> или <b>кликни</b>, чтобы перевернуть гравитацию. Твой цвет тоже меняется!<br>Проходи только через ворота <b>своего цвета</b>. Избегай красных ловушек.",
      howtoTouch: "<b>Коснись</b> экрана, чтобы перевернуть гравитацию. Твой цвет тоже меняется!<br>Проходи только через ворота <b>своего цвета</b>. Избегай красных ловушек.",
    },
  });

  // ------------------------------------------------------------- constants
  const CH = 480;          // corridor height (world units)
  const PS = 38;           // player size
  const GRAV = 3800;
  const JUMP_V = 260;
  const BASE_SPEED = 440;
  const MAX_SPEED = 860;
  const SPIKE_W = 32;
  const SPIKE_H = 34;
  const UPM = 40;          // world units per metre
  const DANGER = '#ff2d55';
  const GEM = '#ffd23f';
  // Phase colours: falling to / running on the floor = cyan, ceiling = violet.
  const PHASE = { c: '#3ff0ff', m: '#c77dff' };
  const PHASE_BODY = { c: '#d2fbff', m: '#efdcff' };
  const GATE_W = 28;
  const GATE_BONUS = 20;

  const parts = new E.Particles(800);
  const floaters = new E.Floaters();
  const stars = [];
  const skyline = [];
  let skylineLen = 1;

  let zoom = 1, visW = 1280, offY = 0;
  let p, obstacles, gems, camX, nextX, distU, gemCount, speed, buffer, flash, flashColor;
  let nextMilestone, trail, demoT, clock, gemChain, gemChainT, bonus, gateHint;
  const phase = () => (p.g > 0 ? 'c' : 'm');

  // ------------------------------------------------------------------ sfx
  const sfx = {
    flip() {
      E.audio.tone({ f: 320, f2: 660, dur: 0.11, type: 'triangle', vol: 0.16 });
      E.audio.tone({ f: 660, f2: 1300, dur: 0.08, type: 'sine', vol: 0.05 });
    },
    land() { E.audio.noise({ filter: 'lowpass', freq: 900, dur: 0.05, vol: 0.1 }); },
    gem(chain) {
      const k = 1 + Math.min(chain, 12) * 0.06;
      E.audio.tone({ f: 1100 * k, f2: 1650 * k, dur: 0.09, type: 'sine', vol: 0.15 });
      E.audio.tone({ f: 1650 * k, dur: 0.12, type: 'triangle', vol: 0.07, delay: 0.05 });
    },
    die() {
      E.audio.noise({ filter: 'lowpass', freq: 3200, freq2: 140, dur: 0.6, vol: 0.45 });
      E.audio.tone({ f: 230, f2: 40, dur: 0.5, type: 'sawtooth', vol: 0.16 });
    },
    milestone() {
      [660, 880, 1320].forEach((f, i) => E.audio.tone({ f, dur: 0.14, type: 'square', vol: 0.06, delay: i * 0.07 }));
    },
    gate(col) {
      const base = col === 'c' ? 988 : 740;
      E.audio.tone({ f: base, f2: base * 1.5, dur: 0.16, type: 'sine', vol: 0.12 });
      E.audio.noise({ filter: 'bandpass', freq: 4200, q: 3, dur: 0.18, vol: 0.06 });
    },
  };

  function buildSong() {
    const prog = [['a2', 'a4', 'c5', 'e5'], ['f2', 'f4', 'a4', 'c5'], ['c3', 'g4', 'c5', 'e5'], ['g2', 'g4', 'b4', 'd5']];
    const bass = [], arp = [], drums = [];
    const order = [1, 2, 3, 2, 1, 3, 2, 3];
    const bassHits = [0, 3, 6, 8, 11, 14];
    prog.forEach((ch) => {
      for (let i = 0; i < 16; i++) {
        bass.push(bassHits.indexOf(i) >= 0 ? ch[0] : null);
        arp.push(i % 2 === 0 ? ch[order[(i / 2) % 8]] : null);
        drums.push(i % 8 === 0 ? 'k' : i % 8 === 4 ? 's' : i % 2 === 1 ? 'h' : null);
      }
    });
    return {
      bpm: 124,
      tracks: [
        { type: 'triangle', vol: 0.24, len: 2.2, steps: bass },
        { type: 'square', vol: 0.03, len: 1.5, steps: arp },
        { drum: true, vol: 0.55, steps: drums },
      ],
    };
  }

  // ---------------------------------------------------------------- world
  function initBackground() {
    for (let i = 0; i < 90; i++) stars.push({ x: Math.random(), y: Math.random(), z: E.rand(0.25, 1), tw: Math.random() * 6 });
    let x = 0;
    while (x < 2600) {
      const w = E.rand(40, 120);
      skyline.push({ x, w, h: E.rand(40, 170), win: Math.random() < 0.65, seed: Math.random() });
      x += w + E.rand(4, 18);
    }
    skylineLen = x;
  }

  function resetWorld() {
    p = { x: 0, y: CH - PS, vy: 0, g: 1, grounded: true, rot: 0, rotT: 0, squash: 0, alive: true };
    obstacles = [];
    gems = [];
    camX = p.x - visW * 0.22;
    nextX = p.x + 950;
    distU = 0;
    gemCount = 0;
    speed = BASE_SPEED;
    buffer = 0;
    flash = 0;
    flashColor = '#fff';
    nextMilestone = 250;
    trail = [];
    demoT = 1.2;
    clock = 0;
    gemChain = 0;
    gemChainT = 0;
    bonus = 0;
    gateHint = false;
    parts.clear();
    floaters.clear();
  }

  const meters = () => Math.floor(distU / UPM);
  const score = () => meters() + gemCount * 10 + bonus;
  const hueNow = () => (195 + (distU / UPM) * 0.15) % 360;

  function weighted(list) {
    let total = 0;
    for (const it of list) total += Math.max(0, it[1]);
    let r = Math.random() * total;
    for (const it of list) { r -= Math.max(0, it[1]); if (r <= 0) return it[0]; }
    return list[0][0];
  }

  const addSpikes = (x, len, side) => obstacles.push({ type: 'spike', x, w: len, side });
  const addPillar = (x, w, side, h) => obstacles.push({ type: 'pillar', x, w, side, h });
  const addMid = (x, w) => obstacles.push({ type: 'mid', x, w, y: CH / 2 - 55, h: 110 });
  const addSaw = (cx, period) => obstacles.push({ type: 'saw', x: cx - 34, w: 68, cx, r: 32, period, phase: Math.random() * 6.283 });
  // Phase gate: a full-height energy wall you can only cross in its colour.
  const addGate = (x, col) => obstacles.push({ type: 'gate', x, w: GATE_W, col, passed: false });
  function addGemRow(x, len, side) {
    const n = Math.max(1, Math.floor(len / 56));
    for (let i = 0; i < n; i++) gems.push({ x: x + (i + 0.5) * (len / n), y: side === 'floor' ? CH - PS / 2 : PS / 2, t: Math.random() * 6 });
  }
  const sawY = (o) => CH / 2 + Math.sin(o.phase + (clock * Math.PI * 2) / o.period) * (CH / 2 - o.r - 4);

  function spawnPattern() {
    const m = distU / UPM;
    const d = Math.min(1, m / 1400);
    const v = Math.min(MAX_SPEED, speed + 40);
    const fd = v * 0.43 + PS + 24; // horizontal distance needed for a full flip
    const side = Math.random() < 0.5 ? 'floor' : 'ceil';
    const other = side === 'floor' ? 'ceil' : 'floor';
    const x = nextX;
    let end = x;
    const kinds = [['single', 1.1 - 0.5 * d], ['pillar', 0.6], ['double', 0.25 + 0.7 * d]];
    if (m > 40) kinds.push(['gate', m < 160 ? 1.1 : 0.55 + 0.2 * d]);
    if (m > 260) kinds.push(['gatePair', 0.2 + 0.4 * d]);
    if (m > 120) kinds.push(['mid', 0.25 + 0.4 * d]);
    if (m > 300) kinds.push(['saw', 0.2 + 0.45 * d]);
    if (m > 600) kinds.push(['triple', 0.55 * d]);
    const kind = weighted(kinds);

    if (kind === 'single') {
      const len = SPIKE_W * E.randInt(2, 4 + Math.round(3 * d));
      addSpikes(x, len, side);
      if (Math.random() < 0.6) addGemRow(x, len, other);
      end = x + len;
    } else if (kind === 'pillar') {
      const w = E.rand(46, 70);
      addPillar(x, w, side, E.rand(130, 250));
      end = x + w;
    } else if (kind === 'double' || kind === 'triple') {
      let cx = x;
      let s = side;
      const n = kind === 'double' ? 2 : 3;
      for (let i = 0; i < n; i++) {
        const len = SPIKE_W * E.randInt(2, 4);
        addSpikes(cx, len, s);
        if (Math.random() < 0.4) addGemRow(cx, len, s === 'floor' ? 'ceil' : 'floor');
        end = cx + len;
        cx = end + fd * E.rand(0.9, 1.3 - 0.3 * d);
        s = s === 'floor' ? 'ceil' : 'floor';
      }
    } else if (kind === 'gate' || kind === 'gatePair') {
      let col = Math.random() < 0.5 ? 'c' : 'm';
      let gx = x;
      const n = kind === 'gate' ? 1 : 2;
      for (let i = 0; i < n; i++) {
        addGate(gx, col);
        if (Math.random() < 0.7) addGemRow(gx - 120, 100, col === 'c' ? 'floor' : 'ceil');
        end = gx + GATE_W;
        gx = end + fd * E.rand(1.15, 1.45 - 0.2 * d);
        col = col === 'c' ? 'm' : 'c';
      }
    } else if (kind === 'mid') {
      const w = E.rand(180, 320);
      addMid(x, w);
      addSpikes(x, Math.round(w / SPIKE_W) * SPIKE_W, side);
      addGemRow(x + 20, w - 40, other);
      end = x + w;
    } else {
      addSaw(x + 34, E.rand(1.1, 1.5));
      end = x + 68;
    }
    const gap = fd * (1.55 - 0.4 * d) + 90 + Math.random() * 220 * (1 - d);
    if (Math.random() < 0.3) addGemRow(end + gap * 0.25, gap * 0.5, Math.random() < 0.5 ? 'floor' : 'ceil');
    nextX = end + gap;
  }

  // -------------------------------------------------------------- physics
  function land(y) {
    p.y = y;
    p.vy = 0;
    p.grounded = true;
    p.squash = 1;
    const cy = p.g > 0 ? CH : 0;
    parts.emit(p.x + PS / 2, cy, {
      count: 8, color: [E.hsl(hueNow(), 100, 70), '#fff'], speed: [60, 220],
      angle: p.g > 0 ? -Math.PI / 2 : Math.PI / 2, spread: 2.4, life: [0.2, 0.45], size: [2, 4],
    });
    if (E.state === 'playing') sfx.land();
  }

  function flip(silent) {
    const fromY = p.g > 0 ? p.y + PS : p.y;
    p.g *= -1;
    p.grounded = false;
    p.vy = p.g * JUMP_V;
    p.rotT += Math.PI;
    buffer = 0;
    parts.emit(p.x + PS / 2, fromY, {
      count: 10, color: [E.hsl(hueNow(), 100, 70), '#fff'], speed: [80, 260],
      angle: p.g > 0 ? -Math.PI / 2 : Math.PI / 2, spread: 1.6, life: [0.2, 0.5], size: [2, 4],
    });
    if (!silent) sfx.flip();
  }

  function tap() {
    if (!p.alive) return;
    if (p.grounded) flip();
    else buffer = 0.15; // input buffer: flip as soon as we land
  }

  function physics(dt) {
    if (!p.grounded) {
      p.vy += GRAV * p.g * dt;
      p.y += p.vy * dt;
      if (p.g > 0 && p.y >= CH - PS) land(CH - PS);
      else if (p.g < 0 && p.y <= 0) land(0);
    }
    p.rot += (p.rotT - p.rot) * Math.min(1, dt * 16);
    p.squash *= Math.exp(-dt * 10);
    trail.push({ x: p.x, y: p.y, rot: p.rot });
    if (trail.length > 9) trail.shift();
  }

  const overlap = (ax, ay, aw, ah, bx, by, bw, bh) => ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;

  function passGate(o) {
    o.passed = true;
    bonus += GATE_BONUS;
    const cy = p.y + PS / 2;
    parts.emit(o.x + GATE_W / 2, cy, { count: 18, color: [PHASE[o.col], '#ffffff'], speed: [120, 420], life: [0.25, 0.55], size: [2, 4], shape: 'spark', drag: 2.5 });
    floaters.add('+' + GATE_BONUS, o.x + 60, cy + (p.g > 0 ? -50 : 50), { color: PHASE[o.col], size: 26, life: 0.7, vy: p.g > 0 ? -60 : 60 });
    flash = Math.max(flash, 0.18);
    flashColor = PHASE[o.col];
    sfx.gate(o.col);
  }

  function collide() {
    const px = p.x + 6, py = p.y + 6, pw = PS - 12, ph = PS - 12;
    for (const o of obstacles) {
      if (o.x > px + pw + 40 || o.x + o.w < px - 40) continue;
      let hit = false;
      if (o.type === 'gate') {
        if (px + pw > o.x && px < o.x + o.w) {
          if (o.col !== phase()) hit = true;
          else if (!o.passed) passGate(o);
        }
      } else if (o.type === 'spike') {
        const hh = SPIKE_H * 0.62;
        hit = overlap(px, py, pw, ph, o.x + 5, o.side === 'floor' ? CH - hh : 0, o.w - 10, hh);
      } else if (o.type === 'pillar') {
        hit = overlap(px, py, pw, ph, o.x, o.side === 'floor' ? CH - o.h : 0, o.w, o.h);
      } else if (o.type === 'mid') {
        hit = overlap(px, py, pw, ph, o.x, o.y, o.w, o.h);
      } else if (o.type === 'saw') {
        const cy = sawY(o);
        const nx = E.clamp(o.cx, px, px + pw);
        const ny = E.clamp(cy, py, py + ph);
        hit = (nx - o.cx) * (nx - o.cx) + (ny - cy) * (ny - cy) < o.r * 0.85 * (o.r * 0.85);
      }
      if (hit) { die(); return; }
    }
  }

  function collectGems(dt, demo) {
    gemChainT -= dt;
    if (gemChainT <= 0) gemChain = 0;
    const cx = p.x + PS / 2, cy = p.y + PS / 2;
    for (let i = gems.length - 1; i >= 0; i--) {
      const g = gems[i];
      if (Math.abs(g.x - cx) < 32 && Math.abs(g.y - cy) < 36) {
        gems.splice(i, 1);
        if (demo) { parts.emit(g.x, g.y, { count: 8, color: [GEM, '#fff'], speed: [60, 200], life: [0.2, 0.45], size: [2, 4] }); continue; }
        gemCount++;
        gemChain++;
        gemChainT = 1.2;
        parts.emit(g.x, g.y, { count: 10, color: [GEM, '#fff'], speed: [60, 240], life: [0.25, 0.5], size: [2, 4] });
        floaters.add('+10', g.x, g.y + (g.y > CH / 2 ? -34 : 34), { color: GEM, size: 22, life: 0.6, vy: g.y > CH / 2 ? -60 : 60 });
        sfx.gem(gemChain);
      }
    }
  }

  function die() {
    p.alive = false;
    const cx = p.x + PS / 2, cy = p.y + PS / 2;
    parts.emit(cx, cy, { count: 42, color: [PHASE_BODY[phase()], '#fff', DANGER, PHASE[phase()]], speed: [120, 640], life: [0.4, 1.1], size: [3, 7], shape: 'square', drag: 2.4 });
    parts.emit(cx, cy, { count: 26, color: ['#fff', DANGER], speed: [220, 820], life: [0.2, 0.5], size: [2, 3], shape: 'spark', drag: 3 });
    E.shake(18, 0.45);
    E.hitStop(0.07);
    flash = 1;
    flashColor = DANGER;
    sfx.die();
    E.gameOver(score(), { delay: 1.0, html: `◆ ${gemCount} &nbsp;·&nbsp; ${meters()} m` });
  }

  function step(dt) {
    clock += dt;
    speed = Math.min(MAX_SPEED, BASE_SPEED + (distU / UPM) * 0.36);
    p.x += speed * dt;
    distU += speed * dt;
    if (buffer > 0) buffer -= dt;
    physics(dt);
    if (buffer > 0 && p.grounded) flip();
    camX = p.x - visW * 0.22;
    while (nextX < camX + visW + 500) spawnPattern();
    collide();
    if (!p.alive) return;
    collectGems(dt);
    cleanup();
    if (!gateHint) {
      const g = obstacles.find((o) => o.type === 'gate' && o.x > p.x && o.x < camX + visW * 0.8);
      if (g) {
        gateHint = true;
        floaters.add(E.t('matchColor'), g.x, g.col === 'c' ? CH * 0.68 : CH * 0.32, { color: PHASE[g.col], size: 30, life: 2.2, vy: 0 });
      }
    }
    if (meters() >= nextMilestone) {
      floaters.add(`${nextMilestone} m`, p.x + visW * 0.35, CH / 2, { color: E.hsl(hueNow(), 100, 75), size: 54, vy: -20, life: 1.3 });
      flash = 0.45;
      flashColor = '#ffffff';
      sfx.milestone();
      nextMilestone += 250;
    }
    E.hud.score(score());
    E.hud.sub(`◆ ${gemCount}`);
  }

  function cleanup() {
    if (obstacles.length && obstacles[0].x + obstacles[0].w < camX - 200) obstacles = obstacles.filter((o) => o.x + o.w > camX - 200);
    if (gems.length && gems[0].x < camX - 100) gems = gems.filter((g) => g.x > camX - 100);
  }

  // Title-screen attract mode: a little autopilot running through phase gates.
  function demo(dt) {
    clock += dt;
    p.x += 360 * dt;
    distU += 360 * dt;
    camX = p.x - visW * 0.22;
    while (nextX < camX + visW + 500) {
      const col = Math.random() < 0.5 ? 'c' : 'm';
      addGate(nextX, col);
      addGemRow(nextX - 140, 110, col === 'c' ? 'floor' : 'ceil');
      nextX += E.rand(480, 760);
    }
    const g = obstacles.find((o) => o.type === 'gate' && o.x + o.w > p.x);
    const want = g && g.x - p.x < 430 ? (g.col === 'c' ? 1 : -1) : 0;
    demoT -= dt;
    if (p.grounded && want && p.g !== want) flip(true);
    else if (p.grounded && !want && demoT <= 0 && (!g || g.x - p.x > 650)) { flip(true); demoT = E.rand(0.6, 1.4); }
    physics(dt);
    for (const o of obstacles) {
      if (o.type === 'gate' && !o.passed && p.x + PS > o.x) {
        o.passed = true;
        parts.emit(o.x + GATE_W / 2, p.y + PS / 2, { count: 14, color: [PHASE[o.col], '#ffffff'], speed: [120, 380], life: [0.25, 0.5], size: [2, 4], shape: 'spark', drag: 2.5 });
      }
    }
    collectGems(dt, true);
    cleanup();
  }

  // --------------------------------------------------------------- render
  function drawSkyline(ctx, W, H, hue) {
    const s = zoom * 0.75;
    const hs = Math.max(s, (offY + 20) / 170); // taller towers when there is spare screen height (portrait)
    const off = (camX * zoom * 0.25) % (skylineLen * s);
    const body = E.hsl(hue + 20, 45, 13);
    const win = E.hsl(hue, 90, 65, 0.5);
    for (let rep = -1; rep < 3; rep++) {
      const base = rep * skylineLen * s - off;
      if (base > W) break;
      for (const b of skyline) {
        const x = base + b.x * s;
        const w = b.w * s;
        if (x > W || x + w < 0) continue;
        const h = b.h * hs;
        ctx.fillStyle = body;
        ctx.fillRect(x, H - h, w, h);       // bottom city
        ctx.fillRect(x, 0, w, h);           // mirrored city on top
        if (b.win) {
          ctx.fillStyle = win;
          const cols = Math.max(1, Math.floor(w / (14 * s)));
          const rows = Math.max(1, Math.min(18, Math.floor((h - 10 * s) / (18 * s))));
          for (let c = 0; c < cols; c++) {
            for (let r = 0; r < rows; r++) {
              if (((c * 7 + r * 3 + Math.floor(b.seed * 10)) % 3) !== 0) continue;
              const wx = x + 6 * s + c * 14 * s;
              const wy = 10 * s + r * 18 * s;
              ctx.fillRect(wx, H - h + wy, 5 * s, 7 * s);
              ctx.fillRect(wx, h - wy - 7 * s, 5 * s, 7 * s);
            }
          }
        }
      }
    }
  }

  function drawCorridor(ctx, hue) {
    const x0 = camX - 20, x1 = camX + visW + 40;
    ctx.fillStyle = E.hsl(hue, 70, 50, 0.07);
    ctx.fillRect(x0, 0, x1 - x0, CH);
    ctx.strokeStyle = E.hsl(hue, 90, 65, 0.1);
    ctx.lineWidth = 2;
    ctx.beginPath();
    const stepX = 80;
    for (let x = Math.floor(x0 / stepX) * stepX; x < x1; x += stepX) {
      ctx.moveTo(x, 0); ctx.lineTo(x, CH);
    }
    for (let y = CH / 4; y < CH; y += CH / 4) { ctx.moveTo(x0, y); ctx.lineTo(x1, y); }
    ctx.stroke();
    // slabs outside the corridor
    ctx.fillStyle = E.hsl(hue + 10, 50, 9, 0.9);
    ctx.fillRect(x0, CH, x1 - x0, 26);
    ctx.fillRect(x0, -26, x1 - x0, 26);
    // neon rails, coloured by phase: floor = cyan, ceiling = violet
    ctx.save();
    ctx.lineWidth = 5;
    ctx.shadowBlur = 18;
    for (const [col, y] of [['c', CH], ['m', 0]]) {
      const on = phase() === col;
      ctx.shadowColor = PHASE[col];
      ctx.strokeStyle = PHASE[col];
      ctx.globalAlpha = on ? 1 : 0.55;
      ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
    }
    ctx.restore();
  }

  function drawGate(ctx, o) {
    const c = PHASE[o.col];
    const x = o.x, w = o.w;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const halo = ctx.createLinearGradient(x - 40, 0, x + w + 40, 0);
    halo.addColorStop(0, 'rgba(0,0,0,0)');
    halo.addColorStop(0.5, o.col === 'c' ? 'rgba(63,240,255,0.22)' : 'rgba(199,125,255,0.24)');
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(x - 40, 0, w + 80, CH);
    ctx.beginPath(); ctx.rect(x, 0, w, CH); ctx.clip();
    ctx.globalAlpha = o.passed ? 0.35 : 0.5;
    ctx.fillStyle = c;
    ctx.fillRect(x, 0, w, CH);
    // flowing energy chevrons (point toward the gate's own side)
    ctx.globalAlpha = o.passed ? 0.3 : 0.85;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    const dir = o.col === 'c' ? 1 : -1;
    const stepY = 46;
    const off = ((clock * 140 * dir) % stepY + stepY) % stepY;
    ctx.beginPath();
    for (let y = -stepY + off; y < CH + stepY; y += stepY) {
      ctx.moveTo(x + 4, y - 8 * dir); ctx.lineTo(x + w / 2, y); ctx.lineTo(x + w - 4, y - 8 * dir);
    }
    ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.shadowColor = c;
    ctx.shadowBlur = 16;
    ctx.fillStyle = c;
    ctx.fillRect(x - 6, -10, w + 12, 12);
    ctx.fillRect(x - 6, CH - 2, w + 12, 12);
    ctx.restore();
  }

  function drawHazardBlock(ctx, x, y, w, h) {
    ctx.fillStyle = '#2a0714';
    ctx.fillRect(x, y, w, h);
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.strokeStyle = 'rgba(255,45,85,0.28)';
    ctx.lineWidth = 8;
    ctx.beginPath();
    for (let k = -h; k < w + h; k += 26) { ctx.moveTo(x + k, y); ctx.lineTo(x + k + h, y + h); }
    ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.shadowColor = DANGER;
    ctx.shadowBlur = 14;
    ctx.strokeStyle = DANGER;
    ctx.lineWidth = 4;
    ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
    ctx.restore();
  }

  function drawObstacles(ctx) {
    const xMin = camX - 100, xMax = camX + visW + 100;
    ctx.save();
    ctx.beginPath();
    for (const o of obstacles) {
      if (o.type !== 'spike' || o.x > xMax || o.x + o.w < xMin) continue;
      const n = Math.max(1, Math.round(o.w / SPIKE_W));
      const sw = o.w / n;
      for (let i = 0; i < n; i++) {
        const sx = o.x + i * sw;
        if (o.side === 'floor') { ctx.moveTo(sx, CH); ctx.lineTo(sx + sw / 2, CH - SPIKE_H); ctx.lineTo(sx + sw, CH); }
        else { ctx.moveTo(sx, 0); ctx.lineTo(sx + sw / 2, SPIKE_H); ctx.lineTo(sx + sw, 0); }
      }
    }
    ctx.shadowColor = DANGER;
    ctx.shadowBlur = 16;
    ctx.fillStyle = DANGER;
    ctx.fill();
    ctx.restore();

    for (const o of obstacles) {
      if (o.x > xMax || o.x + o.w < xMin) continue;
      if (o.type === 'gate') drawGate(ctx, o);
      else if (o.type === 'pillar') drawHazardBlock(ctx, o.x, o.side === 'floor' ? CH - o.h : 0, o.w, o.h);
      else if (o.type === 'mid') drawHazardBlock(ctx, o.x, o.y, o.w, o.h);
      else if (o.type === 'saw') {
        ctx.strokeStyle = 'rgba(255,45,85,0.22)';
        ctx.lineWidth = 3;
        ctx.setLineDash([10, 12]);
        ctx.beginPath(); ctx.moveTo(o.cx, 0); ctx.lineTo(o.cx, CH); ctx.stroke();
        ctx.setLineDash([]);
        const cy = sawY(o);
        ctx.save();
        ctx.translate(o.cx, cy);
        ctx.rotate(clock * 9);
        ctx.beginPath();
        const teeth = 12;
        for (let i = 0; i < teeth * 2; i++) {
          const a = (i / (teeth * 2)) * Math.PI * 2;
          const r = i % 2 === 0 ? o.r : o.r * 0.72;
          if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.shadowColor = DANGER;
        ctx.shadowBlur = 16;
        ctx.fillStyle = DANGER;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#2a0714';
        ctx.beginPath(); ctx.arc(0, 0, o.r * 0.38, 0, 6.283); ctx.fill();
        ctx.fillStyle = '#ffd0da';
        ctx.beginPath(); ctx.arc(0, 0, o.r * 0.14, 0, 6.283); ctx.fill();
        ctx.restore();
      }
    }
  }

  function drawGems(ctx) {
    const xMin = camX - 50, xMax = camX + visW + 50;
    ctx.save();
    ctx.shadowColor = GEM;
    ctx.shadowBlur = 14;
    for (const g of gems) {
      if (g.x < xMin || g.x > xMax) continue;
      const t = clock * 3 + g.t;
      ctx.save();
      ctx.translate(g.x, g.y + Math.sin(t) * 4);
      ctx.scale(0.35 + 0.65 * Math.abs(Math.cos(t * 0.8)), 1);
      ctx.beginPath();
      ctx.moveTo(0, -14); ctx.lineTo(11, 0); ctx.lineTo(0, 14); ctx.lineTo(-11, 0);
      ctx.closePath();
      ctx.fillStyle = GEM;
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.beginPath();
      ctx.moveTo(0, -14); ctx.lineTo(5, -2); ctx.lineTo(0, 2); ctx.lineTo(-5, -2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawCube(ctx, x, y, rot, mirror, alpha, glow) {
    const ph = phase();
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x + PS / 2, y + PS / 2);
    ctx.rotate(rot);
    ctx.scale(mirror, 1);
    if (glow) {
      const sq = p.squash * 0.24;
      ctx.scale(1 + sq, 1 - sq);
      ctx.shadowColor = PHASE[ph];
      ctx.shadowBlur = 24;
    }
    E.roundRect(ctx, -PS / 2, -PS / 2, PS, PS, 9);
    ctx.fillStyle = glow ? PHASE_BODY[ph] : PHASE[ph];
    ctx.fill();
    if (glow) {
      ctx.shadowBlur = 0;
      ctx.lineWidth = 3;
      ctx.strokeStyle = PHASE[ph];
      ctx.stroke();
      ctx.fillStyle = PHASE[ph];
      ctx.globalAlpha = alpha * 0.55;
      E.roundRect(ctx, -PS / 2 + 5, PS / 2 - 14, PS - 10, 9, 4);
      ctx.fill();
      ctx.globalAlpha = alpha;
      // eyes (looking forward)
      ctx.fillStyle = '#0b0b1f';
      const blink = Math.sin(E.time * 3.1) > 0.97 ? 0.2 : 1;
      E.roundRect(ctx, 3, -9, 6, 11 * blink, 3); ctx.fill();
      E.roundRect(ctx, 12, -9, 6, 11 * blink, 3); ctx.fill();
    }
    ctx.restore();
  }

  function drawPlayer(ctx) {
    if (!p.alive) return;
    const mirror = Math.round(p.rotT / Math.PI) % 2 === 0 ? 1 : -1;
    for (let i = 0; i < trail.length - 1; i++) {
      const t = trail[i];
      drawCube(ctx, t.x, t.y, t.rot, mirror, (i / trail.length) * 0.22, false);
    }
    drawCube(ctx, p.x, p.y, p.rot, mirror, 1, true);
  }

  function drawSpeedLines(ctx, W, H) {
    const k = (speed - 560) / (MAX_SPEED - 560);
    if (k <= 0 || E.state !== 'playing') return;
    ctx.save();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    const n = Math.round(10 * k) + 2;
    for (let i = 0; i < n; i++) {
      const h1 = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const h2 = (Math.sin(i * 78.233) * 12543.1234) % 1;
      const y = Math.abs(h1) * H;
      const x = W - ((clock * speed * 2.2 * zoom + Math.abs(h2) * (W + 300)) % (W + 300)) + 150;
      ctx.globalAlpha = 0.08 + 0.12 * k;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 90 + 80 * k, y); ctx.stroke();
    }
    ctx.restore();
  }

  function render(ctx, view) {
    const W = view.w, H = view.h;
    const hue = hueNow();
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, E.hsl(hue + 30, 55, 7));
    bg.addColorStop(0.5, E.hsl(hue, 60, 12));
    bg.addColorStop(1, E.hsl(hue + 30, 55, 7));
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#fff';
    for (const s of stars) {
      const x = (((s.x * W - camX * zoom * s.z * 0.08) % W) + W) % W;
      ctx.globalAlpha = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(E.time * 2 + s.tw));
      ctx.fillRect(x, s.y * H, s.z * 2.4, s.z * 2.4);
    }
    ctx.globalAlpha = 1;
    drawSkyline(ctx, W, H, hue);

    ctx.save();
    ctx.translate(E.sx, E.sy + offY);
    ctx.scale(zoom, zoom);
    ctx.translate(-camX, 0);
    drawCorridor(ctx, hue);
    drawGems(ctx);
    drawObstacles(ctx);
    drawPlayer(ctx);
    parts.draw(ctx);
    floaters.draw(ctx);
    ctx.restore();

    drawSpeedLines(ctx, W, H);
    if (flash > 0) {
      ctx.globalAlpha = flash * 0.32;
      ctx.fillStyle = flashColor;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }
  }

  // ----------------------------------------------------------------- game
  const game = {
    init() { initBackground(); resetWorld(); },
    reset() { resetWorld(); E.hud.score(0); E.hud.sub('◆ 0'); },
    onTitle() { resetWorld(); },
    resize(view) {
      zoom = Math.min(view.w / 760, view.h / 640);
      visW = view.w / zoom;
      offY = (view.h - CH * zoom) / 2;
    },
    update(dt) {
      parts.update(dt);
      floaters.update(dt);
      if (flash > 0) flash = Math.max(0, flash - dt * 2.5);
      if (E.state === 'playing') { if (p.alive) step(dt); }
      else if (E.state === 'title' || E.state === 'boot') demo(dt);
    },
    render,
    pointerDown() { tap(); },
    keyDown(code) {
      if (code === 'Space' || code === 'ArrowUp' || code === 'ArrowDown' || code === 'KeyW' || code === 'KeyS' || code === 'Enter') tap();
    },
  };

  E.init(game, {
    id: 'gravi-run',
    title: 'Gravi Run',
    designW: 1280,
    designH: 720,
    accent: '#5ff2ff',
    accent2: '#8a6bff',
    glow: 'rgba(95,242,255,.45)',
    bg: '#070a1a',
    music: buildSong(),
  });
})();
