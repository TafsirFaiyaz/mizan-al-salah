(function () {
  "use strict";

  const STORAGE_KEYS = {
    theme: "mizan_salah_theme",
    lang: "mizan_salah_lang",
    arabic: "mizan_salah_show_arabic"
  };

  const NAV_ITEMS = [
    { href: "index.html", key: "home", ar: "الرئيسية", count: "Portal" },
    { href: "salah.html", key: "salah", ar: "الصلاة", count: "61 Hadiths" },
    { href: "juz-amma.html", key: "juz", ar: "جزء عمّ", count: "37 Surahs" },
    { href: "duas-of-the-prophets.html", key: "prophetsDuas", ar: "دعوات الأنبياء", count: "55 Duas" },
    { href: "duas-life-milestones.html", key: "lifeDuas", ar: "أدعية الحياة", count: "27 Duas" },
    { href: "99-names-of-allah.html", key: "names", ar: "أسماء الله", count: "99 Names" },
    { href: "25-prophets.html", key: "prophets", ar: "٢٥ نبياً", count: "25 Prophets" },
    { href: "quranic-parables.html", key: "parables", ar: "أمثال القرآن", count: "23 Parables" },
    { href: "topical-verse-index.html", key: "topics", ar: "مواضيع القرآن", count: "50 Verses" }
  ];

  const SHELL_I18N = {
    en: {
      dir: "ltr",
      brandTitle: "Mizan al-Salah",
      brandSub: "Islamic Study Sanctuary",
      menuLabel: "All Collections",
      drawerTitle: "Browse All Collections",
      backHome: "← Home",
      browseAll: "All 8 Collections ▾",
      items: {
        home: "Home",
        salah: "Salah & Hadith",
        juz: "Juz 'Amma",
        prophetsDuas: "Prophets' Duas",
        lifeDuas: "Life Duas",
        names: "99 Names",
        prophets: "25 Prophets",
        parables: "Parables",
        topics: "Topical Verses"
      },
      resultsOf: "{shown} of {total} entries",
      footerNavHeading: "Explore",
      footerRefHeading: "References & Trusted Sources",
      footerNote: "Mizan al-Salah: unified Islamic sanctuary combining authentic Salah hadith & classical Sharh, Juz 'Amma, prophetic and life-milestone duas, 99 Names of Allah, 25 prophets, Qur'anic parables, and topical verses."
    },
    bn: {
      dir: "ltr",
      brandTitle: "মিযানুস সালাহ",
      brandSub: "ইসলামি স্টাডি লাইব্রেরি",
      menuLabel: "সব বিভাগ",
      drawerTitle: "সব বিভাগ দেখুন",
      backHome: "← মূল পাতা",
      browseAll: "সব ৮টি বিভাগ ▾",
      items: {
        home: "মূল পাতা",
        salah: "নামাজ ও হাদিস",
        juz: "জুয আম্মা",
        prophetsDuas: "নবীদের দোয়া",
        lifeDuas: "জীবনের দোয়া",
        names: "৯৯ নাম",
        prophets: "২৫ নবী",
        parables: "উপমা",
        topics: "বিষয়ভিত্তিক আয়াত"
      },
      resultsOf: "মোট {total}টির মধ্যে {shown}টি",
      footerNavHeading: "বিভাগসমূহ",
      footerRefHeading: "তথ্যসূত্র ও নির্ভরযোগ্য উৎস",
      footerNote: "মিযানুস সালাহ: সহিহ হাদিস, প্রামাণ্য শরাহ, জুয আম্মা, নবীদের দোয়া, আল্লাহর ৯৯ নাম ও কুরআনের সংকলনের একীভূত ইসলামি লাইব্রেরি।"
    },
    ur: {
      dir: "rtl",
      brandTitle: "میزانُ الصلاۃ",
      brandSub: "اسلامی اسٹڈی لائبریری",
      menuLabel: "تمام شعبے",
      drawerTitle: "تمام شعبے دیکھیں",
      backHome: "← مرکزی صفحہ",
      browseAll: "تمام 8 شعبے ▾",
      items: {
        home: "مرکزی صفحہ",
        salah: "نماز و حدیث",
        juz: "جزء عمّ",
        prophetsDuas: "انبیاء کی دعائیں",
        lifeDuas: "زندگی کی دعائیں",
        names: "99 نام",
        prophets: "25 انبیاء",
        parables: "قرآنی امثال",
        topics: "موضوعاتی آیات"
      },
      resultsOf: "کل {total} میں سے {shown} نتائج",
      footerNavHeading: "شعبے",
      footerRefHeading: "حوالہ جات اور معتبر مصادر",
      footerNote: "میزانُ الصلاۃ: مستند احادیث، معتبر شروح، جزء عمّ، انبیاء کی دعائیں، اسماء الحسنیٰ اور قرآنی مجموعوں کا یکجا ذخیرہ۔"
    },
    hi: {
      dir: "ltr",
      brandTitle: "मीज़ान-उस-सलाह",
      brandSub: "इस्लामी स्टडी लाइब्रेरी",
      menuLabel: "सभी संग्रह",
      drawerTitle: "सभी संग्रह देखें",
      backHome: "← मुख्य पृष्ठ",
      browseAll: "सभी 8 संग्रह ▾",
      items: {
        home: "मुख्य पृष्ठ",
        salah: "नमाज़ व हदीस",
        juz: "जुज़ अम्मा",
        prophetsDuas: "नबियों की दुआएँ",
        lifeDuas: "जीवन की दुआएँ",
        names: "99 नाम",
        prophets: "25 पैग़ंबर",
        parables: "मिसालें",
        topics: "विषयवार आयतें"
      },
      resultsOf: "कुल {total} में से {shown} परिणाम",
      footerNavHeading: "संग्रह",
      footerRefHeading: "संदर्भ व विश्वसनीय स्रोत",
      footerNote: "मीज़ान-उस-सलाह: प्रामाणिक हदीस, क्लासिकल शरह, जुज़ अम्मा, नबियों की दुआएँ, अल्लाह के 99 नाम और क़ुरआनी संकलन का एकीकृत मंच।"
    }
  };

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
      // ignore storage errors
    }
  }

  const rawPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  const currentPage = rawPage === "" || rawPage === "/" ? "index.html" : rawPage;
  let lang = loadJSON(STORAGE_KEYS.lang, "en");
  if (!SHELL_I18N[lang]) lang = "en";
  let showArabic = loadJSON(STORAGE_KEYS.arabic, true);
  let theme = loadJSON(STORAGE_KEYS.theme, "light");

  function applyTheme(next) {
    theme = next;
    document.documentElement.setAttribute("data-theme", theme);
    saveJSON(STORAGE_KEYS.theme, theme);
  }

  function applyArabic(next, notify) {
    showArabic = next;
    document.body.classList.toggle("hide-arabic", !showArabic);
    const btn = document.getElementById("toggleArabicBtn");
    if (btn) btn.setAttribute("aria-pressed", String(showArabic));
    saveJSON(STORAGE_KEYS.arabic, showArabic);
    if (notify) {
      window.dispatchEvent(new CustomEvent("mizan:arabicchange", { detail: { showArabic } }));
    }
  }

  function openMobileDrawer() {
    const backdrop = document.getElementById("mobileNavBackdrop");
    if (!backdrop) return;
    backdrop.hidden = false;
    document.body.classList.add("nav-drawer-open");
  }

  function closeMobileDrawer() {
    const backdrop = document.getElementById("mobileNavBackdrop");
    if (!backdrop) return;
    backdrop.hidden = true;
    document.body.classList.remove("nav-drawer-open");
  }

  function renderShell() {
    const pack = SHELL_I18N[lang] || SHELL_I18N.en;
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", pack.dir);

    const showBookmarks = document.body.dataset.showBookmarks === "true";
    let bookmarkCount = 0;
    if (showBookmarks) {
      const saved = loadJSON("mizan_salah_bookmarks", []);
      bookmarkCount = Array.isArray(saved) ? saved.length : 0;
    }

    const headerMount = document.getElementById("sharedHeaderMount");
    if (headerMount) {
      const desktopLinks = NAV_ITEMS.map((item) => {
        const isActive = currentPage === item.href;
        const label = pack.items[item.key] || item.key;
        return `<a class="cbar-link ${isActive ? "active" : ""}" href="${item.href}">${label}</a>`;
      }).join("");

      const drawerLinks = NAV_ITEMS.map((item) => {
        const isActive = currentPage === item.href;
        const label = pack.items[item.key] || item.key;
        return `
          <a class="mnav-item ${isActive ? "active" : ""}" href="${item.href}">
            <span class="mnav-left">
              <span class="mnav-title">${label}</span>
              <span class="mnav-count">${item.count}</span>
            </span>
            <span class="mnav-ar arabic-text" lang="ar" dir="rtl">${item.ar}</span>
          </a>`;
      }).join("");

      const bookmarksBtnHTML = showBookmarks
        ? `<button class="icon-btn" id="bookmarksBtn" type="button" title="Saved hadiths" aria-label="Saved hadiths">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
            </svg>
            <span class="badge-dot" id="bookmarkCount">${bookmarkCount}</span>
          </button>`
        : "";

      const mobileSubBarHTML =
        currentPage !== "index.html"
          ? `<div class="mobile-page-bar">
              <a class="mpb-btn mpb-home" href="index.html">${pack.backHome}</a>
              <button class="mpb-btn mpb-browse" id="mobileBrowseBtn" type="button">${pack.browseAll}</button>
            </div>`
          : "";

      headerMount.innerHTML = `
        <header class="site-header">
          <div class="container header-inner">
            <a href="index.html" class="brand">
              <span class="brand-emblem" aria-hidden="true">
                <img src="favicon.svg" alt="" width="36" height="36" />
              </span>
              <span class="brand-text">
                <span class="brand-title">${pack.brandTitle}</span>
                <span class="brand-sub">${pack.brandSub}</span>
              </span>
            </a>

            <div class="header-controls">
              <div class="lang-switcher">
                <select id="langSelect" aria-label="Language">
                  <option value="en" ${lang === "en" ? "selected" : ""}>English</option>
                  <option value="bn" ${lang === "bn" ? "selected" : ""}>বাংলা</option>
                  <option value="ur" ${lang === "ur" ? "selected" : ""}>اردو</option>
                  <option value="hi" ${lang === "hi" ? "selected" : ""}>हिन्दी</option>
                </select>
              </div>
              <button class="icon-btn" id="toggleArabicBtn" type="button" title="Toggle Arabic text" aria-label="Toggle Arabic text" aria-pressed="${showArabic}">
                <span class="arabic-chip">ع</span>
              </button>
              ${bookmarksBtnHTML}
              <button class="icon-btn" id="themeToggleBtn" type="button" title="Switch light or dark theme" aria-label="Switch light or dark theme">
                <svg class="sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
                <svg class="moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              </button>
              <button class="icon-btn mobile-menu-btn" id="mobileMenuBtn" type="button" title="${pack.menuLabel}" aria-label="${pack.menuLabel}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>

          <nav class="collection-bar" aria-label="All collections navigation">
            <div class="container collection-bar-inner">
              ${desktopLinks}
            </div>
          </nav>
        </header>

        ${mobileSubBarHTML}

        <div class="mobile-nav-backdrop" id="mobileNavBackdrop" hidden>
          <aside class="mobile-nav-drawer" role="dialog" aria-modal="true" aria-label="${pack.drawerTitle}">
            <div class="mobile-nav-head">
              <div class="mobile-nav-brand">
                <img src="favicon.svg" alt="" width="28" height="28" />
                <strong>${pack.drawerTitle}</strong>
              </div>
              <button class="icon-btn" id="closeMobileNavBtn" type="button" aria-label="Close navigation">&times;</button>
            </div>
            <nav class="mobile-nav-list" aria-label="Collections list">
              ${drawerLinks}
            </nav>
          </aside>
        </div>
      `;

      document.getElementById("langSelect").addEventListener("change", (e) => {
        lang = e.target.value;
        saveJSON(STORAGE_KEYS.lang, lang);
        renderShell();
        window.dispatchEvent(new CustomEvent("mizan:langchange", { detail: { lang } }));
      });

      document.getElementById("themeToggleBtn").addEventListener("click", () => {
        applyTheme(theme === "dark" ? "light" : "dark");
      });

      document.getElementById("toggleArabicBtn").addEventListener("click", () => {
        applyArabic(!showArabic, true);
      });

      const bmBtn = document.getElementById("bookmarksBtn");
      if (bmBtn) {
        bmBtn.addEventListener("click", () => {
          window.dispatchEvent(new CustomEvent("mizan:openbookmarks"));
        });
      }

      const menuBtn = document.getElementById("mobileMenuBtn");
      if (menuBtn) menuBtn.addEventListener("click", openMobileDrawer);

      const browseBtn = document.getElementById("mobileBrowseBtn");
      if (browseBtn) browseBtn.addEventListener("click", openMobileDrawer);

      const closeBtn = document.getElementById("closeMobileNavBtn");
      if (closeBtn) closeBtn.addEventListener("click", closeMobileDrawer);

      const backdrop = document.getElementById("mobileNavBackdrop");
      if (backdrop) {
        backdrop.addEventListener("click", (e) => {
          if (e.target === backdrop) closeMobileDrawer();
        });
      }
    }

    const footerMount = document.getElementById("sharedFooterMount");
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container footer-inner">
            <div class="footer-about">
              <strong class="footer-brand">${pack.brandTitle}</strong>
              <p class="footer-note">${pack.footerNote}</p>
            </div>
            <div class="footer-groups">
              <div class="footer-group">
                <span class="footer-group-label">${pack.footerNavHeading}</span>
                <div class="footer-links">
                  <a href="index.html">${pack.items.home}</a>
                  <a href="salah.html">${pack.items.salah}</a>
                  <a href="juz-amma.html">${pack.items.juz}</a>
                  <a href="duas-of-the-prophets.html">${pack.items.prophetsDuas}</a>
                  <a href="99-names-of-allah.html">${pack.items.names}</a>
                </div>
              </div>
              <div class="footer-group">
                <span class="footer-group-label">${pack.footerRefHeading}</span>
                <div class="footer-links">
                  <a href="https://islamhouse.com" target="_blank" rel="noopener noreferrer">IslamHouse.com</a>
                  <a href="https://quranenc.com" target="_blank" rel="noopener noreferrer">QuranEnc.com</a>
                  <a href="https://hadeethenc.com" target="_blank" rel="noopener noreferrer">HadeethEnc.com</a>
                  <a href="https://islamiccontent.org" target="_blank" rel="noopener noreferrer">IslamicContent.org</a>
                  <a href="https://sunnah.com" target="_blank" rel="noopener noreferrer">Sunnah.com</a>
                  <a href="https://quran.com" target="_blank" rel="noopener noreferrer">Quran.com</a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      `;
    }
  }

  function wirePageFeatures() {
    // Auto-populate 99 Names quick jump grid if present
    const indexGrid = document.getElementById("indexGrid");
    if (indexGrid && indexGrid.children.length === 0) {
      for (let i = 1; i <= 99; i++) {
        const a = document.createElement("a");
        a.href = "#name-" + i;
        a.className = "chip";
        a.textContent = String(i);
        indexGrid.appendChild(a);
      }
    }

    // Live filter for article.card / article.dua / article.name
    const input = document.getElementById("searchInput");
    const count = document.getElementById("resultCount");
    const cards = Array.from(document.querySelectorAll("article.card, article.dua, article.name"));
    const sections = Array.from(document.querySelectorAll("section.block, section.prophet, section.group"));

    if (input && cards.length) {
      input.addEventListener("input", () => {
        const q = input.value.trim().toLowerCase();
        let visible = 0;
        cards.forEach((c) => {
          const match = !q || c.textContent.toLowerCase().includes(q);
          c.classList.toggle("hidden", !match);
          if (match) visible++;
        });
        sections.forEach((sec) => {
          const hasVisible = Array.from(sec.querySelectorAll("article.card, article.dua, article.name")).some(
            (c) => !c.classList.contains("hidden")
          );
          sec.style.display = q && !hasVisible ? "none" : "";
        });
        document.querySelectorAll(".tl-item").forEach((li) => {
          const c = li.querySelector("article.card");
          li.style.display = c && c.classList.contains("hidden") ? "none" : "";
        });
        if (count) {
          const tpl = (SHELL_I18N[lang] || SHELL_I18N.en).resultsOf;
          count.textContent = q ? tpl.replace("{shown}", visible).replace("{total}", cards.length) : "";
        }
      });
    }

    // Escape closes mobile drawer
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMobileDrawer();
    });

    // Back-to-top button
    const bt = document.getElementById("backTop");
    if (bt) {
      window.addEventListener("scroll", () => {
        bt.classList.toggle("show", window.scrollY > 500);
      });
      bt.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(theme);
    applyArabic(showArabic, false);
    renderShell();
    wirePageFeatures();
  });
})();
