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
    const toggle = e.target.closest('.faq-toggle');
    if (!toggle) return;

    const item   = toggle.closest('.faq-item');
    const isOpen = item.classList.contains('open');

    /* Close all */
    accordion.querySelectorAll('.faq-item.open').forEach(function (el) {
      el.classList.remove('open');
      const t = el.querySelector('.faq-toggle');
      if (t) t.setAttribute('aria-expanded', 'false');
      const plus = el.querySelector('.plus');
      if (plus) plus.classList.remove('minus');
    });

    /* Open clicked (unless it was already open) */
    if (!isOpen) {
      item.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      const plus = item.querySelector('.plus');
      if (plus) plus.classList.add('minus');
    }
  });

  /* Keyboard: Enter/Space handled natively by <button>, but also support Escape */
  accordion.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      const toggle = e.target.closest('.faq-toggle');
      if (!toggle) return;
      const item = toggle.closest('.faq-item');
      item.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      const plus = item.querySelector('.plus');
      if (plus) plus.classList.remove('minus');
      toggle.focus();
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

/* ── Pre-header: contrast toggle ──────────────────────────── */
(function initContrastToggle() {
  var btns = document.querySelectorAll('.contrast-btn');
  if (!btns.length) return;

  var root = document.documentElement;
  var STORAGE_KEY = 'zwik-contrast';

  function applyContrast(mode) {
    root.classList.remove('contrast-high');
    if (mode === 'high') root.classList.add('contrast-high');

    btns.forEach(function(btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-contrast') === mode);
    });

    try { localStorage.setItem(STORAGE_KEY, mode); } catch(e) {}
  }

  btns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      applyContrast(btn.getAttribute('data-contrast'));
    });
  });

  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved && saved !== 'default') applyContrast(saved);
  } catch(e) {}
})();

/* ── Coverage map: SVG locality info card ──────────────────── */
(function initCoverageMap() {
  var card  = document.querySelector('.coverage-v2-card');
  var wrap  = document.querySelector('[data-coverage-map]');
  if (!wrap) return;

  var panel    = document.getElementById('coverage-map-tooltip');
  var regions  = wrap.querySelectorAll('.coverage-region');
  if (!panel || !regions.length) return;

  var elKicker = panel.querySelector('.cmc-kicker');
  var elTitle  = panel.querySelector('.coverage-tip-title');
  var elStatus = panel.querySelector('.coverage-tip-status');
  var elMeta   = panel.querySelector('.coverage-tip-meta');

  var activeRegion = null;
  var pinned = false;
  var closeTimer = 0;

  function activateRegion(region, shouldPin) {
    window.clearTimeout(closeTimer);

    if (activeRegion && activeRegion !== region) {
      activeRegion.classList.remove('is-active');
      activeRegion.removeAttribute('aria-describedby');
    }

    activeRegion = region;
    pinned = Boolean(shouldPin);
    region.classList.add('is-active');
    region.setAttribute('aria-describedby', 'coverage-map-tooltip');

    var isNotice = region.classList.contains('coverage-region--notice');
    panel.classList.add('is-active');
    panel.classList.toggle('is-notice-active', isNotice);

    elTitle.textContent  = region.dataset.name || region.getAttribute('aria-label') || 'Miejscowość';
    elStatus.textContent = region.dataset.status || 'Brak aktywnych wyłączeń';
    elMeta.textContent   = [region.dataset.quality, region.dataset.reading].filter(Boolean).join(' · ');
    /* kicker stays as-is ("Miejscowość") */
  }

  function deactivateRegion(force) {
    if (pinned && !force) return;
    if (activeRegion) {
      activeRegion.classList.remove('is-active');
      activeRegion.removeAttribute('aria-describedby');
    }
    activeRegion = null;
    pinned = false;
    panel.classList.remove('is-active', 'is-notice-active');
  }

  regions.forEach(function(region) {
    region.addEventListener('mouseenter', function() { activateRegion(region, false); });
    region.addEventListener('mouseleave', function() {
      closeTimer = window.setTimeout(function() { deactivateRegion(false); }, 140);
    });
    region.addEventListener('focus', function() { activateRegion(region, false); });
    region.addEventListener('click', function(e) {
      e.preventDefault();
      activateRegion(region, true);
    });
    region.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activateRegion(region, true); }
    });
  });

  /* WCAG 1.4.13 — card must be hoverable: moving mouse to card keeps it visible */
  panel.addEventListener('mouseenter', function() { window.clearTimeout(closeTimer); });
  panel.addEventListener('mouseleave', function() {
    closeTimer = window.setTimeout(function() { deactivateRegion(false); }, 140);
  });

  wrap.addEventListener('focusout', function(e) {
    if (!wrap.contains(e.relatedTarget)) deactivateRegion(true);
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') deactivateRegion(true);
  });
  document.addEventListener('pointerdown', function(e) {
    if (card && !card.contains(e.target)) deactivateRegion(true);
  });
})();


/* ── Pre-header: font size toggle ─────────────────────────── */
(function initFontSizeToggle() {
  var btns = document.querySelectorAll('.font-size-btn');
  if (!btns.length) return;

  var root = document.documentElement;
  var STORAGE_KEY = 'zwik-fontsize';

  function applySize(size) {
    root.classList.remove('font-large', 'font-xlarge');
    if (size === 'large') root.classList.add('font-large');
    if (size === 'xlarge') root.classList.add('font-xlarge');

    btns.forEach(function(btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-size') === size);
    });

    try { localStorage.setItem(STORAGE_KEY, size); } catch(e) {}
  }

  btns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      applySize(btn.getAttribute('data-size'));
    });
  });

  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved && saved !== 'default') applySize(saved);
  } catch(e) {}
})();


// CPM Accordion
(function () {
  document.querySelectorAll('.cpm-item-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.cpm-item');
      var isOpen = item.classList.contains('cpm-open');
      item.closest('.cpm-accordion').querySelectorAll('.cpm-item').forEach(function (i) {
        i.classList.remove('cpm-open');
        i.querySelector('.cpm-item-btn').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('cpm-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}());

// CPM Tabs
(function () {
  var tabs   = document.querySelectorAll('.cpm-tab');
  var panels = document.querySelectorAll('.cpm-tab-panel');
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('cpm-tab--active'); t.setAttribute('aria-selected', 'false'); });
      panels.forEach(function (p) { p.classList.remove('cpm-panel--active'); });
      tab.classList.add('cpm-tab--active');
      tab.setAttribute('aria-selected', 'true');
      if (panels[i]) panels[i].classList.add('cpm-panel--active');
    });
  });
}());
