(function () {
  "use strict";
  if (window.__MIZAN_NAWAWI_BOOTED) return;
  window.__MIZAN_NAWAWI_BOOTED = true;

  const STORAGE_LANG = "mizan_salah_lang";
  const STORAGE_SCOPE = "mizan_nawawi_scope";
  const STORAGE_ACTIVE = "mizan_nawawi_active";
  const SUPPORTED = ["en", "ar", "bn", "ur", "hi", "id", "tr", "fr", "es", "ru", "fa", "de", "ms", "sw", "zh", "tl", "ml", "ta", "te", "as", "ps", "th", "vi", "bs", "it", "ku", "ug", "uz", "az", "ky", "si", "km", "ja", "sr", "pt", "nl", "sq", "ha", "so"];
  const RTL_LANGS = new Set(["ar", "ur", "fa", "ps", "ku", "ug"]);
  window.NAWAWI_LANG = window.NAWAWI_LANG || {};
  const pendingLoads = {};

  const COPY = {
    en: {
      dir: "ltr",
      kicker: "Al-Arba'in an-Nawawiyyah",
      title: "Al-Nawawi's 40 Hadiths",
      lede: "All 42 foundational prophetic hadiths compiled by Imam Yahya ibn Sharaf al-Nawawi (rahimahullah), presented with full Arabic matn, official HadeethEnc.com translations, verbatim scholarly explanations, word meanings, and practical benefits in four languages.",
      scopeAll: "All 42 Hadiths",
      scopeSingle: "One Hadith",
      expandAll: "Expand All Explanations",
      collapseAll: "Collapse All Explanations",
      searchPlaceholder: "Search by hadith number, topic, keyword, or narrator...",
      prevBtn: "← Previous Hadith",
      nextBtn: "Next Hadith →",
      hadithWord: "Hadith",
      readExp: "Read Scholarly Explanation (Sharh)",
      hideExp: "Hide Scholarly Explanation",
      wordsHead: "Key Word Meanings",
      benefitsHead: "Key Benefits & Lessons",
      copyBtn: "Copy",
      copied: "Copied!",
      shareBtn: "Share Card",
      missingTitle: "Official explanation not yet published on HadeethEnc.com",
      missingBody: "Only the official translation is currently published on HadeethEnc.com for this language. Per HadeethEnc terms, missing explanations are never auto-translated. Switch to English, Bangla, or Urdu to read the full explanation.",
      unavailBody: "This hadith is not yet published in this language on HadeethEnc.com. Switch to English, Bangla, or Urdu to read it.",
      bannerTag: "Official HadeethEnc.com Partner Content",
      bannerBody: "All translations, explanations, word meanings, and benefits are shown verbatim as published on HadeethEnc.com and remain completely free. Report any textual error to",
      loading: "Loading official HadeethEnc.com dataset...",
      loadErr: "Could not load the selected language bundle. Please refresh the page.",
      showingOf: "{shown} of {total} hadiths"
    },
    bn: {
      dir: "ltr",
      kicker: "আল-আরবাঈন আন-নববিয়্যাহ",
      title: "ইমাম নববীর ৪০ হাদিস",
      lede: "ইমাম ইয়াহইয়া ইবনু শারাফ আন-নববী (রহ.) সংকলিত ৪২টি মৌলিক সহিহ হাদিস: পূর্ণ আরবি মতন, HadeethEnc.com-এর প্রামাণ্য বাংলা অনুবাদ, বিস্তারিত ব্যাখ্যা (শরাহ), শব্দার্থ ও শিক্ষাসহ।",
      scopeAll: "সব ৪২টি হাদিস",
      scopeSingle: "একটি হাদিস",
      expandAll: "সব ব্যাখ্যা খুলুন",
      collapseAll: "সব ব্যাখ্যা বন্ধ করুন",
      searchPlaceholder: "হাদিস নম্বর, বিষয় বা শব্দ লিখে খুঁজুন...",
      prevBtn: "← পূর্ববর্তী হাদিস",
      nextBtn: "পরবর্তী হাদিস →",
      hadithWord: "হাদিস",
      readExp: "বিস্তারিত ব্যাখ্যা (শরাহ) পড়ুন",
      hideExp: "ব্যাখ্যা লুকান",
      wordsHead: "গুরুত্বপূর্ণ শব্দার্থ",
      benefitsHead: "মূল শিক্ষা ও উপকারিতা",
      copyBtn: "কপি",
      copied: "কপি হয়েছে!",
      shareBtn: "কার্ড শেয়ার",
      missingTitle: "এই ভাষায় HadeethEnc.com-এ এখনো ব্যাখ্যা প্রকাশিত হয়নি",
      missingBody: "এই ভাষায় বর্তমানে কেবল হাদিসের অনুবাদ প্রকাশিত আছে। HadeethEnc-এর নীতিমালা অনুযায়ী অনুপস্থিত ব্যাখ্যা স্বয়ংক্রিয়ভাবে অনুবাদ করা হয়নি।",
      unavailBody: "এই হাদিসটি এখনো এই ভাষায় HadeethEnc.com-এ প্রকাশিত হয়নি। পড়তে ইংরেজি বা উর্দু নির্বাচন করুন।",
      bannerTag: "প্রামাণ্য HadeethEnc.com পার্টনার সংকলন",
      bannerBody: "সকল অনুবাদ, ব্যাখ্যা, শব্দার্থ ও উপকারিতা HadeethEnc.com-এর মূল প্রকাশিত পাঠ অনুযায়ী সম্পূর্ণ ও বিনামূল্যে প্রদর্শিত। কোনো ত্রুটি চোখে পড়লে জানান:",
      loading: "HadeethEnc.com-এর বাংলা সংকলন লোড হচ্ছে...",
      loadErr: "ভাষার ফাইল লোড করা যায়নি। অনুগ্রহ করে পৃষ্ঠাটি রিলোড করুন।",
      showingOf: "মোট {total}টির মধ্যে {shown}টি হাদিস"
    },
    ur: {
      dir: "rtl",
      kicker: "الأربعون النوویہ",
      title: "اربعینِ نووی (42 احادیث)",
      lede: "امام یحییٰ بن شرف النوویؒ کی مرتب کردہ 42 بنیادی احادیث: مکمل عربی متن، HadeethEnc.com کا مستند اردو ترجمہ، تشریح، مشکل الفاظ کے معانی اور فوائد کے ساتھ۔",
      scopeAll: "تمام 42 احادیث",
      scopeSingle: "ایک حدیث",
      expandAll: "تمام تشریحات کھولیں",
      collapseAll: "تمام تشریحات بند کریں",
      searchPlaceholder: "حدیث نمبر، موضوع یا لفظ تلاش کریں...",
      prevBtn: "← پچھلی حدیث",
      nextBtn: "اگلی حدیث →",
      hadithWord: "حدیث",
      readExp: "مستند تشریح (شرح) پڑھیں",
      hideExp: "تشریح بند کریں",
      wordsHead: "مشکل الفاظ کے معانی",
      benefitsHead: "اہم فوائد اور اسباق",
      copyBtn: "کاپی",
      copied: "کاپی ہو گئی!",
      shareBtn: "کارڈ شیئر",
      missingTitle: "اس زبان میں HadeethEnc.com پر تشریح ابھی شائع نہیں ہوئی",
      missingBody: "اس زبان میں فی الحال صرف حدیث کا ترجمہ شائع ہے۔ HadeethEnc کے اصولوں کے مطابق غیر شائع شدہ تشریح کا خودکار ترجمہ شامل نہیں کیا گیا۔",
      unavailBody: "یہ حدیث ابھی اس زبان میں HadeethEnc.com پر شائع نہیں ہوئی۔ پڑھنے کے لیے انگریزی یا بنگلہ منتخب کریں۔",
      bannerTag: "مستند HadeethEnc.com پارٹنر ذخیرہ",
      bannerBody: "تمام تراجم، تشریحات اور فوائد HadeethEnc.com کے اصل شائع شدہ متن کے مطابق مکمل اور مفت پیش کیے گئے ہیں۔ کسی بھی غلطی کی اطلاع دیں:",
      loading: "HadeethEnc.com کا اردو ذخیرہ لوڈ ہو رہا ہے...",
      loadErr: "زبان کی فائل لوڈ نہیں ہو سکی۔ براہِ کرم صفحہ ریفریش کریں۔",
      showingOf: "کل {total} میں سے {shown} احادیث"
    },
    hi: {
      dir: "ltr",
      kicker: "अल-अरबईन अन-नवविय्याह",
      title: "इमाम नववी की 40 हदीसें",
      lede: "इमाम यह्या इब्न शरफ़ अन-नववी (रह.) द्वारा संकलित सभी 42 बुनियादी हदीसें: पूर्ण अरबी पाठ, HadeethEnc.com का प्रामाणिक हिंदी अनुवाद, व्याख्या, शब्दार्थ और शिक्षाओं सहित।",
      scopeAll: "सभी 42 हदीसें",
      scopeSingle: "एक हदीस",
      expandAll: "सभी व्याख्याएँ खोलें",
      collapseAll: "सभी व्याख्याएँ बंद करें",
      searchPlaceholder: "हदीस संख्या, विषय या शब्द खोजें...",
      prevBtn: "← पिछली हदीस",
      nextBtn: "अगली हदीस →",
      hadithWord: "हदीस",
      readExp: "प्रामाणिक व्याख्या (शरह) पढ़ें",
      hideExp: "व्याख्या छुपाएँ",
      wordsHead: "प्रमुख शब्दार्थ",
      benefitsHead: "मुख्य शिक्षाएँ और लाभ",
      copyBtn: "कॉपी",
      copied: "कॉपी हो गई!",
      shareBtn: "कार्ड शेयर",
      missingTitle: "आधिकारिक हिंदी व्याख्या अभी HadeethEnc.com पर प्रकाशित नहीं है",
      missingBody: "इस हदीस का केवल आधिकारिक हिंदी अनुवाद वर्तमान में HadeethEnc.com पर प्रकाशित है। HadeethEnc की शर्तों के अनुसार अनुपलब्ध व्याख्या का स्वचालित अनुवाद नहीं जोड़ा गया है। पूर्ण व्याख्या पढ़ने के लिए English, বাংলা या اردو चुनें।",
      unavailBody: "यह हदीस अभी हिंदी में HadeethEnc.com पर प्रकाशित नहीं है। पढ़ने के लिए English, বাংলা या اردو चुनें।",
      bannerTag: "प्रामाणिक HadeethEnc.com पार्टनर संकलन",
      bannerBody: "सभी अनुवाद और व्याख्याएँ HadeethEnc.com के मूल प्रकाशित पाठ के अनुसार पूर्ण और निःशुल्क प्रस्तुत हैं। किसी त्रुटि की सूचना दें:",
      loading: "HadeethEnc.com का हिंदी संकलन लोड हो रहा है...",
      loadErr: "भाषा फ़ाइल लोड नहीं हो सकी। कृपया पृष्ठ को रीफ़्रेश करें।",
      showingOf: "कुल {total} में से {shown} हदीसें"
    }
  };

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore
    }
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatVerbatimHTML(str) {
    return escapeHTML(str).replace(/\r?\n/g, "<br />");
  }

  let activeLang = loadStorage(STORAGE_LANG, "en");
  if (!SUPPORTED.includes(activeLang)) activeLang = "en";
  let scope = loadStorage(STORAGE_SCOPE, "all") === "single" ? "single" : "all";
  let activeNum = Number(loadStorage(STORAGE_ACTIVE, 1)) || 1;
  if (activeNum < 1 || activeNum > 42) activeNum = 1;

  const hashMatch = (window.location.hash || "").match(/^#h(\d+)$/);
  if (hashMatch) {
    const n = Number(hashMatch[1]);
    if (n >= 1 && n <= 42) activeNum = n;
  }

  let searchQuery = "";
  let allExpanded = false;
  const openSet = new Set();

  function loadBundle(lang) {
    if (window.NAWAWI_LANG[lang]) return Promise.resolve(window.NAWAWI_LANG[lang]);
    if (pendingLoads[lang]) return pendingLoads[lang];
    pendingLoads[lang] = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `data/nawawi/${lang}.js`;
      s.async = true;
      s.onload = () => {
        if (window.NAWAWI_LANG[lang]) resolve(window.NAWAWI_LANG[lang]);
        else reject(new Error(`Missing window.NAWAWI_LANG["${lang}"]`));
      };
      s.onerror = () => reject(new Error(`Failed to load data/nawawi/${lang}.js`));
      document.head.appendChild(s);
    });
    return pendingLoads[lang];
  }

  function getCopy(lang) {
    const base = COPY[lang] || COPY.en;
    return RTL_LANGS.has(lang) ? { ...base, dir: "rtl" } : base;
  }

  function updateChrome(lang, bundle) {
    const c = getCopy(lang);
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    set("nwKicker", c.kicker);
    set("nwTitle", c.title);
    set("nwLede", c.lede);
    set("nwScopeAllBtn", c.scopeAll);
    set("nwScopeSingleBtn", c.scopeSingle);
    set("nwToggleAllExpBtn", allExpanded ? c.collapseAll : c.expandAll);
    set("nwPrevBtn", c.prevBtn);
    set("nwNextBtn", c.nextBtn);

    const searchEl = document.getElementById("nwSearchInput");
    if (searchEl) searchEl.setAttribute("placeholder", c.searchPlaceholder);

    document.querySelectorAll(".qe-lang-btn").forEach((btn) => {
      const act = btn.dataset.lang === lang;
      btn.classList.toggle("active", act);
      btn.setAttribute("aria-pressed", String(act));
    });

    const allBtn = document.getElementById("nwScopeAllBtn");
    const singleBtn = document.getElementById("nwScopeSingleBtn");
    if (allBtn) {
      allBtn.classList.toggle("active", scope === "all");
      allBtn.setAttribute("aria-pressed", String(scope === "all"));
    }
    if (singleBtn) {
      singleBtn.classList.toggle("active", scope === "single");
      singleBtn.setAttribute("aria-pressed", String(scope === "single"));
    }

    const banner = document.getElementById("nwAttributionBanner");
    if (banner) {
      if (!bundle) {
        banner.innerHTML = `<p class="qe-banner-status">${escapeHTML(c.loading)}</p>`;
      } else {
        banner.innerHTML = `
          <div class="qe-attr-row">
            <span class="qe-attr-tag">${escapeHTML(c.bannerTag)}</span>
            <span class="qe-attr-text"><strong>Source: <a href="https://hadeethenc.com/${lang}/home" target="_blank" rel="noopener noreferrer">HadeethEnc.com</a></strong> · 42 Hadiths of Imam al-Nawawi</span>
          </div>
          <p class="qe-attr-foot">${escapeHTML(c.bannerBody)} <a href="mailto:admin@islamhouse.com">admin@islamhouse.com</a>.</p>
        `;
      }
    }
  }

  function renderList(lang, bundle) {
    const c = getCopy(lang);
    const listEl = document.getElementById("nwList");
    const navBar = document.getElementById("nwSingleNavBar");
    const picker = document.getElementById("nwPicker");
    const metaEl = document.getElementById("nwSearchMeta");
    if (!listEl || !bundle) return;

    const allHadiths = bundle.hadiths || [];
    const q = searchQuery.trim().toLowerCase();
    const filtered = q
      ? allHadiths.filter((h) => {
          const hay = [
            String(h.num),
            h.topic || "",
            h.title || "",
            h.ar || "",
            h.hadeeth || "",
            h.attribution || "",
            h.explanation || ""
          ]
            .join(" ")
            .toLowerCase();
          return hay.includes(q);
        })
      : allHadiths;

    if (metaEl) {
      metaEl.textContent = c.showingOf.replace("{shown}", filtered.length).replace("{total}", allHadiths.length);
    }

    const isSingle = scope === "single" && !q;
    if (navBar) navBar.hidden = !isSingle;

    if (picker) {
      picker.innerHTML = allHadiths
        .map(
          (h) =>
            `<option value="${h.num}" ${h.num === activeNum ? "selected" : ""}>#${h.num} · ${escapeHTML(h.topic)}</option>`
        )
        .join("");
    }

    const prevBtn = document.getElementById("nwPrevBtn");
    const nextBtn = document.getElementById("nwNextBtn");
    if (prevBtn) prevBtn.disabled = activeNum <= 1;
    if (nextBtn) nextBtn.disabled = activeNum >= 42;

    const visible = isSingle
      ? [allHadiths.find((h) => h.num === activeNum) || allHadiths[0]].filter(Boolean)
      : filtered;

    if (!visible.length) {
      listEl.innerHTML = `<div class="qe-attribution-banner"><p class="qe-banner-status">No hadiths matched "${escapeHTML(searchQuery)}".</p></div>`;
      return;
    }

    listEl.innerHTML = visible
      .map((h) => {
        const isOpen = allExpanded || openSet.has(h.num) || isSingle;
        let expHTML = "";
        if (!h.available) {
          expHTML = `<div class="nw-notice"><p>${escapeHTML(c.unavailBody)}</p></div>`;
        } else if (h.hasExplanation) {
          const wordsHTML =
            h.wordsMeanings && h.wordsMeanings.length
              ? `
                <div class="nw-subblock">
                  <h4>${escapeHTML(c.wordsHead)}</h4>
                  <ul class="nw-words-list">
                    ${h.wordsMeanings
                      .map((w) => `<li><strong>${escapeHTML(w.word)}:</strong> ${formatVerbatimHTML(w.meaning)}</li>`)
                      .join("")}
                  </ul>
                </div>`
              : "";
          const hintsHTML =
            h.hints && h.hints.length
              ? `
                <div class="nw-subblock">
                  <h4>${escapeHTML(c.benefitsHead)}</h4>
                  <ol class="nw-hints-list">
                    ${h.hints.map((ht) => `<li>${formatVerbatimHTML(ht)}</li>`).join("")}
                  </ol>
                </div>`
              : "";

          expHTML = `
            <div class="qe-tafsir-wrap">
              <button type="button" class="qe-tafsir-toggle nw-exp-toggle" data-num="${h.num}" aria-expanded="${isOpen}">
                <span>${escapeHTML(isOpen ? c.hideExp : c.readExp)}</span>
                <span class="qe-chevron" aria-hidden="true">▾</span>
              </button>
              <div class="qe-tafsir-panel" ${isOpen ? "" : "hidden"}>
                <div class="qe-tafsir-body" dir="${c.dir}" lang="${lang}">
                  <p class="qe-tafsir-p">${formatVerbatimHTML(h.explanation)}</p>
                  ${wordsHTML}
                  ${hintsHTML}
                </div>
                <div class="qe-source-line">
                  <strong>Source: <a href="${escapeHTML(h.url)}" target="_blank" rel="noopener noreferrer">HadeethEnc.com</a></strong> (Hadith #${escapeHTML(h.id)})
                </div>
              </div>
            </div>
          `;
        } else {
          expHTML = `
            <div class="nw-notice" dir="${c.dir}" lang="${lang}">
              <strong>${escapeHTML(c.missingTitle)}</strong>
              <p>${escapeHTML(c.missingBody)}</p>
            </div>
          `;
        }

        return `
          <article class="card nw-card" id="h${h.num}">
            <div class="card-head nw-head">
              <span class="badge">${h.num}</span>
              <div class="nw-head-meta">
                <h3>${escapeHTML(h.topic)}</h3>
                <div class="meta">
                  ${escapeHTML(c.hadithWord)} ${h.num} of 42${h.grade ? ` · ${escapeHTML(h.grade)}` : ""}${h.attribution ? ` · ${escapeHTML(h.attribution)}` : ""}
                </div>
              </div>
              <div class="nw-card-actions">
                <button type="button" class="hc-action-btn nw-copy-btn" data-num="${h.num}">${escapeHTML(c.copyBtn)}</button>
                <button type="button" class="hc-action-btn nw-share-btn" data-num="${h.num}">${escapeHTML(c.shareBtn)}</button>
              </div>
            </div>

            ${h.ar ? `<div class="arabic nw-arabic" lang="ar" dir="rtl">${formatVerbatimHTML(h.ar)}</div>` : ""}

            ${
              h.available && h.hadeeth
                ? `<div class="translation nw-trans" dir="${c.dir}" lang="${lang}">${formatVerbatimHTML(h.hadeeth)}</div>`
                : ""
            }

            <div class="qe-source-line">
              <strong>Source: <a href="${escapeHTML(h.url)}" target="_blank" rel="noopener noreferrer">HadeethEnc.com</a></strong> · Imam al-Nawawi #${h.num}${h.attribution ? ` (${escapeHTML(h.attribution)})` : ""}
            </div>

            ${expHTML}
          </article>
        `;
      })
      .join("");

    // Wire explanation toggles, copy, and share buttons
    listEl.querySelectorAll(".nw-exp-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const n = Number(btn.dataset.num);
        const panel = btn.nextElementSibling;
        const next = btn.getAttribute("aria-expanded") !== "true";
        btn.setAttribute("aria-expanded", String(next));
        if (panel) panel.hidden = !next;
        if (next) openSet.add(n);
        else openSet.delete(n);
        const sp = btn.querySelector("span:first-child");
        if (sp) sp.textContent = next ? c.hideExp : c.readExp;
      });
    });

    listEl.querySelectorAll(".nw-copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const h = allHadiths.find((x) => x.num === Number(btn.dataset.num));
        if (!h) return;
        const txt = `${h.ar || ""}\n\n${h.hadeeth || ""}\n\n(Al-Nawawi #${h.num} · Source: HadeethEnc.com · ${h.url})`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).catch(() => {});
        }
        const orig = btn.textContent;
        btn.textContent = c.copied;
        setTimeout(() => {
          btn.textContent = orig;
        }, 1500);
      });
    });

    listEl.querySelectorAll(".nw-share-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const h = allHadiths.find((x) => x.num === Number(btn.dataset.num));
        if (!h || !window.MIZAN_SHARE_CARD || typeof window.MIZAN_SHARE_CARD.open !== "function") return;
        window.MIZAN_SHARE_CARD.open({
          kicker: `Al-Nawawi's 40 Hadiths · #${h.num}`,
          title: h.topic,
          arabic: h.ar || "",
          body: h.hadeeth || "",
          source: `Source: HadeethEnc.com · ${h.attribution || "Al-Arba'in an-Nawawiyyah"}`,
          dir: c.dir
        });
      });
    });
  }

  async function applyLanguage(lang) {
    if (!SUPPORTED.includes(lang)) lang = "en";
    activeLang = lang;
    updateChrome(lang, window.NAWAWI_LANG[lang] || null);
    try {
      const bundle = await loadBundle(lang);
      if (activeLang !== lang) return;
      updateChrome(lang, bundle);
      renderList(lang, bundle);
    } catch {
      const banner = document.getElementById("nwAttributionBanner");
      const c = COPY[lang] || COPY.en;
      if (banner) banner.innerHTML = `<p class="qe-banner-status qe-error">${escapeHTML(c.loadErr)}</p>`;
    }
  }

  let booted = false;
  function boot() {
    if (booted) return;
    booted = true;
    document.querySelectorAll(".qe-lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.lang;
        if (!SUPPORTED.includes(next)) return;
        const globalSelect = document.getElementById("langSelect");
        if (globalSelect && globalSelect.value !== next) {
          globalSelect.value = next;
          globalSelect.dispatchEvent(new Event("change"));
        } else {
          applyLanguage(next);
        }
      });
    });

    document.querySelectorAll("[data-nw-scope]").forEach((btn) => {
      btn.addEventListener("click", () => {
        scope = btn.dataset.nwScope === "single" ? "single" : "all";
        saveStorage(STORAGE_SCOPE, scope);
        const b = window.NAWAWI_LANG[activeLang];
        updateChrome(activeLang, b);
        if (b) renderList(activeLang, b);
      });
    });

    const toggleAllBtn = document.getElementById("nwToggleAllExpBtn");
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        allExpanded = !allExpanded;
        if (!allExpanded) openSet.clear();
        const b = window.NAWAWI_LANG[activeLang];
        updateChrome(activeLang, b);
        if (b) renderList(activeLang, b);
      });
    }

    const searchEl = document.getElementById("nwSearchInput");
    if (searchEl) {
      searchEl.addEventListener("input", () => {
        searchQuery = searchEl.value;
        const b = window.NAWAWI_LANG[activeLang];
        if (b) renderList(activeLang, b);
      });
    }

    const prevBtn = document.getElementById("nwPrevBtn");
    const nextBtn = document.getElementById("nwNextBtn");
    const picker = document.getElementById("nwPicker");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (activeNum > 1) {
          activeNum--;
          saveStorage(STORAGE_ACTIVE, activeNum);
          const b = window.NAWAWI_LANG[activeLang];
          if (b) renderList(activeLang, b);
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (activeNum < 42) {
          activeNum++;
          saveStorage(STORAGE_ACTIVE, activeNum);
          const b = window.NAWAWI_LANG[activeLang];
          if (b) renderList(activeLang, b);
        }
      });
    }
    if (picker) {
      picker.addEventListener("change", () => {
        activeNum = Number(picker.value) || 1;
        saveStorage(STORAGE_ACTIVE, activeNum);
        const b = window.NAWAWI_LANG[activeLang];
        if (b) renderList(activeLang, b);
      });
    }

    window.addEventListener("mizan:langchange", (e) => {
      const next = e.detail && e.detail.lang;
      if (next) applyLanguage(next);
    });

    applyLanguage(activeLang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
