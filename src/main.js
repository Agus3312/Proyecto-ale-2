import './style.css';

/* =========================================
   STICKY NAVBAR
   ========================================= */
const navbar = document.getElementById('navbar');
const hero   = document.querySelector('.hero');

function updateNavbar() {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

/* =========================================
   MOBILE MENU TOGGLE
   ========================================= */
const navToggle  = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');

navToggle.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* =========================================
   HERO PARALLAX + LOAD ANIMATION
   ========================================= */
window.addEventListener('load', () => {
  hero.classList.add('loaded');
});

/* =========================================
   SCROLL REVEAL (Intersection Observer)
   ========================================= */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // Stagger siblings slightly
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
        const order    = siblings.indexOf(entry.target);
        const delay    = Math.min(order * 80, 320);

        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);

        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach(el => revealObserver.observe(el));

/* =========================================
   BEFORE / AFTER SLIDER
   ========================================= */
const slider       = document.getElementById('featuredSlider');
const sliderAfter  = document.getElementById('sliderAfter');
const sliderDivider = document.getElementById('sliderDivider');

if (slider && sliderAfter && sliderDivider) {
  let isDragging = false;
  let pct = 50; // current percent

  function setSliderPct(x) {
    const rect = slider.getBoundingClientRect();
    let p = ((x - rect.left) / rect.width) * 100;
    p = Math.max(5, Math.min(95, p));
    pct = p;
    sliderAfter.style.width    = p + '%';
    sliderDivider.style.left   = p + '%';
  }

  // Mouse events
  sliderDivider.addEventListener('mousedown', (e) => {
    isDragging = true;
    e.preventDefault();
  });
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    setSliderPct(e.clientX);
  });
  window.addEventListener('mouseup', () => { isDragging = false; });

  // Touch events
  sliderDivider.addEventListener('touchstart', (e) => {
    isDragging = true;
    e.preventDefault();
  }, { passive: false });
  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    setSliderPct(e.touches[0].clientX);
  }, { passive: true });
  window.addEventListener('touchend', () => { isDragging = false; });

  // Click on wrapper
  slider.addEventListener('click', (e) => {
    if (!isDragging) setSliderPct(e.clientX);
  });
}

/* =========================================
   SMOOTH SCROLL FOR NAV LINKS
   ========================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--nav-height')) || 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* =========================================
   PRODUCT CARD STAGGER ON REVEAL
   ========================================= */
document.querySelectorAll('.products-grid .product-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 80}ms`;
});

document.querySelectorAll('.testimonials-grid .testimonial-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 80}ms`;
});
