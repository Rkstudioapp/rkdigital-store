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

  // 5. Keep sticky header positioned cleanly below the offer bar
  var offerBar = document.getElementById('offerBar');
  function syncOfferBarHeight() {
    if (!offerBar) return;
    document.documentElement.style.setProperty(
      '--offer-bar-height',
      offerBar.offsetHeight + 'px'
    );
  }
  if (offerBar) {
    syncOfferBarHeight();
    window.addEventListener('resize', syncOfferBarHeight, { passive: true });
    window.addEventListener('load', syncOfferBarHeight);
  }

  // 6. 30-Minute Offer Countdown Timer (persisted in localStorage)
  var timerEl = document.getElementById('timer');
  if (timerEl) {
    var TIMER_KEY = 'vastu_offer_deadline';
    var DURATION_MS = 30 * 60 * 1000;

    function getDeadline() {
      var now = Date.now();
      var stored = null;
      try {
        stored = parseInt(localStorage.getItem(TIMER_KEY), 10);
      } catch (err) {
        stored = null;
      }
      if (!stored || isNaN(stored) || stored <= now) {
        stored = now + DURATION_MS;
        try {
          localStorage.setItem(TIMER_KEY, String(stored));
        } catch (err) {
          // Ignore storage errors (e.g. private browsing restrictions)
        }
      }
      return stored;
    }

    var deadline = getDeadline();

    function updateTimer() {
      var remaining = deadline - Date.now();
      if (remaining <= 0) {
        deadline = Date.now() + DURATION_MS;
        try {
          localStorage.setItem(TIMER_KEY, String(deadline));
        } catch (err) {
          // Ignore storage errors
        }
        remaining = DURATION_MS;
      }
      var totalSeconds = Math.floor(remaining / 1000);
      var minutes = Math.floor(totalSeconds / 60);
      var seconds = totalSeconds % 60;
      timerEl.textContent =
        String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
    }

    updateTimer();
    setInterval(updateTimer, 1000);
  }

  // 7. Purchase Notification Popup (every 5 seconds, visible 4 seconds)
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
      'અંદાજ',
      'મહેસાણા',
    ];
    var hideTimeout = null;

    function showPurchasePopup() {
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
})();
