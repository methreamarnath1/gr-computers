/* ============================================================
   GR COMPUTERS — animations.js
   Scroll reveal, parallax orbs, floating hero elements
   ============================================================ */

(function () {
  'use strict';

  /* --------------------------------------------------------
     1. INTERSECTION OBSERVER — SCROLL REVEAL (fade-up)
     -------------------------------------------------------- */
  function initScrollReveal() {
    const options = {
      threshold:  0.1,
      rootMargin: '0px 0px -48px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // fire once
        }
      });
    }, options);

    document.querySelectorAll('.fade-up').forEach(function (el) {
      observer.observe(el);
    });
  }

  /* --------------------------------------------------------
     2. PARALLAX MOUSE ORBS
     -------------------------------------------------------- */
  function initParallaxOrbs() {
    const orbs = document.querySelectorAll('.glow-orb, .hero-glow');
    if (!orbs.length) return;

    // Throttle mouse events
    let ticking = false;
    let mouseX = 0.5;
    let mouseY = 0.5;

    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX / window.innerWidth;
      mouseY = e.clientY / window.innerHeight;

      if (!ticking) {
        requestAnimationFrame(function () {
          orbs.forEach(function (orb, i) {
            const speed = (i + 1) * 18;
            orb.style.transform = 'translate(' +
              (mouseX * speed).toFixed(1) + 'px, ' +
              (mouseY * speed).toFixed(1) + 'px)';
          });
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* --------------------------------------------------------
     3. COUNTER ANIMATION (stats section)
     -------------------------------------------------------- */
  function animateCounter(el, target, suffix, duration) {
    const isFloat = target % 1 !== 0;
    const step    = (target / (duration / 16));
    let current   = 0;

    const tick = setInterval(function () {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(tick);
      }
      el.textContent = (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;
    }, 16);
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const el     = entry.target;
        const raw    = el.dataset.counter;   // e.g. "15000", "4.9", "12"
        const suffix = el.dataset.suffix || '';  // e.g. "k+", "+", ""
        const target = parseFloat(raw);
        animateCounter(el, target, suffix, 1800);
        observer.unobserve(el);
      });
    }, { threshold: 0.5 });

    counters.forEach(function (el) { observer.observe(el); });
  }

  /* --------------------------------------------------------
     4. SCROLL-SPY FOR SERVICES SIDEBAR
     -------------------------------------------------------- */
  function initScrollSpy() {
    const sidebar = document.querySelector('[data-scrollspy]');
    if (!sidebar) return;

    const links    = sidebar.querySelectorAll('a[href^="#"]');
    const sections = [];

    links.forEach(function (link) {
      const id  = link.getAttribute('href').slice(1);
      const sec = document.getElementById(id);
      if (sec) sections.push({ id, sec, link });
    });

    if (!sections.length) return;

    let ticking = false;

    window.addEventListener('scroll', function () {
      if (ticking) return;
      requestAnimationFrame(function () {
        const scrollY = window.scrollY + 140;
        let active = sections[0];

        sections.forEach(function (item) {
          if (item.sec.offsetTop <= scrollY) {
            active = item;
          }
        });

        links.forEach(function (l) {
          l.classList.remove('active-nav-link');
          l.classList.add('text-muted');
        });

        active.link.classList.add('active-nav-link');
        active.link.classList.remove('text-muted');

        ticking = false;
      });
      ticking = true;
    }, { passive: true });
  }

  /* --------------------------------------------------------
     5. IMAGE LAZY LOAD (IntersectionObserver)
     -------------------------------------------------------- */
  function initLazyImages() {
    if (!('IntersectionObserver' in window)) return;

    const images = document.querySelectorAll('img[data-src]');
    if (!images.length) return;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          observer.unobserve(img);
        }
      });
    }, { rootMargin: '200px' });

    images.forEach(function (img) { observer.observe(img); });
  }

  /* --------------------------------------------------------
     6. HERO SECTION — MAP HOVER EFFECT
     -------------------------------------------------------- */
  function initMapHover() {
    const mapWrap = document.querySelector('[data-map-hover]');
    if (!mapWrap) return;

    mapWrap.addEventListener('mouseenter', function () {
      this.style.filter    = 'grayscale(0)';
      this.style.opacity   = '1';
    });
    mapWrap.addEventListener('mouseleave', function () {
      this.style.filter    = 'grayscale(1)';
      this.style.opacity   = '0.5';
    });
  }

  /* --------------------------------------------------------
     7. INITIALIZE ALL ON DOM READY
     -------------------------------------------------------- */
  if (document.readyState !== 'loading') {
    init();
  } else {
    document.addEventListener('DOMContentLoaded', init);
  }

  function init() {
    initScrollReveal();
    initParallaxOrbs();
    initCounters();
    initScrollSpy();
    initLazyImages();
    initMapHover();
  }

})();