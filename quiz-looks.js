/* Looks for the TV board and the start page.

   The host picks a look in the host console. It travels to the TV board with
   the game state (state.look) and is remembered in this browser, so the start
   page shows it too. Each look's colours and fonts are in looks.css. */

const QUIZ_LOOKS = [
  { id: 'classic', name: 'Classic', snow: false },
  { id: 'christmas', name: 'Christmas', snow: true },
  { id: 'records', name: 'Record shop', snow: false },
  { id: 'gameshow', name: '70s game show', snow: false },
  { id: 'neon', name: 'Neon scoreboard', snow: false },
  { id: 'mixtape', name: 'Mixtape', snow: false }
];

const QUIZ_LOOK_STORE = 'musikkQuizSpotify_look';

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
