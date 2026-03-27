/* ============================================================
   CLAUDE LANDING PAGE — script.js
   ============================================================ */

/* ── NAV scroll effect ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── Parallax backgrounds ── */
const parallaxEls = document.querySelectorAll('.parallax-bg[data-speed]');

function updateParallax() {
  const scrollY = window.scrollY;
  parallaxEls.forEach(el => {
    const speed  = parseFloat(el.dataset.speed) || 0.3;
    const parent = el.closest('.parallax-section, .cta-section');
    if (!parent) return;
    const rect   = parent.getBoundingClientRect();
    const center = rect.top + rect.height / 2;
    const offset = (window.innerHeight / 2 - center) * speed;
    el.style.transform = `translateY(${offset}px)`;
  });
}

window.addEventListener('scroll', updateParallax, { passive: true });
updateParallax();

/* ── Reveal on scroll ── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const delay = parseInt(entry.target.dataset.delay) || 0;
    setTimeout(() => entry.target.classList.add('visible'), delay);
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

/* ── Animated counters ── */
function animateCounter(el) {
  const target   = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start    = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    animateCounter(entry.target);
    counterObserver.unobserve(entry.target);
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

/* ── Floating particles in hero ── */
const particleContainer = document.getElementById('particles');
const PARTICLE_COUNT     = 50;

const colors = [
  'rgba(124,111,255,',
  'rgba(192,132,252,',
  'rgba(56,189,248,',
];

function createParticle() {
  const p      = document.createElement('div');
  p.className  = 'particle';
  const size   = Math.random() * 6 + 2;
  const color  = colors[Math.floor(Math.random() * colors.length)];
  const left   = Math.random() * 100;
  const delay  = Math.random() * 12;
  const dur    = Math.random() * 10 + 8;

  p.style.cssText = `
    width:${size}px;
    height:${size}px;
    left:${left}%;
    background:${color}${Math.random() * 0.6 + 0.2});
    animation-duration:${dur}s;
    animation-delay:${delay}s;
    box-shadow:0 0 ${size * 2}px ${color}0.4);
  `;
  particleContainer.appendChild(p);
}

for (let i = 0; i < PARTICLE_COUNT; i++) createParticle();

/* ── Smooth scroll for anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = nav.offsetHeight + 16;
    const top    = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── Mouse-move tilt on cards ── */
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect   = card.getBoundingClientRect();
    const x      = (e.clientX - rect.left) / rect.width  - 0.5;
    const y      = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-8px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
