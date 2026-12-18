import { LocalizedBookEdition } from '../types';

export const FREE_BOOK_TRANSLATIONS: Record<
  string,
  { so: LocalizedBookEdition; ar: LocalizedBookEdition }
> = {
  b1: {
    so: {
      title: 'Raadinta Cilmiga ee Islaamka',
      subtitle: 'Daraasaadka Islaamka',
      desc: 'Sababta waxyigii ugu horreeyay u bilaabmay "Akhri!" iyo sida cilmi-raadintu u koriso qalbiga iyo caqliga.',
      chapters: [
        {
          title: 'Cutubka 1aad: Iqra — Amarkii Ugu Horreeyay',
          paragraphs: [
            'Eraygii ugu horreeyay ee loo waxyooday Nabi Muxammad (NNKH) godka Xira wuxuu ahaa "Iqra" — Akhri! Diinta Islaamku waxay cilmiga iyo iimaanka ka dhigtay laba aan kala harin.',
            'Marka qofku u furo buug niyad wanaagsan si uu u fahmo abuurka Alle oo uu bulshadiisa ugu adeego, daqiiqad kasta oo akhris ah waxay noqotaa barako iyo cibaado.'
          ]
        },
        {
          title: 'Cutubka 2aad: Is-dhuldhigga Ardayga',
          paragraphs: [
            'Aqoonta dhabta ahi waxay ka bilaabataa asluubta—ixtiraamka macallimiinta, dulqaadka bogagga adag, iyo qorista xusuus-qorka. Culimadii hore waxay u safri jireen dhulal fog hal xadiis dartii.',
            'Ilaali saacadaha aroortii si aad wax u akhrido, mar walbana Alle weydiiso cilmi anfac leh.'
          ]
        }
      ]
    },
    ar: {
      title: 'طلب العلم في الإسلام',
      subtitle: 'الدراسات الإسلامية',
      desc: 'لماذا بدأ الوحي بكلمة «اقرأ» وكيف يرفع العلم المخلص قلب الإنسان وعقله.',
      chapters: [
        {
          title: 'الفصل الأول: اقرأ — الأمر الأول',
          paragraphs: [
            'كان أول ما نزل على النبي محمد ﷺ في غار حراء قوله تعالى: ﴿اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ﴾. فالعلم النافع في الإسلام عبادة وقُربة إلى الله.',
            'حين يفتح القارئ كتاباً بنية صادقة ليفهم دينه ويخدم مجتمعه، فإن كل دقيقة يقضيها في المطالعة تتحول إلى أجر وبركة.'
          ]
        },
        {
          title: 'الفصل الثاني: أدب طالب العلم وتواضعه',
          paragraphs: [
            'يبدأ العلم الصحيح بالأدب: احترام العلماء، والصبر على المذاكرة، وتدوين الفوائد، وسؤال الله دائماً علماً نافعاً.'
          ]
        }
      ]
    }
  },
  b2: {
    so: {
      title: 'Siirada: Casharro Ka Yimid Makkah & Madiina',
      subtitle: 'Taariikhda Nabiga (NNKH)',
      desc: 'Casharro waara oo ku saabsan samirka, walaaltinimada, iyo dhismaha bulsho wanaagsan.',
      chapters: [
        {
          title: 'Cutubka 1aad: Daacadnimadii Nabiynimada Ka Hor',
          paragraphs: [
            'Intii aan waxyigu imaan ka hor, dadka Makkah waxay Nabi Muxammad (NNKH) u yaqaanneen Al-Saadiq Al-Amiin — Run-sheegga Aaminka ah.',
            'Akhlaaqda wanaagsan waxay dhisataa kalsoonida dadka ka hor intaan hadal la oran.'
          ]
        },
        {
          title: 'Cutubka 2aad: Sugnaanta iyo Dhisidda Bulshada Madiina',
          paragraphs: [
            'Markii uu Madiina yimid, wuxuu dhisay masjidka, wuxuu walaaleeyay Muhaajiriinta iyo Ansaarta, wuxuuna dhigay axdi caddaalad ku dhisan.'
          ]
        }
      ]
    },
    ar: {
      title: 'السيرة النبوية: دروس من مكة والمدينة',
      subtitle: 'السيرة والتاريخ',
      desc: 'دروس خالدة في الصبر والأمانة والأخوة وبناء المجتمع الفاضل من سيرة النبي ﷺ.',
      chapters: [
        {
          title: 'الفصل الأول: الصادق الأمين قبل البعثة',
          paragraphs: [
            'عرف أهل مكة محمداً ﷺ قبل النبوة بالصادق الأمين، فكانوا يودعون عنده أماناتهم حتى بعد أن عادوا دعوته.',
            'إن الخلق القويم هو الأساس الأول الذي يسبق الكلمات ويفتح القلوب.'
          ]
        },
        {
          title: 'الفصل الثاني: الثبات في مكة وبناء المدينة',
          paragraphs: [
            'حين وصل ﷺ المدينة المنورة بدأ ببناء المسجد، والمؤاخاة بين المهاجرين والأنصار، وإرساء ميثاق العدل والتعايش.'
          ]
        }
      ]
    }
  },
  b3: {
    so: {
      title: 'Qisooyinka Nabiyada (CS)',
      subtitle: 'Dhaxalka Quraanka',
      desc: 'Qisooyinka dhiirrigelinta leh ee Nabi Nuux, Ibraahim, Muuse, Yuusuf, iyo Ciise (Nabadgelyo korkooda ha ahaatee).',
      chapters: [
        {
          title: 'Cutubka 1aad: Tawakalka Nabi Ibraahim',
          paragraphs: [
            'Nabi Ibraahim (CS) wuxuu tusaale u ahaa rumayn sugan iyo u hoggaansanaan buuxda oo Alle loo hoggaansamo xitaa marka imtixaanku culus yahay.'
          ]
        },
        {
          title: 'Cutubka 2aad: Samirka & Cafiska Nabi Yuusuf',
          paragraphs: [
            'Inkastoo xabsi iyo dhib loo geystay, Nabi Yuusuf (CS) wuxuu cafiyay walaalihiis markii uu awoodda helay isagoo leh maanta canaan idinkuma taallo.'
          ]
        }
      ]
    },
    ar: {
      title: 'قصص الأنبياء عليهم السلام',
      subtitle: 'التدبر القرآني',
      desc: 'مواقف مضيئة من حياة الأنبياء نوح وإبراهيم وموسى ويوسف وعيسى عليهم السلام.',
      chapters: [
        {
          title: 'الفصل الأول: توكل نبي الله إبراهيم',
          paragraphs: [
            'ضرب نبي الله إبراهيم عليه السلام أروع الأمثلة في اليقين والتسليم لأمر الله، فصارت المحنة منحة وبرداً وسلاماً.'
          ]
        },
        {
          title: 'الفصل الثاني: صبر نبي الله يوسف وعفوه',
          paragraphs: [
            'واجه يوسف عليه السلام البلاء والغربة والسجن بالصبر والعفة، فلما مكنه الله في الأرض قابل الإساءة بالعفو الكريم: ﴿لا تَثْرِيبَ عَلَيْكُمُ الْيَوْمَ﴾.'
          ]
        }
      ]
    }
  },
  b4: {
    so: {
      title: 'Awoodda Samirka (Sabr) & Mahadnaqa (Shukr)',
      subtitle: 'Ruuxda & Qalbiga',
      desc: 'Helidda xasilloonida qalbiga iyada oo loo marayo samir waqtiga dhibka iyo mahadnaq waqtiga nimcada.',
      chapters: [
        {
          title: 'Cutubka 1aad: Labada Baal ee Mu’minka',
          paragraphs: [
            'Rasuulku (NNKH) wuxuu sheegay in arrinta mu’minku la yaab leedahay: haddii farxad hesho wuu mahadnaqaa, haddii dhib gaarana wuu samraa, labaduna khayr bay u yihiin.'
          ]
        },
        {
          title: 'Cutubka 2aad: Ku Dhaqanka Mahadnaqa Maalinlaha ah',
          paragraphs: [
            'Subax kasta Alle uga mahadnaq caafimaadka, iimaanka, qoyska, iyo neefta nabadgelyada leh.'
          ]
        }
      ]
    },
    ar: {
      title: 'قوة الصبر والشكر في حياة المؤمن',
      subtitle: 'تزكية النفس',
      desc: 'كيف يحقق المسلم طمأنينة القلب عبر الصبر الجميل عند البلاء والشكر الصادق عند النعماء.',
      chapters: [
        {
          title: 'الفصل الأول: جناحا الإيمان',
          paragraphs: [
            'قال النبي ﷺ: «عجباً لأمر المؤمن، إن أمره كله خير: إن أصابته سراء شكر فكان خيراً له، وإن أصابته ضراء صبر فكان خيراً له».'
          ]
        },
        {
          title: 'الفصل الثاني: ممارسة الشكر كل صباح',
          paragraphs: [
            'تذكر نعم الله عليك عند كل صباح من صحة وأمان وهداية، فإن الشكر قيدٌ للنعم ومفتاحٌ للزيادة.'
          ]
        }
      ]
    }
  },
  b5: {
    so: {
      title: 'Adkaarta Maalinlaha ah & Xasilloonida Qalbiga',
      subtitle: 'Cibaadada & Dikriga',
      desc: 'Adkaarta subaxda iyo galabta ee Quraanka iyo Sunnada ku sugan si loo helo ilaalin iyo degganaansho.',
      chapters: [
        {
          title: 'Cutubka 1aad: Dhufayska Subaxda',
          paragraphs: [
            'Salaadda Subax kadib ku bilow maalintaada Aayatul Kursi, saddexda Qul, iyo adkaarta nabiga (NNKH) si qalbigaagu u xasilo.'
          ]
        },
        {
          title: 'Cutubka 2aad: Xusuusta Alle Xilli Kasta',
          paragraphs: [
            'Bismillaah shaqada ka hor, Alxamdulillaah cuntada kadib, iyo Istiqfaar badan waxay maalinta ka dhigaan barako.'
          ]
        }
      ]
    },
    ar: {
      title: 'الأذكار اليومية وطمأنينة القلب',
      subtitle: 'الذكر والدعاء',
      desc: 'أذكار الصباح والمساء المأثورة من الكتاب والسنة للحفظ والسكينة القلبية.',
      chapters: [
        {
          title: 'الفصل الأول: حصن الصباح',
          paragraphs: [
            'ابدأ يومك بعد صلاة الفجر بقراءة آية الكرسي والمعوذات وأذكار الصباح، فإن ذكر الله يثبت القلب ويشرح الصدر.'
          ]
        },
        {
          title: 'الفصل الثاني: الذكر في سائر اليوم',
          paragraphs: [
            'المداومة على البسملة والحمد والاستغفار تجعل ساعات العمل والراحة عامرة بالبركة والسكينة.'
          ]
        }
      ]
    }
  },
  b6: {
    so: {
      title: 'Baarinimada Waalidka & Xiriirka Qoyska',
      subtitle: 'Qoyska & Anshaxa',
      desc: 'Sida loo xoojiyo jacaylka, naxariista, iyo barakada guriga iyadoo la xushmaynayo waalidka iyo qaraabada.',
      chapters: [
        {
          title: 'Cutubka 1aad: Naxariista Waalidka (Birr Al-Walidayn)',
          paragraphs: [
            'Cibaadada Alle kadib, Quraanku wuxuu amray wanaajinta waalidka—hadal dabacsan, u adeegis, iyo u duceyn joogto ah.'
          ]
        },
        {
          title: 'Cutubka 2aad: Xiriirinta Qaraabada',
          paragraphs: [
            'Xiriirinta ehelka (Silatur-Raxim) waxay keentaa cimri dheeri iyo barako xagga risiqa ah.'
          ]
        }
      ]
    },
    ar: {
      title: 'بر الوالدين وصلة الأرحام',
      subtitle: 'الأسرة والأخلاق',
      desc: 'قيم البر والإحسان في البيت المسلم وبناء أسرة متماسكة يعمّها الود والبركة.',
      chapters: [
        {
          title: 'الفصل الأول: خفض جناح الرحمة للوالدين',
          paragraphs: [
            'قرن الله تعالى الإحسان إلى الوالدين بعبادته سبحانه، فالكلمة الطيبة لهما والاهتمام بهما والدعاء لهما من أعظم أبواب البركة.'
          ]
        },
        {
          title: 'الفصل الثاني: صلة الرحم والتراحم الأسري',
          paragraphs: [
            'تفقد الأقارب وزيارتهم والسؤال عنهم سبب لبسط الرزق والبركة في العمر ونشر المودة في المجتمع.'
          ]
        }
      ]
    }
  },
  b7: {
    so: {
      title: 'Xilligii Dahabiga ahaa ee Sayniska Islaamka',
      subtitle: 'Taariikhda Islaamka',
      desc: 'Sidii culimadii Muslimiinta u hormariyeen aljabarada, indhaha, isbitaallada, xiddigiska, iyo maktabadaha waaweyn.',
      chapters: [
        {
          title: 'Cutubka 1aad: Baytul Xikmah & Maktabadaha',
          paragraphs: [
            'Culimadii Baqdaad, Qaahira, iyo Qurduba waxay dhiseen jaamacado, isbitaallo, iyo maktabado furan iyagoo raacaya amarka Quraanka ee fikirka.'
          ]
        },
        {
          title: 'Cutubka 2aad: Hormuudka Sayniska',
          paragraphs: [
            'Ibnu Al-Haytham wuxuu asaasay sayniska aragga, Al-Khawaarizmi wuxuu qoray aljabarada, Al-Zahrawina qalliinka casriga ah.'
          ]
        }
      ]
    },
    ar: {
      title: 'العصر الذهبي للعلوم الإسلامية',
      subtitle: 'التاريخ العلمي',
      desc: 'كيف أسهم علماء المسلمين في تأسيس الجبر والبصريات والمستشفيات والمراصد والمكتبات الكبرى.',
      chapters: [
        {
          title: 'الفصل الأول: بيت الحكمة ونهضة المكتبات',
          paragraphs: [
            'انطلاقاً من دعوة القرآن للتفكر في السماوات والأرض، أنشأ المسلمون في بغداد وقرطبة والقاهرة مراكز علمية ومستشفيات ومكتبات عامة.'
          ]
        },
        {
          title: 'الفصل الثاني: رواد البصريات والجبر والطب',
          paragraphs: [
            'وضع ابن الهيثم المنهج التجريبي في البصريات، وأسس الخوارزمي علم الجبر والخوارزميات، وأبدع الزهراوي في الطب والجراحة.'
          ]
        }
      ]
    }
  },
  b8: {
    so: {
      title: 'Anshaxa Ganacsiga Xalaasha ah & Daacadnimada',
      subtitle: 'Dhaqaalaha Islaamka',
      desc: 'Miisaanka saxda ah, heshiisyo cadcad, oofinta ballanka, iyo kasbashada risiq barakaysan.',
      chapters: [
        {
          title: 'Cutubka 1aad: Ganacsadaha Runta Badan',
          paragraphs: [
            'Ganacsadaha runta sheega ee aaminka ah wuxuu helaa darajo sare iyo barako aan dhammaanayn ganacsigiisa.'
          ]
        },
        {
          title: 'Cutubka 2aad: Ka Fogaanshaha Ribada & Khiyaamada',
          paragraphs: [
            'Qorista deynta iyo sheegista cilladda alaabtu waxay ilaaliyaan cadaaladda iyo walaaltinimada bulshada.'
          ]
        }
      ]
    },
    ar: {
      title: 'أخلاقيات التجارة الحلال والأمانة',
      subtitle: 'الاقتصاد الإسلامي',
      desc: 'الصدق في البيع والشراء وكتابة العقود والوفاء بالوعود لتحقيق الرزق المبارك.',
      chapters: [
        {
          title: 'الفصل الأول: التاجر الصدوق الأمين',
          paragraphs: [
            'بيان العيوب في السلعة وإيفاء الكيل والميزان يجلب البركة الدائمة في المال والتجارة، ويرفع منزلة التاجر الصادق.'
          ]
        },
        {
          title: 'الفصل الثاني: وضوح العقود والبعد عن الربا',
          paragraphs: [
            'توثيق الحقوق بالكتابة وتجنب الغش والربا يحفظان الحقوق ويزيدان الثقة بين أفراد المجتمع.'
          ]
        }
      ]
    }
  },
  b9: {
    so: {
      title: 'Ramadaanka & Cusboonaysiinta Ruuxda',
      subtitle: 'Cibaadada & Tarbiyadda',
      desc: 'Diyaarinta qalbiga ee soonka, salaadda habeenkii (Qiyaam), akhriska Quraanka, iyo deeqsinimada.',
      chapters: [
        {
          title: 'Cutubka 1aad: Dugsiga Is-xakamaynta',
          paragraphs: [
            'Soonku wuxuu qofka baraa dulqaad, xakamaynta carrabka, iyo naxariista loo muujiyo dadka baahan.'
          ]
        },
        {
          title: 'Cutubka 2aad: Sii Wadidda Wanaagga Ramadaanka Kadib',
          paragraphs: [
            'Calaamadda aqbalidda Ramadaanka waa in la sii wado salaadda, Quraanka, iyo samafalka sanadka oo dhan.'
          ]
        }
      ]
    },
    ar: {
      title: 'رمضان وتجديد الإيمان',
      subtitle: 'العبادة والروحانيات',
      desc: 'تهيئة القلب للصيام وقيام الليل وتدبر القرآن الكريم والعطاء.',
      chapters: [
        {
          title: 'الفصل الأول: مدرسة التقوى وضبط النفس',
          paragraphs: [
            'يربي الصيام في الإنسان قوة الإرادة وحفظ اللسان والشعور بإخوانه المحتاجين في كل مكان.'
          ]
        },
        {
          title: 'الفصل الثاني: الاستمرار بعد رمضان',
          paragraphs: [
            'من علامات قبول الطاعة أن يواصل المسلم القرب من القرآن والصدقة وقيام الليل بعد انتهاء الشهر الكريم.'
          ]
        }
      ]
    }
  },
  b10: {
    so: {
      title: 'Saxaabadii Rasuulka (RC)',
      subtitle: 'Taariikhda Saxaabada',
      desc: 'Geesinimada, deeqsinimada, iyo cibaadada Abuubakar, Cumar, Cusmaan, Cali, Khadiija, iyo Caa’isha (RC).',
      chapters: [
        {
          title: 'Cutubka 1aad: Khadiija & Abuubakar — Tiirarkii Taageerada',
          paragraphs: [
            'Hooyo Khadiija (RC) iyo Abuubakar (RC) waxay naftooda iyo maalkooda u hureen taageeridda Rasuulka Alle (NNKH) bilowgii Islaamka.'
          ]
        },
        {
          title: 'Cutubka 2aad: Caddaaladdii Cumar & Cilmiga Caa’isha',
          paragraphs: [
            'Cumar (RC) wuxuu ahaa tusaalaha hoggaanka caddaaladda, Caa’ishana (RC) waxay ahayd macallimad cilmi badan u gudbisay ummadda.'
          ]
        }
      ]
    },
    ar: {
      title: 'صحابة رسول الله ﷺ',
      subtitle: 'سير الصحابة',
      desc: 'مواقف من شجاعة وكرم وإخلاص أبي بكر وعمر وعثمان وعلي وخديجة وعائشة رضي الله عنهم.',
      chapters: [
        {
          title: 'الفصل الأول: خديجة وأبو بكر — ثبات البدايات',
          paragraphs: [
            'كانت أم المؤمنين خديجة وأبو بكر الصديق رضي الله عنهما سنداً راسخاً للنبي ﷺ بالمال واليقين والنصرة.'
          ]
        },
        {
          title: 'الفصل الثاني: عدل عمر وعلم عائشة رضي الله عنهما',
          paragraphs: [
            'ضرب عمر بن الخطاب مثالاً فريداً في المسؤولية والعدل، ونشرت عائشة رضي الله عنها آلاف الأحاديث والفقه للأمة.'
          ]
        }
      ]
    }
  },
  b11: {
    so: {
      title: 'Ilaha Aqoonta Islaamka ee Geeska Afrika',
      subtitle: 'Dhaxalka Islaamka',
      desc: 'Masaajidda xeebaha, dugsiyada Harar iyo Saylac, iyo qarniyadii cilmi-barashada Soomaaliyeed.',
      chapters: [
        {
          title: 'Cutubka 1aad: Masaajiddii Hore & Xarumihii Cilmiga',
          paragraphs: [
            'Islaamku wuxuu Geeska Afrika soo gaaray bilowgii taariikhda, iyadoo Saylac, Harar, iyo Muqdisho ay noqdeen xarumo xifdinta Quraanka iyo fiqhiga.'
          ]
        },
        {
          title: 'Cutubka 2aad: Dugsiga Quraanka & Ilaalinta Dhaxalka',
          paragraphs: [
            'Looxa iyo dugsiyada Quraanku waxay jiilal badan ku ababiyeen akhris, anshax, iyo jacaylka diinta.'
          ]
        }
      ]
    },
    ar: {
      title: 'منارات العلم الإسلامي في القرن الإفريقي',
      subtitle: 'التراث الإسلامي',
      desc: 'تاريخ المساجد العريقة ومدارس هرر وزيلع ومقديشو وإسهام العلماء في نشر القرآن واللغة.',
      chapters: [
        {
          title: 'الفصل الأول: المساجد الأولى ومراكز العلم',
          paragraphs: [
            'وصل الإسلام إلى القرن الإفريقي في وقت مبكر، فازدهرت حلقات القرآن والفقه والأدب في زيلع وهرر ومقديشو.'
          ]
        },
        {
          title: 'الفصل الثاني: الكتاتيب القرآنية وحفظ التراث',
          paragraphs: [
            'أسهمت المدارس التقليدية والألواح الخشبية في ترسيخ محبة القرآن والأدب والعلم لدى أجيال متعاقبة.'
          ]
        }
      ]
    }
  },
  b12: {
    so: {
      title: 'Warqado Ka Yimid Saxaraha',
      subtitle: 'Suugaan & Milicsi',
      desc: 'Qoraallo milicsi ah oo ku saabsan safarka, marti-soorka Muslimiinta, habeenka xiddigaha, iyo degganaanshaha ruuxda.',
      chapters: [
        {
          title: 'Cutubka 1aad: Maqribka Saxaraha',
          paragraphs: [
            'Fiidkii marka qorraxdu dhacdo, salaadda meel bannaan oo xasilloon waxay qalbiga xasuusisaa weynida iyo dhowaanshaha Alle.'
          ]
        },
        {
          title: 'Cutubka 2aad: Marti-soorku Waa Iimaan',
          paragraphs: [
            'Martigelinta musaafirka oo timir iyo caano diirran lala wadaago waa dhaqan nabawi ah oo sharaf leh.'
          ]
        }
      ]
    },
    ar: {
      title: 'رسائل من الصحراء',
      subtitle: 'أدب وتأملات',
      desc: 'مقالات أدبية حول السفر وكرم الضيافة وسكون الليل تحت النجوم.',
      chapters: [
        {
          title: 'الفصل الأول: غروب الشمس في الفلاة',
          paragraphs: [
            'عند الغروب يقف المسافر للصلاة في سكون الصحراء الواسعة، فيشعر بقرب الله وعظمة خلقه.'
          ]
        },
        {
          title: 'الفصل الثاني: إكرام الضيف من الإيمان',
          paragraphs: [
            'مشاركة التمر واللبن والمأوى مع عابر السبيل تجسّد الكرم النبوي والأخوة الإنسانية.'
          ]
        }
      ]
    }
  },
  b13: {
    so: {
      title: 'Ilaalinta Qalbiga & Carrabka',
      subtitle: 'Akhlaaqda & Tazkiyah',
      desc: 'Ka nadiifinta hadalka xanta iyo carada iyadoo la beerayo hadal dabacsan iyo daacadnimo.',
      chapters: [
        {
          title: 'Cutubka 1aad: Ku Hadal Khayr Ama Aamus',
          paragraphs: [
            'Hal eray oo xun wuxuu dhaawici karaa saaxiibtinimo sanado badan, halka eray wanaagsan uu daweeyo qalbiga.'
          ]
        },
        {
          title: 'Cutubka 2aad: Ka Nadiifinta Qalbiga Xasadka',
          paragraphs: [
            'Marka aad aragto nimco qof kale haysto dheh "Allaahumma Baarik" oo u rajeey walaalkaa khayr.'
          ]
        }
      ]
    },
    ar: {
      title: 'حفظ القلب واللسان',
      subtitle: 'الأخلاق والتزكية',
      desc: 'تطهير اللسان من الغيبة والغضب وتربية القلب على الصدق واللين وسلامة الصدر.',
      chapters: [
        {
          title: 'الفصل الأول: فليقل خيراً أو ليصمت',
          paragraphs: [
            'الكلمة الطيبة صدقة تزرع المودة، أما التسرع في الكلام فقد يورث الندم؛ فزن كلامك قبل أن تنطق به.'
          ]
        },
        {
          title: 'الفصل الثاني: سلامة الصدر من الحسد',
          paragraphs: [
            'تمنَّ لإخوانك الخير، وإذا رأيت نعمة على غيرك فقل «اللهم بارك» ليبقى قلبك نقياً مطمئناً.'
          ]
        }
      ]
    }
  },
  b14: {
    so: {
      title: 'Caadooyinka Subaxda ee Hoggaamiyeyaasha',
      subtitle: 'Horumarinta Nafta',
      desc: 'Ku toosidda Salaadda Subax, qorshaynta cad, iyo dhisidda caadooyin joogto ah.',
      chapters: [
        {
          title: 'Cutubka 1aad: Barakada Aroortii Hore',
          paragraphs: [
            'Nabigu (NNKH) wuxuu ummaddiisa ugu duceeyay barakada aroortii. Ku bilowga Subaxda Salaadda iyo wax-akhrisku wuxuu maalinta ka dhigaa mid wax-soosaar leh.'
          ]
        },
        {
          title: 'Cutubka 2aad: Camalka Joogtada ah',
          paragraphs: [
            'Camalka uu Alle ugu jecel yahay waa kan la joogteeyo xitaa haddii uu yar yahay.'
          ]
        }
      ]
    },
    ar: {
      title: 'عادات الصباح لدى الناجحين',
      subtitle: 'تطوير الذات',
      desc: 'الاستيقاظ لصلاة الفجر، والتخطيط الواضح، وبناء عادات يومية منتظمة ومباركة.',
      chapters: [
        {
          title: 'الفصل الأول: بركة البكور',
          paragraphs: [
            'دعا النبي ﷺ لأمته بالبركة في بكورها، فالبداية المبكرة بالصلاة والقراءة تمنح اليوم كله نشاطاً وإنجازاً.'
          ]
        },
        {
          title: 'الفصل الثاني: أحب الأعمال أدومها',
          paragraphs: [
            'الاستمرار على خطوة يومية ثابتة في القراءة والعمل يثمر نجاحاً عظيماً على المدى الطويل.'
          ]
        }
      ]
    }
  },
  b15: {
    so: {
      title: 'Fanka Fikirka Cad',
      subtitle: 'Caqliga & Xikmadda',
      desc: 'Hubinta xogta, akhriska qoto dheer, iyo ka fogaanshaha go’aamada degdegga ah.',
      chapters: [
        {
          title: 'Cutubka 1aad: Hubi Inta Aadan Faafin',
          paragraphs: [
            'Xikmadda waxay ka bilaabataa hubinta warka (Tabayyun) inta aan la go’aan qaadan ama aan la faafin.'
          ]
        },
        {
          title: 'Cutubka 2aad: Wada-tashiga (Shuuro)',
          paragraphs: [
            'La tasho dadka aaminka ah ee khibradda leh ka hor intaadan qaadin tallaabooyinka waaweyn.'
          ]
        }
      ]
    },
    ar: {
      title: 'فن التفكير الواضح والقرار الرشيد',
      subtitle: 'الحكمة والتدبر',
      desc: 'التثبت من الأخبار، والقراءة العميقة، وتجنب التسرع في الدراسة والقيادة.',
      chapters: [
        {
          title: 'الفصل الأول: التثبت قبل الحكم',
          paragraphs: [
            'تبدأ الحكمة بالتثبت من صحة الأخبار قبل نقلها أو البناء عليها، لحماية المجتمع من الإشاعات وسوء الفهم.'
          ]
        },
        {
          title: 'الفصل الثاني: الشورى مع أهل الخبرة',
          paragraphs: [
            'الاستعانة بالمشورة الصادقة مع ذوي العلم والأمانة تنير الطريق عند اتخاذ القرارات المهمة.'
          ]
        }
      ]
    }
  }
};
