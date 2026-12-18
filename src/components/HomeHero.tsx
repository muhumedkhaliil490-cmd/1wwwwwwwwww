import React, { useEffect, useState } from 'react';
import { BookOpen, Globe2, Laugh, Sparkles } from 'lucide-react';
import { BookLanguage, NavPage } from '../types';
import { UI_STRINGS } from '../i18n';

interface HomeHeroProps {
  language: BookLanguage;
  onNavigate: (page: NavPage) => void;
  onOpenFeaturedBook: () => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({
  language,
  onNavigate,
  onOpenFeaturedBook
}) => {
  const [jokeIndex, setJokeIndex] = useState(0);
  const t = UI_STRINGS[language].hero;
  const isRtl = language === 'ar';

  useEffect(() => {
    const timer = window.setInterval(() => {
      setJokeIndex((prev) => (prev + 1) % t.jokes.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [t.jokes.length]);

  const currentJoke = t.jokes[jokeIndex % t.jokes.length];

  return (
    <section
      aria-label="Taste Reading Featured Showcase"
      className="bg-white border border-blue-200/90 rounded-3xl overflow-hidden mb-8 shadow-lg grid grid-cols-1 lg:grid-cols-[1.3fr_0.95fr] items-stretch"
    >
      {/* Left Side: Welcome Copy, Reading Jokes, Dual CTAs & Highlight Cards */}
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className="p-7 sm:p-10 flex flex-col justify-between gap-6"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F47B00]">
            {t.eyebrow}
          </p>
          <h1
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0B1020] mt-2 leading-[1.12] text-balance"
            style={{ fontFamily: isRtl ? "'Amiri', serif" : undefined }}
          >
            {t.headlinePrefix}
            <span className="text-[#0038A8]">{t.headlineHighlight}</span>
            {t.headlineSuffix}
          </h1>
          <p
            className="text-[15px] text-slate-600 leading-relaxed mt-3.5 max-w-2xl"
            style={{
              fontFamily: isRtl ? "'Amiri', serif" : undefined,
              fontSize: isRtl ? '17px' : undefined
            }}
          >
            {t.description}
          </p>

          {/* Interactive Reader Humor / Joke Card */}
          <div className="mt-5 rounded-2xl border border-[#F47B00]/35 bg-[#FFFBF4] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F47B00]">
                <Laugh size={15} />
                <span>{currentJoke.tag}</span>
              </span>
              <button
                type="button"
                data-sound="bubble"
                onClick={() =>
                  setJokeIndex((prev) => (prev + 1) % t.jokes.length)
                }
                className="text-[11px] font-bold text-[#0038A8] hover:text-[#F47B00] transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.nextJoke}
              </button>
            </div>

            <p
              className="mt-2 text-sm sm:text-[15px] font-semibold text-[#0B1020] leading-snug min-h-[42px] flex items-center"
              style={{
                fontFamily: isRtl ? "'Amiri', serif" : undefined,
                fontSize: isRtl ? '17px' : undefined
              }}
            >
              {currentJoke.line}
            </p>

            <div className="flex items-center gap-1.5 mt-3">
              {t.jokes.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Show reading joke ${idx + 1}`}
                  onClick={() => setJokeIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    jokeIndex === idx
                      ? 'w-5 bg-[#F47B00]'
                      : 'w-2 bg-orange-200 hover:bg-orange-300'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-sound="none"
              onClick={() => onNavigate('library')}
              className="px-6 py-3 rounded-xl bg-[#0038A8] hover:bg-[#002B85] text-white text-xs font-bold uppercase tracking-wider transition-all hover:-translate-y-0.5 shadow-sm cursor-pointer whitespace-nowrap"
            >
              {t.browseAll}
            </button>
            <button
              type="button"
              data-sound="none"
              onClick={() => onNavigate('vip')}
              className="px-6 py-3 rounded-xl bg-[#F47B00] hover:bg-[#DC6A00] text-white text-xs font-bold uppercase tracking-wider transition-all hover:-translate-y-0.5 shadow-sm cursor-pointer whitespace-nowrap"
            >
              {t.exploreVip}
            </button>
          </div>
        </div>

        {/* Highlight Stat Tiles */}
        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className="rounded-xl border border-blue-100 bg-[#F4F7FC] px-3.5 py-3">
            <div className="flex items-center gap-1.5 text-[#0038A8]">
              <BookOpen size={14} className="shrink-0" />
              <span className="font-mono-tabular text-base sm:text-lg font-bold">
                {t.freeStatTitle}
              </span>
            </div>
            <div className="text-[11px] font-medium text-slate-600 mt-0.5">
              {t.freeStatSub}
            </div>
          </div>

          <div className="rounded-xl border border-orange-200/80 bg-[#FFF8F0] px-3.5 py-3">
            <div className="flex items-center gap-1.5 text-[#F47B00]">
              <Sparkles size={14} className="shrink-0" />
              <span className="font-mono-tabular text-base sm:text-lg font-bold">
                {t.vipStatTitle}
              </span>
            </div>
            <div className="text-[11px] font-medium text-slate-600 mt-0.5">
              {t.vipStatSub}
            </div>
          </div>

          <div className="rounded-xl border border-blue-100 bg-[#F4F7FC] px-3.5 py-3">
            <div className="flex items-center gap-1.5 text-[#0B1020]">
              <Globe2 size={14} className="text-[#0038A8] shrink-0" />
              <span className="text-sm sm:text-base font-bold">
                {t.hubTitle}
              </span>
            </div>
            <div className="text-[11px] font-medium text-slate-600 mt-0.5">
              {t.hubSub}
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Royal Blue Visual Showcase with Logo + Featured Book Cover */}
      <div className="relative bg-[linear-gradient(155deg,#0044C8_0%,#0038A8_58%,#00236E_100%)] border-t lg:border-t-0 lg:border-l border-blue-200 p-7 sm:p-8 flex flex-col items-center justify-center gap-5 text-center">
        {/* Crisp White Taste Reading Logo Plaque */}
        <div className="bg-white rounded-2xl px-5 py-3 shadow-lg border border-blue-100 w-full max-w-[270px] flex items-center justify-center">
          <img
            src="/assets/aistudio/WhatsApp_Image_2026-12-18_at_11.55.28_AM_81d21588.jpeg"
            alt="Taste Reading — Open a Book. Discover a New World."
            referrerPolicy="no-referrer"
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </div>

        {/* Featured Book Cover Display */}
        <button
          type="button"
          data-sound="none"
          onClick={onOpenFeaturedBook}
          className="group relative w-[185px] sm:w-[205px] aspect-[3/4] rounded-2xl overflow-hidden border-2 border-[#F47B00] shadow-[0_18px_40px_rgba(0,0,0,0.42)] bg-[#081020] transition-transform duration-300 hover:-translate-y-1.5 cursor-pointer"
        >
          <img
            src="/assets/aistudio/WhatsApp_Image_2026-12-18_at_12.37.28_PM_04130a65.jpeg"
            alt="Qiimaha Wakhtiga — The Value of Time by Khalil Muhumed Abdulahi"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </button>

        <div dir={isRtl ? 'rtl' : 'ltr'}>
          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-orange-300">
            {t.featuredTag}
          </div>
          <div className="text-sm font-semibold text-white mt-0.5">
            {t.featuredTitle}
          </div>
        </div>
      </div>
    </section>
  );
};

