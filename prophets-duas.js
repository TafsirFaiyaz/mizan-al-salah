/* Multilingual Verbatim QuranEnc Translations & Footnotes for Duas of the Prophets (55 Duas) */
(function () {
  "use strict";

  const STORAGE_LANG = "mizan_salah_lang";
  const SUPPORTED_LANGS = ["en", "ar", "bn", "ur", "hi", "id", "tr", "fr", "es", "ru", "fa", "de", "ms", "sw", "zh", "tl", "ml", "ta", "te", "as", "ps", "th", "vi", "bs", "it", "ku", "ug", "uz", "az", "ky", "si", "km", "ja", "sr", "pt", "nl", "sq", "ha", "so"];
  window.PROPHETS_DUAS_LANG = window.PROPHETS_DUAS_LANG || {};

  const UI_COPY = {
    en: {
      kicker: "Qur'anic Supplications",
      title: "Duas of the Prophets",
      lede: "Fifty-five authentic supplications of the Prophets from the Noble Qur'an with full vocalized Arabic, transliteration, verbatim 4-language QuranEnc translations with complete footnotes, context, and lessons.",
      searchPlaceholder: "Search a prophet, dua, verse, or theme...",
      footnotesTitle: "Footnotes (verbatim from published edition)",
      ayahLabel: "Ayah",
      translationLabel: "Official Qur'an Verse Translation",
      loadingMsg: "Loading official QuranEnc text...",
      loadErrorMsg: "Could not load the selected language bundle.",
      reportError: "All Qur'anic verse translations and footnotes are displayed verbatim and remain free. Report any textual error to"
    },
    bn: {
      kicker: "কুরআনের দোয়া",
      title: "নবীদের দোয়া (৫৫টি)",
      lede: "পবিত্র কুরআনে বর্ণিত নবীদের ৫৫টি প্রামাণ্য দোয়া: পূর্ণ আরবি, উচ্চারণ, QuranEnc-এর প্রামাণ্য বাংলা অনুবাদ, সম্পূর্ণ পাদটীকা, প্রেক্ষাপট ও শিক্ষাসহ।",
      searchPlaceholder: "নবী, দোয়া বা আয়াত খুঁজুন...",
      footnotesTitle: "পাদটীকা (মূল প্রকাশিত পাঠ অনুযায়ী সম্পূর্ণ)",
      ayahLabel: "আয়াত",
      translationLabel: "প্রামাণ্য কুরআন অনুবাদ",
      loadingMsg: "QuranEnc-এর প্রামাণ্য বাংলা অনুবাদ লোড হচ্ছে...",
      loadErrorMsg: "ভাষার ফাইল লোড করা যায়নি।",
      reportError: "সকল অনুবাদ ও পাদটীকা মূল প্রকাশিত পাঠ অনুযায়ী সম্পূর্ণ ও বিনামূল্যে প্রদর্শিত। কোনো ত্রুটি চোখে পড়লে জানান:"
    },
    ur: {
      kicker: "قرآنی دعائیں",
      title: "انبیاء کی دعائیں (55)",
      lede: "قرآن مجید میں مذکور انبیاء کرام کی 55 مستند دعائیں: مکمل عربی متن، تلفظ، QuranEnc کا مستند اردو ترجمہ، مکمل حواشی اور پس منظر کے ساتھ۔",
      searchPlaceholder: "نبی، دعا یا آیت تلاش کریں...",
      footnotesTitle: "حواشی (شائع شدہ متن کے مطابق مکمل)",
      ayahLabel: "آیت",
      translationLabel: "مستند قرآنی ترجمہ",
      loadingMsg: "QuranEnc کا مستند اردو ترجمہ لوڈ ہو رہا ہے...",
      loadErrorMsg: "زبان کی فائل لوڈ نہیں ہو سکی۔",
      reportError: "تمام تراجم اور حواشی اصل شائع شدہ متن کے مطابق مکمل اور مفت پیش کیے گئے ہیں۔ کسی بھی غلطی کی اطلاع دیں:"
    },
    hi: {
      kicker: "क़ुरआनी दुआएँ",
      title: "नबियों की दुआएँ (55)",
      lede: "पवित्र क़ुरआन में वर्णित पैग़ंबरों की 55 प्रामाणिक दुआएँ: पूर्ण अरबी, उच्चारण, QuranEnc का प्रामाणिक हिंदी अनुवाद, संपूर्ण फ़ुटनोट और संदर्भ सहित।",
      searchPlaceholder: "नबी, दुआ या आयत खोजें...",
      footnotesTitle: "फ़ुटनोट (मूल प्रकाशित पाठ के अनुसार संपूर्ण)",
      ayahLabel: "आयत",
      translationLabel: "प्रामाणिक क़ुरआन अनुवाद",
      loadingMsg: "QuranEnc का प्रामाणिक हिंदी अनुवाद लोड हो रहा है...",
      loadErrorMsg: "भाषा फ़ाइल लोड नहीं हो सकी।",
      reportError: "सभी अनुवाद और फ़ुटनोट मूल प्रकाशित पाठ के अनुसार पूर्ण और निःशुल्क दिखाए गए हैं। किसी त्रुटि की सूचना दें:"
    }
  };

  let activeLang = loadLang();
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

  function loadBundle(lang) {
    if (window.PROPHETS_DUAS_LANG[lang]) return Promise.resolve(window.PROPHETS_DUAS_LANG[lang]);
    if (pendingLoads[lang]) return pendingLoads[lang];
    pendingLoads[lang] = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `data/duas-prophets/${lang}.js`;
      s.async = true;
      s.onload = () => {
        if (window.PROPHETS_DUAS_LANG[lang]) resolve(window.PROPHETS_DUAS_LANG[lang]);
        else reject(new Error("Missing PROPHETS_DUAS_LANG[" + lang + "]"));
      };
      s.onerror = () => reject(new Error("Failed to load data/duas-prophets/" + lang + ".js"));
      document.head.appendChild(s);
    });
    return pendingLoads[lang];
  }

  function buildSourceHTML(metaTrans) {
    const ver = escapeHTML(metaTrans.version);
    const url = escapeHTML(metaTrans.browseUrl);
    if (metaTrans.isRowwad) {
      return `<strong>Source: <a href="${url}" target="_blank" rel="noopener noreferrer">QuranEnc.com</a></strong> · ${escapeHTML(metaTrans.name)} (v${ver})`;
    }
    return `<strong>${escapeHTML(metaTrans.translatorOrPublisher)}</strong> (${escapeHTML(metaTrans.name)}, v${ver}) · Source: <a href="${url}" target="_blank" rel="noopener noreferrer">QuranEnc.com</a>`;
  }

  function updateHero(lang, bundle) {
    const copy = UI_COPY[lang] || UI_COPY.en;
    const k = document.getElementById("qeKicker");
    const t = document.getElementById("qeTitle");
    const l = document.getElementById("qeLede");
    const s = document.getElementById("searchInput");
    if (k) k.textContent = copy.kicker;
    if (t) t.textContent = copy.title;
    if (l) l.textContent = copy.lede;
    if (s) s.setAttribute("placeholder", copy.searchPlaceholder);

    document.querySelectorAll(".qe-lang-btn").forEach((btn) => {
      const act = btn.dataset.lang === lang;
      btn.classList.toggle("active", act);
      btn.setAttribute("aria-pressed", String(act));
    });

    const banner = document.getElementById("qeAttributionBanner");
    if (!banner) return;
    if (!bundle) {
      banner.innerHTML = `<p class="qe-banner-status">${escapeHTML(copy.loadingMsg)}</p>`;
      return;
    }
    banner.innerHTML = `
      <div class="qe-attr-row">
        <span class="qe-attr-tag">${escapeHTML(copy.translationLabel)}</span>
        <span class="qe-attr-text">${buildSourceHTML(bundle.meta.translation)}</span>
      </div>
      <p class="qe-attr-foot">${escapeHTML(copy.reportError)} <a href="mailto:admin@islamhouse.com">admin@islamhouse.com</a>.</p>
    `;
  }

  function renderDuas(lang, bundle) {
    const copy = UI_COPY[lang] || UI_COPY.en;
    const meta = bundle.meta.translation;
    const srcHTML = buildSourceHTML(meta);
    const dir = meta.dir || "ltr";

    const cards = Array.from(document.querySelectorAll("article.dua"));
    cards.forEach((card, i) => {
      const verses = bundle.items[i + 1];
      if (!verses || !verses.length) return;

      const textHTML = verses
        .map((v) => (verses.length > 1 ? `<span class="tn">${v.a}</span>` : "") + formatVerbatimHTML(v.t))
        .join(" ");

      let meaningTarget = card.querySelector(".meaning .text") || card.querySelector(".meaning");
      let mountAfter = card.querySelector(".block.meaning") || meaningTarget;

      if (meaningTarget) {
        meaningTarget.setAttribute("dir", dir);
        meaningTarget.setAttribute("lang", lang);
        meaningTarget.classList.add("qe-verbatim-meaning");
        meaningTarget.innerHTML = textHTML;
      } else {
        // Card 55 (Dawud) has no .meaning element yet; insert one cleanly after .dua-head
        const block = document.createElement("div");
        block.className = "block meaning";
        block.innerHTML = `<div class="label">Official Qur'an Verse</div><div class="text qe-verbatim-meaning" dir="${dir}" lang="${lang}">${textHTML}</div>`;
        const head = card.querySelector(".dua-head");
        if (head) head.insertAdjacentElement("afterend", block);
        else card.appendChild(block);
        mountAfter = block;
      }

      let qeBox = card.querySelector(".qe-dynamic-box");
      if (!qeBox) {
        qeBox = document.createElement("div");
        qeBox.className = "qe-dynamic-box";
        if (mountAfter && mountAfter.parentNode) mountAfter.insertAdjacentElement("afterend", qeBox);
        else card.appendChild(qeBox);
      }

      const fns = verses.filter((v) => v.f && v.f.trim());
      const fnHTML = fns.length
        ? `
          <div class="qe-footnotes" dir="${dir}" lang="${lang}">
            <div class="qe-fn-head">${escapeHTML(copy.footnotesTitle)}</div>
            <ol class="qe-fn-list">
              ${fns
                .map(
                  (v) => `<li><span class="qe-fn-vnum">${escapeHTML(copy.ayahLabel)} ${v.s}:${v.a}:</span> <span class="qe-fn-txt">${formatVerbatimHTML(v.f)}</span></li>`
                )
                .join("")}
            </ol>
          </div>
        `
        : "";

      qeBox.innerHTML = `${fnHTML}<div class="qe-source-line">${srcHTML}</div>`;
    });

    const searchInput = document.getElementById("searchInput");
    if (searchInput && searchInput.value.trim()) {
      searchInput.dispatchEvent(new Event("input"));
    }
  }

  async function applyLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) lang = "en";
    activeLang = lang;
    updateHero(lang, window.PROPHETS_DUAS_LANG[lang] || null);
    try {
      const bundle = await loadBundle(lang);
      if (activeLang !== lang) return;
      updateHero(lang, bundle);
      renderDuas(lang, bundle);
    } catch {
      const banner = document.getElementById("qeAttributionBanner");
      if (banner) {
        banner.innerHTML = `<p class="qe-banner-status qe-error">${escapeHTML((UI_COPY[lang] || UI_COPY.en).loadErrorMsg)}</p>`;
      }
    }
  }

  function boot() {
    if (initialized) return;
    initialized = true;

    document.querySelectorAll(".qe-lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.lang;
        const globalSelect = document.getElementById("langSelect");
        if (globalSelect && globalSelect.value !== next) {
          globalSelect.value = next;
          globalSelect.dispatchEvent(new Event("change"));
        } else {
          applyLanguage(next);
        }
      });
    });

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
