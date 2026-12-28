(function () {
  "use strict";

  const DATA = window.SALAH_DATA;
  const PORTAL = window.PORTAL_DATA || { featuredNames: [], quickIndex: [] };
  const I18N = window.SALAH_I18N;
  const SHARH_EN = window.SALAH_SHARH_EN;
  const localePendingLoads = {};
  window.HADEETHENC_LANG = window.HADEETHENC_LANG || {};
  const hePendingLoads = {};

  function getLocalePack() {
    if (state.lang === "bn") return window.SALAH_LOCALE_BN || null;
    if (state.lang === "ur") return window.SALAH_LOCALE_UR || null;
    if (state.lang === "hi") return window.SALAH_LOCALE_HI || null;
    return null;
  }

  function loadSalahLocaleBundle(lang) {
    if (lang === "en") return Promise.resolve(null);
    const globalKey = lang === "bn" ? "SALAH_LOCALE_BN" : lang === "ur" ? "SALAH_LOCALE_UR" : lang === "hi" ? "SALAH_LOCALE_HI" : null;
    if (!globalKey) return Promise.resolve(null);
    if (window[globalKey]) return Promise.resolve(window[globalKey]);
    if (localePendingLoads[lang]) return localePendingLoads[lang];
    localePendingLoads[lang] = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `data/translations_${lang}.js`;
      s.async = true;
      s.onload = () => resolve(window[globalKey] || null);
      s.onerror = () => reject(new Error(`Failed to load data/translations_${lang}.js`));
      document.head.appendChild(s);
    });
    return localePendingLoads[lang];
  }

  const HE_UI = {
    en: {
      missingTitle: "Official explanation not yet published on HadeethEnc.com",
      missingBody: "Only the official translation is currently published on HadeethEnc.com for this language. Per HadeethEnc terms, we do not auto-translate missing explanations. Switch to English, Bangla, or Urdu to read the full scholarly explanation.",
      reportNote: "Verbatim text and explanation published free of charge. Report any textual error to"
    },
    bn: {
      missingTitle: "এই ভাষায় HadeethEnc.com-এ এখনো ব্যাখ্যা প্রকাশিত হয়নি",
      missingBody: "এই ভাষায় বর্তমানে কেবল হাদিসের অনুবাদ প্রকাশিত আছে। HadeethEnc-এর নীতিমালা অনুযায়ী অনুপস্থিত ব্যাখ্যা স্বয়ংক্রিয়ভাবে অনুবাদ করা হয়নি। পূর্ণ ব্যাখ্যা পড়তে ইংরেজি, বাংলা বা উর্দু নির্বাচন করুন।",
      reportNote: "মূল প্রকাশিত পাঠ অনুযায়ী সম্পূর্ণ ও বিনামূল্যে প্রদর্শিত। কোনো ত্রুটি চোখে পড়লে জানান:"
    },
    ur: {
      missingTitle: "اس زبان میں HadeethEnc.com پر تشریح ابھی شائع نہیں ہوئی",
      missingBody: "اس زبان میں فی الحال صرف حدیث کا ترجمہ شائع ہے۔ HadeethEnc کے اصولوں کے مطابق غیر شائع شدہ تشریح کا خودکار ترجمہ شامل نہیں کیا گیا۔ مکمل تشریح کے لیے اردو، انگریزی یا بنگلہ منتخب کریں۔",
      reportNote: "اصل شائع شدہ متن کے مطابق مکمل اور مفت پیش کیا گیا ہے۔ کسی بھی غلطی کی اطلاع دیں:"
    },
    hi: {
      missingTitle: "आधिकारिक हिंदी व्याख्या अभी HadeethEnc.com पर प्रकाशित नहीं है",
      missingBody: "इस हदीस का केवल आधिकारिक हिंदी अनुवाद वर्तमान में HadeethEnc.com पर प्रकाशित है। HadeethEnc की शर्तों के अनुसार अनुपलब्ध व्याख्या का स्वचालित अनुवाद नहीं जोड़ा गया है। पूर्ण HadeethEnc व्याख्या पढ़ने के लिए ऊपर English, বাংলা या اردو चुनें।",
      reportNote: "मूल प्रकाशित पाठ के अनुसार पूर्ण और निःशुल्क प्रस्तुत। किसी त्रुटि की सूचना दें:"
    }
  };

  function formatVerbatimHTML(str) {
    return escapeHTML(str).replace(/\r?\n/g, "<br />");
  }

  function loadHadeethEncBundle(lang) {
    if (window.HADEETHENC_LANG[lang]) return Promise.resolve(window.HADEETHENC_LANG[lang]);
    if (hePendingLoads[lang]) return hePendingLoads[lang];
    hePendingLoads[lang] = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `data/hadeethenc/${lang}.js`;
      s.async = true;
      s.onload = () => {
        if (window.HADEETHENC_LANG[lang]) resolve(window.HADEETHENC_LANG[lang]);
        else reject(new Error(`Missing window.HADEETHENC_LANG["${lang}"]`));
      };
      s.onerror = () => reject(new Error(`Failed to load data/hadeethenc/${lang}.js`));
      document.head.appendChild(s);
    });
    return hePendingLoads[lang];
  }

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

  const isValidSalahLang = (code) => I18N.languages.some((l) => l.code === code);
  if (!isValidSalahLang(state.lang)) state.lang = "en";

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

  function getLocalizedPrayer(prayer) {
    const lp = getLocalePack();
    const ov = lp && lp.dailyPrayers && lp.dailyPrayers[prayer.id];
    return ov ? { ...prayer, ...ov } : prayer;
  }

  function getLocalizedUnit(unit) {
    const lp = getLocalePack();
    const ov = lp && lp.units && lp.units[unit.id];
    const uiPack = I18N.ui[state.lang] || I18N.ui.en;
    const kindLabel = (uiPack.kindLabels && uiPack.kindLabels[unit.kind]) || unit.kindLabel;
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

    const heBundle = window.HADEETHENC_LANG && window.HADEETHENC_LANG[state.lang];
    const heEntry = heBundle && heBundle.entries && canonicalKey ? heBundle.entries[canonicalKey] : null;
    const isHadeethEnc = Boolean(heEntry && heEntry.available);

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

    if (isHadeethEnc) {
      return {
        ...hadith,
        canonicalKey,
        contextLabel,
        isHadeethEnc: true,
        heAttribution: heEntry.attribution || "",
        heGrade: heEntry.grade || "",
        reward: (loc && loc.reward) || hadith.reward,
        narrator: (loc && loc.narrator) || hadith.narrator,
        text: heEntry.hadeeth || (loc && loc.english) || hadith.english,
        benefit: (loc && loc.benefit) || hadith.benefit,
        sharh: {
          isHadeethEnc: true,
          hasExplanation: Boolean(heEntry.hasExplanation),
          source: "Source: HadeethEnc.com",
          explanation: heEntry.hasExplanation ? heEntry.explanation : "",
          points: heEntry.hasExplanation && Array.isArray(heEntry.hints) ? heEntry.hints : [],
          wordsMeanings: Array.isArray(heEntry.wordsMeanings) ? heEntry.wordsMeanings : [],
          hadeethEncUrl: heEntry.url || "https://hadeethenc.com"
        }
      };
    }

    return {
      ...hadith,
      canonicalKey,
      contextLabel,
      isHadeethEnc: false,
      reward: (loc && loc.reward) || hadith.reward,
      narrator: (loc && loc.narrator) || hadith.narrator,
      text: (loc && loc.english) || hadith.english,
      benefit: (loc && loc.benefit) || hadith.benefit,
      sharh: {
        isHadeethEnc: false,
        hasExplanation: Boolean((loc && loc.sharhText) || (enSharh && enSharh.explanation)),
        source: (loc && loc.sharhSource) || (enSharh && enSharh.source) || "",
        explanation: (loc && loc.sharhText) || (enSharh && enSharh.explanation) || "",
        points: (loc && loc.sharhPoints) || (enSharh && enSharh.points) || [],
        wordsMeanings: [],
        hadeethEncUrl: ""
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

  function rerenderActiveViews() {
    renderCycleWidget();
    updateTrackerBadges();
    if (state.activeView === "daily") renderDailyView();
    if (state.activeView === "extra") renderExtraView();
    if (state.activeView === "search") renderSearchIndex();
    if (state.activeView === "tracker") renderTrackerView();
    if (state.activeView === "benchmark") renderBenchmarks();
    const drawer = document.getElementById("bookmarksDrawer");
    if (drawer && !drawer.hidden) renderBookmarksDrawer();
  }

  // Language & Theme Application
  function applyLanguage(langCode) {
    if (!I18N.languages.some((l) => l.code === langCode)) langCode = "en";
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

    // Render immediately, then refresh once lazy-loaded locale + HadeethEnc bundles arrive
    rerenderActiveViews();
    const loads = [];
    if (["bn", "ur", "hi"].includes(langCode) && !getLocalePack()) {
      loads.push(loadSalahLocaleBundle(langCode).catch(() => null));
    }
    if (!window.HADEETHENC_LANG[langCode]) {
      loads.push(loadHadeethEncBundle(langCode).catch(() => null));
    }
    if (loads.length) {
      Promise.all(loads).then(() => {
        if (state.lang === langCode) rerenderActiveViews();
      });
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    saveJSON(STORAGE_KEYS.theme, theme);
  }

  function applyArabicVisibility() {
    document.body.classList.toggle("hide-arabic", !state.showArabic);
    const btn = document.getElementById("toggleArabicBtn");
    if (btn) btn.setAttribute("aria-pressed", String(state.showArabic));
    saveJSON(STORAGE_KEYS.arabic, state.showArabic);
  }

  // Navigation inside the Salah Workbench
  function switchView(viewName, scrollToWorkbench) {
    state.activeView = viewName;
    document.querySelectorAll(".wb-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    document.querySelectorAll(".view-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === "view-" + viewName);
    });

    if (viewName === "daily") renderDailyView();
    if (viewName === "extra") renderExtraView();
    if (viewName === "search") renderSearchIndex();
    if (viewName === "tracker") renderTrackerView();
    if (viewName === "benchmark") renderBenchmarks();

    if (scrollToWorkbench) {
      const wb = document.getElementById("salah-workbench");
      if (wb && wb.scrollIntoView) wb.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // 24-Hour Local Prayer Times & Qibla Widget
  let ptWired = false;
  function wirePrayerTimeControls() {
    if (ptWired || !window.MIZAN_PRAYER_TIMES) return;
    ptWired = true;
    const PT = window.MIZAN_PRAYER_TIMES;
    const citySel = document.getElementById("ptCitySelect");
    const asrSel = document.getElementById("ptAsrSelect");
    const gpsBtn = document.getElementById("ptGpsBtn");
    const curLoc = PT.loadLocation();

    if (citySel) {
      const opts = PT.PRESET_CITIES.map(
        (c) => `<option value="${escapeHTML(c.id)}" ${curLoc.id === c.id ? "selected" : ""}>${escapeHTML(c.name)}</option>`
      ).join("");
      const customOpt = curLoc.id === "gps" ? `<option value="gps" selected>${escapeHTML(curLoc.name)}</option>` : "";
      citySel.innerHTML = customOpt + opts;
      citySel.addEventListener("change", () => {
        const picked = PT.PRESET_CITIES.find((c) => c.id === citySel.value);
        if (picked) {
          PT.saveLocation({ ...picked, asr: asrSel ? asrSel.value : picked.asr });
          renderCycleWidget();
        }
      });
    }

    if (asrSel) {
      asrSel.value = curLoc.asr || "hanafi";
      asrSel.addEventListener("change", () => {
        const next = { ...PT.loadLocation(), asr: asrSel.value };
        PT.saveLocation(next);
        renderCycleWidget();
      });
    }

    if (gpsBtn) {
      gpsBtn.addEventListener("click", () => {
        if (!navigator.geolocation) {
          showToast("Location unavailable on this device");
          return;
        }
        gpsBtn.disabled = true;
        gpsBtn.textContent = "...";
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            gpsBtn.disabled = false;
            gpsBtn.textContent = "GPS";
            const cur = PT.loadLocation();
            const locObj = {
              id: "gps",
              name: `My Location (${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°)`,
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
              method: cur.method || "mwl",
              asr: asrSel ? asrSel.value : cur.asr || "standard"
            };
            PT.saveLocation(locObj);
            if (citySel) {
              const existing = citySel.querySelector('option[value="gps"]');
              if (existing) existing.remove();
              citySel.insertAdjacentHTML("afterbegin", `<option value="gps" selected>${escapeHTML(locObj.name)}</option>`);
              citySel.value = "gps";
            }
            renderCycleWidget();
            showToast("Prayer times updated to your location");
          },
          () => {
            gpsBtn.disabled = false;
            gpsBtn.textContent = "GPS";
            showToast("Select a city from the list instead");
          },
          { timeout: 8000 }
        );
      });
    }
  }

  function renderCycleWidget() {
    wirePrayerTimeControls();
    const now = new Date();
    const clockEl = document.getElementById("liveClock");
    if (clockEl) clockEl.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const hijriEl = document.getElementById("hijriDateBadge");
    if (hijriEl && typeof window.MIZAN_HIJRI_DATE === "function") {
      hijriEl.textContent = window.MIZAN_HIJRI_DATE(now);
    }

    const lp = getLocalePack();
    const getWinLabel = (id, fallback) => (lp && lp.cycleNames && lp.cycleNames[id]) || fallback;

    const strip = document.getElementById("cycleStrip");
    if (window.MIZAN_PRAYER_TIMES) {
      const snap = window.MIZAN_PRAYER_TIMES.getSnapshot(now);
      const nextVal = document.getElementById("ptNextVal");
      const qiblaDeg = document.getElementById("ptQiblaDeg");
      const qiblaArrow = document.getElementById("qiblaArrowGroup");

      document.getElementById("currentWindowTitle").textContent = `${t("cycleCurrent")}: ${getWinLabel(snap.currentWindow.id, snap.currentWindow.label)}`;
      document.getElementById("currentWindowDesc").textContent = `${snap.loc.name} · Sunrise ${snap.formatted.sunrise} · Last Third ${snap.formatted.tahajjud}`;
      if (nextVal) nextVal.textContent = `${snap.nextPrayer.label} · ${snap.nextPrayer.timeFormatted} (in ${snap.nextPrayer.countdown})`;
      if (qiblaDeg) qiblaDeg.textContent = `${snap.qibla.degrees}° ${snap.qibla.compass}`;
      if (qiblaArrow) qiblaArrow.setAttribute("transform", `rotate(${snap.qibla.degrees} 22 22)`);

      const nodes = [
        { id: "fajr", label: getWinLabel("fajr", "Fajr"), time: snap.formatted.fajr, view: "daily", target: "fajr" },
        { id: "ishraq", label: getWinLabel("ishraq", "Ishraq"), time: snap.formatted.ishraq, view: "extra", target: "ishraq" },
        { id: "duha", label: getWinLabel("duha", "Duha"), time: snap.formatted.duha, view: "extra", target: "duha" },
        { id: "zuhr", label: getWinLabel("zuhr", "Zuhr"), time: snap.formatted.zuhr, view: "daily", target: "zuhr" },
        { id: "asr", label: getWinLabel("asr", "Asr"), time: snap.formatted.asr, view: "daily", target: "asr" },
        { id: "maghrib", label: getWinLabel("maghrib", "Maghrib"), time: snap.formatted.maghrib, view: "daily", target: "maghrib" },
        { id: "isha", label: getWinLabel("isha", "Isha"), time: snap.formatted.isha, view: "daily", target: "isha" },
        { id: "tahajjud", label: getWinLabel("tahajjud", "Tahajjud"), time: snap.formatted.tahajjud, view: "extra", target: "tahajjud" }
      ];

      strip.innerHTML = nodes
        .map(
          (w) => `
        <button type="button" class="cycle-node ${w.id === snap.currentWindow.id ? "now" : ""}"
          data-target-view="${w.view}" data-target-id="${w.target}">
          <span class="cycle-node-name">${escapeHTML(w.label)}</span>
          <span class="cycle-node-time">${escapeHTML(w.time)}</span>
        </button>`
        )
        .join("");
    } else {
      const hourDecimal = now.getHours() + now.getMinutes() / 60;
      let currentWindow = DATA.cycleWindows[DATA.cycleWindows.length - 1];
      for (const w of DATA.cycleWindows) {
        if (hourDecimal >= w.startHour && hourDecimal < w.endHour) {
          currentWindow = w;
          break;
        }
      }
      if (hourDecimal < 3) currentWindow = DATA.cycleWindows[DATA.cycleWindows.length - 1];
      document.getElementById("currentWindowTitle").textContent = `${t("cycleCurrent")}: ${getWinLabel(currentWindow.id, currentWindow.label)}`;
      document.getElementById("currentWindowDesc").textContent = t("cycleHint", { time: currentWindow.time });
      strip.innerHTML = DATA.cycleWindows
        .map(
          (w) => `
        <button type="button" class="cycle-node ${w.id === currentWindow.id ? "now" : ""}"
          data-target-view="${w.targetView}" data-target-id="${w.targetId}">
          <span class="cycle-node-name">${escapeHTML(getWinLabel(w.id, w.label))}</span>
          <span class="cycle-node-time">${escapeHTML(w.time)}</span>
        </button>`
        )
        .join("");
    }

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
            <button type="button" class="small-action-btn share-hadith-btn" data-id="${escapeHTML(h.id)}">Share Card</button>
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
        <p class="hadith-english">${h.isHadeethEnc ? formatVerbatimHTML(h.text) : `&ldquo;${escapeHTML(h.text)}&rdquo;`}</p>
        <div class="hadith-benefit">
          <strong>${escapeHTML(t("keyVirtue"))}</strong> ${escapeHTML(h.benefit)}
        </div>

        ${
          h.sharh.hasExplanation || h.sharh.isHadeethEnc
            ? `
          <div class="sharh-section">
            <button type="button" class="sharh-toggle-btn" data-sharh-id="${escapeHTML(h.id)}" aria-expanded="${isSharhOpen}" aria-controls="${escapeHTML(sharhDomId)}">
              <span class="sharh-toggle-left">
                <span class="sharh-toggle-title">${escapeHTML(
                  h.sharh.isHadeethEnc && !h.sharh.hasExplanation
                    ? (HE_UI[state.lang] || HE_UI.en).missingTitle
                    : isSharhOpen
                    ? t("sharhToggleClose")
                    : t("sharhToggleOpen")
                )}</span>
                <span class="sharh-toggle-preview">${escapeHTML(h.sharh.source)}</span>
              </span>
              <span class="sharh-chevron" aria-hidden="true">&#9662;</span>
            </button>
            <div class="sharh-panel" id="${escapeHTML(sharhDomId)}" ${isSharhOpen ? "" : "hidden"}>
              <div class="sharh-panel-head">
                <span class="sharh-panel-title">${escapeHTML(t("sharhTitle"))}</span>
                <span class="sharh-source-badge">${
                  h.sharh.isHadeethEnc
                    ? `Source: <a class="source-link" href="${escapeHTML(h.sharh.hadeethEncUrl)}" target="_blank" rel="noopener noreferrer">HadeethEnc.com</a>`
                    : `${escapeHTML(t("sharhSourceLabel"))} ${escapeHTML(h.sharh.source)}`
                }</span>
              </div>
              ${
                h.sharh.hasExplanation
                  ? `
                <p class="sharh-text">${h.sharh.isHadeethEnc ? formatVerbatimHTML(h.sharh.explanation) : escapeHTML(h.sharh.explanation)}</p>
                ${
                  h.sharh.wordsMeanings && h.sharh.wordsMeanings.length
                    ? `
                  <ul class="sharh-points">
                    ${h.sharh.wordsMeanings.map((wm) => `<li><strong>${escapeHTML(wm.word)}:</strong> ${escapeHTML(wm.meaning)}</li>`).join("")}
                  </ul>
                `
                    : ""
                }
                ${
                  h.sharh.points && h.sharh.points.length
                    ? `
                  <p class="sharh-points-label">${escapeHTML(t("sharhTakeaways"))}</p>
                  <ul class="sharh-points">
                    ${h.sharh.points.map((pt) => `<li>${formatVerbatimHTML(pt)}</li>`).join("")}
                  </ul>
                `
                    : ""
                }
              `
                  : `<p class="he-missing-note">${escapeHTML((HE_UI[state.lang] || HE_UI.en).missingBody)}</p>`
              }
              ${
                h.sharh.isHadeethEnc
                  ? `
                <p class="sharh-attribution-foot">
                  <strong>Source: <a class="source-link" href="${escapeHTML(h.sharh.hadeethEncUrl)}" target="_blank" rel="noopener noreferrer">HadeethEnc.com</a></strong>${
                    h.heAttribution ? ` · ${escapeHTML(h.heAttribution)}${h.heGrade ? ` (${escapeHTML(h.heGrade)})` : ""}` : ""
                  }. ${escapeHTML((HE_UI[state.lang] || HE_UI.en).reportNote)} <a class="source-link" href="mailto:admin@islamhouse.com">admin@islamhouse.com</a>.
                </p>
              `
                  : ""
              }
            </div>
          </div>
        `
            : ""
        }

        <div class="hadith-footer">
          <span>${escapeHTML(t("sourceLabel"))} <strong>${escapeHTML(h.reference)}</strong>${
            h.isHadeethEnc
              ? ` · <span class="he-source-inline">Source: <a class="source-link" href="${escapeHTML(h.sharh.hadeethEncUrl)}" target="_blank" rel="noopener noreferrer">HadeethEnc.com</a></span>`
              : ""
          }</span>
          <span class="footer-verify-links">
            <a class="source-link" href="${escapeHTML(h.sunnahUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t("verifySunnah"))} &rarr;</a>
            ${
              h.sharh.hadeethEncUrl
                ? `<a class="source-link" href="${escapeHTML(h.sharh.hadeethEncUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t("verifyHadeethEnc"))} &rarr;</a>`
                : ""
            }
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
        const raw = ALL_HADITHS.find((item) => item.id === id);
        const h = raw ? getLocalizedHadith(raw) : null;
        const titleEl = btn.querySelector(".sharh-toggle-title");
        if (titleEl && !(h && h.sharh.isHadeethEnc && !h.sharh.hasExplanation)) {
          titleEl.textContent = nextOpen ? t("sharhToggleClose") : t("sharhToggleOpen");
        }
        const panel = document.getElementById(btn.getAttribute("aria-controls"));
        if (panel) panel.hidden = !nextOpen;
      });
    });

    container.querySelectorAll(".share-hadith-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!window.MIZAN_SHARE_CARD) return;
        const raw = ALL_HADITHS.find((item) => item.id === btn.dataset.id);
        if (!raw) return;
        const h = getLocalizedHadith(raw);
        const src = h.isHadeethEnc ? `${h.reference} · Source: HadeethEnc.com` : `${h.reference} (${h.grade})`;
        window.MIZAN_SHARE_CARD.open({
          kicker: h.contextLabel || "Authentic Hadith",
          title: h.reward,
          arabic: h.arabic,
          body: h.text,
          source: src,
          dir: state.lang === "ur" ? "rtl" : "ltr"
        });
      });
    });

    container.querySelectorAll(".copy-hadith-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const raw = ALL_HADITHS.find((item) => item.id === btn.dataset.id);
        if (!raw) return;
        const h = getLocalizedHadith(raw);
        const sharhBlock = h.sharh.hasExplanation
          ? `\n\n[${t("sharhTitle")}: ${h.sharh.source}]\n${h.sharh.explanation}`
          : "";
        const sourceLine = h.isHadeethEnc ? `\nSource: HadeethEnc.com (${h.sharh.hadeethEncUrl})` : "";
        const text = `${h.arabic}\n\n"${h.text}"\n- ${h.narrator} (${h.reference}, ${h.grade})${sharhBlock}${sourceLine}\n${h.sunnahUrl}`;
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
          <h4>${escapeHTML(prayer.name)}: ${escapeHTML(unit.label)}</h4>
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

  // Daily Name of Allah Spotlight
  function getTodaySpotlightName() {
    if (!PORTAL.featuredNames || !PORTAL.featuredNames.length) return null;
    const now = new Date();
    const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    return PORTAL.featuredNames[dayOfYear % PORTAL.featuredNames.length];
  }

  function renderDailySpotlight() {
    const item = getTodaySpotlightName();
    if (!item) return;
    const link = document.getElementById("dailySpotlight");
    if (link) link.setAttribute("href", item.href);
    const nameEl = document.getElementById("spotlightTranslit");
    if (nameEl) nameEl.textContent = `${item.translit}: ${item.meaning} (#${item.num})`;
    const arEl = document.getElementById("spotlightArabic");
    if (arEl) arEl.textContent = item.arabic;
  }

  // Always-Visible 8-Collection Bento Portal Grid
  function renderPortalBento() {
    const grid = document.getElementById("portalBentoGrid");
    if (!grid) return;
    const l = state.lang;
    const spot = getTodaySpotlightName();

    const bentoCards = [
      {
        wide: true,
        accent: "featured-emerald",
        kicker: { en: "Salah & Authentic Hadith", bn: "নামাজ ও সহিহ হাদিস", ur: "نماز اور مستند احادیث", hi: "नमाज़ व सहीह हदीस" },
        title: { en: "Every Rak'ah Mapped to Hadith & Classical Sharh", bn: "প্রতিটি রাকাতের সহিহ হাদিস ও প্রামাণ্য শরাহ", ur: "ہر رکعت کی مستند احادیث اور معتبر شرح", hi: "हर रकात की सहीह हदीस व प्रामाणिक शरह" },
        arabic: "مِيزَانُ الصَّلَاة",
        desc: {
          en: "Interactive sequence of every Sunnah, Fard, Nafl, and Witr unit across all 5 daily prayers and 10 extra prayers, with verified commentary in 4 languages and a 12-Rawatib tracker.",
          bn: "পাঁচ ওয়াক্তের প্রতিটি সুন্নাত, ফরজ ও নফল এবং দুহা-তাহাজ্জুদসহ ১০টি অতিরিক্ত নামাজের রাকাতভিত্তিক বিশ্লেষণ, ৪ ভাষায় প্রামাণ্য শরাহ ও ১২ রাওয়াতিব ট্র্যাকার।",
          ur: "پانچ وقت کی ہر سنت، فرض و نفل اور چاشت و تہجد سمیت 10 نوافل کی رکعت وار تفصیل، 4 زبانوں میں مستند شرح اور 12 رواتب ٹریکر۔",
          hi: "पाँच वक़्त की हर सुन्नत, फ़र्ज़ व नफ़्ल तथा दुहा-तहज्जुद सहित 10 नवाफ़िल का रकात-वार विवरण, 4 भाषाओं में शरह और 12 रवातिब ट्रैकर।"
        },
        count: "5 Wakt · 10 Nawafil · 61 Citations",
        ctaHref: "#salah-workbench",
        ctaAction: "daily",
        pills: [
          { label: "Fajr", jumpWakt: "fajr" },
          { label: "Zuhr", jumpWakt: "zuhr" },
          { label: "Asr", jumpWakt: "asr" },
          { label: "Maghrib", jumpWakt: "maghrib" },
          { label: "Isha & Witr", jumpWakt: "isha" },
          { label: "Duha", jumpExtra: "duha" },
          { label: "Tahajjud", jumpExtra: "tahajjud" },
          { label: "12 Rawatib Tracker", jumpView: "tracker" }
        ]
      },
      {
        wide: true,
        accent: "featured-gold",
        kicker: { en: "Al-Qur'an · 30th Part", bn: "আল-কুরআন · ৩০তম পারা", ur: "قرآن مجید · تیسواں پارہ", hi: "क़ुरआन · 30वाँ पारा" },
        title: { en: "Juz 'Amma: All 37 Short Surahs", bn: "জুয আম্মা: সম্পূর্ণ ৩৭টি সূরা", ur: "جزء عمّ: مکمل 37 سورتیں", hi: "जुज़ अम्मा: सभी 37 छोटी सूरतें" },
        arabic: "جُزْءُ عَمَّ",
        desc: {
          en: "Surahs 78 through 114 with complete Arabic script, Sahih International translation, key themes, and a reflection lesson for every surah.",
          bn: "সূরা নাবা (৭৮) থেকে সূরা নাস (১১৪) পর্যন্ত পূর্ণ আরবি, অনুবাদ, মূল বিষয়বস্তু ও প্রতিটি সূরার শিক্ষা।",
          ur: "سورہ نبا (78) سے سورہ ناس (114) تک مکمل عربی متن، ترجمہ، اہم مضامین اور ہر سورت کا سبق۔",
          hi: "सूरह नबा (78) से सूरह नास (114) तक पूर्ण अरबी पाठ, अनुवाद, मुख्य विषय और हर सूरत का सबक़।"
        },
        count: "37 Surahs · Full Arabic & Translation",
        ctaHref: "juz-amma.html",
        pills: [
          { label: "An-Naba", href: "juz-amma.html#s78" },
          { label: "Ad-Duha", href: "juz-amma.html#s93" },
          { label: "Ash-Sharh", href: "juz-amma.html#s94" },
          { label: "Al-Qadr", href: "juz-amma.html#s97" },
          { label: "Al-Asr", href: "juz-amma.html#s103" },
          { label: "Al-Ikhlas", href: "juz-amma.html#s112" },
          { label: "Al-Falaq & An-Nas", href: "juz-amma.html#s113" }
        ]
      },
      {
        kicker: { en: "Qur'anic Supplications", bn: "নবীদের দোয়া", ur: "قرآنی دعائیں", hi: "क़ुरआनी दुआएँ" },
        title: { en: "Duas of the Prophets", bn: "নবীদের ৫৫টি প্রামাণ্য দোয়া", ur: "انبیاء کی 55 دعائیں", hi: "नबियों की 55 दुआएँ" },
        arabic: "أَدْعِيَةُ الْأَنْبِيَاء",
        desc: {
          en: "The supplications of 14 prophets in hardship, repentance, gratitude, and fear, with transliteration and context.",
          bn: "বিপদ, তাওবা, কৃতজ্ঞতা ও আশায় ১৪ জন নবীর দোয়া: আরবি, উচ্চারণ ও প্রেক্ষাপটসহ।",
          ur: "آزمائش، توبہ، شکر اور خوف میں 14 انبیاء کی دعائیں مع تلفظ و پس منظر۔",
          hi: "संकट, तौबा, कृतज्ञता और आशा में 14 पैग़ंबरों की दुआएँ उच्चारण व संदर्भ सहित।"
        },
        count: "55 Duas · 14 Prophets",
        ctaHref: "duas-of-the-prophets.html",
        pills: [
          { label: "Adam (7:23)", href: "duas-of-the-prophets.html#adam" },
          { label: "Ibrahim", href: "duas-of-the-prophets.html#ibrahim" },
          { label: "Musa", href: "duas-of-the-prophets.html#musa" },
          { label: "Yunus (21:87)", href: "duas-of-the-prophets.html#yunus" },
          { label: "Ayyub", href: "duas-of-the-prophets.html#ayyub" }
        ]
      },
      {
        kicker: { en: "Everyday Turning Points", bn: "জীবনের নানা পর্যায়", ur: "مراحلِ حیات", hi: "जीवन के पड़ाव" },
        title: { en: "Duas for Life Milestones", bn: "জীবনের ৮টি পর্যায়ের দোয়া", ur: "زندگی کے مراحل کی دعائیں", hi: "जीवन के पड़ावों की दुआएँ" },
        arabic: "أَدْعِيَةُ الْحَيَاة",
        desc: {
          en: "What to recite for marriage, pregnancy, a newborn, exams, illness, grief, debt, and travel.",
          bn: "বিবাহ, গর্ভাবস্থা, নবজাতক, পরীক্ষা, অসুস্থতা, শোক, ঋণ ও সফরের প্রামাণ্য দোয়াসমূহ।",
          ur: "نکاح، ولادت، امتحانات، بیماری، غم، قرض اور سفر کے لیے مسنون دعائیں۔",
          hi: "विवाह, गर्भावस्था, नवजात, परीक्षा, बीमारी, दुःख, क़र्ज़ और यात्रा की दुआएँ।"
        },
        count: "27 Duas · 8 Situations",
        ctaHref: "duas-life-milestones.html",
        pills: [
          { label: "Exams & Study", href: "duas-life-milestones.html#study" },
          { label: "Illness", href: "duas-life-milestones.html#illness" },
          { label: "Grief", href: "duas-life-milestones.html#grief" },
          { label: "Debt", href: "duas-life-milestones.html#debt" },
          { label: "Travel", href: "duas-life-milestones.html#travel" },
          { label: "Marriage", href: "duas-life-milestones.html#marriage" }
        ]
      },
      {
        kicker: { en: "Asma ul-Husna", bn: "আসমাউল হুসনা", ur: "اسماء الحسنیٰ", hi: "अस्मा-उल-हुस्ना" },
        title: { en: "The 99 Names of Allah", bn: "আল্লাহর ৯৯টি সুন্দর নাম", ur: "اللہ کے 99 نام", hi: "अल्लाह के 99 नाम" },
        arabic: "أَسْمَاءُ اللَّهِ الْحُسْنَى",
        desc: {
          en: "All 99 Beautiful Names with Arabic calligraphy, transliteration, meaning, and reflection across 10 groups.",
          bn: "আল্লাহর ৯৯টি গুণবাচক নাম: আরবি, উচ্চারণ, অর্থ ও সংক্ষিপ্ত তাৎপর্যসহ ১০টি বিভাগে।",
          ur: "اللہ کے ننانوے اسماء الحسنیٰ عربی، تلفظ، معنی اور تدبر کے ساتھ۔",
          hi: "अल्लाह के सभी 99 सुंदर नाम अरबी, उच्चारण, अर्थ और चिंतन सहित।"
        },
        count: "99 Names · 10 Groups",
        ctaHref: "99-names-of-allah.html",
        pills: [
          { label: spot ? `Today: ${spot.translit}` : "Ar-Rahman", href: spot ? spot.href : "99-names-of-allah.html#name-1" },
          { label: "1–10", href: "99-names-of-allah.html#name-1" },
          { label: "Al-Fattah (#18)", href: "99-names-of-allah.html#name-18" },
          { label: "Al-Wadud (#47)", href: "99-names-of-allah.html#name-47" },
          { label: "An-Nur (#93)", href: "99-names-of-allah.html#name-93" }
        ]
      },
      {
        kicker: { en: "Prophetic History", bn: "নবীদের ইতিহাস", ur: "قصص الانبیاء", hi: "पैग़ंबरों का इतिहास" },
        title: { en: "The 25 Prophets Timeline", bn: "কুরআনের ২৫ জন নবীর জীবনী", ur: "قرآن کے 25 انبیاء", hi: "क़ुरआन के 25 पैग़ंबर" },
        arabic: "٢٥ نَبِيًّا",
        desc: {
          en: "Chronological timeline of every prophet named in the Qur'an from Adam (AS) to Muhammad (ﷺ).",
          bn: "আদম (আ.) থেকে মুহাম্মাদ (ﷺ) পর্যন্ত কুরআনে উল্লেখিত ২৫ নবীর কালানুক্রমিক ইতিহাস, আয়াত ও শিক্ষা।",
          ur: "آدمؑ سے محمد ﷺ تک قرآن میں مذکور تمام 25 انبیاء کا زمانی سلسلہ، آیت اور سبق۔",
          hi: "आदम (अ.) से मुहम्मद (ﷺ) तक क़ुरआन में वर्णित सभी 25 पैग़ंबरों की समयरेखा और सीख।"
        },
        count: "25 Prophets · 6 Eras",
        ctaHref: "25-prophets.html",
        pills: [
          { label: "Adam", href: "25-prophets.html#p-adam" },
          { label: "Nuh", href: "25-prophets.html#p-nuh" },
          { label: "Ibrahim", href: "25-prophets.html#p-ibrahim" },
          { label: "Yusuf", href: "25-prophets.html#p-yusuf" },
          { label: "Musa", href: "25-prophets.html#p-musa" },
          { label: "Muhammad ﷺ", href: "25-prophets.html#p-muhammad" }
        ]
      },
      {
        kicker: { en: "Amthal · Images of Truth", bn: "কুরআনের উপমা", ur: "امثالِ قرآن", hi: "क़ुरआन की मिसालें" },
        title: { en: "Parables of the Qur'an", bn: "কুরআনের ২৩টি উপমা", ur: "قرآنی امثال (23)", hi: "क़ुरआन की 23 मिसालें" },
        arabic: "أَمْثَالُ الْقُرْآن",
        desc: {
          en: "The good tree, the mirage, darkness in the deep sea, and the spider's house, vivid verses with reflection.",
          bn: "উত্তম বৃক্ষ, মরীচিকা, গভীর সাগরের অন্ধকার ও মাকড়সার ঘর: কুরআনের ২৩টি জীবন্ত উপমা ও শিক্ষা।",
          ur: "پاکیزہ درخت، سراب، گہرے سمندر کی تاریکیاں اور مکڑی کا گھر: 23 قرآنی امثال۔",
          hi: "अच्छा वृक्ष, मृगतृष्णा, गहरे सागर का अंधकार और मकड़ी का घर: 23 क़ुरआनी मिसालें।"
        },
        count: "23 Parables · 6 Themes",
        ctaHref: "quranic-parables.html",
        pills: [
          { label: "Good Tree", href: "quranic-parables.html#good-word" },
          { label: "Mirage", href: "quranic-parables.html#mirage" },
          { label: "Two Gardens", href: "quranic-parables.html#two-gardens" },
          { label: "Spider's Web", href: "quranic-parables.html#spider" }
        ]
      },
      {
        kicker: { en: "Thematic Qur'an Index", bn: "বিষয়ভিত্তিক আয়াত", ur: "موضوعاتی آیات", hi: "विषयवार आयतें" },
        title: { en: "Topical Verse Index", bn: "৫০টি বিষয়ভিত্তিক আয়াত", ur: "50 موضوعاتی آیات", hi: "50 विषयवार आयतें" },
        arabic: "مَوَاضِيعُ الْقُرْآن",
        desc: {
          en: "Fifty essential verses organized by what you are living through: patience, gratitude, provision, mercy, and forgiveness.",
          bn: "সবর, শোকর, রিজিক, রহমত ও মাগফিরাত: পাঁচটি বিষয়ে ৫০টি নির্বাচিত আয়াত ও সংক্ষিপ্ত ব্যাখ্যা।",
          ur: "صبر، شکر، رزق، رحمت اور مغفرت: پانچ موضوعات پر 50 منتخب آیات اور تدبر۔",
          hi: "सब्र, शुक्र, रिज़्क़, रहमत और मग़फ़िरत: पाँच विषयों पर 50 चुनिंदा आयतें और चिंतन।"
        },
        count: "50 Verses · 5 Themes",
        ctaHref: "topical-verse-index.html",
        pills: [
          { label: "Patience", href: "topical-verse-index.html#patience" },
          { label: "Gratitude", href: "topical-verse-index.html#gratitude" },
          { label: "Provision", href: "topical-verse-index.html#provision" },
          { label: "Mercy", href: "topical-verse-index.html#mercy" },
          { label: "Forgiveness", href: "topical-verse-index.html#forgiveness" }
        ]
      }
    ];

    grid.innerHTML = bentoCards
      .map((card) => {
        const pillsHTML = card.pills
          .map((p) => {
            if (p.href) {
              return `<a class="bento-pill" href="${escapeHTML(p.href)}">${escapeHTML(p.label)}</a>`;
            }
            const attrs = p.jumpWakt
              ? `data-jump-wakt="${escapeHTML(p.jumpWakt)}"`
              : p.jumpExtra
              ? `data-jump-extra="${escapeHTML(p.jumpExtra)}"`
              : `data-jump-view="${escapeHTML(p.jumpView)}"`;
            return `<button type="button" class="bento-pill" ${attrs}>${escapeHTML(p.label)}</button>`;
          })
          .join("");

        const titleEl = card.ctaAction
          ? `<a href="#salah-workbench" data-jump-view="${card.ctaAction}">${escapeHTML(card.title[l] || card.title.en)}</a>`
          : `<a href="${escapeHTML(card.ctaHref)}">${escapeHTML(card.title[l] || card.title.en)}</a>`;

        const ctaEl = card.ctaAction
          ? `<button type="button" class="bento-cta" data-jump-view="${card.ctaAction}">${escapeHTML(t("libraryOpenBtn"))}</button>`
          : `<a class="bento-cta" href="${escapeHTML(card.ctaHref)}">${escapeHTML(t("libraryOpenBtn"))}</a>`;

        return `
          <article class="bento-card ${card.wide ? "wide" : ""} ${card.accent || ""}">
            <div>
              <div class="bento-top">
                <span class="bento-kicker">${escapeHTML(card.kicker[l] || card.kicker.en)}</span>
                <span class="bento-ar" lang="ar" dir="rtl">${escapeHTML(card.arabic)}</span>
              </div>
              <h3>${titleEl}</h3>
              <p class="bento-desc">${escapeHTML(card.desc[l] || card.desc.en)}</p>
              <div class="bento-pills">${pillsHTML}</div>
            </div>
            <div class="bento-footer">
              <span class="bento-count">${escapeHTML(card.count)}</span>
              ${ctaEl}
            </div>
          </article>
        `;
      })
      .join("");

    wireJumpButtons(grid);
  }

  function wireJumpButtons(container) {
    container.querySelectorAll("[data-jump-wakt]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const prayer = DATA.dailyPrayers.find((p) => p.id === el.dataset.jumpWakt);
        if (prayer) {
          state.activeWaktId = prayer.id;
          state.activeUnitId = prayer.units[0].id;
        }
        switchView("daily", true);
      });
    });

    container.querySelectorAll("[data-jump-extra]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        state.activeExtraCategory = "all";
        state.activeExtraId = el.dataset.jumpExtra;
        switchView("extra", true);
      });
    });

    container.querySelectorAll("[data-jump-view]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        switchView(el.dataset.jumpView, true);
      });
    });
  }

  // Universal Cross-Site Search Dropdown (Searches both Library Collections + Salah Hadiths)
  function renderOmniDropdown(query) {
    const drop = document.getElementById("omniDropdown");
    if (!drop) return;
    const q = query.trim().toLowerCase();
    if (!q) {
      drop.hidden = true;
      drop.innerHTML = "";
      return;
    }

    const portalMatches = (PORTAL.quickIndex || [])
      .filter((item) => (item.title + " " + item.type + " " + item.tags).toLowerCase().includes(q))
      .slice(0, 6);

    const hadithMatches = ALL_HADITHS.filter((rawH) => {
      const h = getLocalizedHadith(rawH);
      return [rawH.reward, rawH.english, h.reward, h.text, h.sharh.source, h.contextLabel]
        .join(" ")
        .toLowerCase()
        .includes(q);
    }).slice(0, 4);

    if (!portalMatches.length && !hadithMatches.length) {
      drop.hidden = true;
      return;
    }

    const portalHTML = portalMatches
      .map(
        (m) => `
      <a class="omni-item" href="${escapeHTML(m.href)}">
        <span class="omni-item-title">${escapeHTML(m.title)}</span>
        <span class="omni-item-type">${escapeHTML(m.type)}</span>
      </a>`
      )
      .join("");

    const hadithHTML = hadithMatches
      .map((rawH) => {
        const h = getLocalizedHadith(rawH);
        return `
        <button type="button" class="omni-item omni-hadith-jump" data-q="${escapeHTML(query)}">
          <span class="omni-item-title">${escapeHTML(h.reward)} (${escapeHTML(h.reference)})</span>
          <span class="omni-item-type">${escapeHTML(h.contextLabel || "Salah Hadith")}</span>
        </button>`;
      })
      .join("");

    drop.innerHTML =
      portalHTML +
      hadithHTML +
      `<button type="button" class="omni-footer-btn" id="omniViewAllHadiths">${escapeHTML(t("searchAllHadithsLink"))}</button>`;
    drop.hidden = false;

    drop.querySelectorAll(".omni-hadith-jump, #omniViewAllHadiths").forEach((btn) => {
      btn.addEventListener("click", () => {
        const indexSearch = document.getElementById("indexSearchInput");
        state.searchQuery = query;
        if (indexSearch) indexSearch.value = query;
        drop.hidden = true;
        switchView("search", true);
      });
    });
  }

  // VIEW 5: Top 10 Websites Benchmark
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
    const el = document.getElementById("bookmarkCount");
    if (el) el.textContent = String(state.bookmarks.length);
  }

  function renderBookmarksDrawer() {
    const listEl = document.getElementById("bookmarksList");
    if (!listEl) return;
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

  function applyUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const wakt = params.get("wakt");
    const unit = params.get("unit");
    const extra = params.get("extra");
    const view = params.get("view");
    const q = params.get("q");

    if (wakt) {
      const prayer = DATA.dailyPrayers.find((p) => p.id === wakt);
      if (prayer) {
        state.activeWaktId = prayer.id;
        const matchedUnit = unit && prayer.units.find((u) => u.id === unit);
        state.activeUnitId = matchedUnit ? matchedUnit.id : prayer.units[0].id;
        state.activeView = "daily";
      }
    } else if (extra) {
      const ex = DATA.extraPrayers.find((e) => e.id === extra);
      if (ex) {
        state.activeExtraCategory = "all";
        state.activeExtraId = ex.id;
        state.activeView = "extra";
      }
    } else if (view && ["daily", "extra", "search", "tracker", "guide", "benchmark"].includes(view)) {
      state.activeView = view;
    }

    if (q) {
      state.searchQuery = q;
      const heroSearch = document.getElementById("heroSearchInput");
      const indexSearch = document.getElementById("indexSearchInput");
      if (heroSearch) heroSearch.value = q;
      if (indexSearch) indexSearch.value = q;
      if (!wakt && !extra) state.activeView = "search";
    }
  }

  // Initialization
  function init() {
    const totalEl = document.getElementById("totalHadithCount");
    if (totalEl) totalEl.textContent = String(ALL_HADITHS.length);

    applyUrlParams();
    updateBookmarkBadge();

    // Sync with shared-shell.js events (language, bookmarks, arabic toggle)
    window.addEventListener("mizan:langchange", (e) => {
      const next = e.detail && e.detail.lang;
      if (next) applyLanguage(next);
      updateBookmarkBadge();
    });

    window.addEventListener("mizan:arabicchange", (e) => {
      state.showArabic = Boolean(e.detail && e.detail.showArabic);
      showToast(state.showArabic ? t("toastArabicShown") : t("toastArabicHidden"));
    });

    const drawer = document.getElementById("bookmarksDrawer");
    window.addEventListener("mizan:openbookmarks", () => {
      if (!drawer) return;
      renderBookmarksDrawer();
      drawer.hidden = false;
    });

    // Workbench tab buttons
    document.querySelectorAll(".wb-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view, false));
    });

    // Hero quick chips
    const quickChips = document.querySelector(".hero-quick-chips");
    if (quickChips) wireJumpButtons(quickChips);

    const closeDrawerBtn = document.getElementById("closeDrawerBtn");
    if (closeDrawerBtn && drawer) {
      closeDrawerBtn.addEventListener("click", () => {
        drawer.hidden = true;
      });
      drawer.addEventListener("click", (e) => {
        if (e.target === drawer) drawer.hidden = true;
      });
    }

    // Salah Hero Search -> filters the Hadith & Sharh Index directly
    const heroSearch = document.getElementById("heroSearchInput");
    const indexSearch = document.getElementById("indexSearchInput");

    if (heroSearch && indexSearch) {
      heroSearch.addEventListener("input", () => {
        state.searchQuery = heroSearch.value;
        indexSearch.value = heroSearch.value;
        if (heroSearch.value.trim()) {
          switchView("search", false);
        } else if (state.activeView === "search") {
          renderSearchIndex();
        }
      });

      indexSearch.addEventListener("input", () => {
        state.searchQuery = indexSearch.value;
        heroSearch.value = indexSearch.value;
        renderSearchIndex();
      });
    }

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
      if (e.key === "Escape" && drawer && !drawer.hidden) {
        drawer.hidden = true;
      }
    });

    // Apply initial language and activate deep-linked view
    applyLanguage(state.lang);
    switchView(state.activeView, false);
    setInterval(renderCycleWidget, 60000);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
