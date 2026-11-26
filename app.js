/* ==========================================================================
   MAZELU MONOCHROME TITAN — V5 COMPLETE INDUSTRIAL ENGINE
   100% Data-Driven Localization (ZH / EN / VI / UK — Zero Mixed Strings)
   + 12-Series Division Filter & Technical Sheet Drawer
   + GSAP ScrollTrigger Pinned 3D Cutaway Choreography
   + Interactive Thermal Pre-Sizing Workbench & Direct RFQ Builder
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.MAZELU_DATA || {};
  let currentLang = "en";
  let currentDivision = "all";
  let currentPhotoMode = "studio";
  let activeAnatomyIdx = 0;
  let activeDrawerProductId = null;
  let latestCalcSummary = "";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function dict() {
    return DATA[currentLang] || DATA.en;
  }

  function esc(str) {
    const div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }

  /* ------------------------------------------------------------------------
     1. Header Scroll & Mobile Navigation
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mainNav = document.getElementById("main-nav");

  function syncHeaderScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 28);
  }
  window.addEventListener("scroll", syncHeaderScroll, { passive: true });
  syncHeaderScroll();

  if (mobileBtn && header && mainNav) {
    mobileBtn.addEventListener("click", () => {
      const open = header.classList.toggle("nav-open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });
    mainNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        header.classList.remove("nav-open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Render Dynamic Sections From Validated Dictionary (100% Coverage)
     ------------------------------------------------------------------------ */
  function renderAnatomyTabs(d) {
    const wrap = document.getElementById("anatomy-layers");
    if (!wrap || !d.anat_steps) return;
    wrap.innerHTML = d.anat_steps
      .map(
        (st, idx) => `
      <button type="button" class="anatomy-step ${idx === activeAnatomyIdx ? "is-active" : ""}" role="tab" aria-selected="${idx === activeAnatomyIdx}" data-step="${idx}">
        <h3>${esc(st.h)}</h3>
        <p>${esc(st.p)}</p>
        <span class="anatomy-step-spec tabular">${esc(st.s)}</span>
      </button>`
      )
      .join("");

    wrap.querySelectorAll(".anatomy-step").forEach((btn) => {
      btn.addEventListener("click", () => setActiveAnatomy( parseInt(btn.getAttribute("data-step"), 10) || 0, true ));
    });
  }

  function renderCatalog(d) {
    const grid = document.getElementById("equipment-matrix");
    if (!grid || !d.products) return;

    const list = d.products.filter((p) => currentDivision === "all" || p.div === currentDivision);
    grid.innerHTML = list
      .map((p) => {
        const imgSrc = currentPhotoMode === "shop" ? p.shop : p.studio;
        const rowsHtml = p.specs
          .map(
            (r) => `<div class="spec-row"><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`
          )
          .join("");
        return `
        <article class="equipment-cell" data-prod-id="${esc(p.id)}">
          <div class="equipment-figure">
            <img src="${esc(imgSrc)}" alt="${esc(p.name)}" width="954" height="640" loading="lazy">
          </div>
          <div class="equipment-body">
            <h3>${esc(p.name)}</h3>
            <p class="equipment-desc">${esc(p.summary)}</p>
            <dl class="spec-ledger tabular">${rowsHtml}</dl>
            <button type="button" class="cell-action-link" data-open-drawer="${esc(p.id)}">${esc(d.btn_inspect)}</button>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-open-drawer]").forEach((btn) => {
      btn.addEventListener("click", () => openSpecDrawer(btn.getAttribute("data-open-drawer")));
    });

    if (window.ScrollTrigger) {
      window.ScrollTrigger.refresh();
    }
  }

  function renderApplicationsAndLedger(d) {
    const appsGrid = document.getElementById("apps-grid");
    if (appsGrid && d.apps_cards) {
      appsGrid.innerHTML = d.apps_cards
        .map(
          (c) => `
        <article class="app-card">
          <img src="${esc(c.img)}" alt="${esc(c.h)}" width="960" height="640" loading="lazy">
          <div class="app-card-body">
            <span class="app-card-meta">${esc(c.tag)}</span>
            <h3>${esc(c.h)}</h3>
            <p>${esc(c.p)}</p>
          </div>
        </article>`
        )
        .join("");
    }

    const ledgerTable = document.getElementById("project-ledger-table");
    if (ledgerTable && d.ledger_cols && d.ledger_rows) {
      ledgerTable.querySelector("thead").innerHTML =
        "<tr>" + d.ledger_cols.map((col) => `<th scope="col">${esc(col)}</th>`).join("") + "</tr>";
      ledgerTable.querySelector("tbody").innerHTML = d.ledger_rows
        .map(
          (row) =>
            "<tr>" +
            row.map((cell, idx) => (idx === 0 ? `<td><strong>${esc(cell)}</strong></td>` : `<td>${esc(cell)}</td>`)).join("") +
            "</tr>"
        )
        .join("");
    }
  }

  function renderCraftAndCodev(d) {
    const bondTable = document.getElementById("bonding-table");
    if (bondTable && d.bond_cols && d.bond_rows) {
      bondTable.querySelector("thead").innerHTML =
        "<tr>" + d.bond_cols.map((col) => `<th scope="col">${esc(col)}</th>`).join("") + "</tr>";
      bondTable.querySelector("tbody").innerHTML = d.bond_rows
        .map(
          (row) =>
            "<tr>" +
            row.map((cell, idx) => (idx === 0 ? `<td><strong>${esc(cell)}</strong></td>` : `<td>${esc(cell)}</td>`)).join("") +
            "</tr>"
        )
        .join("");
    }

    const codevGrid = document.getElementById("codev-grid");
    if (codevGrid && d.codev_steps) {
      codevGrid.innerHTML = d.codev_steps
        .map(
          (st) => `
        <article class="codev-step">
          <h3>${esc(st[0])}</h3>
          <p>${esc(st[1])}</p>
        </article>`
        )
        .join("");
    }
  }

  function renderPlantAndFaq(d) {
    const plantGrid = document.getElementById("plant-ledger-grid");
    if (plantGrid && d.procs) {
      plantGrid.innerHTML = d.procs
        .map(
          (pr) => `
        <article class="plant-ledger-item">
          <img src="${esc(pr.img)}" alt="${esc(pr.h)}" width="800" height="540" loading="lazy">
          <div class="plant-ledger-copy">
            <h3>${esc(pr.h)}</h3>
            <p>${esc(pr.p)}</p>
          </div>
        </article>`
        )
        .join("");
    }

    const faqList = document.getElementById("faq-list");
    if (faqList && d.faqs) {
      faqList.innerHTML = d.faqs
        .map(
          (item, i) => `
        <details class="faq-item" ${i === 0 ? "open" : ""}>
          <summary>
            <span>${esc(item.q)}</span>
            <span class="faq-plus" aria-hidden="true">+</span>
          </summary>
          <p class="faq-answer">${esc(item.a)}</p>
        </details>`
        )
        .join("");
    }
  }

  function renderCalculatorOptions(d) {
    document.querySelectorAll("[data-equip-lbl]").forEach((span) => {
      const k = span.getAttribute("data-equip-lbl");
      if (d.equip_names && d.equip_names[k]) {
        span.textContent = d.equip_names[k];
      }
    });

    const medSel = document.getElementById("calc-medium");
    if (medSel && d.med_options) {
      const prev = medSel.value || "water";
      medSel.innerHTML = Object.keys(d.med_options)
        .map((k) => `<option value="${esc(k)}">${esc(d.med_options[k])}</option>`)
        .join("");
      medSel.value = d.med_options[prev] ? prev : "water";
    }

    const alloySel = document.getElementById("calc-alloy");
    if (alloySel && d.alloy_options) {
      const prev = alloySel.value || "SS316L";
      alloySel.innerHTML = Object.keys(d.alloy_options)
        .map((k) => `<option value="${esc(k)}">${esc(d.alloy_options[k])}</option>`)
        .join("");
      alloySel.value = d.alloy_options[prev] ? prev : "SS316L";
    }
  }

  function applyLanguage(lang) {
    currentLang = DATA[lang] ? lang : "en";
    const d = dict();
    document.documentElement.lang = currentLang;

    document.title = d.meta_title;
    const metaDesc = document.getElementById("meta-desc");
    if (metaDesc) metaDesc.setAttribute("content", d.meta_desc);

    document.querySelectorAll("[data-k]").forEach((el) => {
      const k = el.getAttribute("data-k");
      if (d[k]) el.textContent = d[k];
    });

    /* Placeholders */
    const phMap = [
      ["rfq-name", "f_name_ph"],
      ["rfq-company", "f_company_ph"],
      ["rfq-email", "f_email_ph"],
      ["rfq-phone", "f_phone_ph"],
      ["rfq-specs", "f_specs_ph"]
    ];
    phMap.forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (el && d[key]) el.setAttribute("placeholder", d[key]);
    });

    renderAnatomyTabs(d);
    renderCatalog(d);
    renderApplicationsAndLedger(d);
    renderCraftAndCodev(d);
    renderPlantAndFaq(d);
    renderCalculatorOptions(d);
    computeThermalEstimate();

    if (activeDrawerProductId) {
      populateDrawerContent(activeDrawerProductId);
    }

    const videoEl = document.getElementById("plant-video");
    const videoBtn = document.getElementById("video-toggle");
    if (videoEl && videoBtn) {
      videoBtn.textContent = videoEl.paused ? d.video_play : d.video_pause;
    }

    const langSelect = document.getElementById("lang-switcher");
    if (langSelect && langSelect.value !== currentLang) {
      langSelect.value = currentLang;
    }

    const url = new URL(window.location.href);
    url.searchParams.set("lang", currentLang);
    window.history.replaceState({}, "", url.toString());
  }

  /* ------------------------------------------------------------------------
     3. Slide-Over Technical Sheet Drawer
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById("spec-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const drawerCloseBtn = document.getElementById("drawer-close-btn");
  const drawerQuoteBtn = document.getElementById("drawer-quote-btn");
  const drawerCalcBtn = document.getElementById("drawer-calc-btn");

  function populateDrawerContent(prodId) {
    const d = dict();
    const prod = (d.products || []).find((x) => x.id === prodId);
    if (!prod) return;

    document.getElementById("drawer-code").textContent = prod.code;
    document.getElementById("drawer-title").textContent = prod.name;
    document.getElementById("drawer-summary").textContent = prod.summary;
    const imgSt = document.getElementById("drawer-img-studio");
    const imgSh = document.getElementById("drawer-img-shop");
    imgSt.src = prod.studio;
    imgSt.alt = prod.name;
    imgSh.src = prod.shop;
    imgSh.alt = prod.name;
    document.getElementById("drawer-subtypes").textContent = prod.subtypes;
    document.getElementById("drawer-materials").textContent = prod.materials;
    document.getElementById("drawer-duties").textContent = prod.duties;
    document.getElementById("drawer-qa").textContent = prod.qa;
  }

  function openSpecDrawer(prodId) {
    activeDrawerProductId = prodId;
    populateDrawerContent(prodId);
    if (drawer && backdrop) {
      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      backdrop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (drawerCloseBtn) drawerCloseBtn.focus();
    }
  }

  function closeSpecDrawer() {
    activeDrawerProductId = null;
    if (drawer && backdrop) {
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      backdrop.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
  }

  if (drawerCloseBtn) drawerCloseBtn.addEventListener("click", closeSpecDrawer);
  if (backdrop) backdrop.addEventListener("click", closeSpecDrawer);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeDrawerProductId) closeSpecDrawer();
  });

  if (drawerQuoteBtn) {
    drawerQuoteBtn.addEventListener("click", () => {
      const d = dict();
      const prod = (d.products || []).find((x) => x.id === activeDrawerProductId);
      closeSpecDrawer();
      const rfqSpecs = document.getElementById("rfq-specs");
      if (prod && rfqSpecs) {
        rfqSpecs.value = `[${prod.code}] ${prod.name}\n` + (rfqSpecs.value || "");
      }
      const rfqEl = document.getElementById("rfq");
      if (rfqEl) rfqEl.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    });
  }

  if (drawerCalcBtn) {
    drawerCalcBtn.addEventListener("click", () => {
      const d = dict();
      const prod = (d.products || []).find((x) => x.id === activeDrawerProductId);
      closeSpecDrawer();
      if (prod && prod.calc_key) {
        const r = document.querySelector(`input[name="calc-equip"][value="${prod.calc_key}"]`);
        if (r) {
          r.checked = true;
          const medSel = document.getElementById("calc-medium");
          if (medSel) {
            if (prod.calc_key === "fgap" || prod.calc_key === "srh" || prod.calc_key === "acc") {
              medSel.value = "air";
            } else if (prod.calc_key === "sphe") {
              medSel.value = "slurry";
            } else {
              medSel.value = "water";
            }
          }
          computeThermalEstimate();
        }
      }
      const sizingEl = document.getElementById("sizing");
      if (sizingEl) sizingEl.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     4. Division & Photo Mode Segmented Filters
     ------------------------------------------------------------------------ */
  document.querySelectorAll('input[name="div-filter"]').forEach((r) => {
    r.addEventListener("change", (e) => {
      currentDivision = e.target.value;
      renderCatalog(dict());
    });
  });

  document.querySelectorAll('input[name="photo-mode"]').forEach((r) => {
    r.addEventListener("change", (e) => {
      currentPhotoMode = e.target.value;
      renderCatalog(dict());
    });
  });

  /* ------------------------------------------------------------------------
     5. 3D Cutaway Anatomy Choreography (GSAP ScrollTrigger + Tabs)
     ------------------------------------------------------------------------ */
  const reticleNodes = Array.from(document.querySelectorAll(".reticle-node"));
  const cutawayImg = document.getElementById("cutaway-image");

  function setActiveAnatomy(idx, force) {
    const clamped = Math.max(0, Math.min(2, idx));
    if (!force && clamped === activeAnatomyIdx) return;
    activeAnatomyIdx = clamped;

    document.querySelectorAll(".anatomy-step").forEach((btn, i) => {
      const active = i === clamped;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    reticleNodes.forEach((node, i) => {
      node.classList.toggle("is-active", i === clamped);
    });

    if (cutawayImg && !reducedMotion) {
      const scales = [1.0, 1.045, 1.02];
      const origins = ["45% 52%", "62% 35%", "32% 18%"];
      cutawayImg.style.transformOrigin = origins[clamped] || "50% 50%";
      cutawayImg.style.transition = "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)";
      cutawayImg.style.transform = `scale(${scales[clamped] || 1})`;
    }
  }

  function initMotion() {
    if (reducedMotion) return;
    if (typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
      window.gsap.registerPlugin(window.ScrollTrigger);
      const mm = window.gsap.matchMedia();
      mm.add("(min-width: 1121px)", () => {
        window.ScrollTrigger.create({
          trigger: "#anatomy-pin-stage",
          start: "top 15%",
          end: "+=680",
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => {
            setActiveAnatomy(Math.min(2, Math.floor(self.progress * 3)), false);
          }
        });
      });

      const heroImg = document.getElementById("hero-image");
      if (heroImg) {
        window.gsap.to(heroImg, {
          yPercent: 10,
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-stage",
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     6. First-Order Thermal Sizing Engine (100% Localized)
     ------------------------------------------------------------------------ */
  const CP_MAP = { water: 4.18, slurry: 3.65, oil: 2.05, air: 1.05 };
  const U_MATRIX = {
    sphe: { water: 1150, slurry: 760, oil: 420, air: 65 },
    stc: { water: 980, slurry: 520, oil: 360, air: 55 },
    srh: { water: 95, slurry: 75, oil: 70, air: 48 },
    coil: { water: 120, slurry: 85, oil: 80, air: 54 },
    fgap: { water: 85, slurry: 70, oil: 65, air: 42 },
    acc: { water: 62, slurry: 52, oil: 48, air: 38 }
  };

  const flowInput = document.getElementById("calc-flow");
  const tinInput = document.getElementById("calc-tin");
  const toutInput = document.getElementById("calc-tout");
  const lmtdInput = document.getElementById("calc-lmtd");
  const mediumSelect = document.getElementById("calc-medium");
  const alloySelect = document.getElementById("calc-alloy");

  function computeThermalEstimate() {
    if (!flowInput || !tinInput || !toutInput || !lmtdInput || !mediumSelect || !alloySelect) return;
    const d = dict();
    const checked = document.querySelector('input[name="calc-equip"]:checked');
    const equip = checked ? checked.value : "sphe";
    const medium = mediumSelect.value || "water";
    const alloyKey = alloySelect.value || "SS316L";

    const massFlow = Math.max(10, parseFloat(flowInput.value) || 0);
    const tIn = parseFloat(tinInput.value) || 0;
    const tOut = parseFloat(toutInput.value) || 0;
    const deltaT = Math.max(1, Math.abs(tIn - tOut));
    const lmtd = Math.max(2, parseFloat(lmtdInput.value) || 15);

    const cp = CP_MAP[medium] || 4.18;
    const dutyKW = (massFlow * cp * deltaT) / 3600;
    const kcalH = dutyKW * 859.845;
    const uVal = (U_MATRIX[equip] && U_MATRIX[equip][medium]) || 600;
    const areaM2 = Math.max(1.5, (dutyKW * 1000) / (uVal * lmtd));

    const nf1 = new Intl.NumberFormat("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const nf0 = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

    document.getElementById("out-duty").textContent = `${nf1.format(dutyKW)}\u00A0kW`;
    document.getElementById("out-area").textContent = `${nf1.format(areaM2)}\u00A0m²`;
    document.getElementById("out-kcal").textContent = `${nf0.format(kcalH)}\u00A0kcal/h`;

    const modelLabel = (d.equip_names && d.equip_names[equip]) || equip.toUpperCase();
    const alloyLabel = (d.alloy_options && d.alloy_options[alloyKey]) || alloyKey;
    const recEl = document.getElementById("out-recommendation");
    if (recEl && d.calc_rec_tpl) {
      recEl.textContent = d.calc_rec_tpl
        .replace("{u}", String(uVal))
        .replace("{model}", modelLabel)
        .replace("{alloy}", alloyLabel);
    }

    latestCalcSummary = [
      `${d.calc_equip_lbl}: ${modelLabel} (${alloyLabel})`,
      `${d.calc_medium_lbl}: ${(d.med_options && d.med_options[medium]) || medium} | ${massFlow} kg/h`,
      `T_in ${tIn} °C -> T_out ${tOut} °C (LMTD ${lmtd} °C)`,
      `${d.out_duty_lbl}: ${nf1.format(dutyKW)} kW (${nf0.format(kcalH)} kcal/h)`,
      `${d.out_area_lbl}: ~${nf1.format(areaM2)} m²`
    ].join("\n");
  }

  [flowInput, tinInput, toutInput, lmtdInput, mediumSelect, alloySelect].forEach((el) => {
    if (el) {
      el.addEventListener("input", computeThermalEstimate);
      el.addEventListener("change", computeThermalEstimate);
    }
  });
  document.querySelectorAll('input[name="calc-equip"]').forEach((r) => {
    r.addEventListener("change", computeThermalEstimate);
  });

  const attachBtn = document.getElementById("attach-calc-btn");
  if (attachBtn) {
    attachBtn.addEventListener("click", () => {
      computeThermalEstimate();
      const rfqSpecs = document.getElementById("rfq-specs");
      if (rfqSpecs) {
        rfqSpecs.value = latestCalcSummary + "\n";
        const rfqSection = document.getElementById("rfq");
        if (rfqSection) rfqSection.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        setTimeout(() => rfqSpecs.focus(), 380);
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Video Control & RFQ Submission
     ------------------------------------------------------------------------ */
  const plantVideo = document.getElementById("plant-video");
  const videoToggle = document.getElementById("video-toggle");

  if (plantVideo && videoToggle) {
    if (reducedMotion) {
      plantVideo.pause();
      plantVideo.removeAttribute("autoplay");
    }
    videoToggle.addEventListener("click", () => {
      const d = dict();
      if (plantVideo.paused) {
        plantVideo.play();
        videoToggle.textContent = d.video_pause;
      } else {
        plantVideo.pause();
        videoToggle.textContent = d.video_play;
      }
    });
  }

  const rfqForm = document.getElementById("rfq-form");
  const copyBtn = document.getElementById("copy-rfq-btn");
  const errorBox = document.getElementById("rfq-error");
  const statusBox = document.getElementById("rfq-status");

  function buildRfqPayload() {
    const nameEl = document.getElementById("rfq-name");
    const compEl = document.getElementById("rfq-company");
    const emailEl = document.getElementById("rfq-email");
    const phoneEl = document.getElementById("rfq-phone");
    const specsEl = document.getElementById("rfq-specs");

    const name = nameEl ? nameEl.value.trim() : "";
    const company = compEl ? compEl.value.trim() : "";
    const email = emailEl ? emailEl.value.trim() : "";
    const phone = phoneEl ? phoneEl.value.trim() : "";
    const specs = specsEl ? specsEl.value.trim() : "";
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name) return { valid: false, focusEl: nameEl };
    if (!company) return { valid: false, focusEl: compEl };
    if (!emailValid) return { valid: false, focusEl: emailEl };
    if (!specs) return { valid: false, focusEl: specsEl };

    const body = [
      "MAZELU ENGINEERING RFQ | WUXI DIRECT FACTORY",
      "--------------------------------------------",
      `Contact: ${name}`,
      `Company / Region: ${company}`,
      `Email: ${email}`,
      `Phone / WhatsApp / WeChat: ${phone || "N/A"}`,
      "",
      "Operating Parameters & Envelope:",
      specs
    ].join("\n");

    return {
      valid: true,
      subject: `Mazelu Engineering RFQ | ${company} (${name})`,
      body
    };
  }

  if (rfqForm) {
    rfqForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = dict();
      const res = buildRfqPayload();
      if (!res.valid) {
        if (errorBox) errorBox.textContent = d.err_required;
        if (res.focusEl) res.focusEl.focus();
        return;
      }
      if (errorBox) errorBox.textContent = "";
      if (statusBox) statusBox.textContent = d.status_mailto;
      window.location.href = `mailto:sales@wxjnhr.com?subject=${encodeURIComponent(res.subject)}&body=${encodeURIComponent(res.body)}`;
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const d = dict();
      const res = buildRfqPayload();
      if (!res.valid) {
        if (errorBox) errorBox.textContent = d.err_required;
        if (res.focusEl) res.focusEl.focus();
        return;
      }
      if (errorBox) errorBox.textContent = "";
      try {
        await navigator.clipboard.writeText(res.body);
      } catch (_) {}
      if (statusBox) statusBox.textContent = d.status_copied;
    });
  }

  /* ------------------------------------------------------------------------
     8. Initialize Language & Motion
     ------------------------------------------------------------------------ */
  const initParams = new URLSearchParams(window.location.search);
  const urlLang = initParams.get("lang");
  if (urlLang && DATA[urlLang]) {
    applyLanguage(urlLang);
  } else {
    const navLang = (navigator.language || "en").slice(0, 2).toLowerCase();
    applyLanguage(DATA[navLang] ? navLang : "en");
  }

  const initDrawer = initParams.get("drawer");
  if (initDrawer) {
    openSpecDrawer(initDrawer);
  }

  const langSelect = document.getElementById("lang-switcher");
  if (langSelect) {
    langSelect.addEventListener("change", (e) => applyLanguage(e.target.value));
  }

  initMotion();
})();
