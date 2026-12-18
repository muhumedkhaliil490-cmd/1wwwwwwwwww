import { BookLanguage, NavPage } from './types';

export interface UiStrings {
  nav: Record<NavPage, string>;
  signOut: string;
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    headlineSuffix: string;
    description: string;
    nextJoke: string;
    jokes: { tag: string; line: string }[];
    browseAll: string;
    exploreVip: string;
    freeStatTitle: string;
    freeStatSub: string;
    vipStatTitle: string;
    vipStatSub: string;
    hubTitle: string;
    hubSub: string;
    featuredTag: string;
    featuredTitle: string;
  };
  toolbar: {
    searchPlaceholder: string;
    filterAll: string;
    filterFree: string;
    filterVip: string;
    emptySearch: string;
  };
  card: {
    readBook: string;
    vipLocked: string;
    allLanguagesBadge: string;
  };
  reader: {
    close: string;
    previous: string;
    next: string;
    viewCover: string;
    freeEdition: string;
    vipEdition: string;
    contents: string;
    startReading: string;
    coverLabel: string;
    chapterLabel: (current: number, total: number) => string;
    footerChapterLabel: (current: number, pageNum: number, total: number) => string;
  };
  vipBanner: {
    title: string;
    subtitle: string;
    placeholder: string;
    submit: string;
  };
  about: {
    eyebrow: string;
    title: string;
    body: string;
    freeTitle: string;
    freeDesc: string;
    vipTitle: string;
    vipDesc: string;
    stewardTitle: string;
    stewardDesc: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    managerLine: string;
    whatsappBtn: string;
    callBtn: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    subjectPlaceholder: string;
    messagePlaceholder: string;
    sendBtn: string;
  };
  ceoCard: {
    eyebrow: string;
    roleDesc: string;
    location: string;
    chatWhatsapp: string;
    callBtn: string;
    copyBtn: string;
    copiedBtn: string;
    scanHeader: string;
    scanHint: string;
    saveQr: string;
  };
  managerOffice: {
    eyebrow: string;
    title: string;
    subtitle: string;
    paymentsTab: string;
    messagesTab: string;
    totalBooks: string;
    freeVip: string;
    pendingVip: string;
    messagesLabel: string;
    readerNoticeTitle: string;
    readerNoticeBody: string;
    goToVipBtn: string;
    readerCol: string;
    refCol: string;
    amountCol: string;
    statusCol: string;
    actionCol: string;
    approved: string;
    pendingReview: string;
    approveVip: string;
    verified: string;
    senderCol: string;
    subjectCol: string;
    messageCol: string;
  };
  footer: {
    topLine: string;
    bottomLine: string;
  };
}

export const UI_STRINGS: Record<BookLanguage, UiStrings> = {
  en: {
    nav: {
      home: 'Home',
      library: 'Library',
      free: 'Free Books',
      vip: 'VIP Books',
      about: 'About',
      contact: 'Contact',
      admin: 'Manager Office'
    },
    signOut: 'Sign Out',
    hero: {
      eyebrow: 'Welcome to Taste Reading',
      headlinePrefix: 'Open a Book. ',
      headlineHighlight: 'Discover',
      headlineSuffix: ' a New World.',
      description:
        'Explore 15 readable English Islamic & knowledge books free anytime, or unlock 5 exclusive VIP editions—40 Hadith, 100 Hadith, Islamic Advice, The Value of Time, and the Character of Prophet Muhammad (ﷺ)—in English, Af-Soomaali, and Arabic.',
      nextJoke: 'Next Joke →',
      jokes: [
        {
          tag: 'Bookworm Humor 😄',
          line: '“Wait a minute! Your bookshelf just texted saying it misses you more than your phone!” 📱📚'
        },
        {
          tag: 'Reader Smile ☕',
          line: '“Coffee wakes up your eyes, but one good book wakes up your whole future!” ✨📖'
        },
        {
          tag: 'Library Warning 💡',
          line: '“Careful! Reading 10 pages a day may cause sudden wisdom and unstoppable confidence!” 😄🎓'
        },
        {
          tag: 'Time Joke ⏰',
          line: '“Why did the reader smile at the clock? They finally mastered Qiimaha Wakhtiga!” ⏰🌍'
        }
      ],
      browseAll: 'Browse 20 Editions',
      exploreVip: 'Explore VIP Books',
      freeStatTitle: '15 Free',
      freeStatSub: 'English Library',
      vipStatTitle: '5 VIP',
      vipStatSub: 'EN · SO · AR',
      hubTitle: 'Jigjiga',
      hubSub: 'Ethiopia Hub',
      featuredTag: 'Featured Book Cover · VIP 04',
      featuredTitle: 'The Value of Time (Qiimaha Wakhtiga)'
    },
    toolbar: {
      searchPlaceholder: 'Search by title, author, or category...',
      filterAll: 'All (20)',
      filterFree: 'Free Books (15)',
      filterVip: 'VIP Books (5)',
      emptySearch: 'No books match your search.'
    },
    card: {
      readBook: 'Read Book',
      vipLocked: 'VIP Locked',
      allLanguagesBadge: 'EN · SO · AR'
    },
    reader: {
      close: 'Close',
      previous: 'Previous',
      next: 'Next',
      viewCover: 'View Cover Page',
      freeEdition: 'Free Edition',
      vipEdition: 'VIP Edition',
      contents: 'Contents',
      startReading: 'Start Reading (Chapter 1)',
      coverLabel: 'Cover',
      chapterLabel: (c, t) => `Chapter ${c} of ${t}`,
      footerChapterLabel: (c, p, t) => `Chapter ${c} · ${p} / ${t}`
    },
    vipBanner: {
      title: 'VIP Membership Verification',
      subtitle:
        'Transfer 250 ETB to 0915049444 (Khalil Muhumed Abdulahi) and submit your reference for manual approval. VIP unlocks all 5 trilingual books in English, Somali, and Arabic.',
      placeholder: 'Transaction Reference (e.g. TXN-98451230)',
      submit: 'Submit Payment'
    },
    about: {
      eyebrow: 'About Taste Reading',
      title: 'Discover a World Beyond Pages',
      body: 'Taste Reading is an online digital library founded in Jigjiga City, Ethiopia to make reading, knowledge, and discovery accessible to everyone. Explore books, develop your mind, discover new ideas, and open the door to a new world through reading.',
      freeTitle: '15 Free',
      freeDesc:
        'Complete, readable books across Islamic knowledge, history, character, and personal growth.',
      vipTitle: '5 VIP',
      vipDesc:
        'Flagship Islamic editions readable in English, Af-Soomaali, and Arabic with bespoke cover art.',
      stewardTitle: 'CEO & Library Stewardship',
      stewardDesc: 'Khalil Muhumed Abdulahi · Jigjiga City, Ethiopia · 0915049444'
    },
    contact: {
      eyebrow: 'Direct Support',
      title: 'Send a Message to Manager Office',
      managerLine: 'CEO & Manager: Khalil Muhumed Abdulahi · Jigjiga City, Ethiopia · WhatsApp: 0915049444',
      whatsappBtn: 'WhatsApp Support',
      callBtn: 'Call Manager',
      namePlaceholder: 'Your Name',
      emailPlaceholder: 'Your Email',
      subjectPlaceholder: 'Subject',
      messagePlaceholder: 'Message',
      sendBtn: 'Send Message'
    },
    ceoCard: {
      eyebrow: 'CEO & Manager Office · Taste Reading',
      roleDesc:
        'Founder, CEO, and Library Manager overseeing Taste Reading’s free and VIP multilingual collections, reader support, and direct VIP membership verification.',
      location: 'Jigjiga City, Ethiopia',
      chatWhatsapp: 'Chat on WhatsApp',
      callBtn: 'Call 0915049444',
      copyBtn: 'Copy Number',
      copiedBtn: 'Copied',
      scanHeader: 'Scan WhatsApp',
      scanHint: 'Scan with camera or WhatsApp',
      saveQr: 'Save QR Code'
    },
    managerOffice: {
      eyebrow: 'Administration & Verification',
      title: 'Manager Office Desk',
      subtitle: 'CEO & Manager: Khalil Muhumed Abdulahi · Jigjiga City, Ethiopia · 0915049444',
      paymentsTab: 'Payments',
      messagesTab: 'Messages',
      totalBooks: 'Total Books',
      freeVip: 'Free / VIP',
      pendingVip: 'Pending VIP',
      messagesLabel: 'Messages',
      readerNoticeTitle: 'Reader View · Direct CEO & Manager Support',
      readerNoticeBody:
        'Need VIP book activation? Scan the WhatsApp QR code above or message 0915049444 directly, then submit your payment reference in the VIP Books tab. Manager sign-in unlocks full payment approval controls.',
      goToVipBtn: 'Go to VIP Verification',
      readerCol: 'Reader',
      refCol: 'Reference',
      amountCol: 'Amount',
      statusCol: 'Status',
      actionCol: 'Action',
      approved: 'Approved',
      pendingReview: 'Pending Review',
      approveVip: 'Approve VIP',
      verified: 'Verified',
      senderCol: 'Sender',
      subjectCol: 'Subject',
      messageCol: 'Message'
    },
    footer: {
      topLine: 'TASTE READING — Open a Book. Discover a New World.',
      bottomLine:
        'CEO & Manager: Khalil Muhumed Abdulahi · Jigjiga City, Ethiopia · WhatsApp: 0915049444 · © 2026 Taste Reading. All Rights Reserved.'
    }
  },
  so: {
    nav: {
      home: 'Hoyga',
      library: 'Maktabadda',
      free: 'Buugaag Bilaash',
      vip: 'Buugaag VIP',
      about: 'Nagu Saabsan',
      contact: 'Xiriir',
      admin: 'Xafiiska Maamulaha'
    },
    signOut: 'Ka Bax',
    hero: {
      eyebrow: 'Ku Soo Dhawoow Taste Reading',
      headlinePrefix: 'Fur Buug. ',
      headlineHighlight: 'Baadi-goob',
      headlineSuffix: ' Adduun Cusub.',
      description:
        'Akhri 15 buug oo Islaami iyo aqoon ah bilaash mar walba, ama furo 5 buug oo VIP ah—Afartanka Xadiis, Boqolka Xadiis, Wano Islaami ah, Qiimaha Wakhtiga, iyo Dhaqanka Nabi Muxammad (NNKH)—oo ku qoran Af-Soomaali, Carabi, iyo Ingiriisi.',
      nextJoke: 'Kaftan Xiga →',
      jokes: [
        {
          tag: 'Kaftanka Akhriska 😄',
          line: '“Sug daqiiqad! Kabadhkaagii buugaagta wuxuu ku leeyahay talefanka waad iga badsatay!” 📱📚'
        },
        {
          tag: 'Dhoolla-caddayn ☕',
          line: '“Qaxwadu indhaha ayay kicisaa, laakiin hal buug oo fiican mustaqbalkaaga oo dhan ayuu kiciyaa!” ✨📖'
        },
        {
          tag: 'Digniin Wanaagsan 💡',
          line: '“Ka digtoonow! Akhrinta 10 bog maalintii waxay keentaa xikmad degdeg ah iyo kalsooni buuxda!” 😄🎓'
        },
        {
          tag: 'Kaftanka Wakhtiga ⏰',
          line: '“Maxaa qofkii akhriyaha ahaa u dhoolla-caddeeyay saacadda? Wuxuu bartay Qiimaha Wakhtiga!” ⏰🌍'
        }
      ],
      browseAll: 'Eeg 20-ka Buug',
      exploreVip: 'Eeg Buugaagta VIP',
      freeStatTitle: '15 Bilaash',
      freeStatSub: 'Maktabadda Guud',
      vipStatTitle: '5 VIP',
      vipStatSub: 'SO · AR · EN',
      hubTitle: 'Jigjiga',
      hubSub: 'Xarunta Itoobiya',
      featuredTag: 'Jaldiga Buugga La Doortay · VIP 04',
      featuredTitle: 'Qiimaha Wakhtiga (The Value of Time)'
    },
    toolbar: {
      searchPlaceholder: 'Raadi magaca buugga, qoraaga, ama qaybta...',
      filterAll: 'Dhammaan (20)',
      filterFree: 'Bilaash (15)',
      filterVip: 'Buugaag VIP (5)',
      emptySearch: 'Ma jiro buug u dhigma raadintaada.'
    },
    card: {
      readBook: 'Akhri Buugga',
      vipLocked: 'VIP Waa Xiran Yahay',
      allLanguagesBadge: 'SO · AR · EN'
    },
    reader: {
      close: 'Xir',
      previous: 'Hore',
      next: 'Xiga',
      viewCover: 'Eeg Jaldiga',
      freeEdition: 'Daabacaad Bilaash',
      vipEdition: 'Daabacaad VIP',
      contents: 'Tusmada Cutubyada',
      startReading: 'Bilow Akhriska (Cutubka 1aad)',
      coverLabel: 'Jaldis',
      chapterLabel: (c, t) => `Cutubka ${c} / ${t}`,
      footerChapterLabel: (c, p, t) => `Cutubka ${c} · ${p} / ${t}`
    },
    vipBanner: {
      title: 'Xaqiijinta Xubinnimada VIP',
      subtitle:
        'Ku dir 250 ETB lambarka 0915049444 (Khalil Muhumed Abdulahi), kadibna gali tixraaca lacag-bixinta si maamuluhu kuugu furo dhammaan 5-ta buug ee VIP (Af-Soomaali, Carabi, iyo Ingiriisi).',
      placeholder: 'Tixraaca Lacagta (tusaale: TXN-98451230)',
      submit: 'Dir Lacag-Bixinta'
    },
    about: {
      eyebrow: 'Ku Saabsan Taste Reading',
      title: 'Baadi-goob Adduun Ka Ballaaran Boggaga',
      body: 'Taste Reading waa maktabad dhijitaal ah oo laga aasaasay magaalada Jigjiga, Itoobiya si akhriska, aqoonta, iyo waxbarashadu ay u gaaraan qof walba. Baadh buugaagta, kobci garaadkaaga, oo fur albaabka adduun cusub.',
      freeTitle: '15 Bilaash',
      freeDesc:
        'Buugaag dhammaystiran oo ku saabsan diinta Islaamka, taariikhda, akhlaaqda, iyo horumarka nafta.',
      vipTitle: '5 VIP',
      vipDesc:
        'Buugaag gaar ah oo lagu akhriyi karo Af-Soomaali, Carabi, iyo Ingiriisi oo leh jaldi qurux badan.',
      stewardTitle: 'Maamulka & Hoggaanka',
      stewardDesc: 'Khalil Muhumed Abdulahi · Magaalada Jigjiga, Itoobiya · 0915049444'
    },
    contact: {
      eyebrow: 'Taageero Toos ah',
      title: 'Fariin u Dir Xafiiska Maamulaha',
      managerLine:
        'Agaasimaha Guud & Maamulaha: Khalil Muhumed Abdulahi · Jigjiga, Itoobiya · WhatsApp: 0915049444',
      whatsappBtn: 'WhatsApp Toos ah',
      callBtn: 'Wac Maamulaha',
      namePlaceholder: 'Magacaaga',
      emailPlaceholder: 'Iimaylkaaga',
      subjectPlaceholder: 'Cinwaanka Fariinta',
      messagePlaceholder: 'Fariintaada qor...',
      sendBtn: 'Dir Fariinta'
    },
    ceoCard: {
      eyebrow: 'Xafiiska Maamulaha & CEO · Taste Reading',
      roleDesc:
        'Aasaasaha, Agaasimaha Guud (CEO), iyo Maamulaha Maktabadda Taste Reading ee magaalada Jigjiga—wuxuu kormeeraa buugaagta bilaashka iyo VIP-ga iyo xaqiijinta akhristayaasha.',
      location: 'Magaalada Jigjiga, Itoobiya',
      chatWhatsapp: 'Kala Hadal WhatsApp',
      callBtn: 'Wac 0915049444',
      copyBtn: 'Nuqul Lambarka',
      copiedBtn: 'La Nuqulay',
      scanHeader: 'Iskaan (Scan) WhatsApp',
      scanHint: 'Ku iskaan garee kamaradda ama WhatsApp',
      saveQr: 'Kaydi QR Code'
    },
    managerOffice: {
      eyebrow: 'Maamulka & Xaqiijinta',
      title: 'Miiska Xafiiska Maamulaha',
      subtitle:
        'CEO & Maamulaha: Khalil Muhumed Abdulahi · Jigjiga, Itoobiya · 0915049444',
      paymentsTab: 'Lacag-bixinnada',
      messagesTab: 'Fariimaha',
      totalBooks: 'Wadarta Buugaagta',
      freeVip: 'Bilaash / VIP',
      pendingVip: 'Sugaya VIP',
      messagesLabel: 'Fariimaha',
      readerNoticeTitle: 'Muuqaalka Akhristaha · Taageerada Tooska ah',
      readerNoticeBody:
        'Ma rabtaa furitaanka buugaagta VIP? Iskaan garee QR Code-ka sare ama fariin u dir 0915049444, kadibna ku qor tixraaca qaybta Buugaagta VIP.',
      goToVipBtn: 'Tag Xaqiijinta VIP',
      readerCol: 'Akhristaha',
      refCol: 'Tixraaca',
      amountCol: 'Qiimaha',
      statusCol: 'Xaaladda',
      actionCol: 'Ficilka',
      approved: 'La Ansixiyay',
      pendingReview: 'Sugaya Hubin',
      approveVip: 'Ansixi VIP',
      verified: 'La Xaqiijiyay',
      senderCol: 'Soo Diraha',
      subjectCol: 'Mawduuca',
      messageCol: 'Fariinta'
    },
    footer: {
      topLine: 'TASTE READING — Fur Buug. Baadi-goob Adduun Cusub.',
      bottomLine:
        'CEO & Maamulaha: Khalil Muhumed Abdulahi · Jigjiga, Itoobiya · WhatsApp: 0915049444 · © 2026 Taste Reading. Xuquuqda oo dhan way dhowran tahay.'
    }
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      library: 'المكتبة',
      free: 'كتب مجانية',
      vip: 'كتب VIP',
      about: 'عن المكتبة',
      contact: 'تواصل معنا',
      admin: 'مكتب المدير'
    },
    signOut: 'تسجيل الخروج',
    hero: {
      eyebrow: 'مرحباً بكم في تذوق القراءة',
      headlinePrefix: 'افتح كتاباً.. ',
      headlineHighlight: 'واكتشف',
      headlineSuffix: ' عالماً جديداً.',
      description:
        'اقرأ ١٥ كتاباً إسلامياً ومعرفياً مجاناً في أي وقت، أو افتح ٥ إصدارات حصرية في باقة VIP — الأربعون النووية، مئة حديث، النصيحة الإسلامية، قيمة الوقت، وأخلاق النبي محمد ﷺ — بالعربية والصومالية والإنجليزية.',
      nextJoke: 'نكتة أخرى ←',
      jokes: [
        {
          tag: 'طرفة القارئ 😄',
          line: '«انتظر لحظة! رفّ كتبك يشتكي أنك تقضي وقتاً مع الهاتف أكثر منه!» 📱📚'
        },
        {
          tag: 'ابتسامة قهوة ☕',
          line: '«القهوة توقظ عينيك، أما الكتاب الجيد فيوقظ مستقبلك كله!» ✨📖'
        },
        {
          tag: 'تنبيه معرفي 💡',
          line: '«انتبه! قراءة ١٠ صفحات يومياً قد تسبب لك حكمة مفاجئة وأفكاراً مشرقة!» 😄🎓'
        },
        {
          tag: 'طرفة الوقت ⏰',
          line: '«لماذا ابتسم القارئ للساعة؟ لأنه أتقن أخيراً كتاب قيمة الوقت!» ⏰🌍'
        }
      ],
      browseAll: 'تصفح ٢٠ كتاباً',
      exploreVip: 'استكشف كتب VIP',
      freeStatTitle: '١٥ كتاباً مجانياً',
      freeStatSub: 'المكتبة العامة',
      vipStatTitle: '٥ كتب VIP',
      vipStatSub: 'عربي · صومالي · إنجليزي',
      hubTitle: 'جيجيغا',
      hubSub: 'مركز إثيوبيا',
      featuredTag: 'غلاف الكتاب المميز · VIP 04',
      featuredTitle: 'قيمة الوقت (Qiimaha Wakhtiga)'
    },
    toolbar: {
      searchPlaceholder: 'ابحث بالعنوان أو المؤلف أو التصنيف...',
      filterAll: 'الكل (٢٠)',
      filterFree: 'كتب مجانية (١٥)',
      filterVip: 'كتب VIP (٥)',
      emptySearch: 'لا توجد كتب مطابقة لبحثك.'
    },
    card: {
      readBook: 'اقرأ الكتاب',
      vipLocked: 'مقفل VIP',
      allLanguagesBadge: 'عربي · صومالي · إنجليزي'
    },
    reader: {
      close: 'إغلاق',
      previous: 'السابق',
      next: 'التالي',
      viewCover: 'عرض الغلاف',
      freeEdition: 'إصدار مجاني',
      vipEdition: 'إصدار VIP',
      contents: 'فهرس الفصول',
      startReading: 'ابدأ القراءة (الفصل الأول)',
      coverLabel: 'الغلاف',
      chapterLabel: (c, t) => `الفصل ${c} من ${t}`,
      footerChapterLabel: (c, p, t) => `الفصل ${c} · ${p} / ${t}`
    },
    vipBanner: {
      title: 'تفعيل عضوية VIP',
      subtitle:
        'حوّل ٢٥٠ بر إثيوبي إلى الرقم 0915049444 (خليل محمد عبد الله) ثم أرسل رقم الحوالة للموافقة وتفعيل جميع كتب VIP الخمسة بالعربية والصومالية والإنجليزية.',
      placeholder: 'رقم مرجع التحويل (مثال: TXN-98451230)',
      submit: 'إرسال التحويل'
    },
    about: {
      eyebrow: 'عن مكتبة تذوق القراءة',
      title: 'اكتشف عالماً يتجاوز حدود الصفحات',
      body: 'مكتبة تذوق القراءة مكتبة رقمية أُسست في مدينة جيجيغا بإثيوبيا لتيسير القراءة والمعرفة النافعة للجميع. استكشف الكتب ونمِّ فكرك وافتح لنفسك أبواباً جديدة من النور والوعي.',
      freeTitle: '١٥ كتاباً مجانياً',
      freeDesc:
        'كتب متكاملة في الثقافة الإسلامية والسيرة والأخلاق وتنمية الذات.',
      vipTitle: '٥ كتب VIP',
      vipDesc:
        'إصدارات مميزة متاحة بثلاث لغات: العربية والصومالية والإنجليزية مع أغلفة فنية.',
      stewardTitle: 'إدارة المكتبة',
      stewardDesc: 'خليل محمد عبد الله · مدينة جيجيغا، إثيوبيا · 0915049444'
    },
    contact: {
      eyebrow: 'الدعم المباشر',
      title: 'أرسل رسالة إلى مكتب المدير',
      managerLine:
        'المدير التنفيذي: خليل محمد عبد الله · جيجيغا، إثيوبيا · واتساب: 0915049444',
      whatsappBtn: 'دعم واتساب',
      callBtn: 'اتصل بالمدير',
      namePlaceholder: 'الاسم الكامل',
      emailPlaceholder: 'البريد الإلكتروني',
      subjectPlaceholder: 'الموضوع',
      messagePlaceholder: 'اكتب رسالتك هنا...',
      sendBtn: 'إرسال الرسالة'
    },
    ceoCard: {
      eyebrow: 'مكتب الرئيس التنفيذي والمدير · تذوق القراءة',
      roleDesc:
        'المؤسس والرئيس التنفيذي ومدير مكتبة تذوق القراءة في مدينة جيجيغا — يشرف على المجموعات المجانية وإصدارات VIP وتفعيل العضويات.',
      location: 'مدينة جيجيغا، إثيوبيا',
      chatWhatsapp: 'تواصل عبر واتساب',
      callBtn: 'اتصل 0915049444',
      copyBtn: 'نسخ الرقم',
      copiedBtn: 'تم النسخ',
      scanHeader: 'امسح رمز واتساب',
      scanHint: 'امسح الرمز بالكاميرا أو واتساب',
      saveQr: 'حفظ رمز QR'
    },
    managerOffice: {
      eyebrow: 'الإدارة والتفعيل',
      title: 'لوحة مكتب المدير',
      subtitle: 'الرئيس التنفيذي: خليل محمد عبد الله · جيجيغا، إثيوبيا · 0915049444',
      paymentsTab: 'المدفوعات',
      messagesTab: 'الرسائل',
      totalBooks: 'إجمالي الكتب',
      freeVip: 'مجاني / VIP',
      pendingVip: 'بانتظار التفعيل',
      messagesLabel: 'الرسائل',
      readerNoticeTitle: 'واجهة القارئ · تواصل مباشر مع المدير',
      readerNoticeBody:
        'لتفعيل باقة VIP، امسح رمز واتساب أعلاه أو تواصل على 0915049444 ثم أدخل مرجع التحويل في صفحة كتب VIP.',
      goToVipBtn: 'الانتقال لتفعيل VIP',
      readerCol: 'القارئ',
      refCol: 'المرجع',
      amountCol: 'المبلغ',
      statusCol: 'الحالة',
      actionCol: 'الإجراء',
      approved: 'مُفعّل',
      pendingReview: 'قيد المراجعة',
      approveVip: 'تفعيل VIP',
      verified: 'تم التحقق',
      senderCol: 'المرسل',
      subjectCol: 'الموضوع',
      messageCol: 'الرسالة'
    },
    footer: {
      topLine: 'TASTE READING — افتح كتاباً.. واكتشف عالماً جديداً.',
      bottomLine:
        'الرئيس التنفيذي والمدير: خليل محمد عبد الله · مدينة جيجيغا، إثيوبيا · واتساب: 0915049444 · © 2026 جميع الحقوق محفوظة.'
    }
  }
};
