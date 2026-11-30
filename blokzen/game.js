/* Blokzen - drag-and-drop block placement puzzle on an 8x8 board. */
(() => {
  'use strict';
  const E = window.Engine;

  E.addStrings({
    en: {
      tagline: 'Fit the blocks · Clear the lines',
      howto: 'Drag the pieces onto the board with the <b>mouse</b>.<br>Fill a whole <b>row</b> or <b>column</b> to clear it. No room left = game over.',
      howtoTouch: 'Drag the pieces onto the board with your <b>finger</b>.<br>Fill a whole <b>row</b> or <b>column</b> to clear it. No room left = game over.',
      noSpace: 'No room left!',
      great: 'Great!', amazing: 'Amazing!', unreal: 'Unreal!', perfect: 'Perfect clear!', combo: 'Combo x{n}',
    },
    tr: {
      tagline: 'Blokları yerleştir · Çizgileri temizle',
      howto: 'Parçaları <b>fareyle</b> sürükleyip tahtaya bırak.<br>Bir <b>satırı</b> ya da <b>sütunu</b> doldurunca patlar. Yer kalmazsa oyun biter.',
      howtoTouch: 'Parçaları <b>parmağınla</b> sürükleyip tahtaya bırak.<br>Bir <b>satırı</b> ya da <b>sütunu</b> doldurunca patlar. Yer kalmazsa oyun biter.',
      noSpace: 'Yer kalmadı!',
      great: 'Harika!', amazing: 'Muhteşem!', unreal: 'İnanılmaz!', perfect: 'Tertemiz!', combo: 'Kombo x{n}',
    },
  });

  const N = 8;
  const PALETTE = [
    ['#ff5d73', '#b92f4c'], ['#ffad33', '#c27610'], ['#ffe14d', '#bf9c16'], ['#5de87a', '#27a447'],
    ['#38d6ff', '#168fbe'], ['#7b6bff', '#4a3bc9'], ['#ff6bd6', '#b9369b'],
  ];
  const SHAPES = [
    { c: [[0, 0]], w: 0.45 },
    { c: [[0, 0], [0, 1]], w: 0.9, rot: true },
    { c: [[0, 0], [0, 1], [0, 2]], w: 1, rot: true },
    { c: [[0, 0], [0, 1], [0, 2], [0, 3]], w: 0.8, rot: true },
    { c: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]], w: 0.45, rot: true },
    { c: [[0, 0], [0, 1], [1, 0], [1, 1]], w: 1 },
    { c: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]], w: 0.3 },
    { c: [[0, 0], [1, 0], [1, 1]], w: 1, rot: true },
    { c: [[0, 0], [1, 0], [2, 0], [2, 1]], w: 0.8, rot: true, mirror: true },
    { c: [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]], w: 0.5, rot: true },
    { c: [[0, 0], [0, 1], [0, 2], [1, 1]], w: 0.7, rot: true },
    { c: [[0, 1], [0, 2], [1, 0], [1, 1]], w: 0.45, rot: true, mirror: true },
    { c: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], w: 0.4, rot: true },
  ];

  const parts = new E.Particles(900);
  const floaters = new E.Floaters();
  const blobs = [];

  let grid, pop, clearing, tray, drag, preview, score, combo, overT;
  let bx = 0, by = 0, board = 600, cell = 75, trayCell = 40, slots = [];

  // ------------------------------------------------------------------ sfx
  const sfx = {
    pick() { E.audio.tone({ f: 520, f2: 760, dur: 0.06, type: 'triangle', vol: 0.12 }); },
    place() {
      E.audio.tone({ f: 210, f2: 110, dur: 0.11, type: 'sine', vol: 0.32 });
      E.audio.noise({ filter: 'lowpass', freq: 700, dur: 0.06, vol: 0.14 });
    },
    cancel() { E.audio.tone({ f: 220, f2: 150, dur: 0.12, type: 'square', vol: 0.05 }); },
    clear(lines, cmb) {
      const base = 523.25 * Math.pow(2, ((Math.min(cmb, 8) - 1) * 2) / 12);
      const iv = [0, 4, 7, 12, 16, 19];
      for (let i = 0; i < Math.min(iv.length, lines + 2); i++) {
        E.audio.tone({ f: base * Math.pow(2, iv[i] / 12), dur: 0.28, type: 'triangle', vol: 0.15, delay: i * 0.055 });
      }
      E.audio.noise({ filter: 'highpass', freq: 5000, dur: 0.25, vol: 0.06 });
    },
    deal() { E.audio.noise({ filter: 'bandpass', freq: 900, freq2: 3200, dur: 0.22, vol: 0.07, q: 2 }); },
    over() { [392, 330, 262, 196].forEach((f, i) => E.audio.tone({ f, dur: 0.3, type: 'triangle', vol: 0.16, delay: i * 0.13 })); },
  };

  function buildSong() {
    const chords = [['c3', 'e4', 'g4', 'b4'], ['a2', 'c4', 'e4', 'g4'], ['f2', 'a3', 'c4', 'e4'], ['g2', 'b3', 'd4', 'e4']];
    const bass = [], p1 = [], p2 = [], p3 = [], arp = [], drums = [];
    const arpSeq = [1, 2, 3, null, 2, 3, 1, null];
    chords.forEach((ch) => {
      for (let i = 0; i < 16; i++) {
        bass.push(i === 0 || i === 10 ? ch[0] : null);
        p1.push(i === 0 ? ch[1] : null);
        p2.push(i === 0 ? ch[2] : null);
        p3.push(i === 0 ? ch[3] : null);
        const a = i % 2 === 0 ? arpSeq[(i / 2) % 8] : null;
        arp.push(a ? ch[a].replace(/\d$/, (d) => String(+d + 1)) : null);
        drums.push(i === 4 || i === 12 ? 'h' : null);
      }
    });
    return {
      bpm: 82,
      tracks: [
        { type: 'sine', vol: 0.3, len: 6, steps: bass },
        { type: 'triangle', vol: 0.05, len: 15, attack: 0.35, steps: p1 },
        { type: 'triangle', vol: 0.045, len: 15, attack: 0.35, steps: p2 },
        { type: 'triangle', vol: 0.04, len: 15, attack: 0.35, steps: p3 },
        { type: 'sine', vol: 0.06, len: 2.5, steps: arp },
        { drum: true, vol: 0.5, steps: drums },
      ],
    };
  }

  // --------------------------------------------------------------- pieces
  function normalize(cells) {
    let minR = 99, minC = 99, maxR = -99, maxC = -99;
    for (const [r, c] of cells) { minR = Math.min(minR, r); minC = Math.min(minC, c); maxR = Math.max(maxR, r); maxC = Math.max(maxC, c); }
    return { cells: cells.map(([r, c]) => [r - minR, c - minC]), h: maxR - minR + 1, w: maxC - minC + 1 };
  }
  function randomPiece() {
    let total = 0;
    for (const s of SHAPES) total += s.w;
    let r = Math.random() * total;
    let idx = 0;
    for (let i = 0; i < SHAPES.length; i++) { r -= SHAPES[i].w; if (r <= 0) { idx = i; break; } }
    const s = SHAPES[idx];
    let cells = s.c.map((x) => x.slice());
    if (s.rot) { const k = E.randInt(0, 3); for (let i = 0; i < k; i++) cells = cells.map(([a, b]) => [b, -a]); }
    if (s.mirror && Math.random() < 0.5) cells = cells.map(([a, b]) => [a, -b]);
    const n = normalize(cells);
    n.color = idx % PALETTE.length;
    return n;
  }
  const fits = (pc, r0, c0) => {
    for (const [r, c] of pc.cells) {
      const rr = r0 + r, cc = c0 + c;
      if (rr < 0 || cc < 0 || rr >= N || cc >= N || grid[rr * N + cc] >= 0) return false;
    }
    return true;
  };
  const anyFit = (pc) => {
    for (let r = 0; r <= N - pc.h; r++) for (let c = 0; c <= N - pc.w; c++) if (fits(pc, r, c)) return true;
    return false;
  };

  function deal() {
    const set = [randomPiece(), randomPiece(), randomPiece()];
    if (!set.some(anyFit)) {
      for (let k = 0; k < 60; k++) { const pc = randomPiece(); if (anyFit(pc)) { set[0] = pc; break; } }
    }
    tray = set.map((pc, i) => ({ piece: pc, x: slots[i].x + 500, y: slots[i].y, s: trayCell * 0.4, fit: true, delay: i * 0.07 }));
    refreshFits();
    sfx.deal();
  }
  function refreshFits() { for (const t of tray) if (t) t.fit = anyFit(t.piece); }

  // ------------------------------------------------------------- gameplay
  function resetBoard() {
    grid = new Array(N * N).fill(-1);
    pop = new Float32Array(N * N);
    clearing = [];
    drag = null;
    preview = null;
    score = 0;
    combo = 0;
    overT = -1;
    parts.clear();
    floaters.clear();
    deal();
  }

  function dragTopLeft() {
    const pc = tray[drag.i].piece;
    const lift = drag.touch ? pc.h * cell * 0.5 + cell * 1.15 : 0;
    return { x: drag.x - (pc.w * cell) / 2, y: drag.y - lift - (pc.h * cell) / 2 };
  }

  function fullLines(g) {
    const rows = [], cols = [];
    for (let r = 0; r < N; r++) { let ok = true; for (let c = 0; c < N; c++) if (g[r * N + c] < 0) { ok = false; break; } if (ok) rows.push(r); }
    for (let c = 0; c < N; c++) { let ok = true; for (let r = 0; r < N; r++) if (g[r * N + c] < 0) { ok = false; break; } if (ok) cols.push(c); }
    return { rows, cols };
  }

  function updatePreview() {
    preview = null;
    if (!drag) return;
    const pc = tray[drag.i].piece;
    const tl = dragTopLeft();
    const c0 = Math.round((tl.x - bx) / cell);
    const r0 = Math.round((tl.y - by) / cell);
    if (!fits(pc, r0, c0)) return;
    const filled = grid.slice();
    for (const [r, c] of pc.cells) filled[(r0 + r) * N + c0 + c] = pc.color;
    const fl = fullLines(filled);
    preview = { r0, c0, rows: fl.rows, cols: fl.cols };
  }

  function place(i, r0, c0) {
    const pc = tray[i].piece;
    for (const [r, c] of pc.cells) { const k = (r0 + r) * N + c0 + c; grid[k] = pc.color; pop[k] = 1; }
    tray[i] = null;
    score += pc.cells.length;

    const { rows, cols } = fullLines(grid);
    const lines = rows.length + cols.length;
    const pr = r0 + pc.h / 2, pcc = c0 + pc.w / 2;
    if (lines > 0) {
      combo++;
      const set = new Set();
      rows.forEach((r) => { for (let c = 0; c < N; c++) set.add(r * N + c); });
      cols.forEach((c) => { for (let r = 0; r < N; r++) set.add(r * N + c); });
      let sx = 0, sy = 0;
      set.forEach((k) => {
        const r = Math.floor(k / N), c = k % N;
        clearing.push({ r, c, color: grid[k], t: 0, delay: 0.028 * (Math.abs(r + 0.5 - pr) + Math.abs(c + 0.5 - pcc)), burst: false });
        grid[k] = -1;
        sx += bx + (c + 0.5) * cell;
        sy += by + (r + 0.5) * cell;
      });
      const mult = 1 + (combo - 1) * 0.5;
      let pts = Math.round(10 * lines * lines * mult);
      const cx = sx / set.size, cy = sy / set.size;
      let word = lines >= 4 ? E.t('unreal') : lines === 3 ? E.t('amazing') : lines === 2 ? E.t('great') : null;
      if (grid.every((v) => v < 0)) { pts += 300; word = E.t('perfect'); }
      score += pts;
      floaters.add('+' + pts, cx, cy, { color: '#fff', size: cell * 0.62, life: 1.0 });
      if (word) floaters.add(word, cx, cy - cell * 0.85, { color: PALETTE[pc.color][0], size: cell * 0.7, life: 1.25, vy: -50 });
      if (combo > 1) floaters.add(E.t('combo', { n: combo }), cx, cy + cell * 0.8, { color: '#ffe14d', size: cell * 0.48, life: 1.1, vy: -40 });
      sfx.clear(lines, combo);
      E.shake(3 + lines * 2.5, 0.25);
    } else {
      combo = 0;
      sfx.place();
      parts.emit(bx + pcc * cell, by + pr * cell, { count: 8, color: PALETTE[pc.color][0], speed: [40, 160], life: [0.2, 0.4], size: [2, 4] });
    }

    if (tray.every((t) => !t)) deal();
    else refreshFits();
    E.hud.score(score);
    if (!tray.some((t) => t && t.fit)) {
      overT = 0;
      sfx.over();
      E.gameOver(score, { delay: 1.6, title: E.t('noSpace') });
    }
  }

  // --------------------------------------------------------------- layout
  function layout(view) {
    const W = view.w, H = view.h;
    const top = 100;
    if (W / H > 1.05) {
      const avH = H - top - 40;
      board = Math.min(avH, (W - 120) / 1.45);
      const trayW = board * 0.4;
      const total = board + 50 + trayW;
      bx = (W - total) / 2;
      by = top + (avH - board) / 2;
      slots = [0, 1, 2].map((i) => ({ x: bx + board + 50 + trayW / 2, y: by + (board * (i + 0.5)) / 3, w: trayW, h: board / 3 }));
    } else {
      const avH = H - top - 30;
      board = Math.min(W - 40, avH / 1.42);
      bx = (W - board) / 2;
      const trayH = board * 0.38;
      const totalH = board + 26 + trayH;
      by = top + Math.max(0, (avH - totalH) / 2);
      slots = [0, 1, 2].map((i) => ({ x: bx + (board * (i + 0.5)) / 3, y: by + board + 26 + trayH / 2, w: board / 3, h: trayH }));
    }
    cell = board / N;
    trayCell = Math.min(cell * 0.6, (slots[0].w * 0.86) / 5, (slots[0].h * 0.86) / 5);
  }

  // --------------------------------------------------------------- render
  function drawBlock(ctx, x, y, s, colorIdx, alpha) {
    const pal = PALETTE[colorIdx];
    const g = s * 0.05;
    const r = s * 0.17;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = pal[1];
    E.roundRect(ctx, x + g, y + g, s - 2 * g, s - 2 * g, r);
    ctx.fill();
    ctx.fillStyle = pal[0];
    E.roundRect(ctx, x + g, y + g, s - 2 * g, s - 2 * g - s * 0.11, r);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    E.roundRect(ctx, x + g + s * 0.13, y + g + s * 0.1, s * 0.34, s * 0.12, s * 0.06);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  function drawGray(ctx, x, y, s) {
    const g = s * 0.05;
    ctx.fillStyle = '#4a4f6e';
    E.roundRect(ctx, x + g, y + g, s - 2 * g, s - 2 * g, s * 0.17);
    ctx.fill();
  }
  function drawPiece(ctx, pc, cx, cy, s, alpha) {
    const x0 = cx - (pc.w * s) / 2, y0 = cy - (pc.h * s) / 2;
    for (const [r, c] of pc.cells) drawBlock(ctx, x0 + c * s, y0 + r * s, s, pc.color, alpha);
  }

  function render(ctx, view) {
    const W = view.w, H = view.h;
    const bg = ctx.createLinearGradient(0, 0, W * 0.3, H);
    bg.addColorStop(0, '#24124a');
    bg.addColorStop(1, '#0a1838');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    for (const b of blobs) {
      const x = b.x * W + Math.sin(E.time * b.sp + b.ph) * 60;
      const y = b.y * H + Math.cos(E.time * b.sp * 0.8 + b.ph) * 50;
      const gr = ctx.createRadialGradient(x, y, 0, x, y, b.r);
      gr.addColorStop(0, b.c);
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gr;
      ctx.fillRect(x - b.r, y - b.r, b.r * 2, b.r * 2);
    }

    ctx.save();
    ctx.translate(E.sx, E.sy);
    const pad = cell * 0.16;
    ctx.fillStyle = 'rgba(6,8,26,0.72)';
    E.roundRect(ctx, bx - pad, by - pad, board + pad * 2, board + pad * 2, pad * 1.4);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = 'rgba(120,130,220,0.12)';
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        E.roundRect(ctx, bx + c * cell + cell * 0.06, by + r * cell + cell * 0.06, cell * 0.88, cell * 0.88, cell * 0.16);
        ctx.fill();
      }
    }

    const pv = preview && drag ? preview : null;
    const pvPiece = pv ? tray[drag.i].piece : null;
    const pulse = 0.55 + 0.45 * Math.sin(E.time * 10);
    const hl = new Set();
    if (pv) {
      pv.rows.forEach((r) => { for (let c = 0; c < N; c++) hl.add(r * N + c); });
      pv.cols.forEach((c) => { for (let r = 0; r < N; r++) hl.add(r * N + c); });
    }
    const grayUpTo = overT >= 0 ? Math.floor(overT * 60) : -1;
    for (let k = 0; k < N * N; k++) {
      const v = grid[k];
      if (v < 0) continue;
      const r = Math.floor(k / N), c = k % N;
      const s = cell * (1 + pop[k] * 0.14);
      const x = bx + c * cell - (s - cell) / 2, y = by + r * cell - (s - cell) / 2;
      if (k < grayUpTo) { drawGray(ctx, x, y, s); continue; }
      drawBlock(ctx, x, y, s, hl.has(k) ? pvPiece.color : v, 1);
    }
    if (pv) {
      for (const [r, c] of pvPiece.cells) drawBlock(ctx, bx + (pv.c0 + c) * cell, by + (pv.r0 + r) * cell, cell, pvPiece.color, 0.38);
      if (hl.size) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = `rgba(255,255,255,${0.12 * pulse})`;
        hl.forEach((k) => {
          const r = Math.floor(k / N), c = k % N;
          E.roundRect(ctx, bx + c * cell + cell * 0.05, by + r * cell + cell * 0.05, cell * 0.9, cell * 0.9, cell * 0.17);
          ctx.fill();
        });
        ctx.restore();
      }
    }
    for (const cl of clearing) {
      const t = (cl.t - cl.delay) / 0.32;
      if (t < 0) { drawBlock(ctx, bx + cl.c * cell, by + cl.r * cell, cell, cl.color, 1); continue; }
      const s = cell * (1 - E.ease.outCubic(Math.min(1, t)) * 0.9);
      const x = bx + (cl.c + 0.5) * cell - s / 2, y = by + (cl.r + 0.5) * cell - s / 2;
      drawBlock(ctx, x, y, s, cl.color, Math.max(0, 1 - t * 0.6));
      ctx.globalAlpha = Math.max(0, 1 - t * 1.6);
      ctx.fillStyle = '#fff';
      E.roundRect(ctx, x, y, s, s, s * 0.17);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    for (let i = 0; i < 3; i++) {
      const t = tray[i];
      if (!t || (drag && drag.i === i)) continue;
      drawPiece(ctx, t.piece, t.x, t.y, t.s, t.fit ? 1 : 0.3);
    }
    if (drag && tray[drag.i]) {
      const t = tray[drag.i];
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 10;
      drawPiece(ctx, t.piece, t.x, t.y, t.s, 1);
      ctx.restore();
    }
    parts.draw(ctx, false);
    floaters.draw(ctx);
    ctx.restore();
  }

  // ----------------------------------------------------------------- loop
  function update(dt) {
    parts.update(dt);
    floaters.update(dt);
    for (let k = 0; k < N * N; k++) if (pop[k] > 0) pop[k] = Math.max(0, pop[k] - dt * 5);
    for (let i = clearing.length - 1; i >= 0; i--) {
      const cl = clearing[i];
      cl.t += dt;
      if (!cl.burst && cl.t >= cl.delay) {
        cl.burst = true;
        parts.emit(bx + (cl.c + 0.5) * cell, by + (cl.r + 0.5) * cell, {
          count: 6, color: [PALETTE[cl.color][0], '#fff'], speed: [80, 320], life: [0.35, 0.7],
          size: [cell * 0.05, cell * 0.11], shape: 'square', gravity: 700, drag: 1,
        });
      }
      if (cl.t - cl.delay > 0.32) clearing.splice(i, 1);
    }
    if (overT >= 0) overT += dt;
    const k = 1 - Math.exp(-dt * 18);
    for (let i = 0; i < 3; i++) {
      const t = tray[i];
      if (!t) continue;
      if (t.delay > 0) { t.delay -= dt; continue; }
      let tx = slots[i].x, ty = slots[i].y, ts = trayCell, kk = k;
      if (drag && drag.i === i) {
        const tl = dragTopLeft();
        tx = tl.x + (t.piece.w * cell) / 2;
        ty = tl.y + (t.piece.h * cell) / 2;
        ts = cell;
        kk = Math.min(1, k * 2.2);
      }
      t.x += (tx - t.x) * kk;
      t.y += (ty - t.y) * kk;
      t.s += (ts - t.s) * k;
    }
  }

  function makeDecor() {
    // A friendly face on the title-screen board.
    const art = ['........', '.##..##.', '.##..##.', '........', '#......#', '.#....#.', '..####..', '........'];
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (art[r][c] === '#') grid[r * N + c] = (r + c) % PALETTE.length;
  }

  const game = {
    init() {
      for (let i = 0; i < 7; i++) {
        blobs.push({
          x: Math.random(), y: Math.random(), r: E.rand(180, 420), sp: E.rand(0.1, 0.3), ph: Math.random() * 6,
          c: E.choice(['rgba(255,93,115,0.16)', 'rgba(56,214,255,0.14)', 'rgba(123,107,255,0.18)', 'rgba(255,225,77,0.1)']),
        });
      }
      layout(E.view);
      resetBoard();
      makeDecor();
    },
    reset() {
      resetBoard();
      E.hud.score(0);
      E.hud.sub(`${E.t('best')}: ${E.store.get('best', 0)}`);
    },
    onTitle() { resetBoard(); makeDecor(); },
    resize(view) {
      layout(view);
      if (tray) tray.forEach((t, i) => { if (t) { t.x = slots[i].x; t.y = slots[i].y; t.s = trayCell; } });
    },
    update,
    render,
    pointerDown(x, y) {
      if (drag || overT >= 0) return;
      for (let i = 0; i < 3; i++) {
        const t = tray[i];
        if (!t) continue;
        const s = slots[i];
        if (Math.abs(x - s.x) < s.w / 2 && Math.abs(y - s.y) < s.h / 2) {
          drag = { i, x, y, touch: E.pointer.type !== 'mouse' };
          sfx.pick();
          updatePreview();
          return;
        }
      }
    },
    pointerMove(x, y) {
      if (!drag) return;
      drag.x = x;
      drag.y = y;
      updatePreview();
    },
    pointerUp(x, y) {
      if (!drag) return;
      drag.x = x;
      drag.y = y;
      updatePreview();
      const pv = preview;
      const i = drag.i;
      drag = null;
      preview = null;
      if (pv) place(i, pv.r0, pv.c0);
      else sfx.cancel();
    },
  };

  E.init(game, {
    id: 'blokzen',
    title: 'Blokzen',
    designW: 720,
    designH: 1080,
    accent: '#ffd23f',
    accent2: '#ff5d9e',
    glow: 'rgba(255,170,80,.45)',
    bg: '#160f33',
    pauseOnBlur: false,
    music: buildSong(),
  });
})();
