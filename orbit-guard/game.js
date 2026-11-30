/* Orbit Guard - defend the planet from meteor waves, pick an upgrade after every wave. */
(() => {
  'use strict';
  const E = window.Engine;

  E.addStrings({
    en: {
      tagline: 'Defend the planet · Unleash the Nova',
      howto: '<b>Aim</b> with the <b>mouse</b> or <b>← →</b>. The cannon fires on its own.<br>Kills charge the <b>Nova</b>: press <b>Space</b> to blast every meteor back. Pick an upgrade after each wave.',
      howtoTouch: '<b>Drag your finger</b> to aim. The cannon fires on its own.<br>Kills charge the <b>Nova</b>: tap <b>⚡</b> to blast every meteor back. Pick an upgrade after each wave.',
      novaReady: 'Nova ready! Press Space', novaReadyTouch: 'Nova ready! Tap ⚡',
      wave: 'Wave', waveCleared: 'Wave {n} cleared!', chooseUpgrade: 'Choose an upgrade',
      u_rapid: 'Rapid Fire', d_rapid: 'Fire rate +25%',
      u_power: 'Heavy Rounds', d_power: 'Damage +1',
      u_spread: 'Multi Shot', d_spread: '+1 bullet per shot',
      u_pierce: 'Piercing', d_pierce: 'Bullets pass through +1 rock',
      u_drone: 'Drone', d_drone: 'An orbiting drone joins the fight',
      u_repair: 'Repair', d_repair: 'Shield +2',
      u_maxhp: 'Bigger Shield', d_maxhp: 'Max shield +1',
      u_velocity: 'Fast Rounds', d_velocity: 'Bullet speed +25%',
    },
    tr: {
      tagline: 'Gezegeni koru · Nova\'yı patlat',
      howto: '<b>Fareyle</b> ya da <b>← →</b> ile nişan al. Top kendi kendine ateş eder.<br>Vurdukların <b>Nova</b>\'yı doldurur: <b>Boşluk</b>\'a bas, bütün göktaşlarını geri savur. Her dalgadan sonra bir güçlendirme seç.',
      howtoTouch: '<b>Parmağını sürükleyerek</b> nişan al. Top kendi kendine ateş eder.<br>Vurdukların <b>Nova</b>\'yı doldurur: <b>⚡</b>\'ye dokun, bütün göktaşlarını geri savur. Her dalgadan sonra bir güçlendirme seç.',
      novaReady: 'Nova hazır! Boşluk\'a bas', novaReadyTouch: 'Nova hazır! ⚡\'ye dokun',
      wave: 'Dalga', waveCleared: '{n}. dalga temizlendi!', chooseUpgrade: 'Bir güçlendirme seç',
      u_rapid: 'Seri Atış', d_rapid: 'Atış hızı +%25',
      u_power: 'Ağır Mermi', d_power: 'Hasar +1',
      u_spread: 'Çoklu Atış', d_spread: 'Her atışta +1 mermi',
      u_pierce: 'Delici', d_pierce: 'Mermi +1 göktaşından geçer',
      u_drone: 'Drone', d_drone: 'Yörüngede yardımcı bir drone',
      u_repair: 'Onarım', d_repair: 'Kalkan +2',
      u_maxhp: 'Güçlü Kalkan', d_maxhp: 'Maksimum kalkan +1',
      u_velocity: 'Hızlı Mermi', d_velocity: 'Mermi hızı +%25',
    },
    es: {
      tagline: "Defiende el planeta · Desata la Nova",
      novaReady: "¡Nova lista! Pulsa Espacio",
      novaReadyTouch: "¡Nova lista! Toca ⚡",
      wave: "Oleada",
      waveCleared: "¡Oleada {n} superada!",
      chooseUpgrade: "Elige una mejora",
      howto: "<b>Apunta</b> con el <b>ratón</b> o <b>← →</b>. El cañón dispara solo.<br>Cada meteorito destruido carga la <b>Nova</b>: pulsa <b>Espacio</b> para repelerlos a todos. Elige una mejora tras cada oleada.",
      howtoTouch: "<b>Desliza el dedo</b> para apuntar. El cañón dispara solo.<br>Cada meteorito destruido carga la <b>Nova</b>: toca <b>⚡</b> para repelerlos a todos. Elige una mejora tras cada oleada.",
      u_rapid: "Fuego rápido",
      d_rapid: "Cadencia +25%",
      u_power: "Balas pesadas",
      d_power: "Daño +1",
      u_spread: "Disparo múltiple",
      d_spread: "+1 bala por disparo",
      u_pierce: "Perforación",
      d_pierce: "Las balas atraviesan +1 roca",
      u_drone: "Dron",
      d_drone: "Un dron en órbita se une a la lucha",
      u_repair: "Reparar",
      d_repair: "Escudo +2",
      u_maxhp: "Escudo mayor",
      d_maxhp: "Escudo máximo +1",
      u_velocity: "Balas veloces",
      d_velocity: "Velocidad de bala +25%",
    },
    pt: {
      tagline: "Defenda o planeta · Solte a Nova",
      novaReady: "Nova pronta! Aperte Espaço",
      novaReadyTouch: "Nova pronta! Toque em ⚡",
      wave: "Onda",
      waveCleared: "Onda {n} concluída!",
      chooseUpgrade: "Escolha uma melhoria",
      howto: "<b>Mire</b> com o <b>mouse</b> ou <b>← →</b>. O canhão atira sozinho.<br>Cada meteoro destruído carrega a <b>Nova</b>: aperte <b>Espaço</b> para empurrar todos para longe. Escolha uma melhoria após cada onda.",
      howtoTouch: "<b>Arraste o dedo</b> para mirar. O canhão atira sozinho.<br>Cada meteoro destruído carrega a <b>Nova</b>: toque em <b>⚡</b> para empurrar todos para longe. Escolha uma melhoria após cada onda.",
      u_rapid: "Tiro rápido",
      d_rapid: "Cadência +25%",
      u_power: "Balas pesadas",
      d_power: "Dano +1",
      u_spread: "Tiro múltiplo",
      d_spread: "+1 bala por tiro",
      u_pierce: "Perfuração",
      d_pierce: "Balas atravessam +1 rocha",
      u_drone: "Drone",
      d_drone: "Um drone em órbita entra na luta",
      u_repair: "Reparo",
      d_repair: "Escudo +2",
      u_maxhp: "Escudo maior",
      d_maxhp: "Escudo máximo +1",
      u_velocity: "Balas velozes",
      d_velocity: "Velocidade da bala +25%",
    },
    de: {
      tagline: "Verteidige den Planeten · Entfessle die Nova",
      novaReady: "Nova bereit! Leertaste drücken",
      novaReadyTouch: "Nova bereit! Tippe auf ⚡",
      wave: "Welle",
      waveCleared: "Welle {n} geschafft!",
      chooseUpgrade: "Wähle ein Upgrade",
      howto: "<b>Ziele</b> mit der <b>Maus</b> oder <b>← →</b>. Die Kanone feuert von selbst.<br>Zerstörte Meteore laden die <b>Nova</b>: Drücke die <b>Leertaste</b>, um alle zurückzuschleudern. Wähle nach jeder Welle ein Upgrade.",
      howtoTouch: "<b>Wische mit dem Finger</b>, um zu zielen. Die Kanone feuert von selbst.<br>Zerstörte Meteore laden die <b>Nova</b>: Tippe auf <b>⚡</b>, um alle zurückzuschleudern. Wähle nach jeder Welle ein Upgrade.",
      u_rapid: "Schnellfeuer",
      d_rapid: "Feuerrate +25%",
      u_power: "Schwere Geschosse",
      d_power: "Schaden +1",
      u_spread: "Mehrfachschuss",
      d_spread: "+1 Geschoss pro Schuss",
      u_pierce: "Durchschlag",
      d_pierce: "Geschosse durchdringen +1 Fels",
      u_drone: "Drohne",
      d_drone: "Eine Drohne kämpft im Orbit mit",
      u_repair: "Reparatur",
      d_repair: "Schild +2",
      u_maxhp: "Größerer Schild",
      d_maxhp: "Max. Schild +1",
      u_velocity: "Schnelle Geschosse",
      d_velocity: "Geschosstempo +25%",
    },
    fr: {
      tagline: "Défends la planète · Libère la Nova",
      novaReady: "Nova prête ! Appuie sur Espace",
      novaReadyTouch: "Nova prête ! Touche ⚡",
      wave: "Vague",
      waveCleared: "Vague {n} terminée !",
      chooseUpgrade: "Choisis une amélioration",
      howto: "<b>Vise</b> avec la <b>souris</b> ou <b>← →</b>. Le canon tire tout seul.<br>Chaque météore détruit charge la <b>Nova</b> : appuie sur <b>Espace</b> pour tous les repousser. Choisis une amélioration après chaque vague.",
      howtoTouch: "<b>Fais glisser ton doigt</b> pour viser. Le canon tire tout seul.<br>Chaque météore détruit charge la <b>Nova</b> : touche <b>⚡</b> pour tous les repousser. Choisis une amélioration après chaque vague.",
      u_rapid: "Tir rapide",
      d_rapid: "Cadence +25 %",
      u_power: "Obus lourds",
      d_power: "Dégâts +1",
      u_spread: "Tir multiple",
      d_spread: "+1 projectile par tir",
      u_pierce: "Perforant",
      d_pierce: "Les tirs traversent +1 roche",
      u_drone: "Drone",
      d_drone: "Un drone en orbite rejoint le combat",
      u_repair: "Réparation",
      d_repair: "Bouclier +2",
      u_maxhp: "Grand bouclier",
      d_maxhp: "Bouclier max +1",
      u_velocity: "Tirs véloces",
      d_velocity: "Vitesse des tirs +25 %",
    },
    it: {
      tagline: "Difendi il pianeta · Scatena la Nova",
      novaReady: "Nova pronta! Premi Spazio",
      novaReadyTouch: "Nova pronta! Tocca ⚡",
      wave: "Ondata",
      waveCleared: "Ondata {n} superata!",
      chooseUpgrade: "Scegli un potenziamento",
      howto: "<b>Mira</b> con il <b>mouse</b> o <b>← →</b>. Il cannone spara da solo.<br>Ogni meteora distrutta carica la <b>Nova</b>: premi <b>Spazio</b> per respingerle tutte. Scegli un potenziamento dopo ogni ondata.",
      howtoTouch: "<b>Trascina il dito</b> per mirare. Il cannone spara da solo.<br>Ogni meteora distrutta carica la <b>Nova</b>: tocca <b>⚡</b> per respingerle tutte. Scegli un potenziamento dopo ogni ondata.",
      u_rapid: "Fuoco rapido",
      d_rapid: "Cadenza +25%",
      u_power: "Colpi pesanti",
      d_power: "Danno +1",
      u_spread: "Colpo multiplo",
      d_spread: "+1 proiettile per colpo",
      u_pierce: "Perforante",
      d_pierce: "I colpi trapassano +1 roccia",
      u_drone: "Drone",
      d_drone: "Un drone in orbita si unisce alla lotta",
      u_repair: "Riparazione",
      d_repair: "Scudo +2",
      u_maxhp: "Scudo più grande",
      d_maxhp: "Scudo massimo +1",
      u_velocity: "Colpi veloci",
      d_velocity: "Velocità colpi +25%",
    },
    pl: {
      tagline: "Broń planety · Uwolnij Novę",
      novaReady: "Nova gotowa! Naciśnij Spację",
      novaReadyTouch: "Nova gotowa! Dotknij ⚡",
      wave: "Fala",
      waveCleared: "Fala {n} pokonana!",
      chooseUpgrade: "Wybierz ulepszenie",
      howto: "<b>Celuj</b> <b>myszą</b> lub <b>← →</b>. Działo strzela samo.<br>Zniszczone meteory ładują <b>Novę</b>: naciśnij <b>Spację</b>, aby odrzucić je wszystkie. Po każdej fali wybierz ulepszenie.",
      howtoTouch: "<b>Przesuwaj palcem</b>, aby celować. Działo strzela samo.<br>Zniszczone meteory ładują <b>Novę</b>: dotknij <b>⚡</b>, aby odrzucić je wszystkie. Po każdej fali wybierz ulepszenie.",
      u_rapid: "Szybki ogień",
      d_rapid: "Szybkostrzelność +25%",
      u_power: "Ciężkie pociski",
      d_power: "Obrażenia +1",
      u_spread: "Wielostrzał",
      d_spread: "+1 pocisk na strzał",
      u_pierce: "Przebicie",
      d_pierce: "Pociski przebijają +1 skałę",
      u_drone: "Dron",
      d_drone: "Dron na orbicie dołącza do walki",
      u_repair: "Naprawa",
      d_repair: "Tarcza +2",
      u_maxhp: "Większa tarcza",
      d_maxhp: "Maks. tarcza +1",
      u_velocity: "Szybkie pociski",
      d_velocity: "Prędkość pocisków +25%",
    },
    ru: {
      tagline: "Защити планету · Выпусти Нову",
      novaReady: "Нова готова! Жми Пробел",
      novaReadyTouch: "Нова готова! Жми ⚡",
      wave: "Волна",
      waveCleared: "Волна {n} пройдена!",
      chooseUpgrade: "Выбери улучшение",
      howto: "<b>Целься</b> <b>мышью</b> или <b>← →</b>. Пушка стреляет сама.<br>Сбитые метеориты заряжают <b>Нову</b>: нажми <b>Пробел</b>, чтобы отбросить их все. После каждой волны выбирай улучшение.",
      howtoTouch: "<b>Веди пальцем</b>, чтобы целиться. Пушка стреляет сама.<br>Сбитые метеориты заряжают <b>Нову</b>: нажми <b>⚡</b>, чтобы отбросить их все. После каждой волны выбирай улучшение.",
      u_rapid: "Скорострельность",
      d_rapid: "Темп стрельбы +25%",
      u_power: "Тяжёлые снаряды",
      d_power: "Урон +1",
      u_spread: "Мультивыстрел",
      d_spread: "+1 снаряд за выстрел",
      u_pierce: "Пробивание",
      d_pierce: "Снаряды пробивают +1 камень",
      u_drone: "Дрон",
      d_drone: "К бою присоединяется орбитальный дрон",
      u_repair: "Ремонт",
      d_repair: "Щит +2",
      u_maxhp: "Большой щит",
      d_maxhp: "Макс. щит +1",
      u_velocity: "Быстрые снаряды",
      d_velocity: "Скорость снарядов +25%",
    },
  });

  const PLANET_R = 70;
  const SHIELD_R = 108;
  const BARREL = 30;
  const TAU = Math.PI * 2;
  const wrap = (a) => ((((a + Math.PI) % TAU) + TAU) % TAU) - Math.PI;

  const TYPES = {
    rock: { r: [22, 30], hp: 2, speed: [70, 110], score: 10, dmg: 1, color: '#8d7360', dark: '#5a4636' },
    small: { r: [12, 15], hp: 1, speed: [135, 175], score: 15, dmg: 1, color: '#b0916f', dark: '#6d5640' },
    big: { r: [44, 50], hp: 8, speed: [42, 58], score: 40, dmg: 2, color: '#735b4a', dark: '#46362a' },
    armored: { r: [26, 30], hp: 6, speed: [70, 90], score: 30, dmg: 1, color: '#8ea3ba', dark: '#4b5b70' },
    comet: { r: [14, 17], hp: 2, speed: [95, 120], score: 25, dmg: 1, color: '#9ff3ff', dark: '#2bb8d9' },
  };

  const UPG = [
    { id: 'rapid', icon: '⚡', max: 6, apply: () => { st.fireRate *= 1.25; } },
    { id: 'power', icon: '💥', max: 6, apply: () => { st.dmg += 1; } },
    { id: 'spread', icon: '🔱', max: 3, apply: () => { st.shots += 1; } },
    { id: 'pierce', icon: '🏹', max: 3, apply: () => { st.pierce += 1; } },
    { id: 'drone', icon: '🛰️', max: 3, apply: () => { st.drones.push({ a: Math.random() * TAU, t: 0 }); } },
    { id: 'repair', icon: '❤️', max: 99, when: () => st.hp < st.maxHp, apply: () => { st.hp = Math.min(st.maxHp, st.hp + 2); } },
    { id: 'maxhp', icon: '🛡️', max: 4, apply: () => { st.maxHp += 1; st.hp += 1; } },
    { id: 'velocity', icon: '☄️', max: 3, apply: () => { st.bulletSpeed *= 1.25; } },
  ];

  const parts = new E.Particles(1400);
  const floaters = new E.Floaters();
  const stars = [];
  const nebula = [];
  const continents = [];

  let zoom = 1, hw = 640, hh = 360, spawnD = 800;
  let st; // run state
  let novaBtn = null, novaShown = -1;
  const NOVA_SPEED = 1300;

  // ------------------------------------------------------------------ sfx
  const sfx = {
    shoot() { E.audio.tone({ f: 900, f2: 420, dur: 0.05, type: 'square', vol: 0.028 }); },
    hit() { E.audio.noise({ filter: 'highpass', freq: 2800, dur: 0.03, vol: 0.05 }); },
    boom(size) {
      E.audio.noise({ filter: 'lowpass', freq: 1600, freq2: 90, dur: 0.25 + size * 0.25, vol: 0.18 + size * 0.15 });
      E.audio.tone({ f: 140, f2: 40, dur: 0.2 + size * 0.2, type: 'sine', vol: 0.2 + size * 0.15 });
    },
    shield() {
      E.audio.tone({ f: 320, f2: 70, dur: 0.45, type: 'sawtooth', vol: 0.16 });
      E.audio.noise({ filter: 'lowpass', freq: 2000, freq2: 200, dur: 0.4, vol: 0.25 });
    },
    laser() { E.audio.tone({ f: 1600, f2: 900, dur: 0.07, type: 'sine', vol: 0.05 }); },
    wave() { [440, 554, 659].forEach((f, i) => E.audio.tone({ f, dur: 0.2, type: 'triangle', vol: 0.12, delay: i * 0.08 })); },
    clear() { [523, 659, 784, 1047, 1319].forEach((f, i) => E.audio.tone({ f, dur: 0.25, type: 'triangle', vol: 0.13, delay: i * 0.07 })); },
    planet() {
      E.audio.noise({ filter: 'lowpass', freq: 2500, freq2: 60, dur: 0.9, vol: 0.5 });
      E.audio.tone({ f: 110, f2: 25, dur: 0.9, type: 'sawtooth', vol: 0.2 });
    },
    nova() {
      E.audio.tone({ f: 90, f2: 900, dur: 0.5, type: 'sawtooth', vol: 0.12 });
      E.audio.tone({ f: 60, f2: 30, dur: 0.7, type: 'sine', vol: 0.4 });
      E.audio.noise({ filter: 'bandpass', freq: 600, freq2: 5000, q: 0.7, dur: 0.7, vol: 0.3 });
    },
    novaReady() { [784, 1175, 1568].forEach((f, i) => E.audio.tone({ f, dur: 0.18, type: 'sine', vol: 0.1, delay: i * 0.06 })); },
  };

  function buildSong() {
    const prog = [['d2', 'd4', 'f4', 'a4'], ['bb1', 'bb3', 'd4', 'f4'], ['f2', 'c4', 'f4', 'a4'], ['c2', 'c4', 'e4', 'g4']];
    const bass = [], arp = [], pad = [], drums = [];
    prog.forEach((ch) => {
      for (let i = 0; i < 16; i++) {
        bass.push(i % 2 === 0 ? ch[0] : null);
        arp.push(i % 4 === 2 ? ch[1 + (((i / 4) | 0) % 3)].replace(/\d$/, (d) => String(+d + 1)) : null);
        pad.push(i === 0 ? ch[2] : null);
        drums.push(i % 8 === 0 ? 'k' : i % 8 === 4 ? 's' : i % 4 === 2 ? 'h' : null);
      }
    });
    return {
      bpm: 112,
      tracks: [
        { type: 'triangle', vol: 0.22, len: 1.6, steps: bass },
        { type: 'square', vol: 0.025, len: 2, steps: arp },
        { type: 'sine', vol: 0.07, len: 15, attack: 0.4, steps: pad },
        { drum: true, vol: 0.5, steps: drums },
      ],
    };
  }

  // ---------------------------------------------------------------- setup
  function initScenery() {
    for (let i = 0; i < 160; i++) stars.push({ x: Math.random(), y: Math.random(), z: E.rand(0.3, 1), tw: Math.random() * 6 });
    for (let i = 0; i < 5; i++) {
      nebula.push({ x: Math.random(), y: Math.random(), r: E.rand(0.25, 0.5), c: E.choice(['rgba(120,60,255,0.13)', 'rgba(255,60,140,0.09)', 'rgba(40,160,255,0.11)']) });
    }
    for (let i = 0; i < 9; i++) continents.push({ x: Math.random() * PLANET_R * 4, y: E.rand(-PLANET_R * 0.8, PLANET_R * 0.8), r: E.rand(10, 26) });
  }

  function newRun() {
    st = {
      hp: 5, maxHp: 5, fireRate: 5, dmg: 1, shots: 1, pierce: 0, bulletSpeed: 900, drones: [], levels: {},
      meteors: [], bullets: [], beams: [], pending: [],
      score: 0, wave: 0, toSpawn: 0, spawnT: 0, spawnInterval: 1, clearT: -1, banner: 0,
      shieldFlash: 0, fireT: 0, dead: false, demoT: 0.5, aim: -Math.PI / 2, aimT: -Math.PI / 2, recoil: 0, planetRot: 0,
      nova: 0, novaFx: null, novaHint: false,
    };
    parts.clear();
    floaters.clear();
  }

  function startWave(n) {
    st.wave = n;
    st.toSpawn = Math.min(60, 8 + n * 4);
    st.spawnT = 1.2;
    st.spawnInterval = Math.max(0.3, 1.25 - n * 0.08);
    st.clearT = -1;
    st.banner = 2.0;
    sfx.wave();
    updateHud();
  }

  function pickType() {
    const n = st.wave;
    const list = [['rock', 1], ['small', 0.55 + 0.05 * n]];
    if (n >= 2) list.push(['big', 0.22 + 0.03 * n]);
    if (n >= 4) list.push(['armored', 0.2 + 0.03 * n]);
    if (n >= 6) list.push(['comet', 0.3]);
    let total = 0;
    for (const it of list) total += it[1];
    let r = Math.random() * total;
    for (const it of list) { r -= it[1]; if (r <= 0) return it[0]; }
    return 'rock';
  }

  function makeMeteor(type, x, y, dirAngle) {
    const T = TYPES[type];
    const n = Math.max(1, st.wave);
    const mult = Math.min(2, 1 + (n - 1) * 0.06);
    const r = E.rand(T.r[0], T.r[1]);
    const verts = [];
    const vc = type === 'comet' ? 10 : E.randInt(9, 12);
    for (let i = 0; i < vc; i++) verts.push(type === 'comet' ? 1 : E.rand(0.76, 1.1));
    const speed = E.rand(T.speed[0], T.speed[1]) * mult;
    const hp = Math.ceil(T.hp * (1 + (n - 1) * 0.08));
    const m = {
      type, x, y, r, hp, maxHp: hp, score: T.score, dmg: T.dmg, verts,
      vx: Math.cos(dirAngle) * speed, vy: Math.sin(dirAngle) * speed,
      rot: Math.random() * TAU, vr: E.rand(-1.5, 1.5), flash: 0, dead: false, id: Math.random(),
    };
    if (type === 'comet') {
      m.rad = Math.hypot(x, y);
      m.theta = Math.atan2(y, x);
      m.speed = speed;
      m.tang = (Math.random() < 0.5 ? -1 : 1) * E.rand(70, 110);
    }
    return m;
  }

  function spawnMeteor(type) {
    const a = Math.random() * TAU;
    const x = Math.cos(a) * spawnD, y = Math.sin(a) * spawnD;
    const dir = Math.atan2(-y, -x) + E.rand(-0.08, 0.08);
    st.meteors.push(makeMeteor(type, x, y, dir));
  }

  function updateHud() {
    if (E.state !== 'playing') return;
    E.hud.score(st.score);
    E.hud.sub(`${E.t('wave')} ${st.wave} &nbsp;<span style="color:#ff4d6d">${'♥'.repeat(Math.max(0, st.hp))}</span><span style="opacity:.28">${'♥'.repeat(Math.max(0, st.maxHp - st.hp))}</span>`);
  }

  // ------------------------------------------------------------- gameplay
  function fire() {
    const n = st.shots;
    const tipR = PLANET_R + BARREL;
    for (let i = 0; i < n; i++) {
      const a = st.aim + (i - (n - 1) / 2) * 0.1;
      st.bullets.push({
        x: Math.cos(st.aim) * tipR, y: Math.sin(st.aim) * tipR,
        vx: Math.cos(a) * st.bulletSpeed, vy: Math.sin(a) * st.bulletSpeed,
        dmg: st.dmg, pierce: st.pierce, hit: [], dead: false,
      });
    }
    st.recoil = 1;
    if (E.state === 'playing') sfx.shoot();
  }

  function damage(m, amount, byPlayer) {
    m.hp -= amount;
    m.flash = 0.09;
    if (m.hp <= 0 && !m.dead) killMeteor(m, byPlayer);
    else if (byPlayer && E.state === 'playing') sfx.hit();
  }

  function killMeteor(m, byPlayer) {
    m.dead = true;
    const T = TYPES[m.type];
    const size = m.r / 50;
    parts.emit(m.x, m.y, { count: Math.round(8 + m.r * 0.5), color: [T.color, T.dark, '#ffd9a8'], speed: [40, 220 + m.r * 4], life: [0.4, 1.0], size: [2, 3 + m.r * 0.12], shape: 'square', drag: 1.8 });
    parts.emit(m.x, m.y, { count: Math.round(6 + m.r * 0.3), color: ['#fff', '#ffcf6b', '#ff7b3b'], speed: [100, 420], life: [0.15, 0.4], size: [2, 3], shape: 'spark', drag: 3 });
    if (E.state === 'playing') {
      sfx.boom(size);
      E.shake(2 + size * 6, 0.2);
    }
    if (byPlayer) {
      chargeNova(m.score / 260);
      st.score += m.score;
      floaters.add('+' + m.score, m.x, m.y - m.r, { color: '#ffe8a0', size: 20 + size * 10, life: 0.7, vy: -50 });
      updateHud();
    }
    if (m.type === 'big') {
      const base = Math.atan2(-m.y, -m.x);
      for (let i = 0; i < 3; i++) st.pending.push(makeMeteor('small', m.x + E.rand(-10, 10), m.y + E.rand(-10, 10), base + (i - 1) * 0.5));
    }
  }

  function hitShield(m, demo) {
    m.dead = true;
    st.shieldFlash = 1;
    parts.emit(m.x, m.y, { count: 22, color: ['#7ff3ff', '#ffffff', '#ff6b8b'], speed: [80, 360], life: [0.3, 0.7], size: [2, 4], shape: 'spark', drag: 2.5 });
    if (demo) return;
    st.hp -= m.dmg;
    sfx.shield();
    E.shake(12, 0.35);
    E.hitStop(0.04);
    updateHud();
    if (st.hp <= 0) planetDown();
  }

  function planetDown() {
    st.dead = true;
    sfx.planet();
    E.shake(26, 0.8);
    parts.emit(0, 0, { count: 120, color: ['#5fd3ff', '#1f6fd1', '#3fd18a', '#ffffff', '#ffcf6b'], speed: [80, 700], life: [0.6, 1.6], size: [3, 8], shape: 'square', drag: 1.2 });
    parts.emit(0, 0, { count: 60, color: ['#fff', '#ffcf6b'], speed: [300, 1000], life: [0.3, 0.8], size: [2, 3], shape: 'spark', drag: 2 });
    E.gameOver(st.score, { delay: 1.5, html: `${E.t('wave')} ${st.wave}` });
  }

  // ------------------------------------------------------------------ nova
  function chargeNova(amount) {
    if (st.dead || st.novaFx) return;
    const was = st.nova;
    st.nova = Math.min(1, st.nova + amount);
    if (was < 1 && st.nova >= 1 && E.state === 'playing') {
      sfx.novaReady();
      if (!st.novaHint) {
        st.novaHint = true;
        floaters.add(E.tc('novaReady'), 0, SHIELD_R + 70, { color: '#ffe066', size: 30, life: 2.2, vy: 0 });
      }
    }
  }

  function triggerNova(demo) {
    if (st.nova < 1 || st.dead || st.novaFx) return;
    st.nova = 0;
    st.novaFx = { r: SHIELD_R, hit: new Set() };
    st.shieldFlash = 1;
    parts.emit(0, 0, { count: 60, color: ['#ffffff', '#ffe066', '#7ff3ff'], speed: [300, 900], life: [0.3, 0.7], size: [2, 3], shape: 'spark', drag: 1.5 });
    if (!demo) {
      sfx.nova();
      E.shake(14, 0.4);
    }
  }

  function stepNova(dt, demo) {
    const fx = st.novaFx;
    if (!fx) return;
    fx.r += NOVA_SPEED * dt;
    for (const m of st.meteors) {
      if (m.dead || fx.hit.has(m.id)) continue;
      const d = Math.hypot(m.x, m.y);
      if (d > fx.r + m.r) continue;
      fx.hit.add(m.id);
      const nx = m.x / (d || 1), ny = m.y / (d || 1);
      parts.emit(m.x, m.y, { count: 8, color: ['#ffe066', '#ffffff'], speed: [80, 300], angle: Math.atan2(ny, nx), spread: 1.4, life: [0.2, 0.45], size: [2, 3], shape: 'spark' });
      damage(m, 3 + Math.floor(st.wave / 3), !demo);
      if (m.dead) continue;
      m.x += nx * 110;
      m.y += ny * 110;
      if (m.type === 'comet') m.rad += 110;
      m.stun = 0.7;
    }
    if (fx.r > spawnD + 150) st.novaFx = null;
  }

  function nearestMeteor(maxD) {
    let best = null, bd = maxD || 1e9;
    for (const m of st.meteors) {
      if (m.dead) continue;
      const d = Math.hypot(m.x, m.y);
      if (d < bd) { bd = d; best = m; }
    }
    return best;
  }

  function sim(dt, demo) {
    st.planetRot += dt * 9;
    st.shieldFlash = Math.max(0, st.shieldFlash - dt * 2.5);
    st.banner = Math.max(0, st.banner - dt);
    // aiming
    if (demo) {
      const t = nearestMeteor(spawnD * 0.9);
      if (t) st.aimT = Math.atan2(t.y, t.x);
      else st.aimT += dt * 0.5;
    } else {
      if (E.keys.ArrowLeft || E.keys.KeyA) st.aimT -= 3.4 * dt;
      if (E.keys.ArrowRight || E.keys.KeyD) st.aimT += 3.4 * dt;
    }
    st.aim += wrap(st.aimT - st.aim) * Math.min(1, dt * 18);
    st.recoil = Math.max(0, st.recoil - dt * 9);
    // firing (automatic)
    if (!st.dead) {
      st.fireT -= dt;
      while (st.fireT <= 0) { fire(); st.fireT += 1 / st.fireRate; }
    }
    // bullets
    const lim = spawnD + 120;
    for (const b of st.bullets) {
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (Math.abs(b.x) > lim || Math.abs(b.y) > lim) { b.dead = true; continue; }
      for (const m of st.meteors) {
        if (m.dead || b.hit.indexOf(m.id) >= 0) continue;
        const dx = m.x - b.x, dy = m.y - b.y;
        if (dx * dx + dy * dy < (m.r + 5) * (m.r + 5)) {
          parts.emit(b.x, b.y, { count: 3, color: ['#fff', '#ffe08a'], speed: [60, 200], life: [0.1, 0.25], size: [1.5, 2.5], shape: 'spark' });
          damage(m, b.dmg, !demo);
          if (b.pierce > 0) { b.pierce--; b.hit.push(m.id); }
          else { b.dead = true; break; }
        }
      }
    }
    // nova
    if (demo) {
      st.nova = Math.min(1, st.nova + dt * 0.16);
      if (st.nova >= 1 && st.meteors.filter((m) => Math.hypot(m.x, m.y) < spawnD * 0.55).length >= 3) triggerNova(true);
    }
    stepNova(dt, demo);
    // meteors
    for (const m of st.meteors) {
      if (m.dead) continue;
      if (m.stun > 0) {
        m.stun -= dt;
        m.rot += m.vr * dt * 3;
        m.flash = Math.max(0, m.flash - dt);
        continue;
      }
      if (m.type === 'comet') {
        m.rad -= m.speed * dt;
        m.theta += (m.tang / Math.max(60, m.rad)) * dt;
        const nx = Math.cos(m.theta) * m.rad, ny = Math.sin(m.theta) * m.rad;
        m.vx = (nx - m.x) / Math.max(dt, 1e-4);
        m.vy = (ny - m.y) / Math.max(dt, 1e-4);
        m.x = nx;
        m.y = ny;
        if (Math.random() < 0.6) parts.emit(m.x, m.y, { count: 1, color: ['#9ff3ff', '#ffffff'], speed: [5, 30], life: [0.3, 0.6], size: [2, 4] });
      } else {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
      }
      m.rot += m.vr * dt;
      m.flash = Math.max(0, m.flash - dt);
      if (Math.hypot(m.x, m.y) < SHIELD_R + m.r * 0.55) hitShield(m, demo);
    }
    // drones
    for (const d of st.drones) {
      d.a += dt * 1.3;
      d.t -= dt;
      if (d.t <= 0) {
        const dx = Math.cos(d.a) * 165, dy = Math.sin(d.a) * 165;
        let best = null, bd = 650;
        for (const m of st.meteors) {
          if (m.dead) continue;
          const dd = Math.hypot(m.x - dx, m.y - dy);
          if (dd < bd) { bd = dd; best = m; }
        }
        if (best) {
          st.beams.push({ x1: dx, y1: dy, x2: best.x, y2: best.y, t: 0.12 });
          damage(best, 2, !demo);
          if (!demo) sfx.laser();
          d.t = 0.85;
        } else d.t = 0.2;
      }
    }
    for (const bm of st.beams) bm.t -= dt;
    // cleanup
    st.bullets = st.bullets.filter((b) => !b.dead);
    st.meteors = st.meteors.filter((m) => !m.dead);
    st.beams = st.beams.filter((b) => b.t > 0);
    if (st.pending.length) { st.meteors.push(...st.pending); st.pending.length = 0; }
  }

  function waveFlow(dt) {
    if (st.toSpawn > 0) {
      st.spawnT -= dt;
      if (st.spawnT <= 0) {
        spawnMeteor(pickType());
        st.toSpawn--;
        st.spawnT = st.spawnInterval * E.rand(0.6, 1.4);
      }
    } else if (st.meteors.length === 0 && st.clearT < 0 && !st.dead) {
      st.clearT = 1.1;
      const bonus = 100 * st.wave;
      st.score += bonus;
      floaters.add('+' + bonus, 0, -SHIELD_R - 50, { color: '#7ff3ff', size: 40, life: 1.2, vy: -30 });
      sfx.clear();
      updateHud();
    }
    if (st.clearT > 0) {
      st.clearT -= dt;
      if (st.clearT <= 0) showUpgrades();
    }
  }

  function showUpgrades() {
    const avail = UPG.filter((u) => (st.levels[u.id] || 0) < u.max && (!u.when || u.when()));
    for (let i = avail.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = avail[i]; avail[i] = avail[j]; avail[j] = t; }
    const picks = avail.slice(0, 3);
    const shownAt = performance.now();
    let chosen = false;
    const choose = (i) => {
      if (chosen || performance.now() - shownAt < 450 || !picks[i]) return;
      chosen = true;
      const u = picks[i];
      st.levels[u.id] = (st.levels[u.id] || 0) + 1;
      u.apply();
      E.audio.jingle();
      E.continuePlay(() => startWave(st.wave + 1));
    };
    const html = `<div class="og-cards">${picks.map((u, i) => `<button class="og-card" data-i="${i}"><span class="ic">${u.icon}</span><b>${E.t('u_' + u.id)}</b><span>${E.t('d_' + u.id)}</span><span class="key">${i + 1}</span></button>`).join('')}</div>`;
    E.intermission({
      title: E.t('waveCleared', { n: st.wave }),
      small: true,
      subtitle: E.t('chooseUpgrade'),
      html,
      onMount: (panel) => panel.querySelectorAll('.og-card').forEach((b) => b.addEventListener('click', () => choose(+b.dataset.i))),
      onKey: (code) => {
        const m = /^(Digit|Numpad)([1-3])$/.exec(code);
        if (m) { choose(+m[2] - 1); return true; }
        return false;
      },
    });
  }

  // --------------------------------------------------------------- render
  function toWorld(x, y) { return { x: (x - E.view.w / 2) / zoom, y: (y - E.view.h / 2) / zoom }; }

  function drawPlanet(ctx) {
    if (st.dead) return;
    const R = PLANET_R;
    const atm = ctx.createRadialGradient(0, 0, R * 0.85, 0, 0, R * 1.7);
    atm.addColorStop(0, 'rgba(90,210,255,0.4)');
    atm.addColorStop(1, 'rgba(90,210,255,0)');
    ctx.fillStyle = atm;
    ctx.beginPath(); ctx.arc(0, 0, R * 1.7, 0, TAU); ctx.fill();
    const body = ctx.createRadialGradient(-R * 0.35, -R * 0.4, R * 0.1, 0, 0, R);
    body.addColorStop(0, '#7fe0ff');
    body.addColorStop(0.55, '#2a86e0');
    body.addColorStop(1, '#0d2f6e');
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill();
    ctx.save();
    ctx.beginPath(); ctx.arc(0, 0, R - 1, 0, TAU); ctx.clip();
    ctx.fillStyle = 'rgba(70,215,140,0.75)';
    const span = R * 4;
    for (const c of continents) {
      const x = ((((c.x - st.planetRot) % span) + span) % span) - span / 2;
      if (Math.abs(x) > R + c.r * 2) continue;
      ctx.beginPath(); ctx.arc(x, c.y, c.r, 0, TAU); ctx.arc(x + c.r * 0.7, c.y + c.r * 0.3, c.r * 0.7, 0, TAU); ctx.fill();
    }
    const shade = ctx.createLinearGradient(-R, -R, R, R);
    shade.addColorStop(0, 'rgba(255,255,255,0.12)');
    shade.addColorStop(0.55, 'rgba(0,0,0,0)');
    shade.addColorStop(1, 'rgba(0,0,20,0.55)');
    ctx.fillStyle = shade;
    ctx.fillRect(-R, -R, R * 2, R * 2);
    ctx.restore();
  }

  function drawNova(ctx) {
    if (st.dead) return;
    // charge ring just outside the shield
    const R0 = SHIELD_R + 14;
    const full = st.nova >= 1;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.beginPath(); ctx.arc(0, 0, R0, 0, TAU); ctx.stroke();
    if (st.nova > 0) {
      ctx.strokeStyle = full ? '#ffe066' : 'rgba(255,224,102,0.75)';
      if (full) { ctx.shadowColor = '#ffe066'; ctx.shadowBlur = 14 + 8 * Math.sin(E.time * 8); }
      ctx.beginPath(); ctx.arc(0, 0, R0, -Math.PI / 2, -Math.PI / 2 + TAU * st.nova); ctx.stroke();
    }
    ctx.restore();
    const fx = st.novaFx;
    if (fx) {
      const fade = Math.max(0, 1 - (fx.r - SHIELD_R) / (spawnD + 150 - SHIELD_R));
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(0, 0, Math.max(0, fx.r - 70), 0, 0, fx.r);
      g.addColorStop(0, 'rgba(127,243,255,0)');
      g.addColorStop(0.75, `rgba(127,243,255,${0.22 * fade})`);
      g.addColorStop(1, `rgba(255,255,255,${0.6 * fade})`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 0, fx.r, 0, TAU); ctx.fill();
      ctx.strokeStyle = `rgba(255,255,255,${0.9 * fade})`;
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(0, 0, fx.r, 0, TAU); ctx.stroke();
      ctx.restore();
    }
  }

  function drawShield(ctx) {
    if (st.dead) return;
    const ratio = Math.max(0, st.hp / st.maxHp);
    const hue = 190 * ratio;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = E.hsl(hue, 100, 60, 0.05 + st.shieldFlash * 0.18);
    ctx.beginPath(); ctx.arc(0, 0, SHIELD_R, 0, TAU); ctx.fill();
    ctx.strokeStyle = E.hsl(hue, 100, 65, 0.45 + st.shieldFlash * 0.5);
    ctx.lineWidth = 3 + st.shieldFlash * 4;
    ctx.setLineDash([14, 8]);
    ctx.lineDashOffset = -E.time * 20;
    ctx.beginPath(); ctx.arc(0, 0, SHIELD_R, 0, TAU); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  function drawTurret(ctx) {
    if (st.dead) return;
    ctx.save();
    ctx.rotate(st.aim);
    const back = st.recoil * 6;
    ctx.fillStyle = '#c9d6ea';
    E.roundRect(ctx, PLANET_R - 10, -15, 22, 30, 7); ctx.fill();
    ctx.fillStyle = '#eef6ff';
    E.roundRect(ctx, PLANET_R + 4 - back, -6, BARREL - 2, 12, 4); ctx.fill();
    ctx.fillStyle = '#5fd3ff';
    ctx.fillRect(PLANET_R + 8 - back, -2, BARREL - 12, 4);
    if (st.recoil > 0.5) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = 'rgba(255,220,120,0.8)';
      ctx.beginPath(); ctx.arc(PLANET_R + BARREL + 4 - back, 0, 8 * st.recoil, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  function meteorPath(ctx, m) {
    ctx.beginPath();
    const n = m.verts.length;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU;
      const rr = m.r * m.verts[i];
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath();
  }

  function drawMeteor(ctx, m) {
    const T = TYPES[m.type];
    ctx.save();
    ctx.translate(m.x, m.y);
    if (m.type === 'comet') {
      const sp = Math.hypot(m.vx, m.vy) || 1;
      const tx = (-m.vx / sp) * m.r * 4, ty = (-m.vy / sp) * m.r * 4;
      const tail = ctx.createLinearGradient(0, 0, tx, ty);
      tail.addColorStop(0, 'rgba(160,245,255,0.7)');
      tail.addColorStop(1, 'rgba(160,245,255,0)');
      ctx.strokeStyle = tail;
      ctx.lineWidth = m.r * 1.3;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(tx, ty); ctx.stroke();
      ctx.shadowColor = '#9ff3ff';
      ctx.shadowBlur = 18;
    }
    ctx.rotate(m.rot);
    meteorPath(ctx, m);
    const g = ctx.createRadialGradient(-m.r * 0.3, -m.r * 0.3, m.r * 0.1, 0, 0, m.r);
    g.addColorStop(0, m.type === 'comet' ? '#ffffff' : T.color);
    g.addColorStop(1, T.dark);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.lineWidth = m.type === 'armored' ? 3 : 2;
    ctx.strokeStyle = m.type === 'armored' ? '#c8d8ea' : 'rgba(0,0,0,0.35)';
    ctx.stroke();
    if (m.type !== 'comet' && m.type !== 'small') {
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath(); ctx.arc(m.r * 0.3, m.r * 0.15, m.r * 0.22, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(-m.r * 0.25, -m.r * 0.35, m.r * 0.14, 0, TAU); ctx.fill();
    }
    if (m.type === 'armored') {
      ctx.fillStyle = '#dfe9f5';
      for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + 0.4; ctx.beginPath(); ctx.arc(Math.cos(a) * m.r * 0.62, Math.sin(a) * m.r * 0.62, 2.6, 0, TAU); ctx.fill(); }
    }
    if (m.flash > 0) {
      ctx.globalAlpha = Math.min(1, m.flash * 10);
      ctx.fillStyle = '#ffffff';
      meteorPath(ctx, m);
      ctx.fill();
    }
    ctx.restore();
    if (m.hp < m.maxHp && m.maxHp > 2) {
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(255,255,255,0.18)';
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r + 7, 0, TAU); ctx.stroke();
      ctx.strokeStyle = '#ffd24d';
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r + 7, -Math.PI / 2, -Math.PI / 2 + TAU * Math.max(0, m.hp / m.maxHp)); ctx.stroke();
    }
  }

  function drawDrones(ctx) {
    if (st.dead) return;
    for (const d of st.drones) {
      const x = Math.cos(d.a) * 165, y = Math.sin(d.a) * 165;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(d.a + Math.PI / 2);
      ctx.fillStyle = '#5fd3ff';
      ctx.fillRect(-15, -3, 10, 6);
      ctx.fillRect(5, -3, 10, 6);
      ctx.fillStyle = '#eef6ff';
      ctx.beginPath(); ctx.arc(0, 0, 6, 0, TAU); ctx.fill();
      ctx.restore();
    }
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const b of st.beams) {
      ctx.strokeStyle = `rgba(120,240,255,${Math.min(1, b.t * 9)})`;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(b.x2, b.y2); ctx.stroke();
    }
    ctx.restore();
  }

  function drawBullets(ctx) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    for (const b of st.bullets) {
      const sp = Math.hypot(b.vx, b.vy);
      ctx.strokeStyle = 'rgba(255,200,90,0.55)';
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x - (b.vx / sp) * 16, b.y - (b.vy / sp) * 16); ctx.stroke();
      ctx.strokeStyle = '#fff6d8';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawIndicators(ctx) {
    const mx = hw - 22, my = hh - 22;
    ctx.fillStyle = 'rgba(255,90,110,0.85)';
    for (const m of st.meteors) {
      if (Math.abs(m.x) < hw && Math.abs(m.y) < hh) continue;
      const k = Math.min(mx / Math.max(1e-3, Math.abs(m.x)), my / Math.max(1e-3, Math.abs(m.y)));
      ctx.save();
      ctx.translate(m.x * k, m.y * k);
      ctx.rotate(Math.atan2(m.y, m.x));
      ctx.globalAlpha = 0.5 + 0.5 * Math.sin(E.time * 8);
      ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-6, -7); ctx.lineTo(-6, 7); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  function render(ctx, view) {
    const W = view.w, H = view.h;
    ctx.fillStyle = '#05040f';
    ctx.fillRect(0, 0, W, H);
    for (const n of nebula) {
      const r = n.r * Math.max(W, H);
      const g = ctx.createRadialGradient(n.x * W, n.y * H, 0, n.x * W, n.y * H, r);
      g.addColorStop(0, n.c);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(n.x * W - r, n.y * H - r, r * 2, r * 2);
    }
    ctx.fillStyle = '#fff';
    for (const s of stars) {
      ctx.globalAlpha = 0.2 + 0.6 * s.z * (0.6 + 0.4 * Math.sin(E.time * 1.5 + s.tw));
      const sz = s.z * 2.2;
      ctx.fillRect(s.x * W, s.y * H, sz, sz);
    }
    ctx.globalAlpha = 1;

    ctx.save();
    ctx.translate(W / 2 + E.sx, H / 2 + E.sy);
    ctx.scale(zoom, zoom);
    drawNova(ctx);
    drawShield(ctx);
    drawPlanet(ctx);
    drawTurret(ctx);
    drawDrones(ctx);
    for (const m of st.meteors) drawMeteor(ctx, m);
    drawBullets(ctx);
    parts.draw(ctx);
    floaters.draw(ctx);
    drawIndicators(ctx);
    ctx.restore();

    if (st.banner > 0 && E.state === 'playing') {
      const t = st.banner;
      const a = Math.min(1, t * 2, (2.0 - t) * 4);
      ctx.save();
      ctx.globalAlpha = Math.max(0, a);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `900 ${Math.round(64 * Math.max(0.8, zoom * 0.8))}px ${E.FONT}`;
      ctx.lineWidth = 8;
      ctx.strokeStyle = 'rgba(0,0,0,0.5)';
      const txt = `${E.t('wave')} ${st.wave}`.toUpperCase();
      const y = H / 2 - (SHIELD_R + 110) * zoom;
      ctx.strokeText(txt, W / 2, y);
      ctx.fillStyle = '#7ff3ff';
      ctx.fillText(txt, W / 2, y);
      ctx.restore();
    }
  }

  // ----------------------------------------------------------------- game
  function setAim(x, y) {
    const w = toWorld(x, y);
    if (w.x * w.x + w.y * w.y > 64) st.aimT = Math.atan2(w.y, w.x);
  }

  function updateNovaBtn() {
    if (!novaBtn) return;
    const show = E.state === 'playing' && !st.dead;
    const v = show ? Math.round(st.nova * 100) : -1;
    if (v === novaShown) return;
    novaShown = v;
    novaBtn.style.display = show ? '' : 'none';
    novaBtn.style.setProperty('--p', Math.max(0, v) + '%');
    novaBtn.classList.toggle('og-ready', v >= 100);
  }

  const CARD_CSS = `
.og-nova{position:fixed;right:calc(env(safe-area-inset-right,0px) + 18px);bottom:calc(env(safe-area-inset-bottom,0px) + 18px);z-index:6;width:clamp(64px,13vmin,92px);height:clamp(64px,13vmin,92px);border:0;border-radius:50%;padding:0;cursor:pointer;touch-action:manipulation;color:#1a1400;font-size:clamp(26px,6vmin,40px);background:conic-gradient(#ffe066 var(--p,0%),rgba(255,255,255,.12) 0);display:flex;align-items:center;justify-content:center;opacity:.6;transition:opacity .2s,transform .1s}
.og-nova::before{content:'';position:absolute;inset:6px;border-radius:50%;background:#0b0a22}
.og-nova span{position:relative;filter:grayscale(1) brightness(1.6)}
.og-nova.og-ready{opacity:1;animation:og-pulse .8s ease-in-out infinite alternate}
.og-nova.og-ready span{filter:none}
.og-nova:active{transform:scale(.92)}
@keyframes og-pulse{from{box-shadow:0 0 0 0 rgba(255,224,102,.6)}to{box-shadow:0 0 26px 6px rgba(255,224,102,.55)}}
.og-cards{display:flex;gap:clamp(8px,2vmin,16px);justify-content:center;flex-wrap:wrap;margin-top:4px}
.og-card{font:inherit;color:#fff;width:clamp(100px,27vmin,190px);padding:clamp(10px,2.4vmin,18px) 8px;border-radius:18px;border:2px solid rgba(255,255,255,.16);background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.04));cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:5px;touch-action:manipulation;transition:transform .12s,border-color .12s,background .12s}
.og-card:hover{transform:translateY(-4px);border-color:var(--accent);background:linear-gradient(180deg,rgba(127,243,255,.22),rgba(255,255,255,.05))}
.og-card:active{transform:scale(.95)}
.og-card .ic{font-size:clamp(26px,7vmin,46px);line-height:1.1}
.og-card b{font-size:clamp(13px,3.1vmin,20px);line-height:1.15}
.og-card span{font-size:clamp(11px,2.4vmin,15px);opacity:.82;line-height:1.25}
.og-card .key{font-size:11px;opacity:.45;font-weight:800}
`;

  const game = {
    init() {
      const s = document.createElement('style');
      s.textContent = CARD_CSS;
      document.head.appendChild(s);
      novaBtn = document.createElement('button');
      novaBtn.className = 'og-nova';
      novaBtn.setAttribute('aria-label', 'Nova');
      novaBtn.innerHTML = '<span>⚡</span>';
      novaBtn.style.display = 'none';
      novaBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); if (E.state === 'playing' && E.inputEnabled) triggerNova(false); });
      document.body.appendChild(novaBtn);
      initScenery();
      newRun();
    },
    reset() {
      newRun();
      E.hud.score(0);
      startWave(1);
    },
    onTitle() { newRun(); },
    resize(view) {
      zoom = Math.min(view.w, view.h) / 720;
      hw = view.w / 2 / zoom;
      hh = view.h / 2 / zoom;
      spawnD = Math.hypot(hw, hh) + 60;
    },
    update(dt) {
      parts.update(dt);
      floaters.update(dt);
      if (E.state === 'playing') {
        sim(dt, false);
        if (!st.dead) waveFlow(dt);
      } else if (E.state === 'title') {
        st.fireRate = 2.6; // the attract-mode cannon is lazier so meteors get close
        st.demoT -= dt;
        if (st.demoT <= 0 && st.meteors.length < 9) { spawnMeteor(E.choice(['small', 'rock', 'rock', 'big', 'comet'])); st.demoT = 0.45; }
        sim(dt, true);
      } else if (E.state === 'over') {
        st.planetRot += dt * 9;
      }
      updateNovaBtn();
    },
    render,
    pointerDown(x, y) { setAim(x, y); },
    pointerMove(x, y) { if (E.pointer.type === 'mouse' || E.pointer.down) setAim(x, y); },
    keyDown(code) { if (code === 'Space' || code === 'KeyE' || code === 'KeyQ' || code === 'ArrowUp' || code === 'KeyW') triggerNova(false); },
  };

  E.init(game, {
    id: 'orbit-guard',
    title: 'Orbit Guard',
    designW: 1280,
    designH: 720,
    accent: '#7ff3ff',
    accent2: '#5a7bff',
    glow: 'rgba(127,243,255,.4)',
    bg: '#05040f',
    music: buildSong(),
  });
})();
