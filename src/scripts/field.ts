/**
 * The compass field in the hero.
 *
 * A grid of compass needles on a <canvas>. Every needle is a damped
 * torsion pendulum that aligns with the local field:
 *
 *   B = B_earth (constant, pointing up = north) + B_pole (the pointer)
 *
 * so needles far from the pointer keep pointing north and needles close
 * to it swing towards it, with a little overshoot, like the real thing.
 * When nobody is moving a pointer, an invisible pole drifts through the
 * field on its own.
 *
 * Look and density come from CSS custom properties (see global.css):
 *   --needle-gap, --needle-length, --needle-width, --ink, --accent
 * Elements marked [data-field-avoid] punch a hole in the grid so the
 * needles never run under text.
 */

interface Needle {
  x: number;
  y: number;
  /** Angle of the north tip, radians, canvas coordinates (y down). */
  a: number;
  /** Angular velocity. */
  v: number;
}

const NORTH = -Math.PI / 2;
const STIFFNESS = 90; // 1/s², how hard the field pulls a needle into line
const DAMPING = 5.5; // 1/s, below critical so needles overshoot and settle
const REACH = 170; // px, distance at which the pole is as strong as the earth field
const IDLE_AFTER = 3500; // ms without pointer movement before the ghost pole takes over

function init(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const c = ctx;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let needles: Needle[] = [];
  let width = 0;
  let height = 0;
  let style = { gap: 36, length: 12, width: 1.6, ink: '#111', accent: '#d92b1c' };

  // Where the pointer (or the ghost) is, and the pole that eases after it.
  const target = { x: 0, y: 0, pull: 0 };
  const pole = { x: 0, y: 0, pull: 0 };
  let lastPointer = -Infinity;
  let pointerInside = false;
  let visible = true;
  let frame = 0;
  let last = 0;

  function readStyle() {
    const css = getComputedStyle(canvas);
    const num = (name: string, fallback: number) => {
      const v = parseFloat(css.getPropertyValue(name));
      return Number.isFinite(v) ? v : fallback;
    };
    style = {
      gap: num('--needle-gap', 36),
      length: num('--needle-length', 12),
      width: num('--needle-width', 1.6),
      ink: css.getPropertyValue('--ink').trim() || '#111',
      accent: css.getPropertyValue('--accent').trim() || '#d92b1c',
    };
  }

  function layout() {
    readStyle();
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);

    const pad = style.gap * 0.55;
    const holes = [...document.querySelectorAll<HTMLElement>('[data-field-avoid]')]
      .map((el) => el.getBoundingClientRect())
      .filter((b) => b.width > 0 && b.height > 0)
      .map((b) => ({
        left: b.left - rect.left - pad,
        right: b.right - rect.left + pad,
        top: b.top - rect.top - pad,
        bottom: b.bottom - rect.top + pad,
      }));

    const cols = Math.max(1, Math.floor(width / style.gap));
    const rows = Math.max(1, Math.floor(height / style.gap));
    const x0 = (width - (cols - 1) * style.gap) / 2;
    const y0 = (height - (rows - 1) * style.gap) / 2;

    const previous = needles;
    needles = [];
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        const x = x0 + col * style.gap;
        const y = y0 + r * style.gap;
        if (holes.some((h) => x > h.left && x < h.right && y > h.top && y < h.bottom)) continue;
        // First layout: scattered, so the field visibly settles north on load.
        const a = previous.length || reduceMotion.matches ? NORTH : Math.random() * Math.PI * 2;
        needles.push({ x, y, a, v: 0 });
      }
    }
  }

  /** Move the pole towards the pointer, or along a slow Lissajous path when idle. */
  function movePole(dt: number, now: number) {
    // A pointer resting inside the field stays the magnet.
    const idle = !pointerInside && now - lastPointer > IDLE_AFTER;
    if (idle) {
      const t = now / 1000;
      target.x = width * (0.5 + 0.36 * Math.sin(t * 0.23 + 1.3));
      target.y = height * (0.45 + 0.3 * Math.sin(t * 0.31));
      target.pull = 0.8;
    }
    // While the pole is switched off it jumps; once on, it glides.
    const follow = pole.pull < 0.02 ? 1 : Math.min(1, dt * (idle ? 3 : 14));
    pole.x += (target.x - pole.x) * follow;
    pole.y += (target.y - pole.y) * follow;
    pole.pull += (target.pull - pole.pull) * Math.min(1, dt * 4);
  }

  function step(dt: number) {
    for (const n of needles) {
      let bx = 0;
      let by = -1; // earth field: north is up
      if (pole.pull > 0.001) {
        const dx = pole.x - n.x;
        const dy = pole.y - n.y;
        const d2 = Math.max(dx * dx + dy * dy, 24 * 24);
        const d = Math.sqrt(d2);
        // Point pole: strength falls off with 1/r², equal to the earth field at REACH.
        const s = (pole.pull * REACH * REACH) / d2;
        bx += (dx / d) * s;
        by += (dy / d) * s;
      }
      const error = Math.sin(Math.atan2(by, bx) - n.a);
      n.v += (STIFFNESS * error - DAMPING * n.v) * dt;
      n.a += n.v * dt;
    }
  }

  function draw() {
    c.clearRect(0, 0, width, height);
    c.lineWidth = style.width;
    c.lineCap = 'round';

    // South halves in ink, north halves in accent: two passes, two strokes.
    c.strokeStyle = style.ink;
    c.beginPath();
    for (const n of needles) {
      const dx = Math.cos(n.a) * style.length;
      const dy = Math.sin(n.a) * style.length;
      c.moveTo(n.x - dx, n.y - dy);
      c.lineTo(n.x, n.y);
    }
    c.stroke();

    c.strokeStyle = style.accent;
    c.beginPath();
    for (const n of needles) {
      const dx = Math.cos(n.a) * style.length;
      const dy = Math.sin(n.a) * style.length;
      c.moveTo(n.x, n.y);
      c.lineTo(n.x + dx, n.y + dy);
    }
    c.stroke();
  }

  function tick(now: number) {
    frame = 0;
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    movePole(dt, now);
    step(dt);
    draw();
    if (visible) frame = requestAnimationFrame(tick);
  }

  function start() {
    if (frame || reduceMotion.matches) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function refresh() {
    layout();
    if (reduceMotion.matches) {
      stop();
      for (const n of needles) n.a = NORTH;
      draw();
    } else {
      start();
    }
  }

  window.addEventListener(
    'pointermove',
    (e) => {
      const rect = canvas.getBoundingClientRect();
      target.x = e.clientX - rect.left;
      target.y = e.clientY - rect.top;
      pointerInside = target.y > -REACH && target.y < rect.height + REACH;
      target.pull = pointerInside ? 1 : 0;
      lastPointer = performance.now();
    },
    { passive: true },
  );
  const release = () => {
    pointerInside = false;
    target.pull = 0;
  };
  document.documentElement.addEventListener('pointerleave', release);
  window.addEventListener('pointerup', (e) => e.pointerType !== 'mouse' && release());
  window.addEventListener('pointercancel', release);

  new ResizeObserver(refresh).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    else stop();
  }).observe(canvas);
  reduceMotion.addEventListener('change', refresh);
  // Web fonts change the size of the text the grid avoids.
  document.fonts?.ready.then(refresh);
}

const canvas = document.querySelector<HTMLCanvasElement>('canvas[data-field]');
if (canvas) init(canvas);
