/* ============================================================================
   CJY STUDIOS — Site behaviour
   Vanilla JS, no build step, no dependencies.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- tiny helpers ------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const on = (el, ev, fn) => el && el.addEventListener(ev, fn);

  const icon = {
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
    download:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    play:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    heart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    info:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  };

  /* ---------- theme: sunset by day, midnight after 7:00 pm ---------------- */
  const THEME_KEY = "cjy-theme-preview";
  const SUNSET_START_HOUR = 6;
  const MIDNIGHT_START_HOUR = 19;

  function periodForTime(date) {
    const h = date.getHours();
    return h >= MIDNIGHT_START_HOUR || h < SUNSET_START_HOUR ? "midnight" : "sunset";
  }

  function readThemePreview(period) {
    try {
      const raw = sessionStorage.getItem(THEME_KEY);
      if (!raw) return null;
      const saved = JSON.parse(raw);
      if (saved && saved.period === period && (saved.theme === "sunset" || saved.theme === "midnight")) {
        return saved.theme;
      }
    } catch (e) {}
    return null;
  }

  function saveThemePreview(theme, period) {
    try { sessionStorage.setItem(THEME_KEY, JSON.stringify({ theme: theme, period: period })); } catch (e) {}
  }

  function clearThemePreview() {
    try { sessionStorage.removeItem(THEME_KEY); } catch (e) {}
  }

  function applyTheme(theme) {
    const isMidnight = theme === "midnight";
    const root = document.documentElement;
    root.classList.add("theme-switching");
    root.setAttribute("data-theme", theme);
    $$("[data-theme-icon]").forEach((el) => {
      el.innerHTML = isMidnight
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    });
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isMidnight ? "#070a1a" : "#fff0dd");
    $$("[data-theme-toggle]").forEach((btn) => {
      const label = isMidnight ? "Midnight theme — switch to sunset" : "Sunset theme — switch to midnight";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    });
    window.setTimeout(() => root.classList.remove("theme-switching"), 80);
  }

  function initTheme() {
    let period = periodForTime(new Date());
    let active = readThemePreview(period) || period;
    applyTheme(active);

    $$("[data-theme-toggle]").forEach((btn) =>
      on(btn, "click", () => {
        active = active === "midnight" ? "sunset" : "midnight";
        saveThemePreview(active, period);
        applyTheme(active);
      })
    );

    const syncWithClock = () => {
      const nextPeriod = periodForTime(new Date());
      if (nextPeriod === period) return;
      period = nextPeriod;
      active = period;
      clearThemePreview();
      applyTheme(active);
    };
    setInterval(syncWithClock, 30000);
    document.addEventListener("visibilitychange", syncWithClock);
    window.addEventListener("focus", syncWithClock);
  }

  /* ---------- header, nav, search ---------------------------------------- */
  function initHeader() {
    const header = $(".site-header");
    const nav = $("#primaryNav");
    const navToggle = $("#navToggle");
    const searchToggle = $("#searchToggle");
    const searchPanel = $("#searchPanel");

    const onScroll = () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
      const top = $("#toTop");
      if (top) top.classList.toggle("is-visible", window.scrollY > 500);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    on(navToggle, "click", () => {
      const open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    on(searchToggle, "click", () => {
      if (!searchPanel) return;
      const isHidden = searchPanel.hasAttribute("hidden");
      searchPanel.toggleAttribute("hidden", !isHidden);
      searchToggle.setAttribute("aria-expanded", String(isHidden));
      if (isHidden) {
        const input = $("input", searchPanel);
        if (input) setTimeout(() => input.focus(), 40);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && searchPanel && !searchPanel.hasAttribute("hidden")) {
        searchPanel.setAttribute("hidden", "");
        searchToggle.setAttribute("aria-expanded", "false");
      }
    });

    $$(".search-panel form").forEach((form) =>
      on(form, "submit", (e) => {
        e.preventDefault();
        const q = $("input", form).value.trim();
        window.location.href = "games.html" + (q ? "?q=" + encodeURIComponent(q) : "");
      })
    );
  }

  /* ---------- game card rendering ---------------------------------------- */
  function cardHTML(g, opts) {
    opts = opts || {};
    const isList = opts.list ? " is-list" : "";
    const browserUrl = CJY.browserUrl(g);
    const badges = [];
    if (g.type === "App") badges.push('<span class="badge badge-accent">App</span>');
    if (g.isNew) badges.push('<span class="badge badge-mint badge-dot">New</span>');
    const actions = browserUrl
      ? '<div class="game-card-actions">' +
          '<a class="btn btn-primary" href="' + browserUrl + '">' + icon.play + " " + CJY.browserLabel(g) + "</a>" +
          '<a class="btn btn-outline" href="product.html?id=' + g.id + '">' + icon.download + " Download APK</a>" +
        "</div>"
      : '<a class="btn btn-download" href="product.html?id=' + g.id + '">' + icon.download + " Download APK</a>";
    return (
      '<article class="game-card reveal' + isList + '" data-id="' + g.id + '">' +
        '<div class="game-card-media">' +
          '<a class="game-card-cover-link" href="product.html?id=' + g.id + '" aria-label="View ' + g.title + '">' +
            '<div class="cover" style="--c1:' + g.c1 + ';--c2:' + g.c2 + '"><span class="cover-glyph">' + g.glyph + "</span></div>" +
          "</a>" +
          (badges.length ? '<div class="game-card-badges">' + badges.join("") + "</div>" : "") +
          '<button class="game-card-fav" type="button" data-fav="' + g.id + '" aria-label="Save ' + g.title + '" aria-pressed="false">' + icon.heart + "</button>" +
        "</div>" +
        '<div class="game-card-body">' +
          '<div class="game-card-top">' +
            '<h3 class="game-card-title"><a href="product.html?id=' + g.id + '">' + g.title + "</a></h3>" +
            '<span class="rating">' + icon.star + g.rating.toFixed(1) + "</span>" +
          "</div>" +
          '<p class="game-card-tag">' + g.tagline + "</p>" +
          '<div class="game-card-meta">' +
            '<span class="badge">' + g.genre + "</span>" +
            '<span class="dot"></span><span>v' + g.version + "</span>" +
            '<span class="dot"></span><span>' + g.size + "</span>" +
          "</div>" +
          actions +
        "</div>" +
      "</article>"
    );
  }

  function mountGameGrids() {
    $$("[data-games]").forEach((box) => {
      const mode = box.dataset.games;
      const limit = parseInt(box.dataset.limit || "0", 10);
      let list = GAMES.slice();

      if (mode === "featured") list = list.filter((g) => g.featured);
      if (mode === "latest") list.sort((a, b) => b.updated.localeCompare(a.updated));
      if (mode === "popular") list.sort((a, b) => parseFloat(b.downloads) - parseFloat(a.downloads));
      if (limit) list = list.slice(0, limit);

      box.innerHTML = list.map((g) => cardHTML(g, { list: box.dataset.view === "list" })).join("");
      observeReveals(box);
      bindFavourites(box);
    });
  }

  /* ---------- favourites (local demo state) ------------------------------ */
  function favSet() {
    try { return new Set(JSON.parse(localStorage.getItem("cjy-favs") || "[]")); }
    catch (e) { return new Set(); }
  }
  function saveFavs(set) {
    try { localStorage.setItem("cjy-favs", JSON.stringify([...set])); } catch (e) {}
  }
  function bindFavourites(root) {
    const favs = favSet();
    $$("[data-fav]", root).forEach((btn) => {
      if (favs.has(btn.dataset.fav)) {
        btn.classList.add("is-faved");
        btn.setAttribute("aria-pressed", "true");
      }
      on(btn, "click", (e) => {
        e.preventDefault();
        const set = favSet();
        const id = btn.dataset.fav;
        const now = !set.has(id);
        if (now) set.add(id); else set.delete(id);
        saveFavs(set);
        btn.classList.toggle("is-faved", now);
        btn.setAttribute("aria-pressed", String(now));
        toast(now ? "Added to your library" : "Removed from your library");
      });
    });
  }

  /* ---------- toast ------------------------------------------------------ */
  function toastStack() {
    let stack = $(".toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.className = "toast-stack";
      stack.setAttribute("role", "status");
      stack.setAttribute("aria-live", "polite");
      document.body.appendChild(stack);
    }
    return stack;
  }

  function toast(message, type) {
    const stack = toastStack();
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = (type === "info" ? icon.info : icon.check) + "<span>" + message + "</span>";
    stack.appendChild(el);
    setTimeout(() => {
      el.classList.add("is-out");
      setTimeout(() => el.remove(), 320);
    }, 3200);
  }

  /* ---------- modal ------------------------------------------------------ */
  let lastFocused = null;

  function openModal(html, opts) {
    opts = opts || {};
    closeModal();
    lastFocused = document.activeElement;

    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.innerHTML =
      '<div class="modal ' + (opts.size || "") + '" role="dialog" aria-modal="true" aria-label="' +
      (opts.label || "Dialog") + '">' + html + "</div>";
    document.body.appendChild(backdrop);
    document.body.style.overflow = "hidden";

    const modal = $(".modal", backdrop);
    const focusable = $$("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])", modal);
    if (focusable.length) focusable[0].focus();

    backdrop.addEventListener("mousedown", (e) => {
      if (e.target === backdrop) closeModal();
    });
    $$("[data-close]", backdrop).forEach((b) => on(b, "click", closeModal));
    document.addEventListener("keydown", trapModal);
    return backdrop;
  }

  function trapModal(e) {
    const backdrop = $(".modal-backdrop");
    if (!backdrop) return;
    if (e.key === "Escape") { closeModal(); return; }
    if (e.key !== "Tab") return;
    const f = $$("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])", backdrop)
      .filter((el) => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function closeModal() {
    const backdrop = $(".modal-backdrop");
    if (!backdrop) return;
    backdrop.remove();
    document.body.style.overflow = "";
    document.removeEventListener("keydown", trapModal);
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  /* ---------- download flow ---------------------------------------------- */
  function isRemoteUrl(url) {
    return /^https?:\/\//i.test(url || "");
  }

  function fileNameOf(url) {
    try {
      const last = (url || "").split(/[?#]/)[0].split("/").pop();
      return decodeURIComponent(last || "");
    } catch (e) {
      return (url || "").split("/").pop() || "";
    }
  }

  function downloadModal(g) {
    const remote = isRemoteUrl(g.downloadUrl);
    const notice = remote
      ? '<div class="alert alert-success">' + icon.check +
          "<div><strong>Official release build</strong>This APK downloads directly from this page — no store, no account and no redirects.</div></div>"
      : '<div class="alert alert-info">' + icon.info +
          "<div><strong>Demo build</strong>This template has no APK attached yet. Drop your file in <code class=\"mono\">/apk</code> and set <code class=\"mono\">downloadUrl</code> in <code class=\"mono\">data.js</code>.</div></div>";
    openModal(
      '<div class="modal-head">' +
        '<div class="row" style="gap:14px;flex-wrap:nowrap">' +
          '<div class="cover" style="width:56px;aspect-ratio:1;border-radius:14px;flex:none;--c1:' + g.c1 + ";--c2:" + g.c2 + '"><span class="cover-glyph" style="font-size:24px">' + g.glyph + "</span></div>" +
          '<div><h3 style="font-size:1.1rem">' + g.title + "</h3>" +
          '<p class="text-xs muted">Version ' + g.version + " · " + g.size + " · Android " + g.android + "</p></div>" +
        "</div>" +
        '<button class="icon-btn" data-close aria-label="Close">' + icon.close + "</button>" +
      "</div>" +
      '<div class="modal-body stack stack-4">' +
        notice +
        '<dl class="spec-list">' +
          '<div class="spec-row"><dt>File name</dt><dd class="mono" style="font-size:0.75rem">' + fileNameOf(g.downloadUrl) + "</dd></div>" +
          '<div class="spec-row"><dt>SHA-256</dt><dd class="mono" style="font-size:0.7rem">' + g.sha.slice(0, 16) + "…</dd></div>" +
          '<div class="spec-row"><dt>Requires</dt><dd>Android ' + g.android + "</dd></div>" +
        "</dl>" +
        '<div id="dlProgressWrap" hidden class="stack stack-2">' +
          '<div class="progress"><span id="dlProgress"></span></div>' +
          '<p class="text-xs muted" id="dlStatus">Starting download…</p>' +
        "</div>" +
      "</div>" +
      '<div class="modal-foot">' +
        '<button class="btn btn-primary" id="dlStart" style="flex:1">' + icon.download + " Download " + g.size + "</button>" +
        '<button class="btn btn-outline" data-close>Cancel</button>' +
      "</div>",
      { label: "Download " + g.title }
    );

    const start = $("#dlStart");
    const wrap = $("#dlProgressWrap");
    const bar = $("#dlProgress");
    const status = $("#dlStatus");

    on(start, "click", async () => {
      wrap.removeAttribute("hidden");
      start.disabled = true;
      start.innerHTML = '<span class="spinner"></span> Preparing…';

      let pct = 0;
      const timer = setInterval(() => {
        pct = Math.min(100, pct + Math.random() * 18 + 6);
        bar.style.width = pct + "%";
        status.textContent = "Downloading… " + Math.round(pct) + "%";
        if (pct >= 100) {
          clearInterval(timer);
          status.textContent = "Verifying package…";
          setTimeout(() => finishDownload(g, start, status), 500);
        }
      }, 220);
    });
  }

  async function finishDownload(g, btn, status) {
    const remote = isRemoteUrl(g.downloadUrl);
    try {
      if (!remote) {
        const res = await fetch(g.downloadUrl, { method: "HEAD" });
        if (!res.ok) throw new Error("missing");
      }
      status.textContent = "Download starting — check your notifications.";
      btn.innerHTML = icon.check + " Downloaded";
      const link = document.createElement("a");
      link.href = g.downloadUrl;
      link.rel = "noopener";
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      link.remove();
      if (remote) toast("Download started — check your notifications.");
    } catch (e) {
      status.textContent = "No APK attached to this demo build.";
      btn.innerHTML = icon.info + " Demo only";
      btn.disabled = false;
      toast("Demo build — add your APK in /apk to make this live.", "info");
    }
  }

  /* ---------- library page (games + apps) -------------------------------- */
  function initLibrary() {
    const grid = $("#libraryGrid");
    if (!grid) return;

    const searchInput = $("#libSearch");
    const sortSelect = $("#libSort");
    const countEl = $("#libCount");
    const emptyEl = $("#libEmpty");
    const chips = $$("[data-genre]", $("#genreChips") || document);
    const typeChips = $$("[data-type]", $("#typeChips") || document);
    const viewBtns = $$("[data-view]", $("#viewToggle") || document);

    const params = new URLSearchParams(location.search);
    const rawType = (params.get("type") || "all").toLowerCase();
    const startType = rawType === "game" || rawType === "games" ? "Game" : rawType === "app" || rawType === "apps" ? "App" : "All";
    const startGenre = params.get("genre") || "All";
    const state = {
      q: params.get("q") || "",
      type: startType,
      genre: GENRES.includes(startGenre) || startGenre === "All" ? startGenre : "All",
      sort: params.get("sort") || "featured",
      view: "grid",
    };

    if (searchInput) searchInput.value = state.q;
    if (sortSelect) sortSelect.value = state.sort;
    chips.forEach((c) => c.classList.toggle("is-active", c.dataset.genre === state.genre));
    typeChips.forEach((c) => c.classList.toggle("is-active", c.dataset.type === state.type));

    function apply() {
      let list = GAMES.slice();
      const q = state.q.toLowerCase().trim();

      if (q) {
        list = list.filter((g) =>
          (g.title + " " + g.type + " " + g.tagline + " " + g.genre + " " + g.tags.join(" ") + " " + (g.short || "") + " " + (g.description || "") + " " + (g.features || []).join(" ")).toLowerCase().includes(q)
        );
      }
      if (state.type !== "All") list = list.filter((g) => g.type === state.type);
      if (state.genre !== "All") list = list.filter((g) => g.genre === state.genre);

      switch (state.sort) {
        case "newest": list.sort((a, b) => b.updated.localeCompare(a.updated)); break;
        case "rating": list.sort((a, b) => b.rating - a.rating); break;
        case "az": list.sort((a, b) => a.title.localeCompare(b.title)); break;
        case "downloads": list.sort((a, b) => parseFloat(b.downloads) - parseFloat(a.downloads)); break;
        default: list.sort((a, b) => Number(b.featured) - Number(a.featured));
      }

      grid.innerHTML = list.map((g) => cardHTML(g, { list: state.view === "list" })).join("");
      grid.classList.toggle("grid-auto", state.view === "grid");
      grid.classList.toggle("stack", state.view === "list");
      grid.classList.toggle("stack-4", state.view === "list");
      grid.style.display = state.view === "list" ? "flex" : "";
      if (state.view === "list") grid.style.flexDirection = "column";

      if (countEl) countEl.textContent = list.length + (list.length === 1 ? " result" : " results");
      if (emptyEl) emptyEl.hidden = list.length !== 0;

      bindFavourites(grid);
      observeReveals(grid);
    }

    on(searchInput, "input", (e) => { state.q = e.target.value; apply(); });

    on(sortSelect, "change", (e) => { state.sort = e.target.value; apply(); });

    chips.forEach((chip) =>
      on(chip, "click", () => {
        chips.forEach((c) => c.classList.remove("is-active"));
        chip.classList.add("is-active");
        state.genre = chip.dataset.genre;
        apply();
      })
    );

    typeChips.forEach((chip) =>
      on(chip, "click", () => {
        typeChips.forEach((c) => c.classList.remove("is-active"));
        chip.classList.add("is-active");
        state.type = chip.dataset.type;
        apply();
      })
    );

    viewBtns.forEach((btn) =>
      on(btn, "click", () => {
        viewBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        state.view = btn.dataset.view;
        apply();
      })
    );

    on($("#libReset"), "click", () => {
      state.q = ""; state.type = "All"; state.genre = "All"; state.sort = "featured";
      if (searchInput) searchInput.value = "";
      if (sortSelect) sortSelect.value = "featured";
      chips.forEach((c) => c.classList.toggle("is-active", c.dataset.genre === "All"));
      typeChips.forEach((c) => c.classList.toggle("is-active", c.dataset.type === "All"));
      apply();
    });

    apply();
  }

  /* ---------- release detail page (game or app) -------------------------- */
  function initGameDetail() {
    const page = $("#gameDetail");
    if (!page) return;

    const id = new URLSearchParams(location.search).get("id") || GAMES[0].id;
    const g = CJY.byId(id) || GAMES[0];

    document.title = g.title + " — CJY STUDIOS";

    const set = (sel, value, prop) => {
      $$(sel, page).forEach((el) => {
        if (prop === "html") el.innerHTML = value;
        else el.textContent = value;
      });
    };

    const hero = $("#gameHero");
    if (hero) {
      hero.style.setProperty("--c1", g.c1);
      hero.style.setProperty("--c2", g.c2);
    }
    set("[data-g='glyph']", g.glyph);
    set("[data-g='title']", g.title);
    set("[data-g='type']", g.type || "Game");
    set("[data-g='tagline']", g.tagline);
    set("[data-g='genre']", g.genre);
    set("[data-g='version']", "v" + g.version);
    set("[data-g='size']", g.size);
    set("[data-g='android']", g.android);
    set("[data-g='rating']", g.rating.toFixed(1));
    set("[data-g='downloads']", g.downloads);
    set("[data-g='updated']", CJY.formatDate(g.updated));
    set("[data-g='short']", g.short);
    set("[data-g='description']", g.description);
    set("[data-g='offline']", g.offline || "No connection needed for the core experience — any online features are noted on this page.");
    set("[data-g='filename']", fileNameOf(g.downloadUrl));
    set("[data-g='sha']", g.sha);

    const browserUrl = CJY.browserUrl(g);
    set("[data-g='browserLabel']", CJY.browserLabel(g));
    $$("[data-g='browser']").forEach((btn) => {
      btn.hidden = !browserUrl;
      if (browserUrl) {
        btn.href = browserUrl;
        btn.setAttribute("aria-label", CJY.browserLabel(g) + " — " + g.title);
      }
    });
    $$("[data-g='browserNote']").forEach((el) => (el.hidden = !browserUrl));

    $$("[data-g='reviews']").forEach((box) => {
      if (g.reviews && g.reviews.length) {
        box.innerHTML = g.reviews
          .map((r) => {
            const stars = Math.max(0, Math.min(5, Math.round(r.rating)));
            return (
              '<div class="card card-flat">' +
                '<div class="row" style="gap:14px;flex-wrap:nowrap">' +
                  '<div class="brand-mark" style="width:42px;height:42px;border-radius:50%' +
                    (r.accent ? ";background:linear-gradient(145deg," + r.accent + ",#0f8f75)" : "") + '">' + r.initials + "</div>" +
                  '<div><strong class="text-sm">' + r.name + '</strong>' +
                  '<div class="rating text-xs">' + "★".repeat(stars) + "☆".repeat(5 - stars) + " " + Number(r.rating).toFixed(1) + "</div></div>" +
                "</div>" +
                '<p class="text-sm mt-4">"' + r.text + '"</p>' +
                '<p class="text-xs muted mt-3">' + r.when + "</p>" +
              "</div>"
            );
          })
          .join("");
      } else {
        box.innerHTML =
          '<div class="card card-flat" style="grid-column:1/-1">' +
            "<h4>No reviews yet</h4>" +
            '<p class="text-sm mt-2">' + g.title + " hasn't been reviewed yet. Check back after launch — I only publish reviews from verified users.</p>" +
          "</div>";
      }
    });

    $$("[data-g='tags']").forEach((box) => {
      box.innerHTML = g.tags.map((t) => '<span class="badge">' + t + "</span>").join("");
    });

    $$("[data-g='features']").forEach((box) => {
      box.innerHTML = g.features
        .map(
          (f) =>
            '<li class="feature-item"><span class="feature-num">' + icon.check + "</span><div><p style=\"color:var(--text-2);font-size:.9rem\">" + f + "</p></div></li>"
        )
        .join("");
    });

    $$("[data-g='changelog']").forEach((box) => {
      box.innerHTML = g.changelog
        .map(
          (c) =>
            '<div class="log-item"><div class="log-version">' + c.version + "</div><div><p class=\"text-xs muted mb-2\">" + CJY.formatDate(c.date) + "</p><ul>" +
            c.notes.map((n) => "<li>" + n + "</li>").join("") +
            "</ul></div></div>"
        )
        .join("");
    });

    const shots = Array.isArray(g.screenshots) ? g.screenshots : [];
    $$("[data-g='screensSection']").forEach((el) => (el.hidden = shots.length === 0));
    $$("[data-g='screens']").forEach((box) => {
      box.innerHTML = shots
        .map((shot, i) => {
          const src = typeof shot === "string" ? shot : shot.src;
          const label = (shot && typeof shot === "object" && shot.label) || "Screenshot " + (i + 1);
          return '<button class="shot" type="button" data-shot="' + (i + 1) + '" aria-label="Open ' + label + '" style="background:#0c0c14;padding:0;border:1px solid var(--border)"><img src="' + src + '" alt="' + label + '" loading="lazy" style="width:100%;height:100%;object-fit:cover"></button>';
        })
        .join("");
    });

    $$("[data-g='download']").forEach((btn) => {
      btn.innerHTML = icon.download + " Download APK · " + g.size;
      on(btn, "click", () => downloadModal(g));
    });

    const copyBtn = $("[data-g='copy']");
    on(copyBtn, "click", async () => {
      try {
        await navigator.clipboard.writeText(g.sha);
        toast("SHA-256 copied to clipboard");
      } catch (e) {
        toast("Copy failed — select the hash manually", "info");
      }
    });

    // related releases: same category first, then other apps/games, then the rest
    const related = $("#relatedGames");
    if (related) {
      const others = GAMES.filter((x) => x.id !== g.id);
      const sameGenre = others.filter((x) => x.genre === g.genre);
      const sameType = others.filter((x) => x.type === g.type && x.genre !== g.genre);
      const rest = others.filter((x) => x.genre !== g.genre && x.type !== g.type);
      const picks = [...sameGenre, ...sameType, ...rest].slice(0, 3);
      if (!picks.length) {
        const sec = related.closest("section");
        if (sec) sec.hidden = true;
      }
      related.innerHTML = picks.map((x) => cardHTML(x)).join("");
      bindFavourites(related);
      observeReveals(related);
    }

    // screenshots lightbox
    $$("[data-g='screens']").forEach((box) =>
      on(box, "click", (e) => {
        const shot = e.target.closest("[data-shot]");
        if (!shot) return;
        const item = shots[Math.max(0, Number(shot.dataset.shot) - 1)];
        const src = item ? (typeof item === "string" ? item : item.src) : "";
        const label = (item && typeof item === "object" && item.label) || "Screenshot " + shot.dataset.shot;
        if (!src) return;
        openModal(
          '<div class="modal-head"><div><h3 style="font-size:1rem">' + g.title + " — " + label + "</h3></div>" +
            '<button class="icon-btn" data-close aria-label="Close">' + icon.close + "</button></div>" +
            '<div class="modal-body"><img class="modal-img" src="' + src + '" alt="' + label + '"></div>',
          { size: "modal-lg", label: "Screenshot" }
        );
      })
    );
  }

  /* ---------- tabs / accordion ------------------------------------------- */
  function initTabs() {
    $$("[data-tabs]").forEach((wrap) => {
      const tabs = $$(".tab", wrap);
      const panels = $$(".tab-panel", wrap);
      tabs.forEach((tab) =>
        on(tab, "click", () => {
          tabs.forEach((t) => {
            t.classList.remove("is-active");
            t.setAttribute("aria-selected", "false");
          });
          tab.classList.add("is-active");
          tab.setAttribute("aria-selected", "true");
          panels.forEach((p) => { p.hidden = p.dataset.panel !== tab.dataset.tab; });
        })
      );
    });
  }

  function initAccordions() {
    $$(".acc-trigger").forEach((btn) => {
      on(btn, "click", () => {
        const open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!open));
        const panel = document.getElementById(btn.getAttribute("aria-controls"));
        if (panel) panel.hidden = open;
      });
    });
  }

  /* ---------- styleguide demo triggers ----------------------------------- */
  function initDemos() {
    $$("[data-demo-modal]").forEach((btn) =>
      on(btn, "click", () =>
        openModal(
          '<div class="modal-head"><div><h3 style="font-size:1.15rem">Modal dialog</h3><p class="text-xs muted mt-1">Focus is trapped while open. Esc closes it.</p></div>' +
            '<button class="icon-btn" data-close aria-label="Close">' + icon.close + "</button></div>" +
            '<div class="modal-body"><p class="text-sm">This is the shared modal component used by downloads, screenshots and confirmations across the site.</p></div>' +
            '<div class="modal-foot"><button class="btn btn-primary" data-close>Got it</button><button class="btn btn-ghost" data-close>Cancel</button></div>',
          { label: "Example dialog" }
        )
      )
    );

    $$("[data-demo-toast]").forEach((btn) =>
      on(btn, "click", () => toast(btn.dataset.demoToast || "Saved successfully"))
    );

    $$("[data-demo-loading]").forEach((btn) =>
      on(btn, "click", () => {
        btn.classList.add("is-loading");
        setTimeout(() => btn.classList.remove("is-loading"), 1800);
      })
    );

    $$("[data-copy]").forEach((btn) =>
      on(btn, "click", async () => {
        const target = $(btn.dataset.copy);
        if (!target) return;
        const text = target.textContent.trim();
        let copied = false;
        try {
          await navigator.clipboard.writeText(text);
          copied = true;
        } catch (e) {}
        if (!copied) {
          const helper = document.createElement("textarea");
          helper.value = text;
          helper.setAttribute("readonly", "");
          helper.style.position = "fixed";
          helper.style.opacity = "0";
          document.body.appendChild(helper);
          helper.select();
          try { copied = document.execCommand("copy"); } catch (e) {}
          helper.remove();
        }
        if (copied) toast("Copied to clipboard");
        else toast("Copy failed — please select the number manually", "info");
      })
    );
  }

  /* ---------- contact forms ----------------------------------------------- */
  function initForms() {
    $$("[data-toast-form]").forEach((form) =>
      on(form, "submit", (e) => {
        e.preventDefault();
        const btn = $("button[type=submit]", form);
        const msg = form.dataset.toastForm || "Thanks — you're on the list.";
        if (btn) { btn.classList.add("is-loading"); }
        setTimeout(() => {
          if (btn) btn.classList.remove("is-loading");
          form.reset();
          toast(msg);
        }, 900);
      })
    );
  }

  /* ---------- reveal + to-top -------------------------------------------- */
  let revealObserver;
  function observeReveals(root) {
    if (!("IntersectionObserver" in window)) {
      $$(".reveal", root || document).forEach((el) => el.classList.add("in"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -60px 0px", threshold: 0.06 }
      );
    }
    $$(".reveal", root || document).forEach((el) => {
      if (!el.classList.contains("in")) revealObserver.observe(el);
    });
  }

  function initToTop() {
    const btn = document.createElement("button");
    btn.id = "toTop";
    btn.className = "to-top";
    btn.setAttribute("aria-label", "Back to top");
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>';
    document.body.appendChild(btn);
    on(btn, "click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  function initYear() {
    $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  }

  /* ---------- styleguide scroll spy -------------------------------------- */
  function initScrollSpy() {
    const nav = $(".sg-nav");
    if (!nav) return;
    const links = $$("a", nav);
    const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
    const spy = () => {
      let current = sections[0];
      sections.forEach((s) => {
        if (s.getBoundingClientRect().top < 160) current = s;
      });
      links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + current.id));
    };
    window.addEventListener("scroll", spy, { passive: true });
    spy();
  }

  /* ---------- boot ------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initHeader();
    mountGameGrids();
    initLibrary();
    initGameDetail();
    initTabs();
    initAccordions();
    initDemos();
    initForms();
    initToTop();
    initYear();
    initScrollSpy();
    observeReveals(document);
  });
})();
