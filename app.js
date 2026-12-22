(function () {
  "use strict";

  const DATA = window.SALAH_DATA;
  const I18N = window.SALAH_I18N;
  const SHARH_EN = window.SALAH_SHARH_EN;
  const LOCALES = {
    bn: window.SALAH_LOCALE_BN,
    ur: window.SALAH_LOCALE_UR,
    hi: window.SALAH_LOCALE_HI
  };

  const TODAY_KEY = new Date().toISOString().slice(0, 10);
  const STORAGE_KEYS = {
    theme: "mizan_salah_theme",
    lang: "mizan_salah_lang",
    arabic: "mizan_salah_show_arabic",
    bookmarks: "mizan_salah_bookmarks",
    tracker: "mizan_salah_tracker_" + TODAY_KEY
  };

  const state = {
    lang: loadJSON(STORAGE_KEYS.lang, "en"),
    activeView: "daily",
    activeWaktId: "zuhr",
    activeUnitId: "zuhr-sunnah-before",
    activeExtraCategory: "all",
    activeExtraId: "duha",
    showArabic: loadJSON(STORAGE_KEYS.arabic, true),
    bookmarks: loadJSON(STORAGE_KEYS.bookmarks, []),
    tracker: loadJSON(STORAGE_KEYS.tracker, {}),
    openSharhIds: {},
    searchQuery: "",
    collectionFilter: "all",
    gradeFilter: "all",
    typeFilter: "all"
  };

  if (!I18N.ui[state.lang]) state.lang = "en";

  // Flatten all hadiths for search, bookmarks, and counts
  const ALL_HADITHS = [];
  DATA.dailyPrayers.forEach((prayer) => {
    prayer.units.forEach((unit) => {
      unit.hadiths.forEach((h) => {
        ALL_HADITHS.push({
          ...h,
          prayerId: prayer.id,
          unitId: unit.id,
          unitKind: unit.kind,
          targetView: "daily"
        });
      });
    });
  });

  DATA.extraPrayers.forEach((extra) => {
    extra.hadiths.forEach((h) => {
      ALL_HADITHS.push({
        ...h,
        extraId: extra.id,
        unitKind: "extra",
        targetView: "extra"
      });
    });
  });

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage errors
    }
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function t(key, vars) {
    const pack = I18N.ui[state.lang] || I18N.ui.en;
    let str = pack[key] !== undefined ? pack[key] : I18N.ui.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        str = str.replace("{" + k + "}", vars[k]);
      });
    }
    return str;
  }

  function getLocalePack() {
    return LOCALES[state.lang] || null;
  }

  function getLocalizedPrayer(prayer) {
    const lp = getLocalePack();
    const ov = lp && lp.dailyPrayers && lp.dailyPrayers[prayer.id];
    return ov ? { ...prayer, ...ov } : prayer;
  }

  function getLocalizedUnit(unit) {
    const lp = getLocalePack();
    const ov = lp && lp.units && lp.units[unit.id];
    const kindLabel = (I18N.ui[state.lang].kindLabels && I18N.ui[state.lang].kindLabels[unit.kind]) || unit.kindLabel;
    return ov ? { ...unit, ...ov, kindLabel } : { ...unit, kindLabel };
  }

  function getLocalizedExtra(extra) {
    const lp = getLocalePack();
    const ov = lp && lp.extraPrayers && lp.extraPrayers[extra.id];
    return ov ? { ...extra, ...ov } : extra;
  }

  function getLocalizedHadith(hadith) {
    const canonicalKey = I18N.hadithKeyMap[hadith.id];
    const enSharh = SHARH_EN[canonicalKey] || null;
    const lp = getLocalePack();
    const loc = lp && lp.hadiths && canonicalKey ? lp.hadiths[canonicalKey] : null;

    let contextLabel = "";
    if (hadith.prayerId && hadith.unitId) {
      const p = DATA.dailyPrayers.find((x) => x.id === hadith.prayerId);
      const u = p && p.units.find((x) => x.id === hadith.unitId);
      if (p && u) {
        contextLabel = `${getLocalizedPrayer(p).name} · ${getLocalizedUnit(u).shortLabel}`;
      }
    } else if (hadith.extraId) {
      const e = DATA.extraPrayers.find((x) => x.id === hadith.extraId);
      if (e) {
        const le = getLocalizedExtra(e);
        contextLabel = `${le.name} · ${le.subtitle}`;
      }
    }

    return {
      ...hadith,
      canonicalKey,
      contextLabel,
      reward: (loc && loc.reward) || hadith.reward,
      narrator: (loc && loc.narrator) || hadith.narrator,
      text: (loc && loc.english) || hadith.english,
      benefit: (loc && loc.benefit) || hadith.benefit,
      sharh: {
        source: (loc && loc.sharhSource) || (enSharh && enSharh.source) || "",
        explanation: (loc && loc.sharhText) || (enSharh && enSharh.explanation) || "",
        points: (loc && loc.sharhPoints) || (enSharh && enSharh.points) || [],
        hadeethEncUrl: (enSharh && enSharh.hadeethEncUrl) || "https://hadeethenc.com"
      }
    };
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2300);
  }

  // Language & Theme Application
  function applyLanguage(langCode) {
    if (!I18N.ui[langCode]) langCode = "en";
    state.lang = langCode;
    saveJSON(STORAGE_KEYS.lang, langCode);

    const meta = I18N.languages.find((l) => l.code === langCode) || I18N.languages[0];
    document.documentElement.setAttribute("lang", meta.code);
    document.documentElement.setAttribute("dir", meta.dir);

    const selectEl = document.getElementById("langSelect");
    if (selectEl) selectEl.value = langCode;

    // Update static i18n text nodes
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    // Re-render all dynamic sections
    renderCycleWidget();
    updateTrackerBadges();
    if (state.activeView === "daily") renderDailyView();
    if (state.activeView === "extra") renderExtraView();
    if (state.activeView === "search") renderSearchIndex();
    if (state.activeView === "tracker") renderTrackerView();
    if (state.activeView === "library") renderLibraryHub();
    if (state.activeView === "benchmark") renderBenchmarks();
    const drawer = document.getElementById("bookmarksDrawer");
    if (drawer && !drawer.hidden) renderBookmarksDrawer();
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    saveJSON(STORAGE_KEYS.theme, theme);
  }

  function applyArabicVisibility() {
    document.body.classList.toggle("hide-arabic", !state.showArabic);
    const btn = document.getElementById("toggleArabicBtn");
    btn.setAttribute("aria-pressed", String(state.showArabic));
    saveJSON(STORAGE_KEYS.arabic, state.showArabic);
  }

  // Navigation
  function switchView(viewName) {
    state.activeView = viewName;
    document.querySelectorAll(".nav-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    document.querySelectorAll(".view-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === "view-" + viewName);
    });

    if (viewName === "daily") renderDailyView();
    if (viewName === "extra") renderExtraView();
    if (viewName === "search") renderSearchIndex();
    if (viewName === "tracker") renderTrackerView();
    if (viewName === "library") renderLibraryHub();
    if (viewName === "benchmark") renderBenchmarks();
  }

  // 24-Hour Cycle Widget
  function renderCycleWidget() {
    const now = new Date();
    const hourDecimal = now.getHours() + now.getMinutes() / 60;
    const clockEl = document.getElementById("liveClock");
    clockEl.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    let currentWindow = DATA.cycleWindows[DATA.cycleWindows.length - 1];
    for (const w of DATA.cycleWindows) {
      if (hourDecimal >= w.startHour && hourDecimal < w.endHour) {
        currentWindow = w;
        break;
      }
    }
    if (hourDecimal < 3) {
      currentWindow = DATA.cycleWindows[DATA.cycleWindows.length - 1];
    }

    const lp = getLocalePack();
    const getWinLabel = (w) => (lp && lp.cycleNames && lp.cycleNames[w.id]) || w.label;

    document.getElementById("currentWindowTitle").textContent = `${t("cycleCurrent")}: ${getWinLabel(currentWindow)}`;
    document.getElementById("currentWindowDesc").textContent = t("cycleHint", { time: currentWindow.time });

    const strip = document.getElementById("cycleStrip");
    strip.innerHTML = DATA.cycleWindows
      .map(
        (w) => `
      <button type="button" class="cycle-node ${w.id === currentWindow.id ? "now" : ""}"
        data-target-view="${w.targetView}" data-target-id="${w.targetId}">
        <span class="cycle-node-name">${escapeHTML(getWinLabel(w))}</span>
        <span class="cycle-node-time">${escapeHTML(w.time)}</span>
      </button>`
      )
      .join("");

    strip.querySelectorAll(".cycle-node").forEach((btn) => {
      btn.addEventListener("click", () => {
        const view = btn.dataset.targetView;
        const id = btn.dataset.targetId;
        if (view === "daily") {
          const prayer = DATA.dailyPrayers.find((p) => p.id === id);
          if (prayer) {
            state.activeWaktId = prayer.id;
            state.activeUnitId = prayer.units[0].id;
          }
          switchView("daily");
          document.getElementById("view-daily").scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          state.activeExtraCategory = "all";
          state.activeExtraId = id;
          switchView("extra");
          document.getElementById("view-extra").scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  // Hadith Card Renderer (with Authenticated Sharh Panel)
  function renderHadithCard(rawHadith, showContextChip) {
    const h = getLocalizedHadith(rawHadith);
    const isSaved = state.bookmarks.includes(h.id);
    const isSharhOpen = Boolean(state.openSharhIds[h.id]);
    const gradeClass = h.grade.toLowerCase().includes("sahih") ? "grade-sahih" : "grade-hasan";
    const sharhDomId = "sharh-" + h.id + "-" + (showContextChip ? "idx" : "ctx");

    return `
      <article class="hadith-card" data-hadith-id="${escapeHTML(h.id)}">
        <div class="hadith-top">
          <div class="hadith-badges">
            <span class="reward-chip">${escapeHTML(h.reward)}</span>
            <span class="grade-badge ${gradeClass}">${escapeHTML(h.grade)}</span>
            ${showContextChip && h.contextLabel ? `<span class="context-chip">${escapeHTML(h.contextLabel)}</span>` : ""}
          </div>
          <div class="hadith-card-actions">
            <button type="button" class="small-action-btn copy-hadith-btn" data-id="${escapeHTML(h.id)}">${escapeHTML(t("copyBtn"))}</button>
            <button type="button" class="small-action-btn save-hadith-btn ${isSaved ? "saved" : ""}" data-id="${escapeHTML(h.id)}">
              ${escapeHTML(isSaved ? t("savedBtn") : t("saveBtn"))}
            </button>
          </div>
        </div>
        <div class="arabic-matn-wrap">
          <p class="arabic-matn" lang="ar" dir="rtl">${escapeHTML(h.arabic)}</p>
        </div>
        <p class="hadith-narrator">${escapeHTML(t("narratedBy"))} ${escapeHTML(h.narrator)}</p>
        <p class="hadith-english">"${escapeHTML(h.text)}"</p>
        <div class="hadith-benefit">
          <strong>${escapeHTML(t("keyVirtue"))}</strong> ${escapeHTML(h.benefit)}
        </div>

        ${
          h.sharh.explanation
            ? `
          <div class="sharh-section">
            <button type="button" class="sharh-toggle-btn" data-sharh-id="${escapeHTML(h.id)}" aria-expanded="${isSharhOpen}" aria-controls="${escapeHTML(sharhDomId)}">
              <span class="sharh-toggle-left">
                <span class="sharh-toggle-title">${escapeHTML(isSharhOpen ? t("sharhToggleClose") : t("sharhToggleOpen"))}</span>
                <span class="sharh-toggle-preview">${escapeHTML(h.sharh.source)}</span>
              </span>
              <span class="sharh-chevron" aria-hidden="true">&#9662;</span>
            </button>
            <div class="sharh-panel" id="${escapeHTML(sharhDomId)}" ${isSharhOpen ? "" : "hidden"}>
              <div class="sharh-panel-head">
                <span class="sharh-panel-title">${escapeHTML(t("sharhTitle"))}</span>
                <span class="sharh-source-badge">${escapeHTML(t("sharhSourceLabel"))} ${escapeHTML(h.sharh.source)}</span>
              </div>
              <p class="sharh-text">${escapeHTML(h.sharh.explanation)}</p>
              ${
                h.sharh.points && h.sharh.points.length
                  ? `
                <p class="sharh-points-label">${escapeHTML(t("sharhTakeaways"))}</p>
                <ul class="sharh-points">
                  ${h.sharh.points.map((pt) => `<li>${escapeHTML(pt)}</li>`).join("")}
                </ul>
              `
                  : ""
              }
            </div>
          </div>
        `
            : ""
        }

        <div class="hadith-footer">
          <span>${escapeHTML(t("sourceLabel"))} <strong>${escapeHTML(h.reference)}</strong></span>
          <span class="footer-verify-links">
            <a class="source-link" href="${escapeHTML(h.sunnahUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t("verifySunnah"))} &rarr;</a>
            <a class="source-link" href="${escapeHTML(h.sharh.hadeethEncUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t("verifyHadeethEnc"))} &rarr;</a>
          </span>
        </div>
      </article>
    `;
  }

  function wireHadithCardActions(container) {
    container.querySelectorAll(".sharh-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.sharhId;
        const nextOpen = !state.openSharhIds[id];
        state.openSharhIds[id] = nextOpen;
        btn.setAttribute("aria-expanded", String(nextOpen));
        const titleEl = btn.querySelector(".sharh-toggle-title");
        if (titleEl) titleEl.textContent = nextOpen ? t("sharhToggleClose") : t("sharhToggleOpen");
        const panel = document.getElementById(btn.getAttribute("aria-controls"));
        if (panel) panel.hidden = !nextOpen;
      });
    });

    container.querySelectorAll(".copy-hadith-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const raw = ALL_HADITHS.find((item) => item.id === btn.dataset.id);
        if (!raw) return;
        const h = getLocalizedHadith(raw);
        const text = `${h.arabic}\n\n"${h.text}"\n— ${h.narrator} (${h.reference}, ${h.grade})\n\n[${t("sharhTitle")} — ${h.sharh.source}]\n${h.sharh.explanation}\n\n${h.sunnahUrl}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast(t("toastCopied")));
        } else {
          showToast(h.reference);
        }
      });
    });

    container.querySelectorAll(".save-hadith-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        const idx = state.bookmarks.indexOf(id);
        if (idx === -1) {
          state.bookmarks.push(id);
          showToast(t("toastSaved"));
        } else {
          state.bookmarks.splice(idx, 1);
          showToast(t("toastRemoved"));
        }
        saveJSON(STORAGE_KEYS.bookmarks, state.bookmarks);
        updateBookmarkBadge();
        document.querySelectorAll(`.save-hadith-btn[data-id="${id}"]`).forEach((b) => {
          const saved = state.bookmarks.includes(id);
          b.classList.toggle("saved", saved);
          b.textContent = saved ? t("savedBtn") : t("saveBtn");
        });
      });
    });
  }

  // VIEW 1: Five Daily Prayers
  function renderDailyView() {
    const tabsEl = document.getElementById("waktTabs");
    tabsEl.innerHTML = DATA.dailyPrayers
      .map((rawPrayer) => {
        const prayer = getLocalizedPrayer(rawPrayer);
        const active = prayer.id === state.activeWaktId;
        return `
          <button type="button" role="tab" aria-selected="${active}" class="wakt-tab ${active ? "active" : ""}" data-wakt-id="${prayer.id}">
            <div class="wakt-tab-top">
              <span class="wakt-tab-name">${escapeHTML(prayer.name)}</span>
              <span class="wakt-tab-ar" lang="ar">${escapeHTML(prayer.arabic)}</span>
            </div>
            <span class="wakt-tab-window">${escapeHTML(prayer.subtitle)}</span>
            <div class="wakt-tab-formula">
              ${prayer.formulaPills.map((pill) => `<span class="mini-pill">${escapeHTML(pill)}</span>`).join("")}
            </div>
          </button>
        `;
      })
      .join("");

    tabsEl.querySelectorAll(".wakt-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prayer = DATA.dailyPrayers.find((p) => p.id === btn.dataset.waktId);
        if (!prayer) return;
        state.activeWaktId = prayer.id;
        state.activeUnitId = prayer.units[0].id;
        renderDailyView();
      });
    });

    const rawPrayer = DATA.dailyPrayers.find((p) => p.id === state.activeWaktId) || DATA.dailyPrayers[0];
    const prayer = getLocalizedPrayer(rawPrayer);
    let rawUnit = rawPrayer.units.find((u) => u.id === state.activeUnitId);
    if (!rawUnit) {
      rawUnit = rawPrayer.units[0];
      state.activeUnitId = rawUnit.id;
    }
    const unit = getLocalizedUnit(rawUnit);

    const sequenceHTML = rawPrayer.units
      .map((ru, idx) => {
        const u = getLocalizedUnit(ru);
        const active = u.id === unit.id;
        const done = Boolean(state.tracker[u.id]);
        return `
          ${idx > 0 ? '<div class="sequence-arrow" aria-hidden="true">&rarr;</div>' : ""}
          <button type="button" class="unit-card ${active ? "active" : ""}" data-kind="${u.kind}" data-unit-id="${u.id}">
            <div>
              <span class="unit-order">${escapeHTML(t("stepWord"))} ${u.order}${done ? " · " + escapeHTML(t("prayedTag")) : ""}</span>
              <div class="unit-count">${escapeHTML(u.shortLabel)}</div>
              <div class="unit-role">${u.rakahs} ${escapeHTML(u.rakahs > 1 ? t("rakahsWord") : t("rakahWord"))}</div>
              <span class="unit-kind-pill kind-${u.kind}">${escapeHTML(u.kindLabel)}</span>
            </div>
            <div class="unit-headline">${escapeHTML(u.headline)}</div>
          </button>
        `;
      })
      .join("");

    const isUnitChecked = Boolean(state.tracker[unit.id]);
    const stageEl = document.getElementById("waktStage");
    stageEl.innerHTML = `
      <div class="wakt-banner">
        <div class="wakt-banner-top">
          <div>
            <h3>${escapeHTML(prayer.name)} <span class="wakt-banner-ar" lang="ar">${escapeHTML(prayer.arabic)}</span></h3>
            <p class="wakt-banner-desc">${escapeHTML(prayer.summary)}</p>
          </div>
          <span class="wakt-time-badge">${escapeHTML(prayer.timeWindow)}</span>
        </div>
        <div class="sequence-label">${escapeHTML(t("sequencePrompt"))} (${escapeHTML(prayer.totalRange)})</div>
        <div class="rakah-sequence">${sequenceHTML}</div>
      </div>

      <div class="unit-header-bar">
        <div>
          <span class="unit-kind-pill kind-${unit.kind}">${escapeHTML(unit.kindLabel)}</span>
          <h4>${escapeHTML(prayer.name)} — ${escapeHTML(unit.label)}</h4>
          <p class="unit-fiqh-note">${escapeHTML(unit.fiqhNote)}</p>
        </div>
        <div class="unit-actions-right">
          <button type="button" class="btn-check ${isUnitChecked ? "checked" : ""}" id="toggleUnitDoneBtn" data-unit-id="${unit.id}">
            <span>${isUnitChecked ? "&#10003; " + escapeHTML(t("loggedToday")) : escapeHTML(t("markPrayed"))}</span>
          </button>
        </div>
      </div>

      <div class="hadith-list" id="unitHadithList">
        ${rawUnit.hadiths.map((h) => renderHadithCard(h, false)).join("")}
      </div>
    `;

    stageEl.querySelectorAll(".unit-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.activeUnitId = card.dataset.unitId;
        renderDailyView();
      });
    });

    const checkBtn = document.getElementById("toggleUnitDoneBtn");
    checkBtn.addEventListener("click", () => {
      toggleTrackerItem(unit.id);
      renderDailyView();
    });

    wireHadithCardActions(document.getElementById("unitHadithList"));
  }

  // VIEW 2: Extra & Voluntary Prayers
  function renderExtraView() {
    document.querySelectorAll("[data-extra-cat]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.extraCat === state.activeExtraCategory);
    });

    const filtered =
      state.activeExtraCategory === "all"
        ? DATA.extraPrayers
        : DATA.extraPrayers.filter((p) => p.category === state.activeExtraCategory);

    if (!filtered.some((p) => p.id === state.activeExtraId) && filtered.length) {
      state.activeExtraId = filtered[0].id;
    }

    const gridEl = document.getElementById("extraGrid");
    gridEl.innerHTML = filtered
      .map((rawItem) => {
        const item = getLocalizedExtra(rawItem);
        const active = item.id === state.activeExtraId;
        const done = Boolean(state.tracker["extra-" + item.id]);
        return `
          <button type="button" class="extra-item ${active ? "active" : ""}" data-extra-id="${item.id}">
            <div class="extra-item-top">
              <span class="extra-item-title">${escapeHTML(item.name)}</span>
              <span class="extra-item-ar" lang="ar">${escapeHTML(item.arabic)}</span>
            </div>
            <div class="extra-item-meta">${escapeHTML(item.subtitle)} · ${escapeHTML(item.rakahsLabel)}${done ? " · " + escapeHTML(t("prayedTag")) : ""}</div>
          </button>
        `;
      })
      .join("");

    gridEl.querySelectorAll(".extra-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeExtraId = btn.dataset.extraId;
        renderExtraView();
      });
    });

    const rawSelected = filtered.find((p) => p.id === state.activeExtraId) || filtered[0];
    if (!rawSelected) return;
    const selected = getLocalizedExtra(rawSelected);

    const trackKey = "extra-" + selected.id;
    const isChecked = Boolean(state.tracker[trackKey]);
    const detailEl = document.getElementById("extraDetailPanel");
    detailEl.innerHTML = `
      <div class="extra-hero-card">
        <div class="wakt-banner-top" style="margin-bottom:0.6rem">
          <div>
            <span class="eyebrow">${escapeHTML(selected.subtitle)}</span>
            <h3>${escapeHTML(selected.name)} <span class="wakt-banner-ar" lang="ar">${escapeHTML(selected.arabic)}</span></h3>
          </div>
          <button type="button" class="btn-check ${isChecked ? "checked" : ""}" id="toggleExtraDoneBtn">
            <span>${isChecked ? "&#10003; " + escapeHTML(t("loggedToday")) : escapeHTML(t("markPrayed"))}</span>
          </button>
        </div>
        <p class="unit-fiqh-note">${escapeHTML(selected.fiqhNote)}</p>
        <div class="extra-meta-grid">
          <div class="meta-tile">
            <span>${escapeHTML(t("metaRakahs"))}</span>
            <strong>${escapeHTML(selected.rakahsLabel)}</strong>
          </div>
          <div class="meta-tile">
            <span>${escapeHTML(t("metaTiming"))}</span>
            <strong>${escapeHTML(selected.timeWindow)}</strong>
          </div>
          <div class="meta-tile">
            <span>${escapeHTML(t("metaRuling"))}</span>
            <strong>${escapeHTML(selected.ruling)}</strong>
          </div>
        </div>
      </div>
      <div class="hadith-list" id="extraHadithList">
        ${rawSelected.hadiths.map((h) => renderHadithCard(h, false)).join("")}
      </div>
    `;

    document.getElementById("toggleExtraDoneBtn").addEventListener("click", () => {
      toggleTrackerItem(trackKey);
      renderExtraView();
    });

    wireHadithCardActions(document.getElementById("extraHadithList"));
  }

  // VIEW 3: Searchable Hadith & Sharh Index
  function renderSearchIndex() {
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = ALL_HADITHS.filter((rawH) => {
      if (state.collectionFilter !== "all" && rawH.collection !== state.collectionFilter) return false;
      if (state.gradeFilter !== "all" && rawH.grade !== state.gradeFilter) return false;
      if (state.typeFilter !== "all" && rawH.unitKind !== state.typeFilter) return false;
      if (!q) return true;
      const h = getLocalizedHadith(rawH);
      const haystack = [
        rawH.reward,
        rawH.english,
        rawH.narrator,
        h.reward,
        h.narrator,
        h.text,
        h.benefit,
        h.sharh.source,
        h.sharh.explanation,
        h.reference,
        h.collection,
        h.contextLabel,
        h.arabic
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    const metaEl = document.getElementById("indexResultsMeta");
    metaEl.textContent = t("resultsMeta", { shown: filtered.length, total: ALL_HADITHS.length });

    const listEl = document.getElementById("indexHadithList");
    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state">${escapeHTML(t("emptySearch", { q: state.searchQuery }))}</div>`;
      return;
    }

    listEl.innerHTML = filtered.map((h) => renderHadithCard(h, true)).join("");
    wireHadithCardActions(listEl);
  }

  // VIEW 4: Daily Rawatib & Nawafil Tracker
  function computeTrackerStats() {
    let rawatib = 0;
    let fard = 0;
    let totalRakahs = 0;

    DATA.dailyPrayers.forEach((p) => {
      p.units.forEach((u) => {
        if (state.tracker[u.id]) {
          totalRakahs += u.rakahs;
          if (u.kind === "fard") fard += u.rakahs;
          if (u.rawatibCount) rawatib += u.rawatibCount;
        }
      });
    });

    DATA.extraPrayers.forEach((e) => {
      if (state.tracker["extra-" + e.id]) {
        totalRakahs += e.defaultRakahs;
      }
    });

    return { rawatib, fard, totalRakahs };
  }

  function updateTrackerBadges() {
    const { rawatib } = computeTrackerStats();
    document.getElementById("navTrackerBadge").textContent = `${rawatib}/12`;
    document.getElementById("miniRawatibText").textContent = `${rawatib} / 12 ${t("rakahsWord")}`;
    document.getElementById("miniRawatibBar").style.width = `${Math.min(100, (rawatib / 12) * 100)}%`;
  }

  function toggleTrackerItem(key) {
    state.tracker[key] = !state.tracker[key];
    if (!state.tracker[key]) delete state.tracker[key];
    saveJSON(STORAGE_KEYS.tracker, state.tracker);
    updateTrackerBadges();
  }

  function renderTrackerView() {
    const { rawatib, fard, totalRakahs } = computeTrackerStats();
    const rw = t("rakahsWord");
    document.getElementById("trackerRawatibCount").textContent = `${rawatib} / 12 ${rw}`;
    document.getElementById("trackerRawatibBar").style.width = `${Math.min(100, (rawatib / 12) * 100)}%`;
    document.getElementById("trackerRawatibStatus").textContent =
      rawatib >= 12 ? t("trackerGoalDone") : t("trackerGoalLeft", { left: 12 - rawatib });

    document.getElementById("trackerFardCount").textContent = `${fard} / 17 ${rw}`;
    document.getElementById("trackerFardBar").style.width = `${Math.min(100, (fard / 17) * 100)}%`;
    document.getElementById("trackerTotalRakahs").textContent = `${totalRakahs} ${rw}`;
    document.getElementById("trackerDateLabel").textContent = t("trackerDateNote", { date: TODAY_KEY });

    const dailyEl = document.getElementById("trackerDailyList");
    dailyEl.innerHTML = DATA.dailyPrayers
      .map((rawPrayer) => {
        const prayer = getLocalizedPrayer(rawPrayer);
        const rows = rawPrayer.units
          .map((ru) => {
            const u = getLocalizedUnit(ru);
            const checked = Boolean(state.tracker[u.id]);
            return `
              <label class="tracker-row ${checked ? "done" : ""}">
                <span class="tracker-row-left">
                  <input type="checkbox" data-track-key="${u.id}" ${checked ? "checked" : ""} />
                  <span>
                    <span class="tracker-row-title">${escapeHTML(u.label)}</span><br />
                    <span class="tracker-row-sub">${escapeHTML(u.headline)}</span>
                  </span>
                </span>
                <span class="unit-kind-pill kind-${u.kind}">${u.rakahs} ${escapeHTML(rw)}</span>
              </label>
            `;
          })
          .join("");
        return `<div class="tracker-group-title">${escapeHTML(prayer.name)} (${escapeHTML(prayer.subtitle)})</div>${rows}`;
      })
      .join("");

    const extraEl = document.getElementById("trackerExtraList");
    extraEl.innerHTML = DATA.extraPrayers
      .map((rawE) => {
        const e = getLocalizedExtra(rawE);
        const key = "extra-" + e.id;
        const checked = Boolean(state.tracker[key]);
        return `
          <label class="tracker-row ${checked ? "done" : ""}">
            <span class="tracker-row-left">
              <input type="checkbox" data-track-key="${key}" ${checked ? "checked" : ""} />
              <span>
                <span class="tracker-row-title">${escapeHTML(e.name)}</span><br />
                <span class="tracker-row-sub">${escapeHTML(e.rakahsLabel)}</span>
              </span>
            </span>
            <span class="unit-kind-pill kind-nafl">+${e.defaultRakahs}</span>
          </label>
        `;
      })
      .join("");

    document.querySelectorAll("[data-track-key]").forEach((cb) => {
      cb.addEventListener("change", () => {
        toggleTrackerItem(cb.dataset.trackKey);
        renderTrackerView();
      });
    });
  }

  const LIBRARY_BOOKS = [
    {
      href: "duas-of-the-prophets.html",
      kicker: { en: "Supplication", bn: "দোয়া", ur: "دعائیں", hi: "दुआ" },
      title: { en: "Duas of the Prophets", bn: "নবীদের দোয়া", ur: "انبیاء کی دعائیں", hi: "नबियों की दुआएँ" },
      arabic: "أَدْعِيَةُ الْأَنْبِيَاء",
      desc: {
        en: "Supplications of the prophets in ease, danger, grief, and gratitude — with Arabic, transliteration, meaning, and context.",
        bn: "সুখ, বিপদ, শোক ও কৃতজ্ঞতার মুহূর্তে নবীদের দোয়াসমূহ — আরবি, উচ্চারণ, অর্থ ও প্রেক্ষাপটসহ।",
        ur: "آسانی، آزمائش، غم اور شکر کے مواقع پر انبیاء کی دعائیں — عربی، تلفظ، ترجمہ اور پس منظر کے ساتھ۔",
        hi: "सुख, संकट, दुःख और कृतज्ञता के समय नबियों की दुआएँ — अरबी, उच्चारण, अर्थ और संदर्भ सहित।"
      },
      meta: "55 duas · 14 prophets"
    },
    {
      href: "duas-life-milestones.html",
      kicker: { en: "Supplication", bn: "জীবনের দোয়া", ur: "مراحلِ حیات", hi: "जीवन के पड़ाव" },
      title: { en: "Duas for Life Milestones", bn: "জীবনের নানা পর্যায়ের দোয়া", ur: "زندگی کے مراحل کی دعائیں", hi: "जीवन के पड़ावों की दुआएँ" },
      arabic: "أَدْعِيَةُ مَنَازِلِ الْحَيَاة",
      desc: {
        en: "Marriage, pregnancy, a newborn, exams, illness, grief, debt, and travel — authentic words for every turning point.",
        bn: "বিবাহ, গর্ভাবস্থা, নবজাতক, পরীক্ষা, অসুস্থতা, শোক, ঋণ ও সফরের প্রামাণ্য দোয়াসমূহ।",
        ur: "نکاح، ولادت، امتحانات، بیماری، غم، قرض اور سفر کے لیے مسنون دعائیں۔",
        hi: "विवाह, गर्भावस्था, नवजात, परीक्षा, बीमारी, दुःख, क़र्ज़ और यात्रा के लिए प्रामाणिक दुआएँ।"
      },
      meta: "27 duas · 8 situations"
    },
    {
      href: "99-names-of-allah.html",
      kicker: { en: "Asma ul-Husna", bn: "আসমাউল হুসনা", ur: "اسماء الحسنیٰ", hi: "अस्मा-उल-हुस्ना" },
      title: { en: "The 99 Names of Allah", bn: "আল্লাহর ৯৯টি সুন্দর নাম", ur: "اللہ کے 99 نام", hi: "अल्लाह के 99 नाम" },
      arabic: "أَسْمَاءُ اللَّهِ الْحُسْنَى",
      desc: {
        en: "All 99 Beautiful Names of Allah with Arabic, transliteration, meaning, and reflection across ten groups.",
        bn: "আল্লাহর ৯৯টি গুণবাচক নাম — আরবি, উচ্চারণ, অর্থ ও সংক্ষিপ্ত তাৎপর্যসহ।",
        ur: "اللہ کے ننانوے اسماء الحسنیٰ، عربی، تلفظ، معنی اور مختصر تدبر کے ساتھ۔",
        hi: "अल्लाह के सभी 99 सुंदर नाम — अरबी, उच्चारण, अर्थ और संक्षिप्त चिंतन सहित।"
      },
      meta: "99 names · 10 groups"
    },
    {
      href: "juz-amma.html",
      kicker: { en: "Qur'an", bn: "আল-কুরআন", ur: "قرآن مجید", hi: "क़ुरआन" },
      title: { en: "Juz 'Amma (Surahs 78–114)", bn: "জুয আম্মা (সূরা ৭৮–১১৪)", ur: "جزء عمّ (سورتیں 78 تا 114)", hi: "जुज़ अम्मा (सूरतें 78–114)" },
      arabic: "جُزْءُ عَمَّ",
      desc: {
        en: "The complete 30th part of the Qur'an — all 37 short surahs with full Arabic text, translation, key themes, and lessons.",
        bn: "কুরআনের ৩০তম পারা — সূরা নাবা থেকে সূরা নাস পর্যন্ত ৩৭টি সূরার পূর্ণ আরবি, অনুবাদ, মূল বিষয়বস্তু ও শিক্ষা।",
        ur: "تیسواں پارہ مکمل — سورہ نبا سے سورہ ناس تک 37 سورتیں، مکمل عربی متن، ترجمہ اور مضامین کے ساتھ۔",
        hi: "क़ुरआन का संपूर्ण 30वाँ पारा — सभी 37 छोटी सूरतें पूर्ण अरबी पाठ, अनुवाद, मुख्य विषयों और सीख सहित।"
      },
      meta: "37 surahs · full text"
    },
    {
      href: "25-prophets.html",
      kicker: { en: "History", bn: "ইতিহাস", ur: "قصص الانبیاء", hi: "इतिहास" },
      title: { en: "The Twenty-Five Prophets", bn: "কুরআনে বর্ণিত ২৫ জন নবী", ur: "قرآن کے 25 انبیاء", hi: "क़ुरआन के 25 पैग़ंबर" },
      arabic: "خَمْسَةٌ وَعِشْرُونَ نَبِيًّا",
      desc: {
        en: "Every prophet named in the Qur'an from Adam (AS) to Muhammad (ﷺ) — chronological timeline with verses and lessons.",
        bn: "আদম (আ.) থেকে মুহাম্মাদ (ﷺ) পর্যন্ত কুরআনে উল্লেখিত ২৫ নবীর কালানুক্রমিক সংক্ষিপ্ত জীবনী, আয়াত ও শিক্ষা।",
        ur: "آدمؑ سے محمد ﷺ تک قرآن میں مذکور 25 انبیاء کی زمانی ترتیب، قرآنی آیت اور سبق کے ساتھ۔",
        hi: "आदम (अ.) से मुहम्मद (ﷺ) तक क़ुरआन में वर्णित 25 पैग़ंबरों की समयरेखा, आयत और सीख।"
      },
      meta: "25 prophets · timeline"
    },
    {
      href: "quranic-parables.html",
      kicker: { en: "Reflection", bn: "চিন্তা ও উপমা", ur: "امثالِ قرآن", hi: "चिंतन" },
      title: { en: "The Parables of the Qur'an", bn: "কুরআনের উপমাসমূহ (আমসাল)", ur: "قرآنی امثال", hi: "क़ुरआन की मिसालें" },
      arabic: "أَمْثَالُ الْقُرْآن",
      desc: {
        en: "The good tree, the mirage, the spider's house, and the storm at night — 23 Qur'anic parables with imagery and lessons.",
        bn: "উত্তম বৃক্ষ, মরীচিকা, মাকড়সার ঘর ও রাতের ঝড় — কুরআনের ২৩টি অনন্য উপমা ও তা থেকে শিক্ষা।",
        ur: "پاکیزہ درخت، سراب، مکڑی کا جالا اور طوفانی رات — 23 قرآنی امثال، تشریح اور سبق کے ساتھ۔",
        hi: "अच्छा वृक्ष, मृगतृष्णा, मकड़ी का घर और रात का तूफ़ान — क़ुरआन की 23 मिसालें और उनके सबक़।"
      },
      meta: "23 parables · 6 themes"
    },
    {
      href: "topical-verse-index.html",
      kicker: { en: "Verse Index", bn: "আয়াত সূচি", ur: "آیات اشاریہ", hi: "आयत सूची" },
      title: { en: "A Topical Verse Index", bn: "বিষয়ভিত্তিক আয়াত সূচি", ur: "موضوعاتی آیات کا اشاریہ", hi: "विषयवार आयत सूची" },
      arabic: "مَوَاضِيعُ الْقُرْآن",
      desc: {
        en: "Fifty Qur'anic verses on patience, gratitude, provision, mercy, and forgiveness — with transliteration and reflection.",
        bn: "সবর, শোকর, রিজিক, রহমত ও মাগফিরাত — পাঁচটি বিষয়ে ৫০টি নির্বাচিত আয়াত ও সংক্ষিপ্ত ব্যাখ্যা।",
        ur: "صبر، شکر، رزق، رحمت اور مغفرت — پانچ موضوعات پر 50 منتخب آیات مع ترجمہ و تدبر۔",
        hi: "सब्र, शुक्र, रिज़्क़, रहमत और मग़फ़िरत — पाँच विषयों पर 50 चुनिंदा आयतें और चिंतन।"
      },
      meta: "50 verses · 5 themes"
    }
  ];

  // VIEW 5: Study Library Hub
  function renderLibraryHub() {
    const grid = document.getElementById("libraryHubGrid");
    if (!grid) return;
    const l = state.lang;
    grid.innerHTML = LIBRARY_BOOKS.map(
      (b) => `
      <article class="lib-hub-card">
        <a href="${escapeHTML(b.href)}">
          <div class="lib-hub-kicker">${escapeHTML(b.kicker[l] || b.kicker.en)}</div>
          <h3>${escapeHTML(b.title[l] || b.title.en)}</h3>
          <div class="lib-hub-ar" lang="ar" dir="rtl">${escapeHTML(b.arabic)}</div>
          <p>${escapeHTML(b.desc[l] || b.desc.en)}</p>
          <div class="lib-hub-meta">
            <span>${escapeHTML(b.meta)}</span>
            <span>${escapeHTML(t("libraryOpenBtn"))}</span>
          </div>
        </a>
      </article>`
    ).join("");
  }

  // VIEW 6: Top 10 Websites Benchmark
  function renderBenchmarks() {
    const grid = document.getElementById("benchmarkGrid");
    grid.innerHTML = DATA.top10Benchmarks
      .map(
        (site) => `
      <article class="benchmark-card">
        <div class="benchmark-top">
          <h3><a class="source-link" href="${escapeHTML(site.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(site.name)}</a></h3>
          <span class="benchmark-rank">${escapeHTML(site.rank)}</span>
        </div>
        <div class="benchmark-focus">${escapeHTML(site.focus)}</div>
        <p>${escapeHTML(site.strength)}</p>
        <div class="benchmark-adopted"><strong>${escapeHTML(t("appliedHere"))}</strong> ${escapeHTML(site.adopted)}</div>
      </article>`
      )
      .join("");
  }

  // Bookmarks Drawer
  function updateBookmarkBadge() {
    document.getElementById("bookmarkCount").textContent = String(state.bookmarks.length);
  }

  function renderBookmarksDrawer() {
    const listEl = document.getElementById("bookmarksList");
    const savedItems = ALL_HADITHS.filter((h) => state.bookmarks.includes(h.id));
    if (!savedItems.length) {
      listEl.innerHTML = `<div class="empty-state">${escapeHTML(t("drawerEmpty"))}</div>`;
      return;
    }
    listEl.innerHTML = savedItems.map((h) => renderHadithCard(h, true)).join("");
    wireHadithCardActions(listEl);
    listEl.querySelectorAll(".save-hadith-btn").forEach((btn) => {
      btn.addEventListener("click", () => renderBookmarksDrawer());
    });
  }

  // Initialization
  function init() {
    document.getElementById("totalHadithCount").textContent = String(ALL_HADITHS.length);

    const savedTheme = loadJSON(STORAGE_KEYS.theme, "light");
    applyTheme(savedTheme);
    applyArabicVisibility();
    updateBookmarkBadge();

    // Language selector
    const langSelect = document.getElementById("langSelect");
    langSelect.addEventListener("change", (e) => {
      applyLanguage(e.target.value);
    });

    // Navigation buttons
    document.querySelectorAll(".nav-pill").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    document.getElementById("brandHome").addEventListener("click", (e) => {
      e.preventDefault();
      switchView("daily");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const jumpLib = document.getElementById("jumpLibraryMetric");
    if (jumpLib) {
      jumpLib.addEventListener("click", () => {
        switchView("library");
        document.getElementById("view-library").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    // Header toggles
    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });

    document.getElementById("toggleArabicBtn").addEventListener("click", () => {
      state.showArabic = !state.showArabic;
      applyArabicVisibility();
      showToast(state.showArabic ? t("toastArabicShown") : t("toastArabicHidden"));
    });

    const drawer = document.getElementById("bookmarksDrawer");
    document.getElementById("bookmarksBtn").addEventListener("click", () => {
      renderBookmarksDrawer();
      drawer.hidden = false;
    });
    document.getElementById("closeDrawerBtn").addEventListener("click", () => {
      drawer.hidden = true;
    });
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) drawer.hidden = true;
    });

    // Hero search jumps into Search Index smoothly
    const heroSearch = document.getElementById("heroSearchInput");
    const indexSearch = document.getElementById("indexSearchInput");
    heroSearch.addEventListener("input", () => {
      state.searchQuery = heroSearch.value;
      indexSearch.value = heroSearch.value;
      if (heroSearch.value.trim().length > 0 && state.activeView !== "search") {
        switchView("search");
      } else if (state.activeView === "search") {
        renderSearchIndex();
      }
    });

    indexSearch.addEventListener("input", () => {
      state.searchQuery = indexSearch.value;
      heroSearch.value = indexSearch.value;
      renderSearchIndex();
    });

    document.getElementById("indexCollectionFilter").addEventListener("change", (e) => {
      state.collectionFilter = e.target.value;
      renderSearchIndex();
    });
    document.getElementById("indexGradeFilter").addEventListener("change", (e) => {
      state.gradeFilter = e.target.value;
      renderSearchIndex();
    });
    document.getElementById("indexTypeFilter").addEventListener("change", (e) => {
      state.typeFilter = e.target.value;
      renderSearchIndex();
    });

    document.getElementById("arabicSizeRange").addEventListener("input", (e) => {
      document.documentElement.style.setProperty("--arabic-size", e.target.value + "px");
    });

    // Extra category filters
    document.querySelectorAll("[data-extra-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeExtraCategory = btn.dataset.extraCat;
        renderExtraView();
      });
    });

    // Tracker reset
    document.getElementById("resetTrackerBtn").addEventListener("click", () => {
      state.tracker = {};
      saveJSON(STORAGE_KEYS.tracker, state.tracker);
      updateTrackerBadges();
      renderTrackerView();
      showToast(t("toastTrackerReset"));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.hidden) {
        drawer.hidden = true;
      }
    });

    // Apply initial language (triggers initial renders)
    applyLanguage(state.lang);
    if (window.location.hash === "#library") {
      switchView("library");
    }
    setInterval(renderCycleWidget, 60000);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
