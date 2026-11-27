/* ==========================================================================
   MAZELU V8 — Thermal Sizing Workbench v2
   4-Terminal LMTD + Ft + Fouling Rf + Temperature-Cross Blocker +
   6 Mineral-Styled Engineering Guardrails + URL Deep-Link + A4 Print
   ========================================================================== */
(function () {
  'use strict';

  var form = document.querySelector('[data-sizing-form]');
  if (!form) return;

  var DATA = window.MAZELU_V8 || {};
  var CFG = DATA.sizingConfig || {};
  var SZ = DATA.sizingPage || {};
  var COMMON = DATA.common || {};
  var PRODUCTS = DATA.products || [];
  var INTL = DATA.intl || 'en-US';
  var rootPrefix = document.documentElement.getAttribute('data-root') || '../../';
  var lang = document.documentElement.getAttribute('data-lang') || 'zh';
  var langBase = rootPrefix + lang + '/';

  var byId = {};
  PRODUCTS.forEach(function (p) { byId[p.id] = p; });

  var els = {
    equip: form.querySelector('[name="equip"]'),
    med: form.querySelector('[name="med"]'),
    mat: form.querySelector('[name="mat"]'),
    flow: form.querySelector('[name="flow"]'),
    flowUnit: form.querySelector('[name="flowUnit"]'),
    thi: form.querySelector('[name="thi"]'),
    tho: form.querySelector('[name="tho"]'),
    tci: form.querySelector('[name="tci"]'),
    tco: form.querySelector('[name="tco"]'),
    lmtd: form.querySelector('[name="lmtd"]'),
    ft: form.querySelector('[name="ft"]'),
    rf: form.querySelector('[name="rf"]'),
    rfCustom: form.querySelector('[name="rfCustom"]'),
    rfCustomWrap: form.querySelector('[data-rf-custom-wrap]'),
    tag: form.querySelector('[name="tag"]'),
    errorBox: document.querySelector('[data-sizing-error]'),
    guardrailsBox: document.querySelector('[data-sizing-guardrails]'),
    qKw: document.querySelector('[data-sizing-q-kw]'),
    kcal: document.querySelector('[data-sizing-kcal]'),
    btu: document.querySelector('[data-sizing-btu]'),
    lmtdOut: document.querySelector('[data-sizing-lmtd]'),
    effDtOut: document.querySelector('[data-sizing-effdt]'),
    uCleanOut: document.querySelector('[data-sizing-u-clean]'),
    uFouledOut: document.querySelector('[data-sizing-u-fouled]'),
    areaCleanOut: document.querySelector('[data-sizing-area-clean]'),
    areaDesignOut: document.querySelector('[data-sizing-area-design]'),
    recommended: document.querySelector('[data-sizing-recommended]'),
    toRfq: document.querySelector('[data-sizing-to-rfq]'),
    printBtn: document.querySelector('[data-sizing-print]'),
    copyBtn: document.querySelector('[data-sizing-copy]'),
    resetBtn: document.querySelector('[data-sizing-reset]'),
    statusEl: document.querySelector('[data-sizing-status]')
  };

  var mode = CFG.defaults ? CFG.defaults.mode : '4t';
  var lastSummary = '';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function fmt(num, maxFrac) {
    if (!isFinite(num)) return '--';
    return new Intl.NumberFormat(INTL, {
      minimumFractionDigits: maxFrac > 0 ? 1 : 0,
      maximumFractionDigits: maxFrac
    }).format(num);
  }

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function setMode(nextMode) {
    mode = nextMode === 'lmtd' ? 'lmtd' : '4t';
    document.querySelectorAll('[data-sizing-mode]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-sizing-mode') === mode ? 'true' : 'false');
    });
    form.querySelectorAll('[data-mode-only]').forEach(function (el) {
      el.hidden = el.getAttribute('data-mode-only') !== mode;
    });
    compute();
  }

  function setError(msg) {
    if (els.errorBox) {
      els.errorBox.textContent = msg;
      els.errorBox.hidden = !msg;
    }
    if (msg) {
      if (els.qKw) els.qKw.textContent = '--';
      if (els.kcal) els.kcal.textContent = '--';
      if (els.btu) els.btu.textContent = '--';
      if (els.lmtdOut) els.lmtdOut.textContent = '--';
      if (els.effDtOut) els.effDtOut.textContent = '--';
      if (els.uCleanOut) els.uCleanOut.textContent = '--';
      if (els.uFouledOut) els.uFouledOut.textContent = '--';
      if (els.areaCleanOut) els.areaCleanOut.textContent = '--';
      if (els.areaDesignOut) els.areaDesignOut.textContent = '--';
      if (els.guardrailsBox) {
        els.guardrailsBox.innerHTML = '';
        els.guardrailsBox.hidden = true;
      }
      lastSummary = '';
    }
  }

  function renderGuardrails(list) {
    if (!els.guardrailsBox) return;
    if (!list.length) {
      els.guardrailsBox.innerHTML = '';
      els.guardrailsBox.hidden = true;
      return;
    }
    var heading = '<div class="guardrails-box__heading">' + esc(SZ.guardrailsTitle || 'Engineering notices') + '</div>';
    var items = list.map(function (g) {
      var copy = (SZ.guardrails && SZ.guardrails[g.key]) || { title: g.key, message: '' };
      var actionBtn = '';
      if (g.action) {
        actionBtn = '<button type="button" class="btn btn--secondary btn--sm guardrail-card__btn" data-guardrail-action="' + esc(g.action.type) + '" data-guardrail-val="' + esc(g.action.val) + '">' + esc(g.action.label) + '</button>';
      }
      return '<div class="guardrail-card" data-guardrail-key="' + esc(g.key) + '">' +
        '<div class="guardrail-card__title">' + esc(copy.title) + '</div>' +
        '<p class="guardrail-card__msg">' + esc(copy.message) + '</p>' +
        actionBtn + '</div>';
    }).join('');
    els.guardrailsBox.innerHTML = heading + items;
    els.guardrailsBox.hidden = false;
  }

  function syncUrl(stateObj) {
    var url = new URL(window.location.href);
    Object.keys(stateObj).forEach(function (k) {
      if (stateObj[k] !== '' && stateObj[k] != null) url.searchParams.set(k, String(stateObj[k]));
      else url.searchParams.delete(k);
    });
    try { history.replaceState(null, '', url.pathname + url.search + url.hash); } catch (_) {}
  }

  function compute() {
    var equipKey = CFG.equip && CFG.equip[els.equip.value] ? els.equip.value : CFG.defaults.equip;
    var medKey = CFG.media && CFG.media[els.med.value] ? els.med.value : CFG.defaults.med;
    var matKey = CFG.materials && CFG.materials[els.mat.value] ? els.mat.value : CFG.defaults.mat;
    var flowUnit = els.flowUnit.value === 'm3' ? 'm3' : 'kg';
    var ftKey = CFG.flowTypes && CFG.flowTypes[els.ft.value] ? els.ft.value : CFG.defaults.ft;

    var isCustomRf = els.rf.value === 'custom';
    if (els.rfCustomWrap) els.rfCustomWrap.hidden = !isCustomRf;

    var rawFlow = parseFloat(els.flow.value);
    var thi = parseFloat(els.thi.value);
    var tho = parseFloat(els.tho.value);
    var tci = parseFloat(els.tci.value);
    var tco = parseFloat(els.tco.value);
    var lmtdDirect = parseFloat(els.lmtd.value);
    var rfVal = isCustomRf ? parseFloat(els.rfCustom.value) : parseFloat(els.rf.value);

    if (!isFinite(rawFlow) || rawFlow <= 0) rawFlow = CFG.defaults.flow;
    if (!isFinite(thi)) thi = CFG.defaults.thi;
    if (!isFinite(tho)) tho = CFG.defaults.tho;
    if (!isFinite(tci)) tci = CFG.defaults.tci;
    if (!isFinite(tco)) tco = CFG.defaults.tco;
    if (!isFinite(lmtdDirect)) lmtdDirect = CFG.defaults.lmtd;
    if (!isFinite(rfVal) || rfVal < 0) rfVal = CFG.defaults.rf;

    var limits = CFG.limits;
    rfVal = clamp(rfVal, limits.rf.min, limits.rf.max);
    var media = CFG.media[medKey];
    var equip = CFG.equip[equipKey];
    var material = CFG.materials[matKey];
    var ftFactor = CFG.flowTypes[ftKey].ft;

    var flowKgH = flowUnit === 'm3' ? rawFlow * media.density : rawFlow;
    flowKgH = clamp(flowKgH, limits.flowKg.min, limits.flowKg.max);

    var errs = SZ.errors || {};
    var lmtdVal = 0;
    var dT1 = 0;
    var dT2 = 0;
    var dTHot = thi - tho;

    if (dTHot <= 0) {
      setError(errs.hotDeltaInvalid || 'Th,in must be greater than Th,out.');
      return;
    }

    if (mode === '4t') {
      if (tco <= tci) {
        setError(errs.coldDeltaInvalid || 'Tc,out must be greater than Tc,in.');
        return;
      }
      if (thi <= tco) {
        setError(errs.tempCrossHot || 'Temperature cross: Th,in must exceed Tc,out.');
        return;
      }
      if (tho <= tci) {
        setError(errs.tempCrossCold || 'Temperature cross: Th,out must exceed Tc,in.');
        return;
      }
      dT1 = thi - tco;
      dT2 = tho - tci;
      lmtdVal = Math.abs(dT1 - dT2) < limits.lmtdEps
        ? dT1
        : (dT1 - dT2) / Math.log(dT1 / dT2);
    } else {
      lmtdVal = clamp(lmtdDirect, limits.lmtd.min, limits.lmtd.max);
    }

    setError('');

    var effDt = lmtdVal * ftFactor;
    var qKw = (flowKgH * media.cp * dTHot) / 3600;
    var kcalH = qKw * CFG.conversions.kwToKcalH;
    var btuH = qKw * CFG.conversions.kwToBtuH;

    var uClean = equip.uClean[medKey] * material.uFactor;
    var uFouled = 1 / ((1 / uClean) + rfVal);
    var areaClean = Math.max(limits.minArea, (qKw * 1000) / (uClean * effDt));
    var areaDesign = Math.max(limits.minArea, (qKw * 1000) / (uFouled * effDt));

    if (els.qKw) els.qKw.textContent = fmt(qKw, 1) + '\u00A0kW';
    if (els.kcal) els.kcal.textContent = fmt(kcalH, 0) + '\u00A0kcal/h';
    if (els.btu) els.btu.textContent = fmt(btuH, 0) + '\u00A0BTU/h';
    if (els.lmtdOut) els.lmtdOut.textContent = fmt(lmtdVal, 1) + '\u00A0°C';
    if (els.effDtOut) els.effDtOut.textContent = fmt(effDt, 1) + '\u00A0°C';
    if (els.uCleanOut) els.uCleanOut.textContent = fmt(uClean, 0) + '\u00A0W/(m²·K)';
    if (els.uFouledOut) els.uFouledOut.textContent = fmt(uFouled, 0) + '\u00A0W/(m²·K)';
    if (els.areaCleanOut) els.areaCleanOut.textContent = fmt(areaClean, 1) + '\u00A0m²';
    if (els.areaDesignOut) els.areaDesignOut.textContent = fmt(areaDesign, 1) + '\u00A0m²';

    if (els.recommended) {
      els.recommended.innerHTML = (equip.recommendedIds || []).map(function (pid) {
        var p = byId[pid];
        if (!p) return '';
        return '<a class="recommended-chip" href="' + langBase + 'products/' + p.id + '.html" translate="no">' + esc(p.code) + '</a>';
      }).join('');
    }

    // Engineering Guardrails (strictly silent on normal duty, mineral-styled when triggered)
    var th = CFG.guardrailThresholds;
    var maxT = mode === '4t' ? Math.max(thi, tho, tci, tco) : Math.max(thi, tho);
    var minT = mode === '4t' ? Math.min(thi, tho, tci, tco) : Math.min(thi, tho);
    var guardrails = [];
    var acts = SZ.guardrailActions || {};

    if (medKey === 'water' && maxT > th.waterBoilingC) {
      guardrails.push({ key: 'water_high_t' });
    }
    if (medKey === 'water' && minT < th.waterFreezeC) {
      guardrails.push({ key: 'water_freeze' });
    }
    if (matKey === 'CuCu' && (medKey === 'slurry' || maxT > th.copperMaxTempC)) {
      guardrails.push({
        key: 'copper_limit',
        action: { type: 'mat', val: 'SS316L', label: acts.switchSs316l || 'Switch to SS316L' }
      });
    }
    if (matKey === 'CarbonSteel' && medKey === 'air' && minT < th.carbonAcidDewC) {
      guardrails.push({
        key: 'carbon_dewpoint',
        action: { type: 'mat', val: 'NDSteel', label: acts.switchNdSteel || 'Switch to ND Steel' }
      });
    }
    if (medKey === 'slurry' && th.slurryBlockedEquips.indexOf(equipKey) > -1) {
      guardrails.push({
        key: 'slurry_fin_clog',
        action: { type: 'equip', val: 'sphe', label: acts.switchSphe || 'Switch to MZL-SPHE' }
      });
    }
    if (mode === '4t' && Math.min(dT1, dT2) < th.tightApproachC) {
      guardrails.push({ key: 'tight_approach' });
    }

    renderGuardrails(guardrails);

    // Print code & summary brief
    var tagVal = els.tag ? els.tag.value.trim() : '';
    var printCode = document.querySelector('[data-print-code]');
    if (printCode) printCode.textContent = tagVal || ('SIZING-' + equipKey.toUpperCase());

    var L = SZ.labels || {};
    var tempLine = mode === '4t'
      ? ('Th=' + thi + '->' + tho + ' C, Tc=' + tci + '->' + tco + ' C, LMTD=' + fmt(lmtdVal, 1) + ' C (Ft=' + ftFactor + ')')
      : ('Th=' + thi + '->' + tho + ' C, LMTD=' + fmt(lmtdVal, 1) + ' C (Ft=' + ftFactor + ')');

    lastSummary = [
      L.summaryHeader || 'MAZELU Thermal Pre-Sizing Brief',
      tagVal ? ('Tag: ' + tagVal) : null,
      (L.summaryEquip || 'Equipment & Material') + ': ' + (SZ.equip[equipKey] || equipKey) + ' / ' + (SZ.materials[matKey] || matKey),
      (L.summaryMedia || 'Medium & Flow') + ': ' + (SZ.media[medKey] || medKey) + ' / ' + fmt(rawFlow, 1) + ' ' + (flowUnit === 'm3' ? 'm3/h' : 'kg/h'),
      (L.summaryTemps || 'Temperatures') + ': ' + tempLine,
      (L.summaryFouling || 'Fouling & U') + ': Rf=' + rfVal + ' m2*K/W, U_clean=' + fmt(uClean, 0) + ', U_fouled=' + fmt(uFouled, 0) + ' W/(m2*K)',
      (L.summaryDuty || 'Duty') + ': ' + fmt(qKw, 1) + ' kW (' + fmt(kcalH, 0) + ' kcal/h)',
      (L.summaryArea || 'Area') + ': A_clean=' + fmt(areaClean, 1) + ' m2, A_design=' + fmt(areaDesign, 1) + ' m2'
    ].filter(Boolean).join('\n');

    if (els.toRfq) {
      els.toRfq.setAttribute('href', langBase + 'documents/index.html?rfq=sizing&note=' + encodeURIComponent(lastSummary) + '#rfq');
    }

    syncUrl({
      mode: mode,
      equip: equipKey,
      med: medKey,
      mat: matKey,
      flow: rawFlow,
      flowUnit: flowUnit,
      thi: thi,
      tho: tho,
      tci: mode === '4t' ? tci : '',
      tco: mode === '4t' ? tco : '',
      lmtd: mode === 'lmtd' ? lmtdVal : '',
      ft: ftKey,
      rf: rfVal
    });
  }

  // Guardrail quick-fix buttons
  if (els.guardrailsBox) {
    els.guardrailsBox.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-guardrail-action]');
      if (!btn) return;
      var type = btn.getAttribute('data-guardrail-action');
      var val = btn.getAttribute('data-guardrail-val');
      if (type === 'equip' && els.equip) els.equip.value = val;
      if (type === 'mat' && els.mat) els.mat.value = val;
      compute();
    });
  }

  // Mode buttons
  document.querySelectorAll('[data-sizing-mode]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setMode(btn.getAttribute('data-sizing-mode'));
    });
  });

  // Live input recalculation
  form.addEventListener('input', compute);
  form.addEventListener('change', compute);
  form.addEventListener('submit', function (e) { e.preventDefault(); compute(); });

  // Actions: Copy, Print, Reset
  if (els.copyBtn) {
    els.copyBtn.addEventListener('click', function () {
      if (!lastSummary) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastSummary).then(function () {
          if (els.statusEl) els.statusEl.textContent = COMMON.copied || 'Copied';
        }).catch(function () {
          if (els.statusEl) els.statusEl.textContent = COMMON.copyFailed || 'Copy failed';
        });
      } else if (els.statusEl) {
        els.statusEl.textContent = COMMON.copyFailed || 'Copy failed';
      }
    });
  }

  if (els.printBtn) {
    els.printBtn.addEventListener('click', function () {
      window.dispatchEvent(new Event('beforeprint'));
      window.print();
    });
  }

  if (els.resetBtn) {
    els.resetBtn.addEventListener('click', function () {
      var d = CFG.defaults;
      els.equip.value = d.equip;
      els.med.value = d.med;
      els.mat.value = d.mat;
      els.flow.value = d.flow;
      els.flowUnit.value = d.flowUnit;
      els.thi.value = d.thi;
      els.tho.value = d.tho;
      els.tci.value = d.tci;
      els.tco.value = d.tco;
      els.lmtd.value = d.lmtd;
      els.ft.value = d.ft;
      els.rf.value = String(d.rf);
      if (els.tag) els.tag.value = '';
      if (els.statusEl) els.statusEl.textContent = '';
      setMode(d.mode);
    });
  }

  // Restore sanitized deep-link URL parameters
  var p = new URLSearchParams(window.location.search);
  var hadMalformed = false;
  var numParam = function (k, fallback, min, max) {
    var raw = p.get(k);
    if (raw == null || raw === '') return fallback;
    var n = parseFloat(raw);
    if (!isFinite(n) || n < min || n > max) {
      hadMalformed = true;
      return fallback;
    }
    return n;
  };

  if (p.get('equip')) {
    if (CFG.equip[p.get('equip')]) els.equip.value = p.get('equip');
    else hadMalformed = true;
  }
  if (p.get('med')) {
    if (CFG.media[p.get('med')]) els.med.value = p.get('med');
    else hadMalformed = true;
  }
  if (p.get('mat')) {
    if (CFG.materials[p.get('mat')]) els.mat.value = p.get('mat');
    else hadMalformed = true;
  }
  if (p.get('flowUnit')) {
    if (p.get('flowUnit') === 'm3' || p.get('flowUnit') === 'kg') els.flowUnit.value = p.get('flowUnit');
    else hadMalformed = true;
  }
  if (p.get('ft')) {
    if (CFG.flowTypes[p.get('ft')]) els.ft.value = p.get('ft');
    else hadMalformed = true;
  }

  els.flow.value = numParam('flow', CFG.defaults.flow, 0.1, CFG.limits.flowKg.max);
  els.thi.value = numParam('thi', CFG.defaults.thi, CFG.limits.temp.min, CFG.limits.temp.max);
  els.tho.value = numParam('tho', CFG.defaults.tho, CFG.limits.temp.min, CFG.limits.temp.max);
  els.tci.value = numParam('tci', CFG.defaults.tci, CFG.limits.temp.min, CFG.limits.temp.max);
  els.tco.value = numParam('tco', CFG.defaults.tco, CFG.limits.temp.min, CFG.limits.temp.max);
  els.lmtd.value = numParam('lmtd', CFG.defaults.lmtd, CFG.limits.lmtd.min, CFG.limits.lmtd.max);

  var rawRf = p.get('rf');
  if (rawRf != null && rawRf !== '') {
    var rfNum = parseFloat(rawRf);
    if (isFinite(rfNum) && rfNum >= 0 && rfNum <= CFG.limits.rf.max) {
      var matchedPreset = (CFG.foulingPresets || []).find(function (fp) { return fp.rf === rfNum; });
      if (matchedPreset) {
        els.rf.value = String(rfNum);
      } else {
        els.rf.value = 'custom';
        els.rfCustom.value = String(rfNum);
      }
    } else {
      hadMalformed = true;
    }
  }

  var initMode = p.get('mode') === 'lmtd' ? 'lmtd' : '4t';
  if (p.get('mode') && p.get('mode') !== '4t' && p.get('mode') !== 'lmtd') hadMalformed = true;

  // If malformed URL params yielded a temperature cross, cleanly restore defaults
  if (hadMalformed) {
    var _thi = parseFloat(els.thi.value), _tho = parseFloat(els.tho.value);
    var _tci = parseFloat(els.tci.value), _tco = parseFloat(els.tco.value);
    if (_thi <= _tho || _tco <= _tci || _thi <= _tco || _tho <= _tci) {
      els.thi.value = CFG.defaults.thi;
      els.tho.value = CFG.defaults.tho;
      els.tci.value = CFG.defaults.tci;
      els.tco.value = CFG.defaults.tco;
    }
  }

  setMode(initMode);
})();
