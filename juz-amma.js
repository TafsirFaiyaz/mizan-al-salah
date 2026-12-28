(function () {
  "use strict";

  const STORAGE_LANG = "mizan_salah_lang";
  const STORAGE_VIEW = "mizan_juz_view_mode";
  const STORAGE_RECITER = "mizan_juz_reciter";
  const STORAGE_HIFZ = "mizan_hifz_surahs";
  const SUPPORTED_LANGS = ["en", "bn", "ur", "hi"];
  window.JUZ_AMMA_LANG = window.JUZ_AMMA_LANG || {};

  const RECITERS = {
    alafasy: {
      name: "Mishary Alafasy",
      url: (s) => `https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/${String(s).padStart(3, "0")}.mp3`
    },
    husary: {
      name: "Mahmoud Al-Husary",
      url: (s) => `https://download.quranicaudio.com/quran/mahmood_khaleel_al-husaree/${String(s).padStart(3, "0")}.mp3`
    },
    minshawi: {
      name: "Al-Minshawi",
      url: (s) => `https://server10.mp3quran.net/minsh/${String(s).padStart(3, "0")}.mp3`
    }
  };

  const UI_COPY = {
    en: {
      kicker: "The Thirtieth Part",
      title: "Juz 'Amma",
      lede: "The thirtieth and final part of the Qur'an (Surahs 78 to 114) with full vocalized Arabic, official QuranEnc translations with complete footnotes in four languages, authentic tafsirs, calm audio recitation, key themes, and lessons.",
      searchPlaceholder: "Search a surah, verse, footnote, or theme...",
      modeMushaf: "Mushaf",
      modeVbv: "Verse-by-Verse",
      listenLabel: "Listen",
      pauseLabel: "Pause",
      audioErr: "Audio unavailable offline",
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
      authorLabel: "Author",
      translationLabel: "Official Translation",
      tafsirLabel: "Official Tafsir",
      englishTafsirNoteTitle: "English Tafsir Reference (IslamHouse.com)",
      englishTafsirNoteBody: "QuranEnc does not currently publish a complete English tafsir. For concise commentary on Juz 'Amma, refer to the official IslamHouse.com book:",
      alMukhtasarRights: "Al-Mukhtasar is published by Tafsir Center for Quranic Studies (electronic publishing permitted; print rights reserved).",
      reportError: "All texts and footnotes are displayed in full exactly as published and remain free. Report any textual error to"
    },
    bn: {
      kicker: "ত্রিশতম পারা",
      title: "জুয আম্মা",
      lede: "পবিত্র কুরআনের ত্রিশতম পারা (সূরা আন-নাবা ৭৮ থেকে আন-নাস ১১৪): পূর্ণ আরবি পাঠ, QuranEnc-এর প্রামাণ্য বাংলা অনুবাদ, সম্পূর্ণ পাদটীকা, তাফসির আল-মুখতাসার এবং শান্ত তিলাওয়াতসহ।",
      searchPlaceholder: "সূরা, আয়াত, অনুবাদ বা তাফসির খুঁজুন...",
      modeMushaf: "মুসহাফ",
      modeVbv: "আয়াতভিত্তিক",
      listenLabel: "শুনুন",
      pauseLabel: "বিরতি",
      audioErr: "অফলাইনে অডিও চালু করা যায়নি",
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
      authorLabel: "লেখক",
      translationLabel: "প্রামাণ্য অনুবাদ",
      tafsirLabel: "প্রামাণ্য তাফসির",
      englishTafsirNoteTitle: "ইংরেজি তাফসির তথ্যসূত্র (IslamHouse.com)",
      englishTafsirNoteBody: "QuranEnc-এ বর্তমানে সম্পূর্ণ ইংরেজি তাফসির প্রকাশিত হয়নি। জুয আম্মার ব্যাখ্যার জন্য IslamHouse.com-এর বইটি দেখুন:",
      alMukhtasarRights: "আল-মুখতাসার তাফসির সেন্টার (Tafsir Center) কর্তৃক প্রকাশিত (ইলেকট্রনিক প্রকাশ অনুমোদিত; মুদ্রণ স্বত্ব সংরক্ষিত)।",
      reportError: "সকল অনুবাদ, তাফসির ও পাদটীকা মূল প্রকাশিত পাঠ অনুযায়ী সম্পূর্ণ ও বিনামূল্যে প্রদর্শিত। কোনো ত্রুটি চোখে পড়লে জানান:"
    },
    ur: {
      kicker: "تیسواں پارہ",
      title: "جزء عمّ",
      lede: "قرآن مجید کا تیسواں اور آخری پارہ (سورۃ النبأ 78 تا سورۃ الناس 114): مکمل عربی متن، QuranEnc کا مستند اردو ترجمہ، مکمل حواشی، تفسیر السعدی اور پُرسکون تلاوت کے ساتھ۔",
      searchPlaceholder: "سورت، آیت، ترجمہ یا تفسیر تلاش کریں...",
      modeMushaf: "مصحف",
      modeVbv: "آیت بہ آیت",
      listenLabel: "سنیں",
      pauseLabel: "روکیں",
      audioErr: "آڈیو دستیاب نہیں",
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
      authorLabel: "مصنف",
      translationLabel: "مستند ترجمہ",
      tafsirLabel: "مستند تفسیر",
      englishTafsirNoteTitle: "انگریزی تفسیر حوالہ (IslamHouse.com)",
      englishTafsirNoteBody: "QuranEnc پر فی الحال مکمل انگریزی تفسیر موجود نہیں ہے۔ جزء عمّ کی شرح کے لیے IslamHouse.com کی کتاب دیکھیں:",
      alMukhtasarRights: "المختصر تفسیر سینٹر (Tafsir Center) کی اشاعت ہے۔",
      reportError: "تمام تراجم، تفاسیر اور حواشی اصل شائع شدہ متن کے مطابق مکمل اور مفت پیش کیے گئے ہیں۔ کسی بھی غلطی کی اطلاع دیں:"
    },
    hi: {
      kicker: "तीसवाँ पारा",
      title: "जुज़ अम्मा",
      lede: "पवित्र क़ुरआन का तीसवाँ और अंतिम पारा (सूरह अन-नबा 78 से अन-नास 114): पूर्ण अरबी पाठ, QuranEnc का प्रामाणिक हिंदी अनुवाद, संपूर्ण फ़ुटनोट, तफ़सीर अल-मुख़्तसर और शांत तिलावत सहित।",
      searchPlaceholder: "सूरह, आयत, अनुवाद या तफ़सीर खोजें...",
      modeMushaf: "मुसहफ़",
      modeVbv: "आयत-दर-आयत",
      listenLabel: "सुनें",
      pauseLabel: "रोकें",
      audioErr: "ऑडियो उपलब्ध नहीं",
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
      authorLabel: "लेखक",
      translationLabel: "प्रामाणिक अनुवाद",
      tafsirLabel: "प्रामाणिक तफ़सीर",
      englishTafsirNoteTitle: "अंग्रेज़ी तफ़सीर संदर्भ (IslamHouse.com)",
      englishTafsirNoteBody: "QuranEnc पर वर्तमान में पूर्ण अंग्रेज़ी तफ़सीर उपलब्ध नहीं है। जुज़ अम्मा की व्याख्या के लिए IslamHouse.com की पुस्तक देखें:",
      alMukhtasarRights: "अल-मुख़्तसर तफ़सीर सेंटर (Tafsir Center) का प्रकाशन है (इलेक्ट्रॉनिक प्रकाशन अनुमत; मुद्रण अधिकार सुरक्षित)।",
      reportError: "सभी अनुवाद, तफ़सीर और फ़ुटनोट मूल प्रकाशित पाठ के अनुसार पूर्ण और निःशुल्क दिखाए गए हैं। किसी त्रुटि की सूचना दें:"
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

  function toArabicIndic(num) {
    const digits = "٠١٢٣٤٥٦٧٨٩";
    return String(num).replace(/\d/g, (d) => digits[Number(d)]);
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  let activeLang = loadStorage(STORAGE_LANG, "en");
  if (!SUPPORTED_LANGS.includes(activeLang)) activeLang = "en";
  let viewMode = loadStorage(STORAGE_VIEW, "mushaf");
  if (viewMode !== "mushaf" && viewMode !== "vbv") viewMode = "mushaf";
  let reciterKey = loadStorage(STORAGE_RECITER, "alafasy");
  if (!RECITERS[reciterKey]) reciterKey = "alafasy";

  let allTafsirExpanded = false;
  let hifzMode = false;
  let hifzBlurTarget = "translation"; // translation | arabic
  let audioLoop = false;
  const memorizedSurahs = new Set(loadStorage(STORAGE_HIFZ, []));
  const openSurahTafsir = new Set();
  const pendingLoads = {};
  const arabicAyatCache = {};

  function updateHifzSummary() {
    const el = document.getElementById("qeHifzCount");
    if (el) el.textContent = `${memorizedSurahs.size}/37`;
  }

  function applyHifzClasses() {
    document.body.classList.toggle("juz-hifz-mode", hifzMode);
    document.body.setAttribute("data-hifz-blur", hifzMode ? hifzBlurTarget : "none");
    const subbar = document.getElementById("qeHifzSubbar");
    if (subbar) subbar.hidden = !hifzMode;
    const hBtn = document.getElementById("qeHifzBtn");
    if (hBtn) {
      hBtn.classList.toggle("active", hifzMode);
      hBtn.setAttribute("aria-pressed", String(hifzMode));
    }
    if (!hifzMode) {
      document.querySelectorAll(".hifz-revealed").forEach((el) => el.classList.remove("hifz-revealed"));
    }
  }

  // Single shared audio player so only one surah plays at a time
  let audioEl = null;
  let playingSurah = null;

  function ensureAudio() {
    if (audioEl) return audioEl;
    if (typeof Audio === "undefined") return null;
    audioEl = new Audio();
    audioEl.preload = "none";

    audioEl.addEventListener("timeupdate", () => {
      if (!playingSurah) return;
      const bar = document.querySelector(`#s${playingSurah} .qe-audio-fill`);
      const timeEl = document.querySelector(`#s${playingSurah} .qe-audio-time`);
      if (bar && audioEl.duration) {
        bar.style.width = ((audioEl.currentTime / audioEl.duration) * 100).toFixed(1) + "%";
      }
      if (timeEl) {
        timeEl.textContent = `${formatTime(audioEl.currentTime)} / ${formatTime(audioEl.duration)}`;
      }
    });

    audioEl.addEventListener("ended", () => {
      playingSurah = null;
      refreshAudioButtons();
    });

    audioEl.addEventListener("error", () => {
      const s = playingSurah;
      playingSurah = null;
      refreshAudioButtons();
      if (s) {
        const timeEl = document.querySelector(`#s${s} .qe-audio-time`);
        if (timeEl) timeEl.textContent = (UI_COPY[activeLang] || UI_COPY.en).audioErr;
      }
    });

    return audioEl;
  }

  function refreshAudioButtons() {
    const copy = UI_COPY[activeLang] || UI_COPY.en;
    document.querySelectorAll(".qe-audio-btn").forEach((btn) => {
      const s = Number(btn.dataset.surah);
      const isPlaying = playingSurah === s && audioEl && !audioEl.paused;
      btn.classList.toggle("playing", isPlaying);
      btn.setAttribute("aria-pressed", String(isPlaying));
      const lbl = btn.querySelector(".qe-audio-lbl");
      const icon = btn.querySelector(".qe-audio-icon");
      if (lbl) lbl.textContent = isPlaying ? copy.pauseLabel : copy.listenLabel;
      if (icon) icon.textContent = isPlaying ? "⏸" : "▶";
      const strip = btn.closest("article.card")?.querySelector(".qe-audio-strip");
      if (strip) strip.hidden = playingSurah !== s;
    });
  }

  function toggleSurahAudio(s) {
    const player = ensureAudio();
    if (!player) return;

    if (playingSurah === s && !player.paused) {
      player.pause();
      refreshAudioButtons();
      return;
    }

    const src = RECITERS[reciterKey].url(s);
    if (playingSurah !== s || player.src !== src) {
      playingSurah = s;
      player.src = src;
    }
    player.loop = audioLoop;
    const p = player.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        playingSurah = null;
        refreshAudioButtons();
      });
    }
    refreshAudioButtons();
  }

  function cacheArabicAyat() {
    for (let s = 78; s <= 114; s++) {
      const arEl = document.querySelector(`#s${s} .arabic.surah-text`);
      if (!arEl) continue;
      arabicAyatCache[s] = arEl.innerHTML
        .split(/<span class="vnum">[^<]+<\/span>/g)
        .map((part) => part.replace(/<[^>]+>/g, "").trim())
        .filter(Boolean);
    }
  }

  function injectAudioControls() {
    const copy = UI_COPY[activeLang] || UI_COPY.en;
    for (let s = 78; s <= 114; s++) {
      const card = document.getElementById("s" + s);
      if (!card || card.querySelector(".qe-audio-btn")) continue;
      const head = card.querySelector(".card-head");
      if (!head) continue;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "qe-audio-btn";
      btn.dataset.surah = String(s);
      btn.setAttribute("aria-pressed", "false");
      btn.innerHTML = `<span class="qe-audio-icon" aria-hidden="true">▶</span><span class="qe-audio-lbl">${escapeHTML(copy.listenLabel)}</span>`;
      btn.addEventListener("click", () => toggleSurahAudio(s));

      const loopBtn = document.createElement("button");
      loopBtn.type = "button";
      loopBtn.className = "qe-loop-btn";
      loopBtn.title = "Loop surah recitation for memorization";
      loopBtn.setAttribute("aria-pressed", "false");
      loopBtn.textContent = "↻ Loop";
      loopBtn.addEventListener("click", () => {
        audioLoop = !audioLoop;
        if (audioEl) audioEl.loop = audioLoop;
        document.querySelectorAll(".qe-loop-btn").forEach((b) => {
          b.classList.toggle("active", audioLoop);
          b.setAttribute("aria-pressed", String(audioLoop));
        });
      });

      const isMem = memorizedSurahs.has(s);
      card.classList.toggle("is-memorized", isMem);
      const memBtn = document.createElement("button");
      memBtn.type = "button";
      memBtn.className = `hifz-check-btn ${isMem ? "checked" : ""}`;
      memBtn.setAttribute("aria-pressed", String(isMem));
      memBtn.textContent = isMem ? "✓ Memorized" : "Mark Memorized";
      memBtn.addEventListener("click", () => {
        if (memorizedSurahs.has(s)) memorizedSurahs.delete(s);
        else memorizedSurahs.add(s);
        const nowMem = memorizedSurahs.has(s);
        card.classList.toggle("is-memorized", nowMem);
        memBtn.classList.toggle("checked", nowMem);
        memBtn.setAttribute("aria-pressed", String(nowMem));
        memBtn.textContent = nowMem ? "✓ Memorized" : "Mark Memorized";
        saveStorage(STORAGE_HIFZ, Array.from(memorizedSurahs));
        updateHifzSummary();
      });

      const actionsWrap = document.createElement("div");
      actionsWrap.className = "surah-head-actions";
      actionsWrap.appendChild(btn);
      actionsWrap.appendChild(loopBtn);
      actionsWrap.appendChild(memBtn);
      head.appendChild(actionsWrap);

      // Tap blurred Arabic or translation in Hifz mode to reveal
      card.addEventListener("click", (e) => {
        if (!hifzMode) return;
        const target = e.target.closest(".qe-vbv-ar, .qe-vbv-tr, .arabic.surah-text, .translation");
        if (target) target.classList.toggle("hifz-revealed");
      });

      const strip = document.createElement("div");
      strip.className = "qe-audio-strip";
      strip.hidden = true;
      strip.innerHTML = `
        <div class="qe-audio-bar"><div class="qe-audio-fill"></div></div>
        <span class="qe-audio-time">0:00 / 0:00</span>
      `;
      head.insertAdjacentElement("afterend", strip);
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
    const copy = UI_COPY[lang] || UI_COPY.en;

    const kickerEl = document.getElementById("jaKicker");
    const titleEl = document.getElementById("jaTitle");
    const ledeEl = document.getElementById("jaLede");
    const searchEl = document.getElementById("searchInput");

    if (kickerEl) kickerEl.textContent = copy.kicker;
    if (titleEl) titleEl.textContent = copy.title;
    if (ledeEl) ledeEl.textContent = copy.lede;
    if (searchEl) searchEl.setAttribute("placeholder", copy.searchPlaceholder);

    const mushafBtn = document.getElementById("qeModeMushafBtn");
    const vbvBtn = document.getElementById("qeModeVbvBtn");
    if (mushafBtn) {
      mushafBtn.textContent = copy.modeMushaf;
      mushafBtn.classList.toggle("active", viewMode === "mushaf");
      mushafBtn.setAttribute("aria-pressed", String(viewMode === "mushaf"));
    }
    if (vbvBtn) {
      vbvBtn.textContent = copy.modeVbv;
      vbvBtn.classList.toggle("active", viewMode === "vbv");
      vbvBtn.setAttribute("aria-pressed", String(viewMode === "vbv"));
    }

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

    refreshAudioButtons();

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
    const isVbv = viewMode === "vbv";

    for (let s = 78; s <= 114; s++) {
      const card = document.getElementById("s" + s);
      if (!card) continue;

      const rows = bundle.surahs[s];
      if (!rows || !rows.length) continue;

      const arEl = card.querySelector(".arabic.surah-text");
      const transEl = card.querySelector(".translation");

      if (arEl) arEl.hidden = isVbv;
      if (transEl) {
        transEl.hidden = isVbv;
        transEl.setAttribute("dir", textDir);
        transEl.setAttribute("lang", lang);
        transEl.innerHTML = rows
          .map((r) => `<span class="qe-ayah"><span class="tn">${r.a}</span>${formatVerbatimHTML(r.t)}</span>`)
          .join(" ");
      }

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

      let mainContentHTML = "";
      if (isVbv) {
        const arList = arabicAyatCache[s] || [];
        mainContentHTML = `
          <div class="qe-vbv-list">
            ${rows
              .map((r, idx) => {
                const arText = arList[idx] || "";
                const fnHTML =
                  r.f && r.f.trim()
                    ? `<div class="qe-vbv-fn" dir="${textDir}" lang="${lang}"><span class="qe-fn-vnum">${escapeHTML(copy.ayahLabel)} ${r.a}:</span> ${formatVerbatimHTML(r.f)}</div>`
                    : "";
                return `
                  <div class="qe-vbv-row">
                    ${arText ? `<div class="qe-vbv-ar arabic" lang="ar" dir="rtl">${escapeHTML(arText)} <span class="vnum">${toArabicIndic(r.a)}</span></div>` : ""}
                    <div class="qe-vbv-tr" dir="${textDir}" lang="${lang}"><span class="tn">${r.a}</span>${formatVerbatimHTML(r.t)}</div>
                    ${fnHTML}
                  </div>
                `;
              })
              .join("")}
          </div>
        `;
      } else {
        const footnotes = rows.filter((r) => r.f && r.f.trim());
        mainContentHTML = footnotes.length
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
      }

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
                      (r) => `<li><span class="qe-fn-vnum">${escapeHTML(copy.ayahLabel)} ${r.a}:</span> <span class="qe-fn-txt">${formatVerbatimHTML(r.taff)}</span></li>`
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
        ${mainContentHTML}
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
      if (activeLang !== lang) return;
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

    cacheArabicAyat();
    injectAudioControls();
    updateHifzSummary();

    const hifzBtn = document.getElementById("qeHifzBtn");
    if (hifzBtn) {
      hifzBtn.addEventListener("click", () => {
        hifzMode = !hifzMode;
        applyHifzClasses();
      });
    }

    document.querySelectorAll("[data-hifz-blur]").forEach((btn) => {
      btn.addEventListener("click", () => {
        hifzBlurTarget = btn.dataset.hifzBlur;
        document.querySelectorAll("[data-hifz-blur]").forEach((b) => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".hifz-revealed").forEach((el) => el.classList.remove("hifz-revealed"));
        applyHifzClasses();
      });
    });

    // Wire inline Juz 'Amma language pills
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

    // Wire Mushaf / Verse-by-Verse mode buttons
    document.querySelectorAll(".qe-view-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.dataset.viewMode;
        if (nextMode !== "mushaf" && nextMode !== "vbv") return;
        viewMode = nextMode;
        saveStorage(STORAGE_VIEW, viewMode);
        const bundle = window.JUZ_AMMA_LANG[activeLang];
        if (bundle) {
          updateHeroAndToolbar(activeLang, bundle);
          renderSurahs(activeLang, bundle);
        }
      });
    });

    // Wire Reciter selector
    const reciterSelect = document.getElementById("qeReciterSelect");
    if (reciterSelect) {
      reciterSelect.value = reciterKey;
      reciterSelect.addEventListener("change", () => {
        const next = reciterSelect.value;
        if (!RECITERS[next]) return;
        reciterKey = next;
        saveStorage(STORAGE_RECITER, reciterKey);
        if (playingSurah && audioEl && !audioEl.paused) {
          const s = playingSurah;
          audioEl.src = RECITERS[reciterKey].url(s);
          audioEl.play().catch(() => {});
        }
      });
    }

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
