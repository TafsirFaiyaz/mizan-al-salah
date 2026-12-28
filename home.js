(function () {
  "use strict";

  const DATA = window.SALAH_DATA || { dailyPrayers: [], extraPrayers: [], worshipCycle: [] };
  const PORTAL = window.PORTAL_DATA || { featuredNames: [], quickIndex: [] };
  const I18N = window.SALAH_I18N || { ui: { en: {} } };

  const STORAGE_LANG = "mizan_salah_lang";
  let currentLang = loadLang();

  // Build flat hadith search index for cross-site search on homepage
  const ALL_HADITHS = [];
  (DATA.dailyPrayers || []).forEach((prayer) => {
    prayer.units.forEach((unit) => {
      unit.hadiths.forEach((h) => {
        ALL_HADITHS.push({
          ...h,
          prayerId: prayer.id,
          prayerName: prayer.name,
          unitTitle: unit.title,
          href: "salah.html?wakt=" + encodeURIComponent(prayer.id) + "&unit=" + encodeURIComponent(unit.id)
        });
      });
    });
  });

  (DATA.extraPrayers || []).forEach((extra) => {
    extra.hadiths.forEach((h) => {
      ALL_HADITHS.push({
        ...h,
        extraId: extra.id,
        prayerName: extra.name,
        unitTitle: extra.shortTitle || extra.name,
        href: "salah.html?extra=" + encodeURIComponent(extra.id)
      });
    });
  });

  function loadLang() {
    try {
      const raw = localStorage.getItem(STORAGE_LANG);
      const parsed = raw ? JSON.parse(raw) : "en";
      return I18N.ui[parsed] ? parsed : "en";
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

  function t(key) {
    const pack = I18N.ui[currentLang] || I18N.ui.en || {};
    return pack[key] !== undefined ? pack[key] : (I18N.ui.en && I18N.ui.en[key]) || key;
  }

  function applyStaticStrings() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = t(el.dataset.i18n);
      if (val) el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const val = t(el.dataset.i18nPlaceholder);
      if (val) el.setAttribute("placeholder", val);
    });
  }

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

  function renderPrayerWindowCard() {
    const clockEl = document.getElementById("homeLiveClock");
    const titleEl = document.getElementById("homeWindowTitle");
    const descEl = document.getElementById("homeWindowDesc");
    const cardEl = document.getElementById("prayerWindowCard");
    if (!clockEl || !DATA.worshipCycle || !DATA.worshipCycle.length) return;

    const now = new Date();
    const hour = now.getHours();
    clockEl.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const activeSlot =
      DATA.worshipCycle.find((slot) => {
        if (slot.startHour <= slot.endHour) return hour >= slot.startHour && hour < slot.endHour;
        return hour >= slot.startHour || hour < slot.endHour;
      }) || DATA.worshipCycle[0];

    if (activeSlot) {
      if (titleEl) titleEl.textContent = `${activeSlot.label} · ${activeSlot.timeRange}`;
      if (descEl) descEl.textContent = activeSlot.hint;
      if (cardEl) {
        const href =
          activeSlot.targetType === "daily"
            ? "salah.html?wakt=" + encodeURIComponent(activeSlot.targetId)
            : "salah.html?extra=" + encodeURIComponent(activeSlot.targetId);
        cardEl.setAttribute("href", href);
      }
    }
  }

  function renderPortalBento() {
    const grid = document.getElementById("portalBentoGrid");
    if (!grid) return;
    const l = currentLang;
    const spot = getTodaySpotlightName();

    const bentoCards = [
      {
        wide: true,
        accent: "featured-emerald",
        kicker: { en: "Salah & Authentic Hadith", bn: "নামাজ ও সহিহ হাদিস", ur: "نماز اور مستند احادیث", hi: "नमाज़ व सहीह हदीस" },
        title: { en: "Salah Virtues, Rak'ah Breakdown & Sharh", bn: "প্রতিটি রাকাতের সহিহ হাদিস ও প্রামাণ্য শরাহ", ur: "ہر رکعت کی مستند احادیث اور معتبر شرح", hi: "हर रकात की सहीह हदीस व प्रामाणिक शरह" },
        arabic: "مِيزَانُ الصَّلَاة",
        desc: {
          en: "Every Sunnah, Fard, Nafl, and Witr unit across the 5 daily prayers and 10 extra prayers, with classical commentary in 4 languages and a 12-Rawatib tracker.",
          bn: "পাঁচ ওয়াক্তের প্রতিটি সুন্নাত, ফরজ ও নফল এবং দুহা-তাহাজ্জুদসহ ১০টি অতিরিক্ত নামাজের রাকাতভিত্তিক বিশ্লেষণ, ৪ ভাষায় প্রামাণ্য শরাহ ও ১২ রাওয়াতিব ট্র্যাকার।",
          ur: "پانچ وقت کی ہر سنت، فرض و نفل اور چاشت و تہجد سمیت 10 نوافل کی رکعت وار تفصیل، 4 زبانوں میں مستند شرح اور 12 رواتب ٹریکر۔",
          hi: "पाँच वक़्त की हर सुन्नत, फ़र्ज़ व नफ़्ल तथा दुहा-तहज्जुद सहित 10 नवाफ़िल का रकात-वार विवरण, 4 भाषाओं में शरह और 12 रवातिब ट्रैकर।"
        },
        count: "5 Wakt · 10 Nawafil · 61 Citations",
        ctaHref: "salah.html",
        pills: [
          { label: "Fajr", href: "salah.html?wakt=fajr" },
          { label: "Zuhr", href: "salah.html?wakt=zuhr" },
          { label: "Asr", href: "salah.html?wakt=asr" },
          { label: "Maghrib", href: "salah.html?wakt=maghrib" },
          { label: "Isha & Witr", href: "salah.html?wakt=isha" },
          { label: "Duha", href: "salah.html?extra=duha" },
          { label: "Tahajjud", href: "salah.html?extra=tahajjud" },
          { label: "12 Rawatib Tracker", href: "salah.html?view=tracker" }
        ]
      },
      {
        wide: true,
        accent: "featured-gold",
        kicker: { en: "Al-Qur'an · 30th Juz", bn: "আল-কুরআন · ৩০তম পারা", ur: "القرآن · تیسواں پارہ", hi: "अल-क़ुरआन · 30वाँ पारा" },
        title: { en: "Juz 'Amma: All 37 Surahs", bn: "জুয আম্মা: সম্পূর্ণ ৩৭টি সূরা", ur: "جزء عمّ: مکمل 37 سورتیں", hi: "जुज़ अम्मा: सभी 37 सूरतें" },
        arabic: "جُزْءُ عَمَّ",
        desc: {
          en: "Surahs 78 to 114 in full vocalized Arabic with official 4-language QuranEnc translations, complete footnotes, and authentic tafsirs (Al-Mukhtasar & Tafsir As-Saadi).",
          bn: "সূরা আন-নাবা থেকে আন-নাস পর্যন্ত ৩৭টি সূরা, পূর্ণ আরবি, QuranEnc-এর প্রামাণ্য ৪ ভাষার অনুবাদ, সম্পূর্ণ পাদটীকা ও তাফসির আল-মুখতাসারসহ।",
          ur: "سورۃ النبأ سے سورۃ الناس تک مکمل 37 سورتیں اعراب، QuranEnc کے 4 زبانوں کے مستند تراجم، مکمل حواشی اور تفسیر السعدی کے ساتھ۔",
          hi: "सूरह अन-नबा से अन-नास तक सभी 37 सूरतें पूर्ण अरबी, QuranEnc के 4 भाषाओं के प्रामाणिक अनुवाद, संपूर्ण फ़ुटनोट और तफ़सीर अल-मुख़्तसर सहित।"
        },
        count: "37 Surahs · 4 Languages + Tafsir",
        ctaHref: "juz-amma.html",
        pills: [
          { label: "An-Naba (78)", href: "juz-amma.html#s78" },
          { label: "Ad-Duha (93)", href: "juz-amma.html#s93" },
          { label: "Ash-Sharh (94)", href: "juz-amma.html#s94" },
          { label: "Al-Qadr (97)", href: "juz-amma.html#s97" },
          { label: "Al-Ikhlas (112)", href: "juz-amma.html#s112" },
          { label: "Al-Falaq (113)", href: "juz-amma.html#s113" },
          { label: "An-Nas (114)", href: "juz-amma.html#s114" }
        ]
      },
      {
        kicker: { en: "Qur'anic Supplications", bn: "কুরআনের দোয়া", ur: "قرآنی دعائیں", hi: "क़ुरआनी दुआएँ" },
        title: { en: "Duas of the Prophets", bn: "নবীদের ৫৫টি দোয়া", ur: "انبیاء کی 55 دعائیں", hi: "नबियों की 55 दुआएँ" },
        arabic: "دَعَوَاتُ الأَنْبِيَاء",
        desc: {
          en: "Fifty-five authentic supplications from 13 prophets: Adam, Nuh, Ibrahim, Yusuf, Musa, Yunus, Ayyub, and Muhammad (ﷺ).",
          bn: "১৩ জন নবীর ৫৫টি দোয়া, আরবি, উচ্চারণ, অর্থ, প্রেক্ষাপট ও শিক্ষাসহ।",
          ur: "13 انبیاء کی 55 مستند دعائیں عربی، تلفظ، ترجمہ اور پس منظر کے ساتھ۔",
          hi: "13 पैग़ंबरों की 55 प्रामाणिक दुआएँ अरबी, उच्चारण, अर्थ और संदर्भ सहित।"
        },
        count: "55 Duas · 13 Prophets",
        ctaHref: "duas-of-the-prophets.html",
        pills: [
          { label: "Adam", href: "duas-of-the-prophets.html#adam" },
          { label: "Ibrahim", href: "duas-of-the-prophets.html#ibrahim" },
          { label: "Yunus", href: "duas-of-the-prophets.html#yunus" },
          { label: "Musa", href: "duas-of-the-prophets.html#musa" },
          { label: "Muhammad ﷺ", href: "duas-of-the-prophets.html#muhammad" }
        ]
      },
      {
        kicker: { en: "Daily & Milestone Duas", bn: "জীবনের বিশেষ দোয়া", ur: "زندگی کے مراحل", hi: "जीवन के पड़ाव" },
        title: { en: "Duas for Life's Milestones", bn: "জীবনের নানা পর্যায়ের দোয়া", ur: "زندگی کے مراحل کی دعائیں", hi: "जीवन के पड़ावों की दुआएँ" },
        arabic: "أَدْعِيَةُ الحَيَاة",
        desc: {
          en: "Authentic duas for exams, new jobs, marriage, a new baby, illness, grief, anxiety, debt, and travel.",
          bn: "পরীক্ষা, নতুন চাকরি, বিবাহ, সন্তান, অসুস্থতা, দুশ্চিন্তা, ঋণ ও সফরের ২৭টি মাসনূন দোয়া।",
          ur: "امتحانات، نئی ملازمت، نکاح، اولاد، بیماری، پریشانی، قرض اور سفر کی 27 دعائیں۔",
          hi: "परीक्षा, नई नौकरी, विवाह, संतान, बीमारी, चिंता, क़र्ज़ और यात्रा की 27 दुआएँ।"
        },
        count: "27 Duas · 8 Moments",
        ctaHref: "duas-life-milestones.html",
        pills: [
          { label: "Exams & Study", href: "duas-life-milestones.html#study" },
          { label: "Marriage", href: "duas-life-milestones.html#marriage" },
          { label: "Illness", href: "duas-life-milestones.html#illness" },
          { label: "Debt & Relief", href: "duas-life-milestones.html#debt" },
          { label: "Travel", href: "duas-life-milestones.html#travel" }
        ]
      },
      {
        kicker: { en: "Asma ul-Husna", bn: "আসমাউল হুসনা", ur: "اسماء الحسنیٰ", hi: "अस्मा उल-हुस्ना" },
        title: { en: "The 99 Names of Allah", bn: "আল্লাহর ৯৯টি সুন্দর নাম", ur: "اللہ کے 99 نام", hi: "अल्लाह के 99 नाम" },
        arabic: "أَسْمَاءُ اللَّهِ الْحُسْنَى",
        desc: {
          en: "Every Beautiful Name in Arabic with transliteration, meaning, and reflection, searchable and numbered 1 to 99.",
          bn: "আরবি, উচ্চারণ, অর্থ ও তাৎপর্যসহ আল্লাহর ৯৯টি গুণবাচক নাম।",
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
          en: "The good tree, the mirage, darkness in the deep sea, and the spider's house: vivid verses with reflection.",
          bn: "উত্তম বৃক্ষ, মরীচিকা, গভীর সাগরের অন্ধকার ও মাকড়সার ঘর: কুরআনের ২৩টি জীবন্ত উপমা ও শিক্ষা।",
          ur: "پاکیزہ درخت، سراب، گہرے سمندر کی تاریکیاں اور مکڑی کا گھر: 23 قرآنی امثال۔",
          hi: "अच्छा वृक्ष, मृगतृष्णा, गहरे सागर का अंधकार और मकड़ी का घर: 23 क़ुरआनी मिसालें।"
        },
        count: "23 Parables · 4 Languages + Tafsir",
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
        count: "50 Verses · 4 Languages + Tafsir",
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
          .map((p) => `<a class="bento-pill" href="${escapeHTML(p.href)}">${escapeHTML(p.label)}</a>`)
          .join("");

        return `
          <article class="bento-card ${card.wide ? "wide" : ""} ${card.accent || ""}">
            <div>
              <div class="bento-top">
                <span class="bento-kicker">${escapeHTML(card.kicker[l] || card.kicker.en)}</span>
                <span class="bento-ar" lang="ar" dir="rtl">${escapeHTML(card.arabic)}</span>
              </div>
              <h3><a href="${escapeHTML(card.ctaHref)}">${escapeHTML(card.title[l] || card.title.en)}</a></h3>
              <p class="bento-desc">${escapeHTML(card.desc[l] || card.desc.en)}</p>
              <div class="bento-pills">${pillsHTML}</div>
            </div>
            <div class="bento-footer">
              <span class="bento-count">${escapeHTML(card.count)}</span>
              <a class="bento-cta" href="${escapeHTML(card.ctaHref)}">${escapeHTML(t("libraryOpenBtn"))}</a>
            </div>
          </article>
        `;
      })
      .join("");
  }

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

    const hadithMatches = ALL_HADITHS.filter((h) =>
      [h.reward, h.english, h.reference, h.prayerName, h.unitTitle].join(" ").toLowerCase().includes(q)
    ).slice(0, 4);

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
      .map(
        (h) => `
      <a class="omni-item" href="${escapeHTML(h.href)}">
        <span class="omni-item-title">${escapeHTML(h.reward)} (${escapeHTML(h.reference)})</span>
        <span class="omni-item-type">${escapeHTML(h.prayerName)}</span>
      </a>`
      )
      .join("");

    const allHref = "salah.html?view=search&q=" + encodeURIComponent(query.trim());
    drop.innerHTML =
      portalHTML +
      hadithHTML +
      `<a class="omni-footer-btn" href="${escapeHTML(allHref)}">${escapeHTML(t("searchAllHadithsLink"))}</a>`;
    drop.hidden = false;
  }

  const RESUME_LABELS = {
    en: { tag: "Continue reading", sep: "·" },
    bn: { tag: "পড়া চালিয়ে যান", sep: "·" },
    ur: { tag: "مطالعہ جاری رکھیں", sep: "·" },
    hi: { tag: "पढ़ना जारी रखें", sep: "·" }
  };

  function renderResumePill() {
    const wrap = document.getElementById("resumePillWrap");
    if (!wrap) return;
    let saved = null;
    try {
      const raw = localStorage.getItem("mizan_last_read");
      saved = raw ? JSON.parse(raw) : null;
    } catch {
      saved = null;
    }
    if (!saved || !saved.href || !saved.label) {
      wrap.hidden = true;
      wrap.innerHTML = "";
      return;
    }
    const lbl = RESUME_LABELS[currentLang] || RESUME_LABELS.en;
    wrap.innerHTML = `
      <div class="resume-pill">
        <a class="resume-link" href="${escapeHTML(saved.href)}">
          <span class="resume-tag">${escapeHTML(lbl.tag)}</span>
          <span>${escapeHTML(saved.label)} →</span>
        </a>
        <button type="button" class="resume-dismiss" id="dismissResumeBtn" aria-label="Dismiss continue reading">&times;</button>
      </div>
    `;
    wrap.hidden = false;
    const dismissBtn = document.getElementById("dismissResumeBtn");
    if (dismissBtn) {
      dismissBtn.addEventListener("click", () => {
        try {
          localStorage.removeItem("mizan_last_read");
        } catch {
          // ignore
        }
        wrap.hidden = true;
      });
    }
  }

  function renderAll() {
    applyStaticStrings();
    renderPortalBento();
    renderDailySpotlight();
    renderPrayerWindowCard();
    renderResumePill();
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderAll();

    const heroSearch = document.getElementById("heroSearchInput");
    const drop = document.getElementById("omniDropdown");
    if (heroSearch) {
      heroSearch.addEventListener("input", () => renderOmniDropdown(heroSearch.value));
      heroSearch.addEventListener("focus", () => {
        if (heroSearch.value.trim()) renderOmniDropdown(heroSearch.value);
      });
    }

    document.addEventListener("click", (e) => {
      if (drop && !e.target.closest(".quick-search-wrap")) {
        drop.hidden = true;
      }
    });

    window.addEventListener("mizan:langchange", (e) => {
      const next = e.detail && e.detail.lang;
      if (next && I18N.ui[next]) {
        currentLang = next;
        renderAll();
      }
    });

    setInterval(renderPrayerWindowCard, 60000);
  });
})();
