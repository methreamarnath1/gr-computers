/* ============================================================
   GR COMPUTERS — components.js
   Reusable component renderers: navbar & footer injection
   ============================================================ */

(function () {
  "use strict";

  /* --------------------------------------------------------
     NAV ITEMS CONFIG
     -------------------------------------------------------- */
  var NAV_ITEMS = [
    { label: "Home", href: "index.html" },
    { label: "Services", href: "services.html" },
    { label: "Pricing", href: "pricing.html" },
    { label: "Project Work", href: "project-work.html" },
    { label: "Repair Services", href: "repair-services.html" },
    { label: "About", href: "about.html" },
    { label: "Contact", href: "contact.html" },
  ];

  /* --------------------------------------------------------
     CURRENT PAGE DETECTION
     -------------------------------------------------------- */
  function currentPage() {
    return window.location.pathname.split("/").pop() || "index.html";
  }

  /* --------------------------------------------------------
     RENDER NAVBAR
     -------------------------------------------------------- */
  function renderNavbar(activeOverride) {
    var active = activeOverride || currentPage();

    var desktopLinks = NAV_ITEMS.map(function (item) {
      var isActive = item.href === active;
      return (
        '<a href="' +
        item.href +
        '" class="navbar__link' +
        (isActive ? " navbar__link--active" : "") +
        '">' +
        item.label +
        "</a>"
      );
    }).join("\n");

    var mobileLinks = NAV_ITEMS.map(function (item) {
      var isActive = item.href === active;
      return (
        '<a href="' +
        item.href +
        '" class="mobile-menu__link' +
        (isActive ? " mobile-menu__link--active" : "") +
        '">' +
        '<span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>' +
        item.label +
        "</a>"
      );
    }).join("\n");

    var html = [
      '<nav class="navbar" role="navigation" aria-label="Main navigation">',
      '  <div class="navbar__inner">',
      '    <a href="index.html" class="navbar__brand" aria-label="GR Computers home">',
      '      <span class="material-symbols-outlined navbar__brand-icon" aria-hidden="true">memory</span>',
      '      <span class="navbar__brand-name">GR COMPUTERS</span>',
      "    </a>",
      '    <div class="navbar__nav">',
      desktopLinks,
      '      <a href="tel:09949989120" class="navbar__cta btn-press" data-track="navbar-call">Call Now</a>',
      "    </div>",
      '    <button class="navbar__hamburger" id="hamburger" ',
      '            aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">',
      "      <span></span><span></span><span></span>",
      "    </button>",
      "  </div>",
      "</nav>",
      '<div class="mobile-menu" id="mobile-menu" role="dialog" aria-label="Mobile menu">',
      mobileLinks,
      '  <a href="tel:09949989120" class="mobile-menu__cta" data-track="mobile-call">',
      "    📞 Call Now: 09949989120",
      "  </a>",
      "</div>",
    ].join("\n");

    return html;
  }

  /* --------------------------------------------------------
     RENDER FOOTER
     -------------------------------------------------------- */
  function renderFooter() {
    return [
      '<footer class="footer" role="contentinfo">',
      '  <div class="footer__grid">',
      "    <!-- Brand -->",
      "    <div>",
      '      <div class="footer__brand">',
      '        <span class="material-symbols-outlined footer__brand-icon" aria-hidden="true">memory</span>',
      '        <span class="footer__brand-name">GR COMPUTERS</span>',
      "      </div>",
      '      <p class="footer__desc">High-performance solutions for enthusiasts and professionals. Excellence in every component.</p>',
      '      <div class="footer__socials">',
      '        <a href="#" class="footer__social-link" aria-label="Facebook">',
      '          <span class="material-symbols-outlined" style="font-size:18px">share</span>',
      "        </a>",
      '        <a href="https://wa.me/919949989120" class="footer__social-link" aria-label="WhatsApp" rel="noopener">',
      '          <span class="material-symbols-outlined" style="font-size:18px">chat</span>',
      "        </a>",
      '        <a href="tel:09949989120" class="footer__social-link" aria-label="Phone">',
      '          <span class="material-symbols-outlined" style="font-size:18px">call</span>',
      "        </a>",
      "      </div>",
      "    </div>",
      "    <!-- Contact -->",
      "    <div>",
      '      <h3 class="footer__heading">Contact Details</h3>',
      '      <ul class="footer__list">',
      '        <li class="footer__list-item">',
      '          <span class="material-symbols-outlined" style="font-size:18px;color:var(--color-secondary-container)">call</span>',
      '          <a href="tel:09949989120">09949989120</a>',
      "        </li>",
      '        <li class="footer__list-item">',
      '          <span class="material-symbols-outlined" style="font-size:18px;flex-shrink:0;color:var(--color-secondary-container)">location_on</span>',
      "          Shop no 6-6-4/2 S, 48/13, Kattedan towards Aaramghar X Road, Hyderabad",
      "        </li>",
      '        <li class="footer__list-item">',
      '          <span class="material-symbols-outlined" style="font-size:18px;color:var(--color-secondary-container)">schedule</span>',
      "          Mon–Sat: 10AM – 8PM",
      "        </li>",
      "      </ul>",
      "    </div>",
      "    <!-- Links -->",
      "    <div>",
      '      <h3 class="footer__heading">Quick Links</h3>',
      '      <ul class="footer__list">',
      '        <li class="footer__list-item"><a href="services.html">Services</a></li>',
      '        <li class="footer__list-item"><a href="pricing.html">Pricing</a></li>',
      '        <li class="footer__list-item"><a href="repair-services.html">Repair Services</a></li>',
      '        <li class="footer__list-item"><a href="project-work.html">Project Work</a></li>',
      '        <li class="footer__list-item"><a href="about.html">About Us</a></li>',
      '        <li class="footer__list-item"><a href="contact.html">Contact</a></li>',
      "      </ul>",
      "    </div>",
      "  </div>",
      '  <div class="footer__bottom">',
      "    <p>© 2024 GR COMPUTERS. High-Performance Solutions.</p>",
      "    <p>Kattedan, Hyderabad</p>",
      "  </div>",
      "</footer>",
    ].join("\n");
  }

  /* --------------------------------------------------------
     INJECT INTO PAGE
     -------------------------------------------------------- */
  function inject() {
    // Navbar: inject before first child of body
    var navPlaceholder = document.getElementById("navbar-placeholder");
    if (navPlaceholder) {
      navPlaceholder.outerHTML = renderNavbar();
    }

    // Footer: inject footer placeholder
    var footerPlaceholder = document.getElementById("footer-placeholder");
    if (footerPlaceholder) {
      footerPlaceholder.outerHTML = renderFooter();
    }
  }

  if (document.readyState !== "loading") inject();
  else document.addEventListener("DOMContentLoaded", inject);
})();
