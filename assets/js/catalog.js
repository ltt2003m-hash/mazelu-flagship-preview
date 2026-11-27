/* ==========================================================================
   MAZELU V8 — Product Catalog, 4D Multi-Filter, Quick Spec Drawer &
   2–3 Model Side-by-Side Comparison Matrix
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.MAZELU_V8 || {};
  var UI = window.MAZELU_UI || {};
  var PRODUCTS = DATA.products || [];
  var PRODUCT_MAP = DATA.productMap || {};
  var COMPARE = DATA.compare || {};
  var COMMON = DATA.common || {};
  var PAGE_COPY = DATA.productsPage || {};
  var rootPrefix = document.documentElement.getAttribute('data-root') || '../';
  var lang = document.documentElement.getAttribute('data-lang') || 'zh';
  var langBase = rootPrefix + lang + '/';

  var byId = {};
  PRODUCTS.forEach(function (p) { byId[p.id] = p; });

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* -------------------- 1. Quick Spec Drawer (Home / Products / Detail) -------------------- */
  var drawer = document.querySelector('[data-spec-drawer]');
  var drawerBackdrop = document.querySelector('[data-drawer-backdrop]');
  var drawerClose = document.querySelector('[data-drawer-close]');

  function openSpecDrawer(id) {
    var p = byId[id];
    var copy = PRODUCT_MAP[id];
    if (!drawer || !p || !copy) return;

    var codeEl = drawer.querySelector('[data-drawer-code]');
    var titleEl = drawer.querySelector('[data-drawer-title]');
    var summaryEl = drawer.querySelector('[data-drawer-summary]');
    var imgEl = drawer.querySelector('[data-drawer-img]');
    var specsEl = drawer.querySelector('[data-drawer-specs]');
    var fullLink = drawer.querySelector('[data-drawer-full-link]');
    var sizingLink = drawer.querySelector('[data-drawer-sizing-link]');
    var rfqLink = drawer.querySelector('[data-drawer-rfq-link]');
    var switcher = drawer.querySelector('[data-photo-switcher]');

    if (codeEl) codeEl.textContent = p.code;
    if (titleEl) titleEl.textContent = copy.name;
    if (summaryEl) summaryEl.textContent = copy.summary;

    var stageEl = drawer.querySelector('[data-drawer-stage]');
    if (stageEl) {
      stageEl.innerHTML = '<img data-photo-img data-drawer-img' +
        ' data-studio-src="' + esc(rootPrefix + p.assets.studio1200) + '"' +
        ' data-studio-srcset="' + esc(rootPrefix + p.assets.studio600 + ' 600w, ' + rootPrefix + p.assets.studio1200 + ' 1200w') + '"' +
        ' data-shop-src="' + esc(rootPrefix + p.assets.shop) + '"' +
        ' src="' + esc(rootPrefix + p.assets.studio1200) + '"' +
        ' alt="' + esc(copy.name) + '" width="1200" height="900">';
    }

    if (switcher && UI.setPhotoMode) {
      UI.setPhotoMode(switcher, 'studio');
    }

    if (specsEl) {
      specsEl.innerHTML = (copy.specs || []).map(function (pair) {
        return '<div class="spec-dl__row"><dt>' + esc(pair[0]) + '</dt><dd>' + esc(pair[1]) + '</dd></div>';
      }).join('');
    }

    if (fullLink) fullLink.setAttribute('href', langBase + 'products/' + p.id + '.html');
    if (sizingLink) sizingLink.setAttribute('href', langBase + 'sizing/index.html?equip=' + encodeURIComponent(p.calcKey) + '&med=' + encodeURIComponent(p.defaultMedium) + '&mat=' + encodeURIComponent(p.defaultMat));
    if (rfqLink) rfqLink.setAttribute('href', langBase + 'documents/index.html?rfq=' + encodeURIComponent(p.id) + '#rfq');

    if (UI.openDialog) {
      UI.openDialog(drawer, drawerBackdrop);
    }
  }

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-drawer-open]');
    if (!trigger) return;
    openSpecDrawer(trigger.getAttribute('data-drawer-open'));
  });

  if (drawerClose && UI.closeDialog) drawerClose.addEventListener('click', UI.closeDialog);
  if (drawerBackdrop && UI.closeDialog) drawerBackdrop.addEventListener('click', UI.closeDialog);

  /* -------------------- 2. 4D Multi-Filter & URL Sync (Products Hub) -------------------- */
  var grid = document.querySelector('[data-product-grid]');
  var emptyState = document.querySelector('[data-filter-empty]');
  var countEl = document.querySelector('[data-filter-count]');
  var filterGroups = document.querySelectorAll('[data-filter-group]');

  var VALID_FILTERS = {
    div: ['fin', 'ne', 'heavy'],
    duty: ['heating', 'cooling', 'condensing', 'recovery', 'jacket'],
    media: ['steam', 'air_flue', 'water_glycol', 'thermal_oil', 'slurry', 'hydrogen_gas'],
    mat: ['ss304_316l', 'carbon_steel', 'copper', 'titanium', 'al_fin']
  };

  var state = {
    div: 'all',
    duty: 'all',
    media: 'all',
    mat: 'all',
    compare: []
  };

  function sanitizeParam(group, raw) {
    if (!raw || raw === 'all') return 'all';
    var v = String(raw).trim();
    return VALID_FILTERS[group].indexOf(v) > -1 ? v : 'all';
  }

  function syncUrl() {
    if (!grid) return;
    var url = new URL(window.location.href);
    ['div', 'duty', 'media', 'mat'].forEach(function (g) {
      if (state[g] !== 'all') url.searchParams.set(g, state[g]);
      else url.searchParams.delete(g);
    });
    if (state.compare.length) url.searchParams.set('compare', state.compare.join(','));
    else url.searchParams.delete('compare');
    try {
      history.replaceState(null, '', url.pathname + (url.search || '') + url.hash);
    } catch (_) {}
  }

  function applyFilters() {
    if (!grid) return;
    var cards = grid.querySelectorAll('[data-product-card]');
    var shown = 0;

    cards.forEach(function (card) {
      var matchDiv = state.div === 'all' || card.getAttribute('data-div') === state.div;
      var duties = (card.getAttribute('data-duties') || '').split(',');
      var media = (card.getAttribute('data-media') || '').split(',');
      var mats = (card.getAttribute('data-materials') || '').split(',');
      var matchDuty = state.duty === 'all' || duties.indexOf(state.duty) > -1;
      var matchMedia = state.media === 'all' || media.indexOf(state.media) > -1;
      var matchMat = state.mat === 'all' || mats.indexOf(state.mat) > -1;
      var visible = matchDiv && matchDuty && matchMedia && matchMat;
      card.hidden = !visible;
      if (visible) shown += 1;
    });

    if (emptyState) emptyState.hidden = shown > 0;
    if (countEl && PAGE_COPY.resultCountTemplate) {
      countEl.textContent = PAGE_COPY.resultCountTemplate
        .replace('{count}', String(shown))
        .replace('{total}', String(cards.length));
    }

    filterGroups.forEach(function (grp) {
      var key = grp.getAttribute('data-filter-group');
      grp.querySelectorAll('[data-filter-value]').forEach(function (btn) {
        var val = btn.getAttribute('data-filter-value');
        btn.setAttribute('aria-pressed', val === state[key] ? 'true' : 'false');
      });
    });

    syncUrl();
  }

  filterGroups.forEach(function (grp) {
    var key = grp.getAttribute('data-filter-group');
    grp.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-filter-value]');
      if (!btn) return;
      state[key] = sanitizeParam(key, btn.getAttribute('data-filter-value'));
      applyFilters();
    });
  });

  document.querySelectorAll('[data-filter-reset]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.div = 'all';
      state.duty = 'all';
      state.media = 'all';
      state.mat = 'all';
      applyFilters();
    });
  });

  /* -------------------- 3. Floating Compare Tray & 2–3 Model Matrix -------------------- */
  var tray = document.querySelector('[data-compare-tray]');
  var trayCount = document.querySelector('[data-compare-count]');
  var trayPills = document.querySelector('[data-compare-pills]');
  var trayStatus = document.querySelector('[data-compare-status]');
  var compareOpenBtn = document.querySelector('[data-compare-open]');
  var compareClearBtn = document.querySelector('[data-compare-clear]');
  var compareModal = document.querySelector('[data-compare-modal]');
  var compareBackdrop = document.querySelector('[data-compare-backdrop]');
  var compareCloseBtn = document.querySelector('[data-compare-close]');
  var compareTable = document.querySelector('[data-compare-table]');
  var compareToRfq = document.querySelector('[data-compare-to-rfq]');
  var compareCopyLink = document.querySelector('[data-compare-copy-link]');
  var comparePhotoSwitcher = document.querySelector('[data-compare-photo-switcher]');

  function announceCompare(msg) {
    if (trayStatus) trayStatus.textContent = msg || '';
  }

  function renderCompareTray() {
    if (!tray) return;
    var ids = state.compare;

    document.querySelectorAll('[data-compare-toggle]').forEach(function (btn) {
      var id = btn.getAttribute('data-compare-toggle');
      var on = ids.indexOf(id) > -1;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      var span = btn.querySelector('span');
      if (span) span.textContent = on ? (COMMON.addedToCompare || 'Added') : (COMMON.addToCompare || 'Compare');
    });

    tray.hidden = ids.length === 0;
    if (trayCount && COMPARE.traySelectedTemplate) {
      trayCount.textContent = COMPARE.traySelectedTemplate
        .replace('{count}', String(ids.length))
        .replace('{max}', '3');
    }

    if (trayPills) {
      trayPills.innerHTML = ids.map(function (id) {
        var p = byId[id];
        return '<span class="compare-pill"><span class="mono" translate="no">' + esc(p.code) + '</span>' +
          '<button type="button" data-compare-remove="' + esc(id) + '" aria-label="' + esc((COMMON.removeFromCompare || 'Remove') + ' ' + p.code) + '">×</button></span>';
      }).join('');
    }

    if (compareOpenBtn) {
      compareOpenBtn.setAttribute('aria-disabled', ids.length < 2 ? 'true' : 'false');
    }

    syncUrl();
  }

  function renderCompareMatrix() {
    if (!compareTable) return;
    var ids = state.compare;
    var rows = COMPARE.rows || {};
    var divLabels = (PAGE_COPY.filterLabels && PAGE_COPY.filterLabels.div) || {};

    var headCols = ids.map(function (id) {
      var p = byId[id];
      var copy = PRODUCT_MAP[id];
      return '<th>' +
        '<img class="compare-col-img" data-photo-img data-studio-src="' + esc(rootPrefix + p.assets.studio600) + '" data-shop-src="' + esc(rootPrefix + p.assets.shop) + '" src="' + esc(rootPrefix + p.assets.studio600) + '" alt="' + esc(copy.name) + '" width="600" height="450">' +
        '<div class="mono" style="font-size:13px;color:var(--accent)" translate="no">' + esc(p.code) + '</div>' +
        '<div style="margin-top:4px">' + esc(copy.name) + '</div>' +
        '</th>';
    }).join('');

    var matrixDefs = [
      { key: 'div', label: rows.div || 'Division', get: function (id) { return divLabels[byId[id].div] || byId[id].div; } },
      { key: 'specs', label: rows.specs || 'Specs', get: function (id) { return (PRODUCT_MAP[id].specs || []).map(function (s) { return s[0] + ': ' + s[1]; }).join('\n'); } },
      { key: 'subtypes', label: rows.subtypes || 'Subtypes', get: function (id) { return PRODUCT_MAP[id].subtypes; } },
      { key: 'materials', label: rows.materials || 'Materials', get: function (id) { return PRODUCT_MAP[id].materialsText; } },
      { key: 'duties', label: rows.duties || 'Duties', get: function (id) { return PRODUCT_MAP[id].dutiesText; } },
      { key: 'qa', label: rows.qa || 'QA', get: function (id) { return PRODUCT_MAP[id].qaText; } }
    ];

    var bodyRows = matrixDefs.map(function (def) {
      var vals = ids.map(function (id) { return def.get(id) || ''; });
      var unique = vals.filter(function (v, idx, arr) { return arr.indexOf(v) === idx; });
      var isDiff = unique.length > 1;
      var tds = vals.map(function (v) {
        return '<td style="white-space:pre-line">' + esc(v) + '</td>';
      }).join('');
      return '<tr' + (isDiff ? ' class="is-diff"' : '') + '><th>' + esc(def.label) + '</th>' + tds + '</tr>';
    }).join('');

    compareTable.innerHTML = '<thead><tr><th>' + esc(rows.code || 'Series') + '</th>' + headCols + '</tr></thead><tbody>' + bodyRows + '</tbody>';

    if (comparePhotoSwitcher && UI.setPhotoMode) {
      UI.setPhotoMode(comparePhotoSwitcher, 'studio');
    }
    if (compareToRfq) {
      compareToRfq.setAttribute('href', langBase + 'documents/index.html?rfq=' + encodeURIComponent(ids.join(',')) + '#rfq');
    }
  }

  function toggleCompare(id) {
    if (!byId[id]) return;
    var idx = state.compare.indexOf(id);
    if (idx > -1) {
      state.compare.splice(idx, 1);
      announceCompare((COMPARE.removedStatusTemplate || '').replace('{code}', byId[id].code));
    } else {
      if (state.compare.length >= 3) {
        announceCompare(COMPARE.maxReachedMessage || 'Maximum 3 models');
        return;
      }
      state.compare.push(id);
      announceCompare((COMPARE.addedStatusTemplate || '').replace('{code}', byId[id].code));
    }
    renderCompareTray();
  }

  document.addEventListener('click', function (e) {
    var toggleBtn = e.target.closest('[data-compare-toggle]');
    if (toggleBtn) {
      toggleCompare(toggleBtn.getAttribute('data-compare-toggle'));
      return;
    }
    var remBtn = e.target.closest('[data-compare-remove]');
    if (remBtn) {
      toggleCompare(remBtn.getAttribute('data-compare-remove'));
    }
  });

  if (compareOpenBtn) {
    compareOpenBtn.addEventListener('click', function () {
      if (state.compare.length < 2) {
        announceCompare(COMPARE.needMoreMessage || 'Select at least 2 models');
        return;
      }
      renderCompareMatrix();
      if (UI.openDialog) UI.openDialog(compareModal, compareBackdrop);
    });
  }

  if (compareClearBtn) {
    compareClearBtn.addEventListener('click', function () {
      state.compare = [];
      announceCompare('');
      renderCompareTray();
    });
  }

  if (compareCloseBtn && UI.closeDialog) compareCloseBtn.addEventListener('click', UI.closeDialog);
  if (compareBackdrop && UI.closeDialog) compareBackdrop.addEventListener('click', UI.closeDialog);

  if (compareCopyLink) {
    compareCopyLink.addEventListener('click', function () {
      var shareUrl = window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () {
          announceCompare(COMMON.copied || 'Copied');
        }).catch(function () {
          announceCompare(COMMON.copyFailed || 'Copy failed');
        });
      }
    });
  }

  /* -------------------- 4. Initial Query Parameter Restoration (Sanitized) -------------------- */
  var params = new URLSearchParams(window.location.search);
  if (grid) {
    state.div = sanitizeParam('div', params.get('div'));
    state.duty = sanitizeParam('duty', params.get('duty'));
    state.media = sanitizeParam('media', params.get('media'));
    state.mat = sanitizeParam('mat', params.get('mat'));

    var rawCompare = params.get('compare');
    if (rawCompare) {
      var seen = {};
      rawCompare.split(',').forEach(function (token) {
        var clean = String(token || '').trim().toLowerCase();
        if (byId[clean] && !seen[clean] && state.compare.length < 3) {
          seen[clean] = true;
          state.compare.push(clean);
        }
      });
    }

    applyFilters();
    renderCompareTray();
  }

  var drawerParam = params.get('drawer');
  if (drawerParam && byId[drawerParam]) {
    openSpecDrawer(drawerParam);
  }
})();
