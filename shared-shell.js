(function () {
  "use strict";

  const STORAGE_KEYS = {
    theme: "mizan_salah_theme",
    lang: "mizan_salah_lang",
    reader: "mizan_reader_prefs",
    lastRead: "mizan_last_read"
  };

  const ALL_LANGS = [
    { code: "en", label: "English", dir: "ltr" },
    { code: "ar", label: "العربية", dir: "rtl" },
    { code: "bn", label: "বাংলা", dir: "ltr" },
    { code: "ur", label: "اردو", dir: "rtl" },
    { code: "hi", label: "हिन्दी", dir: "ltr" },
    { code: "id", label: "Bahasa Indonesia", dir: "ltr" },
    { code: "tr", label: "Türkçe", dir: "ltr" },
    { code: "fr", label: "Français", dir: "ltr" },
    { code: "es", label: "Español", dir: "ltr" },
    { code: "ru", label: "Русский", dir: "ltr" },
    { code: "fa", label: "فارسی", dir: "rtl" },
    { code: "de", label: "Deutsch", dir: "ltr" },
    { code: "ms", label: "Bahasa Melayu", dir: "ltr" },
    { code: "sw", label: "Kiswahili", dir: "ltr" },
    { code: "zh", label: "中文", dir: "ltr" },
    { code: "tl", label: "Tagalog", dir: "ltr" },
    { code: "ml", label: "മലയാളം", dir: "ltr" },
    { code: "ta", label: "தமிழ்", dir: "ltr" },
    { code: "te", label: "తెలుగు", dir: "ltr" },
    { code: "as", label: "অসমীয়া", dir: "ltr" },
    { code: "ps", label: "پښتو", dir: "rtl" },
    { code: "th", label: "ไทย", dir: "ltr" },
    { code: "vi", label: "Tiếng Việt", dir: "ltr" },
    { code: "bs", label: "Bosanski", dir: "ltr" },
    { code: "it", label: "Italiano", dir: "ltr" },
    { code: "ku", label: "کوردی", dir: "rtl" },
    { code: "ug", label: "ئۇيغۇرچە", dir: "rtl" },
    { code: "uz", label: "O‘zbek", dir: "ltr" },
    { code: "az", label: "Azərbaycan", dir: "ltr" },
    { code: "ky", label: "Кыргызча", dir: "ltr" },
    { code: "si", label: "සිංහල", dir: "ltr" },
    { code: "km", label: "ភាសាខ្មែរ", dir: "ltr" },
    { code: "ja", label: "日本語", dir: "ltr" },
    { code: "sr", label: "Српски", dir: "ltr" },
    { code: "pt", label: "Português", dir: "ltr" },
    { code: "nl", label: "Nederlands", dir: "ltr" },
    { code: "sq", label: "Shqip", dir: "ltr" },
    { code: "ha", label: "Hausa", dir: "ltr" },
    { code: "so", label: "Soomaali", dir: "ltr" }
  ];
  window.MIZAN_LANGS = ALL_LANGS;

  const VALID_THEMES = ["light", "sepia", "dark"];
  const ENGLISH_ONLY_PAGES = new Set([
    "duas-life-milestones.html",
    "99-names-of-allah.html",
    "25-prophets.html"
  ]);

  const NAV_ITEMS = [
    { href: "index.html", key: "home", ar: "الرئيسية", count: "Portal" },
    { href: "salah.html", key: "salah", ar: "الصلاة", count: "61 Hadiths" },
    { href: "juz-amma.html", key: "juz", ar: "جزء عمّ", count: "37 Surahs" },
    { href: "nawawi-40.html", key: "nawawi", ar: "الأربعون النووية", count: "42 Hadiths" },
    { href: "duas-of-the-prophets.html", key: "prophetsDuas", ar: "دعوات الأنبياء", count: "55 Duas" },
    { href: "duas-life-milestones.html", key: "lifeDuas", ar: "أدعية الحياة", count: "27 Duas" },
    { href: "heart-companion.html", key: "heart", ar: "رفيق القلب", count: "12 States" },
    { href: "99-names-of-allah.html", key: "names", ar: "أسماء الله", count: "99 Names" },
    { href: "25-prophets.html", key: "prophets", ar: "٢٥ نبياً", count: "25 Prophets" },
    { href: "quranic-parables.html", key: "parables", ar: "أمثال القرآن", count: "23 Parables" },
    { href: "topical-verse-index.html", key: "topics", ar: "مواضيع القرآن", count: "50 Verses" }
  ];

  const SHELL_I18N = {
    en: {
      dir: "ltr",
      skipMain: "Skip to main content",
      brandTitle: "Mizan al-Salah",
      brandSub: "Islamic Study Sanctuary",
      menuLabel: "All Collections",
      drawerTitle: "Browse All Collections",
      backHome: "← Home",
      browseAll: "All 10 Collections ▾",
      readerTitle: "Reading Comfort",
      themeLabel: "Theme",
      themeLight: "Light",
      themeSepia: "Sepia",
      themeDark: "Dark",
      arabicSizeLabel: "Arabic size",
      textSizeLabel: "Text size",
      sizeNormal: "Normal",
      sizeLarge: "Large",
      sizeXLarge: "XL",
      spacingLabel: "Spacing",
      spaceNormal: "Standard",
      spaceRelaxed: "Relaxed",
      zenLabel: "Focus Mode (distraction-free)",
      zenExit: "Exit Focus Mode",
      juzSectionLabel: "Juz 'Amma Reading Mode",
      surahScopeAll: "All 37 Surahs",
      surahScopeOne: "One Surah",
      ayahModeFull: "Full Surah",
      ayahModeOne: "One Ayah",
      backupLabel: "Your Progress Backup",
      exportBtn: "Export JSON",
      importBtn: "Import JSON",
      backupRestored: "Progress restored! Reloading...",
      backupInvalid: "Invalid backup file.",
      resetReader: "Reset defaults",
      studyNotesToggle: "Study Guide & Notes",
      jumpGridToggle: "Jump to Name (1 to 99)",
      aboutLink: "About & Sources",
      englishOnlyNote: "",
      items: {
        home: "Home",
        salah: "Salah & Hadith",
        juz: "Juz 'Amma",
        nawawi: "40 Hadiths",
        prophetsDuas: "Prophets' Duas",
        lifeDuas: "Life Duas",
        heart: "Heart Companion",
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
      skipMain: "মূল পাঠে যান",
      brandTitle: "মিযানুস সালাহ",
      brandSub: "ইসলামি স্টাডি লাইব্রেরি",
      menuLabel: "সব বিভাগ",
      drawerTitle: "সব বিভাগ দেখুন",
      backHome: "← মূল পাতা",
      browseAll: "সব ১০টি বিভাগ ▾",
      readerTitle: "পাঠের স্বাচ্ছন্দ্য",
      themeLabel: "থিম",
      themeLight: "হালকা",
      themeSepia: "সেপিয়া",
      themeDark: "ডার্ক",
      arabicSizeLabel: "আরবি অক্ষর",
      textSizeLabel: "লেখার আকার",
      sizeNormal: "সাধারণ",
      sizeLarge: "বড়",
      sizeXLarge: "আরও বড়",
      spacingLabel: "লাইন দূরত্ব",
      spaceNormal: "সাধারণ",
      spaceRelaxed: "আরামদায়ক",
      zenLabel: "ফোকাস মোড (নিরিবিলি পাঠ)",
      zenExit: "ফোকাস মোড বন্ধ করুন",
      juzSectionLabel: "জুয আম্মা পাঠের ধরন",
      surahScopeAll: "সব ৩৭ সূরা",
      surahScopeOne: "একটি সূরা",
      ayahModeFull: "পূর্ণ সূরা",
      ayahModeOne: "এক আয়াত",
      backupLabel: "অগ্রগতির ব্যাকআপ",
      exportBtn: "এক্সপোর্ট",
      importBtn: "ইমপোর্ট",
      backupRestored: "ব্যাকআপ পুনরুদ্ধার হয়েছে! রিলোড হচ্ছে...",
      backupInvalid: "ভুল ব্যাকআপ ফাইল।",
      resetReader: "ডিফল্ট রিসেট",
      studyNotesToggle: "পাঠ নির্দেশিকা ও নোট",
      jumpGridToggle: "নামে যান (১ থেকে ৯৯)",
      aboutLink: "পরিচিতি ও তথ্যসূত্র",
      englishOnlyNote: "এই বিভাগের বিবরণ বর্তমানে ইংরেজিতে প্রদর্শিত হচ্ছে (আরবি পাঠ ও নেভিগেশন বাংলায় সক্রিয়)। নামাজ ও হাদিস, জুয আম্মা, নবীদের দোয়া, উপমা এবং বিষয়ভিত্তিক আয়াত সম্পূর্ণ বাংলায় উপলব্ধ।",
      items: {
        home: "মূল পাতা",
        salah: "নামাজ ও হাদিস",
        juz: "জুয আম্মা",
        nawawi: "৪০ হাদিস",
        prophetsDuas: "নবীদের দোয়া",
        lifeDuas: "জীবনের দোয়া",
        heart: "হৃদয়ের সাথী",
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
      skipMain: "اصل متن پر جائیں",
      brandTitle: "میزانُ الصلاۃ",
      brandSub: "اسلامی اسٹڈی لائبریری",
      menuLabel: "تمام شعبے",
      drawerTitle: "تمام شعبے دیکھیں",
      backHome: "← مرکزی صفحہ",
      browseAll: "تمام 10 شعبے ▾",
      readerTitle: "مطالعہ کی سہولت",
      themeLabel: "تھیم",
      themeLight: "روشن",
      themeSepia: "سیپیا",
      themeDark: "تاریک",
      arabicSizeLabel: "عربی فونٹ",
      textSizeLabel: "متن کا سائز",
      sizeNormal: "عام",
      sizeLarge: "بڑا",
      sizeXLarge: "زیادہ بڑا",
      spacingLabel: "سطروں کا فاصلہ",
      spaceNormal: "عام",
      spaceRelaxed: "کشادہ",
      zenLabel: "فوکس موڈ (پُرسکون مطالعہ)",
      zenExit: "فوکس موڈ بند کریں",
      juzSectionLabel: "جزء عمّ مطالعہ کا انداز",
      surahScopeAll: "تمام 37 سورتیں",
      surahScopeOne: "ایک سورت",
      ayahModeFull: "مکمل سورت",
      ayahModeOne: "ایک آیت",
      backupLabel: "محفوظ ڈیٹا بیک اپ",
      exportBtn: "ایکسپورٹ",
      importBtn: "امپورٹ",
      backupRestored: "ڈیٹا بحال ہو گیا! ریفریش ہو رہا ہے...",
      backupInvalid: "غلط بیک اپ فائل۔",
      resetReader: "ڈیفالٹ بحال کریں",
      studyNotesToggle: "مطالعہ کی رہنمائی اور نوٹس",
      jumpGridToggle: "نام پر جائیں (1 تا 99)",
      aboutLink: "تعارف اور مصادر",
      englishOnlyNote: "اس شعبے کا متن فی الحال انگریزی میں موجود ہے (عربی متن اور نیویگیشن اردو میں فعال ہیں)۔ نماز و حدیث، جزء عمّ، انبیاء کی دعائیں، امثال اور موضوعاتی آیات مکمل اردو میں دستیاب ہیں۔",
      items: {
        home: "مرکزی صفحہ",
        salah: "نماز و حدیث",
        juz: "جزء عمّ",
        nawawi: "اربعینِ نووی",
        prophetsDuas: "انبیاء کی دعائیں",
        lifeDuas: "زندگی کی دعائیں",
        heart: "دل کا ساتھی",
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
      skipMain: "मुख्य पाठ पर जाएँ",
      brandTitle: "मीज़ान-उस-सलाह",
      brandSub: "इस्लामी स्टडी लाइब्रेरी",
      menuLabel: "सभी संग्रह",
      drawerTitle: "सभी संग्रह देखें",
      backHome: "← मुख्य पृष्ठ",
      browseAll: "सभी 10 संग्रह ▾",
      readerTitle: "पढ़ने की सुविधा",
      themeLabel: "थीम",
      themeLight: "लाइट",
      themeSepia: "सेपिया",
      themeDark: "डार्क",
      arabicSizeLabel: "अरबी आकार",
      textSizeLabel: "पाठ का आकार",
      sizeNormal: "सामान्य",
      sizeLarge: "बड़ा",
      sizeXLarge: "अधिक बड़ा",
      spacingLabel: "लाइन दूरी",
      spaceNormal: "सामान्य",
      spaceRelaxed: "आरामदायक",
      zenLabel: "फ़ोकस मोड (शांत पठन)",
      zenExit: "फ़ोकस मोड बंद करें",
      juzSectionLabel: "जुज़ अम्मा पठन शैली",
      surahScopeAll: "सभी 37 सूरतें",
      surahScopeOne: "एक सूरह",
      ayahModeFull: "पूर्ण सूरह",
      ayahModeOne: "एक आयत",
      backupLabel: "प्रगति बैकअप",
      exportBtn: "एक्सपोर्ट",
      importBtn: "इम्पोर्ट",
      backupRestored: "बैकअप पुनर्स्थापित! रीलोड हो रहा है...",
      backupInvalid: "अमान्य बैकअप फ़ाइल।",
      resetReader: "डिफ़ॉल्ट रीसेट",
      studyNotesToggle: "अध्ययन नोट्स",
      jumpGridToggle: "नाम पर जाएँ (1 से 99)",
      aboutLink: "परिचय व स्रोत",
      englishOnlyNote: "इस संग्रह का विवरण वर्तमान में अंग्रेज़ी में है (अरबी पाठ और नेविगेशन हिंदी में सक्रिय हैं)। नमाज़ व हदीस, जुज़ अम्मा, नबियों की दुआएँ, मिसालें और विषयवार आयतें पूर्ण हिंदी में उपलब्ध हैं।",
      items: {
        home: "मुख्य पृष्ठ",
        salah: "नमाज़ व हदीस",
        juz: "जुज़ अम्मा",
        nawawi: "40 हदीसें",
        prophetsDuas: "नबियों की दुआएँ",
        lifeDuas: "जीवन की दुआएँ",
        heart: "दिल का साथी",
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

  // Wave 1 global language UI packs (merged cleanly with English defaults)
  const WAVE1_PACKS = {
    ar: {
      dir: "rtl",
      brandTitle: "ميزان الصلاة",
      brandSub: "مكتبة الدراسات الإسلامية",
      menuLabel: "جميع الأقسام",
      drawerTitle: "تصفح جميع الأقسام",
      backHome: "← الرئيسية",
      browseAll: "جميع الأقسام (10) ▾",
      readerTitle: "راحة القراءة",
      themeLabel: "المظهر",
      themeLight: "فاتح",
      themeSepia: "دافئ",
      themeDark: "داكن",
      arabicSizeLabel: "حجم الخط العربي",
      textSizeLabel: "حجم النص",
      juzSectionLabel: "طريقة قراءة جزء عمّ",
      surahScopeAll: "جميع السور (37)",
      surahScopeOne: "سورة واحدة",
      ayahModeFull: "السورة كاملة",
      ayahModeOne: "آية بآية",
      aboutLink: "عن الموقع والمصادر",
      englishOnlyNote: "يتوفر النص العربي والقوائم بالعربية، بينما شرح هذا القسم حالياً بالإنجليزية. تتوفر أقسام جزء عمّ، الأربعون النووية، دعوات الأنبياء، أمثال القرآن، مواضيع القرآن، وشروح الصلاة بالعربية كاملة.",
      items: { home: "الرئيسية", salah: "الصلاة والحديث", juz: "جزء عمّ", nawawi: "الأربعون النووية", prophetsDuas: "دعوات الأنبياء", lifeDuas: "أدعية الحياة", heart: "رفيق القلب", names: "أسماء الله", prophets: "25 نبياً", parables: "أمثال القرآن", topics: "مواضيع القرآن" },
      footerNavHeading: "الأقسام",
      footerRefHeading: "المراجع والمصادر الموثوقة"
    },
    id: {
      dir: "ltr",
      brandSub: "Perpustakaan Studi Islam",
      menuLabel: "Semua Koleksi",
      drawerTitle: "Jelajahi Semua Koleksi",
      backHome: "← Beranda",
      browseAll: "Semua 10 Koleksi ▾",
      readerTitle: "Kenyamanan Membaca",
      themeLabel: "Tema",
      arabicSizeLabel: "Ukuran Arab",
      textSizeLabel: "Ukuran Teks",
      juzSectionLabel: "Mode Baca Juz 'Amma",
      surahScopeAll: "Semua 37 Surah",
      surahScopeOne: "Satu Surah",
      ayahModeFull: "Surah Penuh",
      ayahModeOne: "Satu Ayat",
      aboutLink: "Tentang & Sumber",
      englishOnlyNote: "Deskripsi bagian ini saat ini dalam bahasa Inggris (teks Arab & navigasi dalam Bahasa Indonesia). Juz 'Amma, Hadis Arba'in, Doa Para Nabi, Perumpamaan, Ayat Tematik, dan Syarah Salat tersedia penuh dalam Bahasa Indonesia.",
      items: { home: "Beranda", salah: "Salat & Hadis", juz: "Juz 'Amma", nawawi: "40 Hadis", prophetsDuas: "Doa Para Nabi", lifeDuas: "Doa Kehidupan", heart: "Teman Hati", names: "99 Asmaul Husna", prophets: "25 Nabi", parables: "Perumpamaan", topics: "Ayat Tematik" },
      footerNavHeading: "Jelajahi",
      footerRefHeading: "Referensi & Sumber Terpercaya"
    },
    tr: {
      dir: "ltr",
      brandSub: "İslami İlimler Kütüphanesi",
      menuLabel: "Tüm Bölümler",
      drawerTitle: "Tüm Bölümlere Göz At",
      backHome: "← Ana Sayfa",
      browseAll: "Tüm 10 Bölüm ▾",
      readerTitle: "Okuma Konforu",
      themeLabel: "Tema",
      arabicSizeLabel: "Arapça Boyutu",
      textSizeLabel: "Metin Boyutu",
      juzSectionLabel: "Amme Cüzü Okuma Modu",
      surahScopeAll: "Tüm 37 Sure",
      surahScopeOne: "Tek Sure",
      ayahModeFull: "Tam Sure",
      ayahModeOne: "Tek Ayet",
      aboutLink: "Hakkında & Kaynaklar",
      englishOnlyNote: "Bu bölümün açıklamaları şu an İngilizcedir (Arapça metin ve menüler Türkçedir). Amme Cüzü, Kırk Hadis, Peygamber Duaları, Meseller, Konulu Ayetler ve Namaz Şerhleri tam Türkçe olarak mevcuttur.",
      items: { home: "Ana Sayfa", salah: "Namaz & Hadis", juz: "Amme Cüzü", nawawi: "40 Hadis", prophetsDuas: "Peygamber Duaları", lifeDuas: "Hayat Duaları", heart: "Kalp Rehberi", names: "99 Esma", prophets: "25 Peygamber", parables: "Meseller", topics: "Konulu Ayetler" },
      footerNavHeading: "Keşfet",
      footerRefHeading: "Kaynaklar ve Güvenilir Merciler"
    },
    fr: {
      dir: "ltr",
      brandSub: "Bibliothèque d'Études Islamiques",
      menuLabel: "Toutes les Collections",
      drawerTitle: "Parcourir les Collections",
      backHome: "← Accueil",
      browseAll: "Les 10 Collections ▾",
      readerTitle: "Confort de Lecture",
      themeLabel: "Thème",
      arabicSizeLabel: "Taille Arabe",
      textSizeLabel: "Taille du Texte",
      juzSectionLabel: "Lecture du Juz 'Amma",
      surahScopeAll: "37 Sourates",
      surahScopeOne: "Une Sourate",
      ayahModeFull: "Sourate Complète",
      ayahModeOne: "Un Verset",
      aboutLink: "À propos & Sources",
      englishOnlyNote: "Cette section est actuellement en anglais (texte arabe et menus en français). Juz 'Amma, Les 40 Hadiths, Invocations des Prophètes, Paraboles, Versets Thématiques et Hadiths de la Prière sont disponibles en français.",
      items: { home: "Accueil", salah: "Prière & Hadiths", juz: "Juz 'Amma", nawawi: "40 Hadiths", prophetsDuas: "Duas des Prophètes", lifeDuas: "Duas de la Vie", heart: "Compagnon du Cœur", names: "99 Noms", prophets: "25 Prophètes", parables: "Paraboles", topics: "Versets par Thème" },
      footerNavHeading: "Explorer",
      footerRefHeading: "Références et Sources Fiables"
    },
    es: {
      dir: "ltr",
      brandSub: "Biblioteca de Estudios Islámicos",
      menuLabel: "Todas las Colecciones",
      drawerTitle: "Explorar Colecciones",
      backHome: "← Inicio",
      browseAll: "Las 10 Colecciones ▾",
      readerTitle: "Comodidad de Lectura",
      themeLabel: "Tema",
      arabicSizeLabel: "Tamaño Árabe",
      textSizeLabel: "Tamaño del Texto",
      juzSectionLabel: "Modo de Lectura Juz 'Amma",
      surahScopeAll: "37 Suras",
      surahScopeOne: "Una Sura",
      ayahModeFull: "Sura Completa",
      ayahModeOne: "Una Aleya",
      aboutLink: "Acerca de & Fuentes",
      englishOnlyNote: "Esta sección está actualmente en inglés (texto árabe y navegación en español). Juz 'Amma, Los 40 Hadices, Súplicas de los Profetas, Parábolas, Versículos Temáticos y Hadices del Salah están disponibles en español.",
      items: { home: "Inicio", salah: "Salah y Hadices", juz: "Juz 'Amma", nawawi: "40 Hadices", prophetsDuas: "Súplicas Proféticas", lifeDuas: "Súplicas Diarias", heart: "Guía del Corazón", names: "99 Nombres", prophets: "25 Profetas", parables: "Parábolas", topics: "Versículos" },
      footerNavHeading: "Explorar",
      footerRefHeading: "Referencias y Fuentes Confiables"
    },
    ru: {
      dir: "ltr",
      brandSub: "Исламская учебная библиотека",
      menuLabel: "Все разделы",
      drawerTitle: "Все разделы библиотеки",
      backHome: "← Главная",
      browseAll: "Все 10 разделов ▾",
      readerTitle: "Удобство чтения",
      themeLabel: "Тема",
      arabicSizeLabel: "Арабский шрифт",
      textSizeLabel: "Размер текста",
      juzSectionLabel: "Режим чтения Джуз Амма",
      surahScopeAll: "Все 37 сур",
      surahScopeOne: "Одна сура",
      ayahModeFull: "Вся сура",
      ayahModeOne: "Один аят",
      aboutLink: "О проекте и источники",
      englishOnlyNote: "Этот раздел пока представлен на английском языке (арабский текст и меню на русском). Джуз Амма, 40 хадисов ан-Навави, Дуа пророков, Притчи, Тематические аяты и хадисы о намазе доступны на русском языке.",
      items: { home: "Главная", salah: "Намаз и хадисы", juz: "Джуз Амма", nawawi: "40 хадисов", prophetsDuas: "Дуа пророков", lifeDuas: "Дуа в жизни", heart: "Спутник сердца", names: "99 имён", prophets: "25 пророков", parables: "Притчи", topics: "Аяты по темам" },
      footerNavHeading: "Разделы",
      footerRefHeading: "Источники и справочники"
    },
    fa: {
      dir: "rtl",
      brandTitle: "میزان الصلاة",
      brandSub: "کتابخانه مطالعات اسلامی",
      menuLabel: "همه بخش‌ها",
      drawerTitle: "مشاهده همه بخش‌ها",
      backHome: "← صفحه اصلی",
      browseAll: "همه ۱۰ بخش ▾",
      readerTitle: "راحتی مطالعه",
      themeLabel: "پوسته",
      themeLight: "روشن",
      themeSepia: "گرم",
      themeDark: "تاریک",
      arabicSizeLabel: "اندازه خط عربی",
      textSizeLabel: "اندازه متن",
      juzSectionLabel: "حالت مطالعه جزء عمّ",
      surahScopeAll: "همه ۳۷ سوره",
      surahScopeOne: "یک سوره",
      ayahModeFull: "سوره کامل",
      ayahModeOne: "یک آیه",
      aboutLink: "درباره ما و منابع",
      englishOnlyNote: "توضیحات این بخش فعلاً به انگلیسی است (متن عربی و منوها فارسی هستند). جزء عمّ، چهل حدیث نووی، دعاهای پیامبران، امثال قرآن، آیات موضوعی و احادیث نماز به فارسی در دسترس هستند.",
      items: { home: "صفحه اصلی", salah: "نماز و حدیث", juz: "جزء عمّ", nawawi: "۴۰ حدیث نووی", prophetsDuas: "دعاهای پیامبران", lifeDuas: "دعاهای زندگی", heart: "همدم دل", names: "۹۹ نام الله", prophets: "۲۵ پیامبر", parables: "امثال قرآن", topics: "آیات موضوعی" },
      footerNavHeading: "بخش‌ها",
      footerRefHeading: "منابع و مراجع معتبر"
    },
    de: {
      dir: "ltr",
      brandSub: "Islamische Studienbibliothek",
      menuLabel: "Alle Sammlungen",
      drawerTitle: "Alle Sammlungen ansehen",
      backHome: "← Startseite",
      browseAll: "Alle 10 Bereiche ▾",
      readerTitle: "Lesekomfort",
      themeLabel: "Design",
      arabicSizeLabel: "Arabische Größe",
      textSizeLabel: "Textgröße",
      juzSectionLabel: "Juz 'Amma Lesemodus",
      surahScopeAll: "Alle 37 Suren",
      surahScopeOne: "Eine Sure",
      ayahModeFull: "Ganze Sure",
      ayahModeOne: "Ein Vers",
      aboutLink: "Über & Quellen",
      englishOnlyNote: "Dieser Bereich ist derzeit auf Englisch (arabischer Text und Menü auf Deutsch). Juz 'Amma, 40 Hadithe, Bittgebete der Propheten, Gleichnisse, Themenverse und Gebets-Hadithe sind auf Deutsch verfügbar.",
      items: { home: "Startseite", salah: "Gebet & Hadith", juz: "Juz 'Amma", nawawi: "40 Hadithe", prophetsDuas: "Propheten-Duas", lifeDuas: "Lebens-Duas", heart: "Herzensbegleiter", names: "99 Namen", prophets: "25 Propheten", parables: "Gleichnisse", topics: "Themenverse" },
      footerNavHeading: "Entdecken",
      footerRefHeading: "Quellen & Referenzen"
    },
    ms: {
      dir: "ltr",
      brandSub: "Perpustakaan Pengajian Islam",
      menuLabel: "Semua Koleksi",
      drawerTitle: "Terokai Semua Koleksi",
      backHome: "← Utama",
      browseAll: "Semua 10 Koleksi ▾",
      readerTitle: "Keselesaan Membaca",
      themeLabel: "Tema",
      arabicSizeLabel: "Saiz Arab",
      textSizeLabel: "Saiz Teks",
      juzSectionLabel: "Mod Bacaan Juz 'Amma",
      surahScopeAll: "Semua 37 Surah",
      surahScopeOne: "Satu Surah",
      ayahModeFull: "Surah Penuh",
      ayahModeOne: "Satu Ayat",
      aboutLink: "Mengenai & Sumber",
      englishOnlyNote: "Huraian bahagian ini kini dalam bahasa Inggeris (teks Arab & menu dalam Bahasa Melayu). Juz 'Amma, Hadis 40, Doa Para Nabi, Perumpamaan, dan Ayat Bertema tersedia dalam Bahasa Melayu.",
      items: { home: "Utama", salah: "Solat & Hadis", juz: "Juz 'Amma", nawawi: "Hadis 40", prophetsDuas: "Doa Para Nabi", lifeDuas: "Doa Kehidupan", heart: "Teman Hati", names: "99 Nama Allah", prophets: "25 Nabi", parables: "Perumpamaan", topics: "Ayat Bertema" },
      footerNavHeading: "Terokai",
      footerRefHeading: "Rujukan & Sumber Dipercayai"
    },
    sw: {
      dir: "ltr",
      brandSub: "Maktaba ya Masomo ya Kiislamu",
      menuLabel: "Mikusanyiko Yote",
      drawerTitle: "Vinjari Mikusanyiko Yote",
      backHome: "← Nyumbani",
      browseAll: "Mikusanyiko 10 ▾",
      readerTitle: "Starehe ya Kusoma",
      themeLabel: "Mandhari",
      arabicSizeLabel: "Ukubwa wa Kiarabu",
      textSizeLabel: "Ukubwa wa Maandishi",
      juzSectionLabel: "Mtindo wa Juz 'Amma",
      surahScopeAll: "Sura Zote 37",
      surahScopeOne: "Sura Moja",
      ayahModeFull: "Sura Kamili",
      ayahModeOne: "Aya Moja",
      aboutLink: "Kuhusu & Vyanzo",
      englishOnlyNote: "Sehemu hii kwa sasa iko kwa Kiingereza (Kiarabu na menyu ziko kwa Kiswahili). Juz 'Amma, Hadithi 40, Dua za Mitume, Mifano, Aya za Mada, na Hadithi za Swala zinapatikana kwa Kiswahili.",
      items: { home: "Nyumbani", salah: "Swala & Hadithi", juz: "Juz 'Amma", nawawi: "Hadithi 40", prophetsDuas: "Dua za Mitume", lifeDuas: "Dua za Maisha", heart: "Rafiki wa Moyo", names: "Majina 99", prophets: "Mitume 25", parables: "Mifano", topics: "Aya za Mada" },
      footerNavHeading: "Gundua",
      footerRefHeading: "Marejeo na Vyanzo Halisi"
    },
    zh: {
      dir: "ltr",
      brandSub: "伊斯兰学习图书馆",
      menuLabel: "所有合集",
      drawerTitle: "浏览所有合集",
      backHome: "← 首页",
      browseAll: "全部10个合集 ▾",
      readerTitle: "阅读设置",
      themeLabel: "主题",
      arabicSizeLabel: "阿拉伯文字号",
      textSizeLabel: "正文字号",
      juzSectionLabel: "第三十卷阅读模式",
      surahScopeAll: "全部37章",
      surahScopeOne: "单章阅读",
      ayahModeFull: "完整章节",
      ayahModeOne: "逐节阅读",
      aboutLink: "关于与来源",
      englishOnlyNote: "本版块说明目前为英文（阿拉伯文与导航为中文）。第三十卷、脑威四十段圣训、先知祈祷词、古兰经比喻、主题经文与礼拜圣训均已提供中文版。",
      items: { home: "首页", salah: "礼拜与圣训", juz: "第三十卷", nawawi: "四十段圣训", prophetsDuas: "先知祈祷词", lifeDuas: "生活祈祷词", heart: "心灵伴侣", names: "真主99尊名", prophets: "25位先知", parables: "古兰经比喻", topics: "主题经文" },
      footerNavHeading: "探索",
      footerRefHeading: "权威参考来源"
    },
    tl: {
      dir: "ltr",
      brandSub: "Aklatan ng Pag-aaral ng Islam",
      menuLabel: "Lahat ng Koleksyon",
      drawerTitle: "Tingnan Lahat ng Koleksyon",
      backHome: "← Tahanan",
      browseAll: "Lahat ng 10 Koleksyon ▾",
      readerTitle: "Kaginhawaan sa Pagbasa",
      themeLabel: "Tema",
      arabicSizeLabel: "Laki ng Arabic",
      textSizeLabel: "Laki ng Teksto",
      juzSectionLabel: "Paraan ng Pagbasa ng Juz 'Amma",
      surahScopeAll: "Lahat ng 37 Surah",
      surahScopeOne: "Isang Surah",
      ayahModeFull: "Buong Surah",
      ayahModeOne: "Isang Ayah",
      aboutLink: "Tungkol at Sanggunian",
      englishOnlyNote: "Ang bahaging ito ay nasa Ingles pa sa ngayon (Arabic at menu ay nasa Tagalog). Ang Juz 'Amma, 40 Hadith, Panalangin ng mga Propeta, Talinhaga, at mga Talata ay nasa Tagalog na.",
      items: { home: "Tahanan", salah: "Salah at Hadith", juz: "Juz 'Amma", nawawi: "40 Hadith", prophetsDuas: "Dua ng mga Propeta", lifeDuas: "Dua sa Buhay", heart: "Kasama ng Puso", names: "99 Pangalan", prophets: "25 Propeta", parables: "Talinhaga", topics: "Mga Talata" },
      footerNavHeading: "Tuklasin",
      footerRefHeading: "Mga Pinagkakatiwalaang Sanggunian"
    },
    ml: {
      dir: "ltr",
      brandSub: "ഇസ്ലാമിക പഠന ലൈബ്രറി",
      menuLabel: "എല്ലാ വിഭാഗങ്ങളും",
      drawerTitle: "എല്ലാ വിഭാഗങ്ങളും കാണുക",
      backHome: "← ഹോം",
      browseAll: "എല്ലാ 10 വിഭാഗങ്ങളും ▾",
      readerTitle: "വായനാ സൗകര്യം",
      themeLabel: "തീം",
      arabicSizeLabel: "അറബിക് വലുപ്പം",
      textSizeLabel: "അക്ഷര വലുപ്പം",
      juzSectionLabel: "ജുസ്അ് അമ്മ വായനാ രീതി",
      surahScopeAll: "എല്ലാ 37 സൂറത്തുകളും",
      surahScopeOne: "ഒരു സൂറത്ത്",
      ayahModeFull: "പൂർണ്ണ സൂറത്ത്",
      ayahModeOne: "ഒരു ആയത്ത്",
      aboutLink: "വിവരങ്ങളും സ്രോതസ്സുകളും",
      englishOnlyNote: "ഈ വിഭാഗം നിലവിൽ ഇംഗ്ലീഷിലാണ് (അറബിക് പാഠവും മെനുവും മലയാളത്തിലാണ്). ജുസ്അ് അമ്മ, 40 ഹദീസുകൾ, പ്രവാചക പ്രാർത്ഥനകൾ, ഉപമകൾ, വിഷയാധിഷ്ഠിത ആയത്തുകൾ എന്നിവ മലയാളത്തിൽ ലഭ്യമാണ്.",
      items: { home: "ഹോം", salah: "നമസ്കാരം & ഹദീസ്", juz: "ജുസ്അ് അമ്മ", nawawi: "40 ഹദീസുകൾ", prophetsDuas: "പ്രവാചക ദുആകൾ", lifeDuas: "ജീവിത ദുആകൾ", heart: "ഹൃദയ സഹചാരി", names: "99 നാമങ്ങൾ", prophets: "25 പ്രവാചകന്മാർ", parables: "ഉപമകൾ", topics: "വിഷയാധിഷ്ഠിത ആയത്തുകൾ" },
      footerNavHeading: "വിഭാഗങ്ങൾ",
      footerRefHeading: "അവലംബങ്ങളും വിശ്വസനീയ സ്രോതസ്സുകളും"
    },
    ta: {
      dir: "ltr",
      brandSub: "இஸ்லாமிய கல்வி நூலகம்",
      menuLabel: "அனைத்து பிரிவுகள்",
      drawerTitle: "அனைத்து பிரிவுகளையும் காண்க",
      backHome: "← முகப்பு",
      browseAll: "அனைத்து 10 பிரிவுகள் ▾",
      readerTitle: "வாசிப்பு வசதி",
      themeLabel: "தீம்",
      arabicSizeLabel: "அரபி அளவு",
      textSizeLabel: "எழுத்து அளவு",
      juzSectionLabel: "ஜுஸ்அ அம்ம வாசிப்பு முறை",
      surahScopeAll: "அனைத்து 37 சூராக்கள்",
      surahScopeOne: "ஒரு சூரா",
      ayahModeFull: "முழு சூரா",
      ayahModeOne: "ஒரு வசனம்",
      aboutLink: "விவரங்கள் & ஆதாரங்கள்",
      englishOnlyNote: "இப்பகுதியின் விளக்கங்கள் தற்போது ஆங்கிலத்தில் உள்ளன (அரபி உரை மற்றும் மெனு தமிழில் உள்ளன). ஜுஸ்அ அம்ம, 40 ஹதீஸ்கள், நபிமார்களின் துஆக்கள், உவமைகள் மற்றும் தலைப்பு வசனங்கள் தமிழில் கிடைக்கின்றன.",
      items: { home: "முகப்பு", salah: "தொழுகை & ஹதீஸ்", juz: "ஜுஸ்அ அம்ம", nawawi: "40 ஹதீஸ்கள்", prophetsDuas: "நபிமார்களின் துஆக்கள்", lifeDuas: "வாழ்க்கை துஆக்கள்", heart: "இதயத் தோழன்", names: "99 பெயர்கள்", prophets: "25 நபிமார்கள்", parables: "உவமைகள்", topics: "தலைப்பு வசனங்கள்" },
      footerNavHeading: "ஆராய்க",
      footerRefHeading: "ஆதாரங்கள் & நம்பகமான தளங்கள்"
    },
    te: {
      dir: "ltr",
      brandSub: "ఇస్లామిక్ అధ్యయన గ్రంథాలయం",
      menuLabel: "అన్ని విభాగాలు",
      drawerTitle: "అన్ని విభాగాలను చూడండి",
      backHome: "← హోమ్",
      browseAll: "అన్ని 10 విభాగాలు ▾",
      readerTitle: "చదివే సౌకర్యం",
      themeLabel: "థీమ్",
      arabicSizeLabel: "అరబిక్ పరిమాణం",
      textSizeLabel: "అక్షర పరిమాణం",
      juzSectionLabel: "జుజ్ అమ్మ చదివే విధానం",
      surahScopeAll: "అన్ని 37 సూరాలు",
      surahScopeOne: "ఒక సూరా",
      ayahModeFull: "పూర్తి సూరా",
      ayahModeOne: "ఒక ఆయత్",
      aboutLink: "వివరాలు & ఆధారాలు",
      englishOnlyNote: "ఈ విభాగం ప్రస్తుతం ఆంగ్లంలో ఉంది (అరబిక్ పాఠం & మెనూ తెలుగులో ఉన్నాయి). జుజ్ అమ్మ, 40 హదీసులు, ప్రవక్తల దుఆలు, ఉపమానాలు మరియు అంశాల ఆయతులు తెలుగులో అందుబాటులో ఉన్నాయి.",
      items: { home: "హోమ్", salah: "నమాజ్ & హదీస్", juz: "జుజ్ అమ్మ", nawawi: "40 హదీసులు", prophetsDuas: "ప్రవక్తల దుఆలు", lifeDuas: "జీవిత దుఆలు", heart: "హృదయ సహచరుడు", names: "99 నామాలు", prophets: "25 ప్రవక్తలు", parables: "ఉపమానాలు", topics: "విషయ ఆయతులు" },
      footerNavHeading: "అన్వేషించండి",
      footerRefHeading: "నమ్మకమైన ఆధారాలు"
    },
    as: {
      dir: "ltr",
      brandSub: "ইছলামিক অধ্যয়ন পুথিভঁৰাল",
      menuLabel: "সকলো সংগ্ৰহ",
      drawerTitle: "সকলো সংগ্ৰহ চাওক",
      backHome: "← মূল পৃষ্ঠা",
      browseAll: "সকলো ১০টা বিভাগ ▾",
      readerTitle: "পঢ়াৰ সুবিধা",
      themeLabel: "থীম",
      arabicSizeLabel: "আৰবী আখৰ",
      textSizeLabel: "লিখনিৰ আকাৰ",
      juzSectionLabel: "জুজ আম্মা পঢ়াৰ ধৰণ",
      surahScopeAll: "সকলো ৩৭ ছূৰা",
      surahScopeOne: "এটা ছূৰা",
      ayahModeFull: "সম্পূৰ্ণ ছূৰা",
      ayahModeOne: "এটা আয়াত",
      aboutLink: "পৰিচয় আৰু উৎস",
      englishOnlyNote: "এই অংশৰ বিৱৰণ বৰ্তমান ইংৰাজীত আছে (আৰবী পাঠ আৰু মেনু অসমীয়াত)। জুজ আম্মা, ৪০ হাদিছ, নবীসকলৰ দোৱা, উপমা আৰু বিষয়ভিত্তিক আয়াত অসমীয়াত উপলব্ধ।",
      items: { home: "মূল পৃষ্ঠা", salah: "নামাজ আৰু হাদিছ", juz: "জুজ আম্মা", nawawi: "৪০ হাদিছ", prophetsDuas: "নবীসকলৰ দোৱা", lifeDuas: "জীৱনৰ দোৱা", heart: "হৃদয়ৰ লগৰী", names: "৯৯ নাম", prophets: "২৫ নবী", parables: "উপমা", topics: "বিষয়ভিত্তিক আয়াত" },
      footerNavHeading: "বিভাগসমূহ",
      footerRefHeading: "তথ্যসূত্ৰ আৰু নিৰ্ভৰযোগ্য উৎস"
    },
    ps: {
      dir: "rtl",
      brandTitle: "میزان الصلاة",
      brandSub: "د اسلامي مطالعاتو کتابتون",
      menuLabel: "ټولې برخې",
      drawerTitle: "ټولې برخې وګورئ",
      backHome: "← اصلي پاڼه",
      browseAll: "ټولې ۱۰ برخې ▾",
      readerTitle: "د لوستلو اسانتیا",
      themeLabel: "بڼه",
      themeLight: "روښانه",
      themeSepia: "ګرم",
      themeDark: "تیاره",
      arabicSizeLabel: "عربي خط",
      textSizeLabel: "د متن اندازه",
      juzSectionLabel: "د جزء عمّ لوستل",
      surahScopeAll: "ټول ۳۷ سورتونه",
      surahScopeOne: "یو سورت",
      ayahModeFull: "بشپړ سورت",
      ayahModeOne: "یو آیت",
      aboutLink: "پېژندنه او سرچینې",
      englishOnlyNote: "د دې برخې تشریح دا مهال په انګلیسي کې ده (عربي متن او مینو په پښتو کې دي). جزء عمّ، څلوېښت احادیث، د انبیاوو دعاګانې، مثالونه او موضوعي آیتونه په پښتو کې شته.",
      items: { home: "اصلي پاڼه", salah: "لمونځ او حدیث", juz: "جزء عمّ", nawawi: "۴۰ احادیث", prophetsDuas: "د انبیاوو دعاګانې", lifeDuas: "د ژوند دعاګانې", heart: "د زړه ملګری", names: "۹۹ نومونه", prophets: "۲۵ انبیاء", parables: "قرآني مثالونه", topics: "موضوعي آیتونه" },
      footerNavHeading: "برخې",
      footerRefHeading: "معتبرې سرچینې"
    },
    th: {
      dir: "ltr",
      brandSub: "ห้องสมุดอิสลามศึกษา",
      menuLabel: "ทุกหมวดหมู่",
      drawerTitle: "เลือกดูทุกหมวดหมู่",
      backHome: "← หน้าแรก",
      browseAll: "ทั้ง 10 หมวดหมู่ ▾",
      readerTitle: "ตั้งค่าการอ่าน",
      themeLabel: "ธีม",
      arabicSizeLabel: "ขนาดอักษรอาหรับ",
      textSizeLabel: "ขนาดตัวอักษร",
      juzSectionLabel: "โหมดอ่านญุซอ์อัมมา",
      surahScopeAll: "ทุก 37 ซูเราะฮ์",
      surahScopeOne: "ทีละซูเราะฮ์",
      ayahModeFull: "ทั้งซูเราะฮ์",
      ayahModeOne: "ทีละอายะฮ์",
      aboutLink: "เกี่ยวกับและแหล่งอ้างอิง",
      englishOnlyNote: "คำอธิบายในส่วนนี้ยังเป็นภาษาอังกฤษ (ตัวบทอาหรับและเมนูเป็นภาษาไทย) ญุซอ์อัมมา หะดีษ 40 ดุอาอ์นบี อุปมา และอายะฮ์ตามหัวข้อพร้อมให้บริการเป็นภาษาไทยแล้ว",
      items: { home: "หน้าแรก", salah: "ละหมาดและหะดีษ", juz: "ญุซอ์อัมมา", nawawi: "40 หะดีษ", prophetsDuas: "ดุอาอ์นบี", lifeDuas: "ดุอาอ์ชีวิต", heart: "เพื่อนใจ", names: "99 พระนาม", prophets: "25 นบี", parables: "อุปมาอัลกุรอาน", topics: "อายะฮ์ตามหัวข้อ" },
      footerNavHeading: "สำรวจ",
      footerRefHeading: "แหล่งอ้างอิงที่เชื่อถือได้"
    },
    vi: {
      dir: "ltr",
      brandSub: "Thư viện Học tập Islam",
      menuLabel: "Tất cả Bộ sưu tập",
      drawerTitle: "Khám phá Bộ sưu tập",
      backHome: "← Trang chủ",
      browseAll: "Tất cả 10 mục ▾",
      readerTitle: "Tiện ích Đọc",
      themeLabel: "Giao diện",
      arabicSizeLabel: "Cỡ chữ Ả Rập",
      textSizeLabel: "Cỡ chữ",
      juzSectionLabel: "Chế độ đọc Juz 'Amma",
      surahScopeAll: "Tất cả 37 Surah",
      surahScopeOne: "Từng Surah",
      ayahModeFull: "Toàn Surah",
      ayahModeOne: "Từng Ayah",
      aboutLink: "Giới thiệu & Nguồn",
      englishOnlyNote: "Phần mô tả này hiện đang bằng tiếng Anh (văn bản Ả Rập và menu bằng tiếng Việt). Juz 'Amma, 40 Hadith, Lời cầu nguyện các Sứ giả, Dụ ngôn và Câu kinh theo chủ đề đã có đầy đủ tiếng Việt.",
      items: { home: "Trang chủ", salah: "Salah & Hadith", juz: "Juz 'Amma", nawawi: "40 Hadith", prophetsDuas: "Dua các Sứ giả", lifeDuas: "Dua Cuộc sống", heart: "Bạn đồng hành Tâm hồn", names: "99 Danh xưng", prophets: "25 Sứ giả", parables: "Dụ ngôn", topics: "Câu kinh Chủ đề" },
      footerNavHeading: "Khám phá",
      footerRefHeading: "Nguồn tham khảo Uy tín"
    },
    bs: {
      dir: "ltr",
      brandSub: "Islamska studijska biblioteka",
      menuLabel: "Sve kolekcije",
      drawerTitle: "Pregledaj sve kolekcije",
      backHome: "← Početna",
      browseAll: "Svih 10 sekcija ▾",
      readerTitle: "Udobnost čitanja",
      themeLabel: "Tema",
      arabicSizeLabel: "Arapski font",
      textSizeLabel: "Veličina teksta",
      juzSectionLabel: "Način čitanja Amme džuza",
      surahScopeAll: "Svih 37 sura",
      surahScopeOne: "Jedna sura",
      ayahModeFull: "Cijela sura",
      ayahModeOne: "Jedan ajet",
      aboutLink: "O stranici i izvori",
      englishOnlyNote: "Opisi ove sekcije su trenutno na engleskom (arapski tekst i meni su na bosanskom). Amme džuz, 40 hadisa, Dove poslanika, Primjeri iz Kur'ana, Tematski ajeti i Namaski hadisi dostupni su na bosanskom.",
      items: { home: "Početna", salah: "Namaz i hadis", juz: "Amme džuz", nawawi: "40 hadisa", prophetsDuas: "Dove poslanika", lifeDuas: "Životne dove", heart: "Pratilac srca", names: "99 imena", prophets: "25 poslanika", parables: "Primjeri", topics: "Tematski ajeti" },
      footerNavHeading: "Istraži",
      footerRefHeading: "Reference i pouzdani izvori"
    },
    it: {
      dir: "ltr",
      brandSub: "Biblioteca di Studi Islamici",
      menuLabel: "Tutte le Sezioni",
      drawerTitle: "Esplora Tutte le Sezioni",
      backHome: "← Home",
      browseAll: "Tutte le 10 Sezioni ▾",
      readerTitle: "Comfort di Lettura",
      themeLabel: "Tema",
      arabicSizeLabel: "Dimensione Arabo",
      textSizeLabel: "Dimensione Testo",
      aboutLink: "Info & Fonti",
      englishOnlyNote: "Questa sezione è attualmente in inglese (testo arabo e menu in italiano). Juz 'Amma, 40 Hadith, Invocazioni dei Profeti, Parabole e Versetti Tematici sono disponibili in italiano.",
      items: { home: "Home", salah: "Salah e Hadith", juz: "Juz 'Amma", nawawi: "40 Hadith", prophetsDuas: "Dua dei Profeti", lifeDuas: "Dua della Vita", heart: "Compagno del Cuore", names: "99 Nomi", prophets: "25 Profeti", parables: "Parabole", topics: "Versetti Tematici" }
    },
    ku: {
      dir: "rtl",
      brandTitle: "میزان الصلاة",
      brandSub: "کتێبخانەی خوێندنی ئیسلامی",
      menuLabel: "هەموو بەشەکان",
      drawerTitle: "هەموو بەشەکان ببینە",
      backHome: "← سەرەکی",
      browseAll: "هەموو ١٠ بەشەکان ▾",
      readerTitle: "ئاسوودەیی خوێندنەوە",
      themeLabel: "ڕووکار",
      arabicSizeLabel: "قەبارەی عەرەبی",
      textSizeLabel: "قەبارەی دەق",
      aboutLink: "دەربارە و سەرچاوەکان",
      englishOnlyNote: "ئەم بەشە لە ئێستادا بە ئینگلیزییە (دەقی عەرەبی و لیستەکان بە کوردین). جوزئی عەممە، چل فەرموودە، دوعای پێغەمبەران، نموونەکان و ئایەتەکان بە کوردی بەردەستن.",
      items: { home: "سەرەکی", salah: "نوێژ و فەرموودە", juz: "جوزئی عەممە", nawawi: "٤٠ فەرموودە", prophetsDuas: "دوعای پێغەمبەران", lifeDuas: "دوعای ژیان", heart: "هاوڕێی دڵ", names: "٩٩ ناوەکانی خوا", prophets: "٢٥ پێغەمبەر", parables: "نموونەکانی قورئان", topics: "ئایەتەکان" }
    },
    ug: {
      dir: "rtl",
      brandTitle: "مىزانۇسسەلات",
      brandSub: "ئىسلامىي تەتقىقات كۇتۇپخانىسى",
      menuLabel: "بارلىق بۆلۈملەر",
      drawerTitle: "بارلىق بۆلۈملەرنى كۆرۈش",
      backHome: "← باش بەت",
      browseAll: "بارلىق 10 بۆلۈم ▾",
      readerTitle: "ئوقۇش تەڭشىكى",
      themeLabel: "تېما",
      arabicSizeLabel: "ئەرەبچە خەت چوڭلۇقى",
      textSizeLabel: "خەت چوڭلۇقى",
      aboutLink: "ھەققىدە ۋە مەنبەلەر",
      englishOnlyNote: "بۇ بۆلۈم ھازىرچە ئىنگلىزچە (ئەرەبچە تېكىست ۋە تىزىملىك ئۇيغۇرچە). ئاممە پارىسى، 40 ھەدىس، پەيغەمبەرلەر دۇئالىرى ۋە قۇرئان ئايەتلىرى ئۇيغۇرچە بار.",
      items: { home: "باش بەت", salah: "ناماز ۋە ھەدىس", juz: "ئاممە پارىسى", nawawi: "40 ھەدىس", prophetsDuas: "پەيغەمبەر دۇئالىرى", lifeDuas: "ھايات دۇئالىرى", heart: "قەلب ھەمراھى", names: "99 گۈزەل ئىسىم", prophets: "25 پەيغەمبەر", parables: "مىساللار", topics: "تېمىلىق ئايەتلەر" }
    },
    uz: {
      dir: "ltr",
      brandSub: "Islomiy ta'lim kutubxonasi",
      menuLabel: "Barcha bo'limlar",
      drawerTitle: "Barcha bo'limlarni ko'rish",
      backHome: "← Bosh sahifa",
      browseAll: "Barcha 10 bo'lim ▾",
      readerTitle: "O'qish qulayligi",
      aboutLink: "Loyiha va manbalar",
      englishOnlyNote: "Bu bo'lim hozircha ingliz tilida (arabcha matn va menyu o'zbek tilida). Amma porasi, 40 hadis, Payg'ambarlar duolari, Misollar va Mavzuli oyatlar o'zbek tilida mavjud.",
      items: { home: "Bosh sahifa", salah: "Namoz va Hadis", juz: "Amma porasi", nawawi: "40 Hadis", prophetsDuas: "Payg'ambarlar duosi", lifeDuas: "Hayotiy duolar", heart: "Qalb hamrohi", names: "99 ism", prophets: "25 payg'ambar", parables: "Misollar", topics: "Mavzuli oyatlar" }
    },
    az: {
      dir: "ltr",
      brandSub: "İslam Elmləri Kitabxanası",
      menuLabel: "Bütün Bölmələr",
      drawerTitle: "Bütün Bölmələrə Bax",
      backHome: "← Ana Səhifə",
      browseAll: "Bütün 10 Bölmə ▾",
      readerTitle: "Oxu Rahatlığı",
      aboutLink: "Haqqında və Mənbələr",
      englishOnlyNote: "Bu bölmə hazırda ingilis dilindədir (ərəb mətni və menyular Azərbaycan dilindədir). Ammə cüzü, 40 Hədis, Peyğəmbər Duaları, Məsəllər və Mövzulu Ayələr Azərbaycan dilində mövcuddur.",
      items: { home: "Ana Səhifə", salah: "Namaz və Hədis", juz: "Ammə Cüzü", nawawi: "40 Hədis", prophetsDuas: "Peyğəmbər Duaları", lifeDuas: "Həyat Duaları", heart: "Qəlb Rəhbəri", names: "99 Ad", prophets: "25 Peyğəmbər", parables: "Məsəllər", topics: "Mövzulu Ayələr" }
    },
    ky: {
      dir: "ltr",
      brandSub: "Ислам илимдери китепканасы",
      menuLabel: "Бардык бөлүмдөр",
      drawerTitle: "Бардык бөлүмдөрдү көрүү",
      backHome: "← Башкы бет",
      browseAll: "Бардык 10 бөлүм ▾",
      readerTitle: "Окуу ыңгайлуулугу",
      aboutLink: "Жөнүндө жана булактар",
      englishOnlyNote: "Бул бөлүм азырынча англис тилинде (арабча текст жана меню кыргызча). Амма парасы, 40 хадис, Пайгамбарлар дубалары, Мисалдар жана Темалык аяттар кыргызча бар.",
      items: { home: "Башкы бет", salah: "Намаз жана Хадис", juz: "Амма парасы", nawawi: "40 Хадис", prophetsDuas: "Пайгамбарлар дубасы", lifeDuas: "Турмуш дубалары", heart: "Жүрөк шериги", names: "99 ысым", prophets: "25 пайгамбар", parables: "Мисалдар", topics: "Темалык аяттар" }
    },
    si: {
      dir: "ltr",
      brandSub: "ඉස්ලාමීය අධ්‍යයන පුස්තකාලය",
      menuLabel: "සියලු අංශ",
      drawerTitle: "සියලු අංශ බලන්න",
      backHome: "← මුල් පිටුව",
      browseAll: "සියලු අංශ 10 ▾",
      readerTitle: "කියවීමේ පහසුව",
      aboutLink: "තොරතුරු සහ මූලාශ්‍ර",
      englishOnlyNote: "මෙම කොටස දැනට ඉංග්‍රීසියෙන් ඇත (අරාබි පෙළ සහ මෙනුව සිංහලෙන්). ජුස්අ අම්මා, හදීස් 40, නබිවරුන්ගේ දුආ, උපමා සහ තේමා වාක්‍ය සිංහලෙන් ලබා ගත හැක.",
      items: { home: "මුල් පිටුව", salah: "සලාත් සහ හදීස්", juz: "ජුස්අ අම්මා", nawawi: "හදීස් 40", prophetsDuas: "නබිවරුන්ගේ දුආ", lifeDuas: "ජීවිත දුආ", heart: "හදවතේ සගයා", names: "99 නාම", prophets: "25 නබිවරු", parables: "උපමා", topics: "තේමා වාක්‍ය" }
    },
    km: {
      dir: "ltr",
      brandSub: "បណ្ណាល័យសិក្សាឥស្លាម",
      menuLabel: "ផ្នែកទាំងអស់",
      drawerTitle: "មើលផ្នែកទាំងអស់",
      backHome: "← ទំព័រដើម",
      browseAll: "ផ្នែកទាំង ១០ ▾",
      readerTitle: "ការកំណត់ការអាន",
      aboutLink: "អំពីគេហទំព័រ និងប្រភព",
      englishOnlyNote: "ផ្នែកនេះបច្ចុប្បន្នជាភាសាអង់គ្លេស (អក្សរអារ៉ាប់ និងម៉ឺនុយជាភាសាខ្មែរ)។ ជុហ្សអាម៉ា ហាឌីស៤០ ឌូអារបស់ព្យាការី និងខគម្ពីរមានជាភាសាខ្មែរ។",
      items: { home: "ទំព័រដើម", salah: "សឡាត និងហាឌីស", juz: "ជុហ្សអាម៉ា", nawawi: "ហាឌីស ៤០", prophetsDuas: "ឌូអាព្យាការី", lifeDuas: "ឌូអាជីវិត", heart: "មិត្តភក្តិបេះដូង", names: "៩៩ ព្រះនាម", prophets: "២៥ ព្យាការី", parables: "ពាក្យប្រៀបធៀប", topics: "ខគម្ពីរតាមប្រធានបទ" }
    },
    ja: {
      dir: "ltr",
      brandSub: "イスラーム学習ライブラリ",
      menuLabel: "すべてのコレクション",
      drawerTitle: "すべてのコレクション",
      backHome: "← ホーム",
      browseAll: "全10セクション ▾",
      readerTitle: "閲覧設定",
      themeLabel: "テーマ",
      arabicSizeLabel: "アラビア語サイズ",
      textSizeLabel: "文字サイズ",
      aboutLink: "概要と出典",
      englishOnlyNote: "このセクションの解説は現在英語です（アラビア語本文とメニューは日本語）。ジュズ・アンマ、ナワウィー40ハディース、預言者のドゥアー、譬え、テーマ別節は日本語でご覧いただけます。",
      items: { home: "ホーム", salah: "礼拝とハディース", juz: "ジュズ・アンマ", nawawi: "40ハディース", prophetsDuas: "預言者のドゥアー", lifeDuas: "日常のドゥアー", heart: "心の伴侶", names: "99の美名", prophets: "25人の預言者", parables: "クルアーンの譬え", topics: "テーマ別節" }
    },
    sr: {
      dir: "ltr",
      brandSub: "Исламска студијска библиотека",
      menuLabel: "Све збирке",
      drawerTitle: "Прегледај све збирке",
      backHome: "← Почетна",
      browseAll: "Свих 10 секција ▾",
      readerTitle: "Подешавања читања",
      aboutLink: "О сајту и извори",
      englishOnlyNote: "Овај одељак је тренутно на енглеском (арапски текст и мени су на српском). Џуз Аме, 40 хадиса, Дове посланика, Примери и Тематски ајети доступни су на српском.",
      items: { home: "Почетна", salah: "Намаз и хадис", juz: "Џуз Аме", nawawi: "40 хадиса", prophetsDuas: "Дове посланика", lifeDuas: "Животне дове", heart: "Пратилац срца", names: "99 имена", prophets: "25 посланика", parables: "Примери", topics: "Тематски ајети" }
    },
    pt: {
      dir: "ltr",
      brandSub: "Biblioteca de Estudos Islâmicos",
      menuLabel: "Todas as Coleções",
      drawerTitle: "Explorar Coleções",
      backHome: "← Início",
      browseAll: "Todas as 10 Coleções ▾",
      readerTitle: "Conforto de Leitura",
      themeLabel: "Tema",
      arabicSizeLabel: "Tamanho Árabe",
      textSizeLabel: "Tamanho do Texto",
      aboutLink: "Sobre & Fontes",
      englishOnlyNote: "Esta seção está atualmente em inglês (texto árabe e menu em português). Juz 'Amma, 40 Hadiths, Súplicas dos Profetas, Parábolas, Versículos Temáticos e Hadiths do Salah estão disponíveis em português.",
      items: { home: "Início", salah: "Salah & Hadiths", juz: "Juz 'Amma", nawawi: "40 Hadiths", prophetsDuas: "Duas dos Profetas", lifeDuas: "Duas da Vida", heart: "Companheiro do Coração", names: "99 Nomes", prophets: "25 Profetas", parables: "Parábolas", topics: "Versículos" }
    },
    nl: {
      dir: "ltr",
      brandSub: "Islamitische Studiebibliotheek",
      menuLabel: "Alle Collecties",
      drawerTitle: "Bekijk Alle Collecties",
      backHome: "← Home",
      browseAll: "Alle 10 Collecties ▾",
      readerTitle: "Leescomfort",
      themeLabel: "Thema",
      arabicSizeLabel: "Arabische Grootte",
      textSizeLabel: "Tekstgrootte",
      aboutLink: "Over & Bronnen",
      englishOnlyNote: "Deze sectie is momenteel in het Engels (Arabische tekst en menu in het Nederlands). Juz 'Amma, 40 Hadiths, Smeekbeden van de Profeten, Gelijkenissen en Thematische Verzen zijn beschikbaar in het Nederlands.",
      items: { home: "Home", salah: "Gebed & Hadith", juz: "Juz 'Amma", nawawi: "40 Hadiths", prophetsDuas: "Profeten Duas", lifeDuas: "Levens Duas", heart: "Hartgenoot", names: "99 Namen", prophets: "25 Profeten", parables: "Gelijkenissen", topics: "Thematische Verzen" }
    },
    sq: {
      dir: "ltr",
      brandSub: "Biblioteka e Studimeve Islame",
      menuLabel: "Të gjitha koleksionet",
      drawerTitle: "Shfleto të gjitha",
      backHome: "← Kryefaqja",
      browseAll: "Të gjitha 10 seksionet ▾",
      readerTitle: "Komoditeti i leximit",
      aboutLink: "Rreth & Burimet",
      englishOnlyNote: "Kjo pjesë është aktualisht në anglisht (teksti arab dhe menyja në shqip). Xhuzi Amme, 40 Hadithet, Lutjet e Profetëve, Shembujt dhe Ajetet Tematike janë në gjuhën shqipe.",
      items: { home: "Kryefaqja", salah: "Namazi & Hadithet", juz: "Xhuzi Amme", nawawi: "40 Hadithet", prophetsDuas: "Lutjet e Profetëve", lifeDuas: "Lutjet e Jetës", heart: "Shoku i Zemrës", names: "99 Emrat", prophets: "25 Profetët", parables: "Shembujt", topics: "Ajete Tematike" }
    },
    ha: {
      dir: "ltr",
      brandSub: "Laburaren Nazarin Musulunci",
      menuLabel: "Dukan Sassan",
      drawerTitle: "Duba Dukan Sassan",
      backHome: "← Gida",
      browseAll: "Dukan Sassan 10 ▾",
      readerTitle: "Jin Dadin Karatu",
      aboutLink: "Game da Mu & Tushe",
      englishOnlyNote: "Wannan sashe yana cikin Turanci a yanzu (Larabci da menu suna cikin Hausa). Juz 'Amma, Hadisai 40, Addu'o'in Annabawa, Misalai da Ayoyi suna cikin Hausa.",
      items: { home: "Gida", salah: "Sallah & Hadisi", juz: "Juz 'Amma", nawawi: "Hadisai 40", prophetsDuas: "Addu'ar Annabawa", lifeDuas: "Addu'ar Rayuwa", heart: "Abokin Zuciya", names: "Sunaye 99", prophets: "Annabawa 25", parables: "Misalai", topics: "Ayoyin Batutuwa" }
    },
    so: {
      dir: "ltr",
      brandSub: "Maktabadda Barashada Islaamka",
      menuLabel: "Dhammaan Qaybaha",
      drawerTitle: "Eeg Dhammaan Qaybaha",
      backHome: "← Bogga Hore",
      browseAll: "Dhammaan 10 Qaybood ▾",
      readerTitle: "Raaxada Akhriska",
      aboutLink: "Ku saabsan & Ilaha",
      englishOnlyNote: "Qaybtan hadda waxay ku qoran tahay Ingiriisi (Carabiga iyo liiska waxay ku qoran yihiin Soomaali). Juz 'Amma, 40 Xadiis, Ducooyinka Nabiyada, Tusaalooyinka iyo Aayadaha waxay ku jiraan Soomaali.",
      items: { home: "Bogga Hore", salah: "Salaadda & Xadiiska", juz: "Juz 'Amma", nawawi: "40 Xadiis", prophetsDuas: "Ducada Nabiyada", lifeDuas: "Ducada Nolosha", heart: "Saaxiibka Qalbiga", names: "99 Magac", prophets: "25 Nabi", parables: "Tusaalooyin", topics: "Aayado Mawduucyo" }
    }
  };

  Object.entries(WAVE1_PACKS).forEach(([code, overrides]) => {
    SHELL_I18N[code] = {
      ...SHELL_I18N.en,
      ...overrides,
      items: { ...SHELL_I18N.en.items, ...(overrides.items || {}) }
    };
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
      // ignore storage errors
    }
  }

  const rawPage = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  const currentPage = rawPage === "" || rawPage === "/" ? "index.html" : rawPage;
  let lang = loadJSON(STORAGE_KEYS.lang, "en");
  if (!SHELL_I18N[lang]) lang = "en";
  let theme = loadJSON(STORAGE_KEYS.theme, "light");
  if (!VALID_THEMES.includes(theme)) theme = "light";

  const DEFAULT_READER = {
    arabicSize: 25,
    textScale: "normal",
    spacing: "normal",
    zen: false
  };
  let readerPrefs = { ...DEFAULT_READER, ...(loadJSON(STORAGE_KEYS.reader, {}) || {}) };
  readerPrefs.zen = false;

  function applyTheme(next) {
    if (!VALID_THEMES.includes(next)) next = "light";
    theme = next;
    document.documentElement.setAttribute("data-theme", theme);
    saveJSON(STORAGE_KEYS.theme, theme);
    syncReaderPopoverUI();
  }

  function cycleTheme() {
    const idx = VALID_THEMES.indexOf(theme);
    applyTheme(VALID_THEMES[(idx + 1) % VALID_THEMES.length]);
  }

  function applyReaderPrefs(save) {
    const arPx = Math.min(44, Math.max(18, Number(readerPrefs.arabicSize) || 25));
    readerPrefs.arabicSize = arPx;
    document.documentElement.style.setProperty("--arabic-size", arPx + "px");

    const scaleMap = { normal: "1", large: "1.09", xlarge: "1.18" };
    const scale = scaleMap[readerPrefs.textScale] || "1";
    document.documentElement.style.setProperty("--read-scale", scale);
    document.documentElement.setAttribute("data-read-scale", readerPrefs.textScale || "normal");

    const isRelaxed = readerPrefs.spacing === "relaxed";
    document.body.classList.toggle("relaxed-reading", isRelaxed);

    const isZen = Boolean(readerPrefs.zen);
    document.body.classList.toggle("zen-mode", isZen);
    const exitBtn = document.getElementById("exitZenBtn");
    if (exitBtn) exitBtn.hidden = !isZen;

    if (save) {
      saveJSON(STORAGE_KEYS.reader, {
        arabicSize: readerPrefs.arabicSize,
        textScale: readerPrefs.textScale,
        spacing: readerPrefs.spacing
      });
    }
    syncReaderPopoverUI();
  }

  function syncReaderPopoverUI() {
    const pop = document.getElementById("readerPopover");
    if (!pop) return;
    pop.querySelectorAll("[data-set-theme]").forEach((b) => {
      b.classList.toggle("active", b.dataset.setTheme === theme);
    });
    pop.querySelectorAll("[data-set-scale]").forEach((b) => {
      b.classList.toggle("active", b.dataset.setScale === readerPrefs.textScale);
    });
    pop.querySelectorAll("[data-set-spacing]").forEach((b) => {
      b.classList.toggle("active", b.dataset.setSpacing === readerPrefs.spacing);
    });
    const slider = document.getElementById("readerArabicSlider");
    const valEl = document.getElementById("readerArabicVal");
    if (slider) slider.value = String(readerPrefs.arabicSize);
    if (valEl) valEl.textContent = readerPrefs.arabicSize + "px";
    const zenToggle = document.getElementById("readerZenToggle");
    if (zenToggle) zenToggle.checked = Boolean(readerPrefs.zen);

    if (currentPage === "juz-amma.html") {
      const sScope = loadJSON("mizan_juz_surah_scope", "all") === "single" ? "single" : "all";
      const aMode = loadJSON("mizan_juz_view_mode", "mushaf") === "single" ? "single" : "mushaf";
      pop.querySelectorAll("[data-juz-scope]").forEach((b) => {
        b.classList.toggle("active", b.dataset.juzScope === sScope);
      });
      pop.querySelectorAll("[data-juz-ayah-mode]").forEach((b) => {
        b.classList.toggle("active", b.dataset.juzAyahMode === aMode);
      });
    }
  }

  function exportUserBackup() {
    const data = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith("mizan_")) {
          data[k] = localStorage.getItem(k);
        }
      }
    } catch {
      // ignore
    }
    const blob = new Blob([JSON.stringify({ app: "mizan-al-salah", exportedAt: new Date().toISOString(), data }, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mizan-al-salah-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function importUserBackup(file) {
    const statusEl = document.getElementById("rpBackupStatus");
    const pack = SHELL_I18N[lang] || SHELL_I18N.en;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        if (!parsed || parsed.app !== "mizan-al-salah" || !parsed.data || typeof parsed.data !== "object") {
          throw new Error("Invalid schema");
        }
        for (const [k, v] of Object.entries(parsed.data)) {
          if (k.startsWith("mizan_") && typeof v === "string") {
            localStorage.setItem(k, v);
          }
        }
        if (statusEl) statusEl.textContent = pack.backupRestored;
        setTimeout(() => window.location.reload(), 650);
      } catch {
        if (statusEl) statusEl.textContent = pack.backupInvalid;
      }
    };
    reader.readAsText(file);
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

  function closeReaderPopover() {
    const pop = document.getElementById("readerPopover");
    const btn = document.getElementById("readerPrefsBtn");
    const fab = document.getElementById("floatingAaBtn");
    if (pop) pop.hidden = true;
    if (btn) btn.setAttribute("aria-expanded", "false");
    if (fab) fab.setAttribute("aria-expanded", "false");
  }

  function renderEnglishOnlyNotice() {
    const old = document.getElementById("englishOnlyNotice");
    if (!ENGLISH_ONLY_PAGES.has(currentPage)) {
      if (old) old.remove();
      return;
    }
    const pack = SHELL_I18N[lang] || SHELL_I18N.en;
    if (lang === "en" || !pack.englishOnlyNote) {
      if (old) old.remove();
      return;
    }
    let el = old;
    if (!el) {
      el = document.createElement("div");
      el.id = "englishOnlyNotice";
      el.className = "lang-notice-banner";
      const hero = document.querySelector(".lib-hero");
      const searchBar = document.querySelector(".lib-search-bar");
      if (searchBar) searchBar.insertAdjacentElement("beforebegin", el);
      else if (hero) hero.appendChild(el);
    }
    el.textContent = pack.englishOnlyNote;
  }

  function renderShell() {
    const pack = SHELL_I18N[lang] || SHELL_I18N.en;
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", pack.dir);
    document.body.classList.remove("hide-arabic");

    // Ensure <main> has an id for Skip-to-main accessibility link
    const mainEl = document.querySelector("main");
    if (mainEl && !mainEl.id) mainEl.id = "main-content";
    const skipTarget = mainEl ? "#" + mainEl.id : "#top";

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

      const progressBarHTML =
        currentPage !== "index.html"
          ? `<div class="read-progress-track" aria-hidden="true"><div class="read-progress-bar" id="readProgressBar"></div></div>`
          : "";

      const juzControlsHTML =
        currentPage === "juz-amma.html"
          ? `
            <div class="rp-group rp-juz-group">
              <span class="rp-label">${pack.juzSectionLabel}</span>
              <div class="rp-seg rp-seg-2">
                <button type="button" class="rp-seg-btn" data-juz-scope="all">${pack.surahScopeAll}</button>
                <button type="button" class="rp-seg-btn" data-juz-scope="single">${pack.surahScopeOne}</button>
              </div>
              <div class="rp-seg rp-seg-2">
                <button type="button" class="rp-seg-btn" data-juz-ayah-mode="mushaf">${pack.ayahModeFull}</button>
                <button type="button" class="rp-seg-btn" data-juz-ayah-mode="single">${pack.ayahModeOne}</button>
              </div>
            </div>
          `
          : "";

      headerMount.innerHTML = `
        <a class="skip-link" href="${skipTarget}">${pack.skipMain}</a>
        ${progressBarHTML}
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
                  ${ALL_LANGS.map((l) => `<option value="${l.code}" ${lang === l.code ? "selected" : ""}>${l.label}</option>`).join("")}
                </select>
              </div>
              ${bookmarksBtnHTML}
              <button class="icon-btn" id="themeToggleBtn" type="button" title="Switch theme (Light / Sepia / Dark)" aria-label="Switch theme">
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
                <svg class="sepia-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                </svg>
                <svg class="moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              </button>
              <button class="reader-aa-pill" id="readerPrefsBtn" type="button" title="${pack.readerTitle}" aria-label="${pack.readerTitle}" aria-expanded="false" aria-controls="readerPopover">
                <span class="aa-chip">Aa</span>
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

        <!-- Always-Visible Floating Right-Side Aa Reading Control Dock -->
        <div class="reader-fab-wrap reader-pop-anchor">
          <button class="floating-aa-btn" id="floatingAaBtn" type="button" title="${pack.readerTitle}" aria-label="${pack.readerTitle}" aria-expanded="false" aria-controls="readerPopover">
            <span class="aa-chip">Aa</span>
          </button>
          <div class="reader-popover reader-popover-fixed" id="readerPopover" role="dialog" aria-label="${pack.readerTitle}" hidden>
            <div class="rp-head">
              <strong>${pack.readerTitle}</strong>
              <div class="rp-head-right">
                <button type="button" class="rp-reset-btn" id="resetReaderBtn">${pack.resetReader}</button>
                <button type="button" class="rp-close-btn" id="closeReaderPopBtn" aria-label="Close">&times;</button>
              </div>
            </div>
            ${juzControlsHTML}
            <div class="rp-group">
              <div class="rp-label-row">
                <span class="rp-label">${pack.arabicSizeLabel}</span>
                <span class="rp-val" id="readerArabicVal">${readerPrefs.arabicSize}px</span>
              </div>
              <input type="range" id="readerArabicSlider" min="18" max="44" step="1" value="${readerPrefs.arabicSize}" />
            </div>
            <div class="rp-group">
              <span class="rp-label">${pack.themeLabel}</span>
              <div class="rp-seg">
                <button type="button" class="rp-seg-btn" data-set-theme="light">${pack.themeLight}</button>
                <button type="button" class="rp-seg-btn" data-set-theme="sepia">${pack.themeSepia}</button>
                <button type="button" class="rp-seg-btn" data-set-theme="dark">${pack.themeDark}</button>
              </div>
            </div>
            <div class="rp-group">
              <span class="rp-label">${pack.textSizeLabel}</span>
              <div class="rp-seg">
                <button type="button" class="rp-seg-btn" data-set-scale="normal">${pack.sizeNormal}</button>
                <button type="button" class="rp-seg-btn" data-set-scale="large">${pack.sizeLarge}</button>
                <button type="button" class="rp-seg-btn" data-set-scale="xlarge">${pack.sizeXLarge}</button>
              </div>
            </div>
            <div class="rp-group">
              <span class="rp-label">${pack.spacingLabel}</span>
              <div class="rp-seg rp-seg-2">
                <button type="button" class="rp-seg-btn" data-set-spacing="normal">${pack.spaceNormal}</button>
                <button type="button" class="rp-seg-btn" data-set-spacing="relaxed">${pack.spaceRelaxed}</button>
              </div>
            </div>
            <label class="rp-zen-row">
              <span>${pack.zenLabel}</span>
              <input type="checkbox" id="readerZenToggle" ${readerPrefs.zen ? "checked" : ""} />
            </label>
            <div class="rp-group rp-backup-group">
              <span class="rp-label">${pack.backupLabel}</span>
              <div class="rp-seg rp-seg-2">
                <button type="button" class="rp-seg-btn" id="exportBackupBtn">${pack.exportBtn}</button>
                <button type="button" class="rp-seg-btn" id="importBackupBtn">${pack.importBtn}</button>
              </div>
              <input type="file" id="importBackupInput" accept="application/json,.json" hidden />
              <span class="rp-backup-status" id="rpBackupStatus"></span>
            </div>
          </div>
        </div>

        <button class="exit-zen-pill" id="exitZenBtn" type="button" ${readerPrefs.zen ? "" : "hidden"}>
          <span>✕ ${pack.zenExit}</span>
        </button>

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
              <a class="mnav-item ${currentPage === "about.html" ? "active" : ""}" href="about.html">
                <span class="mnav-left">
                  <span class="mnav-title">${pack.aboutLink}</span>
                  <span class="mnav-count">Methodology</span>
                </span>
                <span class="mnav-ar arabic-text" lang="ar" dir="rtl">مصادر</span>
              </a>
            </nav>
          </aside>
        </div>
      `;

      document.getElementById("langSelect").addEventListener("change", (e) => {
        lang = e.target.value;
        saveJSON(STORAGE_KEYS.lang, lang);
        renderShell();
        applyReaderPrefs(false);
        updateCollapseLabels();
        syncInlineLangSelects();
        renderEnglishOnlyNotice();
        window.dispatchEvent(new CustomEvent("mizan:langchange", { detail: { lang } }));
      });

      document.getElementById("themeToggleBtn").addEventListener("click", cycleTheme);

      const readerBtn = document.getElementById("readerPrefsBtn");
      const fabBtn = document.getElementById("floatingAaBtn");
      const readerPop = document.getElementById("readerPopover");

      function toggleReaderPopover(e) {
        if (e) e.stopPropagation();
        if (!readerPop) return;
        const willOpen = readerPop.hidden;
        readerPop.hidden = !willOpen;
        if (readerBtn) readerBtn.setAttribute("aria-expanded", String(willOpen));
        if (fabBtn) fabBtn.setAttribute("aria-expanded", String(willOpen));
        if (willOpen) syncReaderPopoverUI();
      }

      if (readerBtn) readerBtn.addEventListener("click", toggleReaderPopover);
      if (fabBtn) fabBtn.addEventListener("click", toggleReaderPopover);

      if (readerPop) {
        const closePopBtn = document.getElementById("closeReaderPopBtn");
        if (closePopBtn) closePopBtn.addEventListener("click", closeReaderPopover);

        readerPop.querySelectorAll("[data-juz-scope]").forEach((btn) => {
          btn.addEventListener("click", () => {
            window.dispatchEvent(new CustomEvent("mizan:juzmode", { detail: { surahScope: btn.dataset.juzScope } }));
            setTimeout(syncReaderPopoverUI, 0);
          });
        });

        readerPop.querySelectorAll("[data-juz-ayah-mode]").forEach((btn) => {
          btn.addEventListener("click", () => {
            window.dispatchEvent(new CustomEvent("mizan:juzmode", { detail: { ayahMode: btn.dataset.juzAyahMode } }));
            setTimeout(syncReaderPopoverUI, 0);
          });
        });

        readerPop.querySelectorAll("[data-set-theme]").forEach((btn) => {
          btn.addEventListener("click", () => applyTheme(btn.dataset.setTheme));
        });

        readerPop.querySelectorAll("[data-set-scale]").forEach((btn) => {
          btn.addEventListener("click", () => {
            readerPrefs.textScale = btn.dataset.setScale;
            applyReaderPrefs(true);
          });
        });

        readerPop.querySelectorAll("[data-set-spacing]").forEach((btn) => {
          btn.addEventListener("click", () => {
            readerPrefs.spacing = btn.dataset.setSpacing;
            applyReaderPrefs(true);
          });
        });

        const arSlider = document.getElementById("readerArabicSlider");
        if (arSlider) {
          arSlider.addEventListener("input", () => {
            readerPrefs.arabicSize = Number(arSlider.value);
            applyReaderPrefs(true);
          });
        }

        const zenToggle = document.getElementById("readerZenToggle");
        if (zenToggle) {
          zenToggle.addEventListener("change", () => {
            readerPrefs.zen = zenToggle.checked;
            applyReaderPrefs(false);
            if (readerPrefs.zen) closeReaderPopover();
          });
        }

        const resetBtn = document.getElementById("resetReaderBtn");
        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            readerPrefs = { ...DEFAULT_READER };
            applyTheme("light");
            applyReaderPrefs(true);
          });
        }

        const expBtn = document.getElementById("exportBackupBtn");
        const impBtn = document.getElementById("importBackupBtn");
        const impInput = document.getElementById("importBackupInput");
        if (expBtn) expBtn.addEventListener("click", exportUserBackup);
        if (impBtn && impInput) {
          impBtn.addEventListener("click", () => impInput.click());
          impInput.addEventListener("change", () => {
            if (impInput.files && impInput.files[0]) {
              importUserBackup(impInput.files[0]);
            }
          });
        }
      }

      const exitZenBtn = document.getElementById("exitZenBtn");
      if (exitZenBtn) {
        exitZenBtn.addEventListener("click", () => {
          readerPrefs.zen = false;
          applyReaderPrefs(false);
        });
      }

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

      syncReaderPopoverUI();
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
                  <a href="about.html">${pack.aboutLink}</a>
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

  function wrapCalmCollapsibles() {
    const pack = SHELL_I18N[lang] || SHELL_I18N.en;

    const notesBox = document.querySelector(".lib-hero .notes");
    if (notesBox && !notesBox.closest("details.calm-collapse")) {
      const heading = notesBox.querySelector("h2");
      const labelText = heading ? heading.textContent.trim() : pack.studyNotesToggle;
      if (heading) heading.remove();
      const details = document.createElement("details");
      details.className = "calm-collapse calm-notes-collapse";
      details.dataset.calmType = "notes";
      const summary = document.createElement("summary");
      summary.textContent = labelText;
      details.appendChild(summary);
      notesBox.parentNode.insertBefore(details, notesBox);
      details.appendChild(notesBox);
    }

    const indexBox = document.querySelector(".lib-wrap > .index");
    if (indexBox && !indexBox.closest("details.calm-collapse")) {
      const lbl = indexBox.querySelector(".idx-label");
      const details = document.createElement("details");
      details.className = "calm-collapse calm-index-collapse";
      details.dataset.calmType = "index";
      const summary = document.createElement("summary");
      summary.textContent = pack.jumpGridToggle;
      if (lbl) lbl.style.display = "none";
      details.appendChild(summary);
      indexBox.parentNode.insertBefore(details, indexBox);
      details.appendChild(indexBox);
    }
  }

  function updateCollapseLabels() {
    const pack = SHELL_I18N[lang] || SHELL_I18N.en;
    const idxSum = document.querySelector('details.calm-collapse[data-calm-type="index"] > summary');
    if (idxSum) idxSum.textContent = pack.jumpGridToggle;
  }

  function wireContinueReadingMemory() {
    if (currentPage === "index.html" || currentPage === "about.html" || currentPage === "404.html") return;
    const navMeta = NAV_ITEMS.find((n) => n.href === currentPage);
    const collectionKey = navMeta ? navMeta.key : "salah";

    function saveProgress(href, label) {
      saveJSON(STORAGE_KEYS.lastRead, {
        page: currentPage,
        collectionKey,
        href,
        label,
        ts: Date.now()
      });
    }

    const pageH1 = document.querySelector("h1")?.textContent.trim() || currentPage;
    const existing = loadJSON(STORAGE_KEYS.lastRead, null);
    if (!existing || existing.page !== currentPage) {
      saveProgress(currentPage + (window.location.search || "") + (window.location.hash || ""), pageH1);
    }

    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (link) {
        const hash = link.getAttribute("href");
        const target = hash.length > 1 ? document.querySelector(hash) : null;
        if (target) {
          const title =
            target.querySelector("h3, h2, .n-translit")?.textContent.replace(/\s+/g, " ").trim() ||
            link.textContent.replace(/\s+/g, " ").trim();
          saveProgress(currentPage + hash, title.slice(0, 64));
        }
      }
      const waktBtn = e.target.closest("[data-wakt-id]");
      if (waktBtn && currentPage === "salah.html") {
        const wId = waktBtn.dataset.waktId;
        const wName = waktBtn.querySelector(".wakt-tab-name")?.textContent.trim() || wId;
        saveProgress("salah.html?wakt=" + encodeURIComponent(wId), wName);
      }
      const extraBtn = e.target.closest("[data-extra-id]");
      if (extraBtn && currentPage === "salah.html") {
        const eId = extraBtn.dataset.extraId;
        const eName = extraBtn.querySelector(".extra-item-title")?.textContent.trim() || eId;
        saveProgress("salah.html?extra=" + encodeURIComponent(eId), eName);
      }
    });

    const trackables = Array.from(document.querySelectorAll("article.card[id], article.dua[id], article.name[id]"));
    if (trackables.length) {
      let scrollTimer = null;
      window.addEventListener(
        "scroll",
        () => {
          if (scrollTimer) return;
          scrollTimer = setTimeout(() => {
            scrollTimer = null;
            if (window.scrollY < 260) return;
            let best = null;
            for (const el of trackables) {
              if (el.classList.contains("hidden")) continue;
              const rect = el.getBoundingClientRect();
              if (rect.top <= 180) best = el;
              else break;
            }
            if (best) {
              const title =
                best.querySelector("h3, .n-translit")?.textContent.replace(/\s+/g, " ").trim() || best.id;
              saveProgress(currentPage + "#" + best.id, title.slice(0, 64));
            }
          }, 450);
        },
        { passive: true }
      );
    }
  }

  function syncInlineLangSelects() {
    document.querySelectorAll(".qe-lang-select").forEach((sel) => {
      if (sel.value !== lang) sel.value = lang;
    });
  }

  function enhanceInlineLangToolbars() {
    document.querySelectorAll(".qe-lang-pills").forEach((bar) => {
      if (bar.querySelector(".qe-lang-select")) return;
      const sel = document.createElement("select");
      sel.className = "qe-lang-select";
      sel.setAttribute("aria-label", "Choose from all 39 languages");
      sel.innerHTML = ALL_LANGS.map((l) => `<option value="${l.code}" ${lang === l.code ? "selected" : ""}>${l.label}</option>`).join("");
      sel.addEventListener("change", () => {
        const next = sel.value;
        const headerSel = document.getElementById("langSelect");
        if (headerSel && headerSel.value !== next) {
          headerSel.value = next;
          headerSel.dispatchEvent(new Event("change"));
        }
      });
      bar.appendChild(sel);
    });
  }

  function wirePageFeatures() {
    enhanceInlineLangToolbars();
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

    wrapCalmCollapsibles();
    renderEnglishOnlyNotice();
    wireContinueReadingMemory();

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

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".reader-pop-anchor") && !e.target.closest("#readerPrefsBtn")) {
        closeReaderPopover();
      }
    });

    window.addEventListener("mizan:juzmodesync", syncReaderPopoverUI);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeMobileDrawer();
        closeReaderPopover();
        if (readerPrefs.zen) {
          readerPrefs.zen = false;
          applyReaderPrefs(false);
        }
      }
    });

    const bt = document.getElementById("backTop");
    if (bt) {
      bt.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    let rafPending = false;
    function updateScrollUI() {
      rafPending = false;
      const bar = document.getElementById("readProgressBar");
      if (bar) {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
        bar.style.width = pct.toFixed(2) + "%";
      }
      if (bt) {
        bt.classList.toggle("show", window.scrollY > 500);
      }
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!rafPending) {
          rafPending = true;
          if (typeof window.requestAnimationFrame === "function") {
            window.requestAnimationFrame(updateScrollUI);
          } else {
            updateScrollUI();
          }
        }
      },
      { passive: true }
    );
    updateScrollUI();

    // Register Service Worker for offline PWA access over HTTPS / localhost
    if ("serviceWorker" in navigator && (window.location.protocol === "https:" || window.location.hostname === "localhost")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }

    // Privacy-first GoatCounter Analytics (no cookies, free for personal/non-commercial sites)
    const GOATCOUNTER_SITE = "tafsir";
    if (
      GOATCOUNTER_SITE &&
      window.location.protocol === "https:" &&
      window.location.hostname !== "localhost" &&
      !document.querySelector('script[data-goatcounter]')
    ) {
      const gc = document.createElement("script");
      gc.async = true;
      gc.src = "https://gc.zgo.at/count.js";
      gc.setAttribute("data-goatcounter", `https://${GOATCOUNTER_SITE}.goatcounter.com/count`);
      document.head.appendChild(gc);
    }
  }

  // Expose helper for Hijri date formatting across pages
  window.MIZAN_HIJRI_DATE = function (dateObj) {
    try {
      return new Intl.DateTimeFormat("en-u-ca-islamic", {
        day: "numeric",
        month: "long",
        year: "numeric"
      }).format(dateObj || new Date());
    } catch {
      return "";
    }
  };

  let shellBooted = false;
  function bootShell() {
    if (shellBooted) return;
    shellBooted = true;
    applyTheme(theme);
    renderShell();
    applyReaderPrefs(false);
    wirePageFeatures();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootShell);
  } else {
    bootShell();
  }
})();
