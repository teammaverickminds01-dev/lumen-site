// ===== REGISTER GSAP PLUGINS =====
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// ===== CUSTOM CURSOR =====
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');
let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  gsap.to(cursorDot, { x: mouseX - 4, y: mouseY - 4, duration: 0.1 });
});

function animateRing() {
  ringX += (mouseX - 20 - ringX) * 0.12;
  ringY += (mouseY - 20 - ringY) * 0.12;
  cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll('a, button, .service-card, .project-card').forEach(el => {
  el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
  el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
});

// ===== LOADER =====
const loader = document.getElementById('loader');
const loaderLogo = loader.querySelector('.loader-logo');
const loaderBarFill = loader.querySelector('.loader-bar-fill');
const loaderPercent = loader.querySelector('.loader-percent');

const loaderTl = gsap.timeline({
  onComplete: () => {
    gsap.to(loader, { yPercent: -100, duration: 0.8, ease: 'power3.inOut', onComplete: () => {
      loader.style.display = 'none';
      initHeroAnimations();
    }});
  }
});

loaderTl
  .to(loaderLogo, { opacity: 1, duration: 0.5, ease: 'power2.out' })
  .to(loaderPercent, { opacity: 1, duration: 0.3 }, '-=0.2')
  .to(loaderBarFill, {
    width: '100%',
    duration: 1.5,
    ease: 'power2.inOut',
    onUpdate: function() {
      loaderPercent.textContent = Math.round(this.progress() * 100) + '%';
    }
  }, '-=0.1')
  .to({}, { duration: 0.3 });

// ===== HERO ANIMATIONS =====
function initHeroAnimations() {
  const heroTl = gsap.timeline();
  
  heroTl
    .to('.hero .line-inner', {
      y: 0,
      duration: 1,
      ease: 'power3.out',
      stagger: 0.12
    })
    .to('.hero-desc', { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.4')
    .to('.hero-actions', { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.4')
    .to('.hero-stats', { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.3')
    .to('.hero-scroll-indicator', { opacity: 1, duration: 0.5 }, '-=0.2');

  // Counter animation
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '+';
    gsap.to(el, {
      innerText: target,
      duration: 2,
      ease: 'power2.out',
      snap: { innerText: 1 },
      delay: 1.5,
      onUpdate: function() {
        el.textContent = Math.round(parseFloat(el.textContent)) + suffix;
      }
    });
  });
}

// ===== NAVIGATION =====
const nav = document.getElementById('nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  nav.classList.toggle('scrolled', scrollY > 50);
  lastScroll = scrollY;
});

// Smooth scroll for nav links
document.querySelectorAll('[data-nav], [data-mobile-nav]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      gsap.to(window, { scrollTo: { y: target, offsetY: 80 }, duration: 1, ease: 'power3.inOut' });
    }
    // Close mobile menu
    mobileMenu.classList.remove('active');
    menuToggle.classList.remove('active');
    document.body.style.overflow = '';
    // Update active state
    document.querySelectorAll('[data-nav]').forEach(a => a.classList.remove('active'));
    document.querySelectorAll(`[data-nav][href="${link.getAttribute('href')}"]`).forEach(a => a.classList.add('active'));
  });
});

// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  mobileMenu.classList.toggle('active');
  document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
});

// ===== SCROLL TRIGGER ANIMATIONS =====
// Reveal elements
gsap.utils.toArray('.reveal-up').forEach(el => {
  gsap.to(el, {
    scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
    opacity: 1, y: 0, duration: 0.8, ease: 'power3.out'
  });
});

gsap.utils.toArray('.reveal-left').forEach(el => {
  gsap.to(el, {
    scrollTrigger: { trigger: el, start: 'top 88%' },
    opacity: 1, x: 0, duration: 0.8, ease: 'power3.out'
  });
});

gsap.utils.toArray('.reveal-right').forEach(el => {
  gsap.to(el, {
    scrollTrigger: { trigger: el, start: 'top 88%' },
    opacity: 1, x: 0, duration: 0.8, ease: 'power3.out'
  });
});

gsap.utils.toArray('.reveal-scale').forEach(el => {
  gsap.to(el, {
    scrollTrigger: { trigger: el, start: 'top 88%' },
    opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out'
  });
});

// Parallax on hero background
gsap.to('.hero-bg-gradient', {
  scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
  y: 200, opacity: 0.3
});

gsap.to('.hero-grid-lines', {
  scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
  y: 100
});

// Services cards stagger
ScrollTrigger.batch('.service-card', {
  start: 'top 85%',
  onEnter: (elements) => {
    gsap.to(elements, { opacity: 1, y: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out' });
  }
});

// Project cards
ScrollTrigger.batch('.project-card', {
  start: 'top 85%',
  onEnter: (elements) => {
    gsap.to(elements, { opacity: 1, y: 0, scale: 1, stagger: 0.12, duration: 0.7, ease: 'power3.out' });
  }
});

// Process steps stagger
ScrollTrigger.batch('.process-step', {
  start: 'top 85%',
  onEnter: (elements) => {
    gsap.to(elements, { opacity: 1, y: 0, stagger: 0.15, duration: 0.7, ease: 'power3.out' });
  }
});

// CTA bg text parallax
gsap.to('.cta-bg-text', {
  scrollTrigger: { trigger: '.cta-section', start: 'top bottom', end: 'bottom top', scrub: 1 },
  x: -200
});

// About image float card
gsap.to('.about-float-card', {
  scrollTrigger: { trigger: '.about-section', start: 'top 60%', end: 'bottom top', scrub: 1 },
  y: -30
});

// Magnetic effect on buttons
document.querySelectorAll('.btn-primary, .nav-cta').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(btn, { x: x * 0.15, y: y * 0.15, duration: 0.3 });
  });
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
  });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 150;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  document.querySelectorAll('[data-nav]').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
});

// Form submit toast (visual feedback)
document.querySelector('.form-submit').addEventListener('click', function() {
  this.textContent = 'Message Sent!';
  this.style.background = '#28c840';
  setTimeout(() => {
    this.textContent = 'Send Message';
    this.style.background = '';
  }, 2500);
});