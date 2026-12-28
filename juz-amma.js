(function () {
  "use strict";

  const STORAGE_LANG = "mizan_salah_lang";
  const SUPPORTED_LANGS = ["en", "bn", "ur", "hi"];
  window.JUZ_AMMA_LANG = window.JUZ_AMMA_LANG || {};

  const UI_COPY = {
    en: {
      kicker: "The Thirtieth Part",
      title: "Juz 'Amma",
      lede: "The thirtieth and final part of the Qur'an (Surahs 78 to 114) with full vocalized Arabic, official QuranEnc translations with complete footnotes in four languages, authentic tafsirs, key themes, and lessons.",
      searchPlaceholder: "Search a surah, verse, footnote, or theme...",
      langBarLabel: "Translation & Tafsir Language",
      expandAllTafsir: "Expand All Tafsir",
      collapseAllTafsir: "Collapse All Tafsir",
      readTafsir: "Read Tafsir",
      hideTafsir: "Hide Tafsir",
      footnotesTitle: "Footnotes (verbatim from published edition)",
      ayahLabel: "Ayah",
      tafsirFootnotesTitle: "Tafsir Footnotes",
      loadingMsg: "Loading official QuranEnc text...",
      loadErrorMsg: "Could not load the selected language bundle. Please refresh the page.",
      sourcePrefix: "Source:",
      translatorLabel: "Translator",
      authorLabel: "Author",
      publisherLabel: "Publisher",
      versionLabel: "Version",
      translationLabel: "Official Translation",
      tafsirLabel: "Official Tafsir",
      englishTafsirNoteTitle: "English Tafsir Reference (IslamHouse.com)",
      englishTafsirNoteBody: "QuranEnc does not currently publish a complete English tafsir. For concise commentary on Juz 'Amma, refer to the official IslamHouse.com book:",
      openBookBtn: "Read on IslamHouse.com",
      alMukhtasarRights: "Al-Mukhtasar is published by Tafsir Center for Quranic Studies (electronic publishing permitted; print rights reserved).",
      reportError: "All texts and footnotes are displayed in full exactly as published and remain free. Report any textual error to"
    },
    bn: {
      kicker: "ত্রিশতম পারা",
      title: "জুয আম্মা",
      lede: "পবিত্র কুরআনের ত্রিশতম পারা (সূরা আন-নাবা ৭৮ থেকে আন-নাস ১১৪): পূর্ণ আরবি পাঠ, QuranEnc-এর প্রামাণ্য বাংলা অনুবাদ, সম্পূর্ণ পাদটীকা এবং তাফসির আল-মুখতাসারসহ।",
      searchPlaceholder: "সূরা, আয়াত, অনুবাদ বা তাফসির খুঁজুন...",
      langBarLabel: "অনুবাদ ও তাফসিরের ভাষা",
      expandAllTafsir: "সব তাফসির খুলুন",
      collapseAllTafsir: "সব তাফসির বন্ধ করুন",
      readTafsir: "তাফসির পড়ুন",
      hideTafsir: "তাফসির লুকান",
      footnotesTitle: "পাদটীকা (মূল প্রকাশিত পাঠ অনুযায়ী সম্পূর্ণ)",
      ayahLabel: "আয়াত",
      tafsirFootnotesTitle: "তাফসিরের পাদটীকা",
      loadingMsg: "QuranEnc-এর প্রামাণ্য বাংলা অনুবাদ ও তাফসির লোড হচ্ছে...",
      loadErrorMsg: "ভাষার ফাইল লোড করা যায়নি। অনুগ্রহ করে পৃষ্ঠাটি রিলোড করুন।",
      sourcePrefix: "উৎস:",
      translatorLabel: "অনুবাদক",
      authorLabel: "লেখক",
      publisherLabel: "প্রকাশক",
      versionLabel: "সংস্করণ",
      translationLabel: "প্রামাণ্য অনুবাদ",
      tafsirLabel: "প্রামাণ্য তাফসির",
      englishTafsirNoteTitle: "ইংরেজি তাফসির তথ্যসূত্র (IslamHouse.com)",
      englishTafsirNoteBody: "QuranEnc-এ বর্তমানে সম্পূর্ণ ইংরেজি তাফসির প্রকাশিত হয়নি। জুয আম্মার ব্যাখ্যার জন্য IslamHouse.com-এর বইটি দেখুন:",
      openBookBtn: "IslamHouse.com-এ পড়ুন",
      alMukhtasarRights: "আল-মুখতাসার তাফসির সেন্টার (Tafsir Center) কর্তৃক প্রকাশিত (ইলেকট্রনিক প্রকাশ অনুমোদিত; মুদ্রণ স্বত্ব সংরক্ষিত)।",
      reportError: "সকল অনুবাদ, তাফসির ও পাদটীকা মূল প্রকাশিত পাঠ অনুযায়ী সম্পূর্ণ ও বিনামূল্যে প্রদর্শিত। কোনো ত্রুটি চোখে পড়লে জানান:"
    },
    ur: {
      kicker: "تیسواں پارہ",
      title: "جزء عمّ",
      lede: "قرآن مجید کا تیسواں اور آخری پارہ (سورۃ النبأ 78 تا سورۃ الناس 114): مکمل عربی متن، QuranEnc کا مستند اردو ترجمہ، مکمل حواشی اور تفسیر السعدی کے ساتھ۔",
      searchPlaceholder: "سورت، آیت، ترجمہ یا تفسیر تلاش کریں...",
      langBarLabel: "ترجمہ اور تفسیر کی زبان",
      expandAllTafsir: "تمام تفاسیر کھولیں",
      collapseAllTafsir: "تمام تفاسیر بند کریں",
      readTafsir: "تفسیر پڑھیں",
      hideTafsir: "تفسیر بند کریں",
      footnotesTitle: "حواشی (شائع شدہ متن کے مطابق مکمل)",
      ayahLabel: "آیت",
      tafsirFootnotesTitle: "تفسیر کے حواشی",
      loadingMsg: "QuranEnc کا مستند اردو ترجمہ اور تفسیر لوڈ ہو رہی ہے...",
      loadErrorMsg: "زبان کی فائل لوڈ نہیں ہو سکی۔ براہِ کرم صفحہ ریفریش کریں۔",
      sourcePrefix: "ماخذ:",
      translatorLabel: "مترجم",
      authorLabel: "مصنف",
      publisherLabel: "ناشر",
      versionLabel: "ورژن",
      translationLabel: "مستند ترجمہ",
      tafsirLabel: "مستند تفسیر",
      englishTafsirNoteTitle: "انگریزی تفسیر حوالہ (IslamHouse.com)",
      englishTafsirNoteBody: "QuranEnc پر فی الحال مکمل انگریزی تفسیر موجود نہیں ہے۔ جزء عمّ کی شرح کے لیے IslamHouse.com کی کتاب دیکھیں:",
      openBookBtn: "IslamHouse.com پر پڑھیں",
      alMukhtasarRights: "المختصر تفسیر سینٹر (Tafsir Center) کی اشاعت ہے۔",
      reportError: "تمام تراجم، تفاسیر اور حواشی اصل شائع شدہ متن کے مطابق مکمل اور مفت پیش کیے گئے ہیں۔ کسی بھی غلطی کی اطلاع دیں:"
    },
    hi: {
      kicker: "तीसवाँ पारा",
      title: "जुज़ अम्मा",
      lede: "पवित्र क़ुरआन का तीसवाँ और अंतिम पारा (सूरह अन-नबा 78 से अन-नास 114): पूर्ण अरबी पाठ, QuranEnc का प्रामाणिक हिंदी अनुवाद, संपूर्ण फ़ुटनोट और तफ़सीर अल-मुख़्तसर सहित।",
      searchPlaceholder: "सूरह, आयत, अनुवाद या तफ़सीर खोजें...",
      langBarLabel: "अनुवाद और तफ़सीर की भाषा",
      expandAllTafsir: "सभी तफ़सीर खोलें",
      collapseAllTafsir: "सभी तफ़सीर बंद करें",
      readTafsir: "तफ़सीर पढ़ें",
      hideTafsir: "तफ़सीर छुपाएँ",
      footnotesTitle: "फ़ुटनोट (मूल प्रकाशित पाठ के अनुसार संपूर्ण)",
      ayahLabel: "आयत",
      tafsirFootnotesTitle: "तफ़सीर के फ़ुटनोट",
      loadingMsg: "QuranEnc का प्रामाणिक हिंदी अनुवाद और तफ़सीर लोड हो रहा है...",
      loadErrorMsg: "भाषा फ़ाइल लोड नहीं हो सकी। कृपया पृष्ठ को रीफ़्रेश करें।",
      sourcePrefix: "स्रोत:",
      translatorLabel: "अनुवादक",
      authorLabel: "लेखक",
      publisherLabel: "प्रकाशक",
      versionLabel: "संस्करण",
      translationLabel: "प्रामाणिक अनुवाद",
      tafsirLabel: "प्रामाणिक तफ़सीर",
      englishTafsirNoteTitle: "अंग्रेज़ी तफ़सीर संदर्भ (IslamHouse.com)",
      englishTafsirNoteBody: "QuranEnc पर वर्तमान में पूर्ण अंग्रेज़ी तफ़सीर उपलब्ध नहीं है। जुज़ अम्मा की व्याख्या के लिए IslamHouse.com की पुस्तक देखें:",
      openBookBtn: "IslamHouse.com पर पढ़ें",
      alMukhtasarRights: "अल-मुख़्तसर तफ़सीर सेंटर (Tafsir Center) का प्रकाशन है (इलेक्ट्रॉनिक प्रकाशन अनुमत; मुद्रण अधिकार सुरक्षित)।",
      reportError: "सभी अनुवाद, तफ़सीर और फ़ुटनोट मूल प्रकाशित पाठ के अनुसार पूर्ण और निःशुल्क दिखाए गए हैं। किसी त्रुटि की सूचना दें:"
    }
  };

  let activeLang = loadLang();
  let allTafsirExpanded = false;
  const openSurahTafsir = new Set();
  const pendingLoads = {};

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
    if (window.JUZ_AMMA_LANG[lang]) {
      return Promise.resolve(window.JUZ_AMMA_LANG[lang]);
    }
    if (pendingLoads[lang]) return pendingLoads[lang];

    pendingLoads[lang] = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `data/juz-amma/${lang}.js`;
      s.async = true;
      s.onload = () => {
        if (window.JUZ_AMMA_LANG[lang]) {
          resolve(window.JUZ_AMMA_LANG[lang]);
        } else {
          reject(new Error(`Bundle loaded but window.JUZ_AMMA_LANG["${lang}"] missing`));
        }
      };
      s.onerror = () => reject(new Error(`Failed to load data/juz-amma/${lang}.js`));
      document.head.appendChild(s);
    });

    return pendingLoads[lang];
  }

  // Exact attribution line per IslamHouse / QuranEnc Rule 3
  function buildTranslationSourceHTML(metaTrans) {
    const ver = escapeHTML(metaTrans.version);
    const url = escapeHTML(metaTrans.browseUrl);
    if (metaTrans.isRowwad) {
      // Rowwad translations: "Source: QuranEnc.com" with translation name and version number
      return `<strong>Source: <a href="${url}" target="_blank" rel="noopener noreferrer">QuranEnc.com</a></strong> · ${escapeHTML(metaTrans.name)} (v${ver})`;
    }
    // Other translations: translator/author/publisher + version number + QuranEnc.com
    return `<strong>${escapeHTML(metaTrans.translatorOrPublisher)}</strong> (${escapeHTML(metaTrans.name)}, v${ver}) · Source: <a href="${url}" target="_blank" rel="noopener noreferrer">QuranEnc.com</a>`;
  }

  function buildTafsirSourceHTML(metaTafsir) {
    const ver = escapeHTML(metaTafsir.version);
    const url = escapeHTML(metaTafsir.browseUrl);
    const role = metaTafsir.translatorOrPublisher === "Tafsir Center" ? "Publisher" : "Author";
    return `<strong>${escapeHTML(metaTafsir.name)}</strong> · ${role}: ${escapeHTML(metaTafsir.translatorOrPublisher)} (v${ver}) · Source: <a href="${url}" target="_blank" rel="noopener noreferrer">QuranEnc.com</a>`;
  }

  function updateHeroAndToolbar(lang, bundle) {
    const copy = UI_COPY[lang] || UI_COPY.en;

    const kickerEl = document.getElementById("jaKicker");
    const titleEl = document.getElementById("jaTitle");
    const ledeEl = document.getElementById("jaLede");
    const searchEl = document.getElementById("searchInput");

    if (kickerEl) kickerEl.textContent = copy.kicker;
    if (titleEl) titleEl.textContent = copy.title;
    if (ledeEl) ledeEl.textContent = copy.lede;
    if (searchEl) searchEl.setAttribute("placeholder", copy.searchPlaceholder);

    // Highlight active language pill in Juz 'Amma toolbar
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

    // Official Attribution & Version Banner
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
    } else if (bundle.meta.tafsirBook) {
      const bk = bundle.meta.tafsirBook;
      tafsirLineHTML = `
        <div class="qe-attr-row qe-book-ref">
          <span class="qe-attr-tag">${escapeHTML(copy.englishTafsirNoteTitle)}</span>
          <span class="qe-attr-text">
            ${escapeHTML(copy.englishTafsirNoteBody)}
            <strong><a href="${escapeHTML(bk.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(bk.title)}</a></strong>
            (${escapeHTML(copy.authorLabel)}: ${escapeHTML(bk.author)}, ${escapeHTML(copy.sourcePrefix)} <a href="${escapeHTML(bk.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(bk.source)}</a>).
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

  function renderSurahs(lang, bundle) {
    const copy = UI_COPY[lang] || UI_COPY.en;
    const transMeta = bundle.meta.translation;
    const tafMeta = bundle.meta.tafsir;
    const transSourceHTML = buildTranslationSourceHTML(transMeta);
    const tafSourceHTML = tafMeta ? buildTafsirSourceHTML(tafMeta) : "";
    const textDir = transMeta.dir || "ltr";

    for (let s = 78; s <= 114; s++) {
      const card = document.getElementById("s" + s);
      if (!card) continue;

      const rows = bundle.surahs[s];
      if (!rows || !rows.length) continue;

      // 1. Update verbatim translation inside .translation
      const transEl = card.querySelector(".translation");
      if (transEl) {
        transEl.setAttribute("dir", textDir);
        transEl.setAttribute("lang", lang);
        transEl.innerHTML = rows
          .map((r) => `<span class="qe-ayah"><span class="tn">${r.a}</span>${formatVerbatimHTML(r.t)}</span>`)
          .join(" ");
      }

      // 2. Render or update the QuranEnc metadata/footnotes/tafsir mount right after .translation
      let qeBox = card.querySelector(".qe-dynamic-box");
      if (!qeBox) {
        qeBox = document.createElement("div");
        qeBox.className = "qe-dynamic-box";
        if (transEl && transEl.parentNode) {
          transEl.insertAdjacentElement("afterend", qeBox);
        } else {
          card.appendChild(qeBox);
        }
      }

      // Collect ALL footnotes verbatim for this surah (NEVER hidden!)
      const footnotes = rows.filter((r) => r.f && r.f.trim());
      const footnotesHTML = footnotes.length
        ? `
          <div class="qe-footnotes" dir="${textDir}" lang="${lang}">
            <div class="qe-fn-head">${escapeHTML(copy.footnotesTitle)}</div>
            <ol class="qe-fn-list">
              ${footnotes
                .map(
                  (r) => `<li><span class="qe-fn-vnum">${escapeHTML(copy.ayahLabel)} ${r.a}:</span> <span class="qe-fn-txt">${formatVerbatimHTML(r.f)}</span></li>`
                )
                .join("")}
            </ol>
          </div>
        `
        : "";

      // Build Tafsir section (if tafsir exists for this language)
      let tafsirHTML = "";
      if (tafMeta) {
        const isOpen = allTafsirExpanded || openSurahTafsir.has(s);
        let bodyHTML = "";
        let tafFootnotesHTML = "";

        if (tafMeta.mode === "blocks" && bundle.tafsirBlocks && bundle.tafsirBlocks[s]) {
          bodyHTML = bundle.tafsirBlocks[s]
            .map(
              (blk) => `
              <div class="qe-tafsir-block">
                ${blk.label ? `<div class="qe-tafsir-range">${escapeHTML(blk.label)}</div>` : ""}
                <p class="qe-tafsir-p">${formatVerbatimHTML(blk.text)}</p>
              </div>`
            )
            .join("");
        } else {
          const tafRows = rows.filter((r) => r.taf && r.taf.trim());
          bodyHTML = tafRows
            .map((r) => {
              const trimmed = r.taf.trim();
              const hasLeadingNum = /^[\d\u09E6-\u09EF\u0966-\u096F\u0660-\u0669]+[\.\)]\s/.test(trimmed);
              const prefix = hasLeadingNum ? "" : `<span class="tn">${r.a}</span>`;
              return `<div class="qe-tafsir-ayah">${prefix}${formatVerbatimHTML(r.taf)}</div>`;
            })
            .join("");

          const tafFns = rows.filter((r) => r.taff && r.taff.trim());
          if (tafFns.length) {
            tafFootnotesHTML = `
              <div class="qe-footnotes qe-tafsir-fns" dir="${tafMeta.dir || textDir}" lang="${lang}">
                <div class="qe-fn-head">${escapeHTML(copy.tafsirFootnotesTitle)}</div>
                <ol class="qe-fn-list">
                  ${tafFns
                    .map(
                      (r) => `<li><span class="qe-fn-vnum">${r.a}.</span> <span class="qe-fn-txt">${formatVerbatimHTML(r.taff)}</span></li>`
                    )
                    .join("")}
                </ol>
              </div>
            `;
          }
        }

        tafsirHTML = `
          <div class="qe-tafsir-wrap">
            <button type="button" class="qe-tafsir-toggle" data-surah="${s}" aria-expanded="${isOpen}">
              <span>${escapeHTML(isOpen ? copy.hideTafsir : copy.readTafsir)}: <strong>${escapeHTML(tafMeta.name)}</strong> (v${escapeHTML(tafMeta.version)})</span>
              <span class="qe-chevron" aria-hidden="true">▾</span>
            </button>
            <div class="qe-tafsir-panel" ${isOpen ? "" : "hidden"}>
              <div class="qe-tafsir-body" dir="${tafMeta.dir || textDir}" lang="${lang}">
                ${bodyHTML}
              </div>
              ${tafFootnotesHTML}
              <div class="qe-source-line">${tafSourceHTML}</div>
            </div>
          </div>
        `;
      } else if (bundle.meta.tafsirBook) {
        const bk = bundle.meta.tafsirBook;
        tafsirHTML = `
          <div class="qe-en-tafsir-link">
            <span>${escapeHTML(copy.englishTafsirNoteTitle)}:</span>
            <a href="${escapeHTML(bk.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(bk.title)}</a>
            <span class="qe-en-author">(${escapeHTML(bk.author)})</span>
          </div>
        `;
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
          const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
          const next = !expanded;
          toggleBtn.setAttribute("aria-expanded", String(next));
          if (panel) panel.hidden = !next;
          if (next) openSurahTafsir.add(s);
          else openSurahTafsir.delete(s);
          const labelSpan = toggleBtn.querySelector("span:first-child");
          if (labelSpan) {
            labelSpan.innerHTML = `${escapeHTML(next ? copy.hideTafsir : copy.readTafsir)}: <strong>${escapeHTML(tafMeta.name)}</strong> (v${escapeHTML(tafMeta.version)})`;
          }
        });
      }
    }

    // Re-apply active search query if user already typed in #searchInput
    const searchInput = document.getElementById("searchInput");
    if (searchInput && searchInput.value.trim()) {
      searchInput.dispatchEvent(new Event("input"));
    }
  }

  async function applyLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) lang = "en";
    activeLang = lang;
    updateHeroAndToolbar(lang, window.JUZ_AMMA_LANG[lang] || null);

    try {
      const bundle = await loadLanguageBundle(lang);
      if (activeLang !== lang) return; // user switched again while loading
      updateHeroAndToolbar(lang, bundle);
      renderSurahs(lang, bundle);
    } catch (err) {
      const banner = document.getElementById("qeAttributionBanner");
      const copy = UI_COPY[lang] || UI_COPY.en;
      if (banner) {
        banner.innerHTML = `<p class="qe-banner-status qe-error">${escapeHTML(copy.loadErrorMsg)}</p>`;
      }
    }
  }

  let initialized = false;
  function boot() {
    if (initialized) return;
    initialized = true;

    // Wire inline Juz 'Amma language pills so they also sync the global header language switcher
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
        if (!allTafsirExpanded) openSurahTafsir.clear();
        const bundle = window.JUZ_AMMA_LANG[activeLang];
        if (bundle) {
          updateHeroAndToolbar(activeLang, bundle);
          renderSurahs(activeLang, bundle);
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
