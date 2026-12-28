(function () {
  "use strict";
  if (window.__MIZAN_SALAH_GUIDE_BOOTED) return;
  window.__MIZAN_SALAH_GUIDE_BOOTED = true;

  const STORAGE_LANG = "mizan_salah_lang";

  const UI = {
    en: {
      tabLabel: "Step-by-Step Guide",
      eyebrow: "Calm Beginner & Refresher Companion",
      heading: "Step-by-step Wudu, Salah postures & after-Salam adhkar",
      sub: "Walk calmly through ablution, every posture of Salah with its vocalized Arabic recitation and authentic hadith proof, and the prophetic remembrances right after Salam.",
      wuduTitle: "Part 1 · Prophetic Wudu (Ablution)",
      wuduSub: "Check each step as you practice. Perform calmly without rushing or wasting water.",
      postureTitle: "Part 2 · Prayer Postures & Recitations (9 Steps)",
      modeStepper: "One Step at a Time",
      modeAll: "View All 9 Steps",
      prevStep: "← Previous Step",
      nextStep: "Next Step →",
      stepOf: "Step {n} of 9",
      afterTitle: "Part 3 · Immediately After Salam (Sunnah Adhkar)",
      afterSub: "Take two quiet minutes on your prayer mat before standing up.",
      tasbihTitle: "Tap-to-Count Tasbih After Salah (Sahih Muslim 597)",
      tasbihReset: "Reset Counters",
      tasbihDone: "Completed (100/100)",
      copyBtn: "Copy",
      copied: "Copied!",
      shareBtn: "Share Card"
    },
    bn: {
      tabLabel: "নামাজের ধাপসমূহ",
      eyebrow: "অযু ও নামাজ শিক্ষার শান্ত গাইড",
      heading: "ধাপে ধাপে অযু, নামাজের রুকন ও সালামের পরের যিকির",
      sub: "সহিহ হাদিসের প্রমাণ, বিশুদ্ধ আরবি তাসবিহ ও বাংলা অর্থসহ অযু, নামাজের প্রতিটি ভঙ্গি এবং সালাম ফেরানোর পরের সুন্নাহ যিকির।",
      wuduTitle: "অংশ ১ · সুন্নাহ অনুযায়ী অযু",
      wuduSub: "অযু করার প্রতিটি ধাপ শান্তভাবে অনুসরণ করুন এবং পানি অপচয় করবেন না।",
      postureTitle: "অংশ ২ · নামাজের ৯টি ধাপ ও দুআ",
      modeStepper: "এক ধাপ করে",
      modeAll: "সব ৯টি ধাপ",
      prevStep: "← পূর্ববর্তী ধাপ",
      nextStep: "পরবর্তী ধাপ →",
      stepOf: "ধাপ {n} / ৯",
      afterTitle: "অংশ ৩ · সালামের পরের সুন্নাহ যিকির",
      afterSub: "নামাজ শেষ করে জায়নামাজে দুই মিনিট শান্তভাবে বসে এগুলো পাঠ করুন।",
      tasbihTitle: "নামাজের পরের তাসবিহ কাউন্টার (সহিহ মুসলিম ৫৯৭)",
      tasbihReset: "রিসেট করুন",
      tasbihDone: "সম্পূর্ণ হয়েছে (১০০/১০০)",
      copyBtn: "কপি",
      copied: "কপি হয়েছে!",
      shareBtn: "কার্ড শেয়ার"
    },
    ur: {
      tabLabel: "طریقۂ نماز گائیڈ",
      eyebrow: "وضو اور نماز کا آسان اور مستند گائیڈ",
      heading: "مرحلہ وار وضو، نماز کے ارکان اور سلام کے بعد کے اذکار",
      sub: "مستند احادیث، اعراب شدہ عربی دعاؤں اور ترجمے کے ساتھ وضو، نماز کے تمام مراحل اور سلام کے بعد کے مسنون اذکار۔",
      wuduTitle: "حصہ 1 · مسنون وضو",
      wuduSub: "ہر مرحلہ اطمینان سے ادا کریں اور پانی ضائع نہ کریں۔",
      postureTitle: "حصہ 2 · نماز کے 9 مراحل اور اذکار",
      modeStepper: "ایک مرحلہ",
      modeAll: "تمام 9 مراحل",
      prevStep: "← پچھلا مرحلہ",
      nextStep: "اگلا مرحلہ →",
      stepOf: "مرحلہ {n} از 9",
      afterTitle: "حصہ 3 · سلام کے فوراً بعد کے مسنون اذکار",
      afterSub: "سلام پھیرنے کے بعد جائے نماز پر دو منٹ اطمینان سے بیٹھ کر پڑھیں۔",
      tasbihTitle: "نماز کے بعد تسبیح کاؤنٹر (صحیح مسلم 597)",
      tasbihReset: "ری سیٹ کریں",
      tasbihDone: "مکمل ہو گیا (100/100)",
      copyBtn: "کاپی",
      copied: "کاپی ہو گئی!",
      shareBtn: "کارڈ شیئر"
    },
    hi: {
      tabLabel: "नमाज़ के चरण",
      eyebrow: "वुज़ू और नमाज़ का शांत चरणबद्ध गाइड",
      heading: "चरणबद्ध वुज़ू, नमाज़ की मुद्राएँ और सलाम के बाद के अज़कार",
      sub: "प्रामाणिक हदीस प्रमाण, अरबी दुआओं और अर्थ के साथ वुज़ू, नमाज़ के हर चरण और सलाम के बाद के सुन्नत ज़िक्र सीखें।",
      wuduTitle: "भाग 1 · सुन्नत के अनुसार वुज़ू",
      wuduSub: "हर चरण को शांत मन से करें और पानी व्यर्थ न बहाएँ।",
      postureTitle: "भाग 2 · नमाज़ के 9 चरण और दुआएँ",
      modeStepper: "एक चरण",
      modeAll: "सभी 9 चरण",
      prevStep: "← पिछला चरण",
      nextStep: "अगला चरण →",
      stepOf: "चरण {n} / 9",
      afterTitle: "भाग 3 · सलाम के तुरंत बाद के सुन्नत अज़कार",
      afterSub: "नमाज़ के बाद मुसल्ले पर दो शांत मिनट बैठकर ये ज़िक्र पढ़ें।",
      tasbihTitle: "नमाज़ के बाद तस्बीह काउंटर (सहीह मुस्लिम 597)",
      tasbihReset: "रीसेट करें",
      tasbihDone: "पूर्ण (100/100)",
      copyBtn: "कॉपी",
      copied: "कॉपी हो गई!",
      shareBtn: "कार्ड शेयर"
    }
  };

  const WUDU_STEPS = [
    { num: 1, title: "Intention (Niyyah) & Bismillah", detail: "Make the intention in your heart to purify yourself for Salah, and say Bismillah (Sunan Abi Dawud 101)." },
    { num: 2, title: "Wash both hands up to the wrists (3×)", detail: "Wash cleanly between the fingers." },
    { num: 3, title: "Rinse mouth & nose (3×)", detail: "Swirl water in the mouth and sniff gently into the nostrils, blowing it out with the left hand." },
    { num: 4, title: "Wash the entire face (3×)", detail: "From the hairline to the chin, and from ear to ear (Qur'an 5:6)." },
    { num: 5, title: "Wash both arms up to and including the elbows (3×)", detail: "Begin with the right arm, then the left arm." },
    { num: 6, title: "Wipe the head and ears (1×)", detail: "Pass wet hands from the forehead to the back of the head and back forward, then wipe the inside and behind both ears." },
    { num: 7, title: "Wash both feet up to and including the ankles (3×)", detail: "Begin with the right foot, washing between the toes, then the left foot." }
  ];

  const WUDU_DUA = {
    ar: "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ",
    translit: "Ash-hadu an la ilaha illallahu wahdahu la sharika lah, wa ash-hadu anna Muhammadan 'abduhu wa rasuluh. Allahummaj-'alni minat-tawwabina waj-'alni minal-mutatahhirin.",
    meaning: "I bear witness that none has the right to be worshipped except Allah alone without partner, and I bear witness that Muhammad is His servant and Messenger. O Allah, make me among those who turn in repentance and make me among those who purify themselves.",
    source: "Sahih Muslim 234 & Jami' at-Tirmidhi 55 (All 8 gates of Paradise are opened for the one who recites it after complete wudu)"
  };

  const POSTURES = [
    {
      num: 1,
      short: "Takbir & Opening",
      title: "Facing Qibla, Takbiratul Ihram & Opening Dua",
      body: "Stand facing the Qibla with calm focus. Raise both hands toward earlobes or shoulders, say Allahu Akbar, place the right hand over the left on the chest or below the navel, look toward the place of sujud, and recite the opening supplication quietly.",
      ar: "اللَّهُ أَكْبَرُ ۝ سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَٰهَ غَيْرُكَ",
      translit: "Allahu Akbar. Subhanakallahumma wa bi-hamdika, wa tabarakasmuka, wa ta'ala jadduka, wa la ilaha ghayruk.",
      meaning: "Allah is the Greatest. Glory be to You, O Allah, and praise be to You; blessed is Your name, exalted is Your majesty, and there is no deity worthy of worship besides You.",
      source: "Sunan Abi Dawud 775 & Jami' at-Tirmidhi 243 (Sahih); Sahih al-Bukhari 744 also records 'Allahumma ba'id bayni wa bayna khatayaya...'"
    },
    {
      num: 2,
      short: "Qiyam & Fatihah",
      title: "Standing (Qiyam): Ta'awwudh, Surah Al-Fatihah & a Surah",
      body: "Seek refuge in Allah from Shaytan quietly, say Bismillah, and recite Surah Al-Fatihah verse by verse with presence of heart, followed by Amin. In the first two rak'ahs, recite another portion or short surah from the Qur'an (such as from Juz 'Amma).",
      ar: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ ۝ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ...",
      translit: "A'udhu billahi minash-shaytanir-rajim. Bismillahir-Rahmanir-Rahim. Al-hamdu lillahi Rabbil-'alamin...",
      meaning: "I seek refuge in Allah from the accursed Shaytan. In the name of Allah, the Most Compassionate, the Most Merciful. All praise belongs to Allah, Lord of all worlds...",
      source: "Sahih al-Bukhari 756 ('There is no prayer for the one who does not recite the Opening of the Book')"
    },
    {
      num: 3,
      short: "Ruku (Bowing)",
      title: "Bowing (Ruku)",
      body: "Say Allahu Akbar and bow until your back is straight and level, resting your palms firmly on your knees with fingers spread. Pause calmly until every joint settles, and repeat the tasbih at least three times.",
      ar: "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
      translit: "Subhana Rabbiyal-'Azim (3× or more)",
      meaning: "Glory be to my Lord, the Most Great.",
      source: "Sahih Muslim 772 & Sunan Abi Dawud 870"
    },
    {
      num: 4,
      short: "Rising (I'tidal)",
      title: "Rising Upright from Ruku (I'tidal)",
      body: "Rise back into a full, calm standing posture while saying Sami'Allahu liman hamidah. Once standing upright and settled, praise Allah quietly.",
      ar: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ ۝ رَبَّنَا وَلَكَ الْحَمْدُ، حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ",
      translit: "Sami'Allahu liman hamidah. Rabbana wa lakal-hamd, hamdan kathiran tayyiban mubarakan fih.",
      meaning: "Allah hears whoever praises Him. Our Lord, to You belongs all praise: abundant, pure, and blessed praise.",
      source: "Sahih al-Bukhari 796 & 799 (Over thirty angels raced to write down these words of praise)"
    },
    {
      num: 5,
      short: "Sujud (Prostration)",
      title: "Prostration (Sujud)",
      body: "Say Allahu Akbar and descend into prostration on seven bones: forehead with nose, both palms, both knees, and the toes of both feet pointing toward Qibla (Sahih al-Bukhari 812). Keep elbows off the ground, pause calmly, and make personal dua after your tasbih.",
      ar: "سُبْحَانَ رَبِّيَ الْأَعْلَى",
      translit: "Subhana Rabbiyal-A'la (3× or more)",
      meaning: "Glory be to my Lord, the Most High.",
      source: "Sahih Muslim 772 & Sahih Muslim 482 ('The closest a servant is to his Lord is while in prostration, so increase supplication therein')"
    },
    {
      num: 6,
      short: "Sitting (Jalsah)",
      title: "Sitting Between the Two Prostrations (Jalsah)",
      body: "Say Allahu Akbar, rise calmly to sit upright with hands resting on your thighs, ask Allah for forgiveness, then say Allahu Akbar and perform the second prostration just like the first.",
      ar: "رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي",
      translit: "Rabbighfir li, Rabbighfir li.",
      meaning: "My Lord, forgive me; my Lord, forgive me.",
      source: "Sunan Abi Dawud 874 & Sunan Ibn Majah 897 (Sahih)"
    },
    {
      num: 7,
      short: "Tashahhud",
      title: "Sitting for Tashahhud (At-Tahiyyat)",
      body: "After completing two rak'ahs (and at the end of the prayer), sit calmly with your left hand on your left thigh and right hand on your right thigh, raising the right index finger during the testimony of faith.",
      ar: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
      translit: "At-tahiyyatu lillahi was-salawatu wat-tayyibat. As-salamu 'alayka ayyuhan-nabiyyu wa rahmatullahi wa barakatuh. As-salamu 'alayna wa 'ala 'ibadillahis-salihin. Ash-hadu an la ilaha illallah, wa ash-hadu anna Muhammadan 'abduhu wa rasuluh.",
      meaning: "All compliments, prayers, and pure words belong to Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous servants of Allah. I bear witness that none has the right to be worshipped except Allah, and I bear witness that Muhammad is His servant and Messenger.",
      source: "Sahih al-Bukhari 831 & Sahih Muslim 402"
    },
    {
      num: 8,
      short: "Durood & Dua",
      title: "Durood Ibrahim & Pre-Salam Protection Dua (Final Sitting)",
      body: "In the final sitting of Salah, send blessings upon the Prophet (ﷺ) and his family, then seek Allah's refuge from four trials before closing the prayer.",
      ar: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ ۝ اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ",
      translit: "Allahumma salli 'ala Muhammadin wa 'ala ali Muhammad... Allahumma inni a'udhu bika min 'adhabi Jahannam, wa min 'adhabil-qabr, wa min fitnatil-mahya wal-mamat, wa min sharri fitnatil-Masihid-Dajjal.",
      meaning: "O Allah, send prayers and blessings upon Muhammad and the family of Muhammad as You sent them upon Ibrahim and the family of Ibrahim; indeed You are Praiseworthy and Glorious. O Allah, I seek refuge in You from the punishment of Hellfire, from the punishment of the grave, from the trials of life and death, and from the evil trial of the False Messiah.",
      source: "Sahih al-Bukhari 3370 & Sahih Muslim 588"
    },
    {
      num: 9,
      short: "Taslim (Salam)",
      title: "Concluding with Salam (Taslim)",
      body: "Turn your head gently to the right and say As-salamu 'alaykum wa rahmatullah, then turn to the left and repeat the greeting to conclude your prayer peacefully.",
      ar: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
      translit: "As-salamu 'alaykum wa rahmatullah (to the right, then to the left).",
      meaning: "May the peace and mercy of Allah be upon you.",
      source: "Sahih Muslim 582 & Sunan Abi Dawud 996"
    }
  ];

  const AFTER_SALAM = [
    {
      title: "Istighfar (3×) & As-Salam Supplication",
      ar: "أَسْتَغْفِرُ اللَّهَ (٣ مرات) ۝ اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
      translit: "Astaghfirullah (3×). Allahumma Antas-Salam wa minkas-salam, tabarakta ya Dhal-Jalali wal-Ikram.",
      meaning: "I seek Allah's forgiveness (3×). O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of Majesty and Honor.",
      source: "Sahih Muslim 591"
    },
    {
      title: "Ayat al-Kursi (After Every Fard Salah)",
      ar: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ...",
      translit: "Allahu la ilaha illa Huwal-Hayyul-Qayyum...",
      meaning: "Whoever recites Ayat al-Kursi (2:255) after every obligatory prayer, nothing prevents him from entering Paradise except death.",
      source: "Sunan an-Nasa'i al-Kubra 9928 (Sahih)"
    }
  ];

  let lang = "en";
  try {
    const raw = localStorage.getItem(STORAGE_LANG);
    const parsed = raw ? JSON.parse(raw) : "en";
    if (UI[parsed]) lang = parsed;
  } catch {
    lang = "en";
  }

  let postureMode = "stepper"; // stepper | all
  let activeStep = 1;
  const checkedWudu = new Set();
  const tasbih = { subhan: 0, hamd: 0, akbar: 0 };

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderPostureCard(p, ui) {
    return `
      <article class="sg-posture-card" id="sg-step-${p.num}">
        <div class="sg-posture-head">
          <div>
            <span class="sg-step-badge">${escapeHTML(ui.stepOf.replace("{n}", p.num))}</span>
            <h4>${escapeHTML(p.title)}</h4>
          </div>
          <div class="hc-remedy-actions">
            <button type="button" class="hc-action-btn sg-copy-btn" data-step="${p.num}">${escapeHTML(ui.copyBtn)}</button>
            <button type="button" class="hc-action-btn sg-share-btn" data-step="${p.num}">${escapeHTML(ui.shareBtn)}</button>
          </div>
        </div>
        <p class="sg-posture-desc">${escapeHTML(p.body)}</p>
        <div class="sg-recite-box">
          <div class="arabic sg-ar" lang="ar" dir="rtl">${escapeHTML(p.ar)}</div>
          <p class="sg-translit">${escapeHTML(p.translit)}</p>
          <p class="sg-meaning">"${escapeHTML(p.meaning)}"</p>
          <p class="sg-source">${escapeHTML(p.source)}</p>
        </div>
      </article>
    `;
  }

  function render() {
    const ui = UI[lang] || UI.en;
    const tabBtn = document.getElementById("wbTabGuide");
    if (tabBtn) tabBtn.textContent = ui.tabLabel;

    const mount = document.getElementById("salahGuideMount");
    if (!mount) return;

    const visiblePostures = postureMode === "all" ? POSTURES : [POSTURES[activeStep - 1]];
    const totalTasbih = tasbih.subhan + tasbih.hamd + tasbih.akbar;

    mount.innerHTML = `
      <div class="section-head">
        <div>
          <span class="eyebrow">${escapeHTML(ui.eyebrow)}</span>
          <h3 class="sub-section-title">${escapeHTML(ui.heading)}</h3>
          <p class="section-sub">${escapeHTML(ui.sub)}</p>
        </div>
      </div>

      <!-- Part 1: Wudu -->
      <div class="sg-block">
        <div class="sg-block-head">
          <h4>${escapeHTML(ui.wuduTitle)}</h4>
          <p>${escapeHTML(ui.wuduSub)}</p>
        </div>
        <div class="sg-wudu-grid">
          ${WUDU_STEPS.map(
            (w) => `
            <label class="sg-wudu-item ${checkedWudu.has(w.num) ? "done" : ""}">
              <input type="checkbox" class="sg-wudu-chk" data-wudu="${w.num}" ${checkedWudu.has(w.num) ? "checked" : ""} />
              <div>
                <strong>${w.num}. ${escapeHTML(w.title)}</strong>
                <span>${escapeHTML(w.detail)}</span>
              </div>
            </label>`
          ).join("")}
        </div>
        <div class="sg-recite-box sg-wudu-dua">
          <span class="hc-panel-tag">After Completing Wudu</span>
          <div class="arabic sg-ar" lang="ar" dir="rtl">${escapeHTML(WUDU_DUA.ar)}</div>
          <p class="sg-translit">${escapeHTML(WUDU_DUA.translit)}</p>
          <p class="sg-meaning">"${escapeHTML(WUDU_DUA.meaning)}"</p>
          <p class="sg-source">${escapeHTML(WUDU_DUA.source)}</p>
        </div>
      </div>

      <!-- Part 2: Prayer Postures -->
      <div class="sg-block">
        <div class="sg-block-head sg-flex-head">
          <h4>${escapeHTML(ui.postureTitle)}</h4>
          <div class="qe-view-pills" role="group" aria-label="Posture guide view mode">
            <button type="button" class="qe-view-btn ${postureMode === "stepper" ? "active" : ""}" id="sgModeStepper">${escapeHTML(ui.modeStepper)}</button>
            <button type="button" class="qe-view-btn ${postureMode === "all" ? "active" : ""}" id="sgModeAll">${escapeHTML(ui.modeAll)}</button>
          </div>
        </div>

        <div class="sg-step-pills" role="tablist" aria-label="Select prayer posture">
          ${POSTURES.map(
            (p) =>
              `<button type="button" role="tab" aria-selected="${postureMode === "stepper" && activeStep === p.num}" class="heart-chip ${postureMode === "stepper" && activeStep === p.num ? "active" : ""}" data-sg-step="${p.num}">${p.num}. ${escapeHTML(p.short)}</button>`
          ).join("")}
        </div>

        <div class="sg-postures-wrap">
          ${visiblePostures.map((p) => renderPostureCard(p, ui)).join("")}
        </div>

        ${
          postureMode === "stepper"
            ? `<div class="sg-stepper-nav">
                <button type="button" class="qe-nav-btn" id="sgPrevStepBtn" ${activeStep <= 1 ? "disabled" : ""}>${escapeHTML(ui.prevStep)}</button>
                <span class="sg-stepper-pos">${escapeHTML(ui.stepOf.replace("{n}", activeStep))}</span>
                <button type="button" class="qe-nav-btn" id="sgNextStepBtn" ${activeStep >= 9 ? "disabled" : ""}>${escapeHTML(ui.nextStep)}</button>
              </div>`
            : ""
        }
      </div>

      <!-- Part 3: After Salam Adhkar & Tasbih Counter -->
      <div class="sg-block">
        <div class="sg-block-head">
          <h4>${escapeHTML(ui.afterTitle)}</h4>
          <p>${escapeHTML(ui.afterSub)}</p>
        </div>
        <div class="sg-after-grid">
          ${AFTER_SALAM.map(
            (item) => `
            <div class="sg-recite-box">
              <span class="hc-panel-tag">${escapeHTML(item.title)}</span>
              <div class="arabic sg-ar" lang="ar" dir="rtl">${escapeHTML(item.ar)}</div>
              <p class="sg-translit">${escapeHTML(item.translit)}</p>
              <p class="sg-meaning">"${escapeHTML(item.meaning)}"</p>
              <p class="sg-source">${escapeHTML(item.source)}</p>
            </div>`
          ).join("")}
        </div>

        <div class="sg-tasbih-box">
          <div class="sg-tasbih-head">
            <div>
              <strong>${escapeHTML(ui.tasbihTitle)}</strong>
              <span class="sg-tasbih-status">${totalTasbih >= 100 ? escapeHTML(ui.tasbihDone) : `${totalTasbih} / 100`}</span>
            </div>
            <button type="button" class="hc-action-btn" id="sgResetTasbihBtn">${escapeHTML(ui.tasbihReset)}</button>
          </div>
          <div class="sg-tasbih-grid">
            <button type="button" class="sg-tasbih-btn ${tasbih.subhan >= 33 ? "done" : ""}" data-tasbih="subhan">
              <span class="arabic" lang="ar" dir="rtl">سُبْحَانَ اللَّهِ</span>
              <span class="sg-t-name">SubhanAllah</span>
              <strong class="sg-t-count">${tasbih.subhan} / 33</strong>
            </button>
            <button type="button" class="sg-tasbih-btn ${tasbih.hamd >= 33 ? "done" : ""}" data-tasbih="hamd">
              <span class="arabic" lang="ar" dir="rtl">الْحَمْدُ لِلَّهِ</span>
              <span class="sg-t-name">Alhamdulillah</span>
              <strong class="sg-t-count">${tasbih.hamd} / 33</strong>
            </button>
            <button type="button" class="sg-tasbih-btn ${tasbih.akbar >= 34 ? "done" : ""}" data-tasbih="akbar">
              <span class="arabic" lang="ar" dir="rtl">اللَّهُ أَكْبَرُ</span>
              <span class="sg-t-name">Allahu Akbar</span>
              <strong class="sg-t-count">${tasbih.akbar} / 34</strong>
            </button>
          </div>
        </div>
      </div>
    `;

    // Wire events
    mount.querySelectorAll(".sg-wudu-chk").forEach((chk) => {
      chk.addEventListener("change", () => {
        const n = Number(chk.dataset.wudu);
        if (chk.checked) checkedWudu.add(n);
        else checkedWudu.delete(n);
        chk.closest(".sg-wudu-item")?.classList.toggle("done", chk.checked);
      });
    });

    const mStep = document.getElementById("sgModeStepper");
    const mAll = document.getElementById("sgModeAll");
    if (mStep) mStep.addEventListener("click", () => { postureMode = "stepper"; render(); });
    if (mAll) mAll.addEventListener("click", () => { postureMode = "all"; render(); });

    mount.querySelectorAll("[data-sg-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeStep = Number(btn.dataset.sgStep) || 1;
        if (postureMode === "all") {
          document.getElementById("sg-step-" + activeStep)?.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          render();
        }
      });
    });

    const prevBtn = document.getElementById("sgPrevStepBtn");
    const nextBtn = document.getElementById("sgNextStepBtn");
    if (prevBtn) prevBtn.addEventListener("click", () => { if (activeStep > 1) { activeStep--; render(); } });
    if (nextBtn) nextBtn.addEventListener("click", () => { if (activeStep < 9) { activeStep++; render(); } });

    mount.querySelectorAll(".sg-copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = POSTURES.find((x) => x.num === Number(btn.dataset.step));
        if (!p) return;
        const txt = `${p.title}\n\n${p.ar}\n${p.translit}\n"${p.meaning}"\n(${p.source})`;
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).catch(() => {});
        const orig = btn.textContent;
        btn.textContent = ui.copied;
        setTimeout(() => { btn.textContent = orig; }, 1500);
      });
    });

    mount.querySelectorAll(".sg-share-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = POSTURES.find((x) => x.num === Number(btn.dataset.step));
        if (!p || !window.MIZAN_SHARE_CARD || typeof window.MIZAN_SHARE_CARD.open !== "function") return;
        window.MIZAN_SHARE_CARD.open({
          kicker: `Step-by-Step Salah Guide · Step ${p.num}`,
          title: p.title,
          arabic: p.ar,
          body: `"${p.meaning}"`,
          source: p.source,
          dir: "ltr"
        });
      });
    });

    mount.querySelectorAll(".sg-tasbih-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.tasbih;
        const limit = key === "akbar" ? 34 : 33;
        if (tasbih[key] < limit) {
          tasbih[key]++;
          render();
        }
      });
    });

    const resetTasbihBtn = document.getElementById("sgResetTasbihBtn");
    if (resetTasbihBtn) {
      resetTasbihBtn.addEventListener("click", () => {
        tasbih.subhan = 0;
        tasbih.hamd = 0;
        tasbih.akbar = 0;
        render();
      });
    }
  }

  let booted = false;
  function boot() {
    if (booted) return;
    booted = true;
    window.addEventListener("mizan:langchange", (e) => {
      const next = e.detail && e.detail.lang;
      if (next && UI[next]) {
        lang = next;
        render();
      }
    });
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
