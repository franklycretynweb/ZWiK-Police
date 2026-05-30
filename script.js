/* ============================================================
   ZWiK Police — script.js
   ============================================================ */

/* ── Desktop nav dropdowns ────────────────────────────────── */
(function initDropdowns() {
  const items = document.querySelectorAll('.nav-item.has-dropdown');
  if (!items.length) return;

  function closeAll() {
    items.forEach(function(item) {
      item.classList.remove('is-open');
      item.querySelector('.nav-link').setAttribute('aria-expanded', 'false');
    });
  }

  items.forEach(function(item) {
    const btn = item.querySelector('.nav-link');

    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      const isOpen = item.classList.contains('is-open');
      closeAll();
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });

    /* Hover intent — open on mouseenter, close on mouseleave with small delay */
    let leaveTimer;

    item.addEventListener('mouseenter', function() {
      clearTimeout(leaveTimer);
      closeAll();
      item.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
    });

    item.addEventListener('mouseleave', function() {
      leaveTimer = setTimeout(function() {
        item.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }, 120);
    });
  });

  /* Close on outside click */
  document.addEventListener('click', closeAll);

  /* Close on Escape */
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeAll();
  });
})();

/* ── Mobile nav accordion ─────────────────────────────────── */
(function initMobileAccordion() {
  const toggles = document.querySelectorAll('.mob-nav-toggle');
  if (!toggles.length) return;

  toggles.forEach(function(toggle) {
    toggle.addEventListener('click', function() {
      const submenu = toggle.nextElementSibling;
      const isOpen  = toggle.classList.contains('is-open');

      /* Close all */
      toggles.forEach(function(t) {
        t.classList.remove('is-open');
        t.setAttribute('aria-expanded', 'false');
        if (t.nextElementSibling) t.nextElementSibling.classList.remove('is-open');
      });

      /* Open clicked */
      if (!isOpen) {
        toggle.classList.add('is-open');
        toggle.setAttribute('aria-expanded', 'true');
        submenu.classList.add('is-open');
      }
    });
  });
})();

/* ── FAQ Accordion ────────────────────────────────────────── */
(function initAccordion() {
  const accordion = document.querySelector('.accordion');
  if (!accordion) return;

  accordion.addEventListener('click', function (e) {
    const header = e.target.closest('.faq-item h3');
    if (!header) return;

    const item = header.closest('.faq-item');
    const isOpen = item.classList.contains('open');

    /* Close all */
    accordion.querySelectorAll('.faq-item.open').forEach(function (el) {
      el.classList.remove('open');
      el.querySelector('.plus').classList.remove('minus');
    });

    /* Open clicked (unless it was already open) */
    if (!isOpen) {
      item.classList.add('open');
      item.querySelector('.plus').classList.add('minus');
    }
  });
})();

/* ── Hamburger / Mobile Nav ────────────────────────────────── */
(function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const overlay   = document.getElementById('mobile-nav');
  if (!hamburger || !overlay) return;

  function openNav() {
    hamburger.classList.add('is-open');
    hamburger.setAttribute('aria-expanded', 'true');
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    hamburger.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', function () {
    hamburger.classList.contains('is-open') ? closeNav() : openNav();
  });

  /* Close when any link inside nav is clicked */
  overlay.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  /* Close on Escape */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });
})();

/* ── Sticky header shadow on scroll ───────────────────────── */
(function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const observer = new IntersectionObserver(
    function (entries) {
      header.classList.toggle('is-scrolled', !entries[0].isIntersecting);
    },
    { threshold: 0, rootMargin: '-1px 0px 0px 0px' }
  );

  /* Observe a tiny sentinel at top of page */
  const sentinel = document.createElement('div');
  sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:1px;pointer-events:none;';
  document.body.prepend(sentinel);
  observer.observe(sentinel);
})();

/* ── Intersection Observer — fade-in on scroll ─────────────── */
(function initFadeIn() {
  const elements = document.querySelectorAll(
    '.info-card, .quick-tile, .stat-pill, .faq-item, .quality-card, .locality-panel'
  );

  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(function (el, i) {
    el.classList.add('fade-in');
    /* Stagger delay for grid children */
    el.style.transitionDelay = (i % 6) * 60 + 'ms';
    observer.observe(el);
  });
})();
