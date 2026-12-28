(function () {
  "use strict";

  const STORAGE_LANG = "mizan_salah_lang";
  const STORAGE_LAST_STATE = "mizan_heart_active_state";

  const UI = {
    en: {
      kicker: "Guided Spiritual Companion",
      title: "Heart Companion",
      lede: "How are you feeling right now? Choose what is on your heart today to receive a matching Name of Allah, an authentic dua, a Qur'anic anchor verse, a recommended prayer, and one calm Sunnah step.",
      focusBtn: "Focused Remedy",
      allBtn: "Browse All 12 States",
      pauseTag: "Pause & Breathe",
      nameTag: "1 · Call Upon Allah",
      duaTag: "2 · Authentic Dua",
      verseTag: "3 · Qur'anic Anchor",
      salahTag: "4 · Stand in Prayer",
      sunnahTag: "Gentle Sunnah Step",
      copyDua: "Copy Dua",
      copied: "Copied!",
      shareCard: "Share Card",
      openName: "Explore in 99 Names →",
      openVerse: "Read in context →",
      openSalah: "Open prayer guide →"
    },
    bn: {
      kicker: "আত্মিক সহচর",
      title: "হৃদয়ের সাথী",
      lede: "এই মুহূর্তে আপনার মনের অবস্থা কেমন? আজকের অনুভূতিটি বেছে নিন এবং সাথে সাথেই পান উপযুক্ত আল্লাহর নাম, সহিহ দোয়া, কুরআনের আয়াত, সুন্নাহ নামাজ ও একটি শান্ত আমল।",
      focusBtn: "একটি অনুভূতি",
      allBtn: "সব ১২টি অবস্থা দেখুন",
      pauseTag: "একটু থামুন",
      nameTag: "১ · আল্লাহকে ডাকুন",
      duaTag: "২ · প্রামাণ্য দোয়া",
      verseTag: "৩ · কুরআনের আশ্বাস",
      salahTag: "৪ · নামাজে দাঁড়ান",
      sunnahTag: "সহজ সুন্নাহ আমল",
      copyDua: "দোয়া কপি করুন",
      copied: "কপি হয়েছে!",
      shareCard: "কার্ড শেয়ার",
      openName: "৯৯ নামে দেখুন →",
      openVerse: "পূর্ণ প্রসঙ্গ পড়ুন →",
      openSalah: "নামাজের গাইড →"
    },
    ur: {
      kicker: "روحانی رفیق",
      title: "دل کا ساتھی",
      lede: "اس وقت آپ کیسا محسوس کر رہے ہیں؟ اپنے دل کی کیفیت منتخب کریں اور اسی لمحے مناسب اسمِ الٰہی، مستند دعا، قرآنی آیت، نفل نماز اور ایک پُرسکون سنت عمل پائیں۔",
      focusBtn: "ایک کیفیت",
      allBtn: "تمام 12 کیفیات",
      pauseTag: "ایک لمحہ ٹھہریں",
      nameTag: "1 · اللہ کو اس نام سے پکاریں",
      duaTag: "2 · مستند دعا",
      verseTag: "3 · قرآنی تسلی",
      salahTag: "4 · نماز میں کھڑے ہوں",
      sunnahTag: "آسان سنت عمل",
      copyDua: "دعا کاپی کریں",
      copied: "کاپی ہو گئی!",
      shareCard: "کارڈ شیئر",
      openName: "99 ناموں میں دیکھیں →",
      openVerse: "مکمل سیاق پڑھیں →",
      openSalah: "نماز گائیڈ کھولیں →"
    },
    hi: {
      kicker: "आध्यात्मिक साथी",
      title: "दिल का साथी",
      lede: "इस समय आप कैसा महसूस कर रहे हैं? अपने मन की स्थिति चुनें और तुरंत उपयुक्त अल्लाह का नाम, प्रामाणिक दुआ, क़ुरआन की आयत, सुन्नत नमाज़ और एक शांत सुन्नत अमल पाएँ।",
      focusBtn: "एक स्थिति",
      allBtn: "सभी 12 स्थितियाँ देखें",
      pauseTag: "एक पल रुकें",
      nameTag: "1 · अल्लाह को इस नाम से पुकारें",
      duaTag: "2 · प्रामाणिक दुआ",
      verseTag: "3 · क़ुरआनी सहारा",
      salahTag: "4 · नमाज़ में खड़े हों",
      sunnahTag: "आसान सुन्नत अमल",
      copyDua: "दुआ कॉपी करें",
      copied: "कॉपी हो गई!",
      shareCard: "कार्ड शेयर",
      openName: "99 नामों में देखें →",
      openVerse: "पूरा संदर्भ पढ़ें →",
      openSalah: "नमाज़ गाइड खोलें →"
    }
  };

  const STATES = [
    {
      id: "anxious",
      label: { en: "Anxious or Worried", bn: "দুশ্চিন্তাগ্রস্ত", ur: "فکرمند یا پریشان", hi: "चिंतित या परेशान" },
      pause: "You do not have to solve tomorrow tonight. Place this weight before the One who never sleeps.",
      name: {
        ar: "السَّلَامُ",
        title: "As-Salam (#5)",
        meaning: "The Source of Peace and Safety",
        note: "Peace is not the absence of pressure; it is Allah anchoring your heart inside it.",
        href: "99-names-of-allah.html#name-5"
      },
      dua: {
        ar: "لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ",
        translit: "La ilaha illa Anta, subhanaka, inni kuntu minaz-zalimin.",
        translation: "There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.",
        source: "Surah Al-Anbiya 21:87 (Dua of Prophet Yunus AS; Jami' at-Tirmidhi 3505, Sahih)",
        href: "duas-of-the-prophets.html#yunus"
      },
      verse: {
        ar: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
        translation: "For indeed, with hardship will be ease. Indeed, with hardship will be ease.",
        ref: "Surah Ash-Sharh 94:5-6",
        href: "juz-amma.html#s94"
      },
      salah: {
        title: "Salatul Tahajjud",
        desc: "Pour your heart out in the quiet last third of the night when Allah descends to answer those who call.",
        href: "salah.html?extra=tahajjud"
      },
      sunnah: "Slow your breathing, make calm wudu with cool water, and repeat the dua of Yunus (AS) slowly while seated."
    },
    {
      id: "overwhelmed",
      label: { en: "Overwhelmed & Tired", bn: "বিপর্যস্ত ও ক্লান্ত", ur: "مغلوب اور تھکا ہوا", hi: "अभिभूत और थका हुआ" },
      pause: "When your own strength reaches its edge, hand the entire matter back to Al-Wakil.",
      name: {
        ar: "الْوَكِيلُ",
        title: "Al-Wakil (#52)",
        meaning: "The Disposer of Affairs, the Trustee",
        note: "You are responsible for sincere effort; Allah alone carries the outcome.",
        href: "99-names-of-allah.html#name-52"
      },
      dua: {
        ar: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ",
        translit: "Ya Hayyu ya Qayyum, bi-rahmatika astaghith.",
        translation: "O Ever-Living, O Sustainer of all existence, in Your mercy I seek relief.",
        source: "Jami' at-Tirmidhi 3524 (Hasan); also Prophet Nuh's dua: Anni maghlubun fantasir (54:10)",
        href: "duas-of-the-prophets.html#nuh"
      },
      verse: {
        ar: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
        translation: "Allah does not burden a soul beyond what it can bear.",
        ref: "Surah Al-Baqarah 2:286",
        href: "topical-verse-index.html#v-2-153"
      },
      salah: {
        title: "Salatul Duha",
        desc: "Four quiet rak'ahs in the morning carry the promise that Allah will suffice you for the rest of the day.",
        href: "salah.html?extra=duha"
      },
      sunnah: "Step away from screens for five minutes, pray two calm rak'ahs, and say Hasbunallahu wa ni'mal-Wakil."
    },
    {
      id: "grieving",
      label: { en: "Sad or Grieving", bn: "শোক ও কষ্টে", ur: "غم یا تکلیف میں", hi: "दुःख या पीड़ा में" },
      pause: "Tears are mercy, not weakness. Even the Prophet (ﷺ) wept softly and turned his ache toward Allah.",
      name: {
        ar: "اللَّطِيفُ",
        title: "Al-Latif (#30)",
        meaning: "The Subtle, the Gentle",
        note: "He mends broken hearts through mercies so gentle you often recognize them only in hindsight.",
        href: "99-names-of-allah.html#name-30"
      },
      dua: {
        ar: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا",
        translit: "Inna lillahi wa inna ilayhi raji'un. Allahumma'jurni fi musibati wa akhlif li khayran minha.",
        translation: "Indeed we belong to Allah and to Him we return. O Allah, reward me in my affliction and replace it for me with something better.",
        source: "Surah Al-Baqarah 2:156 & Sahih Muslim 918",
        href: "duas-life-milestones.html#grief"
      },
      verse: {
        ar: "إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ",
        translation: "I only complain of my suffering and my grief to Allah.",
        ref: "Surah Yusuf 12:86",
        href: "topical-verse-index.html#v-2-156"
      },
      salah: {
        title: "Salatul Awwabin",
        desc: "Returning gently to Allah during the quiet hours when the heart feels heavy.",
        href: "salah.html?extra=awwabin"
      },
      sunnah: "Stay a little longer in sujud and speak to Allah in your own language, even if it is only one quiet sentence."
    },
    {
      id: "grateful",
      label: { en: "Grateful & Blessed", bn: "কৃতজ্ঞ ও আনন্দিত", ur: "شکر گزار", hi: "कृतज्ञ और प्रसन्न" },
      pause: "Gratitude ties a blessing down and opens the door for even greater calm and Barakah.",
      name: {
        ar: "الْوَهَّابُ",
        title: "Al-Wahhab (#16)",
        meaning: "The Ever-Bestowing Giver",
        note: "Every good moment in your day is a direct, unearned gift from His generosity.",
        href: "99-names-of-allah.html#name-16"
      },
      dua: {
        ar: "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ",
        translit: "Rabbi awzi'ni an ashkura ni'matakal-lati an'amta 'alayya wa 'ala walidayya wa an a'mala salihan tardah.",
        translation: "My Lord, enable me to be grateful for Your favor which You have bestowed upon me and upon my parents, and to do righteousness of which You approve.",
        source: "Surah An-Naml 27:19 (Dua of Prophet Sulayman AS)",
        href: "duas-of-the-prophets.html#sulayman"
      },
      verse: {
        ar: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
        translation: "If you are grateful, I will surely increase you.",
        ref: "Surah Ibrahim 14:7",
        href: "topical-verse-index.html#v-14-7"
      },
      salah: {
        title: "Salatul Duha (Charity for 360 Joints)",
        desc: "Two peaceful rak'ahs that express gratitude for every single joint in your body.",
        href: "salah.html?extra=duha"
      },
      sunnah: "Name three small blessings from today, say Alhamdulillah aloud, and pass on a quiet act of kindness or charity."
    },
    {
      id: "forgiveness",
      label: { en: "Seeking Forgiveness", bn: "ক্ষমা প্রার্থনা", ur: "مغفرت کی طلب", hi: "क्षमा की तलाश" },
      pause: "Feeling regret is proof your heart is alive. Allah loves the servant who turns back immediately.",
      name: {
        ar: "الْغَفَّارُ",
        title: "Al-Ghaffar (#14)",
        meaning: "The All-Forgiving Who Conceals Sins",
        note: "His mercy is wider than every mistake you have ever made or fear making.",
        href: "99-names-of-allah.html#name-14"
      },
      dua: {
        ar: "رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
        translit: "Rabbana zalamna anfusana wa in lam taghfir lana wa tarhamna lanakunanna minal-khasirin.",
        translation: "Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.",
        source: "Surah Al-A'raf 7:23 (Dua of Prophet Adam & Hawwa AS)",
        href: "duas-of-the-prophets.html#adam"
      },
      verse: {
        ar: "قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا",
        translation: "Say, 'O My servants who have transgressed against themselves, do not despair of the mercy of Allah. Indeed, Allah forgives all sins.'",
        ref: "Surah Az-Zumar 39:53",
        href: "topical-verse-index.html#v-39-53"
      },
      salah: {
        title: "Salatul Tawbah",
        desc: "Make fresh wudu, pray two sincere rak'ahs, and ask Allah's forgiveness with hope.",
        href: "salah.html?extra=tawbah"
      },
      sunnah: "Follow a bad deed immediately with a good deed (Jami' at-Tirmidhi 1987): pray two rak'ahs or give small charity right away."
    },
    {
      id: "guidance",
      label: { en: "Seeking Guidance", bn: "সিদ্ধান্তহীনতায়", ur: "رہنمائی کی تلاش", hi: "मार्गदर्शन की तलाश" },
      pause: "You do not have to see the whole staircase; ask Allah to bless the next honest step.",
      name: {
        ar: "الْهَادِي",
        title: "Al-Hadi (#94)",
        meaning: "The Guide to the Straight Path",
        note: "Whoever sincerely asks Allah to choose for them is never left to wander blindly.",
        href: "99-names-of-allah.html#name-94"
      },
      dua: {
        ar: "رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ",
        translit: "Rabbi inni lima anzalta ilayya min khayrin faqir.",
        translation: "My Lord, indeed I am, for whatever good You would send down to me, in need.",
        source: "Surah Al-Qasas 28:24 (Dua of Prophet Musa AS)",
        href: "duas-of-the-prophets.html#musa"
      },
      verse: {
        ar: "وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا ۝ وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ",
        translation: "Whoever fears Allah, He will make for him a way out and will provide for him from where he does not expect.",
        ref: "Surah At-Talaq 65:2-3",
        href: "topical-verse-index.html#v-65-3"
      },
      salah: {
        title: "Salatul Istikhara",
        desc: "Two voluntary rak'ahs followed by the prophetic Istikhara supplication to ask Allah's decree.",
        href: "salah.html?extra=istikhara"
      },
      sunnah: "Pray Salatul Istikhara, seek advice from one wise and trustworthy person, and move forward calmly with tawakkul."
    },
    {
      id: "exam",
      label: { en: "Before an Exam", bn: "পরীক্ষা বা সাক্ষাৎকার", ur: "امتحان سے پہلے", hi: "परीक्षा से पहले" },
      pause: "Calmness helps memory far more than panic. You did your preparation; now ask Allah for clarity.",
      name: {
        ar: "الْفَتَّاحُ",
        title: "Al-Fattah (#18)",
        meaning: "The Opener of Doors & Understanding",
        note: "He opens closed minds, eases difficult questions, and makes speech clear and steady.",
        href: "99-names-of-allah.html#name-18"
      },
      dua: {
        ar: "رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي",
        translit: "Rabbish-rah li sadri, wa yassir li amri, wahlul 'uqdatan min lisani, yafqahu qawli.",
        translation: "My Lord, expand for me my breast, and ease for me my task, and untie the knot from my tongue, that they may understand my speech.",
        source: "Surah Ta-Ha 20:25-28 (Dua of Prophet Musa AS)",
        href: "duas-life-milestones.html#study"
      },
      verse: {
        ar: "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ",
        translation: "Your Lord has not taken leave of you, nor has He detested you.",
        ref: "Surah Ad-Duha 93:3",
        href: "juz-amma.html#s93"
      },
      salah: {
        title: "Tahiyyatul Wudu",
        desc: "Two focused rak'ahs right after wudu to settle racing thoughts before you begin.",
        href: "salah.html?extra=tahiyyatul-wudu"
      },
      sunnah: "Begin with Bismillah, whisper Rabbi zidni 'ilma (My Lord, increase me in knowledge, 20:114), and pace yourself calmly."
    },
    {
      id: "low-iman",
      label: { en: "Low in Iman", bn: "ঈমানে দুর্বলতা", ur: "ایمانی کمزوری", hi: "ईमान में कमी" },
      pause: "Faith rises and dips like tides. Never wait to feel inspired before returning to Allah; return first, and warmth follows.",
      name: {
        ar: "الْوَدُودُ",
        title: "Al-Wadud (#47)",
        meaning: "The Most Loving",
        note: "Even when your heart feels dry, turning toward Him is already a sign that He wants you near.",
        href: "99-names-of-allah.html#name-47"
      },
      dua: {
        ar: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ",
        translit: "Ya Muqallibal-qulub, thabbit qalbi 'ala dinik.",
        translation: "O Turner of the hearts, keep my heart firm upon Your religion.",
        source: "Jami' at-Tirmidhi 2140 (Sahih)",
        href: "duas-of-the-prophets.html#ibrahim"
      },
      verse: {
        ar: "أَلَمْ تَرَ كَيْفَ ضَرَبَ اللَّهُ مَثَلًا كَلِمَةً طَيِّبَةً كَشَجَرَةٍ طَيِّبَةٍ أَصْلُهَا ثَابِتٌ وَفَرْعُهَا فِي السَّمَاءِ",
        translation: "Have you not considered how Allah presents an example, a good word like a good tree, whose root is firmly fixed and its branches high in the sky?",
        ref: "Surah Ibrahim 14:24",
        href: "quranic-parables.html#good-word"
      },
      salah: {
        title: "Fajr & Its 2 Sunnah",
        desc: "Two short rak'ahs before Fajr are better than the entire world and everything within it.",
        href: "salah.html?wakt=fajr"
      },
      sunnah: "Keep the next step small: pray the very next obligatory prayer on time and read one short surah in Juz 'Amma slowly."
    },
    {
      id: "lonely",
      label: { en: "Lonely or Unheard", bn: "একাকীত্বে", ur: "تنہائی میں", hi: "अकेलेपन में" },
      pause: "You are never truly alone in a room where Allah is closer to you than your own breath.",
      name: {
        ar: "الْمُجِيبُ",
        title: "Al-Mujib (#44)",
        meaning: "The Responsive, Ever Near",
        note: "He understands the thoughts you cannot explain to anyone else.",
        href: "99-names-of-allah.html#name-44"
      },
      dua: {
        ar: "رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنتَ خَيْرُ الْوَارِثِينَ",
        translit: "Rabbi la tadharni fardan wa Anta khayrul-warithin.",
        translation: "My Lord, do not leave me alone, while You are the best of inheritors.",
        source: "Surah Al-Anbiya 21:89 (Dua of Prophet Zakariyya AS)",
        href: "duas-of-the-prophets.html#zakariyya"
      },
      verse: {
        ar: "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ",
        translation: "And when My servants ask you concerning Me, indeed I am near. I respond to the invocation of the supplicant when he calls upon Me.",
        ref: "Surah Al-Baqarah 2:186",
        href: "duas-of-the-prophets.html#zakariyya"
      },
      salah: {
        title: "Salatul Tahajjud",
        desc: "Private conversation with Allah in the stillness of night turns solitude into peaceful companionship.",
        href: "salah.html?extra=tahajjud"
      },
      sunnah: "Whisper a private dua to Allah, then send a warm salam to a family member, friend, or someone who might also feel alone."
    },
    {
      id: "angry",
      label: { en: "Angry or Frustrated", bn: "রাগ ও অস্থিরতায়", ur: "غصے میں", hi: "क्रोध या झुंझलाहट में" },
      pause: "Strength in Islam is not winning an argument; it is holding your tongue when fire rises inside.",
      name: {
        ar: "الْحَلِيمُ",
        title: "Al-Halim (#32)",
        meaning: "The Most Forbearing, The Patient",
        note: "Allah sees every wrongdoing yet responds with forbearance and wisdom, never haste.",
        href: "99-names-of-allah.html#name-32"
      },
      dua: {
        ar: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
        translit: "A'udhu billahi minash-shaytanir-rajim.",
        translation: "I seek refuge in Allah from the accursed Shaytan.",
        source: "Sahih al-Bukhari 6115 & Sahih Muslim 2610",
        href: "topical-verse-index.html#patience"
      },
      verse: {
        ar: "وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ ۗ وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ",
        translation: "Those who restrain anger and who pardon the people; and Allah loves the doers of good.",
        ref: "Surah Ali 'Imran 3:134",
        href: "topical-verse-index.html#patience"
      },
      salah: {
        title: "Tahiyyatul Wudu",
        desc: "Cool water puts out the heat of anger, and two calm rak'ahs restore clarity before you reply.",
        href: "salah.html?extra=tahiyyatul-wudu"
      },
      sunnah: "Follow the Prophetic sequence: say A'udhu billah, stay silent, sit down if standing (Sunan Abi Dawud 4782), and make wudu."
    },
    {
      id: "illness",
      label: { en: "Illness or Pain", bn: "অসুস্থতা ও ব্যথায়", ur: "بیماری یا درد میں", hi: "बीमारी या दर्द में" },
      pause: "Every ache borne with patience washes away sins like autumn leaves falling from a tree (Sahih al-Bukhari 5648).",
      name: {
        ar: "الرَّحِيمُ",
        title: "Ar-Rahim (#2)",
        meaning: "The Most Merciful",
        note: "Medicine is a means, and complete healing rests solely in the hands of Allah, Ash-Shafi.",
        href: "99-names-of-allah.html#name-2"
      },
      dua: {
        ar: "أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ",
        translit: "Anni massaniyad-durru wa Anta arhamur-rahimin.",
        translation: "Indeed, adversity has touched me, and You are the Most Merciful of the merciful.",
        source: "Surah Al-Anbiya 21:83 (Dua of Prophet Ayyub AS); see also Sahih al-Bukhari 5675",
        href: "duas-life-milestones.html#illness"
      },
      verse: {
        ar: "وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ",
        translation: "And when I am ill, it is He who cures me.",
        ref: "Surah Ash-Shu'ara 26:80",
        href: "duas-life-milestones.html#illness"
      },
      salah: {
        title: "Mercy in Salah (Praying Seated if Needed)",
        desc: "Allah rewards the sick person with the full reward of the prayers they used to perform while healthy (Sahih al-Bukhari 2996).",
        href: "salah.html"
      },
      sunnah: "Place your right hand on the pain, say Bismillah 3 times, then recite A'udhu billahi wa qudratihi min sharri ma ajidu wa uhadhir 7 times (Sahih Muslim 2202)."
    },
    {
      id: "sleep",
      label: { en: "Restless Before Sleep", bn: "ঘুমের আগে অস্থিরতা", ur: "سونے سے پہلے بے چینی", hi: "सोने से पहले बेचैनी" },
      pause: "Close the day in remembrance so your heart rests in Allah's care until Fajr.",
      name: {
        ar: "الْحَفِيظُ",
        title: "Al-Hafiz (#38)",
        meaning: "The Preserver, The Guardian",
        note: "Entrust your soul, your family, and tomorrow's worries to the Guardian who never slumbers.",
        href: "99-names-of-allah.html#name-38"
      },
      dua: {
        ar: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
        translit: "Bismikallahumma amutu wa ahya.",
        translation: "In Your name, O Allah, I die and I live.",
        source: "Sahih al-Bukhari 6324",
        href: "juz-amma.html#s112"
      },
      verse: {
        ar: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
        translation: "Unquestionably, by the remembrance of Allah hearts are assured.",
        ref: "Surah Ar-Ra'd 13:28",
        href: "juz-amma.html#s112"
      },
      salah: {
        title: "Salatul Witr",
        desc: "Seal your night with Witr prayer before sleeping, as the Prophet (ﷺ) advised Abu Hurayrah (Sahih al-Bukhari 1178).",
        href: "salah.html?wakt=isha"
      },
      sunnah: "Recite Ayat al-Kursi (2:255) and Surahs Al-Ikhlas, Al-Falaq, and An-Nas (Sahih al-Bukhari 5017), then lie on your right side."
    }
  ];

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

  let lang = loadStorage(STORAGE_LANG, "en");
  if (!UI[lang]) lang = "en";
  let displayMode = "focus"; // focus | all
  let activeId = loadStorage(STORAGE_LAST_STATE, "anxious");

  const hashId = (window.location.hash || "").replace(/^#/, "");
  if (STATES.some((s) => s.id === hashId)) {
    activeId = hashId;
  } else if (!STATES.some((s) => s.id === activeId)) {
    activeId = "anxious";
  }

  function renderStateCard(st, ui) {
    const lbl = st.label[lang] || st.label.en;
    return `
      <article class="hc-remedy-card" id="${escapeHTML(st.id)}">
        <div class="hc-remedy-top">
          <div>
            <span class="hc-remedy-kicker">${escapeHTML(ui.pauseTag)}</span>
            <h2 class="hc-remedy-title">${escapeHTML(lbl)}</h2>
          </div>
          <div class="hc-remedy-actions">
            <button type="button" class="hc-action-btn hc-copy-btn" data-copy-id="${escapeHTML(st.id)}">${escapeHTML(ui.copyDua)}</button>
            <button type="button" class="hc-action-btn hc-share-btn" data-share-id="${escapeHTML(st.id)}">${escapeHTML(ui.shareCard)}</button>
          </div>
        </div>
        <p class="hc-pause-note">${escapeHTML(st.pause)}</p>

        <div class="hc-grid">
          <div class="hc-panel hc-panel-name">
            <span class="hc-panel-tag">${escapeHTML(ui.nameTag)}</span>
            <div class="hc-arabic arabic" lang="ar" dir="rtl">${escapeHTML(st.name.ar)}</div>
            <h3>${escapeHTML(st.name.title)}</h3>
            <p class="hc-meaning">${escapeHTML(st.name.meaning)}</p>
            <p class="hc-note">${escapeHTML(st.name.note)}</p>
            <a class="hc-link" href="${escapeHTML(st.name.href)}">${escapeHTML(ui.openName)}</a>
          </div>

          <div class="hc-panel hc-panel-dua">
            <span class="hc-panel-tag">${escapeHTML(ui.duaTag)}</span>
            <div class="hc-arabic arabic" lang="ar" dir="rtl">${escapeHTML(st.dua.ar)}</div>
            <p class="hc-translit">${escapeHTML(st.dua.translit)}</p>
            <p class="hc-translation">"${escapeHTML(st.dua.translation)}"</p>
            <p class="hc-source">${escapeHTML(st.dua.source)}</p>
          </div>

          <div class="hc-panel hc-panel-verse">
            <span class="hc-panel-tag">${escapeHTML(ui.verseTag)}</span>
            <div class="hc-arabic arabic" lang="ar" dir="rtl">${escapeHTML(st.verse.ar)}</div>
            <p class="hc-translation">"${escapeHTML(st.verse.translation)}"</p>
            <p class="hc-source">${escapeHTML(st.verse.ref)}</p>
            <a class="hc-link" href="${escapeHTML(st.verse.href)}">${escapeHTML(ui.openVerse)}</a>
          </div>

          <div class="hc-panel hc-panel-salah">
            <span class="hc-panel-tag">${escapeHTML(ui.salahTag)}</span>
            <h3>${escapeHTML(st.salah.title)}</h3>
            <p class="hc-note">${escapeHTML(st.salah.desc)}</p>
            <a class="hc-link" href="${escapeHTML(st.salah.href)}">${escapeHTML(ui.openSalah)}</a>
            <div class="hc-sunnah-box">
              <span class="hc-sunnah-tag">${escapeHTML(ui.sunnahTag)}</span>
              <p>${escapeHTML(st.sunnah)}</p>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function render() {
    const ui = UI[lang] || UI.en;

    const kicker = document.getElementById("hcKicker");
    const title = document.getElementById("hcTitle");
    const lede = document.getElementById("hcLede");
    const focusBtn = document.getElementById("hcModeFocusBtn");
    const allBtn = document.getElementById("hcModeAllBtn");
    if (kicker) kicker.textContent = ui.kicker;
    if (title) title.textContent = ui.title;
    if (lede) lede.textContent = ui.lede;
    if (focusBtn) {
      focusBtn.textContent = ui.focusBtn;
      focusBtn.classList.toggle("active", displayMode === "focus");
      focusBtn.setAttribute("aria-pressed", String(displayMode === "focus"));
    }
    if (allBtn) {
      allBtn.textContent = ui.allBtn;
      allBtn.classList.toggle("active", displayMode === "all");
      allBtn.setAttribute("aria-pressed", String(displayMode === "all"));
    }

    const chipsEl = document.getElementById("hcChips");
    if (chipsEl) {
      chipsEl.innerHTML = STATES.map((st) => {
        const isAct = displayMode === "focus" && st.id === activeId;
        const lbl = st.label[lang] || st.label.en;
        return `<button type="button" role="tab" aria-selected="${isAct}" class="heart-chip ${isAct ? "active" : ""}" data-state-id="${st.id}">${escapeHTML(lbl)}</button>`;
      }).join("");

      chipsEl.querySelectorAll(".heart-chip").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeId = btn.dataset.stateId;
          saveStorage(STORAGE_LAST_STATE, activeId);
          if (displayMode === "all") {
            const target = document.getElementById(activeId);
            if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
          } else {
            render();
          }
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, "", "#" + activeId);
          }
        });
      });
    }

    const stageEl = document.getElementById("hcStage");
    if (!stageEl) return;

    const list = displayMode === "all" ? STATES : [STATES.find((s) => s.id === activeId) || STATES[0]];
    stageEl.innerHTML = list.map((st) => renderStateCard(st, ui)).join("");

    stageEl.querySelectorAll(".hc-copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const st = STATES.find((s) => s.id === btn.dataset.copyId);
        if (!st) return;
        const text = `${st.dua.ar}\n\n${st.dua.translit}\n"${st.dua.translation}"\n(${st.dua.source})`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).catch(() => {});
        }
        const orig = btn.textContent;
        btn.textContent = ui.copied;
        setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      });
    });

    stageEl.querySelectorAll(".hc-share-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const st = STATES.find((s) => s.id === btn.dataset.shareId);
        if (!st || !window.MIZAN_SHARE_CARD || typeof window.MIZAN_SHARE_CARD.open !== "function") return;
        const lbl = st.label[lang] || st.label.en;
        window.MIZAN_SHARE_CARD.open({
          kicker: `Heart Companion · ${lbl}`,
          title: st.name.title + " · " + st.name.meaning,
          arabic: st.dua.ar,
          body: `"${st.dua.translation}"`,
          source: st.dua.source,
          dir: "ltr"
        });
      });
    });
  }

  function boot() {
    const focusBtn = document.getElementById("hcModeFocusBtn");
    const allBtn = document.getElementById("hcModeAllBtn");
    if (focusBtn) {
      focusBtn.addEventListener("click", () => {
        displayMode = "focus";
        render();
      });
    }
    if (allBtn) {
      allBtn.addEventListener("click", () => {
        displayMode = "all";
        render();
      });
    }

    window.addEventListener("mizan:langchange", (e) => {
      const next = e.detail && e.detail.lang;
      if (next && UI[next]) {
        lang = next;
        render();
      }
    });

    window.addEventListener("hashchange", () => {
      const nextHash = (window.location.hash || "").replace(/^#/, "");
      if (STATES.some((s) => s.id === nextHash)) {
        activeId = nextHash;
        displayMode = "focus";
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
