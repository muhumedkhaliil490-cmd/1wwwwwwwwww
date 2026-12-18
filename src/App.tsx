import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Phone,
  MessageCircle,
  Search,
  LogOut,
  Volume2,
  VolumeX
} from 'lucide-react';
import {
  BOOKS,
  INITIAL_MESSAGES,
  INITIAL_PAYMENTS
} from './data/books';
import {
  Book,
  BookLanguage,
  ContactMessage,
  NavPage,
  PaymentSubmission,
  ToastState,
  UserSession
} from './types';
import { LoginScreen } from './components/LoginScreen';
import { BookCard } from './components/BookCard';
import { BookReaderModal } from './components/BookReaderModal';
import { ManagerOffice } from './components/ManagerOffice';
import { CeoOfficeCard } from './components/CeoOfficeCard';
import { HomeHero } from './components/HomeHero';
import { OrangeSticker } from './components/OrangeSticker';
import { UI_STRINGS } from './i18n';
import {
  isSoundEnabled,
  playSound,
  setSoundEnabled,
  SoundEffectType
} from './utils/soundEffects';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserSession>({
    name: 'Reader',
    email: 'reader@tastereading.com',
    role: 'user',
    isVip: false
  });
  const [approvedVipEmails, setApprovedVipEmails] = useState<string[]>([]);

  const [activePage, setActivePage] = useState<NavPage>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [tierFilter, setTierFilter] = useState<'ALL' | 'FREE' | 'VIP'>('ALL');
  const [preferredLanguage, setPreferredLanguage] =
    useState<BookLanguage>('en');
  const [readerBook, setReaderBook] = useState<Book | null>(null);

  const [payments, setPayments] = useState<PaymentSubmission[]>(INITIAL_PAYMENTS);
  const [messages, setMessages] = useState<ContactMessage[]>(INITIAL_MESSAGES);

  const [paymentRef, setPaymentRef] = useState('');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());

  const [toast, setToast] = useState<ToastState>({
    message: '',
    isError: false,
    visible: false
  });
  const toastTimerRef = useRef<number | null>(null);

  const handleToggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      setSoundEnabled(next);
      return next;
    });
  }, []);

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest(
        'button, a, [role="button"], input[type="checkbox"]'
      ) as HTMLElement | null;
      if (!interactive) return;
      const mode = interactive.getAttribute('data-sound');
      if (mode === 'none') return;
      const validTypes: SoundEffectType[] = [
        'drop',
        'ripple',
        'bubble',
        'page',
        'chime',
        'locked'
      ];
      const soundType =
        mode && validTypes.includes(mode as SoundEffectType)
          ? (mode as SoundEffectType)
          : 'drop';
      playSound(soundType);
    };

    document.addEventListener('click', handleGlobalClick, true);
    return () => document.removeEventListener('click', handleGlobalClick, true);
  }, []);

  const showToast = useCallback((message: string, isError = false) => {
    setToast({ message, isError, visible: true });
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleAuthenticated = (email: string) => {
    const lowerEmail = email.toLowerCase();
    const isAdmin =
      lowerEmail.includes('admin') ||
      lowerEmail.includes('khaliil') ||
      lowerEmail.includes('khalil');
    const isVip = isAdmin || approvedVipEmails.includes(lowerEmail);

    setCurrentUser({
      name: isAdmin ? 'Khalil Muhumed Abdulahi' : email.split('@')[0],
      email,
      role: isAdmin ? 'admin' : 'user',
      isVip
    });
    setActivePage('home');
    setTierFilter('ALL');
    setIsAuthenticated(true);
    playSound('chime');
  };

  const handleSignOut = () => {
    playSound('ripple');
    setIsAuthenticated(false);
    setActivePage('home');
    setReaderBook(null);
    showToast('Signed out');
  };

  const navigateTo = (page: NavPage) => {
    playSound('ripple');
    setActivePage(page);
    if (page === 'free') setTierFilter('FREE');
    else if (page === 'vip') setTierFilter('VIP');
    else if (page === 'library' || page === 'home') setTierFilter('ALL');
  };

  const handleOpenBook = (book: Book) => {
    if (book.tier === 'VIP' && !currentUser.isVip) {
      playSound('locked');
      setActivePage('vip');
      setTierFilter('VIP');
      showToast(
        'VIP membership required. Submit a payment reference for manager approval.',
        true
      );
      return;
    }
    playSound('page');
    setReaderBook(book);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = paymentRef.trim();
    if (!trimmed) return;

    const newPayment: PaymentSubmission = {
      id: `pay-${Date.now()}`,
      user: currentUser.name,
      email: currentUser.email,
      ref: trimmed,
      amount: '250 ETB',
      status: 'pending',
      submittedAt: 'Just now'
    };
    setPayments((prev) => [newPayment, ...prev]);
    setPaymentRef('');
    playSound('chime');
    showToast('Payment submitted for manager verification.');
  };

  const handleApprovePayment = (paymentId: string) => {
    const target = payments.find((p) => p.id === paymentId);
    if (!target) return;

    setPayments((prev) =>
      prev.map((p) => (p.id === paymentId ? { ...p, status: 'approved' } : p))
    );
    const targetEmail = target.email.toLowerCase();
    setApprovedVipEmails((prev) =>
      prev.includes(targetEmail) ? prev : [...prev, targetEmail]
    );
    if (currentUser.email.toLowerCase() === targetEmail) {
      setCurrentUser((prev) => ({ ...prev, isVip: true }));
    }
    playSound('chime');
    showToast('Payment approved and VIP activated.');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newMsg: ContactMessage = {
      id: `m-${Date.now()}`,
      name: contactForm.name.trim(),
      email: contactForm.email.trim(),
      subject: contactForm.subject.trim() || 'Support',
      message: contactForm.message.trim(),
      submittedAt: 'Just now'
    };
    setMessages((prev) => [newMsg, ...prev]);
    setContactForm({ name: '', email: '', subject: '', message: '' });
    playSound('chime');
    showToast('Message submitted to Manager Office.');
  };

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BOOKS.filter((b) => {
      if (tierFilter !== 'ALL' && b.tier !== tierFilter) return false;
      if (!q) return true;
      const matchesBase =
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q);
      const matchesTranslations = b.translations
        ? Object.values(b.translations).some(
            (tr) =>
              tr.title.toLowerCase().includes(q) ||
              tr.desc.toLowerCase().includes(q)
          )
        : false;
      return matchesBase || matchesTranslations;
    });
  }, [searchQuery, tierFilter]);

  const t = UI_STRINGS[preferredLanguage];
  const isRtl = preferredLanguage === 'ar';

  const navItems: { id: NavPage; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'library', label: t.nav.library },
    { id: 'free', label: t.nav.free },
    { id: 'vip', label: t.nav.vip },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
    { id: 'admin', label: t.nav.admin }
  ];

  const isCatalogView =
    activePage === 'home' ||
    activePage === 'library' ||
    activePage === 'free' ||
    activePage === 'vip';

  return (
    <div className="relative min-h-screen flex flex-col text-[#0B1020] bg-[linear-gradient(160deg,#D2E3FA_0%,#BBD3F6_52%,#A6C4F2_100%)]">
      {/* Clearly Visible Taste Reading Logo Background Layer */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            'url("/assets/aistudio/WhatsApp_Image_2026-12-18_at_11.55.28_AM_81d21588.jpeg")',
          backgroundRepeat: 'repeat',
          backgroundSize: '260px auto',
          mixBlendMode: 'multiply',
          opacity: 0.18
        }}
      />
      {/* Part 1: Interactive Login Screen with Robot Mascot & Fingerprint Auth */}
      <LoginScreen
        isVisible={!isAuthenticated}
        onAuthenticated={handleAuthenticated}
        onToast={showToast}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
      />

      {/* Part 2: Taste Reading Digital Library */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-6">
        <div className="max-w-6xl mx-auto h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Logo */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            aria-label="Taste Reading Home"
            className="flex items-center whitespace-nowrap shrink-0 cursor-pointer"
          >
            <img
              src="/assets/aistudio/WhatsApp_Image_2026-12-18_at_11.55.28_AM_81d21588.jpeg"
              alt="Taste Reading"
              referrerPolicy="no-referrer"
              className="h-9 w-auto object-contain"
            />
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Taste Reading Navigation"
            className="hidden md:flex items-center gap-6 overflow-x-auto"
          >
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-sound="none"
                  onClick={() => navigateTo(item.id)}
                  className={`py-5 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#0038A8] border-[#F47B00]'
                      : 'text-slate-600 border-transparent hover:text-[#0038A8]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Sound Toggle, Quick Language Toggle, User & Sign Out */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              data-sound="none"
              onClick={handleToggleSound}
              aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
              title={soundOn ? 'Sound On' : 'Muted'}
              className={`p-2 rounded-lg border transition-colors cursor-pointer shrink-0 ${
                soundOn
                  ? 'border-blue-200 bg-blue-50 text-[#0038A8] hover:bg-blue-100'
                  : 'border-slate-200 bg-slate-50 text-slate-400 hover:text-slate-600'
              }`}
            >
              {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>

            <div
              role="group"
              aria-label="Global language switcher"
              className="inline-flex items-center gap-0.5 p-0.5 rounded-lg border border-slate-200 bg-slate-50"
            >
              {(
                [
                  { id: 'en', short: 'EN' },
                  { id: 'so', short: 'SO' },
                  { id: 'ar', short: 'عربي' }
                ] as const
              ).map((lang) => (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => setPreferredLanguage(lang.id)}
                  className={`px-2 py-1 rounded-md text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    preferredLanguage === lang.id
                      ? 'bg-[#0038A8] text-white'
                      : 'text-slate-600 hover:text-[#0038A8]'
                  }`}
                >
                  {lang.short}
                </button>
              ))}
            </div>

            <span className="hidden lg:inline text-xs font-medium text-slate-600 truncate max-w-[140px]">
              {currentUser.name}
              {currentUser.isVip ? ' · VIP' : ''}
            </span>
            <button
              type="button"
              data-sound="none"
              onClick={handleSignOut}
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-[#0B1020] hover:border-[#0038A8] hover:text-[#0038A8] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <LogOut size={13} />
              <span>{t.signOut}</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <nav
          aria-label="Mobile Navigation"
          className="flex md:hidden items-center gap-4 overflow-x-auto pb-2.5 border-t border-slate-100 pt-2"
        >
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-sound="none"
                onClick={() => navigateTo(item.id)}
                className={`text-xs font-semibold whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#0038A8] border-[#F47B00]'
                    : 'text-slate-600 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-6 pt-8 pb-16 flex-1">
        {/* About Page */}
        {activePage === 'about' && (
          <div className="space-y-6 max-w-5xl mx-auto">
            <section
              dir={isRtl ? 'rtl' : 'ltr'}
              className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-[#F47B00]">
                {t.about.eyebrow}
              </p>
              <h1
                className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1020] mt-2 text-balance"
                style={{ fontFamily: isRtl ? "'Amiri', serif" : undefined }}
              >
                {t.about.title}
              </h1>
              <p
                className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl"
                style={{
                  fontFamily: isRtl ? "'Amiri', serif" : undefined,
                  fontSize: isRtl ? '18px' : undefined
                }}
              >
                {t.about.body}
              </p>

              <div className="grid sm:grid-cols-3 gap-6 mt-8 pt-8 border-t border-slate-200">
                <div>
                  <div className="font-mono-tabular text-2xl font-bold text-[#0038A8]">
                    {t.about.freeTitle}
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {t.about.freeDesc}
                  </p>
                </div>
                <div>
                  <div className="font-mono-tabular text-2xl font-bold text-[#F47B00]">
                    {t.about.vipTitle}
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {t.about.vipDesc}
                  </p>
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#0B1020]">
                    {t.about.stewardTitle}
                  </div>
                  <p className="text-xs text-[#0038A8] font-medium mt-1 leading-relaxed">
                    {t.about.stewardDesc}
                  </p>
                </div>
              </div>
            </section>

            <CeoOfficeCard language={preferredLanguage} onToast={showToast} />
          </div>
        )}

        {/* Contact Page */}
        {activePage === 'contact' && (
          <div className="space-y-6 max-w-5xl mx-auto">
            <CeoOfficeCard language={preferredLanguage} onToast={showToast} />

            <section
              dir={isRtl ? 'rtl' : 'ltr'}
              className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-[#F47B00]">
                {t.contact.eyebrow}
              </p>
              <h1
                className="font-display text-3xl font-semibold text-[#0B1020] mt-2"
                style={{ fontFamily: isRtl ? "'Amiri', serif" : undefined }}
              >
                {t.contact.title}
              </h1>
              <p className="text-sm text-slate-600 mt-2">
                {t.contact.managerLine}
              </p>

              <div className="flex flex-wrap gap-3 mt-5">
                <a
                  href="https://wa.me/251915049444?text=I%20need%20more%20information%20about%20Taste%20Reading"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#0038A8] hover:bg-[#F47B00] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle size={15} />
                  <span>{t.contact.whatsappBtn}</span>
                </a>
                <a
                  href="tel:+251915049444"
                  className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:border-[#0038A8] hover:text-[#0038A8] text-[#0B1020] text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <Phone size={15} />
                  <span>{t.contact.callBtn}</span>
                </a>
              </div>

              <form
                onSubmit={handleContactSubmit}
                className="mt-8 pt-8 border-t border-slate-200 grid gap-3.5 max-w-xl"
              >
                <input
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) =>
                    setContactForm((prev) => ({
                      ...prev,
                      name: e.target.value
                    }))
                  }
                  placeholder={t.contact.namePlaceholder}
                  className="h-11 px-3.5 rounded-xl border border-slate-300 bg-[#FAF8F5] text-sm text-[#0B1020] outline-none focus:border-[#0038A8] focus:bg-white transition-colors"
                />
                <input
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) =>
                    setContactForm((prev) => ({
                      ...prev,
                      email: e.target.value
                    }))
                  }
                  placeholder={t.contact.emailPlaceholder}
                  className="h-11 px-3.5 rounded-xl border border-slate-300 bg-[#FAF8F5] text-sm text-[#0B1020] outline-none focus:border-[#0038A8] focus:bg-white transition-colors"
                />
                <input
                  type="text"
                  value={contactForm.subject}
                  onChange={(e) =>
                    setContactForm((prev) => ({
                      ...prev,
                      subject: e.target.value
                    }))
                  }
                  placeholder={t.contact.subjectPlaceholder}
                  className="h-11 px-3.5 rounded-xl border border-slate-300 bg-[#FAF8F5] text-sm text-[#0B1020] outline-none focus:border-[#0038A8] focus:bg-white transition-colors"
                />
                <textarea
                  rows={4}
                  required
                  value={contactForm.message}
                  onChange={(e) =>
                    setContactForm((prev) => ({
                      ...prev,
                      message: e.target.value
                    }))
                  }
                  placeholder={t.contact.messagePlaceholder}
                  className="p-3.5 rounded-xl border border-slate-300 bg-[#FAF8F5] text-sm text-[#0B1020] outline-none focus:border-[#0038A8] focus:bg-white transition-colors resize-y"
                />
                <div>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#0038A8] hover:bg-[#F47B00] text-white text-xs font-semibold tracking-wide transition-colors cursor-pointer"
                  >
                    {t.contact.sendBtn}
                  </button>
                </div>
              </form>
            </section>
          </div>
        )}

        {/* Manager Office Page */}
        {activePage === 'admin' && (
          <ManagerOffice
            language={preferredLanguage}
            books={BOOKS}
            payments={payments}
            messages={messages}
            isAdmin={currentUser.role === 'admin'}
            onApprovePayment={handleApprovePayment}
            onToast={showToast}
            onGoToVip={() => navigateTo('vip')}
          />
        )}

        {/* Home & Catalog Views */}
        {isCatalogView && (
          <>
            {activePage === 'home' && (
              <HomeHero
                language={preferredLanguage}
                onNavigate={navigateTo}
                onOpenFeaturedBook={() => {
                  const featured = BOOKS.find((b) => b.id === 'b19');
                  if (featured) handleOpenBook(featured);
                }}
              />
            )}

            {/* VIP Membership Verification Banner */}
            {activePage === 'vip' && !currentUser.isVip && (
              <section
                dir={isRtl ? 'rtl' : 'ltr'}
                className="bg-white border border-[#F47B00]/40 rounded-2xl p-6 mb-7"
              >
                <h2 className="font-display text-xl font-semibold text-[#0B1020]">
                  {t.vipBanner.title}
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  {t.vipBanner.subtitle}
                </p>
                <form
                  onSubmit={handlePaymentSubmit}
                  className="flex flex-wrap gap-3 mt-4"
                >
                  <input
                    type="text"
                    required
                    value={paymentRef}
                    onChange={(e) => setPaymentRef(e.target.value)}
                    placeholder={t.vipBanner.placeholder}
                    className="h-11 px-3.5 rounded-xl border border-slate-300 bg-[#FAF8F5] text-sm text-[#0B1020] flex-1 min-w-[220px] outline-none focus:border-[#0038A8] focus:bg-white font-mono-tabular"
                  />
                  <button
                    type="submit"
                    className="h-11 px-5 rounded-xl bg-[#0038A8] hover:bg-[#F47B00] text-white text-xs font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {t.vipBanner.submit}
                  </button>
                </form>
              </section>
            )}

            {/* Search, Language & Filter Toolbar */}
            <div className="flex flex-col lg:flex-row gap-3 mb-6">
              <div className="relative flex-1" dir={isRtl ? 'rtl' : 'ltr'}>
                <Search
                  size={16}
                  className={`absolute top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none ${
                    isRtl ? 'right-3.5' : 'left-3.5'
                  }`}
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.toolbar.searchPlaceholder}
                  aria-label="Search books"
                  className={`w-full h-11 rounded-xl border border-slate-300 bg-white text-sm text-[#0B1020] placeholder-slate-400 outline-none focus:border-[#0038A8] ${
                    isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'
                  }`}
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Library Language Switcher */}
                <div
                  role="group"
                  aria-label="Library language preference"
                  className="inline-flex items-center gap-1 p-1 h-11 rounded-xl border border-slate-300 bg-white"
                >
                  {(
                    [
                      { id: 'en', label: 'English' },
                      { id: 'so', label: 'Af-Soomaali' },
                      { id: 'ar', label: 'العربية' }
                    ] as const
                  ).map((lang) => (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() => setPreferredLanguage(lang.id)}
                      className={`px-3 h-full rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        preferredLanguage === lang.id
                          ? 'bg-[#0038A8] text-white'
                          : 'text-slate-600 hover:text-[#0B1020]'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>

                <select
                  value={tierFilter}
                  onChange={(e) => {
                    playSound('drop');
                    setTierFilter(e.target.value as 'ALL' | 'FREE' | 'VIP');
                  }}
                  aria-label="Filter by book tier"
                  className="h-11 px-3.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-[#0B1020] outline-none focus:border-[#0038A8] cursor-pointer"
                >
                  <option value="ALL">{t.toolbar.filterAll}</option>
                  <option value="FREE">{t.toolbar.filterFree}</option>
                  <option value="VIP">{t.toolbar.filterVip}</option>
                </select>
              </div>
            </div>

            {/* Book Grid */}
            {filteredBooks.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500 text-sm">
                {t.toolbar.emptySearch}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredBooks.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    isUserVip={currentUser.isVip}
                    preferredLanguage={preferredLanguage}
                    onOpen={handleOpenBook}
                  />
                ))}
              </div>
            )}

            {/* CEO & Manager Office Spotlight on Home */}
            {activePage === 'home' && (
              <div className="mt-10">
                <CeoOfficeCard language={preferredLanguage} onToast={showToast} />
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer
        dir={isRtl ? 'rtl' : 'ltr'}
        className="relative z-10 bg-[#0038A8] text-white font-bold py-7 px-6 text-center text-xs sm:text-[13px]"
      >
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          <div className="bg-white rounded-xl px-4 py-2 mb-3 shadow-sm inline-flex items-center justify-center">
            <img
              src="/assets/aistudio/WhatsApp_Image_2026-12-18_at_11.55.28_AM_81d21588.jpeg"
              alt="Taste Reading — Open a Book. Discover a New World."
              referrerPolicy="no-referrer"
              className="h-8 w-auto object-contain"
            />
          </div>
          <div className="tracking-wide">{t.footer.topLine}</div>
          <div className="mt-1.5">{t.footer.bottomLine}</div>
        </div>
      </footer>

      {/* Book Reader Modal */}
      <BookReaderModal
        book={readerBook}
        initialLanguage={preferredLanguage}
        onLanguageChange={setPreferredLanguage}
        onClose={() => setReaderBook(null)}
      />

      {/* Interactive Orange Website Sticker */}
      <OrangeSticker
        visible={isAuthenticated && !readerBook}
        language={preferredLanguage}
      />

      {/* Toast Feedback */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-5 right-5 z-[90] px-4 py-3 rounded-xl border text-xs font-medium shadow-xl transition-all duration-200 pointer-events-none ${
          toast.visible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-2.5'
        } ${
          toast.isError
            ? 'bg-[#0B1427]/95 border-red-500 text-red-200'
            : 'bg-[#0B1427]/95 border-white/15 text-white'
        }`}
      >
        {toast.message}
      </div>
    </div>
  );
}
