/* Brick Storm - neon brick breaker with power-ups and endless generated levels. */
(() => {
  'use strict';
  const E = window.Engine;

  E.addStrings({
    en: {
      tagline: 'Break bricks · Catch the lightning',
      howto: 'Move the paddle with the <b>mouse</b> or <b>← →</b>. <b>Click</b> or press <b>Space</b> to launch.<br>Catch the <b>lightning</b> with your paddle: your ball gets charged and zaps nearby bricks!',
      howtoTouch: '<b>Drag your finger</b> to move the paddle. <b>Tap</b> to launch.<br>Catch the <b>lightning</b> with your paddle: your ball gets charged and zaps nearby bricks!',
      charged: '⚡ Charged!',
      level: 'Level', levelDone: 'Level {n} complete!', nextLevel: 'NEXT LEVEL',
      tapLaunch: 'Click / Space to launch', tapLaunchTouch: 'Tap to launch',
      bonus: 'Level bonus',
    },
    tr: {
      tagline: 'Tuğlaları kır · Yıldırımı yakala',
      howto: 'Raketi <b>fare</b> ya da <b>← →</b> ile oynat. Topu atmak için <b>tıkla</b> ya da <b>Boşluk</b>.<br><b>Yıldırımı</b> raketinle yakala: top elektrik yüklenir ve yakındaki tuğlaları çarpar!',
      howtoTouch: 'Raketi <b>parmağını sürükleyerek</b> oynat. Topu atmak için <b>dokun</b>.<br><b>Yıldırımı</b> raketinle yakala: top elektrik yüklenir ve yakındaki tuğlaları çarpar!',
      charged: '⚡ Yüklendi!',
      level: 'Seviye', levelDone: '{n}. seviye tamam!', nextLevel: 'SONRAKİ SEVİYE',
      tapLaunch: 'Atmak için tıkla / Boşluk', tapLaunchTouch: 'Atmak için dokun',
      bonus: 'Seviye bonusu',
    },
    es: {
      tagline: "Rompe ladrillos · Atrapa el rayo",
      charged: "⚡ ¡Cargada!",
      level: "Nivel",
      levelDone: "¡Nivel {n} completado!",
      nextLevel: "SIGUIENTE NIVEL",
      tapLaunch: "Clic / Espacio para lanzar",
      tapLaunchTouch: "Toca para lanzar",
      bonus: "Bonus de nivel",
      howto: "Mueve la pala con el <b>ratón</b> o <b>← →</b>. Haz <b>clic</b> o pulsa <b>Espacio</b> para lanzar.<br>¡Atrapa el <b>rayo</b> con la pala: tu bola se electrifica y fulmina los ladrillos cercanos!",
      howtoTouch: "<b>Desliza el dedo</b> para mover la pala. <b>Toca</b> para lanzar.<br>¡Atrapa el <b>rayo</b> con la pala: tu bola se electrifica y fulmina los ladrillos cercanos!",
    },
    pt: {
      tagline: "Quebre tijolos · Pegue o raio",
      charged: "⚡ Carregada!",
      level: "Fase",
      levelDone: "Fase {n} concluída!",
      nextLevel: "PRÓXIMA FASE",
      tapLaunch: "Clique / Espaço para lançar",
      tapLaunchTouch: "Toque para lançar",
      bonus: "Bônus da fase",
      howto: "Mova a raquete com o <b>mouse</b> ou <b>← →</b>. <b>Clique</b> ou aperte <b>Espaço</b> para lançar.<br>Pegue o <b>raio</b> com a raquete: a bola fica eletrificada e atinge os tijolos próximos!",
      howtoTouch: "<b>Arraste o dedo</b> para mover a raquete. <b>Toque</b> para lançar.<br>Pegue o <b>raio</b> com a raquete: a bola fica eletrificada e atinge os tijolos próximos!",
    },
    de: {
      tagline: "Steine zerschlagen · Blitze fangen",
      charged: "⚡ Geladen!",
      level: "Level",
      levelDone: "Level {n} geschafft!",
      nextLevel: "NÄCHSTES LEVEL",
      tapLaunch: "Klick / Leertaste zum Abschießen",
      tapLaunchTouch: "Tippen zum Abschießen",
      bonus: "Level-Bonus",
      howto: "Bewege den Schläger mit der <b>Maus</b> oder <b>← →</b>. <b>Klicke</b> oder drücke die <b>Leertaste</b> zum Abschießen.<br>Fange den <b>Blitz</b> mit dem Schläger: Dein Ball wird geladen und schockt Steine in der Nähe!",
      howtoTouch: "<b>Wische mit dem Finger</b>, um den Schläger zu bewegen. <b>Tippe</b> zum Abschießen.<br>Fange den <b>Blitz</b> mit dem Schläger: Dein Ball wird geladen und schockt Steine in der Nähe!",
    },
    fr: {
      tagline: "Casse les briques · Attrape la foudre",
      charged: "⚡ Chargée !",
      level: "Niveau",
      levelDone: "Niveau {n} terminé !",
      nextLevel: "NIVEAU SUIVANT",
      tapLaunch: "Clic / Espace pour lancer",
      tapLaunchTouch: "Touche pour lancer",
      bonus: "Bonus de niveau",
      howto: "Déplace la raquette avec la <b>souris</b> ou <b>← →</b>. <b>Clique</b> ou appuie sur <b>Espace</b> pour lancer.<br>Attrape la <b>foudre</b> avec ta raquette : ta balle se charge et électrocute les briques voisines !",
      howtoTouch: "<b>Fais glisser ton doigt</b> pour déplacer la raquette. <b>Touche</b> pour lancer.<br>Attrape la <b>foudre</b> avec ta raquette : ta balle se charge et électrocute les briques voisines !",
    },
    it: {
      tagline: "Rompi i mattoni · Cattura il fulmine",
      charged: "⚡ Carica!",
      level: "Livello",
      levelDone: "Livello {n} completato!",
      nextLevel: "LIVELLO SUCCESSIVO",
      tapLaunch: "Clic / Spazio per lanciare",
      tapLaunchTouch: "Tocca per lanciare",
      bonus: "Bonus livello",
      howto: "Muovi la racchetta con il <b>mouse</b> o <b>← →</b>. <b>Clicca</b> o premi <b>Spazio</b> per lanciare.<br>Cattura il <b>fulmine</b> con la racchetta: la palla si carica e folgora i mattoni vicini!",
      howtoTouch: "<b>Trascina il dito</b> per muovere la racchetta. <b>Tocca</b> per lanciare.<br>Cattura il <b>fulmine</b> con la racchetta: la palla si carica e folgora i mattoni vicini!",
    },
    pl: {
      tagline: "Rozbijaj cegły · Łap błyskawice",
      charged: "⚡ Naładowana!",
      level: "Poziom",
      levelDone: "Poziom {n} ukończony!",
      nextLevel: "NASTĘPNY POZIOM",
      tapLaunch: "Klik / Spacja, aby wystrzelić",
      tapLaunchTouch: "Dotknij, aby wystrzelić",
      bonus: "Bonus za poziom",
      howto: "Poruszaj paletką <b>myszą</b> lub <b>← →</b>. <b>Kliknij</b> lub naciśnij <b>Spację</b>, aby wystrzelić.<br>Złap <b>błyskawicę</b> paletką: piłka się naładuje i porazi pobliskie cegły!",
      howtoTouch: "<b>Przesuwaj palcem</b>, aby ruszać paletką. <b>Dotknij</b>, aby wystrzelić.<br>Złap <b>błyskawicę</b> paletką: piłka się naładuje i porazi pobliskie cegły!",
    },
    ru: {
      tagline: "Ломай кирпичи · Лови молнию",
      charged: "⚡ Заряжен!",
      level: "Уровень",
      levelDone: "Уровень {n} пройден!",
      nextLevel: "СЛЕДУЮЩИЙ УРОВЕНЬ",
      tapLaunch: "Клик / Пробел — запуск",
      tapLaunchTouch: "Коснись для запуска",
      bonus: "Бонус уровня",
      howto: "Двигай платформу <b>мышью</b> или <b>← →</b>. <b>Кликни</b> или нажми <b>Пробел</b>, чтобы запустить мяч.<br>Поймай <b>молнию</b> платформой: мяч зарядится и будет бить током соседние кирпичи!",
      howtoTouch: "<b>Веди пальцем</b>, чтобы двигать платформу. <b>Коснись</b>, чтобы запустить мяч.<br>Поймай <b>молнию</b> платформой: мяч зарядится и будет бить током соседние кирпичи!",
    },
  });

  // arena (logical units)
  const AW = 720, AH = 1080, TOP = 100;
  const PAD_Y = 990, PAD_H = 20, PAD_W = 130;
  const R = 11;
  const COLS = 10, BW = 62, BH = 28, GAP = 6;
  const BX0 = (AW - (COLS * BW + (COLS - 1) * GAP)) / 2;
  const BY0 = 160;
  const HP_COLORS = ['#38d6ff', '#7b6bff', '#ff6bd6', '#ff5d73', '#ffad33'];
  const CAPS = {
    multi: { color: '#38d6ff', label: '×3', w: 1 },
    wide: { color: '#5de87a', label: '↔', w: 1 },
    slow: { color: '#9fb7ff', label: '❄', w: 0.8 },
    fire: { color: '#ff8a3d', label: '🔥', w: 0.7 },
    life: { color: '#ff5d8a', label: '♥', w: 0.25 },
  };

  const PATTERNS = [
    () => true,
    (r, c, rows) => Math.abs(c - 4.5) <= 0.5 + (r / Math.max(1, rows - 1)) * 4.5,
    (r, c) => (r + c) % 2 === 0,
    (r, c, rows) => Math.abs(c - 4.5) / 5 + Math.abs(r - (rows - 1) / 2) / (rows / 2) <= 1.05,
    (r, c, rows) => r === 0 || r === rows - 1 || c <= 1 || c >= 8 || (r === Math.floor(rows / 2) && c % 2 === 0),
    (r) => r % 2 === 0,
    (r, c) => {
      const heart = ['.##..##.', '########', '########', '.######.', '..####..', '...##...'];
      const rr = r % heart.length;
      const cc = c - 1;
      return cc >= 0 && cc < 8 && heart[rr][cc] === '#';
    },
    (r, c) => (c + r) % 4 < 2,
    (r, c) => c % 3 !== 2,
  ];

  const parts = new E.Particles(1200);
  const floaters = new E.Floaters();
  const stars = [];

  let ox = 0, oy = 0;
  let paddle, balls, bricks, caps, lives, level, score, combo, baseSpeed, speed;
  let wideT, slowT, fireT, clearT, bolt, flash, boltT, touchLastX;
  let strike, strikeT, chargeT, arcs;
  const CHARGE_TIME = 9;
  const VOLT = '#fff27a';

  // ------------------------------------------------------------------ sfx
  const sfx = {
    paddle() { E.audio.tone({ f: 420, f2: 520, dur: 0.07, type: 'triangle', vol: 0.18 }); },
    wall() { E.audio.tone({ f: 260, dur: 0.03, type: 'sine', vol: 0.07 }); },
    brick(c) { E.audio.tone({ f: 520 + Math.min(c, 24) * 28, dur: 0.06, type: 'square', vol: 0.06 }); },
    steel() { E.audio.tone({ f: 1800, f2: 1500, dur: 0.06, type: 'triangle', vol: 0.08 }); },
    breakIt() { E.audio.noise({ filter: 'highpass', freq: 1800, dur: 0.08, vol: 0.1 }); },
    bomb() {
      E.audio.noise({ filter: 'lowpass', freq: 1800, freq2: 80, dur: 0.5, vol: 0.35 });
      E.audio.tone({ f: 160, f2: 40, dur: 0.4, type: 'sine', vol: 0.3 });
    },
    power() { [660, 880, 1100, 1320].forEach((f, i) => E.audio.tone({ f, dur: 0.12, type: 'triangle', vol: 0.12, delay: i * 0.05 })); },
    lose() { [392, 311, 233].forEach((f, i) => E.audio.tone({ f, dur: 0.22, type: 'sawtooth', vol: 0.1, delay: i * 0.12 })); },
    launch() { E.audio.tone({ f: 300, f2: 700, dur: 0.12, type: 'triangle', vol: 0.12 }); },
    thunder() { E.audio.noise({ filter: 'lowpass', freq: 260, freq2: 60, dur: 0.9, vol: 0.12 }); },
    warn() { E.audio.tone({ f: 1400, f2: 1700, dur: 0.08, type: 'square', vol: 0.03 }); },
    strike(caught) {
      E.audio.noise({ filter: 'highpass', freq: 900, dur: 0.18, vol: 0.3 });
      E.audio.noise({ filter: 'lowpass', freq: 700, freq2: 50, dur: 0.9, vol: 0.3 });
      if (caught) [880, 1320, 1760].forEach((f, i) => E.audio.tone({ f, dur: 0.16, type: 'sawtooth', vol: 0.05, delay: 0.05 + i * 0.05 }));
    },
    zap() { E.audio.noise({ filter: 'bandpass', freq: 3500, q: 4, dur: 0.07, vol: 0.12 }); },
  };

  function buildSong() {
    const prog = [['e2', 'e4', 'g4', 'b4'], ['c2', 'c4', 'e4', 'g4'], ['g2', 'g4', 'b4', 'd5'], ['d2', 'd4', 'f#4', 'a4']];
    const bass = [], arp = [], drums = [];
    const ord = [1, 2, 3, 2];
    prog.forEach((ch) => {
      for (let i = 0; i < 16; i++) {
        bass.push(i % 2 === 0 ? (i % 8 === 6 ? ch[0].replace(/\d$/, (d) => String(+d + 1)) : ch[0]) : null);
        arp.push(i % 2 === 1 ? ch[ord[((i - 1) / 2) % 4]] : null);
        drums.push(i % 4 === 0 ? 'k' : i % 8 === 4 ? 's' : 'h');
      }
    });
    drums.forEach((d, i) => { if (i % 16 === 12) drums[i] = 's'; });
    return {
      bpm: 132,
      tracks: [
        { type: 'triangle', vol: 0.22, len: 1.7, steps: bass },
        { type: 'square', vol: 0.028, len: 1.2, steps: arp },
        { drum: true, vol: 0.42, steps: drums },
      ],
    };
  }

  // --------------------------------------------------------------- levels
  function genLevel(n) {
    bricks = [];
    const rows = Math.min(10, 4 + Math.floor(n * 0.8));
    const pat = n <= PATTERNS.length ? PATTERNS[n - 1] : E.choice(PATTERNS);
    const base = 1 + Math.floor((n - 1) / 3);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < COLS; c++) {
        if (!pat(r, c, rows)) continue;
        let hp = Math.min(5, base + (n >= 2 && r < rows * 0.3 ? 1 : 0));
        let type = 'normal';
        const mirrorC = Math.min(c, COLS - 1 - c);
        const seed = Math.sin((r * 31 + mirrorC * 17 + n * 7) * 12.9898) * 43758.5453;
        const rnd = seed - Math.floor(seed);
        if (n >= 3 && c % 2 === 0 && rnd < 0.07) type = 'steel';
        else if (n >= 2 && rnd > 0.95) { type = 'bomb'; hp = 1; }
        bricks.push({ r, c, x: BX0 + c * (BW + GAP), y: BY0 + r * (BH + GAP), hp, maxHp: hp, type, flash: 0, shake: 0, dead: false });
      }
    }
    if (!bricks.some((b) => b.type !== 'steel')) bricks.push({ r: 0, c: 4, x: BX0 + 4 * (BW + GAP), y: BY0, hp: 1, maxHp: 1, type: 'normal', flash: 0, shake: 0, dead: false });
  }

  function newBallOnPaddle() {
    balls = [{ x: paddle.x, y: PAD_Y - PAD_H / 2 - R, vx: 0, vy: 0, stuck: true, trail: [] }];
  }

  function startLevel(n) {
    level = n;
    genLevel(n);
    caps = [];
    wideT = slowT = fireT = 0;
    clearT = -1;
    baseSpeed = Math.min(780, 540 + (n - 1) * 20);
    speed = baseSpeed;
    combo = 0;
    paddle.w = PAD_W;
    strike = null;
    strikeT = n === 1 ? 4 : E.rand(5, 8);
    chargeT = 0;
    arcs = [];
    newBallOnPaddle();
    updateHud();
  }

  function newRun() {
    paddle = { x: AW / 2, tx: AW / 2, w: PAD_W, squash: 0 };
    lives = 3;
    score = 0;
    bolt = null;
    flash = 0;
    boltT = E.rand(4, 8);
    parts.clear();
    floaters.clear();
    startLevel(1);
  }

  function updateHud() {
    if (E.state !== 'playing') return;
    E.hud.score(score);
    E.hud.sub(`${E.t('level')} ${level} &nbsp;<span style="color:#ff5d8a">${'♥'.repeat(Math.max(0, lives))}</span>`);
  }

  // ------------------------------------------------------------- gameplay
  function launch() {
    let any = false;
    for (const b of balls) {
      if (!b.stuck) continue;
      const a = E.rand(-0.35, 0.35);
      b.vx = Math.sin(a) * speed;
      b.vy = -Math.cos(a) * speed;
      b.stuck = false;
      any = true;
    }
    if (any && E.state === 'playing') sfx.launch();
  }

  function fixAngle(b) {
    const sp = Math.hypot(b.vx, b.vy) || 1;
    const minVy = sp * 0.28;
    if (Math.abs(b.vy) < minVy) {
      b.vy = (b.vy < 0 ? -1 : 1) * minVy;
      b.vx = (b.vx < 0 ? -1 : 1) * Math.sqrt(Math.max(0, sp * sp - minVy * minVy));
    }
  }

  function hitBrick(br, demo) {
    if (br.type === 'steel') {
      br.flash = 0.12;
      br.shake = 1;
      if (!demo) sfx.steel();
      return;
    }
    br.hp -= fireT > 0 ? br.hp : 1;
    br.flash = 0.1;
    br.shake = 1;
    combo++;
    if (!demo) {
      score += 10 + 5 * Math.min(combo, 20);
      sfx.brick(combo);
      if (combo >= 5 && combo % 5 === 0) floaters.add('x' + combo, br.x + BW / 2, br.y, { color: '#ffe14d', size: 30, life: 0.8 });
    }
    speed = Math.min(baseSpeed + 260, speed + 4);
    if (br.hp <= 0) destroyBrick(br, demo);
    if (chargeT > 0) zapFrom(br, demo);
    updateHud();
  }

  // Charged ball: every brick hit arcs to the two nearest bricks.
  function zapFrom(br, demo) {
    const cx = br.x + BW / 2, cy = br.y + BH / 2;
    const near = [];
    for (const o of bricks) {
      if (o === br || o.dead || o.type === 'steel') continue;
      const d = Math.hypot(o.x + BW / 2 - cx, o.y + BH / 2 - cy);
      if (d < 190) near.push([d, o]);
    }
    near.sort((a, b) => a[0] - b[0]);
    for (const [, o] of near.slice(0, 2)) {
      arcs.push({ x1: cx, y1: cy, x2: o.x + BW / 2, y2: o.y + BH / 2, t: 0.22 });
      o.hp -= 1;
      o.flash = 0.1;
      o.shake = 1;
      if (!demo) score += 10;
      if (o.hp <= 0) destroyBrick(o, demo);
    }
    if (near.length && !demo) sfx.zap();
  }

  function stepStorm(dt, demo) {
    chargeT = Math.max(0, chargeT - dt);
    for (const a of arcs) a.t -= dt;
    arcs = arcs.filter((a) => a.t > 0);
    if (!strike) {
      if (demo || balls.some((b) => !b.stuck)) strikeT -= dt;
      if (strikeT <= 0 && clearT < 0) {
        const px = E.clamp(paddle.x + E.rand(-260, 260), 70, AW - 70);
        strike = { x: px, warn: 1.5, bolt: 0, pts: null, beep: 0 };
      }
      return;
    }
    if (strike.warn > 0) {
      strike.warn -= dt;
      strike.beep -= dt;
      if (strike.beep <= 0 && !demo) { sfx.warn(); strike.beep = 0.3; }
      if (strike.warn <= 0) {
        const pts = [];
        let x = strike.x;
        for (let y = TOP - 8; y < PAD_Y; y += 34) { pts.push(x, y); x = E.clamp(x + E.rand(-22, 22), strike.x - 30, strike.x + 30); }
        pts.push(strike.x, PAD_Y - PAD_H / 2);
        strike.pts = pts;
        strike.bolt = 0.4;
        const caught = Math.abs(paddle.x - strike.x) < paddle.w / 2 + 22;
        flash = Math.max(flash, caught ? 0.6 : 0.35);
        parts.emit(strike.x, PAD_Y - PAD_H / 2, { count: caught ? 40 : 22, color: [VOLT, '#ffffff', '#b49bff'], speed: [120, 520], angle: -Math.PI / 2, spread: 2.6, life: [0.2, 0.6], size: [2, 4], shape: 'spark', drag: 2.5 });
        if (caught) {
          chargeT = CHARGE_TIME;
          floaters.add(E.t('charged'), E.clamp(paddle.x, 170, AW - 170), PAD_Y - 70, { color: VOLT, size: 40, life: 1.2 });
        }
        if (!demo) { sfx.strike(caught); E.shake(caught ? 10 : 6, 0.3); }
      }
    } else {
      strike.bolt -= dt;
      if (strike.bolt <= 0) { strike = null; strikeT = E.rand(7, 11); }
    }
  }

  function destroyBrick(br, demo) {
    if (br.dead) return;
    br.dead = true;
    const col = br.type === 'bomb' ? '#ff8a3d' : HP_COLORS[Math.min(4, br.maxHp - 1)];
    parts.emit(br.x + BW / 2, br.y + BH / 2, { count: 12, color: [col, '#ffffff'], speed: [60, 300], life: [0.3, 0.7], size: [2, 5], shape: 'square', gravity: 600, drag: 1.2, jitter: 14 });
    if (!demo) {
      sfx.breakIt();
      score += 10;
      if (Math.random() < 0.13) dropCapsule(br.x + BW / 2, br.y + BH / 2);
    }
    if (br.type === 'bomb') {
      parts.emit(br.x + BW / 2, br.y + BH / 2, { count: 30, color: ['#ffcf6b', '#ff8a3d', '#ffffff'], speed: [150, 600], life: [0.2, 0.6], size: [2, 4], shape: 'spark', drag: 2.5 });
      E.shake(10, 0.3);
      if (!demo) sfx.bomb();
      for (const o of bricks) {
        if (o.dead || o.type === 'steel') continue;
        if (Math.abs(o.r - br.r) <= 1 && Math.abs(o.c - br.c) <= 1) { o.hp = 0; destroyBrick(o, demo); }
      }
    }
  }

  function dropCapsule(x, y) {
    let total = 0;
    for (const k in CAPS) total += CAPS[k].w;
    let r = Math.random() * total;
    let type = 'multi';
    for (const k in CAPS) { r -= CAPS[k].w; if (r <= 0) { type = k; break; } }
    caps.push({ x, y, type, t: 0 });
  }

  function applyCapsule(type) {
    sfx.power();
    floaters.add(CAPS[type].label, paddle.x, PAD_Y - 50, { color: CAPS[type].color, size: 40, life: 0.8 });
    if (type === 'multi') {
      const add = [];
      for (const b of balls) {
        if (b.stuck || balls.length + add.length >= 12) continue;
        const a = Math.atan2(b.vy, b.vx);
        for (const d of [-0.4, 0.4]) add.push({ x: b.x, y: b.y, vx: Math.cos(a + d) * speed, vy: Math.sin(a + d) * speed, stuck: false, trail: [] });
      }
      add.forEach(fixAngle);
      balls.push(...add);
    } else if (type === 'wide') wideT = 12;
    else if (type === 'slow') slowT = 10;
    else if (type === 'fire') fireT = 8;
    else if (type === 'life') { lives = Math.min(5, lives + 1); updateHud(); }
  }

  function stepBall(b, dt, demo) {
    const sp = Math.hypot(b.vx, b.vy);
    const steps = Math.max(1, Math.ceil((sp * dt) / 5));
    const h = dt / steps;
    for (let s = 0; s < steps; s++) {
      b.x += b.vx * h;
      b.y += b.vy * h;
      if (b.x < R) { b.x = R; b.vx = Math.abs(b.vx); if (!demo) sfx.wall(); }
      if (b.x > AW - R) { b.x = AW - R; b.vx = -Math.abs(b.vx); if (!demo) sfx.wall(); }
      if (b.y < TOP + R) { b.y = TOP + R; b.vy = Math.abs(b.vy); fixAngle(b); if (!demo) sfx.wall(); }
      // paddle
      const half = paddle.w / 2;
      if (b.vy > 0 && b.y + R >= PAD_Y - PAD_H / 2 && b.y - R <= PAD_Y + PAD_H / 2 && b.x >= paddle.x - half - R && b.x <= paddle.x + half + R) {
        const rel = E.clamp((b.x - paddle.x) / (half + R * 0.5), -1, 1);
        const a = E.clamp(rel * 1.05 + E.rand(-0.06, 0.06), -1.1, 1.1); // tiny jitter breaks endless loops
        const v = Math.hypot(b.vx, b.vy);
        b.vx = Math.sin(a) * v;
        b.vy = -Math.cos(a) * v;
        b.y = PAD_Y - PAD_H / 2 - R;
        paddle.squash = 1;
        combo = 0;
        if (!demo) sfx.paddle();
        parts.emit(b.x, PAD_Y - PAD_H / 2, { count: 6, color: ['#ffffff', '#7ff3ff'], speed: [60, 200], angle: -Math.PI / 2, spread: 2, life: [0.15, 0.35], size: [2, 3] });
      }
      // bricks
      for (const br of bricks) {
        if (br.dead) continue;
        const cx = E.clamp(b.x, br.x, br.x + BW);
        const cy = E.clamp(b.y, br.y, br.y + BH);
        const dx = b.x - cx, dy = b.y - cy;
        if (dx * dx + dy * dy >= R * R) continue;
        if (fireT > 0 && br.type !== 'steel') { hitBrick(br, demo); continue; }
        const len = Math.hypot(dx, dy);
        if (len > 1e-6) {
          if (Math.abs(dx) > Math.abs(dy)) b.vx = Math.sign(dx) * Math.abs(b.vx);
          else b.vy = Math.sign(dy) * Math.abs(b.vy);
          b.x = cx + (dx / len) * (R + 0.5);
          b.y = cy + (dy / len) * (R + 0.5);
        } else {
          b.vy = -b.vy;
          b.x -= b.vx * h;
          b.y -= b.vy * h;
        }
        fixAngle(b);
        hitBrick(br, demo);
        break;
      }
      if (b.y > AH + 40) { b.dead = true; return; }
    }
  }

  function loseBall() {
    lives--;
    sfx.lose();
    E.shake(10, 0.35);
    flash = 0.5;
    caps = [];
    wideT = slowT = fireT = chargeT = 0;
    speed = baseSpeed;
    combo = 0;
    updateHud();
    if (lives <= 0) {
      E.gameOver(score, { delay: 1.0, html: `${E.t('level')} ${level}` });
      balls = [];
      return;
    }
    newBallOnPaddle();
  }

  function levelComplete() {
    const bonus = 100 * level + lives * 50;
    score += bonus;
    updateHud();
    E.audio.jingle();
    E.intermission({
      title: E.t('levelDone', { n: level }),
      small: true,
      stats: [{ label: E.t('score'), value: score }, { label: E.t('bonus'), value: '+' + bonus, minor: true }],
      buttons: [{ label: E.t('nextLevel'), action: () => E.continuePlay(() => startLevel(level + 1)) }],
    });
  }

  function sim(dt, demo) {
    wideT = Math.max(0, wideT - dt);
    slowT = Math.max(0, slowT - dt);
    fireT = Math.max(0, fireT - dt);
    const targetW = PAD_W * (wideT > 0 ? 1.55 : 1);
    paddle.w += (targetW - paddle.w) * Math.min(1, dt * 10);
    // paddle control
    if (demo) {
      const free = balls.filter((b) => !b.stuck);
      if (strike && (strike.warn > 0 ? strike.warn < 1.1 : strike.bolt > 0.1)) paddle.tx = strike.x;
      else if (free.length) {
        let low = free[0];
        for (const b of free) if (b.y > low.y && b.vy > 0) low = b;
        paddle.tx = low.x + Math.sin(E.time * 1.3) * paddle.w * 0.3;
      }
    } else {
      if (E.keys.ArrowLeft || E.keys.KeyA) paddle.tx -= 950 * dt;
      if (E.keys.ArrowRight || E.keys.KeyD) paddle.tx += 950 * dt;
    }
    paddle.tx = E.clamp(paddle.tx, paddle.w / 2, AW - paddle.w / 2);
    paddle.x += (paddle.tx - paddle.x) * Math.min(1, dt * 28);
    paddle.x = E.clamp(paddle.x, paddle.w / 2, AW - paddle.w / 2);
    paddle.squash *= Math.exp(-dt * 10);
    stepStorm(dt, demo);
    // balls
    const eff = speed * (slowT > 0 ? 0.7 : 1);
    for (const b of balls) {
      if (b.stuck) {
        b.x = paddle.x;
        b.y = PAD_Y - PAD_H / 2 - R;
        continue;
      }
      const v = Math.hypot(b.vx, b.vy) || 1;
      const nv = v + (eff - v) * Math.min(1, dt * 4);
      b.vx *= nv / v;
      b.vy *= nv / v;
      stepBall(b, dt, demo);
      b.trail.push(b.x, b.y);
      if (b.trail.length > 16) b.trail.splice(0, 2);
      if (fireT > 0 && Math.random() < 0.7) parts.emit(b.x, b.y, { count: 1, color: ['#ffcf6b', '#ff8a3d', '#ff4d2d'], speed: [10, 60], life: [0.2, 0.45], size: [3, 6] });
      else if (chargeT > 0 && Math.random() < 0.5) parts.emit(b.x, b.y, { count: 1, color: [VOLT, '#ffffff'], speed: [40, 160], life: [0.08, 0.2], size: [1.5, 2.5], shape: 'spark' });
    }
    if (demo && balls.some((b) => b.stuck)) launch();
    balls = balls.filter((b) => !b.dead);
    if (!balls.length && !demo && clearT < 0 && E.state === 'playing') loseBall();
    if (!balls.length && demo) newBallOnPaddle();
    // capsules
    for (const cp of caps) {
      cp.y += 210 * dt;
      cp.t += dt;
      if (cp.y > PAD_Y - PAD_H / 2 - 14 && cp.y < PAD_Y + PAD_H && Math.abs(cp.x - paddle.x) < paddle.w / 2 + 24) {
        cp.dead = true;
        applyCapsule(cp.type);
      } else if (cp.y > AH + 30) cp.dead = true;
    }
    caps = caps.filter((c) => !c.dead);
    // bricks
    for (const br of bricks) { br.flash = Math.max(0, br.flash - dt); br.shake = Math.max(0, br.shake - dt * 6); }
    bricks = bricks.filter((b) => !b.dead || b.flash > 0);
    const left = bricks.some((b) => !b.dead && b.type !== 'steel');
    if (!left && clearT < 0) {
      if (demo) genLevel(1 + Math.floor(Math.random() * 6));
      else {
        clearT = 0.9;
        balls.forEach((b) => parts.emit(b.x, b.y, { count: 14, color: ['#fff', '#7ff3ff'], speed: [60, 260], life: [0.3, 0.6], size: [2, 4] }));
        balls = [];
      }
    }
    if (clearT > 0) {
      clearT -= dt;
      if (clearT <= 0) levelComplete();
    }
  }

  function weather(dt) {
    flash = Math.max(0, flash - dt * 2);
    boltT -= dt;
    if (boltT <= 0) {
      boltT = E.rand(6, 12);
      const pts = [];
      let x = E.rand(0.1, 0.9);
      for (let y = 0; y <= 1.0001; y += 0.08) { pts.push([x, y * 0.7]); x += E.rand(-0.05, 0.05); }
      bolt = { pts, t: 0.35 };
      flash = Math.max(flash, 0.35);
      if (E.state === 'playing') sfx.thunder();
    }
    if (bolt) { bolt.t -= dt; if (bolt.t <= 0) bolt = null; }
  }

  // --------------------------------------------------------------- render
  function drawBrick(ctx, br) {
    const sx = br.shake > 0 ? Math.sin(br.shake * 30) * 2 * br.shake : 0;
    const x = br.x + sx, y = br.y;
    if (br.dead) {
      ctx.globalAlpha = Math.min(1, br.flash * 8);
      ctx.fillStyle = '#ffffff';
      E.roundRect(ctx, x, y, BW, BH, 7);
      ctx.fill();
      ctx.globalAlpha = 1;
      return;
    }
    let top, bot;
    if (br.type === 'steel') { top = '#c8d2e0'; bot = '#6a768a'; }
    else if (br.type === 'bomb') { top = '#ffb35c'; bot = '#d1531f'; }
    else { top = HP_COLORS[Math.min(4, br.hp - 1)]; bot = top; }
    if (br.type === 'normal') ctx.fillStyle = top;
    else {
      const g = ctx.createLinearGradient(0, y, 0, y + BH);
      g.addColorStop(0, top);
      g.addColorStop(1, bot);
      ctx.fillStyle = g;
    }
    E.roundRect(ctx, x, y, BW, BH, 7);
    ctx.fill();
    if (br.type === 'normal') {
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      E.roundRect(ctx, x, y + BH * 0.6, BW, BH * 0.4, 7);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    E.roundRect(ctx, x + 6, y + 4, BW - 12, 6, 3);
    ctx.fill();
    if (br.type === 'bomb') {
      ctx.fillStyle = '#2a0f05';
      ctx.beginPath(); ctx.arc(x + BW / 2, y + BH / 2 + 2, 8, 0, 6.283); ctx.fill();
      ctx.strokeStyle = '#ffe14d';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x + BW / 2 + 4, y + BH / 2 - 4); ctx.lineTo(x + BW / 2 + 9, y + BH / 2 - 9); ctx.stroke();
    } else if (br.type === 'steel') {
      ctx.fillStyle = '#4b5567';
      for (const px of [8, BW - 8]) { ctx.beginPath(); ctx.arc(x + px, y + BH / 2 + 2, 2.5, 0, 6.283); ctx.fill(); }
    } else if (br.maxHp > 1 && br.hp < br.maxHp) {
      ctx.strokeStyle = 'rgba(0,0,0,0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + BW * 0.3, y + 3); ctx.lineTo(x + BW * 0.42, y + BH * 0.5); ctx.lineTo(x + BW * 0.34, y + BH - 3);
      if (br.maxHp - br.hp > 1) { ctx.moveTo(x + BW * 0.7, y + 3); ctx.lineTo(x + BW * 0.6, y + BH * 0.55); ctx.lineTo(x + BW * 0.72, y + BH - 3); }
      ctx.stroke();
    }
    if (br.flash > 0) {
      ctx.globalAlpha = Math.min(1, br.flash * 9);
      ctx.fillStyle = '#ffffff';
      E.roundRect(ctx, x, y, BW, BH, 7);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  function jagged(ctx, x1, y1, x2, y2, segs, amp) {
    ctx.moveTo(x1, y1);
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    for (let i = 1; i < segs; i++) {
      const t = i / segs, o = (Math.random() * 2 - 1) * amp;
      ctx.lineTo(x1 + dx * t + nx * o, y1 + dy * t + ny * o);
    }
    ctx.lineTo(x2, y2);
  }

  function drawStorm(ctx) {
    if (!strike) return;
    const x = strike.x;
    if (strike.warn > 0) {
      const urgency = 1 - strike.warn / 1.5;
      const blink = 0.5 + 0.5 * Math.sin(E.time * (10 + urgency * 20));
      const g = ctx.createLinearGradient(x - 40, 0, x + 40, 0);
      g.addColorStop(0, 'rgba(255,242,122,0)');
      g.addColorStop(0.5, `rgba(255,242,122,${0.08 + 0.22 * urgency * blink})`);
      g.addColorStop(1, 'rgba(255,242,122,0)');
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = g;
      ctx.fillRect(x - 40, TOP - 8, 80, PAD_Y - TOP + 8);
      ctx.restore();
      // storm cloud
      ctx.save();
      ctx.fillStyle = `rgba(150,130,230,${0.7 + 0.3 * blink})`;
      for (const [ox2, oy2, r] of [[-26, 6, 18], [0, 0, 24], [26, 6, 18], [-12, 14, 16], [14, 14, 16]]) {
        ctx.beginPath(); ctx.arc(x + ox2, TOP + 14 + oy2, r, 0, 6.283); ctx.fill();
      }
      ctx.restore();
      // landing marker on the paddle line
      ctx.save();
      ctx.strokeStyle = VOLT;
      ctx.globalAlpha = 0.4 + 0.6 * blink;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x - 36, PAD_Y + 22); ctx.lineTo(x - 36, PAD_Y + 32); ctx.lineTo(x + 36, PAD_Y + 32); ctx.lineTo(x + 36, PAD_Y + 22);
      ctx.stroke();
      ctx.fillStyle = VOLT;
      ctx.font = `900 26px ${E.FONT}`;
      ctx.textAlign = 'center';
      ctx.fillText('⚡', x, PAD_Y + 62);
      ctx.restore();
    } else if (strike.pts) {
      const a = Math.min(1, strike.bolt * 5);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      const p = strike.pts;
      ctx.moveTo(p[0], p[1]);
      for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i] + E.rand(-3, 3), p[i + 1]);
      ctx.shadowColor = '#b49bff';
      ctx.shadowBlur = 30;
      ctx.strokeStyle = `rgba(190,170,255,${0.8 * a})`;
      ctx.lineWidth = 14;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = `rgba(255,250,210,${a})`;
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawArcs(ctx) {
    if (!arcs.length) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineJoin = 'round';
    for (const a of arcs) {
      ctx.globalAlpha = Math.min(1, a.t * 6);
      ctx.strokeStyle = VOLT;
      ctx.lineWidth = 3;
      ctx.shadowColor = VOLT;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      jagged(ctx, a.x1, a.y1, a.x2, a.y2, 6, 9);
      ctx.stroke();
    }
    ctx.restore();
  }

  function render(ctx, view) {
    const W = view.w, H = view.h;
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#1b0b3a');
    bg.addColorStop(1, '#070d24');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#fff';
    for (const s of stars) {
      ctx.globalAlpha = 0.15 + 0.35 * s.z;
      ctx.fillRect(s.x * W, (s.y * H + E.time * 12 * s.z) % H, s.z * 2, s.z * 2);
    }
    ctx.globalAlpha = 1;
    if (bolt) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, bolt.t * 4) * 0.55;
      ctx.strokeStyle = '#c9b8ff';
      ctx.lineWidth = 3;
      ctx.shadowColor = '#b49bff';
      ctx.shadowBlur = 20;
      ctx.beginPath();
      bolt.pts.forEach((p, i) => (i ? ctx.lineTo(p[0] * W, p[1] * H) : ctx.moveTo(p[0] * W, p[1] * H)));
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(ox + E.sx, oy + E.sy);
    ctx.fillStyle = 'rgba(5,6,20,0.55)';
    ctx.fillRect(0, TOP - 10, AW, AH - TOP + 10);
    ctx.save();
    ctx.shadowColor = '#7b6bff';
    ctx.shadowBlur = 16;
    ctx.strokeStyle = '#9a8cff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(2, AH); ctx.lineTo(2, TOP - 8); ctx.lineTo(AW - 2, TOP - 8); ctx.lineTo(AW - 2, AH);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = 'rgba(255,93,115,0.12)';
    ctx.fillRect(0, PAD_Y + 34, AW, 4);

    drawStorm(ctx);
    for (const br of bricks) drawBrick(ctx, br);
    drawArcs(ctx);

    for (const cp of caps) {
      const C = CAPS[cp.type];
      ctx.save();
      ctx.translate(cp.x, cp.y);
      ctx.shadowColor = C.color;
      ctx.shadowBlur = 14;
      ctx.fillStyle = C.color;
      E.roundRect(ctx, -26, -13, 52, 26, 13);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      E.roundRect(ctx, -20, -10, 40, 7, 4);
      ctx.fill();
      ctx.fillStyle = '#0a0a18';
      ctx.font = `900 18px ${E.FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(C.label, 0, 2);
      ctx.restore();
    }

    const pw = paddle.w * (1 + paddle.squash * 0.08), ph = PAD_H * (1 - paddle.squash * 0.25);
    const padCol = chargeT > 0 ? VOLT : wideT > 0 ? '#5de87a' : '#7ff3ff';
    ctx.save();
    ctx.shadowColor = padCol;
    ctx.shadowBlur = chargeT > 0 ? 30 : 22;
    const pg = ctx.createLinearGradient(0, PAD_Y - ph / 2, 0, PAD_Y + ph / 2);
    pg.addColorStop(0, '#ffffff');
    pg.addColorStop(1, padCol);
    ctx.fillStyle = pg;
    E.roundRect(ctx, paddle.x - pw / 2, PAD_Y - ph / 2, pw, ph, ph / 2);
    ctx.fill();
    ctx.restore();
    if (chargeT > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = VOLT;
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.8;
      ctx.beginPath();
      jagged(ctx, paddle.x - pw / 2, PAD_Y - ph / 2 - 3, paddle.x + pw / 2, PAD_Y - ph / 2 - 3, 8, 6);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const b of balls) {
      const tr = b.trail;
      for (let i = 0; i < tr.length; i += 2) {
        ctx.globalAlpha = (i / tr.length) * 0.35;
        ctx.fillStyle = fireT > 0 ? '#ff8a3d' : chargeT > 0 ? VOLT : '#7ff3ff';
        ctx.beginPath(); ctx.arc(tr[i], tr[i + 1], R * (0.4 + (i / tr.length) * 0.6), 0, 6.283); ctx.fill();
      }
    }
    ctx.restore();
    for (const b of balls) {
      ctx.save();
      ctx.shadowColor = fireT > 0 ? '#ff8a3d' : chargeT > 0 ? VOLT : '#ffffff';
      ctx.shadowBlur = chargeT > 0 ? 26 : 18;
      ctx.fillStyle = fireT > 0 ? '#ffd28a' : chargeT > 0 ? '#fffbd0' : '#ffffff';
      ctx.beginPath(); ctx.arc(b.x, b.y, R, 0, 6.283); ctx.fill();
      ctx.restore();
    }

    parts.draw(ctx);
    floaters.draw(ctx);

    if (E.state === 'playing' && balls.some((b) => b.stuck)) {
      ctx.save();
      ctx.globalAlpha = 0.55 + 0.45 * Math.sin(E.time * 5);
      ctx.fillStyle = '#ffffff';
      ctx.font = `800 30px ${E.FONT}`;
      ctx.textAlign = 'center';
      ctx.fillText(E.tc('tapLaunch'), AW / 2, PAD_Y - 120);
      ctx.restore();
    }
    let ey = PAD_Y + 60;
    for (const [t, type, max] of [[chargeT, 'volt', CHARGE_TIME], [wideT, 'wide', 12], [slowT, 'slow', 10], [fireT, 'fire', 8]]) {
      if (t <= 0) continue;
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fillRect(AW / 2 - 100, ey, 200, 6);
      ctx.fillStyle = type === 'volt' ? VOLT : CAPS[type].color;
      ctx.fillRect(AW / 2 - 100, ey, (200 * t) / max, 6);
      ey += 12;
    }
    ctx.restore();

    if (flash > 0) {
      ctx.globalAlpha = flash * 0.25;
      ctx.fillStyle = '#c9b8ff';
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }
  }

  // ----------------------------------------------------------------- game
  const game = {
    init() {
      for (let i = 0; i < 120; i++) stars.push({ x: Math.random(), y: Math.random(), z: E.rand(0.2, 1) });
      newRun();
    },
    reset() { newRun(); },
    onTitle() { newRun(); },
    resize(view) {
      ox = (view.w - AW) / 2;
      oy = (view.h - AH) / 2;
    },
    update(dt) {
      parts.update(dt);
      floaters.update(dt);
      weather(dt);
      if (E.state === 'playing') sim(dt, false);
      else if (E.state === 'title') sim(dt, true);
    },
    render,
    pointerDown(x) {
      touchLastX = x;
      if (E.pointer.type === 'mouse') paddle.tx = x - ox;
      launch();
    },
    pointerMove(x) {
      if (E.pointer.type === 'mouse') paddle.tx = x - ox;
      else if (E.pointer.down) {
        paddle.tx += (x - touchLastX) * 1.25;
        touchLastX = x;
      }
    },
    keyDown(code) {
      if (code === 'Space' || code === 'ArrowUp' || code === 'KeyW' || code === 'Enter') launch();
    },
  };

  E.init(game, {
    id: 'brick-storm',
    title: 'Brick Storm',
    designW: AW,
    designH: AH,
    accent: '#b49bff',
    accent2: '#ff6bd6',
    glow: 'rgba(180,155,255,.45)',
    bg: '#12082a',
    music: buildSong(),
  });
})();
