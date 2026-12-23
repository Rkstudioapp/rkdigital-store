/* =====================================================================
   વાસ્તુ સમાધાન — RK Digital Store
   Vanilla JavaScript: sticky header shadow, scroll reveal, FAQ polish
   ===================================================================== */

(function () {
  'use strict';

  // Mark document so scroll-reveal CSS only hides elements when JS is active
  document.documentElement.classList.add('js-ready');

  // 1. Sticky Header Shadow on Scroll
  var header = document.getElementById('siteHeader');
  function updateHeaderShadow() {
    if (!header) return;
    if (window.scrollY > 12) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  window.addEventListener('scroll', updateHeaderShadow, { passive: true });
  updateHeaderShadow();

  // 2. Scroll Reveal Animation via IntersectionObserver
  var revealElements = document.querySelectorAll('.reveal');
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // 3. Smooth Anchor Scroll (enhances CSS scroll-behavior for older browsers)
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      var target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // 4. Native <details> FAQ Accordion — keep only one item open at a time
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item && other.open) {
            other.open = false;
          }
        });
      }
    });
  });

  // 5. Purchase Notification Popup (every 5 seconds, visible 4 seconds)
  var popup = document.getElementById('purchasePopup');
  var popupText = document.getElementById('popupText');
  if (popup && popupText) {
    var names = [
      'રાજેશ પટેલ',
      'મીનાબેન શાહ',
      'અમિત દેસાઈ',
      'પ્રિયા મહેતા',
      'કિરણ ચૌહાણ',
      'જયેશ જોશી',
      'સંગીતા પટેલ',
      'વિપુલ ત્રિવેદી',
      'હેતલ પરીખ',
      'નિરવ દવે',
      'કૃતિ ભટ્ટ',
      'દર્શન સોલંકી',
      'પૂજા રાવલ',
      'મનીષ મોદી',
      'શ્રદ્ધા ઠાકર',
    ];
    var cities = [
      'અમદાવાદ',
      'સુરત',
      'વડોદરા',
      'રાજકોટ',
      'ભાવનગર',
      'જામનગર',
      'ગાંધીનગર',
      'જૂનાગઢ',
      'આણંદ',
      'મહેસાણા',
    ];
    var hideTimeout = null;

    function showPurchasePopup() {
      if (document.body.classList.contains('has-cookie-banner')) return;
      var name = names[Math.floor(Math.random() * names.length)];
      var city = cities[Math.floor(Math.random() * cities.length)];
      popupText.innerHTML =
        '<strong>' +
        name +
        '</strong> (' +
        city +
        ') એ અત્યારે <strong>વાસ્તુ સમાધાન</strong> ખરીદી!';
      popup.classList.add('show');
      if (hideTimeout) clearTimeout(hideTimeout);
      hideTimeout = setTimeout(function () {
        popup.classList.remove('show');
      }, 4000);
    }

    setInterval(showPurchasePopup, 5000);
  }

  // 6. Cookie Consent Banner (gates Meta Pixel tracking)
  var cookieBanner = document.getElementById('cookieBanner');
  var cookieAccept = document.getElementById('cookieAccept');
  var cookieDecline = document.getElementById('cookieDecline');
  if (cookieBanner && cookieAccept && cookieDecline) {
    var CONSENT_KEY = 'rk_cookie_consent';
    var savedConsent = null;
    try {
      savedConsent = localStorage.getItem(CONSENT_KEY);
    } catch (err) {
      savedConsent = null;
    }

    function hideCookieBanner() {
      cookieBanner.hidden = true;
      document.body.classList.remove('has-cookie-banner');
    }

    if (savedConsent === 'accepted') {
      if (typeof window.loadMetaPixel === 'function') {
        window.loadMetaPixel();
      }
      hideCookieBanner();
    } else if (savedConsent === 'declined') {
      hideCookieBanner();
    } else {
      cookieBanner.hidden = false;
      document.body.classList.add('has-cookie-banner');
    }

    cookieAccept.addEventListener('click', function () {
      try {
        localStorage.setItem(CONSENT_KEY, 'accepted');
      } catch (err) {
        // Ignore storage errors
      }
      if (typeof window.loadMetaPixel === 'function') {
        window.loadMetaPixel();
      }
      hideCookieBanner();
    });

    cookieDecline.addEventListener('click', function () {
      try {
        localStorage.setItem(CONSENT_KEY, 'declined');
      } catch (err) {
        // Ignore storage errors
      }
      hideCookieBanner();
    });
  }
})();
