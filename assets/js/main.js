/* ============================================================
   GR COMPUTERS — main.js
   Core initialization: nav, mobile menu, smooth scroll
   ============================================================ */

(function () {
  'use strict';

  /* --------------------------------------------------------
     1. DOM READY HELPER
     -------------------------------------------------------- */
  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  /* --------------------------------------------------------
     2. MOBILE MENU
     -------------------------------------------------------- */
  function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    if (!hamburger || !mobileMenu) return;

    hamburger.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.toggle('is-open');
      hamburger.setAttribute('aria-expanded', isOpen);
      hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');

      // Animate bars
      const bars = hamburger.querySelectorAll('span');
      if (isOpen) {
        bars[0].style.transform = 'translateY(7px) rotate(45deg)';
        bars[1].style.opacity  = '0';
        bars[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        bars[0].style.transform = '';
        bars[1].style.opacity  = '';
        bars[2].style.transform = '';
      }
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', false);
        const bars = hamburger.querySelectorAll('span');
        bars[0].style.transform = '';
        bars[1].style.opacity  = '';
        bars[2].style.transform = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', false);
      }
    });
  }

  /* --------------------------------------------------------
     3. SMOOTH SCROLL FOR ANCHOR LINKS
     -------------------------------------------------------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        const navH = document.querySelector('.navbar') ? 88 : 0;
        const top  = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  /* --------------------------------------------------------
     4. NAVBAR SCROLL EFFECT
     -------------------------------------------------------- */
  function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    let lastY = 0;

    window.addEventListener('scroll', function () {
      const y = window.scrollY;
      if (y > 60) {
        navbar.style.boxShadow = '0 4px 40px rgba(0,0,0,0.5)';
      } else {
        navbar.style.boxShadow = '0 0 20px rgba(0,229,255,0.1)';
      }
      lastY = y;
    }, { passive: true });
  }

  /* --------------------------------------------------------
     5. ACTIVE NAV LINK HIGHLIGHTING
     (marks current page link as active)
     -------------------------------------------------------- */
  function initActiveNav() {
    const path    = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.navbar__link, .mobile-menu__link');

    navLinks.forEach(function (link) {
      const href = link.getAttribute('href') || '';
      if (href === path || (path === 'index.html' && href === 'index.html')) {
        link.classList.add('navbar__link--active');
        link.classList.remove('mobile-menu__link');
      }
    });
  }

  /* --------------------------------------------------------
     6. FAQ ACCORDION KEYBOARD SUPPORT
     -------------------------------------------------------- */
  function initFAQ() {
    document.querySelectorAll('.faq-item summary').forEach(function (summary) {
      summary.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.parentElement.open = !this.parentElement.open;
        }
      });
    });
  }

  /* --------------------------------------------------------
     7. CALL-TO-ACTION BUTTON ANALYTICS STUB
     (replace with real analytics if needed)
     -------------------------------------------------------- */
  function initCTATracking() {
    document.querySelectorAll('[data-track]').forEach(function (el) {
      el.addEventListener('click', function () {
        const action = this.dataset.track;
        if (typeof gtag === 'function') {
          gtag('event', 'click', { event_category: 'CTA', event_label: action });
        }
      });
    });
  }

  /* --------------------------------------------------------
     8. INITIALIZE ALL
     -------------------------------------------------------- */
  ready(function () {
    initMobileMenu();
    initSmoothScroll();
    initNavbarScroll();
    initActiveNav();
    initFAQ();
    initCTATracking();
  });

})();