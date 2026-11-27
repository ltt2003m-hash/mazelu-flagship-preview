/* ==========================================================================
   MAZELU V8 — Core Client Runtime
   Handles: ?static=1 QA mode, Focus Trap helper, Mobile Drawer Nav,
   Language Switcher, Photo RadioGroup Switcher, Print Hook, Lazy Video,
   and Applications Reference Ledger Filter.
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.MAZELU_V8 || {};
  var root = document.documentElement;
  var params = new URLSearchParams(window.location.search);
  var isStatic = params.get('static') === '1';
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. ?static=1 QA mode */
  if (isStatic) {
    root.classList.add('is-static');
    document.querySelectorAll('img[loading="lazy"]').forEach(function (img) {
      img.setAttribute('loading', 'eager');
    });
  }

  /* 2. Reusable Focus Trap & Scroll Lock Helper */
  var activeDialog = null;
  var lastFocused = null;
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function getFocusable(container) {
    return Array.prototype.slice.call(container.querySelectorAll(FOCUSABLE)).filter(function (el) {
      return !el.hidden && el.offsetParent !== null;
    });
  }

  function openDialog(el, backdrop, onClose) {
    if (!el) return;
    lastFocused = document.activeElement;
    activeDialog = { el: el, backdrop: backdrop, onClose: onClose };
    if (backdrop) backdrop.hidden = false;
    el.hidden = false;
    document.body.style.overflow = 'hidden';
    var focusables = getFocusable(el);
    if (focusables.length) focusables[0].focus();
  }

  function closeDialog() {
    if (!activeDialog) return;
    var d = activeDialog;
    activeDialog = null;
    d.el.hidden = true;
    if (d.backdrop) d.backdrop.hidden = true;
    document.body.style.overflow = '';
    if (typeof d.onClose === 'function') d.onClose();
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
    lastFocused = null;
  }

  document.addEventListener('keydown', function (e) {
    if (!activeDialog) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeDialog();
      return;
    }
    if (e.key === 'Tab') {
      var list = getFocusable(activeDialog.el);
      if (!list.length) return;
      var first = list[0];
      var last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  window.MAZELU_UI = {
    openDialog: openDialog,
    closeDialog: closeDialog,
    isStatic: isStatic,
    reducedMotion: reducedMotion
  };

  /* 3. Mobile Navigation Drawer */
  var menuBtn = document.querySelector('[data-mobile-menu-btn]');
  var mobileDrawer = document.querySelector('[data-mobile-drawer]');
  var mobileBackdrop = document.querySelector('[data-mobile-backdrop]');
  var mobileClose = document.querySelector('[data-mobile-close]');

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', function () {
      if (mobileDrawer.hidden) {
        menuBtn.setAttribute('aria-expanded', 'true');
        openDialog(mobileDrawer, mobileBackdrop, function () {
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      } else {
        closeDialog();
      }
    });
    if (mobileClose) mobileClose.addEventListener('click', closeDialog);
    if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeDialog);
  }

  /* 4. Language Switcher (Preserves exact page route across ZH/EN/VI/UK) */
  var langSelect = document.querySelector('[data-lang-switcher]');
  if (langSelect && langSelect.tagName === 'SELECT') {
    langSelect.addEventListener('change', function () {
      var opt = langSelect.options[langSelect.selectedIndex];
      if (!opt) return;
      var targetLang = opt.getAttribute('data-lang') || opt.value;
      var targetHref = opt.getAttribute('data-href');
      try { localStorage.setItem('mazelu-lang', targetLang); } catch (_) {}
      if (targetHref) {
        var qs = window.location.search || '';
        var hash = window.location.hash || '';
        window.location.href = targetHref + qs + hash;
      }
    });
  }

  document.querySelectorAll('.mobile-drawer__lang-link').forEach(function (a) {
    a.addEventListener('click', function () {
      var l = a.getAttribute('data-lang');
      if (l) {
        try { localStorage.setItem('mazelu-lang', l); } catch (_) {}
      }
    });
  });

  /* 5. Product Photo RadioGroup Switcher (Studio <-> Unretouched Workshop) */
  function setPhotoMode(switcher, mode) {
    var scope = switcher.closest('[data-product-detail], [data-spec-drawer], [data-compare-modal]') || document;
    var btns = switcher.querySelectorAll('[data-photo-mode]');
    btns.forEach(function (b) {
      var active = b.getAttribute('data-photo-mode') === mode;
      b.setAttribute('aria-checked', active ? 'true' : 'false');
      b.setAttribute('tabindex', active ? '0' : '-1');
    });

    var imgs = scope.querySelectorAll('[data-photo-img]');
    imgs.forEach(function (img) {
      var studioSrc = img.getAttribute('data-studio-src');
      var studioSrcset = img.getAttribute('data-studio-srcset');
      var shopSrc = img.getAttribute('data-shop-src');
      if (mode === 'shop' && shopSrc) {
        img.removeAttribute('srcset');
        img.setAttribute('src', shopSrc);
      } else if (studioSrc) {
        img.setAttribute('src', studioSrc);
        if (studioSrcset) img.setAttribute('srcset', studioSrcset);
      }
    });

    var cap = scope.querySelector('[data-photo-caption]');
    if (cap) {
      var cText = mode === 'shop'
        ? (cap.getAttribute('data-shop-caption') || (DATA.common && DATA.common.photoShopCaption) || '')
        : (cap.getAttribute('data-studio-caption') || (DATA.common && DATA.common.photoStudioCaption) || '');
      if (cText) cap.textContent = cText;
    }
  }

  window.MAZELU_UI.setPhotoMode = setPhotoMode;

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-photo-mode]');
    if (!btn) return;
    var switcher = btn.closest('[data-photo-switcher]');
    if (!switcher) return;
    setPhotoMode(switcher, btn.getAttribute('data-photo-mode'));
  });

  document.addEventListener('keydown', function (e) {
    var btn = e.target.closest('[data-photo-mode]');
    if (!btn) return;
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    var switcher = btn.closest('[data-photo-switcher]');
    if (!switcher) return;
    e.preventDefault();
    var nextMode = btn.getAttribute('data-photo-mode') === 'studio' ? 'shop' : 'studio';
    setPhotoMode(switcher, nextMode);
    var nextBtn = switcher.querySelector('[data-photo-mode="' + nextMode + '"]');
    if (nextBtn) nextBtn.focus();
  });

  /* 6. A4 Print Lock & Metadata Hook */
  function preparePrint() {
    document.querySelectorAll('[data-product-detail] [data-photo-switcher]').forEach(function (sw) {
      setPhotoMode(sw, 'studio');
    });
    var today = new Date().toISOString().slice(0, 10);
    document.querySelectorAll('[data-print-date]').forEach(function (el) {
      el.textContent = today;
    });
    document.querySelectorAll('[data-print-url]').forEach(function (el) {
      el.textContent = window.location.href;
    });
  }

  window.addEventListener('beforeprint', preparePrint);

  document.querySelectorAll('[data-print-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      preparePrint();
      window.print();
    });
  });

  if (params.get('print') === '1' && !isStatic) {
    window.addEventListener('load', function () {
      preparePrint();
      setTimeout(function () { window.print(); }, 250);
    });
  }

  /* 7. Lazy Workshop Video (Respects prefers-reduced-motion & ?static=1) */
  document.querySelectorAll('[data-plant-video]').forEach(function (video) {
    var fig = video.closest('.cinema');
    var toggleBtn = fig ? fig.querySelector('[data-video-toggle]') : null;
    var loaded = false;

    function ensureLoaded() {
      if (loaded) return;
      var srcEl = video.querySelector('source[data-src]');
      if (srcEl) {
        srcEl.setAttribute('src', srcEl.getAttribute('data-src'));
        video.load();
      }
      loaded = true;
    }

    function syncBtn() {
      if (!toggleBtn) return;
      var playing = !video.paused && !video.ended;
      toggleBtn.textContent = playing
        ? (toggleBtn.getAttribute('data-label-pause') || 'Pause')
        : (toggleBtn.getAttribute('data-label-play') || 'Play');
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        ensureLoaded();
        if (video.paused) {
          var p = video.play();
          if (p && p.catch) p.catch(function () {});
        } else {
          video.pause();
        }
        setTimeout(syncBtn, 80);
      });
    }

    video.addEventListener('play', syncBtn);
    video.addEventListener('pause', syncBtn);

    if (!reducedMotion && !isStatic && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            ensureLoaded();
            var p = video.play();
            if (p && p.catch) p.catch(function () {});
          } else if (!video.paused) {
            video.pause();
          }
        });
      }, { threshold: 0.25 });
      io.observe(video);
    } else {
      syncBtn();
    }
  });

  /* 8. Applications Reference Ledger Filter */
  var ledgerBtns = document.querySelectorAll('[data-ledger-filter]');
  if (ledgerBtns.length) {
    ledgerBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-ledger-filter');
        ledgerBtns.forEach(function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        document.querySelectorAll('[data-ledger-row]').forEach(function (row) {
          var show = cat === 'all' || row.getAttribute('data-category') === cat;
          row.hidden = !show;
        });
      });
    });
  }
})();
