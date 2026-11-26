/* ==========================================================================
   MAZELU V6 — interaction layer
   - Data-driven localisation (ZH / EN / VI / UK)
   - Product tabs (featured / division / all) + accessible spec drawer
   - Click-driven engineering panel (no scroll pinning → no blank voids)
   - Thermal pre-sizing with <select> picker (no overflowing radio bar)
   - Lazy video, progressive reveal, RFQ mailto / copy
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.MAZELU_DATA || {};
  var LANGS = ["zh", "en", "vi", "uk"];
  var FEATURED = ["sphe", "acc", "pve", "h2e", "srh", "stc"];
  var PROC_SHOW = [2, 1, 0, 4];
  var VIDEO_CAPTION = {
    zh: "无锡胡埭厂区航拍与车间实拍 · 下料、螺旋板卷制、吊装与焊接",
    en: "Aerial and shop-floor footage from Hudai, Wuxi · cutting, spiral rolling, lifting and welding",
    vi: "Flycam và cảnh quay thực tế tại xưởng Hồ Đại, Vô Tích · cắt, cuộn tấm xoắn, cẩu lắp và hàn",
    uk: "Аерозйомка та зйомка цеху в Худаї, Усі · розкрій, навивання спіралі, монтаж і зварювання"
  };

  var LAZY = /[?&]static=1/.test(location.search) ? "eager" : "lazy";
  var state = { lang: "zh", tab: "featured", eng: 0, drawerId: null, photo: "studio", lastFocus: null, calcSummary: "" };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (id) { return document.getElementById(id); };
  var d = function () { return DATA[state.lang] || DATA.en; };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  var ARROW = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2 7h9M7.5 3.5L11 7l-3.5 3.5" stroke="currentColor" stroke-width="1.5"/></svg>';

  /* ---------------- Header ---------------- */
  var header = $("site-header");
  var menuBtn = $("menu-btn");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    header.classList.toggle("nav-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? d().menu_close : d().menu_open);
  }
  menuBtn.addEventListener("click", function () { setMenu(!header.classList.contains("nav-open")); });
  document.querySelectorAll("#main-nav a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  window.addEventListener("resize", function () { if (window.innerWidth > 900) setMenu(false); });

  /* current-section highlight */
  if ("IntersectionObserver" in window) {
    var navLinks = Array.prototype.slice.call(document.querySelectorAll("#main-nav a"));
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle("is-current", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["products", "applications", "sizing", "plant"].forEach(function (id) { var el = $(id); if (el) spy.observe(el); });
  }

  /* ---------------- Products ---------------- */
  function productList() {
    var all = d().products || [];
    if (state.tab === "all") return all;
    if (state.tab === "featured") return FEATURED.map(function (id) { return all.find(function (p) { return p.id === id; }); }).filter(Boolean);
    return all.filter(function (p) { return p.div === state.tab; });
  }

  function renderProducts() {
    var grid = $("product-grid");
    var list = productList();
    var wideFirst = list.length % 3 === 1 && list.length > 1;
    grid.classList.toggle("cols-2", list.length === 2);
    grid.innerHTML = list.map(function (p, i) {
      var wide = wideFirst && i === 0;
      return '<article class="product-card' + (wide ? " is-wide" : "") + '" style="animation-delay:' + Math.min(i * 50, 300) + 'ms">' +
        '<div class="product-media"><img src="' + esc(p.studio) + '" alt="' + esc(p.name) + '" width="1200" height="900" loading="' + LAZY + '" decoding="async"></div>' +
        '<div class="product-body">' +
          '<span class="product-code tabular">' + esc(p.code) + '</span>' +
          '<h3>' + esc(p.name) + '</h3>' +
          '<p>' + esc(p.summary) + '</p>' +
          '<button type="button" class="product-link" data-open="' + esc(p.id) + '">' + esc(d().btn_inspect) + ARROW + '</button>' +
        '</div></article>';
    }).join("");
  }

  $("product-tabs").addEventListener("click", function (e) {
    var btn = e.target.closest(".tab");
    if (!btn) return;
    state.tab = btn.getAttribute("data-tab");
    document.querySelectorAll("#product-tabs .tab").forEach(function (t) {
      var on = t === btn;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
    });
    renderProducts();
  });
  $("product-tabs").addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var tabs = Array.prototype.slice.call(document.querySelectorAll("#product-tabs .tab"));
    var i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    var n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    n.focus(); n.click();
  });
  $("product-grid").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-open]");
    if (btn) openDrawer(btn.getAttribute("data-open"), btn);
  });

  /* ---------------- Drawer ---------------- */
  var drawer = $("spec-drawer");
  var backdrop = $("drawer-backdrop");

  function fillDrawer() {
    var p = (d().products || []).find(function (x) { return x.id === state.drawerId; });
    if (!p) return;
    $("drawer-code").textContent = p.code;
    var pl = $("drawer-page-link"); if (pl) pl.setAttribute("href", "p/" + state.lang + "/" + p.id + ".html");
    $("drawer-title").textContent = p.name;
    $("drawer-summary").textContent = p.summary;
    $("drawer-subtypes").textContent = p.subtypes || "";
    $("drawer-materials").textContent = p.materials || "";
    $("drawer-duties").textContent = p.duties || "";
    $("drawer-qa").textContent = p.qa || "";
    $("drawer-specs").innerHTML = (p.specs || []).map(function (r) {
      return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>";
    }).join("");
    setPhoto(state.photo, p);
  }

  function setPhoto(mode, p) {
    p = p || (d().products || []).find(function (x) { return x.id === state.drawerId; });
    if (!p) return;
    state.photo = mode;
    var img = $("drawer-img");
    img.src = mode === "shop" ? p.shop : p.studio;
    img.alt = p.name;
    $("drawer-cap").textContent = mode === "shop" ? d().drawer_shop_cap : d().drawer_studio_cap;
    document.querySelectorAll(".seg-btn").forEach(function (b) {
      var on = b.getAttribute("data-photo") === mode;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-checked", String(on));
    });
  }
  document.querySelectorAll(".seg-btn").forEach(function (b) {
    b.addEventListener("click", function () { setPhoto(b.getAttribute("data-photo")); });
  });

  function openDrawer(id, opener) {
    state.drawerId = id;
    state.photo = "studio";
    state.lastFocus = opener || document.activeElement;
    fillDrawer();
    drawer.hidden = false;
    backdrop.hidden = false;
    document.documentElement.classList.add("is-locked");
    requestAnimationFrame(function () {
      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");
      $("drawer-close-btn").focus({ preventScroll: true });
    });
    drawer.querySelector(".drawer-scroll").scrollTop = 0;
  }

  function closeDrawer(restoreFocus) {
    if (!state.drawerId) return;
    state.drawerId = null;
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    document.documentElement.classList.remove("is-locked");
    var done = function () { if (!state.drawerId) { drawer.hidden = true; backdrop.hidden = true; } };
    if (reduced) done(); else setTimeout(done, 430);
    if (restoreFocus !== false && state.lastFocus && document.contains(state.lastFocus)) state.lastFocus.focus({ preventScroll: true });
  }

  $("drawer-close-btn").addEventListener("click", function () { closeDrawer(); });
  backdrop.addEventListener("click", function () { closeDrawer(); });
  document.addEventListener("keydown", function (e) {
    if (!state.drawerId) return;
    if (e.key === "Escape") { closeDrawer(); return; }
    if (e.key === "Tab") {
      var f = drawer.querySelectorAll("button, [href], input, select, textarea");
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  function scrollToId(id) {
    var el = $(id);
    if (el) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }

  $("drawer-quote-btn").addEventListener("click", function () {
    var p = (d().products || []).find(function (x) { return x.id === state.drawerId; });
    closeDrawer(false);
    var ta = $("rfq-specs");
    if (p && ta && ta.value.indexOf("[" + p.code + "]") === -1) ta.value = "[" + p.code + "] " + p.name + "\n" + ta.value;
    scrollToId("rfq");
  });

  $("drawer-calc-btn").addEventListener("click", function () {
    var p = (d().products || []).find(function (x) { return x.id === state.drawerId; });
    closeDrawer(false);
    if (p && p.calc_key && d().equip_names && d().equip_names[p.calc_key]) {
      $("calc-equip").value = p.calc_key;
      var med = $("calc-medium");
      if (["fgap", "srh", "acc", "coil"].indexOf(p.calc_key) > -1) med.value = "air";
      else if (p.calc_key === "sphe") med.value = "slurry";
      else med.value = "water";
      compute();
    }
    scrollToId("sizing");
  });

  /* ---------------- Engineering ---------------- */
  function renderEng() {
    var steps = d().anat_steps || [];
    $("eng-steps").innerHTML = steps.map(function (s, i) {
      var on = i === state.eng;
      return '<button type="button" class="eng-step' + (on ? " is-active" : "") + '" role="tab" aria-selected="' + on + '" data-step="' + i + '">' +
        '<h3>' + esc(s.h) + '</h3>' +
        '<div class="eng-detail"><div><p>' + esc(s.p) + '</p><span class="spec">' + esc(s.s) + '</span></div></div></button>';
    }).join("");
  }
  var ORIGINS = ["45% 52%", "62% 35%", "30% 16%"];
  function setEng(i) {
    state.eng = i;
    document.querySelectorAll(".eng-step").forEach(function (b, j) {
      b.classList.toggle("is-active", j === i);
      b.setAttribute("aria-selected", String(j === i));
    });
    document.querySelectorAll(".reticle-node").forEach(function (n, j) { n.classList.toggle("is-active", j === i); });
    var img = $("cutaway-image");
    if (img && !reduced) { img.style.transformOrigin = ORIGINS[i]; img.style.transform = i === 0 ? "scale(1)" : "scale(1.06)"; }
  }
  $("eng-steps").addEventListener("click", function (e) {
    var b = e.target.closest(".eng-step");
    if (b) setEng(parseInt(b.getAttribute("data-step"), 10) || 0);
  });

  /* ---------------- Applications / co-dev / tables ---------------- */
  function renderApps() {
    var x = d();
    $("app-grid").innerHTML = (x.apps_cards || []).map(function (c) {
      return '<article class="app-card reveal"><div class="app-media"><img src="' + esc(c.img) + '" alt="' + esc(c.h) + '" width="1440" height="960" loading="' + LAZY + '" decoding="async"></div>' +
        '<span class="app-tag">' + esc(c.tag) + '</span><h3>' + esc(c.h) + '</h3><p>' + esc(c.p) + '</p></article>';
    }).join("");
    $("codev-steps").innerHTML = (x.codev_steps || []).map(function (s) {
      return "<li><h4>" + esc(s[0]) + "</h4><p>" + esc(s[1]) + "</p></li>";
    }).join("");
    table("ledger-table", x.ledger_cols, x.ledger_rows);
    table("bond-table", x.bond_cols, x.bond_rows);
  }
  function table(id, cols, rows) {
    var t = $(id);
    if (!t || !cols || !rows) return;
    t.querySelector("thead").innerHTML = "<tr>" + cols.map(function (c) { return '<th scope="col">' + esc(c) + "</th>"; }).join("") + "</tr>";
    t.querySelector("tbody").innerHTML = rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("");
  }

  /* ---------------- Plant / FAQ ---------------- */
  function renderPlant() {
    var x = d();
    var procs = x.procs || [];
    $("proc-grid").innerHTML = PROC_SHOW.map(function (i) { return procs[i]; }).filter(Boolean).map(function (p) {
      return '<article class="proc-card reveal"><div class="proc-media"><img src="' + esc(p.img) + '" alt="' + esc(p.h) + '" width="1200" height="800" loading="' + LAZY + '" decoding="async"></div><h3>' + esc(p.h) + "</h3><p>" + esc(p.p) + "</p></article>";
    }).join("");
    $("faq-list").innerHTML = (x.faqs || []).map(function (f) {
      return '<details class="faq-item"><summary><span>' + esc(f.q) + '</span><i aria-hidden="true"></i></summary><p>' + esc(f.a) + "</p></details>";
    }).join("");
  }

  /* ---------------- Sizing ---------------- */
  var CP = { water: 4.18, slurry: 3.65, oil: 2.05, air: 1.05 };
  var U = {
    sphe: { water: 1150, slurry: 760, oil: 420, air: 65 },
    stc: { water: 980, slurry: 520, oil: 360, air: 55 },
    srh: { water: 95, slurry: 75, oil: 70, air: 48 },
    coil: { water: 120, slurry: 85, oil: 80, air: 54 },
    fgap: { water: 85, slurry: 70, oil: 65, air: 42 },
    acc: { water: 62, slurry: 52, oil: 48, air: 38 }
  };
  function fillSelect(id, map, fallback) {
    var el = $(id);
    if (!el || !map) return;
    var prev = el.value || fallback;
    el.innerHTML = Object.keys(map).map(function (k) { return '<option value="' + esc(k) + '">' + esc(map[k]) + "</option>"; }).join("");
    el.value = map[prev] ? prev : fallback;
  }
  function num(id, def) { var v = parseFloat($(id).value); return isFinite(v) ? v : def; }
  function compute() {
    var x = d();
    var equip = $("calc-equip").value || "sphe";
    var medium = $("calc-medium").value || "water";
    var alloy = $("calc-alloy").value || "SS316L";
    var flow = Math.max(10, num("calc-flow", 12000));
    var tin = num("calc-tin", 82), tout = num("calc-tout", 38);
    var dT = Math.max(1, Math.abs(tin - tout));
    var lmtd = Math.max(2, num("calc-lmtd", 18));
    var kw = flow * (CP[medium] || 4.18) * dT / 3600;
    var u = (U[equip] && U[equip][medium]) || 600;
    var area = Math.max(1.5, kw * 1000 / (u * lmtd));
    var kcal = kw * 859.845;
    var f1 = new Intl.NumberFormat("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    var f0 = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
    $("out-duty").textContent = f1.format(kw) + "\u00A0kW";
    $("out-area").textContent = f1.format(area) + "\u00A0m²";
    $("out-kcal").textContent = f0.format(kcal) + "\u00A0kcal/h";
    var model = (x.equip_names && x.equip_names[equip]) || equip;
    var alloyL = (x.alloy_options && x.alloy_options[alloy]) || alloy;
    if (x.calc_rec_tpl) $("out-recommendation").textContent = x.calc_rec_tpl.replace("{u}", String(u)).replace("{model}", model).replace("{alloy}", alloyL);
    state.calcSummary = [
      x.calc_equip_lbl + ": " + model + " (" + alloyL + ")",
      x.calc_medium_lbl + ": " + ((x.med_options && x.med_options[medium]) || medium) + " | " + flow + " kg/h",
      "T_in " + tin + " °C → T_out " + tout + " °C (LMTD " + lmtd + " °C)",
      x.out_duty_lbl + ": " + f1.format(kw) + " kW (" + f0.format(kcal) + " kcal/h)",
      x.out_area_lbl + ": ~" + f1.format(area) + " m²"
    ].join("\n");
  }
  ["calc-equip", "calc-medium", "calc-alloy", "calc-flow", "calc-tin", "calc-tout", "calc-lmtd"].forEach(function (id) {
    $(id).addEventListener("input", compute);
    $(id).addEventListener("change", compute);
  });
  $("attach-calc-btn").addEventListener("click", function () {
    compute();
    var ta = $("rfq-specs");
    ta.value = state.calcSummary + "\n" + (ta.value ? "\n" + ta.value : "");
    scrollToId("rfq");
    setTimeout(function () { ta.focus({ preventScroll: true }); }, reduced ? 0 : 600);
  });

  /* ---------------- Video (lazy, only plays in view) ---------------- */
  var video = $("plant-video");
  var vBtn = $("video-toggle");
  var userPaused = reduced;
  function loadVideo() {
    var s = video.querySelector("source[data-src]");
    if (s) { s.src = s.getAttribute("data-src"); s.removeAttribute("data-src"); video.load(); }
  }
  function syncVideoBtn() { vBtn.textContent = video.paused ? d().video_play : d().video_pause; }
  vBtn.addEventListener("click", function () {
    loadVideo();
    if (video.paused) { userPaused = false; video.play().catch(function () {}); }
    else { userPaused = true; video.pause(); }
  });
  video.addEventListener("play", syncVideoBtn);
  video.addEventListener("pause", syncVideoBtn);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { loadVideo(); if (!userPaused) video.play().catch(function () {}); }
        else if (!video.paused) video.pause();
      });
    }, { threshold: 0.35 }).observe(video);
  } else { loadVideo(); }

  /* ---------------- RFQ ---------------- */
  function payload() {
    var v = function (id) { return ($(id).value || "").trim(); };
    var name = v("rfq-name"), company = v("rfq-company"), email = v("rfq-email"), phone = v("rfq-phone"), specs = v("rfq-specs");
    if (!name) return { focus: "rfq-name" };
    if (!company) return { focus: "rfq-company" };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { focus: "rfq-email" };
    if (!specs) return { focus: "rfq-specs" };
    return {
      ok: true,
      subject: "Mazelu RFQ | " + company + " (" + name + ")",
      body: ["MAZELU ENGINEERING RFQ", "----------------------", "Contact: " + name, "Company / Region: " + company, "Email: " + email, "Phone / WhatsApp / WeChat: " + (phone || "N/A"), "", "Operating parameters:", specs].join("\n")
    };
  }
  function fail(r) { $("rfq-error").textContent = d().err_required; $(r.focus).focus(); }
  $("rfq-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var r = payload();
    if (!r.ok) return fail(r);
    $("rfq-error").textContent = "";
    $("rfq-status").textContent = d().status_mailto;
    window.location.href = "mailto:sales@wxjnhr.com?subject=" + encodeURIComponent(r.subject) + "&body=" + encodeURIComponent(r.body);
  });
  $("copy-rfq-btn").addEventListener("click", function () {
    var r = payload();
    if (!r.ok) return fail(r);
    $("rfq-error").textContent = "";
    var done = function () { $("rfq-status").textContent = d().status_copied; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(r.body).then(done, done);
    else done();
  });

  /* ---------------- Reveal ---------------- */
  var revealIO = null;
  var noReveal = reduced || /[?&]static=1/.test(location.search) || !("IntersectionObserver" in window);
  if (!noReveal) {
    document.documentElement.classList.add("reveal-on");
    revealIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); revealIO.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
  }
  function observeReveals() {
    if (!revealIO) return;
    document.querySelectorAll(".reveal:not(.is-in)").forEach(function (el) { revealIO.observe(el); });
  }
  document.querySelectorAll(".section-head, .eng-panel, .sizing-card, .cinema, .rfq-panel, .codev, .faq").forEach(function (el) { el.classList.add("reveal"); });

  /* ---------------- Language ---------------- */
  function applyLang(lang) {
    state.lang = DATA[lang] ? lang : "en";
    var x = d();
    x.video_caption = VIDEO_CAPTION[state.lang] || x.video_caption;
    document.documentElement.lang = state.lang;
    if (x.meta_title) document.title = x.meta_title;
    if (x.meta_desc) $("meta-desc").setAttribute("content", x.meta_desc);
    document.querySelectorAll("[data-k]").forEach(function (el) {
      var v = x[el.getAttribute("data-k")];
      if (typeof v !== "string") return;
      v = v.replace(/(\d) (m²|kW|mm|°C)/g, "$1\u00A0$2");
      var tag = el.tagName;
      if (state.lang === "zh" && (tag === "H1" || tag === "H2")) {
        var parts = v.split(/(?<=[，。；：、])/).filter(Boolean);
        if (parts.length > 1) { el.innerHTML = parts.map(function (s) { return '<span class="ph">' + esc(s) + "</span>"; }).join(""); return; }
      }
      el.textContent = v;
    });
    [["rfq-name", "f_name_ph"], ["rfq-company", "f_company_ph"], ["rfq-email", "f_email_ph"], ["rfq-phone", "f_phone_ph"], ["rfq-specs", "f_specs_ph"]].forEach(function (m) {
      if (x[m[1]]) $(m[0]).setAttribute("placeholder", x[m[1]]);
    });
    fillSelect("calc-equip", x.equip_names, "sphe");
    fillSelect("calc-medium", x.med_options, "water");
    fillSelect("calc-alloy", x.alloy_options, "SS316L");
    renderProducts();
    renderEng();
    setEng(state.eng);
    renderApps();
    renderPlant();
    compute();
    syncVideoBtn();
    menuBtn.setAttribute("aria-label", header.classList.contains("nav-open") ? x.menu_close : x.menu_open);
    if (state.drawerId) fillDrawer();
    $("lang-switcher").value = state.lang;
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", state.lang);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
      localStorage.setItem("mazelu-lang", state.lang);
    } catch (_) {}
    var cl = $("catalog-link"); if (cl) cl.setAttribute("href", "p/" + state.lang + "/index.html");
    observeReveals();
  }
  $("lang-switcher").addEventListener("change", function (e) { applyLang(e.target.value); });

  var params = new URLSearchParams(location.search);
  var stored = null;
  try { stored = localStorage.getItem("mazelu-lang"); } catch (_) {}
  var nav = (navigator.language || "zh").slice(0, 2).toLowerCase();
  var initial = [params.get("lang"), stored, nav, "zh"].find(function (l) { return l && LANGS.indexOf(l) > -1 && DATA[l]; });
  applyLang(initial || "en");

  var tabParam = params.get("tab");
  if (tabParam) { var tb = document.querySelector('#product-tabs [data-tab="' + tabParam + '"]'); if (tb) tb.click(); }
  var dp = params.get("drawer");
  if (dp) openDrawer(dp);
  if (params.get("photo") === "shop" && dp) setPhoto("shop");
  var rq = params.get("rfq");
  var rp = rq && (d().products || []).find(function (x) { return x.id === rq; });
  if (rp) {
    var ta = $("rfq-specs");
    if (ta && ta.value.indexOf(rp.code) < 0) ta.value = rp.code + " " + rp.name + "\n" + ta.value;
    setTimeout(function () { scrollToId("rfq"); }, 60);
  }
})();
