/* ==========================================================================
   MAZELU V8 — 4-Channel Zero-Loss Engineering RFQ Workbench
   Channels: mailto:, One-Click Copy (+ fallback), UTF-8 .txt Download, WhatsApp
   ========================================================================== */
(function () {
  'use strict';

  var form = document.querySelector('[data-rfq-form]');
  if (!form) return;

  var DATA = window.MAZELU_V8 || {};
  var RFQ = DATA.rfq || {};
  var COMPANY = DATA.company || {};
  var PRODUCTS = DATA.products || [];
  var PRODUCT_MAP = DATA.productMap || {};

  var byId = {};
  PRODUCTS.forEach(function (p) { byId[p.id] = p; });

  var fields = {
    name: form.querySelector('[name="name"]'),
    company: form.querySelector('[name="company"]'),
    email: form.querySelector('[name="email"]'),
    phone: form.querySelector('[name="phone"]'),
    notes: form.querySelector('[name="notes"]')
  };

  var statusEl = document.querySelector('[data-rfq-status]');
  var prefillBox = document.querySelector('[data-rfq-prefill]');
  var prefillText = document.querySelector('[data-rfq-prefill-text]');
  var prefillClear = document.querySelector('[data-rfq-prefill-clear]');
  var copyBtn = document.querySelector('[data-rfq-copy]');
  var downloadBtn = document.querySelector('[data-rfq-download]');
  var waBtn = document.querySelector('[data-rfq-whatsapp]');

  function setStatus(msg, isError) {
    if (!statusEl) return;
    statusEl.textContent = msg || '';
    statusEl.classList.toggle('is-error', Boolean(isError));
  }

  function setFieldError(key, msg) {
    var input = fields[key];
    var errEl = form.querySelector('[data-field-error="' + key + '"]');
    if (input) {
      if (msg) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
    if (errEl) errEl.textContent = msg || '';
  }

  function validateForm() {
    var errs = RFQ.errors || {};
    var firstInvalid = null;

    var nameVal = fields.name.value.trim();
    if (!nameVal) {
      setFieldError('name', errs.nameRequired || 'Required');
      if (!firstInvalid) firstInvalid = fields.name;
    } else {
      setFieldError('name', '');
    }

    var compVal = fields.company.value.trim();
    if (!compVal) {
      setFieldError('company', errs.companyRequired || 'Required');
      if (!firstInvalid) firstInvalid = fields.company;
    } else {
      setFieldError('company', '');
    }

    var emailVal = fields.email.value.trim();
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
    if (!emailOk) {
      setFieldError('email', errs.emailInvalid || 'Valid email required');
      if (!firstInvalid) firstInvalid = fields.email;
    } else {
      setFieldError('email', '');
    }

    var notesVal = fields.notes.value.trim();
    if (notesVal.length < 10) {
      setFieldError('notes', errs.notesRequired || 'Please provide basic operating conditions');
      if (!firstInvalid) firstInvalid = fields.notes;
    } else {
      setFieldError('notes', '');
    }

    if (firstInvalid) {
      setStatus((RFQ.statusMessages && RFQ.statusMessages.validationSummary) || 'Please fix highlighted fields.', true);
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  function buildBrief() {
    var tpl = RFQ.briefTemplate || {};
    var checked = [];
    form.querySelectorAll('input[type="checkbox"]:checked').forEach(function (cb) {
      checked.push('- ' + cb.value);
    });

    var lines = [
      tpl.header || '=== MAZELU Engineering RFQ ===',
      (tpl.contact || 'Contact') + ': ' + (fields.name.value.trim() || tpl.notProvided || '-'),
      (tpl.company || 'Company') + ': ' + (fields.company.value.trim() || tpl.notProvided || '-'),
      (tpl.email || 'Email') + ': ' + (fields.email.value.trim() || tpl.notProvided || '-'),
      (tpl.phone || 'Phone') + ': ' + (fields.phone.value.trim() || tpl.notProvided || '-'),
      '',
      (tpl.notes || 'Duty & Specifications') + ':',
      fields.notes.value.trim() || (tpl.notProvided || '-')
    ];

    if (checked.length) {
      lines.push('', (tpl.requirements || 'Requirements') + ':', checked.join('\n'));
    }

    lines.push('', 'Source: ' + window.location.href);
    return lines.join('\n');
  }

  function updateWhatsappHref() {
    if (!waBtn) return;
    var baseWa = COMPANY.waHref || 'https://wa.me/8618795613962';
    var brief = buildBrief();
    waBtn.setAttribute('href', baseWa + '?text=' + encodeURIComponent(brief));
  }

  /* Clear individual field errors as the user fixes them */
  ['name', 'company', 'email', 'notes'].forEach(function (k) {
    if (!fields[k]) return;
    fields[k].addEventListener('input', function () {
      if (fields[k].getAttribute('aria-invalid') === 'true') {
        setFieldError(k, '');
      }
      updateWhatsappHref();
    });
  });

  if (fields.phone) fields.phone.addEventListener('input', updateWhatsappHref);
  form.addEventListener('change', updateWhatsappHref);

  /* Channel 1: Structured mailto: */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validateForm()) return;
    var tpl = RFQ.briefTemplate || {};
    var email = COMPANY.email || 'sales@wxjnhr.com';
    var subject = (tpl.subjectPrefix || 'MAZELU RFQ') + ' - ' + fields.company.value.trim();
    var body = buildBrief();
    var href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    var a = document.createElement('a');
    a.href = href;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setStatus((RFQ.statusMessages && RFQ.statusMessages.mailtoOpened) || 'Opening email client.', false);
  });

  /* Channel 2: One-Click Copy with graceful rejection fallback */
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      if (!validateForm()) return;
      var brief = buildBrief();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(brief).then(function () {
          setStatus((RFQ.statusMessages && RFQ.statusMessages.copied) || 'Copied to clipboard.', false);
        }).catch(function () {
          setStatus((RFQ.statusMessages && RFQ.statusMessages.copyFallback) || 'Clipboard blocked; use .txt download.', true);
        });
      } else {
        setStatus((RFQ.statusMessages && RFQ.statusMessages.copyFallback) || 'Clipboard unavailable; use .txt download.', true);
      }
    });
  }

  /* Channel 3: UTF-8 .txt Specification Sheet Download */
  if (downloadBtn) {
    downloadBtn.addEventListener('click', function () {
      if (!validateForm()) return;
      var tpl = RFQ.briefTemplate || {};
      var brief = buildBrief();
      var blob = new Blob(['\uFEFF' + brief], { type: 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      var dateStr = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = (tpl.filenamePrefix || 'mazelu-rfq') + '-' + dateStr + '.txt';
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      setStatus((RFQ.statusMessages && RFQ.statusMessages.downloaded) || 'Downloaded .txt sheet.', false);
    });
  }

  /* Channel 4: WhatsApp prefilled direct link */
  if (waBtn) {
    waBtn.addEventListener('click', function () {
      updateWhatsappHref();
      setStatus((RFQ.statusMessages && RFQ.statusMessages.whatsappOpened) || 'Opening WhatsApp.', false);
    });
  }

  /* Prefill from URL (?rfq=sphe | ?rfq=compare:sphe,stc | ?rfq=sizing&note=...) */
  var params = new URLSearchParams(window.location.search);
  var rfqParam = params.get('rfq');
  var noteParam = params.get('note');
  var contextLabel = '';
  var prefillContent = '';

  if (rfqParam) {
    var cleanedParam = rfqParam.indexOf('compare:') === 0 ? rfqParam.slice(8) : rfqParam;
    if (cleanedParam === 'sizing') {
      contextLabel = 'Thermal Sizing v2';
      prefillContent = noteParam ? (noteParam + '\n') : '';
    } else {
      var ids = cleanedParam.split(',').map(function (s) { return s.trim().toLowerCase(); }).filter(function (id) { return Boolean(byId[id] && PRODUCT_MAP[id]); });
      if (ids.length === 1) {
        contextLabel = byId[ids[0]].code + ' ' + PRODUCT_MAP[ids[0]].name;
        prefillContent = contextLabel + '\n';
      } else if (ids.length > 1) {
        contextLabel = ids.map(function (id) { return byId[id].code; }).join(', ');
        prefillContent = ids.map(function (id) { return byId[id].code + ' ' + PRODUCT_MAP[id].name; }).join('\n') + '\n';
      }
    }
  } else if (noteParam) {
    contextLabel = 'Operating conditions';
    prefillContent = noteParam + '\n';
  }

  if (prefillContent && fields.notes) {
    fields.notes.value = prefillContent + fields.notes.value;
    if (prefillBox && prefillText) {
      prefillText.textContent = (RFQ.prefillBanner || 'Prefilled: {context}').replace('{context}', contextLabel);
      prefillBox.hidden = false;
    }
  }

  if (prefillClear) {
    prefillClear.addEventListener('click', function () {
      if (fields.notes) fields.notes.value = '';
      if (prefillBox) prefillBox.hidden = true;
      updateWhatsappHref();
    });
  }

  updateWhatsappHref();
})();
