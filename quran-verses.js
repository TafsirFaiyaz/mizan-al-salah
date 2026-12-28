(function () {
  "use strict";

  const STORAGE_LANG = "mizan_salah_lang";
  const SUPPORTED_LANGS = ["en", "ar", "bn", "ur", "hi", "id", "tr", "fr", "es", "ru", "fa", "de", "ms", "sw", "zh", "tl", "ml", "ta", "te", "as", "ps", "th", "vi", "bs", "it", "ku", "ug", "uz", "az", "ky", "si", "km", "ja", "sr", "pt", "nl", "sq", "ha", "so"];
  window.QURAN_VERSES_LANG = window.QURAN_VERSES_LANG || {};

  const PAGE_COPY = {
    topical: {
      en: {
        kicker: "Five Themes · Fifty Verses",
        title: "A Topical Verse Index",
        lede: "Fifty verses on patience, gratitude, provision, mercy, and forgiveness with full Arabic, transliteration, official 4-language QuranEnc translations and footnotes, authentic tafsirs, and reflections.",
        searchPlaceholder: "Search a theme, verse, footnote, or tafsir..."
      },
      bn: {
        kicker: "পাঁচটি বিষয় · ৫০টি আয়াত",
        title: "বিষয়ভিত্তিক আয়াত সূচি",
        lede: "সবর, শোকর, রিজিক, রহমত ও মাগফিরাত বিষয়ে ৫০টি নির্বাচিত আয়াত: আরবি, উচ্চারণ, QuranEnc-এর প্রামাণ্য বাংলা অনুবাদ, সম্পূর্ণ পাদটীকা ও তাফসির আল-মুখতাসারসহ।",
        searchPlaceholder: "বিষয়, আয়াত, অনুবাদ বা তাফসির খুঁজুন..."
      },
      ur: {
        kicker: "پانچ موضوعات · 50 آیات",
        title: "موضوعاتی آیات اشاریہ",
        lede: "صبر، شکر، رزق، رحمت اور مغفرت پر 50 منتخب قرآنی آیات: عربی، تلفظ، QuranEnc کا مستند اردو ترجمہ، مکمل حواشی اور تفسیر السعدی کے ساتھ۔",
        searchPlaceholder: "موضوع، آیت، ترجمہ یا تفسیر تلاش کریں..."
      },
      hi: {
        kicker: "पाँच विषय · 50 आयतें",
        title: "विषयवार आयत सूची",
        lede: "सब्र, शुक्र, रिज़्क़, रहमत और मग़फ़िरत पर 50 चुनिंदा क़ुरआनी आयतें: अरबी, उच्चारण, QuranEnc का प्रामाणिक हिंदी अनुवाद, संपूर्ण फ़ुटनोट और तफ़सीर अल-मुख़्तसर सहित।",
        searchPlaceholder: "विषय, आयत, अनुवाद या तफ़सीर खोजें..."
      }
    },
    parables: {
      en: {
        kicker: "Amthal: Images of Truth",
        title: "The Parables of the Qur'an",
        lede: "Twenty-three Qur'anic parables with full Arabic, transliteration, official 4-language QuranEnc translations and footnotes, authentic tafsirs, imagery notes, and lessons.",
        searchPlaceholder: "Search a parable, verse, footnote, or lesson..."
      },
      bn: {
        kicker: "আমসাল: সত্যের উপমা",
        title: "কুরআনের ২৩টি উপমা",
        lede: "উত্তম বৃক্ষ, মরীচিকা, মাকড়সার ঘর ও রাতের ঝড়সহ কুরআনের ২৩টি উপমা: আরবি, উচ্চারণ, QuranEnc-এর প্রামাণ্য বাংলা অনুবাদ, সম্পূর্ণ পাদটীকা ও তাফসির আল-মুখতাসারসহ।",
        searchPlaceholder: "উপমা, আয়াত, অনুবাদ বা তাফসির খুঁজুন..."
      },
      ur: {
        kicker: "امثالِ قرآن: حق کی مثالیں",
        title: "قرآنی امثال (23)",
        lede: "پاکیزہ درخت، سراب، مکڑی کا گھر اور طوفانی رات سمیت 23 قرآنی امثال: عربی، تلفظ، QuranEnc کا مستند اردو ترجمہ، مکمل حواشی اور تفسیر السعدی کے ساتھ۔",
        searchPlaceholder: "مثال، آیت، ترجمہ یا تفسیر تلاش کریں..."
      },
      hi: {
        kicker: "अमसाल: सत्य की मिसालें",
        title: "क़ुरआन की 23 मिसालें",
        lede: "अच्छा वृक्ष, मृगतृष्णा, मकड़ी का घर और रात के तूफ़ान सहित क़ुरआन की 23 मिसालें: अरबी, उच्चारण, QuranEnc का प्रामाणिक हिंदी अनुवाद, संपूर्ण फ़ुटनोट और तफ़सीर अल-मुख़्तसर सहित।",
        searchPlaceholder: "मिसाल, आयत, अनुवाद या तफ़सीर खोजें..."
      }
    }
  };

  const UI_COPY = {
    en: {
      expandAllTafsir: "Expand All Tafsir",
      collapseAllTafsir: "Collapse All Tafsir",
      readTafsir: "Read Tafsir",
      hideTafsir: "Hide Tafsir",
      footnotesTitle: "Footnotes (verbatim from published edition)",
      tafsirFootnotesTitle: "Tafsir Footnotes",
      loadingMsg: "Loading official QuranEnc text...",
      loadErrorMsg: "Could not load the selected language bundle. Please refresh the page.",
      translationLabel: "Official Translation",
      tafsirLabel: "Official Tafsir",
      englishTafsirNoteTitle: "English Tafsir Note",
      englishTafsirNoteBody: "QuranEnc does not currently publish a complete English tafsir. Switch to Bangla, Urdu, or Hindi above to read verbatim tafsirs (Al-Mukhtasar and Tafsir As-Saadi), or browse English tafsir books on",
      alMukhtasarRights: "Al-Mukhtasar is published by Tafsir Center for Quranic Studies (electronic publishing permitted; print rights reserved).",
      reportError: "All texts and footnotes are displayed in full exactly as published and remain free. Report any textual error to"
    },
    bn: {
      expandAllTafsir: "সব তাফসির খুলুন",
      collapseAllTafsir: "সব তাফসির বন্ধ করুন",
      readTafsir: "তাফসির পড়ুন",
      hideTafsir: "তাফসির লুকান",
      footnotesTitle: "পাদটীকা (মূল প্রকাশিত পাঠ অনুযায়ী সম্পূর্ণ)",
      tafsirFootnotesTitle: "তাফসিরের পাদটীকা",
      loadingMsg: "QuranEnc-এর প্রামাণ্য বাংলা অনুবাদ ও তাফসির লোড হচ্ছে...",
      loadErrorMsg: "ভাষার ফাইল লোড করা যায়নি। অনুগ্রহ করে পৃষ্ঠাটি রিলোড করুন।",
      translationLabel: "প্রামাণ্য অনুবাদ",
      tafsirLabel: "প্রামাণ্য তাফসির",
      englishTafsirNoteTitle: "ইংরেজি তাফসির তথ্য",
      englishTafsirNoteBody: "QuranEnc-এ বর্তমানে সম্পূর্ণ ইংরেজি তাফসির প্রকাশিত হয়নি। প্রামাণ্য তাফসির পড়তে বাংলা, উর্দু বা হিন্দি নির্বাচন করুন, অথবা ইংরেজি তাফসির বই দেখুন:",
      alMukhtasarRights: "আল-মুখতাসার তাফসির সেন্টার (Tafsir Center) কর্তৃক প্রকাশিত (ইলেকট্রনিক প্রকাশ অনুমোদিত; মুদ্রণ স্বত্ব সংরক্ষিত)।",
      reportError: "সকল অনুবাদ, তাফসির ও পাদটীকা মূল প্রকাশিত পাঠ অনুযায়ী সম্পূর্ণ ও বিনামূল্যে প্রদর্শিত। কোনো ত্রুটি চোখে পড়লে জানান:"
    },
    ur: {
      expandAllTafsir: "تمام تفاسیر کھولیں",
      collapseAllTafsir: "تمام تفاسیر بند کریں",
      readTafsir: "تفسیر پڑھیں",
      hideTafsir: "تفسیر بند کریں",
      footnotesTitle: "حواشی (شائع شدہ متن کے مطابق مکمل)",
      tafsirFootnotesTitle: "تفسیر کے حواشی",
      loadingMsg: "QuranEnc کا مستند اردو ترجمہ اور تفسیر لوڈ ہو رہی ہے...",
      loadErrorMsg: "زبان کی فائل لوڈ نہیں ہو سکی۔ براہِ کرم صفحہ ریفریش کریں۔",
      translationLabel: "مستند ترجمہ",
      tafsirLabel: "مستند تفسیر",
      englishTafsirNoteTitle: "انگریزی تفسیر نوٹ",
      englishTafsirNoteBody: "QuranEnc پر فی الحال مکمل انگریزی تفسیر موجود نہیں ہے۔ مستند تفسیر کے لیے اردو، بنگلہ یا ہندی منتخب کریں، یا انگریزی کتب دیکھیں:",
      alMukhtasarRights: "المختصر تفسیر سینٹر (Tafsir Center) کی اشاعت ہے۔",
      reportError: "تمام تراجم، تفاسیر اور حواشی اصل شائع شدہ متن کے مطابق مکمل اور مفت پیش کیے گئے ہیں۔ کسی بھی غلطی کی اطلاع دیں:"
    },
    hi: {
      expandAllTafsir: "सभी तफ़सीर खोलें",
      collapseAllTafsir: "सभी तफ़सीर बंद करें",
      readTafsir: "तफ़सीर पढ़ें",
      hideTafsir: "तफ़सीर छुपाएँ",
      footnotesTitle: "फ़ुटनोट (मूल प्रकाशित पाठ के अनुसार संपूर्ण)",
      tafsirFootnotesTitle: "तफ़सीर के फ़ुटनोट",
      loadingMsg: "QuranEnc का प्रामाणिक हिंदी अनुवाद और तफ़सीर लोड हो रहा है...",
      loadErrorMsg: "भाषा फ़ाइल लोड नहीं हो सकी। कृपया पृष्ठ को रीफ़्रेश करें।",
      translationLabel: "प्रामाणिक अनुवाद",
      tafsirLabel: "प्रामाणिक तफ़सीर",
      englishTafsirNoteTitle: "अंग्रेज़ी तफ़सीर सूचना",
      englishTafsirNoteBody: "QuranEnc पर वर्तमान में पूर्ण अंग्रेज़ी तफ़सीर उपलब्ध नहीं है। प्रामाणिक तफ़सीर पढ़ने के लिए हिंदी, बांग्ला या उर्दू चुनें, या अंग्रेज़ी पुस्तकें देखें:",
      alMukhtasarRights: "अल-मुख़्तसर तफ़सीर सेंटर (Tafsir Center) का प्रकाशन है (इलेक्ट्रॉनिक प्रकाशन अनुमत; मुद्रण अधिकार सुरक्षित)।",
      reportError: "सभी अनुवाद, तफ़सीर और फ़ुटनोट मूल प्रकाशित पाठ के अनुसार पूर्ण और निःशुल्क दिखाए गए हैं। किसी त्रुटि की सूचना दें:"
    }
  };

  let activeLang = loadLang();
  let allTafsirExpanded = false;
  const openCardTafsir = new Set();
  const pendingLoads = {};
  let initialized = false;

  function loadLang() {
    try {
      const raw = localStorage.getItem(STORAGE_LANG);
      const parsed = raw ? JSON.parse(raw) : "en";
      return SUPPORTED_LANGS.includes(parsed) ? parsed : "en";
    } catch {
      return "en";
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

  function loadLanguageBundle(lang) {
    if (window.QURAN_VERSES_LANG[lang]) {
      return Promise.resolve(window.QURAN_VERSES_LANG[lang]);
    }
    if (pendingLoads[lang]) return pendingLoads[lang];

    pendingLoads[lang] = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `data/verses/${lang}.js`;
      s.async = true;
      s.onload = () => {
        if (window.QURAN_VERSES_LANG[lang]) {
          resolve(window.QURAN_VERSES_LANG[lang]);
        } else {
          reject(new Error(`Bundle loaded but window.QURAN_VERSES_LANG["${lang}"] missing`));
        }
      };
      s.onerror = () => reject(new Error(`Failed to load data/verses/${lang}.js`));
      document.head.appendChild(s);
    });

    return pendingLoads[lang];
  }

  function buildTranslationSourceHTML(metaTrans) {
    const ver = escapeHTML(metaTrans.version);
    const url = escapeHTML(metaTrans.browseUrl);
    if (metaTrans.isRowwad) {
      return `<strong>Source: <a href="${url}" target="_blank" rel="noopener noreferrer">QuranEnc.com</a></strong> · ${escapeHTML(metaTrans.name)} (v${ver})`;
    }
    return `<strong>${escapeHTML(metaTrans.translatorOrPublisher)}</strong> (${escapeHTML(metaTrans.name)}, v${ver}) · Source: <a href="${url}" target="_blank" rel="noopener noreferrer">QuranEnc.com</a>`;
  }

  function buildTafsirSourceHTML(metaTafsir) {
    const ver = escapeHTML(metaTafsir.version);
    const url = escapeHTML(metaTafsir.browseUrl);
    const role = metaTafsir.translatorOrPublisher === "Tafsir Center" ? "Publisher" : "Author";
    return `<strong>${escapeHTML(metaTafsir.name)}</strong> · ${role}: ${escapeHTML(metaTafsir.translatorOrPublisher)} (v${ver}) · Source: <a href="${url}" target="_blank" rel="noopener noreferrer">QuranEnc.com</a>`;
  }

  function updateHeroAndToolbar(lang, bundle) {
    const pageType = document.body.dataset.qePage || "topical";
    const pCopy = (PAGE_COPY[pageType] && PAGE_COPY[pageType][lang]) || PAGE_COPY.topical.en;
    const copy = UI_COPY[lang] || UI_COPY.en;

    const kickerEl = document.getElementById("qeKicker");
    const titleEl = document.getElementById("qeTitle");
    const ledeEl = document.getElementById("qeLede");
    const searchEl = document.getElementById("searchInput");

    if (kickerEl) kickerEl.textContent = pCopy.kicker;
    if (titleEl) titleEl.textContent = pCopy.title;
    if (ledeEl) ledeEl.textContent = pCopy.lede;
    if (searchEl) searchEl.setAttribute("placeholder", pCopy.searchPlaceholder);

    document.querySelectorAll(".qe-lang-btn").forEach((btn) => {
      const isAct = btn.dataset.lang === lang;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-pressed", String(isAct));
    });

    const toggleAllBtn = document.getElementById("qeToggleAllTafsirBtn");
    if (toggleAllBtn) {
      if (bundle && bundle.meta && bundle.meta.tafsir) {
        toggleAllBtn.hidden = false;
        toggleAllBtn.textContent = allTafsirExpanded ? copy.collapseAllTafsir : copy.expandAllTafsir;
      } else {
        toggleAllBtn.hidden = true;
      }
    }

    const banner = document.getElementById("qeAttributionBanner");
    if (!banner) return;

    if (!bundle) {
      banner.innerHTML = `<p class="qe-banner-status">${escapeHTML(copy.loadingMsg)}</p>`;
      return;
    }

    const transLine = buildTranslationSourceHTML(bundle.meta.translation);
    let tafsirLineHTML = "";

    if (bundle.meta.tafsir) {
      const isMukhtasar = bundle.meta.tafsir.translatorOrPublisher === "Tafsir Center";
      tafsirLineHTML = `
        <div class="qe-attr-row">
          <span class="qe-attr-tag">${escapeHTML(copy.tafsirLabel)}</span>
          <span class="qe-attr-text">${buildTafsirSourceHTML(bundle.meta.tafsir)}</span>
        </div>
        ${isMukhtasar ? `<p class="qe-attr-rights">${escapeHTML(copy.alMukhtasarRights)}</p>` : ""}
      `;
    } else {
      tafsirLineHTML = `
        <div class="qe-attr-row qe-book-ref">
          <span class="qe-attr-tag">${escapeHTML(copy.englishTafsirNoteTitle)}</span>
          <span class="qe-attr-text">
            ${escapeHTML(copy.englishTafsirNoteBody)}
            <a href="https://islamhouse.com/en/category/381847/books/showall/1" target="_blank" rel="noopener noreferrer">IslamHouse.com</a>.
          </span>
        </div>
      `;
    }

    banner.innerHTML = `
      <div class="qe-attr-row">
        <span class="qe-attr-tag">${escapeHTML(copy.translationLabel)}</span>
        <span class="qe-attr-text">${transLine}</span>
      </div>
      ${tafsirLineHTML}
      <p class="qe-attr-foot">
        ${escapeHTML(copy.reportError)}
        <a href="mailto:admin@islamhouse.com">admin@islamhouse.com</a>.
      </p>
    `;
  }

  function renderCards(lang, bundle) {
    const copy = UI_COPY[lang] || UI_COPY.en;
    const transMeta = bundle.meta.translation;
    const tafMeta = bundle.meta.tafsir;
    const transSourceHTML = buildTranslationSourceHTML(transMeta);
    const tafSourceHTML = tafMeta ? buildTafsirSourceHTML(tafMeta) : "";
    const textDir = transMeta.dir || "ltr";

    const cards = Array.from(document.querySelectorAll("article.card"));
    cards.forEach((card, idx) => {
      const refText = card.querySelector(".ref")?.textContent || "";
      const m = refText.match(/(\d+):(\d+)/);
      if (!m) return;
      const key = `${Number(m[1])}:${Number(m[2])}`;
      const row = bundle.verses && bundle.verses[key];
      if (!row) return;
      const cardId = card.id || `card-${idx + 1}`;

      // 1. Update verbatim translation inside .meaning
      const meaningEl = card.querySelector(".meaning");
      if (meaningEl) {
        meaningEl.setAttribute("dir", textDir);
        meaningEl.setAttribute("lang", lang);
        meaningEl.classList.add("qe-verbatim-meaning");
        meaningEl.innerHTML = formatVerbatimHTML(row.t);
      }

      // 2. Render footnotes + source line + tafsir right after .meaning
      let qeBox = card.querySelector(".qe-dynamic-box");
      if (!qeBox) {
        qeBox = document.createElement("div");
        qeBox.className = "qe-dynamic-box";
        if (meaningEl && meaningEl.parentNode) {
          meaningEl.insertAdjacentElement("afterend", qeBox);
        } else {
          card.appendChild(qeBox);
        }
      }

      const footnotesHTML =
        row.f && row.f.trim()
          ? `
            <div class="qe-footnotes" dir="${textDir}" lang="${lang}">
              <div class="qe-fn-head">${escapeHTML(copy.footnotesTitle)}</div>
              <div class="qe-fn-txt">${formatVerbatimHTML(row.f)}</div>
            </div>
          `
          : "";

      let tafsirHTML = "";
      if (tafMeta) {
        const isOpen = allTafsirExpanded || openCardTafsir.has(cardId);
        let bodyHTML = "";
        let tafFnHTML = "";

        if (tafMeta.mode === "blocks" && Array.isArray(row.tafBlocks) && row.tafBlocks.length) {
          bodyHTML = row.tafBlocks
            .map(
              (blk) => `
              <div class="qe-tafsir-block">
                ${blk.label ? `<div class="qe-tafsir-range">${escapeHTML(blk.label)}</div>` : ""}
                <p class="qe-tafsir-p">${formatVerbatimHTML(blk.text)}</p>
              </div>`
            )
            .join("");
        } else if (row.taf && row.taf.trim()) {
          bodyHTML = `<div class="qe-tafsir-ayah">${formatVerbatimHTML(row.taf)}</div>`;
          if (row.taff && row.taff.trim()) {
            tafFnHTML = `
              <div class="qe-footnotes qe-tafsir-fns" dir="${tafMeta.dir || textDir}" lang="${lang}">
                <div class="qe-fn-head">${escapeHTML(copy.tafsirFootnotesTitle)}</div>
                <div class="qe-fn-txt">${formatVerbatimHTML(row.taff)}</div>
              </div>
            `;
          }
        }

        if (bodyHTML) {
          tafsirHTML = `
            <div class="qe-tafsir-wrap">
              <button type="button" class="qe-tafsir-toggle" aria-expanded="${isOpen}">
                <span>${escapeHTML(isOpen ? copy.hideTafsir : copy.readTafsir)}: <strong>${escapeHTML(tafMeta.name)}</strong> (v${escapeHTML(tafMeta.version)})</span>
                <span class="qe-chevron" aria-hidden="true">▾</span>
              </button>
              <div class="qe-tafsir-panel" ${isOpen ? "" : "hidden"}>
                <div class="qe-tafsir-body" dir="${tafMeta.dir || textDir}" lang="${lang}">
                  ${bodyHTML}
                </div>
                ${tafFnHTML}
                <div class="qe-source-line">${tafSourceHTML}</div>
              </div>
            </div>
          `;
        }
      }

      qeBox.innerHTML = `
        ${footnotesHTML}
        <div class="qe-source-line">${transSourceHTML}</div>
        ${tafsirHTML}
      `;

      const toggleBtn = qeBox.querySelector(".qe-tafsir-toggle");
      if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
          const panel = qeBox.querySelector(".qe-tafsir-panel");
          const next = toggleBtn.getAttribute("aria-expanded") !== "true";
          toggleBtn.setAttribute("aria-expanded", String(next));
          if (panel) panel.hidden = !next;
          if (next) openCardTafsir.add(cardId);
          else openCardTafsir.delete(cardId);
          const labelSpan = toggleBtn.querySelector("span:first-child");
          if (labelSpan) {
            labelSpan.innerHTML = `${escapeHTML(next ? copy.hideTafsir : copy.readTafsir)}: <strong>${escapeHTML(tafMeta.name)}</strong> (v${escapeHTML(tafMeta.version)})`;
          }
        });
      }
    });

    const searchInput = document.getElementById("searchInput");
    if (searchInput && searchInput.value.trim()) {
      searchInput.dispatchEvent(new Event("input"));
    }
  }

  async function applyLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) lang = "en";
    activeLang = lang;
    updateHeroAndToolbar(lang, window.QURAN_VERSES_LANG[lang] || null);

    try {
      const bundle = await loadLanguageBundle(lang);
      if (activeLang !== lang) return;
      updateHeroAndToolbar(lang, bundle);
      renderCards(lang, bundle);
    } catch (err) {
      const banner = document.getElementById("qeAttributionBanner");
      const copy = UI_COPY[lang] || UI_COPY.en;
      if (banner) {
        banner.innerHTML = `<p class="qe-banner-status qe-error">${escapeHTML(copy.loadErrorMsg)}</p>`;
      }
    }
  }

  function boot() {
    if (initialized) return;
    initialized = true;

    document.querySelectorAll(".qe-lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        if (!SUPPORTED_LANGS.includes(nextLang)) return;
        const globalSelect = document.getElementById("langSelect");
        if (globalSelect && globalSelect.value !== nextLang) {
          globalSelect.value = nextLang;
          globalSelect.dispatchEvent(new Event("change"));
        } else {
          applyLanguage(nextLang);
        }
      });
    });

    const toggleAllBtn = document.getElementById("qeToggleAllTafsirBtn");
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        allTafsirExpanded = !allTafsirExpanded;
        if (!allTafsirExpanded) openCardTafsir.clear();
        const bundle = window.QURAN_VERSES_LANG[activeLang];
        if (bundle) {
          updateHeroAndToolbar(activeLang, bundle);
          renderCards(activeLang, bundle);
        }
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
