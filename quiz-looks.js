/* Looks for the TV board and the start page.

   The host picks a look in the host console. It travels to the TV board with
   the game state (state.look) and is remembered in this browser, so the start
   page shows it too. Each look's colours and fonts are in looks.css. */

/* open: the little animation a fresh tile plays before its clue opens on the
   TV board (ms = how long the board waits, parts = extra pieces that move on
   their own, points = the part that carries the tile's number). See looks.css. */
const QUIZ_LOOKS = [
  { id: 'classic', name: 'Classic', snow: false },
  { id: 'christmas', name: 'Christmas', snow: true,
    open: { ms: 1100, parts: ['gift-ribbon-v', 'gift-ribbon-h', 'gift-bow'], points: 'gift-bow' } },
  { id: 'records', name: 'Record shop', snow: false,
    open: { ms: 950, parts: ['vinyl'], points: 'vinyl' } },
  { id: 'gameshow', name: '70s game show', snow: false, open: { ms: 750 } },
  { id: 'neon', name: 'Neon scoreboard', snow: false, open: { ms: 750 } },
  { id: 'mixtape', name: 'Mixtape', snow: false,
    open: { ms: 800, parts: ['note'], points: 'note' } }
];

const QUIZ_LOOK_STORE = 'musikkQuizSpotify_look';

/* Tears and breaks (Christmas scraps, broken records, torn notes) differ from
   tile to tile. The shapes come from the tile's own seed, so a tile looks the
   same every time the board is drawn. They are handed to looks.css as
   clip-path values in custom properties on the tile. */
function quizSeededRandom(seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return function () {
    h = (h + 0x6D2B79F5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function quizTearShapes(seed) {
  const rnd = quizSeededRandom(String(seed));
  function r(a, b) { return a + rnd() * (b - a); }
  function poly(points) {
    return 'polygon(' + points.map(function (p) { return p[0].toFixed(1) + '% ' + p[1].toFixed(1) + '%'; }).join(', ') + ')';
  }
  function flipX(points) { return points.map(function (p) { return [100 - p[0], p[1]]; }); }
  function flipY(points) { return points.map(function (p) { return [p[0], 100 - p[1]]; }); }

  // Christmas, opened tiles: a jagged strip of paper down one side and a
  // scrap in a corner on the other side.
  const width = r(8, 17);
  let side = [[0, 0]];
  for (let y = 0; y < 100; y += r(7, 13)) side.push([Math.max(2, width + r(-6, 6)), y]);
  side.push([Math.max(2, width + r(-6, 6)), 100], [0, 100]);
  const cornerW = r(16, 30);
  const cornerH = r(35, 60);
  let corner = [[0, 0], [cornerW, 0]];
  for (let i = 1; i < 5; i++) corner.push([cornerW * (1 - i / 5) + r(-4, 4), cornerH * (i / 5) + r(-4, 4)]);
  corner.push([0, cornerH]);
  if (rnd() < 0.5) side = flipX(side); else corner = flipX(corner);
  if (rnd() < 0.4) corner = flipY(corner);

  // Christmas, opening: where the paper splits in two.
  const rip = [];
  for (let y = 0; y < 100; y += r(8, 14)) rip.push([50 + r(-7, 7), y]);
  rip.push([50 + r(-7, 7), 100]);

  // Mixtape: the tear line under the coloured top.
  const base = r(21, 29);
  const tilt = r(-5, 5);
  const line = [];
  for (let x = 0; x < 100; x += r(5, 9)) line.push([x, base + tilt * (x / 100 - 0.5) + r(-3.5, 3.5)]);
  line.push([100, base + tilt / 2 + r(-3.5, 3.5)]);

  // Record shop: two cracks from the middle and the piece between them.
  const a1 = r(0, Math.PI * 2);
  const wedge = r(0.6, 1.2);
  function polar(a, radius) { return [50 + Math.cos(a) * radius, 50 + Math.sin(a) * radius]; }
  function crack(a) {
    return [[50, 50]].concat([10, 22, 34, 46].map(function (radius) { return polar(a + r(-0.18, 0.18), radius); }), [polar(a, 75)]);
  }
  function arc(from, to) {
    const steps = Math.max(1, Math.ceil(Math.abs(to - from) / 0.4));
    const points = [];
    for (let i = 1; i < steps; i++) points.push(polar(from + (to - from) * i / steps, 75));
    return points;
  }
  const crack1 = crack(a1);
  const crack2 = crack(a1 + wedge).reverse();
  const mid = a1 + wedge / 2;
  const push = r(5, 9);

  return {
    '--tear-side': poly(side),
    '--tear-corner': poly(corner),
    '--rip-left': poly([[0, 0]].concat(rip, [[0, 100]])),
    '--rip-right': poly([[100, 0]].concat(rip, [[100, 100]])),
    '--tear-top': poly([[0, 0], [100, 0]].concat(line.slice().reverse())),
    '--tear-body': poly(line.concat([[100, 100], [0, 100]])),
    '--break-disc': poly(crack1.concat(arc(a1, a1 + wedge - Math.PI * 2), crack2)),
    '--break-shard': poly(crack1.concat(arc(a1, a1 + wedge), crack2)),
    '--shard-move': 'translate(' + (Math.cos(mid) * push).toFixed(1) + '%, ' + (Math.sin(mid) * push).toFixed(1) +
      '%) rotate(' + (r(6, 14) * (rnd() < 0.5 ? -1 : 1)).toFixed(1) + 'deg)'
  };
}

function quizApplyTears(el, seed) {
  const shapes = quizTearShapes(seed);
  Object.keys(shapes).forEach(function (name) { el.style.setProperty(name, shapes[name]); });
}

function quizLookValid(id) {
  return QUIZ_LOOKS.some(function (look) { return look.id === id; }) ? id : 'classic';
}

function quizLookSaved() {
  try { return quizLookValid(localStorage.getItem(QUIZ_LOOK_STORE)); } catch (err) { return 'classic'; }
}

function quizLookSave(id) {
  try { localStorage.setItem(QUIZ_LOOK_STORE, quizLookValid(id)); } catch (err) { /* look is still sent with the game */ }
}

function quizLookApply(id) {
  const look = QUIZ_LOOKS.find(function (l) { return l.id === quizLookValid(id); });
  if (document.documentElement.dataset.look === look.id) return;
  document.documentElement.dataset.look = look.id;
  quizSnow(look.snow);
}

/* Light snowfall behind the page. Kept small so an old laptop on the TV copes.
   It falls even when Windows has animations turned off: the host chose this
   look, and the board's other movement ignores that setting too. */
function quizSnow(on) {
  let snow = quizSnow.state;
  if (!on) {
    if (snow) {
      snow.on = false;
      snow.canvas.style.display = 'none';
    }
    return;
  }

  if (!snow) {
    const canvas = document.createElement('canvas');
    canvas.id = 'quizSnow';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    snow = quizSnow.state = { canvas: canvas, ctx: canvas.getContext('2d'), flakes: [], on: false, last: 0, w: 0, h: 0, ratio: 1 };
    window.addEventListener('resize', function () { quizSnowSize(snow); });
  }
  snow.canvas.style.display = 'block';
  quizSnowSize(snow);
  if (snow.on) return;
  snow.on = true;

  snow.last = performance.now();
  (function frame(now) {
    if (!snow.on) return;
    const dt = Math.min(0.1, (now - snow.last) / 1000);
    // About 30 frames a second is plenty for snow.
    if (dt >= 1 / 32) {
      snow.last = now;
      snow.flakes.forEach(function (f) {
        f.y += f.speed * dt;
        f.phase += f.sway * dt;
        if (f.y - f.r > snow.h) {
          f.y = -f.r;
          f.x = Math.random() * snow.w;
        }
      });
      quizSnowDraw(snow);
    }
    requestAnimationFrame(frame);
  })(snow.last);
}

function quizSnowSize(snow) {
  snow.ratio = Math.min(window.devicePixelRatio || 1, 1.5);
  snow.w = window.innerWidth;
  snow.h = window.innerHeight;
  snow.canvas.width = Math.round(snow.w * snow.ratio);
  snow.canvas.height = Math.round(snow.h * snow.ratio);
  const wanted = Math.max(40, Math.min(110, Math.round(snow.w * snow.h / 16000)));
  while (snow.flakes.length < wanted) {
    snow.flakes.push({
      x: Math.random() * snow.w,
      y: Math.random() * snow.h,
      r: 1 + Math.random() * 2.2,
      speed: 18 + Math.random() * 32,
      drift: 8 + Math.random() * 18,
      sway: 0.4 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.35 + Math.random() * 0.5
    });
  }
  snow.flakes.length = wanted;
  quizSnowDraw(snow);
}

function quizSnowDraw(snow) {
  const ctx = snow.ctx;
  ctx.setTransform(snow.ratio, 0, 0, snow.ratio, 0, 0);
  ctx.clearRect(0, 0, snow.w, snow.h);
  snow.flakes.forEach(function (f) {
    ctx.beginPath();
    ctx.fillStyle = 'rgba(255, 255, 255, ' + f.alpha + ')';
    ctx.arc(f.x + Math.sin(f.phase) * f.drift, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
  });
}
