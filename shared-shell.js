(function () {
  "use strict";

  const STORAGE_KEYS = {
    theme: "mizan_salah_theme",
    lang: "mizan_salah_lang",
    arabic: "mizan_salah_show_arabic"
  };

  const SHELL_I18N = {
    en: {
      dir: "ltr",
      brandTitle: "Mizan al-Salah",
      brandSub: "Salah, Hadith & Islamic Study Library",
      navSalah: "Salah & Hadith",
      navLibrary: "Library Hub",
      backSalah: "← Salah & Hadith Hub",
      items: {
        "duas-of-the-prophets.html": "Duas of the Prophets (55)",
        "duas-life-milestones.html": "Life Milestones Duas (27)",
        "99-names-of-allah.html": "99 Names of Allah",
        "juz-amma.html": "Juz 'Amma (37 Surahs)",
        "25-prophets.html": "25 Prophets Timeline",
        "quranic-parables.html": "Qur'anic Parables (23)",
        "topical-verse-index.html": "Topical Verse Index (50)"
      },
      resultsOf: "{shown} of {total} entries",
      footerNote: "Mizan al-Salah & Islamic Study Library — unified, searchable, and print-ready Islamic reference combining authentic hadith, classical Sharh, Qur'anic collections, and prophetic supplications."
    },
    bn: {
      dir: "ltr",
      brandTitle: "মিযানুস সালাহ",
      brandSub: "নামাজ, সহিহ হাদিস ও ইসলামি স্টাডি লাইব্রেরি",
      navSalah: "নামাজ ও হাদিস",
      navLibrary: "লাইব্রেরি হাব",
      backSalah: "← নামাজ ও হাদিস মূল পাতা",
      items: {
        "duas-of-the-prophets.html": "নবীদের দোয়া (৫৫)",
        "duas-life-milestones.html": "জীবনের নানা পর্যায়ের দোয়া (২৭)",
        "99-names-of-allah.html": "আল্লাহর ৯৯ নাম",
        "juz-amma.html": "জুয আম্মা (৩৭ সূরা)",
        "25-prophets.html": "২৫ জন নবীর ইতিহাস",
        "quranic-parables.html": "কুরআনের উপমা (২৩)",
        "topical-verse-index.html": "বিষয়ভিত্তিক আয়াত সূচি (৫০)"
      },
      resultsOf: "মোট {total}টির মধ্যে {shown}টি",
      footerNote: "মিযানুস সালাহ ও ইসলামি স্টাডি লাইব্রেরি — সহিহ হাদিস, প্রামাণ্য শরাহ, কুরআনের সংকলন ও নবীদের দোয়ার একীভূত ডিজিটাল লাইব্রেরি।"
    },
    ur: {
      dir: "rtl",
      brandTitle: "میزانُ الصلاۃ",
      brandSub: "نماز، مستند احادیث اور اسلامی اسٹڈی لائبریری",
      navSalah: "نماز اور حدیث",
      navLibrary: "لائبریری ہب",
      backSalah: "← نماز اور حدیث مرکزی صفحہ",
      items: {
        "duas-of-the-prophets.html": "انبیاء کی دعائیں (55)",
        "duas-life-milestones.html": "زندگی کے مراحل کی دعائیں (27)",
        "99-names-of-allah.html": "اسماء الحسنیٰ (99 نام)",
        "juz-amma.html": "جزء عمّ (37 سورتیں)",
        "25-prophets.html": "25 انبیاء کا تذکرہ",
        "quranic-parables.html": "قرآنی امثال (23)",
        "topical-verse-index.html": "موضوعاتی آیات اشاریہ (50)"
      },
      resultsOf: "کل {total} میں سے {shown} نتائج",
      footerNote: "میزانُ الصلاۃ اور اسلامی اسٹڈی لائبریری — مستند احادیث، معتبر شروح، قرآنی مجموعوں اور انبیاء کی دعاؤں کا یکجا ذخیرہ۔"
    },
    hi: {
      dir: "ltr",
      brandTitle: "मीज़ान-उस-सलाह",
      brandSub: "नमाज़, सहीह हदीस और इस्लामी स्टडी लाइब्रेरी",
      navSalah: "नमाज़ व हदीस",
      navLibrary: "लाइब्रेरी हब",
      backSalah: "← नमाज़ व हदीस मुख्य पृष्ठ",
      items: {
        "duas-of-the-prophets.html": "नबियों की दुआएँ (55)",
        "duas-life-milestones.html": "जीवन के पड़ावों की दुआएँ (27)",
        "99-names-of-allah.html": "अल्लाह के 99 नाम",
        "juz-amma.html": "जुज़ अम्मा (37 सूरतें)",
        "25-prophets.html": "25 पैग़ंबरों का इतिहास",
        "quranic-parables.html": "क़ुरआन की मिसालें (23)",
        "topical-verse-index.html": "विषयवार आयत सूची (50)"
      },
      resultsOf: "कुल {total} में से {shown} परिणाम",
      footerNote: "मीज़ान-उस-सलाह और इस्लामी स्टडी लाइब्रेरी — प्रामाणिक हदीस, क्लासिकल शरह, क़ुरआनी संकलन और नबियों की दुआओं का एकीकृत मंच।"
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

  const currentPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  let lang = loadJSON(STORAGE_KEYS.lang, "en");
  if (!SHELL_I18N[lang]) lang = "en";
  let showArabic = loadJSON(STORAGE_KEYS.arabic, true);
  let theme = loadJSON(STORAGE_KEYS.theme, "light");

  function applyTheme(next) {
    theme = next;
    document.documentElement.setAttribute("data-theme", theme);
    saveJSON(STORAGE_KEYS.theme, theme);
  }

  function applyArabic(next) {
    showArabic = next;
    document.body.classList.toggle("hide-arabic", !showArabic);
    const btn = document.getElementById("toggleArabicBtn");
    if (btn) btn.setAttribute("aria-pressed", String(showArabic));
    saveJSON(STORAGE_KEYS.arabic, showArabic);
  }

  function renderShell() {
    const pack = SHELL_I18N[lang] || SHELL_I18N.en;
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", pack.dir);

    const headerMount = document.getElementById("sharedHeaderMount");
    if (headerMount) {
      const subLinks = Object.entries(pack.items)
        .map(
          ([href, label]) =>
            `<a class="subnav-link ${currentPage === href ? "active" : ""}" href="${href}">${label}</a>`
        )
        .join("");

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

            <nav class="primary-nav" aria-label="Primary navigation">
              <a class="nav-pill" href="index.html#explore-hub">${pack.navLibrary}</a>
              <a class="nav-pill" href="index.html#salah-workbench">${pack.navSalah}</a>
              <a class="nav-pill ${currentPage === "juz-amma.html" ? "active" : ""}" href="juz-amma.html">Juz 'Amma</a>
              <a class="nav-pill ${currentPage === "duas-of-the-prophets.html" || currentPage === "duas-life-milestones.html" ? "active" : ""}" href="duas-of-the-prophets.html">Duas</a>
              <a class="nav-pill ${currentPage === "99-names-of-allah.html" ? "active" : ""}" href="99-names-of-allah.html">99 Names</a>
              <a class="nav-pill ${currentPage === "25-prophets.html" ? "active" : ""}" href="25-prophets.html">25 Prophets</a>
            </nav>

            <div class="header-controls">
              <div class="lang-switcher">
                <select id="langSelect" aria-label="Language">
                  <option value="en" ${lang === "en" ? "selected" : ""}>English</option>
                  <option value="bn" ${lang === "bn" ? "selected" : ""}>বাংলা</option>
                  <option value="ur" ${lang === "ur" ? "selected" : ""}>اردو</option>
                  <option value="hi" ${lang === "hi" ? "selected" : ""}>हिन्दी</option>
                </select>
              </div>
              <button class="icon-btn" id="toggleArabicBtn" type="button" title="Toggle Arabic text" aria-pressed="${showArabic}">
                <span class="arabic-chip">ع</span>
              </button>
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
            </div>
          </div>
        </header>
        <nav class="library-subnav" aria-label="Study Library collections">
          <div class="library-subnav-inner">
            <a class="subnav-link home-link" href="index.html">${pack.backSalah}</a>
            ${subLinks}
          </div>
        </nav>
      `;

      document.getElementById("langSelect").addEventListener("change", (e) => {
        lang = e.target.value;
        saveJSON(STORAGE_KEYS.lang, lang);
        renderShell();
      });

      document.getElementById("themeToggleBtn").addEventListener("click", () => {
        applyTheme(theme === "dark" ? "light" : "dark");
      });

      document.getElementById("toggleArabicBtn").addEventListener("click", () => {
        applyArabic(!showArabic);
      });
    }

    const footerMount = document.getElementById("sharedFooterMount");
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container footer-inner">
            <div>
              <strong class="footer-brand">${pack.brandTitle}</strong>
              <p class="footer-note">${pack.footerNote}</p>
            </div>
            <div class="footer-links">
              <a href="index.html#explore-hub">${pack.navLibrary}</a>
              <a href="index.html#salah-workbench">${pack.navSalah}</a>
              <a href="https://sunnah.com" target="_blank" rel="noopener noreferrer">Sunnah.com</a>
              <a href="https://quran.com" target="_blank" rel="noopener noreferrer">Quran.com</a>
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
    applyArabic(showArabic);
    renderShell();
    wirePageFeatures();
  });
})();
