import { Book, ContactMessage, PaymentSubmission } from '../types';
import { FREE_BOOK_TRANSLATIONS } from './freeBookTranslations';

const RAW_BOOKS: Book[] = [
  // ==========================================================
  // 15 FREE ENGLISH ISLAMIC & EDUCATIONAL BOOKS
  // ==========================================================
  {
    id: 'b1',
    title: 'Seeking Knowledge in Islam',
    author: 'Ustadh Tariq Al-Mansoor',
    category: 'Islamic Studies',
    tier: 'FREE',
    desc: 'Why the very first revelation commanded "Read!" and how sincere learning elevates heart and mind.',
    editionNumber: 'Ed. 01',
    readingTime: '18 min read',
    languages: ['en'],
    coverImage: '/src/assets/images/islamic_mosque_courtyard_1797586832079.jpg',
    coverPalette: {
      bg: '#F4EFE4',
      accent: '#0B5345',
      ink: '#0B1020',
      muted: '#5B6478',
      motif: 'rubelhizb'
    },
    chapters: [
      {
        title: 'Chapter 1: Iqra — The First Command',
        paragraphs: [
          'The first word revealed to Prophet Muhammad (peace be upon him) in the cave of Hira was "Iqra" — Read! In Islamic tradition, learning is never divorced from faith; seeking beneficial knowledge with sincere intention is an act of worship.',
          'When a believer opens a book to understand creation, strengthen family character, or serve the community better, every quiet minute of study carries blessing and purpose.'
        ]
      },
      {
        title: 'Chapter 2: Humility of the Student',
        paragraphs: [
          'True scholarship begins with adab—respect for teachers, patience with difficult pages, and humility before what we have yet to learn. Classical scholars traveled across continents for a single verified hadith.',
          'Guard your morning hours for reading, keep notes beside your book, and always ask Allah for beneficial knowledge (ilman nafi‘an).'
        ]
      },
      {
        title: 'Chapter 3: Putting Knowledge Into Action',
        paragraphs: [
          'Knowledge bears fruit when it softens speech, deepens honesty in business, and inspires generosity toward neighbors.'
        ]
      }
    ]
  },
  {
    id: 'b2',
    title: 'Seerah: Lessons From Makkah & Madinah',
    author: 'Dr. Bilal Suleiman',
    category: 'Prophetic Biography',
    tier: 'FREE',
    desc: 'Timeless lessons in patience, brotherhood, and community building from the life of the Prophet (ﷺ).',
    editionNumber: 'Ed. 02',
    readingTime: '24 min read',
    languages: ['en'],
    coverImage: '/src/assets/images/islamic_prophet_character_1797586830217.jpg',
    coverPalette: {
      bg: '#102A24',
      accent: '#D4AF37',
      ink: '#FAF8F5',
      muted: '#B8D0C8',
      motif: 'dome'
    },
    chapters: [
      {
        title: 'Chapter 1: Trustworthiness Before Prophethood',
        paragraphs: [
          'Long before the first revelation, the people of Makkah knew Muhammad ibn Abdullah as Al-Sadiq Al-Amin—the Truthful and the Trustworthy. Even those who opposed his message still entrusted their valuables to his safekeeping.',
          'Character builds credibility long before words are spoken.'
        ]
      },
      {
        title: 'Chapter 2: Steadfastness Under Trial',
        paragraphs: [
          'Through thirteen years in Makkah, the early Muslims endured hardship with patience, prayer, and mutual support. Rather than responding to cruelty with bitterness, the Prophet (ﷺ) taught forgiveness and perseverance.'
        ]
      },
      {
        title: 'Chapter 3: Building the Community of Madinah',
        paragraphs: [
          'Upon arriving in Madinah, his first priorities were establishing the mosque, uniting the Muhajirun and Ansar in brotherhood, and drafting a charter of civic justice for all residents.'
        ]
      }
    ]
  },
  {
    id: 'b3',
    title: 'Stories of the Prophets',
    author: 'Amina Hassan',
    category: 'Quranic Heritage',
    tier: 'FREE',
    desc: 'Inspiring narratives of Prophet Nuh, Ibrahim, Musa, Yusuf, and Isa (peace be upon them all).',
    editionNumber: 'Ed. 03',
    readingTime: '22 min read',
    languages: ['en'],
    coverPalette: {
      bg: '#FAF3E7',
      accent: '#0B5345',
      ink: '#1C1917',
      muted: '#6B5E53',
      motif: 'mihrab'
    },
    chapters: [
      {
        title: 'Chapter 1: Tawakkul of Prophet Ibrahim',
        paragraphs: [
          'From questioning idols under starlit skies to building the foundations of the Ka‘bah with his son Ismail, Prophet Ibrahim (peace be upon him) exemplified unwavering trust in Allah.',
          'Every trial became a bridge toward deeper certainty and gratitude.'
        ]
      },
      {
        title: 'Chapter 2: Patience of Prophet Yusuf',
        paragraphs: [
          'Betrayed by envy, sold into servitude, and unjustly imprisoned, Prophet Yusuf (peace be upon him) refused bitterness. When entrusted with leadership years later, he forgave his brothers with noble grace.'
        ]
      },
      {
        title: 'Chapter 3: One Message Across Generations',
        paragraphs: [
          'Every messenger called humanity to the same timeless anchor: worship Allah alone, speak truth, uphold mercy, and care for the vulnerable.'
        ]
      }
    ]
  },
  {
    id: 'b4',
    title: 'The Power of Sabr & Shukr',
    author: 'Imam Yusuf Ibrahim',
    category: 'Spirituality',
    tier: 'FREE',
    desc: 'Finding peace of heart through steadfast patience in hardship and gratitude in blessing.',
    editionNumber: 'Ed. 04',
    readingTime: '17 min read',
    languages: ['en'],
    coverPalette: {
      bg: '#0D2B24',
      accent: '#E6C36A',
      ink: '#FFFFFF',
      muted: '#B6D2C9',
      motif: 'rubelhizb'
    },
    chapters: [
      {
        title: 'Chapter 1: The Two Wings of the Believer',
        paragraphs: [
          'The Prophet (ﷺ) remarked on the wonder of the believer’s affair: if ease reaches them, they are grateful (Shukr), and that is good for them; if hardship reaches them, they are patient (Sabr), and that is good for them.',
          'Patience is not passive resignation; it is dignified steadiness anchored in trust.'
        ]
      },
      {
        title: 'Chapter 2: Practicing Daily Gratitude',
        paragraphs: [
          'Begin each morning by thanking Allah for health, faith, family, and a peaceful breath. Gratitude transforms ordinary mornings into recognized blessings.'
        ]
      },
      {
        title: 'Chapter 3: Calm in Every Season',
        paragraphs: [
          'Remember the Quranic promise: truly, with hardship comes ease. Never lose hope in the mercy of your Lord.'
        ]
      }
    ]
  },
  {
    id: 'b5',
    title: 'Daily Adhkar & Heart Reflection',
    author: 'Halima Warsame',
    category: 'Worship & Dhikr',
    tier: 'FREE',
    desc: 'Morning and evening remembrances from the Quran and Sunnah for tranquility and protection.',
    editionNumber: 'Ed. 05',
    readingTime: '16 min read',
    languages: ['en'],
    coverImage: '/src/assets/images/islamic_advice_lantern_1797586828697.jpg',
    coverPalette: {
      bg: '#0F2537',
      accent: '#F4C95D',
      ink: '#FFFFFF',
      muted: '#CBD5E1',
      motif: 'crescent'
    },
    chapters: [
      {
        title: 'Chapter 1: Fortress of the Morning',
        paragraphs: [
          'Before rushing into daily responsibilities, spend five unhurried minutes after Fajr reciting Ayat al-Kursi, the three Quls, and words of praise and protection.',
          'Dhikr steadies the heart just as water refreshes dry earth.'
        ]
      },
      {
        title: 'Chapter 2: Remembrance in Ordinary Moments',
        paragraphs: [
          'Saying Bismillah before work, Alhamdulillah after meals, and Astaghfirullah in quiet walks turns every hour of the day into mindful devotion.'
        ]
      },
      {
        title: 'Chapter 3: Peaceful Sleep',
        paragraphs: [
          'Close your evening with forgiveness in your heart toward others and sincere du‘a for family and the Ummah.'
        ]
      }
    ]
  },
  {
    id: 'b6',
    title: 'Honoring Parents & Family Ties',
    author: 'Ustadh Omar Farah',
    category: 'Family & Ethics',
    tier: 'FREE',
    desc: 'Birr al-Walidayn, kindness at home, and nurturing loving, faith-centered households.',
    editionNumber: 'Ed. 06',
    readingTime: '19 min read',
    languages: ['en'],
    coverPalette: {
      bg: '#F7F1E5',
      accent: '#8B4513',
      ink: '#1C1917',
      muted: '#6B5E53',
      motif: 'mashrabiya'
    },
    chapters: [
      {
        title: 'Chapter 1: Lowering the Wing of Mercy',
        paragraphs: [
          'Right after commanding the worship of Allah alone, the Quran instructs kindness to parents—speaking gently, serving them cheerfully, and praying for them throughout their lives.',
          'Even a single soft phone call or thoughtful visit brings immense barakah into one’s home and livelihood.'
        ]
      },
      {
        title: 'Chapter 2: Gentleness Inside the Home',
        paragraphs: [
          'The best believers are those who are kindest to their families. Patience, listening, and shared meals strengthen love across generations.'
        ]
      },
      {
        title: 'Chapter 3: Upholding Ties of Kinship',
        paragraphs: [
          'Maintaining Silat al-Rahim—checking on aunts, uncles, elders, and siblings—brings blessing into lifespan and sustenance.'
        ]
      }
    ]
  },
  {
    id: 'b7',
    title: 'Golden Age of Islamic Science',
    author: 'Prof. Samir Al-Haddad',
    category: 'Islamic History',
    tier: 'FREE',
    desc: 'How Muslim scholars pioneered optics, algebra, hospitals, astronomy, and grand libraries.',
    editionNumber: 'Ed. 07',
    readingTime: '23 min read',
    languages: ['en'],
    coverImage: '/src/assets/images/vip_cover_arabic_scholars_1797586347573.jpg',
    coverPalette: {
      bg: '#0E2450',
      accent: '#D4A373',
      ink: '#FFFFFF',
      muted: '#CBD5E1',
      motif: 'rubelhizb'
    },
    chapters: [
      {
        title: 'Chapter 1: House of Wisdom & Observatories',
        paragraphs: [
          'Inspired by the Quranic call to reflect upon the heavens and earth, scholars in Baghdad, Cairo, Cordoba, and Samarkand built observatories, hospitals, and public libraries open to seekers from every background.'
        ]
      },
      {
        title: 'Chapter 2: Pioneers of Optics & Algebra',
        paragraphs: [
          'Ibn al-Haytham formulated experimental optics, Al-Khwarizmi laid the foundations of algebra and algorithms, and Al-Zahrawi authored surgical encyclopedias studied for centuries.'
        ]
      },
      {
        title: 'Chapter 3: Reclaiming Curiosity',
        paragraphs: [
          'Faith and scientific inquiry walk hand in hand whenever we study creation with awe and rigor.'
        ]
      }
    ]
  },
  {
    id: 'b8',
    title: 'Ethics of Halal Trade & Honesty',
    author: 'Sheikh Abdirahman Duale',
    category: 'Islamic Finance',
    tier: 'FREE',
    desc: 'Fair weights, transparent contracts, fulfilling promises, and earning blessed livelihood (Barakah).',
    editionNumber: 'Ed. 08',
    readingTime: '20 min read',
    languages: ['en'],
    coverPalette: {
      bg: '#163029',
      accent: '#E9C46A',
      ink: '#FFFFFF',
      muted: '#C6D8CC',
      motif: 'dome'
    },
    chapters: [
      {
        title: 'Chapter 1: The Honest Merchant',
        paragraphs: [
          'A truthful, trustworthy merchant is promised high honor in the company of the righteous. Disclosing defects honestly and honoring exact measures brings lasting barakah to one’s earnings.'
        ]
      },
      {
        title: 'Chapter 2: Clear Agreements & Avoiding Riba',
        paragraphs: [
          'Islam encourages putting debts and partnerships in writing so clarity protects friendships. Avoiding interest and deceptive sales keeps commerce fair for both buyer and seller.'
        ]
      },
      {
        title: 'Chapter 3: Charity Protects Wealth',
        paragraphs: [
          'Zakah and voluntary Sadaqah never decrease wealth; rather, they purify earnings and invite abundance.'
        ]
      }
    ]
  },
  {
    id: 'b9',
    title: 'Ramadan & Spiritual Renewal',
    author: 'Dr. Nadia Rahman',
    category: 'Worship & Spirituality',
    tier: 'FREE',
    desc: 'Preparing the heart for fasting, night prayer (Qiyam), Quran reflection, and generosity.',
    editionNumber: 'Ed. 09',
    readingTime: '18 min read',
    languages: ['en'],
    coverPalette: {
      bg: '#0E2038',
      accent: '#F4C95D',
      ink: '#FFFFFF',
      muted: '#CBD5E1',
      motif: 'crescent'
    },
    chapters: [
      {
        title: 'Chapter 1: School of Self-Discipline',
        paragraphs: [
          'Fasting teaches mastery over appetite and speech alike. When a believer refrains from lawful food and drink from dawn to sunset for Allah’s sake, willpower grows stronger in every area of life.'
        ]
      },
      {
        title: 'Chapter 2: Living With the Quran',
        paragraphs: [
          'Read even a small daily portion slowly with translation and reflection, letting verses illuminate your prayer and daily choices.'
        ]
      },
      {
        title: 'Chapter 3: Carrying Ramadan Into the Year',
        paragraphs: [
          'The true sign of an accepted Ramadan is continuing kindness, prayer, and generosity long after Eid.'
        ]
      }
    ]
  },
  {
    id: 'b10',
    title: 'Companions Around the Messenger',
    author: 'Khadija Farah',
    category: 'Islamic History',
    tier: 'FREE',
    desc: 'Courage, generosity, and devotion from Abu Bakr, Umar, Uthman, Ali, Khadija, and Aisha (RA).',
    editionNumber: 'Ed. 10',
    readingTime: '23 min read',
    languages: ['en'],
    coverImage: '/src/assets/images/islamic_100_hadith_1797586829227.jpg',
    coverPalette: {
      bg: '#182B49',
      accent: '#E0A96D',
      ink: '#FFFFFF',
      muted: '#CBD5E1',
      motif: 'mihrab'
    },
    chapters: [
      {
        title: 'Chapter 1: Khadija & Abu Bakr — Pillars of Support',
        paragraphs: [
          'When revelation first came, Khadija bint Khuwaylid (may Allah be pleased with her) comforted the Prophet (ﷺ) with unwavering certainty, while Abu Bakr (RA) dedicated his wealth to freeing oppressed believers.'
        ]
      },
      {
        title: 'Chapter 2: Justice of Umar & Scholarship of Aisha',
        paragraphs: [
          'Umar ibn al-Khattab (RA) exemplified accountable leadership, walking nights to inspect families in need, while Aisha (RA) taught thousands of narrations and legal insights.'
        ]
      },
      {
        title: 'Chapter 3: Stars to Follow',
        paragraphs: [
          'Their stories remind us that ordinary men and women achieve greatness through sincerity and courage.'
        ]
      }
    ]
  },
  {
    id: 'b11',
    title: 'Voices of Horn of Africa Scholarship',
    author: 'Halima Warsame',
    category: 'Islamic Heritage',
    tier: 'FREE',
    desc: 'Coastal mosques, Harar and Zeila scholarly traditions, and centuries of Somali Islamic learning.',
    editionNumber: 'Ed. 11',
    readingTime: '21 min read',
    languages: ['en'],
    coverImage: '/src/assets/images/art_horn_acacia_1797586617038.jpg',
    coverPalette: {
      bg: '#142B3B',
      accent: '#E9C46A',
      ink: '#FFFFFF',
      muted: '#CBD5E1',
      motif: 'dome'
    },
    chapters: [
      {
        title: 'Chapter 1: Early Mosques & Coastal Centers',
        paragraphs: [
          'Islam reached the Horn of Africa in its earliest years, leaving historic mosques in Zeila, Mogadishu, and Harar where Quran memorization, fiqh, and poetry flourished side by side.'
        ]
      },
      {
        title: 'Chapter 2: The Dugsi & Scholarly Hospitality',
        paragraphs: [
          'Generations of teachers nurtured young students in wooden tablets (loox), discipline, and reverence for the Quran—building resilient communities of faith and literacy.'
        ]
      },
      {
        title: 'Chapter 3: Preserving Our Heritage',
        paragraphs: [
          'Digital libraries like Taste Reading bring this noble legacy to readers everywhere.'
        ]
      }
    ]
  },
  {
    id: 'b12',
    title: 'Letters from the Desert',
    author: 'Yusuf Ibrahim',
    category: 'Literature',
    tier: 'FREE',
    desc: 'Reflective essays on travel, Muslim hospitality, starlit nights, and spiritual stillness.',
    editionNumber: 'Ed. 12',
    readingTime: '20 min read',
    languages: ['en'],
    coverImage: '/src/assets/images/art_desert_letters_1797586616300.jpg',
    coverPalette: {
      bg: '#3B2322',
      accent: '#F4A261',
      ink: '#FFF8F0',
      muted: '#E2C9B8',
      motif: 'crescent'
    },
    chapters: [
      {
        title: 'Chapter 1: Maghrib Over the Dunes',
        paragraphs: [
          'At dusk, travelers pause facing Makkah as cool desert air settles over the sand. Prayer in open stillness reminds the soul how close Allah is everywhere on earth.'
        ]
      },
      {
        title: 'Chapter 2: Hospitality as Faith',
        paragraphs: [
          'Sharing dates, warm milk, and shelter with a passing traveler reflects prophetic generosity.'
        ]
      },
      {
        title: 'Chapter 3: Light Carried Within',
        paragraphs: [
          'Wherever a believer travels, faith and good manners make every road welcoming.'
        ]
      }
    ]
  },
  {
    id: 'b13',
    title: 'Guarding the Heart & Tongue',
    author: 'Dr. Marcus Vance',
    category: 'Character & Tazkiyah',
    tier: 'FREE',
    desc: 'Purifying speech from backbiting and anger while cultivating gentleness and sincerity.',
    editionNumber: 'Ed. 13',
    readingTime: '17 min read',
    languages: ['en'],
    coverPalette: {
      bg: '#1A2D28',
      accent: '#A7C957',
      ink: '#FFFFFF',
      muted: '#C6D8CC',
      motif: 'botanical'
    },
    chapters: [
      {
        title: 'Chapter 1: Speak Good or Remain Silent',
        paragraphs: [
          'A single careless word can wound a friendship for years, while a gentle, truthful word brings healing and reward. Pause before speaking: is it true, is it necessary, and is it kind?'
        ]
      },
      {
        title: 'Chapter 2: Cleaning the Heart From Envy',
        paragraphs: [
          'Wish for your brother or sister what you wish for yourself. When you see blessing in someone else’s life, say "Allahumma barik" and turn gratitude inward.'
        ]
      },
      {
        title: 'Chapter 3: Peace Begins With Self-Accountability',
        paragraphs: [
          'True strength is controlling anger at the moment of provocation.'
        ]
      }
    ]
  },
  {
    id: 'b14',
    title: 'Morning Habits of Leaders',
    author: 'Amina Hassan',
    category: 'Personal Growth',
    tier: 'FREE',
    desc: 'Waking for Fajr, planning with clarity, and building disciplined habits that honor your goals.',
    editionNumber: 'Ed. 14',
    readingTime: '16 min read',
    languages: ['en'],
    coverPalette: {
      bg: '#F8EFE2',
      accent: '#D96B27',
      ink: '#1C1917',
      muted: '#6B5E53',
      motif: 'sun'
    },
    chapters: [
      {
        title: 'Chapter 1: Blessings of the Early Morning',
        paragraphs: [
          'The Prophet (ﷺ) prayed: "O Allah, bless my Ummah in its early mornings." Starting the day with Fajr prayer, quiet study, and clear priorities sets a steady rhythm for every hour that follows.'
        ]
      },
      {
        title: 'Chapter 2: Three Meaningful Priorities',
        paragraphs: [
          'Focus on finishing three consequential tasks rather than chasing twenty minor distractions.'
        ]
      },
      {
        title: 'Chapter 3: Beloved Deeds Are Consistent',
        paragraphs: [
          'The deeds most beloved to Allah are those done consistently, even if small.'
        ]
      }
    ]
  },
  {
    id: 'b15',
    title: 'The Art of Clear Thinking',
    author: 'Julian Brooks',
    category: 'Mind & Craft',
    tier: 'FREE',
    desc: 'Reflective judgment, deep reading, and avoiding rash decisions in study and leadership.',
    editionNumber: 'Ed. 15',
    readingTime: '18 min read',
    languages: ['en'],
    coverImage: '/src/assets/images/free_cover_featured_library_1797586347503.jpg',
    coverPalette: {
      bg: '#EFE9DD',
      accent: '#0038A8',
      ink: '#0B1020',
      muted: '#5B6478',
      motif: 'rubelhizb'
    },
    chapters: [
      {
        title: 'Chapter 1: Verify Before You Repeat',
        paragraphs: [
          'Good judgment begins with verifying news before acting or sharing it. Slow, deliberate analysis protects communities from rumors and misunderstandings.'
        ]
      },
      {
        title: 'Chapter 2: Reading Deeply',
        paragraphs: [
          'Set aside twenty quiet minutes each day with a book and a notebook to sharpen vocabulary and reflection.'
        ]
      },
      {
        title: 'Chapter 3: Wisdom Through Consultation',
        paragraphs: [
          'Seek counsel (Shura) from trustworthy, experienced people before major decisions.'
        ]
      }
    ]
  },

  // ==========================================================
  // 5 VIP ISLAMIC MULTILINGUAL BOOKS (English · Af-Soomaali · العربية)
  // ==========================================================
  {
    id: 'b16',
    title: '40 Hadith of Imam An-Nawawi',
    author: 'Imam Yahya ibn Sharaf An-Nawawi',
    category: 'Hadith Studies',
    tier: 'VIP',
    desc: 'Foundational 40 Hadith collection with clear commentary in English, Af-Soomaali, and Arabic.',
    editionNumber: 'VIP 01',
    readingTime: '35 min read',
    languages: ['en', 'so', 'ar'],
    coverImage: '/src/assets/images/islamic_40_hadith_1797586829244.jpg',
    coverPalette: {
      bg: '#092B22',
      accent: '#E6B85C',
      ink: '#FFFFFF',
      muted: '#B6D2C9',
      motif: 'rubelhizb'
    },
    chapters: [
      {
        title: 'Chapter 1: Actions Are By Intentions',
        paragraphs: [
          'Hadith 1 — Umar ibn al-Khattab (RA) narrated that the Messenger of Allah (ﷺ) said: "Verily, actions are judged by intentions, and every person shall have only what they intended."'
        ]
      }
    ],
    translations: {
      en: {
        title: '40 Hadith of Imam An-Nawawi',
        subtitle: 'Foundational Prophetic Narrations & Commentary',
        desc: 'Essential prophetic teachings on intention, faith, mercy, halal living, and sincere character.',
        chapters: [
          {
            title: 'Hadith 1–2: Intention & The Pillars of Faith',
            paragraphs: [
              'Hadith 1 (Intentions): Umar ibn al-Khattab (RA) reported that the Messenger of Allah (ﷺ) said: "Actions are only by intentions, and every person shall only have what they intended." Purifying one’s intention turns everyday work, learning, and family care into worship.',
              'Hadith 2 (Islam, Iman & Ihsan): Jibril (peace be upon him) asked the Prophet (ﷺ) about Islam (the five pillars), Iman (belief in Allah, His angels, books, messengers, the Last Day, and divine decree), and Ihsan ("to worship Allah as though you see Him, and if you cannot see Him, know that He sees you").'
            ]
          },
          {
            title: 'Hadith 7, 13 & 15: Sincerity, Love & Good Speech',
            paragraphs: [
              'Hadith 7 (Sincerity): The Prophet (ﷺ) said: "The religion is sincere advice (Nasihah)—to Allah, His Book, His Messenger, the leaders of the Muslims, and their general folk."',
              'Hadith 13 & 15: "None of you truly believes until he loves for his brother what he loves for himself." And "Whoever believes in Allah and the Last Day should speak good or remain silent, and honor his neighbor and guest."'
            ]
          },
          {
            title: 'Hadith 18 & 34: Taqwa & Good Character',
            paragraphs: [
              'Hadith 18: "Have Taqwa of Allah wherever you are, follow a bad deed with a good deed to erase it, and treat people with noble character."',
              'Studying and memorizing the 40 Hadith anchors a Muslim’s daily conduct in prophetic wisdom.'
            ]
          }
        ]
      },
      so: {
        title: 'Afartanka Xadiis ee Imaam Nawawi',
        subtitle: 'Xadiisyada Aasaaska u ah Diinta & Sharaxaadooda',
        desc: 'Xulasho qoto dheer oo ka mid ah Afartanka Xadiis ee Imaam Nawawi oo ku saabsan niyadda, iimaanka, naxariista, iyo akhlaaqda.',
        chapters: [
          {
            title: 'Xadiiska 1aad & 2aad: Niyadda, Islaamka, Iimaanka & Ixsaanka',
            paragraphs: [
              'Xadiiska 1aad (Niyadda): Cumar bin Khadaab (RC) wuxuu weriyey in Rasuulka Alle (NNKH) yiri: "Acmaashu waxay ku xiran yihiin niyadda, qof kastana wuxuu leeyahay wixii uu niyaystay." Niyad saafi ah waxay shaqadaada iyo waxbarashadaada u rogi kartaa cibaado.',
              'Xadiiska 2aad (Xadiiskii Jibriil): Nabi Muxammad (NNKH) wuxuu sharxay tiirarka Islaamka, tiirarka Iimaanka, iyo Ixsaanka oo ah "inaad Alle u caabuddo sidii adigoo arka, haddii aadan arkaynna uu isagu ku arko."'
            ]
          },
          {
            title: 'Xadiiska 7aad, 13aad & 15aad: Nasteexada, Jacaylka & Hadalka Wanaagsan',
            paragraphs: [
              'Xadiiska 7aad: Rasuulku (NNKH) wuxuu yiri: "Diintu waa nasteexo—Alle, Kitaabkiisa, Rasuulkiisa, hoggaamiyeyaasha Muslimiinta, iyo guud ahaan bulshada."',
              'Xadiiska 13aad & 15aad: "Midkiin iimaankiisu ma dhammaystirmo ilaa uu walaalkiis la jeclaado waxa uu naftiisa la jecel yahay." Sidoo kale: "Qofkii rumeeya Alle iyo Maalinta Aakhiro ha ku hadlo kheyr ama ha aamuso, deriskiisana ha sharfo."'
            ]
          },
          {
            title: 'Xadiiska 18aad: Alle-ka-cabsiga iyo Dhaqanka Suubban',
            paragraphs: [
              '"Alle ka cabso meel kasta oo aad joogto, xumaantana ku xiji wanaag tirtira, dadkana kula dhaqan akhlaaq wanaagsan."',
              'Barashada Afartanka Xadiis waxay qofka Muslimka ah u tahay tilmaame nololeed oo maalinle ah.'
            ]
          }
        ]
      },
      ar: {
        title: 'الأربعون النووية — مختارات وشروح',
        subtitle: 'جوامع الكلم النبوي في أصول الدين والأخلاق',
        desc: 'دراسة ميسّرة لأهم أحاديث الأربعين النووية في الإخلاص والإحسان والنصيحة وحسن الخلق.',
        chapters: [
          {
            title: 'الحديث الأول والثاني: النية وأركان الدين',
            paragraphs: [
              'الحديث الأول: عن عمر بن الخطاب رضي الله عنه قال: سمعت رسول الله ﷺ يقول: «إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى». فالنية الصادقة تحول العلم والعمل والبر إلى عبادة يُؤجر عليها المسلم.',
              'الحديث الثاني: حديث جبريل عليه السلام في بيان الإسلام والإيمان والإحسان: «أن تعبد الله كأنك تراه، فإن لم تكن تراه فإنه يراك».'
            ]
          },
          {
            title: 'الأحاديث السابع والثالث عشر والخامس عشر: النصيحة والمحبة',
            paragraphs: [
              'الحديث السابع: قال ﷺ: «الدين النصيحة»، قلنا: لمن؟ قال: «لله ولكتابه ولرسوله ولأئمة المسلمين وعامتهم».',
              'الحديث الثالث عشر والخامس عشر: «لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه»، و«من كان يؤمن بالله واليوم الآخر فليقل خيراً أو ليصمت، وليكرم جاره وضيفه».'
            ]
          },
          {
            title: 'الحديث الثامن عشر: التقوى وحسن الخلق',
            paragraphs: [
              '«اتق الله حيثما كنت، وأتبع السيئة الحسنة تمحها، وخالق الناس بخلق حسن».',
              'تبقى الأربعون النووية من أعظم المتون التي تُنير قلب القارئ وتُقوّم سلوكه في الدنيا والآخرة.'
            ]
          }
        ]
      }
    }
  },
  {
    id: 'b17',
    title: 'Islamic Advice & Spiritual Wisdom',
    author: 'Sheikh Yusuf Al-Qadimi',
    category: 'Islamic Advice',
    tier: 'VIP',
    desc: 'Sincere Nasihah for youth, families, and seekers of Allah’s closeness (English · Somali · Arabic).',
    editionNumber: 'VIP 02',
    readingTime: '28 min read',
    languages: ['en', 'so', 'ar'],
    coverImage: '/src/assets/images/islamic_advice_lantern_1797586828697.jpg',
    coverPalette: {
      bg: '#0D2234',
      accent: '#E6B85C',
      ink: '#FFFFFF',
      muted: '#B8CBD9',
      motif: 'crescent'
    },
    chapters: [
      {
        title: 'Chapter 1: Guard Your Prayer',
        paragraphs: [
          'The five daily prayers are the anchor of a peaceful life. Guard their times and never trade serenity for distraction.'
        ]
      }
    ],
    translations: {
      en: {
        title: 'Islamic Advice & Spiritual Wisdom',
        subtitle: 'Heartfelt Nasihah for Faith, Youth, and Daily Life',
        desc: 'Practical Islamic counsel on guarding Salah, choosing righteous company, and protecting the heart.',
        chapters: [
          {
            title: 'Chapter 1: Protect Your Five Daily Prayers',
            paragraphs: [
              'My dear brother and sister: the greatest gift you can protect each day is your Salah. When prayer is established calmly on time, anxiety softens and daily decisions become clearer.',
              'Never delay prayer out of busyness; remember that the One you stand before holds the success of all your plans.'
            ]
          },
          {
            title: 'Chapter 2: Choose Righteous Companions',
            paragraphs: [
              'A person follows the way of their close friends. Surround yourself with companions who remind you of Allah when you forget, encourage honesty when you feel tested, and honor your parents and reputation.',
              'Good companionship is like the fragrance seller—being near them brings nothing but goodness.'
            ]
          },
          {
            title: 'Chapter 3: Keep Repentance & Hope Alive',
            paragraphs: [
              'Whenever you slip, return immediately with Istighfar. Allah’s mercy is wider than every mistake, and sincere repentance renews the heart.'
            ]
          }
        ]
      },
      so: {
        title: 'Wano iyo Nasteexo Islaami ah',
        subtitle: 'Talooyin Qalbiga Taabanaya oo Ku Saabsan Iimaanka & Nolosha',
        desc: 'Wano ku saabsan ilaalinta salaadda, xulashada saaxiibbada wanaagsan, iyo dhowrsanaanta qalbiga.',
        chapters: [
          {
            title: 'Cutubka 1aad: Ilaali Shantaada Salaadood',
            paragraphs: [
              'Walaalkayga iyo walaashayda Muslimka ahaw: waxa ugu qiimaha badan ee aad maalin walba ilaalin karto waa salaaddaada. Marka aad salaadda waqtigeeda ku tukato xasillooni, welwelku wuu yaraadaa, arrimahaaguna way kuu fududaadaan.',
              'Shaqo iyo mashquul dartood salaadda ha u dib dhigin; xasuuso in Alle yahay kan gacanta ku haya guusha qorshahaaga oo dhan.'
            ]
          },
          {
            title: 'Cutubka 2aad: Xulo Saaxiibbo Saalix ah',
            paragraphs: [
              'Qofku wuxuu ku daydaa diinta iyo dhaqanka saaxiibkiis. La saaxiib dad ku xasuusiya Alle marka aad illowdo, kugu dhiirrigeliya runta, kuuna ilaaliya sharaftaada.',
              'Saaxiibka wanaagsan wuxuu la mid yahay iibiyaha catarka—udgoon mooyee wax kale kama heshid.'
            ]
          },
          {
            title: 'Cutubka 3aad: Albaabka Toobaddu Wuu Furan Yahay',
            paragraphs: [
              'Mar kasta oo aad gef gasho, si degdeg ah ugu noqo Alle adigoo istiqfaar badan leh. Naxariista Alle way ka ballaaran tahay dembi kasta.'
            ]
          }
        ]
      },
      ar: {
        title: 'النصيحة والموعظة الإسلامية',
        subtitle: 'وصايا إيمانية في الصلاة والصحبة الصالحة وتزكية القلب',
        desc: 'نصائح إسلامية صادقة حول المحافظة على الصلاة واختيار الرفقة الصالحة وتجديد التوبة.',
        chapters: [
          {
            title: 'الفصل الأول: حافظ على صلاتك في وقتها',
            paragraphs: [
              'أخي الكريم وأختي الكريمة: أعظم ما تحفظه في يومك هو صلاتك. فإذا أقمت الصلاة بخشوع وفي وقتها، سكنت نفسك وبارك الله في رزقك وسعيك.',
              'لا تؤخر الصلاة بحجة الانشغال، فإن الذي تقف بين يديه هو الذي بيده التوفيق كله.'
            ]
          },
          {
            title: 'الفصل الثاني: اختر الصحبة الصالحة',
            paragraphs: [
              'المرء على دين خليله. اجعل حولك من يذكّرك بالله إذا نسيت، ويعينك على البر والصدق إذا ضعفت، ويحفظ غيبتك.',
              'الجليس الصالح كحامل المسك؛ لا ينالك منه إلا الخير والطيب.'
            ]
          },
          {
            title: 'الفصل الثالث: لا تقنط من رحمة الله',
            paragraphs: [
              'كلما أخطأت فبادر بالاستغفار والتوبة الصادقة، فإن باب الله مفتوح ورحمته وسعت كل شيء.'
            ]
          }
        ]
      }
    }
  },
  {
    id: 'b18',
    title: '100 Hadith for Daily Life',
    author: 'Dr. Ibrahim Al-Ansari',
    category: 'Hadith Treasury',
    tier: 'VIP',
    desc: 'Curated treasury of 100 concise authentic hadiths on character, worship, family, and charity (EN · SO · AR).',
    editionNumber: 'VIP 03',
    readingTime: '40 min read',
    languages: ['en', 'so', 'ar'],
    coverImage: '/src/assets/images/islamic_100_hadith_1797586829227.jpg',
    coverPalette: {
      bg: '#132442',
      accent: '#E0A96D',
      ink: '#FFFFFF',
      muted: '#CBD5E1',
      motif: 'mihrab'
    },
    chapters: [
      {
        title: 'Chapter 1: Golden Prophetic Maxims',
        paragraphs: [
          'Concise prophetic sayings that illuminate daily manners, kindness, charity, and remembrance.'
        ]
      }
    ],
    translations: {
      en: {
        title: '100 Hadith for Daily Life',
        subtitle: 'A Curated Treasury of Prophetic Wisdom',
        desc: 'Memorable short hadiths organized around character, charity, family kindness, and knowledge.',
        chapters: [
          {
            title: 'Section 1 (Hadiths 1–33): Faith, Character & Speech',
            paragraphs: [
              '1. "The best among you are those who have the best manners and character." 2. "Smiling in the face of your brother is an act of charity." 3. "A gentle word is charity."',
              '4. "Cleanliness is half of faith." 5. "The strong person is not the one who overpowers others, but the one who controls himself in anger." 6. "Show mercy to those on earth, and the One above the heavens will show mercy to you."'
            ]
          },
          {
            title: 'Section 2 (Hadiths 34–66): Family, Neighbors & Charity',
            paragraphs: [
              '34. "Paradise lies beneath the feet of mothers." 35. "He is not a believer whose stomach is filled while his neighbor goes hungry." 36. "Charity never decreases wealth."',
              '37. "Whoever removes a hardship from a believer in this world, Allah will remove a hardship from him on the Day of Resurrection." 38. "Give gifts to one another, for gifts foster love."'
            ]
          },
          {
            title: 'Section 3 (Hadiths 67–100): Knowledge, Prayer & Legacy',
            paragraphs: [
              '67. "Whoever treads a path in search of knowledge, Allah makes easy for him the path to Paradise." 68. "Two words are light on the tongue, heavy on the scale: SubhanAllahi wa bihamdihi, SubhanAllahil-Azim."',
              '100. "When a person passes away, their deeds end except for three: ongoing charity (Sadaqah Jariyah), beneficial knowledge, or a righteous child who prays for them."'
            ]
          }
        ]
      },
      so: {
        title: 'Boqolka Xadiis ee Nolol Maalmeedka',
        subtitle: 'Xulasho Kooban oo Xadiisyo Saxiix ah (1–100)',
        desc: 'Xadiisyo kooban oo fudud oo ku saabsan akhlaaqda, sadaqada, deriska, iyo raadinta cilmiga.',
        chapters: [
          {
            title: 'Qaybta 1aad (Xadiisyada 1–33): Iimaanka, Akhlaaqda & Hadalka',
            paragraphs: [
              '1. "Kuwiinna ugu khayr badan waa kuwa ugu akhlaaqda wanaagsan." 2. "Inaad walaalkaa u dhoolla-caddayso waa sadaqo." 3. "Hadalka wanaagsan waa sadaqo."',
              '4. "Nadaafaddu waa barka iimaanka." 5. "Qofka xoogga leh ma aha kan dadka legda, balse waa kan naftiisa celiya marka uu caroodo." 6. "U naxariista kuwa dhulka jooga, waxaa idiin naxariisan doona Allaha samada sarreeya."'
            ]
          },
          {
            title: 'Qaybta 2aad (Xadiisyada 34–66): Qoyska, Deriska & Sadaqada',
            paragraphs: [
              '34. "Jannadu waxay ku jirtaa cagaha hooyada hoostooda." 35. "Mu’min dhab ah ma aha kan dherga iyadoo deriskiisu gaajaysan yahay." 36. "Sadaqadu ma yarayso maalka."',
              '37. "Qofkii mu’min ka feyda dhib aduunyo, Alle wuxuu ka feydaa dhib Maalinta Qiyaame." 38. "Hadiyadaha is-siiya si aad isku jeclaataan."'
            ]
          },
          {
            title: 'Qaybta 3aad (Xadiisyada 67–100): Cilmiga, Dikriga & Dhaxalka Waara',
            paragraphs: [
              '67. "Qofkii qaada waddo uu cilmi ku doonayo, Alle wuxuu u fududeeyaa waddada Jannada." 68. "Laba eray ayaa carrabka u fudud, miisaankana ku culus: Subxaanallaahi wa bixamdihii, Subxaanallaahil Cadiim."',
              '100. "Marka qofku dhinto camalkiisu wuu go’aa saddex mooyee: sadaqo socota, cilmi la manaafacaadsado, ama ubad saalix ah oo u duceeya."'
            ]
          }
        ]
      },
      ar: {
        title: 'مئة حديث نبوي في الأخلاق والعمل',
        subtitle: 'مختارات قصيرة للحفظ والتدبر والعمل اليومي',
        desc: 'باقة من الأحاديث النبوية الجامعة في حسن الخلق والبر والصدقة وطلب العلم.',
        chapters: [
          {
            title: 'القسم الأول (الأحاديث ١–٣٣): الإيمان وحسن الخلق',
            paragraphs: [
              '١. «إن من خياركم أحسنكم أخلاقاً». ٢. «تبسمك في وجه أخيك لك صدقة». ٣. «الكلمة الطيبة صدقة».',
              '٤. «الطهور شطر الإيمان». ٥. «ليس الشديد بالصرعة، إنما الشديد الذي يملك نفسه عند الغضب». ٦. «ارحموا من في الأرض يرحمكم من في السماء».'
            ]
          },
          {
            title: 'القسم الثاني (الأحاديث ٣٤–٦٦): الأسرة والجار والصدقة',
            paragraphs: [
              '٣٤. «الجنة تحت أقدام الأمهات». ٣٥. «ليس المؤمن الذي يشبع وجاره جائع إلى جنبه». ٣٦. «ما نقصت صدقة من مال».',
              '٣٧. «من نفّس عن مؤمن كربة من كرب الدنيا نفّس الله عنه كربة من كرب يوم القيامة». ٣٨. «تهادوا تحابوا».'
            ]
          },
          {
            title: 'القسم الثالث (الأحاديث ٦٧–١٠٠): العلم والذكر والأثر الباقي',
            paragraphs: [
              '٦٧. «من سلك طريقاً يلتمس فيه علماً سهّل الله له به طريقاً إلى الجنة». ٦٨. «كلمتان خفيفتان على اللسان ثقيلتان في الميزان: سبحان الله وبحمده، سبحان الله العظيم».',
              '١٠٠. «إذا مات ابن آدم انقطع عمله إلا من ثلاث: صدقة جارية، أو علم يُنتفع به، أو ولد صالح يدعو له».'
            ]
          }
        ]
      }
    }
  },
  {
    id: 'b19',
    title: 'The Value of Time (Qiimaha Wakhtiga)',
    author: 'Khaliil Muhumed Abdulahi',
    category: 'Time & Purpose',
    tier: 'VIP',
    desc: 'Inspiring Islamic reflections on guarding time, youth, and accountability (English · Somali · Arabic).',
    editionNumber: 'VIP 04',
    readingTime: '30 min read',
    languages: ['en', 'so', 'ar'],
    coverImage: '/assets/aistudio/WhatsApp_Image_2026-12-18_at_12.37.28_PM_04130a65.jpeg',
    coverPalette: {
      bg: '#0B1020',
      accent: '#F47B00',
      ink: '#FFFFFF',
      muted: '#CBD5E1',
      motif: 'crescent'
    },
    chapters: [
      {
        title: 'Chapter 1: By Time (Surah Al-Asr)',
        paragraphs: [
          'Allah swears by time in Surah Al-Asr because every breath is capital that can never be refunded.'
        ]
      }
    ],
    translations: {
      en: {
        title: 'The Value of Time',
        subtitle: 'Qiimaha Wakhtiga — Living With Purpose & Accountability',
        desc: 'How Islam honors time, why youth is a priceless trust, and practical habits to stop wasting hours.',
        chapters: [
          {
            title: 'Chapter 1: The Quranic Oath by Time',
            paragraphs: [
              'In Surah Al-Asr, Allah swears by time: "By time, indeed humanity is in loss—except those who have faith, do righteous deeds, and advise each other to truth and patience." Every passing hour is part of our life itself.',
              'Hassan al-Basri wisely reminded us: "O son of Adam, you are nothing but a number of days; whenever a day passes, a part of you has departed."'
            ]
          },
          {
            title: 'Chapter 2: Five Treasures Before Five',
            paragraphs: [
              'The Prophet (ﷺ) advised: "Take benefit of five before five: your youth before your old age, your health before your sickness, your wealth before your poverty, your free time before your preoccupation, and your life before your death."',
              'Young students and builders who guard their evenings and mornings accomplish in five years what distracted peers postpone for twenty.'
            ]
          },
          {
            title: 'Chapter 3: Auditing Your Daily Hours',
            paragraphs: [
              'Schedule your five prayers first, dedicate focused blocks to study and honest work, limit aimless scrolling, and end each night grateful for hours well spent.'
            ]
          }
        ]
      },
      so: {
        title: 'Qiimaha Wakhtiga',
        subtitle: 'Mas’uuliyadda Nolosha & Ka Faa’iidaysiga Dhallinyaranimada',
        desc: 'Casharro muhiim ah oo ku saabsan sida Islaamku u weyneeyo wakhtiga, ilaalinta dhallinyaranimada, iyo ka fogaanshaha dayaca.',
        chapters: [
          {
            title: 'Cutubka 1aad: Dhaarta Alle ee Suuradda Al-Casri',
            paragraphs: [
              'Alle wuxuu ku dhaartay wakhtiga Suuradda Al-Casri: "Wakhtiga ayaan ku dhaartaye, dadku khasaaro ayuu ku sugan yahay, marka laga reebo kuwa iimaanka leh, camalka wanaagsan fala, isuna dardaarma xaqa iyo samirka."',
              'Imaam Xasan Al-Basri wuxuu yiri: "Ibnu Aadamow, adigu waxaad tahay maalmo kooban; maalin kasta oo tagtana qayb noloshaada ka mid ah ayaa tagtay."'
            ]
          },
          {
            title: 'Cutubka 2aad: Shan Ka Faa’iidayso Shan Ka Hor',
            paragraphs: [
              'Rasuulka Alle (NNKH) wuxuu inoo dardaarmay: "Ka faa’iidayso shan ka hor shan: dhallinyaranimadaada inta aadan gaboobin, caafimaadkaaga inta aadan jirran, hodontinimadaada inta aadan sabool noqon, firaaqadaada inta aadan mashquulin, iyo noloshaada inta aadan dhiman."',
              'Ardayga iyo dhallinyarada maamula wakhtigooda waxay gaaraan horumar aanay gaarin kuwa wakhtiga ku lumiya madadaalo aan faa’iido lahayn.'
            ]
          },
          {
            title: 'Cutubka 3aad: Jadwalka Maalinta Barakaysan',
            paragraphs: [
              'Maalintaada ku bilow Salaadda Subax, qor saddex hawlood oo muhiim ah, yaree waqtiga baraha bulshada, habeenkiina naftaada la xisaabtan.'
            ]
          }
        ]
      },
      ar: {
        title: 'قيمة الوقت في حياة المسلم',
        subtitle: 'أمانة العمر واغتنام الشباب والعمل النافع',
        desc: 'تأملات إيمانية وعملية في عظمة الوقت في القرآن والسنة وكيف يحفظ المسلم ساعات عمره.',
        chapters: [
          {
            title: 'الفصل الأول: قسم الله تعالى بالعصر',
            paragraphs: [
              'أقسم الله سبحانه وتعالى بالزمن في سورة العصر: ﴿وَالْعَصْرِ * إِنَّ الْإِنسَانَ لَفِي خُسْرٍ * إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ﴾.',
              'وقال الحسن البصري رحمه الله: «يا ابن آدم، إنما أنت أيام، كلما ذهب يوم ذهب بعضك».'
            ]
          },
          {
            title: 'الفصل الثاني: اغتنم خمساً قبل خمس',
            paragraphs: [
              'أوصانا النبي ﷺ بقوله: «اغتنم خمساً قبل خمس: شبابك قبل هرمك، وصحتك قبل سقمك، وغناك قبل فقرك، وفراغك قبل شغلك، وحياتك قبل موتك».',
              'فمن حفظ ساعاته في طلب العلم والعبادة والإتقان بارك الله له في عمره وأثره.'
            ]
          },
          {
            title: 'الفصل الثالث: كيف تنظم يومك ببركة؟',
            paragraphs: [
              'ابدأ يومك بصلاة الفجر، وحدد أولوياتك بوضوح، وابتعد عن مضيّعات الوقت، وحاسب نفسك قبل النوم.'
            ]
          }
        ]
      }
    }
  },
  {
    id: 'b20',
    title: 'The Behaviour of Prophet Muhammad (ﷺ)',
    author: 'Qadi Iyad & Shaykh Al-Mubarakpuri',
    category: 'Shama’il & Seerah',
    tier: 'VIP',
    desc: 'Mercy, honesty, humility, and noble manners of the Messenger of Allah (ﷺ) in English, Somali & Arabic.',
    editionNumber: 'VIP 05',
    readingTime: '34 min read',
    languages: ['en', 'so', 'ar'],
    coverImage: '/src/assets/images/islamic_prophet_character_1797586830217.jpg',
    coverPalette: {
      bg: '#0E2E26',
      accent: '#E6B85C',
      ink: '#FFFFFF',
      muted: '#B8D4CC',
      motif: 'dome'
    },
    chapters: [
      {
        title: 'Chapter 1: A Mercy to All Worlds',
        paragraphs: [
          'His character was the living Quran—filled with gentleness, forgiveness, humility, and compassion.'
        ]
      }
    ],
    translations: {
      en: {
        title: 'The Behaviour of Prophet Muhammad (ﷺ)',
        subtitle: 'His Noble Character, Mercy, Humility & Manners',
        desc: 'Discover how Prophet Muhammad (ﷺ) treated family, neighbors, children, enemies, and creation.',
        chapters: [
          {
            title: 'Chapter 1: His Character Was the Quran',
            paragraphs: [
              'When Aisha (may Allah be pleased with her) was asked to describe the character of the Messenger of Allah (ﷺ), she answered simply: "His character was the Quran." He lived every command of mercy, justice, truthfulness, and patience.',
              'Allah Himself praised him in the Quran: "And indeed, you are of a great moral character."'
            ]
          },
          {
            title: 'Chapter 2: Gentleness, Humility & Forgiveness',
            paragraphs: [
              'Anas ibn Malik (RA) served the Prophet (ﷺ) for ten years and testified: "He never once said to me ‘Uff,’ nor did he ever ask why I did something or why I did not do something."',
              'He mended his own sandals, helped with household chores, greeted children warmly, and forgave those who harmed him when he entered Makkah victorious.'
            ]
          },
          {
            title: 'Chapter 3: Following His Sunnah Today',
            paragraphs: [
              'Every Muslim honors the Prophet (ﷺ) not only by sending salutations upon him (Salawat), but by reflecting his honesty, smiling warmth, and kindness in our homes and neighborhoods.'
            ]
          }
        ]
      },
      so: {
        title: 'Dhaqanka iyo Akhlaaqda Suubban ee Nabi Muxammad (NNKH)',
        subtitle: 'Naxariista, Runta, Is-dhuldhigga & La-dhaqanka Bulshada',
        desc: 'Baro sida Nabi Muxammad (NNKH) ula dhaqmi jiray qoyskiisa, carruurta, deriska, iyo guud ahaan uunka.',
        chapters: [
          {
            title: 'Cutubka 1aad: Akhlaaqdiisu Waxay Ahayd Quraanka',
            paragraphs: [
              'Mar la weydiiyay Hooyo Caa’isha (RC) akhlaaqdii Rasuulka Alle (NNKH), waxay ku jawaabtay: "Akhlaaqdiisu waxay ahayd Quraanka." Wuxuu si dhab ah ugu dhaqmi jiray naxariista, caddaaladda, iyo runta.',
              'Alle qudhiisa ayaa ku ammaanay Quraanka: "Waxaad ku sugan tahay akhlaaq aad u weyn."'
            ]
          },
          {
            title: 'Cutubka 2aad: Naxariista, Is-dhuldhigga & Cafiska',
            paragraphs: [
              'Anas bin Maalik (RC) oo toban sano u adeegayay Nabiga (NNKH) wuxuu yiri: "Maalin keliya iima oran ‘Uf’, iimana oran maxaad waxaas u samaysay ama u samayn weyday."',
              'Wuxuu tolan jiray kabihiisa, qoyskiisa ayuu la shaqayn jiray, carruurta ayuu salaami jiray, wuxuuna cafiyay dadkii dhibay maalintii Furashada Makkah.'
            ]
          },
          {
            title: 'Cutubka 3aad: Ku Dayashada Sunnada Suubban',
            paragraphs: [
              'Jacaylka dhabta ah ee Nabiga (NNKH) waxaa lagu muujiyaa salliga faraha badan iyo inaan ku dayanno daacadnimadiisa, dhoolla-caddayntiisa, iyo naxariistiisa.'
            ]
          }
        ]
      },
      ar: {
        title: 'شمائل وأخلاق النبي محمد ﷺ',
        subtitle: 'الرحمة المهداة والتواضع والصدق في السيرة النبوية',
        desc: 'قبسات من هديه ﷺ في التعامل مع أهله وجيرانه والأطفال والناس أجمعين.',
        chapters: [
          {
            title: 'الفصل الأول: كان خُلقه القرآن',
            paragraphs: [
              'سُئلت أم المؤمنين عائشة رضي الله عنها عن خلق رسول الله ﷺ فقالت: «كان خُلقه القرآن». فقد تجسدت في سيرته معاني الرحمة والصدق والعدل والحلم.',
              'وقد أثنى الله عليه في كتابه العزيز بقوله: ﴿وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ﴾.'
            ]
          },
          {
            title: 'الفصل الثاني: التواضع والرفق والعفو',
            paragraphs: [
              'خدم أنس بن مالك رضي الله عنه النبي ﷺ عشر سنوات فقال: «ما قال لي أفٍّ قط، وما قال لشيء صنعته لم صنعته، ولا لشيء لم أفعله لم لم تفعله».',
              'كان يخصف نعله، ويكون في مهنة أهله، ويسلم على الصبيان، وعفا عند فتح مكة عمن آذوه قائلاً: «اذهبوا فأنتم الطلقاء».'
            ]
          },
          {
            title: 'الفصل الثالث: الاقتداء بسنته ﷺ',
            paragraphs: [
              'من أصدق علامات محبة النبي ﷺ الإكثار من الصلاة عليه، والتحلي بأخلاقه من أمانة ولين جانب ورحمة بالخلق.'
            ]
          }
        ]
      }
    }
  }
];

export const BOOKS: Book[] = RAW_BOOKS.map((book) => {
  if (book.translations) return book;
  const freeTr = FREE_BOOK_TRANSLATIONS[book.id];
  if (!freeTr) return book;
  return {
    ...book,
    languages: ['en', 'so', 'ar'],
    translations: {
      en: {
        title: book.title,
        subtitle: book.category,
        desc: book.desc,
        chapters: book.chapters
      },
      so: freeTr.so,
      ar: freeTr.ar
    }
  };
});

export const INITIAL_PAYMENTS: PaymentSubmission[] = [
  {
    id: 'pay-1',
    user: 'Amina Reader',
    email: 'reader@tastereading.com',
    ref: 'TXN-98451230',
    amount: '250 ETB',
    status: 'pending',
    submittedAt: 'Today, 10:15 AM'
  }
];

export const INITIAL_MESSAGES: ContactMessage[] = [
  {
    id: 'm-1',
    name: 'Omar Farah',
    email: 'omar@example.com',
    subject: 'Islamic Library Request',
    message: 'JazakAllahu khayran for adding 40 Hadith, 100 Hadith, and Qiimaha Wakhtiga!',
    submittedAt: 'Today, 09:40 AM'
  }
];
