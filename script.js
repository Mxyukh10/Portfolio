// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.reveal');

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('in'), i * 60);
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => io.observe(el));

// Hero elements reveal immediately on load
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.hero .reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('in'), 150 + i * 140);
  });
});

// ===== Coming-soon modal =====
const modal = document.getElementById('project-modal');
const modalCloseBtn = document.getElementById('modal-close');
const modalTriggers = document.querySelectorAll('[data-project-modal]');

function openModal() {
  modal.hidden = false;
  modalCloseBtn.focus();
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
}

modalTriggers.forEach(btn => btn.addEventListener('click', openModal));
modalCloseBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

// ===== Ambient background canvas =====
const canvas = document.getElementById('signal-canvas');
const ctx = canvas.getContext('2d');
let w, h, dpr;

function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  w = window.innerWidth;
  h = window.innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resize();
window.addEventListener('resize', resize);

const blobs = [
  { x: 0.2, y: 0.15, r: 320, speed: 0.00012, phase: 0 },
  { x: 0.8, y: 0.35, r: 260, speed: 0.00016, phase: 2 },
  { x: 0.5, y: 0.7,  r: 380, speed: 0.0001,  phase: 4 },
];

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function drawAmbient(now) {
  ctx.clearRect(0, 0, w, h);
  blobs.forEach(b => {
    const t = reduceMotion ? 0 : now * b.speed + b.phase;
    const x = (b.x + Math.sin(t) * 0.06) * w;
    const y = (b.y + Math.cos(t * 0.8) * 0.05) * h;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, b.r);
    grad.addColorStop(0, 'rgba(58,160,255,0.10)');
    grad.addColorStop(1, 'rgba(58,160,255,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, b.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(drawAmbient);
}
requestAnimationFrame(drawAmbient);