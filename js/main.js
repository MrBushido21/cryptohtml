'use strict';

/* ============================================================
   HEADER — scroll effect
============================================================ */
const header = document.getElementById('header');

const onScroll = () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
};

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ============================================================
   BURGER MENU
============================================================ */
const burgerBtn  = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

const toggleMenu = (open) => {
  menuOpen = open;
  burgerBtn.classList.toggle('is-open', open);
  mobileMenu.classList.toggle('is-open', open);
  burgerBtn.setAttribute('aria-expanded', String(open));
  mobileMenu.setAttribute('aria-hidden', String(!open));
  document.body.style.overflow = open ? 'hidden' : '';
};

burgerBtn.addEventListener('click', () => toggleMenu(!menuOpen));

// Close on mobile link click
mobileMenu.querySelectorAll('.mobile-menu__link, .btn').forEach(link => {
  link.addEventListener('click', () => toggleMenu(false));
});

// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menuOpen) toggleMenu(false);
});

/* ============================================================
   SWIPER — Courses
============================================================ */
const coursesSwiper = new Swiper('.courses-swiper', {
  slidesPerView: 1.15,
  spaceBetween: 20,
  centeredSlides: false,
  loop: false,
  grabCursor: true,
  keyboard: { enabled: true },
  navigation: {
    prevEl: '#coursesPrev',
    nextEl: '#coursesNext',
  },
  pagination: {
    el: '.courses-pagination',
    clickable: true,
  },
  breakpoints: {
    560:  { slidesPerView: 1.5, spaceBetween: 20 },
    768:  { slidesPerView: 2,   spaceBetween: 24 },
    1024: { slidesPerView: 3,   spaceBetween: 28 },
  },
});

/* ============================================================
   SWIPER — Testimonials
============================================================ */
const testimonialsSwiper = new Swiper('.testimonials-swiper', {
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,
  grabCursor: true,
  autoplay: {
    delay: 5500,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },
  keyboard: { enabled: true },
  navigation: {
    prevEl: '#testimonialsPrev',
    nextEl: '#testimonialsNext',
  },
  pagination: {
    el: '.testimonials-pagination',
    clickable: true,
  },
  breakpoints: {
    768: { slidesPerView: 2, spaceBetween: 24 },
  },
});

/* ============================================================
   COUNTER ANIMATION — Hero stats
============================================================ */
const formatNum = (n) => {
  if (n >= 1000) return (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + 'K';
  return String(n);
};

const animateCounter = (el) => {
  const target  = parseInt(el.dataset.count, 10);
  const suffix  = el.dataset.suffix || '';
  const duration = 1800;
  const start    = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current  = Math.round(eased * target);

    el.textContent = formatNum(current) + suffix;

    if (progress < 1) requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
};

/* ============================================================
   INTERSECTION OBSERVER — reveal + counters
============================================================ */
const iObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el = entry.target;

      // Counter elements
      if (el.dataset.count !== undefined) {
        animateCounter(el);
        iObserver.unobserve(el);
        return;
      }

      // Reveal cards with staggered delay
      el.classList.add('in-view');
      iObserver.unobserve(el);
    });
  },
  { threshold: 0.15 }
);

// Observe reveal elements
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 90}ms`;
  iObserver.observe(el);
});

// Observe counters
document.querySelectorAll('[data-count]').forEach(el => iObserver.observe(el));

/* ============================================================
   SMOOTH ACTIVE NAV LINK on scroll
============================================================ */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav__link');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}`
          ? 'var(--text)'
          : '';
      });
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach(s => navObserver.observe(s));

/* ============================================================
   FAQ — prevent multiple open (optional UX)
   Native <details> handles toggle; we just add animation.
============================================================ */
document.querySelectorAll('.faq__item').forEach(item => {
  item.addEventListener('toggle', () => {
    // close others when one opens
    if (item.open) {
      document.querySelectorAll('.faq__item[open]').forEach(other => {
        if (other !== item) other.removeAttribute('open');
      });
    }
  });
});
