/* Bubble Bloom - aim, match three of a color and pop the bubbles before they reach the line. */
(() => {
  'use strict';
  const E = window.Engine;

  E.addStrings({
    en: {
      tagline: 'Match 3 · Bloom · Chain!',
      howto: '<b>Aim</b> with the <b>mouse</b> and <b>click</b> to shoot (or <b>← →</b> + <b>Space</b>). Match <b>3 or more</b> of a color.<br>Pop next to a <b>flower</b> and it blooms, painting its neighbors its color for chain pops! Click the small bubble or press <b>X</b> to swap.',
      howtoTouch: '<b>Drag</b> to aim and <b>release</b> to shoot. Match <b>3 or more</b> of a color.<br>Pop next to a <b>flower</b> and it blooms, painting its neighbors its color for chain pops! Tap the small bubble to swap.',
      perfect: 'Perfect!', drop: 'Drop!', newRow: 'New row!', bloom: 'Bloom!',
    },
    tr: {
      tagline: '3 eşleştir · Çiçek aç · Zincirle!',
      howto: '<b>Fareyle</b> nişan al, <b>tıklayıp</b> fırlat (ya da <b>← →</b> + <b>Boşluk</b>). Aynı renkten <b>3 veya daha fazla</b> balonu birleştir.<br>Bir <b>çiçeğin</b> yanında patlatırsan çiçek açar, komşularını kendi rengine boyar ve zincirleme patlatır! Değiştirmek için küçük balona tıkla ya da <b>X</b>\'e bas.',
      howtoTouch: 'Nişan almak için <b>sürükle</b>, fırlatmak için <b>bırak</b>. Aynı renkten <b>3 veya daha fazla</b> balonu birleştir.<br>Bir <b>çiçeğin</b> yanında patlatırsan çiçek açar, komşularını kendi rengine boyar ve zincirleme patlatır! Değiştirmek için küçük balona dokun.',
      perfect: 'Kusursuz!', drop: 'Düştü!', newRow: 'Yeni sıra!', bloom: 'Çiçek açtı!',
    },
    es: {
      tagline: "Une 3 · Florece · ¡Encadena!",
      perfect: "¡Perfecto!",
      drop: "¡Caída!",
      newRow: "¡Nueva fila!",
      bloom: "¡Florece!",
      howto: "<b>Apunta</b> con el <b>ratón</b> y haz <b>clic</b> para disparar (o <b>← →</b> + <b>Espacio</b>). Une <b>3 o más</b> del mismo color.<br>¡Revienta burbujas junto a una <b>flor</b> y florecerá, pintando a sus vecinas de su color para hacer cadenas! Haz clic en la burbuja pequeña o pulsa <b>X</b> para cambiar.",
      howtoTouch: "<b>Arrastra</b> para apuntar y <b>suelta</b> para disparar. Une <b>3 o más</b> del mismo color.<br>¡Revienta burbujas junto a una <b>flor</b> y florecerá, pintando a sus vecinas de su color para hacer cadenas! Toca la burbuja pequeña para cambiar.",
    },
    pt: {
      tagline: "Junte 3 · Floresça · Encadeie!",
      perfect: "Perfeito!",
      drop: "Caiu!",
      newRow: "Nova fileira!",
      bloom: "Floresceu!",
      howto: "<b>Mire</b> com o <b>mouse</b> e <b>clique</b> para atirar (ou <b>← →</b> + <b>Espaço</b>). Junte <b>3 ou mais</b> da mesma cor.<br>Estoure bolhas perto de uma <b>flor</b> e ela floresce, pintando as vizinhas da sua cor para fazer combos! Clique na bolha pequena ou aperte <b>X</b> para trocar.",
      howtoTouch: "<b>Arraste</b> para mirar e <b>solte</b> para atirar. Junte <b>3 ou mais</b> da mesma cor.<br>Estoure bolhas perto de uma <b>flor</b> e ela floresce, pintando as vizinhas da sua cor para fazer combos! Toque na bolha pequena para trocar.",
    },
    de: {
      tagline: "3 verbinden · Erblühen · Kettenreaktion!",
      perfect: "Perfekt!",
      drop: "Absturz!",
      newRow: "Neue Reihe!",
      bloom: "Erblüht!",
      howto: "<b>Ziele</b> mit der <b>Maus</b> und <b>klicke</b> zum Schießen (oder <b>← →</b> + <b>Leertaste</b>). Verbinde <b>3 oder mehr</b> gleiche Farben.<br>Lass Blasen neben einer <b>Blume</b> platzen: Sie erblüht und färbt ihre Nachbarn in ihrer Farbe – für Kettenreaktionen! Klicke auf die kleine Blase oder drücke <b>X</b> zum Tauschen.",
      howtoTouch: "<b>Ziehe</b> zum Zielen und <b>lass los</b> zum Schießen. Verbinde <b>3 oder mehr</b> gleiche Farben.<br>Lass Blasen neben einer <b>Blume</b> platzen: Sie erblüht und färbt ihre Nachbarn in ihrer Farbe – für Kettenreaktionen! Tippe auf die kleine Blase zum Tauschen.",
    },
    fr: {
      tagline: "Aligne 3 · Fais éclore · Enchaîne !",
      perfect: "Parfait !",
      drop: "Chute !",
      newRow: "Nouvelle rangée !",
      bloom: "Éclosion !",
      howto: "<b>Vise</b> avec la <b>souris</b> et <b>clique</b> pour tirer (ou <b>← →</b> + <b>Espace</b>). Relie <b>3 bulles ou plus</b> de la même couleur.<br>Éclate des bulles près d’une <b>fleur</b> : elle éclot et colore ses voisines de sa couleur pour des réactions en chaîne ! Clique sur la petite bulle ou appuie sur <b>X</b> pour échanger.",
      howtoTouch: "<b>Glisse</b> pour viser et <b>relâche</b> pour tirer. Relie <b>3 bulles ou plus</b> de la même couleur.<br>Éclate des bulles près d’une <b>fleur</b> : elle éclot et colore ses voisines de sa couleur pour des réactions en chaîne ! Touche la petite bulle pour échanger.",
    },
    it: {
      tagline: "Abbina 3 · Fai sbocciare · Concatena!",
      perfect: "Perfetto!",
      drop: "Giù!",
      newRow: "Nuova fila!",
      bloom: "Sboccia!",
      howto: "<b>Mira</b> con il <b>mouse</b> e <b>clicca</b> per sparare (o <b>← →</b> + <b>Spazio</b>). Abbina <b>3 o più</b> bolle dello stesso colore.<br>Fai scoppiare le bolle accanto a un <b>fiore</b>: sboccerà e colorerà le vicine del suo colore, per reazioni a catena! Clicca la bolla piccola o premi <b>X</b> per scambiare.",
      howtoTouch: "<b>Trascina</b> per mirare e <b>rilascia</b> per sparare. Abbina <b>3 o più</b> bolle dello stesso colore.<br>Fai scoppiare le bolle accanto a un <b>fiore</b>: sboccerà e colorerà le vicine del suo colore, per reazioni a catena! Tocca la bolla piccola per scambiare.",
    },
    pl: {
      tagline: "Połącz 3 · Rozkwitnij · Łańcuch!",
      perfect: "Idealnie!",
      drop: "Spadają!",
      newRow: "Nowy rząd!",
      bloom: "Zakwitł!",
      howto: "<b>Celuj</b> <b>myszą</b> i <b>kliknij</b>, aby strzelić (lub <b>← →</b> + <b>Spacja</b>). Połącz <b>3 lub więcej</b> baniek w jednym kolorze.<br>Rozbij bańki obok <b>kwiatka</b>, a zakwitnie i przemaluje sąsiadów na swój kolor – czas na reakcje łańcuchowe! Kliknij małą bańkę lub naciśnij <b>X</b>, aby zamienić.",
      howtoTouch: "<b>Przeciągnij</b>, aby celować, i <b>puść</b>, aby strzelić. Połącz <b>3 lub więcej</b> baniek w jednym kolorze.<br>Rozbij bańki obok <b>kwiatka</b>, a zakwitnie i przemaluje sąsiadów na swój kolor – czas na reakcje łańcuchowe! Dotknij małej bańki, aby zamienić.",
    },
    ru: {
      tagline: "Собери 3 · Расцвети · Цепочка!",
      perfect: "Идеально!",
      drop: "Падают!",
      newRow: "Новый ряд!",
      bloom: "Расцвёл!",
      howto: "<b>Целься</b> <b>мышью</b> и <b>кликай</b>, чтобы стрелять (или <b>← →</b> + <b>Пробел</b>). Собирай <b>3 и больше</b> шаров одного цвета.<br>Лопни шары рядом с <b>цветком</b> — он распустится и перекрасит соседей в свой цвет для цепных реакций! Кликни маленький шар или нажми <b>X</b>, чтобы поменять.",
      howtoTouch: "<b>Веди</b>, чтобы целиться, и <b>отпусти</b>, чтобы выстрелить. Собирай <b>3 и больше</b> шаров одного цвета.<br>Лопни шары рядом с <b>цветком</b> — он распустится и перекрасит соседей в свой цвет для цепных реакций! Коснись маленького шара, чтобы поменять.",
    },
  });

  const AW = 720, AH = 1080;
  const COLS = 11, BR = 32;
  const ROW_H = BR * Math.sqrt(3);
  const X0 = (AW - COLS * 2 * BR) / 2;
  const TOPY = 112;
  const DEADLINE = 870;
  const SX = AW / 2, SY = 985;
  const NEXT_X = SX - 130, NEXT_Y = SY + 22;
  const SHOT_SPEED = 1500;
  const COLORS = ['#ff4d6d', '#ffa62b', '#ffe14d', '#4ee08a', '#3fb8ff', '#a777ff'];

  const parts = new E.Particles(1000);
  const floaters = new E.Floaters();
  const bokeh = [];
  let sprites = [];
  let spriteGray = null;

  let ox = 0, oy = 0;
  let rows, shot, current, next, aim, aiming, score, combo, misses, pops, falls, shiftY, overT, demoT, landing;
  let blooms = [];
  const BLOOM_PTS = 50;

  // ------------------------------------------------------------------ sfx
  const sfx = {
    shoot() { E.audio.tone({ f: 520, f2: 900, dur: 0.08, type: 'triangle', vol: 0.14 }); },
    bounce() { E.audio.tone({ f: 700, dur: 0.03, type: 'sine', vol: 0.06 }); },
    stick() { E.audio.tone({ f: 300, f2: 190, dur: 0.09, type: 'sine', vol: 0.22 }); },
    pop(n) {
      for (let i = 0; i < Math.min(n, 9); i++) {
        const f = 700 + Math.random() * 500 + i * 40;
        E.audio.tone({ f, f2: f * 1.6, dur: 0.07, type: 'sine', vol: 0.16, delay: i * 0.035 });
      }
    },
    drop() { E.audio.tone({ f: 1000, f2: 280, dur: 0.35, type: 'triangle', vol: 0.12 }); },
    row() {
      E.audio.noise({ filter: 'lowpass', freq: 500, dur: 0.25, vol: 0.25 });
      E.audio.tone({ f: 140, f2: 90, dur: 0.25, type: 'sine', vol: 0.3 });
    },
    swap() { E.audio.tone({ f: 880, f2: 660, dur: 0.06, type: 'triangle', vol: 0.12 }); },
    over() { [523, 440, 349, 262].forEach((f, i) => E.audio.tone({ f, dur: 0.28, type: 'triangle', vol: 0.15, delay: i * 0.12 })); },
    bloom(wave) {
      const base = 659 * Math.pow(2, Math.min(wave, 5) * 2 / 12);
      [0, 4, 7, 12].forEach((iv, i) => E.audio.tone({ f: base * Math.pow(2, iv / 12), dur: 0.4, type: 'sine', vol: 0.08, delay: 0.1 + (wave - 1) * 0.22 + i * 0.05 }));
    },
  };

  function buildSong() {
    const prog = [['f2', 'f4', 'a4', 'c5'], ['c2', 'e4', 'g4', 'c5'], ['d2', 'd4', 'f4', 'a4'], ['bb1', 'd4', 'f4', 'bb4']];
    const bass = [], mel = [], drums = [];
    const pat = [1, null, 2, 3, null, 2, 1, null, 3, null, 2, null, 1, 2, 3, null];
    prog.forEach((ch) => {
      for (let i = 0; i < 16; i++) {
        bass.push(i === 0 || i === 6 || i === 8 || i === 14 ? ch[0] : null);
        mel.push(pat[i] ? ch[pat[i]] : null);
        drums.push(i === 0 || i === 8 ? 'k' : i === 4 || i === 12 ? 'h' : null);
      }
    });
    return {
      bpm: 100,
      tracks: [
        { type: 'sine', vol: 0.3, len: 2.5, steps: bass },
        { type: 'triangle', vol: 0.06, len: 1.2, steps: mel },
        { drum: true, vol: 0.4, steps: drums },
      ],
    };
  }

  // -------------------------------------------------------------- sprites
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const f = (v) => Math.max(0, Math.min(255, Math.round(v + v * amt)));
    return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
  }
  function drawSymbol(g, s, r) {
    g.beginPath();
    if (s === 0) g.arc(0, 0, r * 0.8, 0, 6.283);
    else if (s === 1) { g.moveTo(0, -r); g.lineTo(r * 0.95, r * 0.7); g.lineTo(-r * 0.95, r * 0.7); g.closePath(); }
    else if (s === 2) g.rect(-r * 0.75, -r * 0.75, r * 1.5, r * 1.5);
    else if (s === 3) { g.moveTo(0, -r); g.lineTo(r, 0); g.lineTo(0, r); g.lineTo(-r, 0); g.closePath(); }
    else if (s === 4) {
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const rr = i % 2 ? r * 0.45 : r;
        if (i) g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); else g.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      g.closePath();
    } else {
      g.moveTo(0, r * 0.85);
      g.bezierCurveTo(-r * 1.3, -r * 0.1, -r * 0.55, -r * 1.1, 0, -r * 0.4);
      g.bezierCurveTo(r * 0.55, -r * 1.1, r * 1.3, -r * 0.1, 0, r * 0.85);
    }
    g.fill();
  }
  function makeSprites() {
    const k = E.view.scale * E.view.dpr;
    const size = Math.max(8, Math.ceil((BR * 2 + 4) * k));
    const mk = (draw) => {
      const c = document.createElement('canvas');
      c.width = c.height = size;
      const g = c.getContext('2d');
      g.scale(size / (BR * 2 + 4), size / (BR * 2 + 4));
      g.translate(BR + 2, BR + 2);
      draw(g);
      return c;
    };
    const bubble = (g, col, symbol) => {
      const gr = g.createRadialGradient(-BR * 0.35, -BR * 0.4, BR * 0.1, 0, 0, BR);
      gr.addColorStop(0, '#ffffff');
      gr.addColorStop(0.18, col);
      gr.addColorStop(1, shade(col, -0.35));
      g.fillStyle = gr;
      g.beginPath(); g.arc(0, 0, BR - 1, 0, 6.283); g.fill();
      g.strokeStyle = 'rgba(0,0,0,0.25)';
      g.lineWidth = 2;
      g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.75)';
      g.beginPath(); g.ellipse(-BR * 0.38, -BR * 0.42, BR * 0.22, BR * 0.13, -0.7, 0, 6.283); g.fill();
      if (symbol >= 0) {
        g.fillStyle = 'rgba(255,255,255,0.38)';
        drawSymbol(g, symbol, BR * 0.36);
      }
    };
    sprites = COLORS.map((col, i) => mk((g) => bubble(g, col, i)));
    spriteGray = mk((g) => bubble(g, '#6c7088', -1));
  }

  // ----------------------------------------------------------------- grid
  const rowLen = (o) => (o ? COLS - 1 : COLS);
  const cellX = (o, c) => X0 + BR + c * 2 * BR + (o ? BR : 0);
  const cellY = (i) => TOPY + BR + i * ROW_H;
  const get = (i, c) => {
    const row = rows[i];
    if (!row || c < 0 || c >= rowLen(row.o)) return -1;
    return row.c[c];
  };
  const isBud = (i, c) => !!(rows[i] && rows[i].b[c]);
  const clearCell = (i, c) => { rows[i].c[c] = -1; rows[i].b[c] = false; };
  function ensureRow(i) {
    while (rows.length <= i) {
      const o = rows.length ? 1 - rows[rows.length - 1].o : 0;
      rows.push({ o, c: new Array(rowLen(o)).fill(-1), b: new Array(rowLen(o)).fill(false) });
    }
  }
  function randomBuds(o, chance) {
    const b = new Array(rowLen(o)).fill(false);
    if (Math.random() < chance) b[E.randInt(1, rowLen(o) - 2)] = true;
    return b;
  }
  function neighbors(i, c) {
    const o = rows[i].o;
    const d = o ? [0, 1] : [-1, 0];
    const res = [[i, c - 1], [i, c + 1]];
    for (const di of [-1, 1]) {
      if (!rows[i + di]) continue;
      for (const dc of d) res.push([i + di, c + dc]);
    }
    return res.filter(([a, b]) => rows[a] && b >= 0 && b < rowLen(rows[a].o));
  }
  const hasNeighbor = (i, c) => neighbors(i, c).some(([a, b]) => get(a, b) >= 0);

  function colorsInPlay() {
    const set = new Set();
    for (const r of rows) for (const v of r.c) if (v >= 0) set.add(v);
    return [...set];
  }
  const activeColors = () => 4 + (score >= 1500 ? 1 : 0) + (score >= 4000 ? 1 : 0);
  const missLimit = () => (score < 2000 ? 6 : score < 5000 ? 5 : 4);
  function pickColor() {
    const inPlay = colorsInPlay();
    if (inPlay.length) return E.choice(inPlay);
    return E.randInt(0, activeColors() - 1);
  }
  function randomRow(o) {
    const n = activeColors();
    const cells = [];
    for (let c = 0; c < rowLen(o); c++) cells.push(c > 0 && Math.random() < 0.35 ? cells[c - 1] : E.randInt(0, n - 1));
    return cells;
  }

  function newBoard() {
    rows = [];
    const n = activeColors();
    for (let i = 0; i < 6; i++) {
      ensureRow(i);
      const r = rows[i];
      for (let c = 0; c < rowLen(r.o); c++) {
        let col = E.randInt(0, n - 1);
        if (Math.random() < 0.45) {
          const nb = neighbors(i, c).map(([a, b]) => get(a, b)).filter((v) => v >= 0);
          if (nb.length) col = E.choice(nb);
        }
        r.c[c] = col;
      }
    }
    // a few flower buds, never next to each other
    let placed = 0;
    for (let tries = 0; tries < 60 && placed < 3; tries++) {
      const i = E.randInt(1, 5), r = rows[i], c = E.randInt(0, rowLen(r.o) - 1);
      if (r.b[c] || neighbors(i, c).some(([a, b]) => isBud(a, b))) continue;
      r.b[c] = true;
      placed++;
    }
  }

  function addRowTop() {
    const o = rows.length ? 1 - rows[0].o : 0;
    rows.unshift({ o, c: randomRow(o), b: randomBuds(o, 0.4) });
    shiftY = -ROW_H;
    sfx.row();
    E.shake(6, 0.25);
    floaters.add(E.t('newRow'), AW / 2, TOPY + 40, { color: '#ffffff', size: 34, life: 0.9, vy: 20 });
  }

  function trimRows() {
    while (rows.length > 1 && rows[rows.length - 1].c.every((v) => v < 0)) rows.pop();
  }
  const lowestRow = () => {
    for (let i = rows.length - 1; i >= 0; i--) if (rows[i].c.some((v) => v >= 0)) return i;
    return -1;
  };
  const boardEmpty = () => rows.every((r) => r.c.every((v) => v < 0));

  function snap(px, py) {
    let best = null, bd = 1e12;
    const guess = Math.max(0, Math.round((py - TOPY - BR) / ROW_H));
    for (let i = Math.max(0, guess - 1); i <= guess + 1; i++) {
      ensureRow(i);
      const o = rows[i].o;
      for (let c = 0; c < rowLen(o); c++) {
        if (rows[i].c[c] >= 0) continue;
        if (i > 0 && !hasNeighbor(i, c)) continue;
        const dx = cellX(o, c) - px, dy = cellY(i) - py;
        const d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = [i, c]; }
      }
    }
    return best;
  }

  function cluster(i, c) {
    const col = get(i, c);
    const seen = new Set([i + ',' + c]);
    const out = [[i, c]];
    for (let k = 0; k < out.length; k++) {
      for (const [a, b] of neighbors(out[k][0], out[k][1])) {
        const key = a + ',' + b;
        if (seen.has(key) || get(a, b) !== col) continue;
        seen.add(key);
        out.push([a, b]);
      }
    }
    return out;
  }

  function floating() {
    const seen = new Set();
    const queue = [];
    if (rows[0]) rows[0].c.forEach((v, c) => { if (v >= 0) { seen.add('0,' + c); queue.push([0, c]); } });
    for (let k = 0; k < queue.length; k++) {
      for (const [a, b] of neighbors(queue[k][0], queue[k][1])) {
        const key = a + ',' + b;
        if (seen.has(key) || get(a, b) < 0) continue;
        seen.add(key);
        queue.push([a, b]);
      }
    }
    const out = [];
    rows.forEach((r, i) => r.c.forEach((v, c) => { if (v >= 0 && !seen.has(i + ',' + c)) out.push([i, c]); }));
    return out;
  }

  // ------------------------------------------------------------- gameplay
  function newRun() {
    score = 0;
    combo = 0;
    misses = 0;
    pops = [];
    falls = [];
    blooms.length = 0;
    shot = null;
    shiftY = 0;
    overT = -1;
    aiming = false;
    aim = -Math.PI / 2;
    demoT = 1.2;
    landing = null;
    parts.clear();
    floaters.clear();
    newBoard();
    current = pickColor();
    next = pickColor();
  }

  function fire(demo) {
    if (shot || overT >= 0) return;
    shot = { x: SX, y: SY, vx: Math.cos(aim) * SHOT_SPEED, vy: Math.sin(aim) * SHOT_SPEED, color: current, demo };
    current = next;
    next = pickColor();
    if (!demo) sfx.shoot();
  }

  function swap() {
    if (overT >= 0) return;
    const t = current;
    current = next;
    next = t;
    sfx.swap();
  }

  function setAimFrom(lx, ly) {
    let a = Math.atan2(ly - SY, lx - SX);
    if (ly > SY - 10) a = lx < SX ? -Math.PI + 0.12 : -0.12;
    aim = E.clamp(a, -Math.PI + 0.12, -0.12);
  }

  // Pops a list of cells (wave = cascade step, for staggered animation) and
  // returns the flower buds that were inside it.
  function popList(list, wave, popped) {
    const buds = [];
    list.forEach(([a, b], k) => {
      const col = get(a, b);
      pops.push({ x: cellX(rows[a].o, b), y: cellY(a), color: col, t: 0, delay: wave * 0.22 + k * 0.03, burst: false });
      if (isBud(a, b)) buds.push([a, b, col]);
      clearCell(a, b);
      popped.push([a, b]);
    });
    return buds;
  }
  function budsAround(list) {
    const out = [];
    const seen = new Set();
    for (const [a, b] of list) {
      for (const [x, y] of neighbors(a, b)) {
        const key = x + ',' + y;
        if (seen.has(key)) continue;
        seen.add(key);
        if (isBud(x, y) && get(x, y) >= 0) out.push([x, y, get(x, y)]);
      }
    }
    return out;
  }
  // Blooming: each triggered bud paints its neighbours its colour; any
  // resulting group of 3+ pops too, which can trigger more buds.
  function bloomChain(buds, popped) {
    let wave = 0, count = 0;
    while (buds.length && wave < 8) {
      wave++;
      const painted = [];
      for (const [x, y, col] of buds) {
        if (rows[x]) rows[x].b[y] = false;
        count++;
        blooms.push({ x: cellX(rows[x].o, y), y: cellY(x), color: col, t: -(wave - 1) * 0.22 - 0.06, burst: false });
        for (const [u, v] of neighbors(x, y)) {
          const cur = get(u, v);
          if (cur < 0) continue;
          if (cur !== col) rows[u].c[v] = col;
          painted.push([u, v]);
        }
        if (get(x, y) >= 0) painted.push([x, y]);
      }
      const toPop = new Map();
      for (const [u, v] of painted) {
        if (get(u, v) < 0 || toPop.has(u + ',' + v)) continue;
        const cc = cluster(u, v);
        if (cc.length >= 3) cc.forEach(([a, b]) => toPop.set(a + ',' + b, [a, b]));
      }
      const list = [...toPop.values()];
      if (!list.length) break;
      buds = popList(list, wave, popped).concat(budsAround(list));
    }
    return { count, wave };
  }

  function place(i, c, color, demo) {
    ensureRow(i);
    rows[i].c[c] = color;
    rows[i].b[c] = false;
    landing = { i, c, t: 0 };
    const cl = cluster(i, c);
    if (cl.length >= 3) {
      combo++;
      const mult = 1 + (combo - 1) * 0.5;
      const px = cellX(rows[i].o, c), py = cellY(i);
      const popped = [];
      const buds = popList(cl, 0, popped).concat(budsAround(cl));
      const bl = bloomChain(buds, popped);
      const fl = floating();
      fl.forEach(([a, b]) => {
        falls.push({ x: cellX(rows[a].o, b), y: cellY(a), vx: E.rand(-120, 120), vy: E.rand(-280, -80), color: get(a, b) });
        clearCell(a, b);
      });
      if (bl.count) floaters.add(E.t('bloom'), blooms[blooms.length - bl.count].x, blooms[blooms.length - bl.count].y - 50, { color: '#ffd0ea', size: 38, life: 1.3, vy: -40 });
      if (!demo) {
        const pts = Math.round(popped.length * 10 * mult) + fl.length * 25 + bl.count * BLOOM_PTS;
        score += pts;
        floaters.add('+' + pts, px, py, { color: '#ffffff', size: 34, life: 0.9 });
        if (fl.length) floaters.add(E.t('drop'), px, py - 44, { color: '#ffe14d', size: 30, life: 1.0 });
        sfx.pop(popped.length);
        if (bl.count) sfx.bloom(bl.wave);
        if (fl.length) sfx.drop();
        E.shake(2 + Math.min(12, popped.length + fl.length), 0.2);
      }
    } else {
      combo = 0;
      misses++;
      if (!demo) sfx.stick();
      if (misses >= missLimit()) { misses = 0; addRowTop(); }
    }
    trimRows();
    if (boardEmpty()) {
      if (!demo) {
        score += 1000;
        floaters.add(E.t('perfect'), AW / 2, AH * 0.4, { color: '#ffe14d', size: 56, life: 1.4 });
        E.audio.jingle();
      }
      rows = [];
      for (let k = 0; k < 5; k++) { ensureRow(k); rows[k].c = randomRow(rows[k].o); rows[k].b = randomBuds(rows[k].o, k ? 0.5 : 0); }
    }
    const inPlay = colorsInPlay();
    if (inPlay.indexOf(current) < 0) current = pickColor();
    if (inPlay.indexOf(next) < 0) next = pickColor();
    if (!demo) E.hud.score(score);
    const low = lowestRow();
    if (low >= 0 && cellY(low) + BR > DEADLINE) {
      if (demo) { newBoard(); return; }
      overT = 0;
      sfx.over();
      E.gameOver(score, { delay: 1.4 });
    }
  }

  function hitsBubble(x, y) {
    const lim = (2 * BR - 10) * (2 * BR - 10);
    for (let i = 0; i < rows.length; i++) {
      const cy = cellY(i);
      if (Math.abs(cy - y) > 2 * BR) continue;
      const r = rows[i];
      for (let c = 0; c < r.c.length; c++) {
        if (r.c[c] < 0) continue;
        const dx = cellX(r.o, c) - x, dy = cy - y;
        if (dx * dx + dy * dy < lim) return true;
      }
    }
    return false;
  }

  function stepShot(dt) {
    const steps = 4;
    const h = dt / steps;
    const minX = X0 + BR, maxX = X0 + COLS * 2 * BR - BR;
    for (let s = 0; s < steps; s++) {
      shot.x += shot.vx * h;
      shot.y += shot.vy * h;
      if (shot.x < minX) { shot.x = minX; shot.vx = Math.abs(shot.vx); if (!shot.demo) sfx.bounce(); }
      if (shot.x > maxX) { shot.x = maxX; shot.vx = -Math.abs(shot.vx); if (!shot.demo) sfx.bounce(); }
      if (shot.y <= TOPY + BR || hitsBubble(shot.x, shot.y)) {
        const cell = snap(shot.x, Math.max(shot.y, TOPY + BR));
        const s0 = shot;
        shot = null;
        if (cell) place(cell[0], cell[1], s0.color, s0.demo);
        return;
      }
    }
  }

  // Attract-mode aim: try a fan of angles and pick the shot that pops (and blooms) the most.
  function landingCell(a) {
    let x = SX, y = SY, vx = Math.cos(a), vy = Math.sin(a);
    const minX = X0 + BR, maxX = X0 + COLS * 2 * BR - BR;
    for (let k = 0; k < 400; k++) {
      x += vx * 8;
      y += vy * 8;
      if (x < minX) { x = minX; vx = Math.abs(vx); }
      if (x > maxX) { x = maxX; vx = -Math.abs(vx); }
      if (y <= TOPY + BR || hitsBubble(x, y)) return snap(x, Math.max(y, TOPY + BR));
    }
    return null;
  }
  function bestDemoAim() {
    let best = E.rand(-Math.PI + 0.5, -0.5), bs = -1;
    for (let k = 0; k < 40; k++) {
      const a = -Math.PI + 0.2 + (k / 39) * (Math.PI - 0.4);
      const cell = landingCell(a);
      if (!cell) continue;
      const [i, c] = cell;
      rows[i].c[c] = current;
      const cl = cluster(i, c);
      const bud = cl.length >= 3 ? budsAround(cl).length + cl.filter(([u, v]) => isBud(u, v)).length : 0;
      rows[i].c[c] = -1;
      const sc = (cl.length >= 3 ? cl.length * 10 : 0) + bud * 25 + Math.random() * 6;
      if (sc > bs) { bs = sc; best = a; }
    }
    return best;
  }

  function guidePath() {
    const pts = [];
    let x = SX, y = SY, vx = Math.cos(aim), vy = Math.sin(aim);
    const minX = X0 + BR, maxX = X0 + COLS * 2 * BR - BR;
    let bounces = 0;
    for (let k = 0; k < 150; k++) {
      x += vx * 10;
      y += vy * 10;
      if (x < minX) { x = minX; vx = Math.abs(vx); bounces++; }
      if (x > maxX) { x = maxX; vx = -Math.abs(vx); bounces++; }
      if (bounces > 2 || y <= TOPY + BR || hitsBubble(x, y)) break;
      if (k % 3 === 2) pts.push(x, y);
    }
    return pts;
  }

  // ----------------------------------------------------------------- loop
  function update(dt) {
    parts.update(dt);
    floaters.update(dt);
    shiftY += (0 - shiftY) * Math.min(1, dt * 10);
    if (landing) { landing.t += dt; if (landing.t > 0.25) landing = null; }
    for (let k = pops.length - 1; k >= 0; k--) {
      const p = pops[k];
      p.t += dt;
      if (!p.burst && p.t >= p.delay) {
        p.burst = true;
        parts.emit(p.x, p.y, { count: 9, color: [COLORS[p.color], '#ffffff'], speed: [80, 300], life: [0.3, 0.6], size: [3, 6], drag: 2.2 });
      }
      if (p.t - p.delay > 0.22) pops.splice(k, 1);
    }
    for (let k = blooms.length - 1; k >= 0; k--) {
      const b = blooms[k];
      b.t += dt;
      if (!b.burst && b.t >= 0) {
        b.burst = true;
        parts.emit(b.x, b.y, { count: 20, color: ['#ffd0ea', '#ff8fc8', COLORS[b.color], '#ffffff'], speed: [90, 380], life: [0.4, 0.9], size: [3, 7], drag: 2.4, gravity: 160 });
      }
      if (b.t > 0.8) blooms.splice(k, 1);
    }
    for (let k = falls.length - 1; k >= 0; k--) {
      const f = falls[k];
      f.vy += 1900 * dt;
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      if (f.y > AH + 60) falls.splice(k, 1);
    }
    if (overT >= 0) overT += dt;

    if (E.state === 'playing') {
      if (E.keys.ArrowLeft || E.keys.KeyA) aim = E.clamp(aim - 1.8 * dt, -Math.PI + 0.12, -0.12);
      if (E.keys.ArrowRight || E.keys.KeyD) aim = E.clamp(aim + 1.8 * dt, -Math.PI + 0.12, -0.12);
      if (shot) stepShot(dt);
    } else if (E.state === 'title') {
      if (shot) stepShot(dt);
      demoT -= dt;
      if (demoT <= 0 && !shot) {
        aim = bestDemoAim();
        fire(true);
        demoT = 1.0;
      }
    }
  }

  // --------------------------------------------------------------- render
  function drawBubble(ctx, x, y, color, scale, alpha) {
    const spr = color < 0 ? spriteGray : sprites[color];
    if (!spr) return;
    const s = (BR * 2 + 4) * (scale || 1);
    if (alpha != null) ctx.globalAlpha = alpha;
    ctx.drawImage(spr, x - s / 2, y - s / 2, s, s);
    if (alpha != null) ctx.globalAlpha = 1;
  }

  function drawFlower(ctx, x, y, size, open, rot, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rot);
    const n = 5;
    ctx.shadowColor = 'rgba(120,0,60,0.45)';
    ctx.shadowBlur = size * 0.25;
    for (let i = 0; i < n; i++) {
      ctx.rotate((Math.PI * 2) / n);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(0, -size * (0.32 + 0.18 * open), size * (0.17 + 0.07 * open), size * (0.3 + 0.12 * open), 0, 0, 6.283);
      ctx.fill();
    }
    ctx.shadowBlur = 0;
    for (let i = 0; i < n; i++) {
      ctx.rotate((Math.PI * 2) / n);
      ctx.fillStyle = '#ff8fc8';
      ctx.beginPath();
      ctx.ellipse(0, -size * (0.24 + 0.14 * open), size * (0.07 + 0.04 * open), size * (0.16 + 0.08 * open), 0, 0, 6.283);
      ctx.fill();
    }
    ctx.fillStyle = '#ffd23f';
    ctx.beginPath(); ctx.arc(0, 0, size * 0.2, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#ff9a3c';
    ctx.beginPath(); ctx.arc(0, 0, size * 0.09, 0, 6.283); ctx.fill();
    ctx.restore();
  }

  function render(ctx, view) {
    const W = view.w, H = view.h;
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#2c1a5c');
    bg.addColorStop(0.55, '#1b2f6b');
    bg.addColorStop(1, '#0e3b55');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    for (const b of bokeh) {
      const y = (((b.y * H - E.time * b.sp) % (H + 200)) + H + 200) % (H + 200) - 100;
      ctx.globalAlpha = b.a;
      ctx.fillStyle = b.c;
      ctx.beginPath(); ctx.arc(b.x * W + Math.sin(E.time * 0.5 + b.ph) * 30, y, b.r, 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.save();
    ctx.translate(ox + E.sx, oy + E.sy);
    ctx.fillStyle = 'rgba(8,10,30,0.35)';
    E.roundRect(ctx, X0 - 6, TOPY - 8, COLS * 2 * BR + 12, AH - TOPY - 20, 24);
    ctx.fill();
    const low = lowestRow();
    const danger = low >= 0 ? E.clamp((cellY(low) + BR - (DEADLINE - ROW_H * 3)) / (ROW_H * 3), 0, 1) : 0;
    ctx.strokeStyle = `rgba(255,77,109,${0.35 + danger * 0.5 * (0.5 + 0.5 * Math.sin(E.time * 8))})`;
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 10]);
    ctx.beginPath(); ctx.moveTo(X0, DEADLINE); ctx.lineTo(X0 + COLS * 2 * BR, DEADLINE); ctx.stroke();
    ctx.setLineDash([]);

    const gray = overT >= 0 ? Math.floor(overT * 18) : -1;
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      const y = cellY(i) + shiftY;
      for (let c = 0; c < r.c.length; c++) {
        const v = r.c[c];
        if (v < 0) continue;
        let sc = 1;
        if (landing && landing.i === i && landing.c === c) sc = 1 + Math.sin((landing.t / 0.25) * Math.PI) * 0.12;
        const grayed = gray >= 0 && rows.length - 1 - i < gray;
        drawBubble(ctx, cellX(r.o, c), y, grayed ? -1 : v, sc);
        if (r.b[c] && !grayed) drawFlower(ctx, cellX(r.o, c), y, BR * 0.8 * sc, 0.15 + 0.1 * Math.sin(E.time * 3 + c), Math.sin(E.time * 0.8 + i) * 0.3, 1);
      }
    }
    for (const b of blooms) {
      if (b.t < 0) continue;
      const t = b.t / 0.8;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = COLORS[b.color];
      ctx.globalAlpha = Math.max(0, 0.8 - t);
      ctx.lineWidth = 10 * (1 - t);
      ctx.beginPath(); ctx.arc(b.x, b.y + shiftY, BR * (1 + t * 2.6), 0, 6.283); ctx.stroke();
      ctx.restore();
      drawFlower(ctx, b.x, b.y + shiftY, BR * (0.8 + 1.1 * E.ease.outBack(Math.min(1, t * 2))), Math.min(1, t * 3), t * 2, Math.max(0, 1 - Math.max(0, t - 0.5) * 2));
    }
    for (const p of pops) {
      const t = (p.t - p.delay) / 0.22;
      if (t < 0) drawBubble(ctx, p.x, p.y + shiftY, p.color, 1);
      else drawBubble(ctx, p.x, p.y + shiftY, p.color, 1 + t * 0.5, Math.max(0, 1 - t));
    }
    for (const f of falls) drawBubble(ctx, f.x, f.y, f.color, 1);

    const showGuide = E.state === 'playing' && !shot && overT < 0 &&
      (E.pointer.type === 'mouse' || aiming || E.keys.ArrowLeft || E.keys.ArrowRight || E.keys.KeyA || E.keys.KeyD);
    if (showGuide) {
      const pts = guidePath();
      ctx.fillStyle = COLORS[current];
      for (let k = 0; k < pts.length; k += 2) {
        ctx.globalAlpha = 0.85 * (1 - k / pts.length);
        ctx.beginPath(); ctx.arc(pts[k], pts[k + 1], 5, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    ctx.save();
    ctx.translate(SX, SY);
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.beginPath(); ctx.arc(0, 0, BR + 22, 0, 6.283); ctx.fill();
    ctx.rotate(aim);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath(); ctx.moveTo(BR + 34, 0); ctx.lineTo(BR + 16, -11); ctx.lineTo(BR + 16, 11); ctx.closePath(); ctx.fill();
    ctx.restore();
    drawBubble(ctx, SX, SY, current, 1);
    drawBubble(ctx, NEXT_X, NEXT_Y, next, 0.68);
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(NEXT_X, NEXT_Y, BR * 0.68 + 9, -2.6, -0.9); ctx.stroke();
    ctx.beginPath(); ctx.arc(NEXT_X, NEXT_Y, BR * 0.68 + 9, 0.55, 2.2); ctx.stroke();
    const lim = missLimit();
    for (let k = 0; k < lim; k++) {
      ctx.fillStyle = k < lim - misses ? 'rgba(255,255,255,0.8)' : 'rgba(255,77,109,0.9)';
      ctx.beginPath(); ctx.arc(SX + 110 + k * 20, SY + 22, 6, 0, 6.283); ctx.fill();
    }
    if (shot) drawBubble(ctx, shot.x, shot.y, shot.color, 1);
    parts.draw(ctx, false);
    floaters.draw(ctx);
    ctx.restore();
  }

  // ----------------------------------------------------------------- game
  const game = {
    init() {
      for (let i = 0; i < 18; i++) {
        bokeh.push({ x: Math.random(), y: Math.random(), r: E.rand(20, 90), sp: E.rand(8, 30), ph: Math.random() * 6, a: E.rand(0.04, 0.12), c: E.choice(COLORS) });
      }
      makeSprites();
      newRun();
    },
    reset() {
      newRun();
      E.hud.score(0);
      E.hud.sub(`${E.t('best')}: ${E.store.get('best', 0)}`);
    },
    onTitle() { newRun(); blooms.length = 0; },
    resize(view) {
      ox = (view.w - AW) / 2;
      oy = (view.h - AH) / 2;
      if (sprites.length) makeSprites();
    },
    update,
    render,
    pointerDown(x, y) {
      const lx = x - ox, ly = y - oy;
      if (Math.hypot(lx - NEXT_X, ly - NEXT_Y) < 46) { swap(); return; }
      setAimFrom(lx, ly);
      if (E.pointer.type === 'mouse') fire(false);
      else aiming = true;
    },
    pointerMove(x, y) {
      if (E.pointer.type === 'mouse' || aiming) setAimFrom(x - ox, y - oy);
    },
    pointerUp(x, y) {
      if (!aiming) return;
      aiming = false;
      if (y - oy < SY - 20) fire(false);
    },
    keyDown(code) {
      if (code === 'Space' || code === 'ArrowUp' || code === 'KeyW' || code === 'Enter') fire(false);
      else if (code === 'KeyX' || code === 'KeyC' || code === 'ShiftLeft' || code === 'ShiftRight' || code === 'ArrowDown' || code === 'KeyS') swap();
    },
  };

  E.init(game, {
    id: 'bubble-bloom',
    title: 'Bubble Bloom',
    designW: AW,
    designH: AH,
    accent: '#ffe14d',
    accent2: '#ff6b9e',
    glow: 'rgba(255,200,90,.45)',
    bg: '#1d2357',
    pauseOnBlur: false,
    music: buildSong(),
  });
})();
