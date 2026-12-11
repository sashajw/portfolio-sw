// ===== Starfield =====
// Settings you can tweak:
const STAR_DENSITY = 0.00018; // stars per pixel of screen area (higher = more stars)
const TWINKLE = true;

(function starfield() {
  const canvas = document.getElementById('stars');
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stars = [];
  let w, h, dpr;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    makeStars();
    if (reduceMotion || !TWINKLE) draw(0);
  }

  function makeStars() {
    const count = Math.round(w * h * STAR_DENSITY);
    stars = [];
    for (let i = 0; i < count; i++) {
      const roll = Math.random();
      const tint = Math.random();
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: roll < 0.78 ? 0.6 : roll < 0.95 ? 1.1 : 1.6,
        base: 0.3 + Math.random() * 0.65,
        speed: 0.4 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        color: tint < 0.12 ? '168,198,255' : tint < 0.18 ? '255,217,168' : '255,255,255'
      });
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      let a = s.base;
      if (TWINKLE && !reduceMotion && s.r > 0.6) {
        a = s.base * (0.55 + 0.45 * Math.sin(t / 1000 * s.speed + s.phase));
      }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${s.color},${a})`;
      if (s.r > 1.5) { ctx.shadowBlur = 6; ctx.shadowColor = 'rgba(200,220,255,0.7)'; }
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  function loop(t) {
    draw(t);
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resize);
  resize();
  if (TWINKLE && !reduceMotion) requestAnimationFrame(loop);
})();

// ===== Gallery lightbox =====
(function lightbox() {
  const dialog = document.getElementById('lightbox');
  const big = dialog.querySelector('img');
  document.querySelectorAll('.gallery > img').forEach((img) => {
    img.tabIndex = 0;
    const open = () => { big.src = img.src; big.alt = img.alt; dialog.showModal(); };
    img.addEventListener('click', open);
    img.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(); });
  });
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
})();

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();
