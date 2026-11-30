/*!
 * Mini portal game engine - shared by every game in this pack.
 * Classic script (no modules), no external requests. Exposes window.Engine.
 *
 * A game calls Engine.init(game, config) where game provides:
 *   init(), reset(), update(dt), render(ctx, view), resize(view)
 *   pointerDown(x,y), pointerMove(x,y), pointerUp(x,y), keyDown(code), keyUp(code)
 *   onTitle()  (optional, called whenever the title screen opens)
 * Gameplay logic must only advance while Engine.state === 'playing'.
 */
(() => {
  'use strict';

  const E = (window.Engine = {});
  const params = (() => {
    try { return new URLSearchParams(window.location.search); } catch (e) { return { get: () => null }; }
  })();

  // ------------------------------------------------------------------ utils
  E.rand = (a, b) => a + Math.random() * (b - a);
  E.randInt = (a, b) => Math.floor(a + Math.random() * (b - a + 1));
  E.choice = (arr) => arr[Math.floor(Math.random() * arr.length)];
  E.clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  E.lerp = (a, b, t) => a + (b - a) * t;
  E.dist = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);
  E.hsl = (h, s, l, a) => `hsla(${h},${s}%,${l}%,${a == null ? 1 : a})`;
  E.ease = {
    outCubic: (t) => 1 - Math.pow(1 - t, 3),
    outBack: (t) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
    inOutSine: (t) => -(Math.cos(Math.PI * t) - 1) / 2,
  };
  E.FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
  E.roundRect = (ctx, x, y, w, h, r) => {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };

  // --------------------------------------------------------------- language
  const BASE = {
    en: {
      play: 'PLAY', retry: 'PLAY AGAIN', resume: 'RESUME', menu: 'Menu', next: 'CONTINUE',
      paused: 'Paused', gameOver: 'Game Over', score: 'Score', best: 'Best', newBest: 'NEW BEST!',
      pause: 'Pause', sound: 'Sound',
    },
    tr: {
      play: 'OYNA', retry: 'TEKRAR OYNA', resume: 'DEVAM ET', menu: 'Menü', next: 'DEVAM',
      paused: 'Duraklatıldı', gameOver: 'Oyun Bitti', score: 'Skor', best: 'En İyi', newBest: 'YENİ REKOR!',
      pause: 'Duraklat', sound: 'Ses',
    },
    es: {
      play: "JUGAR",
      retry: "JUGAR DE NUEVO",
      resume: "CONTINUAR",
      menu: "Menú",
      next: "CONTINUAR",
      paused: "Pausa",
      gameOver: "Fin del juego",
      score: "Puntos",
      best: "Récord",
      newBest: "¡NUEVO RÉCORD!",
      pause: "Pausa",
      sound: "Sonido",
    },
    pt: {
      play: "JOGAR",
      retry: "JOGAR DE NOVO",
      resume: "CONTINUAR",
      menu: "Menu",
      next: "CONTINUAR",
      paused: "Pausado",
      gameOver: "Fim de jogo",
      score: "Pontos",
      best: "Recorde",
      newBest: "NOVO RECORDE!",
      pause: "Pausar",
      sound: "Som",
    },
    de: {
      play: "SPIELEN",
      retry: "NOCHMAL",
      resume: "WEITER",
      menu: "Menü",
      next: "WEITER",
      paused: "Pause",
      gameOver: "Spiel vorbei",
      score: "Punkte",
      best: "Rekord",
      newBest: "NEUER REKORD!",
      pause: "Pause",
      sound: "Ton",
    },
    fr: {
      play: "JOUER",
      retry: "REJOUER",
      resume: "REPRENDRE",
      menu: "Menu",
      next: "CONTINUER",
      paused: "Pause",
      gameOver: "Partie terminée",
      score: "Score",
      best: "Record",
      newBest: "NOUVEAU RECORD !",
      pause: "Pause",
      sound: "Son",
    },
    it: {
      play: "GIOCA",
      retry: "RIGIOCA",
      resume: "RIPRENDI",
      menu: "Menu",
      next: "CONTINUA",
      paused: "In pausa",
      gameOver: "Partita finita",
      score: "Punti",
      best: "Record",
      newBest: "NUOVO RECORD!",
      pause: "Pausa",
      sound: "Audio",
    },
    pl: {
      play: "GRAJ",
      retry: "ZAGRAJ PONOWNIE",
      resume: "WZNÓW",
      menu: "Menu",
      next: "DALEJ",
      paused: "Pauza",
      gameOver: "Koniec gry",
      score: "Wynik",
      best: "Rekord",
      newBest: "NOWY REKORD!",
      pause: "Pauza",
      sound: "Dźwięk",
    },
    ru: {
      play: "ИГРАТЬ",
      retry: "ЕЩЁ РАЗ",
      resume: "ПРОДОЛЖИТЬ",
      menu: "Меню",
      next: "ДАЛЕЕ",
      paused: "Пауза",
      gameOver: "Игра окончена",
      score: "Очки",
      best: "Рекорд",
      newBest: "НОВЫЙ РЕКОРД!",
      pause: "Пауза",
      sound: "Звук",
    },
  };
  const LANGS = Object.keys(BASE);
  const pickLang = (l) => { const k = String(l || '').toLowerCase().slice(0, 2); return LANGS.indexOf(k) >= 0 ? k : null; };
  E.lang = 'en';
  const navLangs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language];
  for (const l of navLangs) { const k = pickLang(l); if (k) { E.lang = k; break; } }
  const qLang = pickLang(params.get('lang'));
  if (qLang) E.lang = qLang;
  const strings = {};
  LANGS.forEach((l) => { strings[l] = Object.assign({}, BASE[l]); });
  E.addStrings = (dict) => {
    Object.keys(dict).forEach((l) => { strings[l] = Object.assign(strings[l] || {}, dict[l]); });
  };
  E.t = (key, vars) => {
    let s = strings[E.lang] ? strings[E.lang][key] : undefined;
    if (s == null) s = strings.en[key];
    if (s == null) s = key;
    if (vars) s = String(s).replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));
    return s;
  };
  const hasString = (key) => (strings[E.lang] && strings[E.lang][key] != null) || strings.en[key] != null;
  // Device-aware text: uses `<key>Touch` on touch devices when the game defines it.
  E.tc = (key, vars) => E.t(E.touchUI && hasString(key + 'Touch') ? key + 'Touch' : key, vars);

  // ---------------------------------------------------------------- storage
  // localStorage can throw (incognito, sandboxed iframes) - always fall back to memory.
  const mem = {};
  let storeKey = 'game';
  E.store = {
    get(k, d) {
      const key = storeKey + ':' + k;
      try {
        const v = window.localStorage.getItem(key);
        if (v != null) return JSON.parse(v);
      } catch (e) { /* ignore */ }
      return Object.prototype.hasOwnProperty.call(mem, key) ? mem[key] : d;
    },
    set(k, v) {
      const key = storeKey + ':' + k;
      mem[key] = v;
      try { window.localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* ignore */ }
    },
  };

  // ------------------------------------------------------------------ audio
  const A = (E.audio = {
    ctx: null, master: null, sfx: null, mus: null, noiseBuf: null,
    muted: false, portalMuted: false, adPaused: false, hidden: false,
    silent() { return this.muted || this.portalMuted; },
    init() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        const c = (this.ctx = new AC());
        this.master = c.createGain();
        this.master.gain.value = this.silent() ? 0 : 0.9;
        this.master.connect(c.destination);
        this.sfx = c.createGain(); this.sfx.gain.value = 0.85; this.sfx.connect(this.master);
        this.mus = c.createGain(); this.mus.gain.value = 0.38; this.mus.connect(this.master);
        const len = c.sampleRate;
        this.noiseBuf = c.createBuffer(1, len, c.sampleRate);
        const d = this.noiseBuf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      } catch (e) { this.ctx = null; }
    },
    unlock() {
      this.init();
      this.refresh();
      Music.maybeStart();
    },
    refresh() {
      const c = this.ctx;
      if (!c) return;
      const run = !this.adPaused && !this.hidden;
      if (run && c.state === 'suspended') c.resume().catch(() => {});
      if (!run && c.state === 'running') c.suspend().catch(() => {});
    },
    applyGain() {
      if (this.master) this.master.gain.setTargetAtTime(this.silent() ? 0 : 0.9, this.ctx.currentTime, 0.02);
      updateSoundBtn();
    },
    setMuted(m) {
      this.muted = !!m;
      E.store.set('muted', this.muted);
      this.applyGain();
    },
    // The portal can force audio off (CrazyGames "muteAudio" setting).
    setPortalMuted(m) {
      this.portalMuted = !!m;
      this.applyGain();
    },
    ready() { return !!this.ctx && this.ctx.state === 'running' && !this.silent(); },
    tone(o) {
      if (!this.ready()) return;
      const c = this.ctx;
      const t = o.at != null ? o.at : c.currentTime + (o.delay || 0);
      const dur = o.dur || 0.15;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = o.type || 'sine';
      osc.frequency.setValueAtTime(o.f || 440, t);
      if (o.f2) osc.frequency.exponentialRampToValueAtTime(Math.max(1, o.f2), t + dur);
      const vol = o.vol == null ? 0.3 : o.vol;
      const att = o.attack || 0.004;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + att);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(g);
      g.connect(o.bus || this.sfx);
      osc.start(t);
      osc.stop(t + dur + 0.05);
    },
    noise(o) {
      if (!this.ready() || !this.noiseBuf) return;
      const c = this.ctx;
      const t = o.at != null ? o.at : c.currentTime + (o.delay || 0);
      const dur = Math.min(o.dur || 0.2, 0.9);
      const src = c.createBufferSource();
      src.buffer = this.noiseBuf;
      const f = c.createBiquadFilter();
      f.type = o.filter || 'lowpass';
      f.frequency.setValueAtTime(o.freq || 2000, t);
      if (o.freq2) f.frequency.exponentialRampToValueAtTime(o.freq2, t + dur);
      f.Q.value = o.q || 1;
      const g = c.createGain();
      g.gain.setValueAtTime(o.vol == null ? 0.3 : o.vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(f); f.connect(g); g.connect(o.bus || this.sfx);
      src.start(t, Math.random() * Math.max(0, 0.95 - dur));
      src.stop(t + dur + 0.05);
    },
    click() { this.tone({ f: 660, f2: 990, dur: 0.07, type: 'triangle', vol: 0.18 }); },
    jingle() {
      [523, 659, 784, 1047].forEach((f, i) => this.tone({ f, dur: 0.22, type: 'triangle', vol: 0.2, delay: i * 0.09 }));
    },
  });

  // ------------------------------------------------------------------ music
  // Song: { bpm, tracks: [{ type:'triangle', vol, len (steps), attack, steps:[ 'a3' | null ] } | { drum:true, vol, steps:['k'|'s'|'h'|null] }] }
  const SEMI = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  const noteFreq = (tok) => {
    const m = /^([a-g])([#b]?)(-?\d)$/.exec(tok);
    if (!m) return 0;
    const n = SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (parseInt(m[3], 10) + 1) * 12;
    return 440 * Math.pow(2, (n - 69) / 12);
  };
  E.noteFreq = noteFreq;
  const Music = (E.music = {
    song: null, on: false, step: 0, next: 0, timer: 0,
    play(song) {
      this.stop();
      this.song = song || null;
      this.step = 0;
      this.maybeStart();
    },
    maybeStart() {
      if (!this.song || this.on || !A.ctx) return;
      this.on = true;
      this.next = A.ctx.currentTime + 0.12;
      this.tick();
    },
    stop() { this.on = false; clearTimeout(this.timer); },
    tick() {
      if (!this.on || !this.song) return;
      const c = A.ctx;
      const s = this.song;
      const spb = 60 / s.bpm / 4;
      if (this.next < c.currentTime - 0.05) this.next = c.currentTime + 0.05;
      while (this.next < c.currentTime + 0.14) {
        if (c.state === 'running' && !A.silent()) {
          for (const tr of s.tracks) {
            const tok = tr.steps[this.step % tr.steps.length];
            if (tok) playTok(tr, tok, this.next, spb);
          }
        }
        this.next += spb;
        this.step++;
      }
      this.timer = setTimeout(() => this.tick(), 30);
    },
  });
  function playTok(tr, tok, at, spb) {
    const bus = A.mus;
    const v = tr.vol == null ? 1 : tr.vol;
    if (tr.drum) {
      if (tok === 'k') A.tone({ f: 150, f2: 42, dur: 0.18, type: 'sine', vol: 0.55 * v, at, bus });
      else if (tok === 's') {
        A.noise({ filter: 'bandpass', freq: 1900, q: 0.8, dur: 0.13, vol: 0.32 * v, at, bus });
        A.tone({ f: 220, f2: 130, dur: 0.08, type: 'triangle', vol: 0.15 * v, at, bus });
      } else if (tok === 'h') A.noise({ filter: 'highpass', freq: 7500, dur: 0.035, vol: 0.14 * v, at, bus });
      return;
    }
    const f = noteFreq(tok);
    if (!f) return;
    A.tone({ f, dur: (tr.len || 1) * spb, type: tr.type || 'triangle', vol: v, attack: tr.attack || 0.006, at, bus });
  }

  // ------------------------------------------------------- particles & text
  class Particles {
    constructor(max) { this.p = []; this.max = max || 600; }
    emit(x, y, o) {
      o = o || {};
      const n = o.count || 12;
      const sp = o.speed || [60, 260];
      const lf = o.life || [0.35, 0.8];
      const sz = o.size || [2, 5];
      for (let i = 0; i < n && this.p.length < this.max; i++) {
        const ang = o.spread != null ? (o.angle || 0) + (Math.random() - 0.5) * o.spread : Math.random() * Math.PI * 2;
        const s = E.rand(sp[0], sp[1]);
        const life = E.rand(lf[0], lf[1]);
        this.p.push({
          x: x + (o.jitter ? E.rand(-o.jitter, o.jitter) : 0),
          y: y + (o.jitter ? E.rand(-o.jitter, o.jitter) : 0),
          vx: Math.cos(ang) * s, vy: Math.sin(ang) * s,
          life, max: life, size: E.rand(sz[0], sz[1]),
          color: Array.isArray(o.color) ? E.choice(o.color) : o.color || '#fff',
          g: o.gravity || 0, drag: o.drag == null ? 2 : o.drag,
          shape: o.shape || 'circle', rot: Math.random() * 6.283, vr: E.rand(-9, 9),
        });
      }
    }
    update(dt) {
      const p = this.p;
      for (let i = p.length - 1; i >= 0; i--) {
        const q = p[i];
        q.life -= dt;
        if (q.life <= 0) { p[i] = p[p.length - 1]; p.pop(); continue; }
        const d = Math.exp(-q.drag * dt);
        q.vx *= d; q.vy *= d;
        q.vy += q.g * dt;
        q.x += q.vx * dt; q.y += q.vy * dt;
        q.rot += q.vr * dt;
      }
    }
    draw(ctx, additive) {
      ctx.save();
      if (additive !== false) ctx.globalCompositeOperation = 'lighter';
      for (const q of this.p) {
        const t = q.life / q.max;
        const s = q.size * (0.35 + 0.65 * t);
        ctx.globalAlpha = Math.min(1, t * 1.6);
        if (q.shape === 'spark') {
          ctx.strokeStyle = q.color;
          ctx.lineWidth = Math.max(1, s * 0.7);
          ctx.beginPath();
          ctx.moveTo(q.x, q.y);
          ctx.lineTo(q.x - q.vx * 0.045, q.y - q.vy * 0.045);
          ctx.stroke();
        } else if (q.shape === 'square') {
          ctx.fillStyle = q.color;
          ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.rot);
          ctx.fillRect(-s, -s, s * 2, s * 2);
          ctx.restore();
        } else {
          ctx.fillStyle = q.color;
          ctx.beginPath(); ctx.arc(q.x, q.y, s, 0, 6.283); ctx.fill();
        }
      }
      ctx.restore();
    }
    clear() { this.p.length = 0; }
  }
  E.Particles = Particles;

  class Floaters {
    constructor() { this.l = []; }
    add(text, x, y, o) {
      o = o || {};
      const life = o.life || 0.9;
      this.l.push({ text: String(text), x, y, vy: o.vy == null ? -70 : o.vy, life, max: life, color: o.color || '#fff', size: o.size || 30 });
    }
    update(dt) {
      for (let i = this.l.length - 1; i >= 0; i--) {
        const f = this.l[i];
        f.life -= dt; f.y += f.vy * dt; f.vy *= Math.exp(-2.5 * dt);
        if (f.life <= 0) this.l.splice(i, 1);
      }
    }
    draw(ctx) {
      if (E.hideText) return; // set by the thumbnail recorder for text-free captures
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const f of this.l) {
        const t = f.life / f.max;
        const pop = t > 0.85 ? 1 + (t - 0.85) * 3 : 1;
        ctx.globalAlpha = Math.min(1, t * 2.5);
        ctx.font = `900 ${Math.round(f.size * pop)}px ${E.FONT}`;
        ctx.lineWidth = Math.max(3, f.size * 0.16);
        ctx.strokeStyle = 'rgba(0,0,0,0.55)';
        ctx.strokeText(f.text, f.x, f.y);
        ctx.fillStyle = f.color;
        ctx.fillText(f.text, f.x, f.y);
      }
      ctx.restore();
    }
    clear() { this.l.length = 0; }
  }
  E.Floaters = Floaters;

  // ----------------------------------------------------------------- portal
  // Bridge to whichever portal SDK the page loaded (Poki or CrazyGames).
  // With neither SDK present every call is a no-op and the game runs as is.
  const ADAPTERS = [
    {
      name: 'poki',
      detect: () => !!(window.PokiSDK && typeof window.PokiSDK.init === 'function'),
      init: () => window.PokiSDK.init(),
      keepOnInitError: true, // Poki calls stay safe after a failed init (e.g. adblock)
      loadingFinished: () => window.PokiSDK.gameLoadingFinished(),
      gameplayStart: () => window.PokiSDK.gameplayStart(),
      gameplayStop: () => window.PokiSDK.gameplayStop(),
      // Returns a promise that settles when the break is over; onStart fires when an ad really plays.
      commercialBreak: (onStart) => window.PokiSDK.commercialBreak(onStart),
    },
    {
      name: 'crazygames',
      detect: () => !!(window.CrazyGames && window.CrazyGames.SDK),
      async init() {
        const sdk = window.CrazyGames.SDK;
        await sdk.init();
        // On any other domain (e.g. self-hosted) every SDK call throws, so run without it.
        if (sdk.environment === 'disabled') throw new Error('CrazyGames SDK disabled on this domain');
        sdk.game.loadingStart();
        const apply = (st) => A.setPortalMuted(!!(st && st.muteAudio));
        apply(sdk.game.settings);
        if (typeof sdk.game.addSettingsChangeListener === 'function') sdk.game.addSettingsChangeListener(apply);
      },
      loadingFinished: () => window.CrazyGames.SDK.game.loadingStop(),
      gameplayStart: () => window.CrazyGames.SDK.game.gameplayStart(),
      gameplayStop: () => window.CrazyGames.SDK.game.gameplayStop(),
      happyTime: () => window.CrazyGames.SDK.game.happytime(),
      // CrazyGames tracks tab/focus changes itself and wants midgame ads only
      // between runs or levels, not when unpausing.
      skipAutoStop: true,
      skipAdOnResume: true,
      commercialBreak: (onStart) => new Promise((resolve) => {
        window.CrazyGames.SDK.ad.requestAd('midgame', { adStarted: onStart, adFinished: resolve, adError: resolve });
      }),
    },
  ];

  const portal = (E.portal = {
    api: null, name: 'none', playing: false,
    call(name) {
      const a = this.api;
      if (!a || typeof a[name] !== 'function') return undefined;
      try { return a[name](); } catch (e) { return undefined; }
    },
    init() {
      return new Promise((resolve) => {
        const a = ADAPTERS.find((x) => { try { return x.detect(); } catch (e) { return false; } });
        if (!a) { resolve(); return; }
        let done = false;
        const finish = (ok) => {
          if (done) return;
          done = true;
          if (ok || a.keepOnInitError) { portal.api = a; portal.name = a.name; }
          resolve();
        };
        try { Promise.resolve(a.init()).then(() => finish(true), () => finish(false)); } catch (e) { finish(false); }
        setTimeout(() => finish(false), 6000); // never hang the game if the SDK stalls
      });
    },
    loadingFinished() { this.call('loadingFinished'); },
    gameplayStart() { if (this.playing) return; this.playing = true; this.call('gameplayStart'); },
    // auto = the game paused itself because the tab or window lost focus.
    gameplayStop(auto) {
      if (!this.playing || (auto && this.api && this.api.skipAutoStop)) return;
      this.playing = false;
      this.call('gameplayStop');
    },
    happyTime() { this.call('happyTime'); },
    // kind: 'restart' | 'level' | 'resume'. Resolves when the (possible) ad is over.
    // Input is blocked meanwhile; audio is muted only while an ad actually plays.
    commercialBreak(kind) {
      const a = this.api;
      if (!a || typeof a.commercialBreak !== 'function' || (kind === 'resume' && a.skipAdOnResume)) return Promise.resolve();
      E.inputEnabled = false;
      E.keys = {};
      const done = () => { A.adPaused = false; A.refresh(); E.inputEnabled = true; };
      let p;
      try { p = a.commercialBreak(() => { A.adPaused = true; A.refresh(); }); } catch (e) { p = null; }
      return Promise.resolve(p).then(done, done);
    },
  });

  // ------------------------------------------------------------- view/input
  const view = (E.view = { w: 1280, h: 720, scale: 1, dpr: 1, cssW: 0, cssH: 0 });
  let canvas, ctx, game, cfg;
  E.state = 'boot'; // boot | title | playing | paused | over | menu | ad
  E.time = 0;
  E.inputEnabled = true;
  E.keys = {};
  E.pointer = { x: 0, y: 0, down: false, id: null, type: 'mouse' };
  E.isTouch = 'ontouchstart' in window || (navigator.maxTouchPoints || 0) > 0;
  // Which control scheme to show. Phones and tablets report a coarse pointer;
  // touch-screen laptops keep a fine (mouse) pointer and get desktop instructions.
  const mq = (q) => { try { return window.matchMedia(q).matches; } catch (e) { return false; } };
  E.touchUI = mq('(pointer: coarse)') || (E.isTouch && !mq('(hover: hover)'));
  E.sx = 0; E.sy = 0; // current screen-shake offset (logical px)

  function resize() {
    const ww = Math.max(1, window.innerWidth);
    const wh = Math.max(1, window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, cfg.maxDpr || 2);
    const s = Math.min(ww / cfg.designW, wh / cfg.designH);
    view.scale = s; view.dpr = dpr; view.cssW = ww; view.cssH = wh;
    view.w = ww / s; view.h = wh / s;
    canvas.width = Math.round(ww * dpr);
    canvas.height = Math.round(wh * dpr);
    canvas.style.width = ww + 'px';
    canvas.style.height = wh + 'px';
    if (game.resize) game.resize(view);
  }
  const toLogical = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) / view.scale, y: (e.clientY - r.top) / view.scale };
  };

  function onPointerDown(e) {
    A.unlock();
    if (e.pointerType === 'touch' || e.pointerType === 'pen') E.touchUI = true;
    else if (e.pointerType === 'mouse') E.touchUI = false;
    if (!E.inputEnabled) return;
    if (E.pointer.down && e.pointerId !== E.pointer.id) return; // ignore extra fingers
    const p = toLogical(e);
    Object.assign(E.pointer, { x: p.x, y: p.y, down: true, id: e.pointerId, type: e.pointerType || 'mouse' });
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    if (E.state === 'playing' && game.pointerDown) game.pointerDown(p.x, p.y, e);
    e.preventDefault();
  }
  function onPointerMove(e) {
    if (E.pointer.down && e.pointerId !== E.pointer.id) return;
    const p = toLogical(e);
    E.pointer.x = p.x; E.pointer.y = p.y; E.pointer.type = e.pointerType || 'mouse';
    if (!E.inputEnabled) return;
    if (E.state === 'playing' && game.pointerMove) game.pointerMove(p.x, p.y, e);
  }
  function onPointerUp(e) {
    if (e.pointerId !== E.pointer.id) return;
    const p = toLogical(e);
    E.pointer.down = false; E.pointer.id = null;
    if (!E.inputEnabled) return;
    if (E.state === 'playing' && game.pointerUp) game.pointerUp(p.x, p.y, e);
  }

  const BLOCK_KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'PageUp', 'PageDown', 'Home', 'End'];
  function onKeyDown(e) {
    if (BLOCK_KEYS.indexOf(e.code) >= 0 || e.key === ' ') e.preventDefault();
    A.unlock();
    if (!E.inputEnabled) return;
    E.keys[e.code] = true;
    if (e.repeat) return;
    if (e.code === 'Escape' || e.code === 'KeyP') {
      if (E.state === 'playing') { E.pause(); return; }
      if (E.state === 'paused') { E.resume(); return; }
    }
    if (overlayKey(e.code)) return;
    if (E.state === 'playing' && game.keyDown) game.keyDown(e.code, e);
  }
  function onKeyUp(e) {
    E.keys[e.code] = false;
    if (E.state === 'playing' && game.keyUp) game.keyUp(e.code, e);
  }

  // ------------------------------------------------------------------- DOM
  const CSS = `
:root{--accent:#4cf;--accent2:#a6f;--glow:rgba(80,200,255,.45);--bg:#05060f}
html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden;background:var(--bg);color:#fff;font-family:${E.FONT};-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;touch-action:none;overscroll-behavior:none;-webkit-text-size-adjust:100%}
#game{position:fixed;left:0;top:0;display:block;touch-action:none;outline:none}
.eg-hud{position:fixed;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;padding:calc(env(safe-area-inset-top,0px) + 10px) calc(env(safe-area-inset-right,0px) + 10px) 0 calc(env(safe-area-inset-left,0px) + 14px);pointer-events:none;z-index:5}
.eg-left{transition:opacity .25s}
.eg-hud.eg-off .eg-left{opacity:0}
.eg-score{font-weight:900;font-size:clamp(22px,5.4vmin,46px);line-height:1;text-shadow:0 3px 0 rgba(0,0,0,.35);font-variant-numeric:tabular-nums;transform-origin:left center}
.eg-score.eg-bump{animation:eg-bump .22s ease-out}
.eg-sub{margin-top:5px;font-weight:800;font-size:clamp(12px,2.8vmin,19px);opacity:.9;text-shadow:0 2px 0 rgba(0,0,0,.35)}
.eg-right{display:flex;gap:8px}
.eg-ibtn{pointer-events:auto;width:clamp(38px,7.2vmin,50px);height:clamp(38px,7.2vmin,50px);border:0;border-radius:14px;background:rgba(255,255,255,.13);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;touch-action:manipulation;transition:transform .1s,background .2s}
.eg-ibtn:hover{background:rgba(255,255,255,.22)}
.eg-ibtn:active{transform:scale(.9)}
.eg-ibtn svg{width:56%;height:56%}
.eg-ibtn.eg-hide{display:none}
.eg-overlay{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;z-index:10;background:radial-gradient(ellipse at center,rgba(5,8,25,.6),rgba(3,4,12,.86));transition:opacity .25s;touch-action:manipulation}
.eg-overlay.eg-hidden{opacity:0;pointer-events:none}
.eg-panel{box-sizing:border-box;text-align:center;padding:2vmin 4vmin;max-width:min(94vw,680px);max-height:100%;display:flex;flex-direction:column;align-items:center;gap:clamp(6px,2.1vmin,18px);animation:eg-in .38s cubic-bezier(.2,1.4,.4,1)}
.eg-title{margin:0;font-weight:900;font-size:clamp(34px,12vmin,108px);line-height:.95;letter-spacing:-.02em;background:linear-gradient(180deg,#fff 12%,var(--accent) 56%,var(--accent2));-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 4px 0 rgba(0,0,0,.4)) drop-shadow(0 0 22px var(--glow))}
.eg-title.eg-small{font-size:clamp(28px,8.5vmin,70px)}
.eg-subtitle{margin:0;font-weight:800;font-size:clamp(13px,3.3vmin,23px);opacity:.9;letter-spacing:.05em;text-transform:uppercase}
.eg-howto{font-size:clamp(12px,2.9vmin,19px);line-height:1.45;opacity:.92;max-width:34em}
.eg-howto b{color:var(--accent)}
.eg-stats{display:flex;gap:clamp(18px,7vmin,56px);justify-content:center}
.eg-stat{display:flex;flex-direction:column;align-items:center}
.eg-stat .l{font-size:clamp(11px,2.5vmin,16px);text-transform:uppercase;letter-spacing:.14em;opacity:.72;font-weight:800}
.eg-stat .v{font-size:clamp(28px,9.5vmin,72px);font-weight:900;line-height:1;font-variant-numeric:tabular-nums}
.eg-stat.eg-minor .v{font-size:clamp(20px,6vmin,44px);opacity:.85}
.eg-badge{display:inline-block;padding:.32em 1em;border-radius:999px;background:var(--accent);color:#06060c;font-weight:900;font-size:clamp(12px,3vmin,19px);letter-spacing:.06em;animation:eg-pulse .7s ease-in-out infinite alternate}
.eg-buttons{display:flex;flex-direction:column;gap:clamp(6px,1.8vmin,12px);align-items:center;margin-top:clamp(2px,1vmin,8px)}
.eg-btn{font:inherit;font-weight:900;font-size:clamp(18px,5.2vmin,32px);letter-spacing:.06em;padding:.55em 2.2em;border:0;border-radius:999px;color:#0a0a14;background:linear-gradient(180deg,#fff,var(--accent) 42%,var(--accent2));box-shadow:0 .18em 0 rgba(0,0,0,.38),0 0 1.8em var(--glow);cursor:pointer;touch-action:manipulation;animation:eg-breathe 1.8s ease-in-out infinite}
.eg-btn:active{animation:none;transform:scale(.94)}
.eg-btn.eg-alt{animation:none;font-size:clamp(13px,3.3vmin,19px);padding:.5em 1.7em;color:#fff;background:rgba(255,255,255,.13);box-shadow:none;font-weight:800}
.eg-btn.eg-alt:hover{background:rgba(255,255,255,.22)}
.eg-loading{font-weight:800;opacity:.7;letter-spacing:.2em}
@keyframes eg-in{from{opacity:0;transform:scale(.86) translateY(12px)}to{opacity:1;transform:none}}
@keyframes eg-breathe{50%{transform:scale(1.045)}}
@keyframes eg-pulse{from{transform:scale(1)}to{transform:scale(1.08)}}
@keyframes eg-bump{0%{transform:scale(1.3)}100%{transform:scale(1)}}
`;
  const ICON = {
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/></svg>',
    soundOn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.6 5.4a9.3 9.3 0 0 1 0 13.2"/></svg>',
    soundOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path d="m16 9 6 6"/><path d="m22 9-6 6"/></svg>',
  };
  let hud, scoreEl, subEl, pauseBtn, soundBtn, overlay, panel;
  let overlayShownAt = 0, overlayPrimary = null, overlayOnKey = null;

  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  function buildDom() {
    const st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
    const root = document.documentElement.style;
    root.setProperty('--accent', cfg.accent);
    root.setProperty('--accent2', cfg.accent2);
    root.setProperty('--glow', cfg.glow);
    root.setProperty('--bg', cfg.bg);

    hud = el('div', 'eg-hud eg-off');
    const left = el('div', 'eg-left');
    scoreEl = el('div', 'eg-score', '0');
    subEl = el('div', 'eg-sub');
    left.appendChild(scoreEl); left.appendChild(subEl);
    const right = el('div', 'eg-right');
    pauseBtn = el('button', 'eg-ibtn eg-hide', ICON.pause);
    pauseBtn.setAttribute('aria-label', E.t('pause'));
    pauseBtn.addEventListener('click', () => { A.unlock(); E.pause(); });
    soundBtn = el('button', 'eg-ibtn');
    soundBtn.setAttribute('aria-label', E.t('sound'));
    soundBtn.addEventListener('click', () => { A.unlock(); A.setMuted(!A.muted); A.click(); });
    right.appendChild(pauseBtn); right.appendChild(soundBtn);
    hud.appendChild(left); hud.appendChild(right);
    document.body.appendChild(hud);

    overlay = el('div', 'eg-overlay');
    panel = el('div', 'eg-panel', `<div class="eg-loading">...</div>`);
    overlay.appendChild(panel);
    document.body.appendChild(overlay);
    updateSoundBtn();
  }
  function updateSoundBtn() { if (soundBtn) soundBtn.innerHTML = A.silent() ? ICON.soundOff : ICON.soundOn; }
  function updatePauseBtn() { if (pauseBtn) pauseBtn.classList.toggle('eg-hide', E.state !== 'playing' || cfg.noPause); }

  function overlayKey(code) {
    if (!overlayPrimary && !overlayOnKey) return false;
    if (performance.now() - overlayShownAt < 450) return true;
    if (overlayOnKey && overlayOnKey(code)) return true;
    if (overlayPrimary && (code === 'Enter' || code === 'Space' || code === 'NumpadEnter')) {
      const fn = overlayPrimary;
      A.click();
      fn();
      return true;
    }
    return false;
  }

  E.ui = {
    // o: { title, small, subtitle, html, stats:[{label,value,minor}], badge, buttons:[{label, action, alt}], onKey(code), onMount(panel) }
    show(o) {
      panel.innerHTML = '';
      panel.style.animation = 'none';
      void panel.offsetWidth; // restart entry animation
      panel.style.animation = '';
      if (o.title) panel.appendChild(el('h1', 'eg-title' + (o.small ? ' eg-small' : ''), o.title));
      if (o.subtitle) panel.appendChild(el('p', 'eg-subtitle', o.subtitle));
      if (o.badge) panel.appendChild(el('div', 'eg-badge', o.badge));
      if (o.stats && o.stats.length) {
        const s = el('div', 'eg-stats');
        o.stats.forEach((st) => s.appendChild(el('div', 'eg-stat' + (st.minor ? ' eg-minor' : ''), `<span class="l">${st.label}</span><span class="v">${st.value}</span>`)));
        panel.appendChild(s);
      }
      if (o.html) panel.appendChild(el('div', 'eg-howto', o.html));
      overlayPrimary = null;
      if (o.buttons && o.buttons.length) {
        const b = el('div', 'eg-buttons');
        o.buttons.forEach((bt) => {
          const btn = el('button', 'eg-btn' + (bt.alt ? ' eg-alt' : ''), bt.label);
          btn.addEventListener('click', () => {
            if (performance.now() - overlayShownAt < 300) return;
            A.unlock(); A.click();
            bt.action();
          });
          b.appendChild(btn);
          if (!bt.alt && !overlayPrimary) overlayPrimary = bt.action;
        });
        panel.appendChild(b);
      }
      overlayOnKey = o.onKey || null;
      overlay.classList.remove('eg-hidden');
      overlayShownAt = performance.now();
      if (o.onMount) o.onMount(panel);
    },
    hide() {
      overlay.classList.add('eg-hidden');
      overlayPrimary = null;
      overlayOnKey = null;
    },
  };

  E.hud = {
    _last: null,
    score(v) {
      const s = String(v);
      if (s === this._last) return;
      this._last = s;
      scoreEl.textContent = s;
      scoreEl.classList.remove('eg-bump');
      void scoreEl.offsetWidth;
      scoreEl.classList.add('eg-bump');
    },
    sub(html) { if (subEl.innerHTML !== html) subEl.innerHTML = html; },
    show(b) { hud.classList.toggle('eg-off', !b); },
  };

  // ------------------------------------------------------------------- flow
  let playedOnce = false;

  E.showTitle = () => {
    portal.gameplayStop();
    E.state = 'title';
    E.hud.show(false);
    updatePauseBtn();
    if (game.onTitle) game.onTitle();
    const best = E.store.get('best', 0);
    E.ui.show({
      title: cfg.title,
      subtitle: E.t('tagline'),
      html: E.tc('howto'),
      stats: best > 0 ? [{ label: E.t('best'), value: best, minor: true }] : null,
      buttons: [{ label: E.t('play'), action: () => E.startGame() }],
    });
  };

  E.startGame = () => {
    E.ui.hide();
    const go = () => {
      game.reset();
      E.state = 'playing';
      E.hud.show(true);
      updatePauseBtn();
      portal.gameplayStart();
    };
    if (!playedOnce) { playedOnce = true; go(); return; }
    E.state = 'ad';
    updatePauseBtn();
    portal.commercialBreak('restart').then(go);
  };

  // Ends the run. Returns true when this is a new best score.
  E.gameOver = (score, opts) => {
    opts = opts || {};
    if (E.state !== 'playing') return false;
    E.state = 'over';
    updatePauseBtn();
    portal.gameplayStop();
    const prev = E.store.get('best', 0);
    const isNew = score > prev;
    if (isNew) E.store.set('best', score);
    if (isNew && prev > 0) portal.happyTime();
    const delay = opts.delay == null ? 0.8 : opts.delay;
    setTimeout(() => {
      if (E.state !== 'over') return;
      E.hud.show(false);
      if (isNew) A.jingle();
      E.ui.show({
        title: opts.title || E.t('gameOver'),
        small: true,
        badge: isNew && prev > 0 ? E.t('newBest') : null,
        stats: [
          { label: E.t('score'), value: score },
          { label: E.t('best'), value: Math.max(prev, score), minor: true },
        ],
        html: opts.html,
        buttons: [
          { label: E.t('retry'), action: () => E.startGame() },
          { label: E.t('menu'), alt: true, action: () => E.showTitle() },
        ],
      });
    }, delay * 1000);
    return isNew;
  };

  // auto = paused because the tab/window lost focus (not by the player).
  E.pause = (auto) => {
    if (E.state !== 'playing' || cfg.noPause) return;
    E.state = 'paused';
    E.keys = {};
    portal.gameplayStop(auto === true);
    updatePauseBtn();
    E.ui.show({
      title: E.t('paused'),
      small: true,
      buttons: [
        { label: E.t('resume'), action: () => E.resume() },
        { label: E.t('menu'), alt: true, action: () => E.showTitle() },
      ],
    });
  };

  E.resume = () => {
    if (E.state !== 'paused') return;
    E.ui.hide();
    E.state = 'ad';
    portal.commercialBreak('resume').then(() => {
      E.state = 'playing';
      updatePauseBtn();
      portal.gameplayStart();
    });
  };

  // Between levels/waves: stop gameplay and (optionally) show a panel.
  E.intermission = (o) => {
    if (E.state !== 'playing') return;
    E.state = 'menu';
    E.keys = {};
    portal.gameplayStop();
    updatePauseBtn();
    if (o) E.ui.show(o);
  };
  // Leave an intermission: possible ad, then gameplay resumes and cb runs.
  E.continuePlay = (cb) => {
    if (E.state !== 'menu') return;
    E.ui.hide();
    E.state = 'ad';
    portal.commercialBreak('level').then(() => {
      E.state = 'playing';
      updatePauseBtn();
      portal.gameplayStart();
      if (cb) cb();
    });
  };

  // ------------------------------------------------------------------- loop
  let last = 0, shakeT = 0, shakeMag = 0, hitStop = 0;
  E.shake = (mag, dur) => { shakeMag = Math.max(shakeMag, mag); shakeT = Math.max(shakeT, dur || 0.3); };
  E.hitStop = (t) => { hitStop = Math.max(hitStop, t); };

  function frame(now) {
    requestAnimationFrame(frame);
    let dt = last ? (now - last) / 1000 : 0;
    last = now;
    if (dt > 0.05) dt = 0.05;
    if (dt < 0) dt = 0;
    const frozen = E.state === 'paused' || E.state === 'ad';
    if (!frozen) {
      E.time += dt;
      if (hitStop > 0) hitStop -= dt;
      else game.update(dt);
      if (shakeT > 0) { shakeT -= dt; if (shakeT <= 0) shakeMag = 0; }
    }
    if (shakeT > 0 && shakeMag > 0 && !frozen) {
      const m = shakeMag * Math.min(1, shakeT / 0.25);
      E.sx = (Math.random() * 2 - 1) * m;
      E.sy = (Math.random() * 2 - 1) * m;
    } else if (!frozen) { E.sx = 0; E.sy = 0; }
    const k = view.scale * view.dpr;
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.shadowBlur = 0;
    game.render(ctx, view);
  }

  // ------------------------------------------------------------------- init
  E.init = (g, c) => {
    game = g;
    cfg = Object.assign({
      id: 'game', title: 'Game', designW: 1280, designH: 720,
      accent: '#4cf', accent2: '#a6f', glow: 'rgba(80,200,255,.45)', bg: '#05060f',
      pauseOnBlur: true, noPause: false, music: null,
    }, c);
    storeKey = 'pg_' + cfg.id;
    A.muted = !!E.store.get('muted', false);
    document.documentElement.lang = E.lang;

    canvas = document.getElementById('game');
    if (!canvas) { canvas = document.createElement('canvas'); canvas.id = 'game'; document.body.appendChild(canvas); }
    ctx = canvas.getContext('2d');
    E.canvas = canvas;
    E.ctx = ctx;
    buildDom();

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', () => setTimeout(resize, 120));
    window.addEventListener('wheel', (e) => e.preventDefault(), { passive: false });
    document.addEventListener('touchmove', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });
    document.addEventListener('gesturestart', (e) => e.preventDefault());
    ['pointerdown', 'touchend', 'click', 'keydown'].forEach((ev) => window.addEventListener(ev, () => A.unlock(), { capture: true, passive: true }));
    document.addEventListener('visibilitychange', () => {
      A.hidden = document.hidden;
      A.refresh();
      if (document.hidden && E.state === 'playing') E.pause(true);
    });
    window.addEventListener('blur', () => {
      E.keys = {};
      if (cfg.pauseOnBlur && E.state === 'playing') E.pause(true);
    });

    resize();
    if (game.init) game.init();
    if (cfg.music) Music.play(cfg.music);
    requestAnimationFrame(frame);
    portal.init().then(() => {
      portal.loadingFinished();
      E.showTitle();
    });
  };
})();
