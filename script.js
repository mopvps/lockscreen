/* ============================================================
   LIVING CANVAS — CONFIG REFERENCE
   Edit config.json to customize. Refresh browser to see changes.
   (Must be served over http — start.bat does it. On file:// the
   browser blocks fetch and the FALLBACK_CONFIG below is used.)
   ============================================================

   ┌─ PARTICLE TYPES ────────────────────────────────────────┐
   │ Nature:    stars, sparkles, snow, leaves, dandelion,    │
   │            pollen, embers, pineNeedles, rain, heavyRain │
   │ Magical:   petals, fireflies, fairyDust, orbs,          │
   │            bubbles, runes, sparks                       │
   │ Party:     confetti, hearts, musicNotes, coins,         │
   │            emojiRain                                    │
   │ Sci-fi:    matrix, binary, pixelRain, neonParticles     │
   │ Creatures: butterflies, bees, dragonflies, bats, birds  │
   │ Weather:   blizzard, sandstorm, hail                    │
   │ Rising:    balloons, lanterns, smoke, steam, jellyfish  │
   │ Aesthetic: feathers, paperPlanes, cranes, ribbons,      │
   │            inkDrops                                     │
   │ Seasonal:  christmas, halloween, valentines, newYear    │
   │            (mixes — each particle picks a sub-type)     │
   │ Extras:    tinsel, gift, ghost, spider, rosePetal,      │
   │            rose, streamer                               │
   └─────────────────────────────────────────────────────────┘

   ┌─ RANDOM EVENTS ─────────────────────────────────────────┐
   │ shootingStar, seagull, auroraFlash, petalGust,          │
   │ lightning, ufo, meteor, plane, rainbow, fireworks       │
   └─────────────────────────────────────────────────────────┘

   ┌─ EXAMPLE THEME BLOCK for config.json ───────────────────┐
   │ {                                                       │
   │   "id": "myTheme",                                      │
   │   "name": "My Theme",                                   │
   │   "image": "images/myimage.jpg",                        │
   │   "glowColor": "#F97316",                               │
   │   "particles": {                                        │
   │     "type": "snow",       // see PARTICLE TYPES         │
   │     "count": 80,          // 20-200                     │
   │     "color": "#FFFFFF",   // hex                        │
   │     "size": 4,            // 1-10                       │
   │     "speed": 0.6,         // 0.1-3                      │
   │     "direction": "fall",  // fall|rise|drift|zigzag     │
   │     "pattern": "sway",    // straight|sway|spin|        │
   │                           //   tumble|zigzag|flap       │
   │     "opacity": 0.8,       // 0-1, upper bound           │
   │     "rotation": true      // false pins the angle       │
   │   },                                                    │
   │   "randomEvent": "shootingStar",  // see RANDOM EVENTS  │
   │   "randomEventInterval": 15       // seconds            │
   │ }                                                       │
   │                                                         │
   │ Only type/count/color/size/speed are required — the     │
   │ rest fall back to each type's own defaults, so older    │
   │ configs keep working untouched.                         │
   │ Multi-coloured types (leaves, confetti, balloons,       │
   │ butterflies, neonParticles, pixelRain, embers, coins,   │
   │ hearts, sandstorm, pollen, jellyfish, smoke, cranes,    │
   │ ribbons, inkDrops, fairyDust, sparks, matrix, binary)   │
   │ carry their own palette and ignore "color".             │
   └─────────────────────────────────────────────────────────┘

   ┌─ SETTINGS (config.json → settings) ─────────────────────┐
   │ defaultTheme        - id of theme to load first         │
   │ hintText            - bottom text                       │
   │ kenBurnsDuration    - background zoom cycle (sec)       │
   │ parallaxStrength    - mouse parallax intensity (0-50)   │
   │ tilt3DStrength      - 3D tilt intensity (0-20)          │
   │ cursorTrail         - true/false                        │
   │ cursorTrailMax      - max trail particles (10-50)       │
   │ clockBreathing      - true/false pulse effect           │
   │ glowPulse           - true/false clock glow             │
   │ rippleOnClick       - true/false click ripple           │
   │ particles           - true/false show particles         │
   │ randomEvents        - true/false trigger events         │
   └─────────────────────────────────────────────────────────┘

   Pure vanilla JS. No frameworks, no CDN libraries. Nothing
   below hardcodes a theme — adding one is a config.json edit
   plus an image in images/.
   ============================================================ */

(function () {
  'use strict';

  /* Opened straight from disk (file://) fetch() is blocked by CORS, so
     this identical copy of config.json is used as the fallback. Serve
     the folder over http and config.json wins instead. */
  var FALLBACK_CONFIG = {
    settings: {
      defaultTheme: 'galaxy',
      hintText: '',
      kenBurnsDuration: 32,
      parallaxStrength: 20,
      tilt3DStrength: 6,
      videoMode: 'pingpong',
      showFullscreenButton: false,
      cursorTrail: true,
      cursorTrailMax: 30,
      clockBreathing: true,
      glowPulse: false,
      rippleOnClick: true,
      particles: true,
      randomEvents: true
    },
    themes: [
      {
        id: 'aurora', name: 'Aurora', image: 'images/aurora%20borealis.jpg', glowColor: '#4ADE80',
        particles: {
          type: 'sparkles', count: 70, color: '#D9FFF1', size: 2.4, speed: 0.35,
          direction: 'rise', pattern: 'sway', opacity: 0.9, rotation: true
        },
        randomEvent: 'auroraFlash', randomEventInterval: 14
      },
      {
        id: 'sakura', name: 'Sakura', image: 'images/sakura_1.mp4', reverseVideo: 'images/sakura_rev.mp4', videoMode: 'pingpong', glowColor: '#F472B6',
        particles: {
          type: 'petals', count: 18, color: '#FFC2DB', size: 12, speed: 5,
          direction: 'fall', pattern: 'sway', opacity: 0.4
        },
        randomEvent: 'petalGust', randomEventInterval: 10
      },
      {
        id: 'city', name: 'City', image: 'images/city_night.jpg', glowColor: '#60A5FA',
        particles: { type: 'rain', count: 130, color: '#BFD8F2', size: 1.1, speed: 2.6 },
        randomEvent: 'lightning', randomEventInterval: 18
      },
      {
        id: 'galaxy', name: 'Galaxy', image: 'images/galaxy.jpg', glowColor: '#A78BFA',
        particles: { type: 'stars', count: 110, color: '#FFFFFF', size: 1.9, speed: 0.5 },
        randomEvent: 'shootingStar', randomEventInterval: 11
      },
      {
        id: 'ocean', name: 'Ocean', image: 'images/ocean_sunset.jpg', glowColor: '#FB923C',
        particles: { type: 'fireflies', count: 34, color: '#FFD9A8', size: 4.2, speed: 0.3 },
        randomEvent: 'leaves', randomEventInterval: 15
      },
      {
        id: 'white', name: 'Minimal White', image: 'images/white.jpg', glowColor: '#4ADE80',
        particles: { type: 'dandelion', count: 34, color: '#C9CFC6', size: 5, speed: 0.4, opacity: 0.7 },
        randomEvent: 'petalGust', randomEventInterval: 8
      }
    ]
  };

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- dom ---------- */

  var root = document.documentElement;
  var app = document.getElementById('app');
  var sceneEl = document.getElementById('scene');
  var bgLayers = [document.getElementById('bgA'), document.getElementById('bgB')];
  var bgVideos = [document.getElementById('bgVideoA'), document.getElementById('bgVideoB')].filter(Boolean);
  var dotsEl = document.getElementById('dots');
  var dateEl = document.getElementById('date');
  var clockEl = document.getElementById('clock');
  var glowEl = document.getElementById('glow');
  var eventsEl = document.getElementById('events');
  var ripplesEl = document.getElementById('ripples');
  var hintEl = document.getElementById('hint');
  var fxCanvas = document.getElementById('fxCanvas');
  var trailCanvas = document.getElementById('trailCanvas');
  var fsBtn = document.getElementById('fsBtn');

  /* ---------- helpers ---------- */

  function isVideoUrl(url) {
    return typeof url === 'string' && /\.(mp4|webm|ogg|mov)($|\?)/i.test(url);
  }

  var rand = function (a, b) { return a + Math.random() * (b - a); };
  var pad = function (n) { return n < 10 ? '0' + n : String(n); };

  function hexToRgb(hex) {
    var h = String(hex).replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function rgba(hex, a) {
    var c = hexToRgb(hex);
    return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + a + ')';
  }

  /* ============================================================
     CONFIG
     ============================================================ */

  function loadConfig() {
    return fetch('config.json', { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('config ' + r.status);
        return r.json();
      })
      .catch(function () { return FALLBACK_CONFIG; })
      .then(function (cfg) {
        if (!cfg || !cfg.themes || !cfg.themes.length) cfg = FALLBACK_CONFIG;
        cfg.settings = cfg.settings || {};
        return cfg;
      });
  }

  function preloadImages(cfg) {
    cfg.themes.forEach(function (t) {
      var media = t.video || t.image;
      if (media && !isVideoUrl(media)) {
        var img = new Image();
        img.src = media;
      }
    });
  }

  /* ============================================================
     FLIP CLOCK
     ============================================================ */

  /* 0.6s fall, then the rise starts at 0.3s and runs 0.6s = 0.9s total */
  var FLIP_TOTAL = 900;
  var SETTLE_STATIC = 600;

  var cards = [];
  var lastDate = '';

  var DAYS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
  var MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  function buildCard(el) {
    return {
      el: el,
      unit: el.dataset.unit,
      top: el.querySelector('.card-top span'),
      bottom: el.querySelector('.card-bottom span'),
      flipTop: el.querySelector('.card-flip-top span'),
      flipBottom: el.querySelector('.card-flip-bottom span'),
      t1: 0,
      t2: 0
    };
  }

  function setInstant(card, value) {
    clearTimeout(card.t1);
    clearTimeout(card.t2);
    card.el.classList.remove('flipping');
    card.top.textContent = value;
    card.bottom.textContent = value;
    card.flipTop.textContent = value;
    card.flipBottom.textContent = value;
    card.el.dataset.current = value;
  }

  function flip(card, value) {
    var prev = card.el.dataset.current;
    if (prev === value) return;

    if (reduced) { setInstant(card, value); return; }

    clearTimeout(card.t1);
    clearTimeout(card.t2);

    /* 1. falling half carries the OLD digit */
    card.flipTop.textContent = prev;
    /* 2. rising half carries the NEW digit */
    card.flipBottom.textContent = value;

    /* The static top takes the new digit right now, not at the end: the
       falling half covers it completely until it turns past 90deg, where
       its hidden backface makes it vanish — and the new digit is already
       waiting underneath. The static bottom keeps the OLD digit, which is
       what stays visible until the rising half sweeps over it. */
    card.top.textContent = value;
    card.bottom.textContent = prev;

    /* 3. run it */
    card.el.classList.remove('flipping');
    void card.el.offsetWidth;
    card.el.classList.add('flipping');

    /* 4a. by 600ms the rising half covers the bottom, so the static
           bottom can safely swap to the new digit */
    card.t1 = setTimeout(function () {
      card.bottom.textContent = value;
    }, SETTLE_STATIC);

    /* 4b. when the rise lands, drop .flipping and reset both flaps */
    card.t2 = setTimeout(function () {
      card.el.classList.remove('flipping');
      card.top.textContent = value;
      card.bottom.textContent = value;
      card.flipTop.textContent = value;
      card.flipBottom.textContent = value;
    }, FLIP_TOTAL);

    card.el.dataset.current = value;
  }

  function readTime(now) {
    return {
      hours: pad(now.getHours()),
      minutes: pad(now.getMinutes()),
      seconds: pad(now.getSeconds())
    };
  }

  function tick() {
    var now = new Date();
    var t = readTime(now);
    for (var i = 0; i < cards.length; i++) flip(cards[i], t[cards[i].unit]);

    var str = DAYS[now.getDay()] + ' · ' + now.getDate() + ' ' +
      MONTHS[now.getMonth()] + ' ' + now.getFullYear();
    if (str !== lastDate) {
      lastDate = str;
      dateEl.textContent = str;
    }
  }

  function initClock(cfg) {
    var nodes = document.querySelectorAll('.flip-card');
    for (var i = 0; i < nodes.length; i++) cards.push(buildCard(nodes[i]));

    var t = readTime(new Date());
    for (var j = 0; j < cards.length; j++) setInstant(cards[j], t[cards[j].unit]);
    tick();

    setTimeout(function () {
      tick();
      setInterval(tick, 1000);
    }, 1000 - (Date.now() % 1000));

    if (cfg.settings.clockBreathing && !reduced) clockEl.classList.add('is-breathing');
  }

  /* ============================================================
     PARTICLES (canvas)
     ============================================================ */

  var fx = fxCanvas.getContext('2d');
  var trailCtx = trailCanvas.getContext('2d');
  var vw = 0, vh = 0, dpr = 1;

  var particles = [];
  var pConf = null;

  function sizeCanvases() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    vw = window.innerWidth;
    vh = window.innerHeight;

    [fxCanvas, trailCanvas].forEach(function (c) {
      c.width = Math.round(vw * dpr);
      c.height = Math.round(vh * dpr);
    });
    fx.setTransform(dpr, 0, 0, dpr, 0, 0);
    trailCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /* pre-rendered soft dot — far cheaper than shadowBlur per particle */
  function makeGlowSprite(color, size) {
    var r = Math.max(6, size * 6);
    var c = document.createElement('canvas');
    c.width = c.height = r * 2;
    var g = c.getContext('2d');
    var grad = g.createRadialGradient(r, r, 0, r, r, r);
    grad.addColorStop(0, rgba(color, 0.95));
    grad.addColorStop(0.35, rgba(color, 0.4));
    grad.addColorStop(1, rgba(color, 0));
    g.fillStyle = grad;
    g.beginPath();
    g.arc(r, r, r, 0, Math.PI * 2);
    g.fill();
    return c;
  }

  /* ---------- shared drawing helpers ---------- */

  var TAU = Math.PI * 2;
  var EMOJI_FONT = '"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
  var SYMBOL_FONT = '"Segoe UI Symbol","Apple Symbols",system-ui,sans-serif';
  var MONO_FONT = '"JetBrains Mono",ui-monospace,monospace';

  var spriteCache = {};

  function glowSpriteFor(color) {
    if (!spriteCache[color]) spriteCache[color] = makeGlowSprite(color, 3);
    return spriteCache[color];
  }

  function dot(x, y, r, color, alpha) {
    fx.globalAlpha = alpha;
    fx.fillStyle = color;
    fx.beginPath();
    fx.arc(x, y, Math.max(0.4, r), 0, TAU);
    fx.fill();
  }

  function glow(x, y, radius, color, alpha) {
    var s = glowSpriteFor(color);
    fx.globalAlpha = alpha;
    fx.drawImage(s, x - radius, y - radius, radius * 2, radius * 2);
  }

  function glyph(ch, x, y, size, color, alpha, rot, scaleX, font) {
    fx.save();
    fx.globalAlpha = alpha;
    fx.translate(x, y);
    if (rot) fx.rotate(rot);
    if (scaleX != null && scaleX !== 1) fx.scale(scaleX, 1);
    fx.font = (size * 2.6).toFixed(1) + 'px ' + (font || EMOJI_FONT);
    fx.textAlign = 'center';
    fx.textBaseline = 'middle';
    fx.fillStyle = color;
    fx.fillText(ch, 0, 0);
    fx.restore();
  }

  /* run a shape draw inside a translate/rotate/scale transform */
  function shape(x, y, rot, scaleX, alpha, fn) {
    fx.save();
    fx.globalAlpha = alpha;
    fx.translate(x, y);
    if (rot) fx.rotate(rot);
    if (scaleX != null && scaleX !== 1) fx.scale(scaleX, 1);
    fn();
    fx.restore();
  }

  function petalPath(r) {
    fx.beginPath();
    fx.moveTo(0, -r);
    fx.bezierCurveTo(r, -r * 0.6, r * 0.8, r * 0.7, 0, r);
    fx.bezierCurveTo(-r * 0.8, r * 0.7, -r, -r * 0.6, 0, -r);
  }

  /* Realistic Sakura Petal with authentic top cleft/notch and organic flanks */
  function sakuraPetalPath(r) {
    fx.beginPath();
    fx.moveTo(0, -r * 0.76);
    fx.bezierCurveTo(r * 0.24, -r * 1.02, r * 0.62, -r * 0.96, r * 0.72, -r * 0.58);
    fx.bezierCurveTo(r * 0.84, -r * 0.1, r * 0.52, r * 0.62, 0, r * 0.95);
    fx.bezierCurveTo(-r * 0.52, r * 0.62, -r * 0.84, -r * 0.1, -r * 0.72, -r * 0.58);
    fx.bezierCurveTo(-r * 0.62, -r * 0.96, -r * 0.24, -r * 1.02, 0, -r * 0.76);
    fx.closePath();
  }

  function heartPath(r) {
    fx.beginPath();
    fx.moveTo(0, r * 0.75);
    fx.bezierCurveTo(-r * 1.5, -r * 0.2, -r * 0.6, -r * 1.25, 0, -r * 0.45);
    fx.bezierCurveTo(r * 0.6, -r * 1.25, r * 1.5, -r * 0.2, 0, r * 0.75);
  }

  function wing(r, up) {
    fx.beginPath();
    fx.moveTo(0, 0);
    fx.quadraticCurveTo(r * 1.1, -r * up, r * 1.5, r * 0.35);
    fx.quadraticCurveTo(r * 0.8, r * 0.75, 0, 0);
  }

  var pulse = function (t, phase, lo, hi) {
    return lo + (hi - lo) * (0.5 + 0.5 * Math.sin(t + phase));
  };

  /* ============================================================
     PARTICLE TYPE REGISTRY

     Each entry says how one type moves and how it draws itself:
       dir      default direction  — fall | rise | drift | zigzag
       pattern  default motion     — straight | sway | spin | tumble |
                                     zigzag | flap
       vx, vy   base velocity ranges in px/s, multiplied by config speed
       palette  optional colour list; when present the config "color"
                is ignored (the type is inherently multi-coloured)
       chars    optional glyph list drawn with fillText
       font     font used for chars (emoji font by default)
       sizeMul  scale relative to the config size
       step     optional per-frame behaviour hook (p, dt, time)
       draw     required — (p, x, time); x is the swayed draw position
     ============================================================ */

  var T = {};

  /* ---------- nature ---------- */

  T.stars = {
    dir: 'drift', pattern: 'straight', vx: [-2, 2], vy: [-2, 2],
    draw: function (p, x, t) { dot(x, p.y, p.r, p.color, p.a * pulse(t * 2, p.phase, 0.35, 1)); }
  };

  T.sparkles = {
    dir: 'rise', pattern: 'sway', vx: [-10, 10], vy: [-16, -4],
    draw: function (p, x, t) {
      var s = pulse(t * 2.2, p.phase, 0.4, 1);
      glow(x, p.y, p.r * 3, p.color, p.a * s * 0.55);
      dot(x, p.y, p.r * 0.45, p.color, p.a * s);
    }
  };

  T.snow = {
    dir: 'fall', pattern: 'sway', vx: [-6, 6], vy: [18, 42], sizeMul: 1.1,
    draw: function (p, x) {
      shape(x, p.y, p.rot, 1, p.a * 0.92, function () {
        fx.strokeStyle = p.color;
        fx.lineWidth = Math.max(0.7, p.r * 0.26);
        fx.lineCap = 'round';
        fx.beginPath();
        for (var i = 0; i < 3; i++) {
          var ang = (Math.PI / 3) * i;
          var dx = Math.cos(ang) * p.r, dy = Math.sin(ang) * p.r;
          fx.moveTo(-dx, -dy);
          fx.lineTo(dx, dy);
        }
        fx.stroke();
      });
    }
  };

  T.leaves = {
    dir: 'fall', pattern: 'tumble', vx: [-46, -12], vy: [28, 66], sizeMul: 1.5,
    palette: ['#C92A2A', '#E8590C', '#F08C00', '#D9480F', '#E67700'],
    draw: function (p, x) {
      shape(x, p.y, p.rot, p.scaleX, p.a, function () {
        fx.fillStyle = p.color;
        petalPath(p.r);
        fx.fill();
        fx.strokeStyle = 'rgba(0,0,0,0.18)';
        fx.lineWidth = Math.max(0.5, p.r * 0.12);
        fx.beginPath();
        fx.moveTo(0, -p.r);
        fx.lineTo(0, p.r);
        fx.stroke();
      });
    }
  };

  T.dandelion = {
    dir: 'drift', pattern: 'sway', vx: [-14, 14], vy: [-8, 14], sizeMul: 1.3,
    draw: function (p, x) {
      shape(x, p.y, p.rot, 1, p.a * 0.85, function () {
        fx.strokeStyle = p.color;
        fx.lineWidth = Math.max(0.5, p.r * 0.14);
        fx.beginPath();
        for (var i = 0; i < 8; i++) {
          var ang = (TAU / 8) * i;
          fx.moveTo(0, 0);
          fx.lineTo(Math.cos(ang) * p.r, Math.sin(ang) * p.r);
        }
        fx.stroke();
        dot(0, 0, p.r * 0.22, p.color, p.a);
      });
    }
  };

  T.pollen = {
    dir: 'drift', pattern: 'straight', vx: [-14, 14], vy: [-14, 14], sizeMul: 0.6,
    palette: ['#FFE066', '#FFD43B', '#FCC419'],
    draw: function (p, x, t) { dot(x, p.y, p.r, p.color, p.a * pulse(t * 1.6, p.phase, 0.4, 0.9)); }
  };

  T.embers = {
    dir: 'rise', pattern: 'sway', vx: [-16, 16], vy: [-70, -24],
    palette: ['#FB923C', '#F97316', '#FDBA74', '#EA580C'],
    draw: function (p, x, t) {
      var fade = Math.min(1, p.y / (vh * 0.75));      /* dim near the top */
      var f = pulse(t * 5, p.phase, 0.55, 1) * fade;
      glow(x, p.y, p.r * 3.2, p.color, p.a * f * 0.6);
      dot(x, p.y, p.r * 0.5, '#FFF7ED', p.a * f);
    }
  };

  T.pineNeedles = {
    dir: 'fall', pattern: 'spin', vx: [-24, 10], vy: [40, 90], sizeMul: 2.2,
    palette: ['#2F9E44', '#37B24D', '#2B8A3E'],
    draw: function (p, x) {
      shape(x, p.y, p.rot, 1, p.a * 0.9, function () {
        fx.strokeStyle = p.color;
        fx.lineWidth = Math.max(0.7, p.r * 0.13);
        fx.lineCap = 'round';
        fx.beginPath();
        fx.moveTo(0, -p.r);
        fx.lineTo(0, p.r);
        fx.stroke();
      });
    }
  };

  T.rain = {
    dir: 'fall', pattern: 'straight', vx: [-60, -30], vy: [420, 700], sizeMul: 0.6,
    draw: function (p, x) {
      fx.globalAlpha = p.a * 0.55;
      fx.strokeStyle = p.color;
      fx.lineWidth = Math.max(0.8, p.r);
      fx.beginPath();
      fx.moveTo(x, p.y);
      fx.lineTo(x - p.vx * 0.03, p.y - Math.max(12, p.vy * 0.035));
      fx.stroke();
    }
  };

  T.heavyRain = {
    dir: 'fall', pattern: 'straight', vx: [-190, -110], vy: [760, 1150], sizeMul: 1.1,
    draw: function (p, x) {
      fx.globalAlpha = p.a * 0.6;
      fx.strokeStyle = p.color;
      fx.lineWidth = Math.max(1.2, p.r * 1.2);
      fx.lineCap = 'round';
      fx.beginPath();
      fx.moveTo(x, p.y);
      fx.lineTo(x - p.vx * 0.035, p.y - p.vy * 0.035);
      fx.stroke();
    }
  };

  /* ---------- magical ---------- */

  T.petals = {
    dir: 'fall', pattern: 'tumble', vx: [-36, -8], vy: [24, 58], sizeMul: 1.35,
    draw: function (p, x) {
      shape(x, p.y, p.rot, p.scaleX, p.a * 0.94, function () {
        var r = p.r;
        var isBack = (p.scaleX != null && p.scaleX < 0);

        // Realistic multi-stop Sakura gradient: Deep coral-blush base -> soft petal pink -> pearl white cleft tip
        var grad = fx.createLinearGradient(0, r * 0.95, 0, -r * 0.85);
        if (isBack) {
          grad.addColorStop(0, '#E57373');
          grad.addColorStop(0.35, '#F06292');
          grad.addColorStop(0.8, '#FFB2C9');
          grad.addColorStop(1, '#FFCDD2');
        } else {
          grad.addColorStop(0, '#F06292');
          grad.addColorStop(0.35, p.color || '#FFB6C1');
          grad.addColorStop(0.78, '#FFE4EC');
          grad.addColorStop(1, '#FFF5F8');
        }

        // 1. Petal Body with organic Sakura cleft silhouette
        fx.fillStyle = grad;
        sakuraPetalPath(r);
        fx.fill();

        // 2. Delicate translucent central vein (midrib)
        fx.strokeStyle = isBack ? 'rgba(216, 27, 96, 0.32)' : 'rgba(233, 30, 99, 0.22)';
        fx.lineWidth = Math.max(0.6, r * 0.08);
        fx.lineCap = 'round';
        fx.beginPath();
        fx.moveTo(0, r * 0.85);
        fx.quadraticCurveTo(r * 0.08, 0, 0, -r * 0.35);
        fx.stroke();

        // 3. Subtle rim specular highlight
        fx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
        fx.lineWidth = Math.max(0.4, r * 0.05);
        fx.stroke();
      });
    }
  };

  T.fireflies = {
    dir: 'drift', pattern: 'straight', vx: [-8, 8], vy: [-8, 8],
    step: function (p, dt) {
      p.wander += rand(-0.35, 0.35);
      p.vx = Math.max(-24, Math.min(24, p.vx + Math.cos(p.wander) * 4 * dt));
      p.vy = Math.max(-24, Math.min(24, p.vy + Math.sin(p.wander) * 4 * dt));
    },
    draw: function (p, x, t) { glow(x, p.y, p.r * 4, p.color, p.a * pulse(t * 1.4, p.phase, 0.35, 1)); }
  };

  T.fairyDust = {
    dir: 'fall', pattern: 'sway', vx: [-12, 12], vy: [14, 40],
    palette: ['#FFF3BF', '#FFE8CC', '#E5DBFF', '#FFFFFF'],
    draw: function (p, x, t) {
      var s = pulse(t * 4, p.phase, 0.3, 1);
      glow(x, p.y, p.r * 3.4, p.color, p.a * s * 0.5);
      shape(x, p.y, t * 1.5 + p.phase, 1, p.a * s, function () {
        fx.strokeStyle = p.color;
        fx.lineWidth = Math.max(0.6, p.r * 0.35);
        fx.beginPath();
        fx.moveTo(-p.r, 0); fx.lineTo(p.r, 0);
        fx.moveTo(0, -p.r); fx.lineTo(0, p.r);
        fx.stroke();
      });
    }
  };

  T.orbs = {
    dir: 'drift', pattern: 'straight', vx: [-10, 10], vy: [-10, 10], sizeMul: 1.6,
    draw: function (p, x, t) {
      var s = pulse(t * 1.1, p.phase, 0.7, 1.25);
      glow(x, p.y, p.r * 3.4 * s, p.color, p.a * 0.55);
      dot(x, p.y, p.r * 0.7 * s, p.color, p.a * 0.85);
    }
  };

  T.bubbles = {
    dir: 'rise', pattern: 'sway', vx: [-8, 8], vy: [-58, -20], sizeMul: 1.8,
    step: function (p, dt) {
      /* pop near the top: shrink and fade out over the last stretch */
      if (p.y < vh * 0.16) { p.a -= dt * 1.6; p.r += dt * p.r * 0.9; }
    },
    draw: function (p, x) {
      if (p.a <= 0) return;
      fx.globalAlpha = Math.max(0, p.a) * 0.5;
      fx.strokeStyle = p.color;
      fx.lineWidth = Math.max(0.7, p.r * 0.12);
      fx.beginPath();
      fx.arc(x, p.y, p.r, 0, TAU);
      fx.stroke();
      dot(x - p.r * 0.35, p.y - p.r * 0.35, p.r * 0.16, '#FFFFFF', Math.max(0, p.a) * 0.8);
    }
  };

  T.runes = {
    dir: 'drift', pattern: 'spin', vx: [-10, 10], vy: [-14, 6], sizeMul: 1.4,
    chars: ['✦', '✧', '✩', '✪'], font: SYMBOL_FONT,
    draw: function (p, x, t) {
      var s = pulse(t * 1.7, p.phase, 0.45, 1);
      glow(x, p.y, p.r * 3, p.color, p.a * s * 0.4);
      glyph(p.ch, x, p.y, p.r, p.color, p.a * s, p.rot, 1, SYMBOL_FONT);
    }
  };

  T.sparks = {
    dir: 'rise', pattern: 'zigzag', vx: [-30, 30], vy: [-190, -90], sizeMul: 0.7,
    palette: ['#FFD43B', '#FFA94D', '#FFFFFF'],
    draw: function (p, x, t) {
      var f = Math.random() < 0.12 ? 0.25 : 1;         /* flicker */
      glow(x, p.y, p.r * 2.6, p.color, p.a * 0.5 * f);
      dot(x, p.y, p.r * 0.6, '#FFFFFF', p.a * f);
    }
  };

  /* ---------- party ---------- */

  T.confetti = {
    dir: 'fall', pattern: 'tumble', vx: [-40, 40], vy: [70, 150], sizeMul: 1.4,
    palette: ['#F97316', '#F472B6', '#60A5FA', '#4ADE80', '#FACC15', '#A78BFA'],
    draw: function (p, x) {
      shape(x, p.y, p.rot, p.scaleX, p.a, function () {
        fx.fillStyle = p.color;
        fx.fillRect(-p.r * 0.5, -p.r, p.r, p.r * 2);
      });
    }
  };

  T.hearts = {
    dir: 'rise', pattern: 'sway', vx: [-12, 12], vy: [-46, -16], sizeMul: 1.3,
    palette: ['#F472B6', '#FB7185', '#EF4444', '#FDA4AF'],
    draw: function (p, x, t) {
      var s = pulse(t * 3, p.phase, 0.88, 1.12);
      shape(x, p.y, 0, 1, p.a * 0.9, function () {
        fx.scale(s, s);
        fx.fillStyle = p.color;
        heartPath(p.r);
        fx.fill();
      });
    }
  };

  T.musicNotes = {
    dir: 'rise', pattern: 'sway', vx: [-14, 14], vy: [-50, -20], sizeMul: 1.4,
    chars: ['♪', '♫', '♬'], font: SYMBOL_FONT,
    draw: function (p, x) {
      glyph(p.ch, x, p.y, p.r, p.color, p.a * 0.9, Math.sin(p.phase) * 0.25, 1, SYMBOL_FONT);
    }
  };

  T.coins = {
    dir: 'fall', pattern: 'spin', vx: [-16, 16], vy: [90, 190], sizeMul: 1.4,
    palette: ['#FACC15', '#FDE047', '#EAB308'],
    draw: function (p, x, t) {
      var flat = Math.abs(Math.cos(t * 3 + p.phase));   /* spinning edge-on */
      shape(x, p.y, 0, Math.max(0.08, flat), p.a, function () {
        fx.fillStyle = p.color;
        fx.beginPath();
        fx.arc(0, 0, p.r, 0, TAU);
        fx.fill();
        fx.strokeStyle = 'rgba(255,255,255,0.65)';
        fx.lineWidth = Math.max(0.6, p.r * 0.14);
        fx.beginPath();
        fx.arc(0, 0, p.r * 0.66, 0, TAU);
        fx.stroke();
      });
    }
  };

  T.emojiRain = {
    dir: 'fall', pattern: 'spin', vx: [-20, 20], vy: [70, 160], sizeMul: 1.8,
    chars: ['🍕', '🚀', '🎨', '🎉', '⭐', '🌟', '💫'],
    draw: function (p, x) { glyph(p.ch, x, p.y, p.r, p.color, p.a, p.rot); }
  };

  /* ---------- sci-fi ---------- */

  var KATAKANA = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミム01';

  T.matrix = {
    dir: 'fall', pattern: 'straight', vx: [0, 0], vy: [120, 300], sizeMul: 1.6,
    palette: ['#22C55E', '#4ADE80', '#16A34A'], font: MONO_FONT,
    chars: KATAKANA.split(''),
    step: function (p, dt) {
      /* swap glyph now and then, like a scrambling column; the old one
         slides into the tail behind it */
      if (Math.random() < dt * 6) {
        p.trail.pop();
        p.trail.unshift(p.ch);
        p.ch = KATAKANA[(Math.random() * KATAKANA.length) | 0];
      }
    },
    draw: function (p, x) {
      /* fading tail above the head */
      for (var i = 3; i >= 1; i--) {
        glyph(p.trail[i - 1], x, p.y - i * p.r * 2.4, p.r, p.color, p.a * (0.22 / i), 0, 1, MONO_FONT);
      }
      glyph(p.ch, x, p.y, p.r, '#DCFCE7', p.a, 0, 1, MONO_FONT);
    }
  };

  T.binary = {
    dir: 'fall', pattern: 'straight', vx: [0, 0], vy: [90, 240], sizeMul: 1.4,
    palette: ['#22C55E', '#4ADE80'], chars: ['0', '1'], font: MONO_FONT,
    draw: function (p, x, t) {
      var s = pulse(t * 2, p.phase, 0.5, 1);
      glow(x, p.y, p.r * 2.2, p.color, p.a * s * 0.35);
      glyph(p.ch, x, p.y, p.r, p.color, p.a * s, 0, 1, MONO_FONT);
    }
  };

  T.pixelRain = {
    dir: 'fall', pattern: 'straight', vx: [0, 0], vy: [120, 280], sizeMul: 1.5,
    palette: ['#F97316', '#22D3EE', '#A3E635', '#F472B6', '#FACC15', '#60A5FA'],
    draw: function (p, x) {
      var g = p.r * 2;
      fx.globalAlpha = p.a;
      fx.fillStyle = p.color;
      /* snap to an 8-bit style grid */
      fx.fillRect(Math.round(x / g) * g, Math.round(p.y / g) * g, g, g);
    }
  };

  T.neonParticles = {
    dir: 'drift', pattern: 'straight', vx: [-18, 18], vy: [-18, 18], sizeMul: 1.1,
    palette: ['#22D3EE', '#F472B6', '#A78BFA', '#4ADE80', '#FB7185'],
    draw: function (p, x, t) {
      var s = pulse(t * 2.4, p.phase, 0.6, 1);
      glow(x, p.y, p.r * 5, p.color, p.a * s * 0.7);
      dot(x, p.y, p.r * 0.5, '#FFFFFF', p.a * s);
    }
  };

  /* ---------- creatures ---------- */

  T.butterflies = {
    dir: 'drift', pattern: 'flap', vx: [-34, 34], vy: [-18, 18], sizeMul: 1.8,
    palette: ['#F472B6', '#60A5FA', '#FACC15', '#FB923C', '#A78BFA'],
    step: function (p, dt) { p.vy += Math.sin(p.phase * 1.3) * 6 * dt; },
    draw: function (p, x) {
      shape(x, p.y, Math.atan2(p.vy, p.vx) + Math.PI / 2, p.scaleX, p.a * 0.92, function () {
        fx.fillStyle = p.color;
        wing(p.r, 1.1); fx.fill();
        fx.save(); fx.scale(-1, 1); wing(p.r, 1.1); fx.fill(); fx.restore();
        fx.fillStyle = 'rgba(30,30,30,0.75)';
        fx.fillRect(-p.r * 0.07, -p.r * 0.5, p.r * 0.14, p.r);
      });
    }
  };

  T.bees = {
    dir: 'zigzag', pattern: 'zigzag', vx: [-40, 40], vy: [-14, 14], sizeMul: 1.1,
    step: function (p, dt, t) { p.vy = Math.sin(t * 3 + p.phase) * 26; },
    draw: function (p, x, t) {
      shape(x, p.y, Math.sin(t * 3 + p.phase) * 0.3, 1, p.a, function () {
        fx.fillStyle = '#FACC15';
        fx.beginPath();
        fx.ellipse(0, 0, p.r, p.r * 0.66, 0, 0, TAU);
        fx.fill();
        fx.fillStyle = '#1A1A1A';
        fx.fillRect(-p.r * 0.25, -p.r * 0.66, p.r * 0.22, p.r * 1.32);
        fx.fillRect(p.r * 0.25, -p.r * 0.66, p.r * 0.22, p.r * 1.32);
        fx.fillStyle = 'rgba(255,255,255,0.6)';
        fx.beginPath();
        fx.ellipse(0, -p.r * 0.7, p.r * 0.55, p.r * 0.3, 0, 0, TAU);
        fx.fill();
      });
    }
  };

  T.dragonflies = {
    dir: 'drift', pattern: 'straight', vx: [-50, 50], vy: [-20, 20], sizeMul: 2,
    palette: ['#22D3EE', '#4ADE80', '#60A5FA'],
    step: function (p, dt) {
      /* hover, then dart */
      if (Math.random() < dt * 0.5) { p.vx = rand(-160, 160); p.vy = rand(-60, 60); }
      p.vx *= (1 - dt * 0.8);
      p.vy *= (1 - dt * 0.8);
    },
    draw: function (p, x, t) {
      shape(x, p.y, Math.atan2(p.vy, p.vx), 1, p.a, function () {
        fx.strokeStyle = p.color;
        fx.lineWidth = Math.max(0.9, p.r * 0.16);
        fx.beginPath();
        fx.moveTo(-p.r, 0);
        fx.lineTo(p.r, 0);
        fx.stroke();
        fx.globalAlpha = p.a * 0.4;
        fx.fillStyle = '#FFFFFF';
        var flap = 0.35 + 0.65 * Math.abs(Math.sin(t * 18 + p.phase));
        fx.beginPath();
        fx.ellipse(0, -p.r * 0.4 * flap, p.r * 0.75, p.r * 0.22, -0.3, 0, TAU);
        fx.ellipse(0, p.r * 0.4 * flap, p.r * 0.75, p.r * 0.22, 0.3, 0, TAU);
        fx.fill();
      });
    }
  };

  T.bats = {
    dir: 'drift', pattern: 'flap', vx: [-70, 70], vy: [-30, 30], sizeMul: 2.2,
    step: function (p, dt) {
      if (Math.random() < dt * 1.6) { p.vx += rand(-70, 70); p.vy += rand(-50, 50); }
      p.vx = Math.max(-140, Math.min(140, p.vx));
      p.vy = Math.max(-70, Math.min(70, p.vy));
    },
    draw: function (p, x, t) {
      var flap = 0.35 + 0.65 * Math.abs(Math.sin(t * 7 + p.phase));
      shape(x, p.y, 0, 1, p.a * 0.85, function () {
        fx.fillStyle = p.color;
        fx.beginPath();
        fx.moveTo(0, 0);
        fx.quadraticCurveTo(-p.r * 0.7, -p.r * flap, -p.r * 1.5, p.r * 0.1);
        fx.quadraticCurveTo(-p.r * 0.8, p.r * 0.25, 0, p.r * 0.3);
        fx.quadraticCurveTo(p.r * 0.8, p.r * 0.25, p.r * 1.5, p.r * 0.1);
        fx.quadraticCurveTo(p.r * 0.7, -p.r * flap, 0, 0);
        fx.fill();
      });
    }
  };

  T.birds = {
    dir: 'drift', pattern: 'flap', vx: [40, 95], vy: [-6, 6], sizeMul: 1.6,
    flock: true,
    draw: function (p, x, t) {
      var flap = Math.sin(t * 5 + p.phase) * 0.5;
      shape(x, p.y, 0, 1, p.a * 0.7, function () {
        fx.strokeStyle = p.color;
        fx.lineWidth = Math.max(0.9, p.r * 0.2);
        fx.lineCap = 'round';
        fx.beginPath();
        fx.moveTo(-p.r, flap * p.r * 0.5);
        fx.quadraticCurveTo(-p.r * 0.4, -p.r * 0.45, 0, 0);
        fx.quadraticCurveTo(p.r * 0.4, -p.r * 0.45, p.r, flap * p.r * 0.5);
        fx.stroke();
      });
    }
  };

  /* ---------- weather ---------- */

  T.blizzard = {
    dir: 'fall', pattern: 'sway', vx: [-320, -180], vy: [180, 340],
    draw: function (p, x) {
      fx.globalAlpha = p.a * 0.85;
      fx.strokeStyle = p.color;
      fx.lineWidth = Math.max(0.9, p.r * 0.8);
      fx.lineCap = 'round';
      fx.beginPath();
      fx.moveTo(x, p.y);
      fx.lineTo(x - p.vx * 0.02, p.y - p.vy * 0.02);
      fx.stroke();
    }
  };

  T.sandstorm = {
    dir: 'drift', pattern: 'sway', vx: [-420, -220], vy: [-20, 30], sizeMul: 0.8,
    palette: ['#C2A177', '#A9855A', '#D8BE95', '#8C6C46'],
    draw: function (p, x) {
      fx.globalAlpha = p.a * 0.5;
      fx.strokeStyle = p.color;
      fx.lineWidth = Math.max(0.8, p.r);
      fx.beginPath();
      fx.moveTo(x, p.y);
      fx.lineTo(x - p.vx * 0.025, p.y);
      fx.stroke();
    }
  };

  T.hail = {
    dir: 'fall', pattern: 'straight', vx: [-10, 10], vy: [620, 980],
    draw: function (p, x) {
      dot(x, p.y, p.r, p.color, p.a * 0.9);
      dot(x - p.r * 0.3, p.y - p.r * 0.3, p.r * 0.28, '#FFFFFF', p.a);
    }
  };

  /* ---------- rising / physics ---------- */

  T.balloons = {
    dir: 'rise', pattern: 'sway', vx: [-8, 8], vy: [-42, -18], sizeMul: 3.2,
    palette: ['#EF4444', '#F97316', '#FACC15', '#4ADE80', '#60A5FA', '#F472B6'],
    draw: function (p, x) {
      var tilt = Math.sin(p.phase) * 0.18;
      shape(x, p.y, tilt, 1, p.a, function () {
        fx.fillStyle = p.color;
        fx.beginPath();
        fx.ellipse(0, 0, p.r * 0.82, p.r, 0, 0, TAU);
        fx.fill();
        fx.fillStyle = 'rgba(255,255,255,0.35)';
        fx.beginPath();
        fx.ellipse(-p.r * 0.28, -p.r * 0.35, p.r * 0.18, p.r * 0.28, -0.4, 0, TAU);
        fx.fill();
        fx.strokeStyle = 'rgba(255,255,255,0.45)';
        fx.lineWidth = Math.max(0.5, p.r * 0.05);
        fx.beginPath();
        fx.moveTo(0, p.r);
        fx.quadraticCurveTo(p.r * 0.3, p.r * 1.6, 0, p.r * 2.1);
        fx.stroke();
      });
    }
  };

  T.lanterns = {
    dir: 'rise', pattern: 'sway', vx: [-5, 5], vy: [-26, -10], sizeMul: 2.6,
    palette: ['#FDBA74', '#FCD34D', '#FB923C'],
    draw: function (p, x, t) {
      var s = pulse(t * 1.2, p.phase, 0.8, 1.1);
      glow(x, p.y, p.r * 3.4 * s, p.color, p.a * 0.5);
      shape(x, p.y, Math.sin(p.phase) * 0.1, 1, p.a * 0.95, function () {
        fx.fillStyle = p.color;
        fx.beginPath();
        fx.moveTo(-p.r * 0.55, -p.r * 0.7);
        fx.quadraticCurveTo(-p.r * 0.85, 0, -p.r * 0.5, p.r * 0.8);
        fx.lineTo(p.r * 0.5, p.r * 0.8);
        fx.quadraticCurveTo(p.r * 0.85, 0, p.r * 0.55, -p.r * 0.7);
        fx.closePath();
        fx.fill();
        fx.fillStyle = 'rgba(255,255,255,0.55)';
        fx.fillRect(-p.r * 0.5, p.r * 0.72, p.r, p.r * 0.12);
      });
    }
  };

  T.smoke = {
    dir: 'rise', pattern: 'sway', vx: [-10, 10], vy: [-46, -18], sizeMul: 3,
    palette: ['#9CA3AF', '#B6BCC5', '#7F868F'],
    step: function (p, dt) { p.r += dt * p.r * 0.35; p.a -= dt * 0.16; },
    draw: function (p, x) {
      if (p.a <= 0) return;
      glow(x, p.y, p.r * 1.8, p.color, Math.max(0, p.a) * 0.4);
    }
  };

  T.steam = {
    dir: 'rise', pattern: 'sway', vx: [-14, 14], vy: [-120, -60], sizeMul: 2.4,
    step: function (p, dt) { p.r += dt * p.r * 0.6; p.a -= dt * 0.4; },
    draw: function (p, x) {
      if (p.a <= 0) return;
      glow(x, p.y, p.r * 1.7, p.color, Math.max(0, p.a) * 0.35);
    }
  };

  T.jellyfish = {
    dir: 'rise', pattern: 'sway', vx: [-6, 6], vy: [-30, -10], sizeMul: 3,
    palette: ['#A5B4FC', '#F0ABFC', '#7DD3FC'],
    step: function (p, dt, t) { p.vy = -18 - Math.sin(t * 1.1 + p.phase) * 22; },
    draw: function (p, x, t) {
      var squeeze = 0.85 + 0.15 * Math.sin(t * 1.1 + p.phase);
      shape(x, p.y, 0, 1, p.a * 0.55, function () {
        fx.fillStyle = p.color;
        fx.beginPath();
        fx.ellipse(0, 0, p.r * squeeze, p.r * 0.75 / squeeze, 0, Math.PI, 0);
        fx.fill();
        fx.strokeStyle = p.color;
        fx.lineWidth = Math.max(0.6, p.r * 0.07);
        fx.beginPath();
        for (var i = -2; i <= 2; i++) {
          var tx = i * p.r * 0.3;
          fx.moveTo(tx, 0);
          fx.quadraticCurveTo(tx + Math.sin(t * 2 + i) * p.r * 0.25, p.r * 0.9, tx, p.r * 1.7);
        }
        fx.stroke();
      });
    }
  };

  /* ---------- aesthetic ---------- */

  T.feathers = {
    dir: 'fall', pattern: 'tumble', vx: [-16, 16], vy: [10, 26], sizeMul: 2.4,
    draw: function (p, x) {
      shape(x, p.y, p.rot, p.scaleX, p.a * 0.8, function () {
        fx.fillStyle = p.color;
        fx.beginPath();
        fx.moveTo(0, -p.r);
        fx.quadraticCurveTo(p.r * 0.7, -p.r * 0.1, 0, p.r);
        fx.quadraticCurveTo(-p.r * 0.4, -p.r * 0.1, 0, -p.r);
        fx.fill();
        fx.strokeStyle = 'rgba(0,0,0,0.16)';
        fx.lineWidth = Math.max(0.4, p.r * 0.06);
        fx.beginPath();
        fx.moveTo(0, -p.r);
        fx.lineTo(0, p.r);
        fx.stroke();
      });
    }
  };

  T.paperPlanes = {
    dir: 'drift', pattern: 'straight', vx: [45, 110], vy: [16, 46], sizeMul: 1.8,
    chars: ['✈'], font: SYMBOL_FONT,
    draw: function (p, x) {
      glyph(p.ch, x, p.y, p.r, p.color, p.a * 0.85, Math.atan2(p.vy, p.vx), 1, SYMBOL_FONT);
    }
  };

  T.cranes = {
    dir: 'drift', pattern: 'flap', vx: [-60, -20], vy: [-10, 22], sizeMul: 2,
    palette: ['#FFFFFF', '#FECDD3', '#BFDBFE'],
    draw: function (p, x) {
      shape(x, p.y, Math.sin(p.phase) * 0.2, p.scaleX, p.a * 0.9, function () {
        fx.fillStyle = p.color;
        fx.beginPath();
        fx.moveTo(-p.r, -p.r * 0.5);
        fx.lineTo(p.r, 0);
        fx.lineTo(-p.r, p.r * 0.5);
        fx.lineTo(-p.r * 0.4, 0);
        fx.closePath();
        fx.fill();
        fx.fillStyle = 'rgba(0,0,0,0.12)';
        fx.beginPath();
        fx.moveTo(-p.r, -p.r * 0.5);
        fx.lineTo(-p.r * 0.4, 0);
        fx.lineTo(-p.r, p.r * 0.5);
        fx.closePath();
        fx.fill();
      });
    }
  };

  T.ribbons = {
    dir: 'fall', pattern: 'straight', vx: [-14, 14], vy: [40, 90], sizeMul: 2.6,
    palette: ['#F472B6', '#60A5FA', '#FACC15', '#4ADE80'],
    draw: function (p, x, t) {
      fx.globalAlpha = p.a * 0.75;
      fx.strokeStyle = p.color;
      fx.lineWidth = Math.max(1, p.r * 0.25);
      fx.lineCap = 'round';
      fx.beginPath();
      for (var i = 0; i <= 6; i++) {
        var yy = p.y - i * p.r * 0.9;
        var xx = x + Math.sin(t * 2 + p.phase + i * 0.7) * p.r * 0.7;
        if (i === 0) fx.moveTo(xx, yy); else fx.lineTo(xx, yy);
      }
      fx.stroke();
    }
  };

  T.inkDrops = {
    dir: 'fall', pattern: 'straight', vx: [-4, 4], vy: [130, 260], sizeMul: 1.4,
    palette: ['#1F2937', '#111827', '#374151'],
    step: function (p, dt) {
      /* splash: once it reaches the floor it expands and dissolves */
      if (p.y > vh - 40) {
        p.splash = true;
        p.vy = 0;
        p.vx = 0;
        p.r += dt * 46;
        p.a -= dt * 1.1;
      }
    },
    draw: function (p, x) {
      if (p.a <= 0) return;
      if (p.splash) {
        fx.globalAlpha = Math.max(0, p.a) * 0.5;
        fx.strokeStyle = p.color;
        fx.lineWidth = 1.2;
        fx.beginPath();
        fx.arc(x, p.y, p.r, 0, TAU);
        fx.stroke();
      } else {
        shape(x, p.y, 0, 1, p.a * 0.8, function () {
          fx.fillStyle = p.color;
          fx.beginPath();
          fx.moveTo(0, -p.r * 1.5);
          fx.quadraticCurveTo(p.r, 0, 0, p.r);
          fx.quadraticCurveTo(-p.r, 0, 0, -p.r * 1.5);
          fx.fill();
        });
      }
    }
  };

  /* ---------- seasonal building blocks ---------- */

  T.tinsel = {
    dir: 'fall', pattern: 'tumble', vx: [-24, 24], vy: [50, 110], sizeMul: 1.6,
    palette: ['#FACC15', '#FDE047', '#F59E0B'],
    draw: function (p, x, t) {
      shape(x, p.y, p.rot, p.scaleX, p.a * pulse(t * 4, p.phase, 0.5, 1), function () {
        fx.fillStyle = p.color;
        fx.fillRect(-p.r * 0.22, -p.r, p.r * 0.44, p.r * 2);
      });
    }
  };

  T.gift = {
    dir: 'fall', pattern: 'spin', vx: [-18, 18], vy: [60, 130], sizeMul: 1.8,
    chars: ['🎁'],
    draw: function (p, x) { glyph(p.ch, x, p.y, p.r, p.color, p.a, p.rot); }
  };

  T.ghost = {
    dir: 'drift', pattern: 'sway', vx: [-26, 26], vy: [-24, 8], sizeMul: 2,
    chars: ['👻'],
    draw: function (p, x) { glyph(p.ch, x, p.y, p.r, p.color, p.a * 0.85, Math.sin(p.phase) * 0.2); }
  };

  T.spider = {
    dir: 'fall', pattern: 'straight', vx: [0, 0], vy: [14, 40], sizeMul: 1.4,
    step: function (p, dt, t) { p.x += Math.sin(t * 2 + p.phase) * 0.4; },
    draw: function (p, x) {
      fx.globalAlpha = p.a * 0.5;
      fx.strokeStyle = p.color;
      fx.lineWidth = 0.8;
      fx.beginPath();
      fx.moveTo(x, 0);
      fx.lineTo(x, p.y);
      fx.stroke();
      shape(x, p.y, 0, 1, p.a * 0.9, function () {
        fx.fillStyle = p.color;
        fx.beginPath();
        fx.arc(0, 0, p.r * 0.6, 0, TAU);
        fx.fill();
        fx.strokeStyle = p.color;
        fx.lineWidth = Math.max(0.6, p.r * 0.13);
        fx.beginPath();
        for (var i = 0; i < 4; i++) {
          var yy = -p.r * 0.3 + i * p.r * 0.25;
          fx.moveTo(-p.r * 1.1, yy - p.r * 0.25);
          fx.lineTo(0, yy);
          fx.lineTo(p.r * 1.1, yy - p.r * 0.25);
        }
        fx.stroke();
      });
    }
  };

  T.rosePetal = {
    dir: 'fall', pattern: 'tumble', vx: [-30, 10], vy: [30, 70], sizeMul: 1.3,
    palette: ['#E11D48', '#F43F5E', '#BE123C', '#FB7185'],
    draw: T.petals.draw
  };

  T.rose = {
    dir: 'fall', pattern: 'spin', vx: [-16, 16], vy: [40, 90], sizeMul: 1.7,
    chars: ['🌹'],
    draw: function (p, x) { glyph(p.ch, x, p.y, p.r, p.color, p.a, p.rot); }
  };

  T.streamer = {
    dir: 'fall', pattern: 'straight', vx: [-20, 20], vy: [60, 120], sizeMul: 3,
    palette: ['#F97316', '#22D3EE', '#F472B6', '#FACC15'],
    draw: T.ribbons.draw
  };

  /* internal: used by the fireworks event, not selectable as a theme type */
  T.fireworkSpark = {
    dir: 'drift', pattern: 'straight', vx: [0, 0], vy: [0, 0], sizeMul: 0.8,
    step: function (p, dt) {
      p.vy += 120 * dt;               /* gravity */
      p.vx *= (1 - dt * 0.9);
      p.vy *= (1 - dt * 0.35);
    },
    draw: function (p, x) {
      var a = p.a * Math.max(0, Math.min(1, p.ttl / 0.6));
      glow(x, p.y, p.r * 3, p.color, a * 0.6);
      dot(x, p.y, p.r * 0.5, '#FFFFFF', a);
    }
  };

  /* seasonal mixes: one particle picks one of these sub-types at spawn */
  var MIXES = {
    christmas: ['snow', 'snow', 'tinsel', 'gift'],
    halloween: ['bats', 'ghost', 'spider'],
    valentines: ['hearts', 'rosePetal', 'rosePetal', 'rose'],
    newYear: ['confetti', 'confetti', 'sparks', 'streamer']
  };

  /* ============================================================
     PARTICLE ENGINE
     ============================================================ */

  function pickType(name) {
    if (MIXES[name]) {
      var list = MIXES[name];
      return list[(Math.random() * list.length) | 0];
    }
    return T[name] ? name : 'stars';
  }

  function spawnParticle(conf, seeded) {
    var typeName = pickType(conf.type);
    var spec = T[typeName];

    var sp = conf.speed != null ? conf.speed : 1;
    var size = (conf.size != null ? conf.size : 3) * (spec.sizeMul || 1);
    var dir = conf.direction || spec.dir;
    var pattern = conf.pattern || spec.pattern;
    var maxA = conf.opacity != null ? conf.opacity : 1;

    var p = {
      spec: spec,
      dir: dir,
      pattern: pattern,
      color: spec.palette
        ? spec.palette[(Math.random() * spec.palette.length) | 0]
        : (conf.color || '#FFFFFF'),
      ch: spec.chars ? spec.chars[(Math.random() * spec.chars.length) | 0] : null,
      r: rand(size * 0.6, size * 1.4),
      a: rand(maxA * 0.45, maxA),
      phase: rand(0, TAU),
      rot: rand(0, TAU),
      vr: conf.rotation === false ? 0 : rand(-1.8, 1.8),
      scaleX: 1,
      sway: rand(12, 48),
      swaySpeed: rand(0.4, 1.5),
      wander: rand(0, TAU),
      zig: rand(30, 90),
      x: rand(0, vw),
      y: 0,
      vx: rand(spec.vx[0], spec.vx[1]) * sp,
      vy: rand(spec.vy[0], spec.vy[1]) * sp,
      burst: false,
      ttl: null,
      splash: false
    };

    /* matrix keeps a short glyph tail */
    if (typeName === 'matrix') {
      p.trail = [];
      for (var k = 0; k < 3; k++) p.trail.push(KATAKANA[(Math.random() * KATAKANA.length) | 0]);
    }

    /* start position depends on the direction of travel */
    if (dir === 'rise') p.y = seeded ? rand(0, vh) : vh + rand(20, 160);
    else if (dir === 'fall') p.y = seeded ? rand(0, vh) : -rand(20, 160);
    else p.y = rand(0, vh);

    /* flocking types cluster instead of scattering */
    if (spec.flock) {
      p.y = rand(vh * 0.12, vh * 0.5);
      p.x = rand(-vw * 0.4, vw);
    }
    return p;
  }

  function recycle(p) {
    if (p.dir === 'fall') {
      if (p.y > vh + 90) { p.y = -rand(20, 120); p.x = rand(0, vw); p.a = p.a0; p.splash = false; p.r = p.r0; }
    } else if (p.dir === 'rise') {
      if (p.y < -90) { p.y = vh + rand(20, 120); p.x = rand(0, vw); p.a = p.a0; p.r = p.r0; }
    }
    if (p.x < -100) p.x = vw + 80;
    else if (p.x > vw + 100) p.x = -80;
    if (p.dir !== 'fall' && p.dir !== 'rise') {
      if (p.y < -100) p.y = vh + 80;
      else if (p.y > vh + 100) p.y = -80;
    }
  }

  function initParticles(theme) {
    particles.length = 0;
    pConf = (theme && theme.particles) || null;
    fx.clearRect(0, 0, vw, vh);
    if (!pConf || reduced) return;

    var n = Math.max(0, pConf.count | 0);
    for (var i = 0; i < n; i++) {
      var p = spawnParticle(pConf, true);
      p.a0 = p.a;                   /* remembered so recycling can restore */
      p.r0 = p.r;
      particles.push(p);
    }
  }

  /* extra particles blown in — top to bottom shower or side gust */
  function burstParticles(count, side) {
    if (!pConf || reduced) return;
    side = side || 'top';
    var spd = pConf.speed || 1;
    for (var i = 0; i < count; i++) {
      var p = spawnParticle(pConf, false);
      p.burst = true;
      if (side === 'top') {
        p.x = rand(-40, vw + 40);
        p.y = rand(-160, -20);
        p.vx = rand(-24, 24) * spd;
        p.vy = rand(50, 130) * spd;
      } else {
        p.x = side === 'left' ? rand(-120, -10) : rand(vw + 10, vw + 120);
        p.y = rand(-40, vh * 0.7);
        p.vx = (side === 'left' ? 1 : -1) * rand(90, 190);
        p.vy = rand(30, 90);
      }
      p.a0 = p.a;
      p.r0 = p.r;
      particles.push(p);
    }
  }

  /* radial burst of sparks — used by the fireworks event */
  var FIREWORK_COLORS = ['#F97316', '#F472B6', '#60A5FA', '#4ADE80', '#FACC15', '#A78BFA', '#22D3EE'];

  function fireworkBurst(x, y) {
    if (reduced) return;
    var color = FIREWORK_COLORS[(Math.random() * FIREWORK_COLORS.length) | 0];
    var n = 46;
    for (var i = 0; i < n; i++) {
      var ang = (TAU / n) * i + rand(-0.05, 0.05);
      var v = rand(120, 300);
      particles.push({
        spec: T.fireworkSpark,
        dir: 'drift',
        pattern: 'straight',
        color: Math.random() < 0.22 ? '#FFFFFF' : color,
        ch: null,
        x: x, y: y,
        vx: Math.cos(ang) * v,
        vy: Math.sin(ang) * v,
        r: rand(1.6, 3.2),
        a: 1, a0: 1, r0: 2,
        phase: 0, rot: 0, vr: 0, scaleX: 1,
        sway: 0, swaySpeed: 0, wander: 0, zig: 0,
        burst: true,
        ttl: rand(0.9, 1.6),
        splash: false
      });
    }
  }

  function updateParticles(dt, time) {
    if (!pConf && !particles.length) return;
    fx.clearRect(0, 0, vw, vh);

    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      var spec = p.spec;

      if (spec.step) spec.step(p, dt, time);

      p.phase += p.swaySpeed * dt;

      if (p.pattern === 'zigzag') p.vx = Math.cos(p.phase * 2.2) * p.zig;
      if (p.pattern === 'spin' || p.pattern === 'tumble') p.rot += p.vr * dt;
      if (p.pattern === 'tumble') p.scaleX = Math.cos(p.phase * 1.6);
      else if (p.pattern === 'flap') p.scaleX = 0.35 + 0.65 * Math.abs(Math.cos(p.phase * 9));

      p.x += p.vx * dt;
      p.y += p.vy * dt;

      /* timed particles (fireworks) expire; burst particles leave and die */
      if (p.ttl != null) {
        p.ttl -= dt;
        if (p.ttl <= 0) { particles.splice(i, 1); continue; }
      } else if (p.burst) {
        if (p.x < -170 || p.x > vw + 170 || p.y > vh + 130) { particles.splice(i, 1); continue; }
      } else {
        if (p.a <= 0) { p.a = p.a0; p.r = p.r0; p.splash = false; p.y = p.dir === 'rise' ? vh + 40 : -40; }
        recycle(p);
      }

      var drawX = p.pattern === 'sway' ? p.x + Math.sin(p.phase) * p.sway * 0.35 : p.x;
      spec.draw(p, drawX, time);
    }

    fx.globalAlpha = 1;
  }

  /* ============================================================
     CURSOR TRAIL
     ============================================================ */

  var trailOn = false;
  var trailMax = 30;
  var trailPool = [];
  var trailSprite = null;
  var trailColor = '#FFFFFF';

  function initCursorTrail(cfg) {
    trailOn = !!cfg.settings.cursorTrail && !reduced;
    trailMax = cfg.settings.cursorTrailMax || 30;
    trailPool.length = 0;
    for (var i = 0; i < trailMax; i++) {
      trailPool.push({ alive: false, x: 0, y: 0, vx: 0, vy: 0, life: 0, r: 0 });
    }
  }

  function setTrailColor(color) {
    trailColor = color;
    trailSprite = makeGlowSprite(color, 3);
  }

  function spawnTrail(x, y) {
    if (!trailOn) return;
    for (var i = 0; i < trailPool.length; i++) {
      var p = trailPool[i];
      if (!p.alive) {
        p.alive = true;
        p.x = x + rand(-4, 4);
        p.y = y + rand(-4, 4);
        p.vx = rand(-14, 14);
        p.vy = rand(-22, -4);
        p.life = 1;            /* fades to 0 over 800ms */
        p.r = rand(4, 11);
        return;
      }
    }
  }

  function updateTrail(dt) {
    trailCtx.clearRect(0, 0, vw, vh);
    if (!trailOn || !trailSprite) return;

    for (var i = 0; i < trailPool.length; i++) {
      var p = trailPool[i];
      if (!p.alive) continue;

      p.life -= dt / 0.8;
      if (p.life <= 0) { p.alive = false; continue; }

      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 10 * dt;

      var size = p.r * (0.6 + p.life * 0.8) * 2.4;
      trailCtx.globalAlpha = p.life * 0.75;
      trailCtx.drawImage(trailSprite, p.x - size / 2, p.y - size / 2, size, size);
    }
    trailCtx.globalAlpha = 1;
  }

  /* ============================================================
     PARALLAX + 3D TILT  (rAF-smoothed, written as CSS variables so
     they compose with the Ken Burns animation instead of fighting it)
     ============================================================ */

  var parallaxMax = 20;
  var tiltMax = 6;
  var parallaxOn = false;
  var tiltOn = false;

  var mx = 0, my = 0;            /* -0.5 .. 0.5 */
  var cx = 0, cy = 0;            /* smoothed */

  function initParallax(cfg) {
    parallaxMax = cfg.settings.parallaxStrength != null ? cfg.settings.parallaxStrength : 20;
    parallaxOn = !reduced && parallaxMax > 0;
  }

  function initTilt3D(cfg) {
    tiltMax = cfg.settings.tilt3DStrength != null ? cfg.settings.tilt3DStrength : 6;
    tiltOn = !reduced && tiltMax > 0;
  }

  function applyMotion() {
    cx += (mx - cx) * 0.12;
    cy += (my - cy) * 0.12;

    if (parallaxOn) {
      root.style.setProperty('--px', (-cx * 2 * parallaxMax).toFixed(2) + 'px');
      root.style.setProperty('--py', (-cy * 2 * parallaxMax).toFixed(2) + 'px');
    }
    if (tiltOn) {
      root.style.setProperty('--ry', (cx * tiltMax).toFixed(3) + 'deg');
      root.style.setProperty('--rx', (-cy * tiltMax).toFixed(3) + 'deg');
    }
  }

  /* ============================================================
     GLOW BEHIND CLOCK
     ============================================================ */

  function initGlow(theme, cfg) {
    root.style.setProperty('--glow-color', theme.glowColor || '#FFFFFF');
    glowEl.classList.toggle('is-on', !!cfg.settings.glowPulse);
  }

  /* ============================================================
     RANDOM EVENTS
     ============================================================ */

  var eventTimer = 0;

  var EVENTS = {
    shootingStar: function () {
      var el = document.createElement('div');
      el.className = 'ev-star';
      el.style.left = rand(-10, 25) + 'vw';
      el.style.top = rand(6, 45) + 'vh';
      return { el: el, life: 1500 };
    },

    seagull: function () {
      var el = document.createElement('div');
      el.className = 'ev-gull';
      el.style.top = rand(14, 42) + 'vh';
      el.innerHTML =
        '<svg viewBox="0 0 40 20" aria-hidden="true">' +
        '<path d="M2 12 C 8 2, 14 2, 20 11 C 26 2, 32 2, 38 12" fill="none" ' +
        'stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>';
      return { el: el, life: 4000 };
    },

    auroraFlash: function () {
      var el = document.createElement('div');
      el.className = 'ev-aurora';
      return { el: el, life: 2000 };
    },

    petalGust: function () {
      burstParticles(16, 'top');
      return null;
    },

    lightning: function () {
      var el = document.createElement('div');
      el.className = 'ev-lightning';
      /* delayed second flicker — the "rumble" */
      setTimeout(function () {
        var r = document.createElement('div');
        r.className = 'ev-rumble';
        eventsEl.appendChild(r);
        setTimeout(function () { r.remove(); }, 600);
      }, rand(700, 1400));
      return { el: el, life: 300 };
    },

    /* ---- the five below animate with the Web Animations API, so they
            need no extra CSS classes ---- */

    ufo: function () {
      var el = document.createElement('div');
      el.style.cssText = 'position:absolute;left:0;font-size:46px;line-height:1;' +
        'filter:drop-shadow(0 0 14px rgba(140,255,220,0.55));';
      el.textContent = '🛸';
      var top = rand(10, 38);
      el.style.top = top + 'vh';
      el.animate([
        { transform: 'translate(-14vw, 0)', opacity: 0 },
        { transform: 'translate(15vw, -22px)', opacity: 1, offset: 0.18 },
        { transform: 'translate(50vw, 18px)', opacity: 1, offset: 0.5 },
        { transform: 'translate(85vw, -16px)', opacity: 1, offset: 0.82 },
        { transform: 'translate(115vw, 6px)', opacity: 0 }
      ], { duration: 6000, easing: 'linear', fill: 'forwards' });
      return { el: el, life: 6000 };
    },

    meteor: function () {
      var el = document.createElement('div');
      el.style.cssText = 'position:absolute;width:230px;height:3px;border-radius:3px;' +
        'background:linear-gradient(90deg,rgba(249,115,22,0),#FDBA74 60%,#FFFFFF);' +
        'box-shadow:0 0 18px rgba(249,115,22,0.85);transform:rotate(34deg);';
      el.style.left = rand(-12, 22) + 'vw';
      el.style.top = rand(2, 32) + 'vh';
      el.animate([
        { transform: 'rotate(34deg) translate3d(0,0,0)', opacity: 0 },
        { transform: 'rotate(34deg) translate3d(12vw,0,0)', opacity: 1, offset: 0.15 },
        { transform: 'rotate(34deg) translate3d(95vw,0,0)', opacity: 0 }
      ], { duration: 900, easing: 'cubic-bezier(0.4,0,0.9,0.6)', fill: 'forwards' });
      return { el: el, life: 900 };
    },

    plane: function () {
      var el = document.createElement('div');
      el.style.cssText = 'position:absolute;left:0;display:flex;align-items:center;gap:12px;' +
        'white-space:nowrap;color:rgba(255,255,255,0.9);';
      el.style.top = rand(12, 30) + 'vh';
      el.innerHTML =
        '<span style="font-size:30px;line-height:1">✈</span>' +
        '<span style="font-size:13px;letter-spacing:3px;text-transform:uppercase;' +
        'padding:6px 14px;border:1px solid rgba(255,255,255,0.45);border-radius:999px;' +
        'background:rgba(255,255,255,0.12);backdrop-filter:blur(6px)">' +
        'Have a great break!</span>';
      el.animate([
        { transform: 'translate(-42vw, 0)', opacity: 0 },
        { transform: 'translate(-24vw, -6px)', opacity: 1, offset: 0.12 },
        { transform: 'translate(80vw, 6px)', opacity: 1, offset: 0.88 },
        { transform: 'translate(120vw, 0)', opacity: 0 }
      ], { duration: 9000, easing: 'linear', fill: 'forwards' });
      return { el: el, life: 9000 };
    },

    rainbow: function () {
      var el = document.createElement('div');
      var bands = ['#EF4444', '#F97316', '#FACC15', '#4ADE80', '#60A5FA', '#A78BFA'];
      var stops = bands.map(function (c, i) {
        var a = 40 + i * 2.2, b = a + 2.2;
        return 'rgba(0,0,0,0) ' + a + '%,' + c + ' ' + a + '%,' + c + ' ' + b + '%,rgba(0,0,0,0) ' + b + '%';
      }).join(',');
      el.style.cssText = 'position:absolute;left:50%;bottom:-40vh;width:150vh;height:150vh;' +
        'margin-left:-75vh;border-radius:50%;opacity:0;filter:blur(2px);' +
        'background:radial-gradient(circle,' + stops + ');';
      el.animate([
        { opacity: 0, transform: 'scale(0.9)' },
        { opacity: 0.5, transform: 'scale(1)', offset: 0.3 },
        { opacity: 0.5, transform: 'scale(1.02)', offset: 0.75 },
        { opacity: 0, transform: 'scale(1.05)' }
      ], { duration: 7000, easing: 'ease-in-out', fill: 'forwards' });
      return { el: el, life: 7000 };
    },

    fireworks: function () {
      /* drawn on the particle canvas — three bursts, staggered */
      var shots = 3;
      for (var i = 0; i < shots; i++) {
        (function (n) {
          setTimeout(function () {
            fireworkBurst(rand(vw * 0.15, vw * 0.85), rand(vh * 0.12, vh * 0.5));
          }, n * rand(260, 520));
        })(i);
      }
      return null;
    }
  };

  function runEvent(name) {
    var factory = EVENTS[name];
    if (!factory) return;
    var out = factory();
    if (!out) return;
    eventsEl.appendChild(out.el);
    setTimeout(function () { out.el.remove(); }, out.life + 120);
  }

  function initRandomEvents(theme, cfg) {
    clearInterval(eventTimer);
    eventsEl.innerHTML = '';
    if (reduced || !cfg.settings.randomEvents) return;
    if (!theme.randomEvent || !EVENTS[theme.randomEvent]) return;

    var every = (theme.randomEventInterval || 15) * 1000;
    eventTimer = setInterval(function () {
      if (document.hidden) return;
      runEvent(theme.randomEvent);
    }, every);

    setTimeout(function () { runEvent(theme.randomEvent); }, 2500);
  }

  /* ============================================================
     VIDEO BACKGROUND CONTROLLER (Seamless Forward <-> Reverse Dual-Track)
     ============================================================ */

  var videoControllerState = {
    activeThemeId: null,
    currentTrack: null,
    hasRev: false
  };

  function stopVideoController() {
    videoControllerState.activeThemeId = null;
    videoControllerState.currentTrack = null;
    videoControllerState.hasRev = false;
    bgVideos.forEach(function (v) {
      v.onended = null;
      v.ontimeupdate = null;
      v.onerror = null;
      v.classList.remove('is-active');
      v.pause();
    });
  }

  function setupDualVideoPlayback(theme, cfg) {
    stopVideoController();

    if (!bgVideos.length) return;

    var vidA = bgVideos[0]; // Forward video player (sakura_1.mp4)
    var vidB = bgVideos[1] || bgVideos[0]; // Reverse video player (sakura_rev.mp4)

    var fwdSrc = theme.video || theme.image;
    var revSrc = theme.reverseVideo || (theme.id === 'sakura' ? 'images/sakura_rev.mp4' : null);
    var mode = theme.videoMode || (cfg.settings && cfg.settings.videoMode) || 'pingpong';

    videoControllerState.activeThemeId = theme.id;
    videoControllerState.hasRev = !!revSrc && (mode === 'pingpong');

    vidA.muted = true;
    vidA.playsInline = true;
    vidB.muted = true;
    vidB.playsInline = true;

    if (vidA.getAttribute('src') !== fwdSrc) {
      vidA.src = fwdSrc;
    }

    if (videoControllerState.hasRev && vidB !== vidA) {
      if (vidB.getAttribute('src') !== revSrc) {
        vidB.src = revSrc;
      }

      // Handle forward video ending -> seamlessly trigger reverse video
      vidA.onended = function () {
        if (videoControllerState.activeThemeId !== theme.id) return;
        switchToReverse();
      };
      vidA.ontimeupdate = function () {
        if (videoControllerState.activeThemeId !== theme.id) return;
        if (videoControllerState.currentTrack === 'fwd' && vidA.duration && vidA.currentTime >= vidA.duration - 0.05) {
          switchToReverse();
        }
      };

      // Handle reverse video ending -> seamlessly trigger forward video
      vidB.onended = function () {
        if (videoControllerState.activeThemeId !== theme.id) return;
        switchToForward();
      };
      vidB.ontimeupdate = function () {
        if (videoControllerState.activeThemeId !== theme.id) return;
        if (videoControllerState.currentTrack === 'rev' && vidB.duration && vidB.currentTime >= vidB.duration - 0.05) {
          switchToForward();
        }
      };

      // Fallback if reverse video is not yet created/found
      vidB.onerror = function () {
        if (videoControllerState.activeThemeId !== theme.id) return;
        vidA.loop = true;
        switchToForward();
      };
    } else {
      vidA.loop = true;
    }

    function switchToForward() {
      if (videoControllerState.activeThemeId !== theme.id) return;
      if (videoControllerState.currentTrack === 'fwd' && !vidA.paused) return;
      videoControllerState.currentTrack = 'fwd';
      vidA.currentTime = 0;
      var p = vidA.play();
      if (p !== undefined) p.catch(function () { });
      vidA.classList.add('is-active');
      if (vidB !== vidA) {
        vidB.classList.remove('is-active');
        vidB.pause();
      }
    }

    function switchToReverse() {
      if (videoControllerState.activeThemeId !== theme.id) return;
      if (!videoControllerState.hasRev || vidB === vidA) {
        switchToForward();
        return;
      }
      if (videoControllerState.currentTrack === 'rev' && !vidB.paused) return;
      videoControllerState.currentTrack = 'rev';
      vidB.currentTime = 0;
      var p = vidB.play();
      if (p !== undefined) {
        p.then(function () {
          vidB.classList.add('is-active');
          vidA.classList.remove('is-active');
          vidA.pause();
        }).catch(function () {
          vidA.loop = true;
          switchToForward();
        });
      } else {
        vidB.classList.add('is-active');
        vidA.classList.remove('is-active');
        vidA.pause();
      }
    }

    // Begin with Forward video
    switchToForward();
  }

  /* ============================================================
     THEMES
     ============================================================ */

  var STORE_KEY = 'livingcanvas.theme';
  var themeById = {};
  var currentTheme = null;
  var frontLayer = 0;

  function applyTheme(theme, cfg) {
    if (!theme || (currentTheme && theme.id === currentTheme.id)) return;

    var media = theme.video || theme.image;
    var isVid = isVideoUrl(media);

    if (isVid && bgVideos.length) {
      setupDualVideoPlayback(theme, cfg);
      bgLayers.forEach(function (l) { l.classList.remove('is-active'); });
    } else {
      stopVideoController();
      var next = bgLayers[1 - frontLayer];
      var prev = bgLayers[frontLayer];
      next.style.backgroundImage = 'url("' + media + '")';
      next.classList.add('is-active');
      prev.classList.remove('is-active');
      bgVideos.forEach(function (v) {
        v.classList.remove('is-active');
        v.pause();
      });
      frontLayer = 1 - frontLayer;
    }

    for (var i = 0; i < dotsEl.children.length; i++) {
      var btn = dotsEl.children[i];
      var on = btn.dataset.theme === theme.id;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }

    currentTheme = theme;

    initParticles(cfg.settings.particles === false ? null : theme);
    setTrailColor(theme.glowColor || '#FFFFFF');
    initGlow(theme, cfg);
    initRandomEvents(theme, cfg);

    try { localStorage.setItem(STORE_KEY, theme.id); } catch (e) { /* private mode */ }
  }

  function initThemes(cfg) {
    dotsEl.innerHTML = '';

    cfg.themes.forEach(function (t) {
      themeById[t.id] = t;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'dot';
      b.dataset.theme = t.id;
      b.dataset.name = t.name || t.id;
      b.setAttribute('aria-label', t.name || t.id);
      dotsEl.appendChild(b);
    });

    dotsEl.addEventListener('click', function (e) {
      var btn = e.target.closest('.dot');
      if (!btn) return;
      e.stopPropagation();
      applyTheme(themeById[btn.dataset.theme], cfg);
    });

    var saved = null;
    try { saved = localStorage.getItem(STORE_KEY); } catch (e) { /* ignore */ }

    var start = themeById[saved] ||
      themeById[cfg.settings.defaultTheme] ||
      cfg.themes[0];
    applyTheme(start, cfg);
  }

  /* ============================================================
     KEN BURNS
     ============================================================ */

  function initKenBurns(cfg) {
    var d = cfg.settings.kenBurnsDuration || 32;
    root.style.setProperty('--kb-duration', d + 's');
    /* stagger the second layer so a crossfade never shows two identical
       pans locked in step */
    bgLayers[1].style.animationDelay = (-d / 3).toFixed(2) + 's';
  }

  /* ============================================================
     RIPPLES
     ============================================================ */

  var rippleOn = true;

  function initRipples(cfg) {
    rippleOn = !!cfg.settings.rippleOnClick && !reduced;
  }

  function spawnRipple(x, y) {
    if (!rippleOn) return;
    var el = document.createElement('div');
    el.className = 'ripple';
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    ripplesEl.appendChild(el);
    setTimeout(function () { el.remove(); }, 900);
  }

  /* ============================================================
     DISMISS — any click or key press ends the break
     ============================================================ */



  /* ============================================================
     FULLSCREEN
     ============================================================ */

  function initFullscreen(cfg) {
    if (!fsBtn) return;
    var showBtn = !!(cfg.settings && cfg.settings.showFullscreenButton);
    if (!showBtn) {
      fsBtn.style.display = 'none';
      return;
    }
    fsBtn.style.display = 'block';
    fsBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        var el = document.documentElement;
        var req = el.requestFullscreen || el.webkitRequestFullscreen;
        if (req) {
          var r = req.call(el);
          if (r && r.catch) r.catch(function () { /* denied */ });
        }
      } else {
        var exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) {
          var x = exit.call(document);
          if (x && x.catch) x.catch(function () { /* ignore */ });
        }
      }
    });
  }

  /* ============================================================
     MAIN LOOP — one rAF drives motion, particles and the trail
     ============================================================ */

  var lastFrame = 0;

  function frame(now) {
    var dt = lastFrame ? Math.min((now - lastFrame) / 1000, 0.05) : 0.016;
    lastFrame = now;

    applyMotion();
    updateParticles(dt, now / 1000);
    updateTrail(dt);

    requestAnimationFrame(frame);
  }

  /* ============================================================
     BOOT
     ============================================================ */

  function boot(cfg) {
    preloadImages(cfg);

    if (cfg.settings.hintText) hintEl.textContent = cfg.settings.hintText;

    sizeCanvases();

    initClock(cfg);
    initKenBurns(cfg);
    initParallax(cfg);
    initTilt3D(cfg);
    initCursorTrail(cfg);
    initRipples(cfg);
    initThemes(cfg);          /* also wires particles, glow, events, trail colour */

    initFullscreen(cfg);

    window.addEventListener('mousemove', function (e) {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
      spawnTrail(e.clientX, e.clientY);
    }, { passive: true });

    window.addEventListener('mouseleave', function () { mx = 0; my = 0; });

    window.addEventListener('resize', function () {
      sizeCanvases();
      if (currentTheme) initParticles(cfg.settings.particles === false ? null : currentTheme);
    }, { passive: true });

    if (!reduced) requestAnimationFrame(frame);
  }

  loadConfig().then(boot);
})();
