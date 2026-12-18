import React, { useEffect, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Book, BookLanguage } from '../types';
import { BookCoverArt } from './BookCoverArt';
import { UI_STRINGS } from '../i18n';
import { playSound } from '../utils/soundEffects';

interface BookReaderModalProps {
  book: Book | null;
  initialLanguage?: BookLanguage;
  onLanguageChange?: (lang: BookLanguage) => void;
  onClose: () => void;
}

const LANGUAGE_LABELS: Record<BookLanguage, string> = {
  en: 'English',
  so: 'Af-Soomaali',
  ar: 'العربية'
};

export const BookReaderModal: React.FC<BookReaderModalProps> = ({
  book,
  initialLanguage = 'en',
  onLanguageChange,
  onClose
}) => {
  // Page 0 = Cover Page, Pages 1..N = Chapters
  const [page, setPage] = useState(0);
  const [language, setLanguage] = useState<BookLanguage>('en');

  useEffect(() => {
    setPage(0);
    if (book?.translations && book.translations[initialLanguage]) {
      setLanguage(initialLanguage);
    } else {
      setLanguage('en');
    }
  }, [book?.id, initialLanguage]);

  const localized = book?.translations?.[language];
  const activeChapters = localized ? localized.chapters : book?.chapters ?? [];
  const totalPages = activeChapters.length + 1; // Cover + Chapters

  useEffect(() => {
    if (!book) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playSound('drop');
        onClose();
      }
      if (e.key === 'ArrowRight') {
        playSound('page');
        setPage((p) => Math.min(totalPages - 1, p + 1));
      }
      if (e.key === 'ArrowLeft') {
        playSound('page');
        setPage((p) => Math.max(0, p - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [book, totalPages, onClose]);

  if (!book) return null;

  const isTrilingual = Boolean(book.translations);
  const isRtl = language === 'ar' && Boolean(localized);
  const activeTitle = localized ? localized.title : book.title;
  const activeSubtitle = localized ? localized.subtitle : book.category;
  const activeDesc = localized ? localized.desc : book.desc;
  const currentChapter = page > 0 ? activeChapters[page - 1] : null;
  const r = UI_STRINGS[language].reader;

  const handleSelectLanguage = (lang: BookLanguage) => {
    setLanguage(lang);
    onLanguageChange?.(lang);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-book-title"
      className="fixed inset-0 z-50 bg-[#0B1020]/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#FAF8F5] text-[#0B1020] w-full max-w-3xl max-h-[92vh] rounded-2xl border border-slate-200 overflow-hidden flex flex-col shadow-2xl">
        {/* Top Bar */}
        <div className="bg-[#0B1020] text-white px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 flex-1" dir={isRtl ? 'rtl' : 'ltr'}>
            <h2
              id="reader-book-title"
              className="text-base font-semibold truncate"
              style={{ fontFamily: isRtl ? "'Amiri', serif" : undefined }}
            >
              {activeTitle}
            </h2>
            <p dir="ltr" className="text-xs text-slate-400 mt-0.5 truncate">
              {book.author} · {activeSubtitle} · {book.editionNumber}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {/* Trilingual Language Switcher */}
            {isTrilingual && (
              <div
                role="group"
                aria-label="Select reading language"
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-white/10"
              >
                {(['en', 'so', 'ar'] as BookLanguage[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => handleSelectLanguage(lang)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      language === lang
                        ? 'bg-[#F47B00] text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {LANGUAGE_LABELS[lang]}
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label={r.close}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <X size={14} />
              <span>{r.close}</span>
            </button>
          </div>
        </div>

        {/* Reading Progress Strip */}
        <div className="h-1 bg-slate-200 w-full">
          <div
            className="h-full bg-[#0038A8] transition-all duration-200"
            style={{ width: `${((page + 1) / totalPages) * 100}%` }}
          />
        </div>

        {/* Reading Body: Cover Page OR Chapter Content */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-10 py-8">
          {page === 0 ? (
            <div className="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-[270px_1fr] gap-8 items-center">
              {/* Hardcover Book Spread with Subtle Page-Edge Depth */}
              <div className="relative mx-auto w-full max-w-[270px]">
                <div
                  aria-hidden="true"
                  className="absolute inset-y-2 -right-2 w-3 rounded-r-lg bg-gradient-to-r from-stone-300 via-stone-100 to-stone-300 border-y border-r border-stone-300 shadow-sm"
                />
                <div className="relative z-10">
                  <BookCoverArt book={book} language={language} size="reader" />
                </div>
              </div>

              {/* Editorial Frontispiece & Chapter Contents */}
              <div dir={isRtl ? 'rtl' : 'ltr'} className="flex flex-col">
                <div
                  dir="ltr"
                  className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F47B00]"
                >
                  {book.tier === 'VIP' ? r.vipEdition : r.freeEdition} ·{' '}
                  {book.editionNumber} · {book.readingTime}
                </div>

                <h3
                  className="mt-2 text-2xl sm:text-3xl font-semibold text-[#0B1020] leading-tight text-balance"
                  style={{
                    fontFamily: isRtl
                      ? "'Amiri', serif"
                      : "'Fraunces', Georgia, serif"
                  }}
                >
                  {activeTitle}
                </h3>

                <p className="mt-1.5 text-sm font-medium text-slate-600">
                  {book.author} · {activeSubtitle}
                </p>

                <p
                  className="mt-4 text-sm text-slate-700 leading-relaxed"
                  style={{
                    fontFamily: isRtl ? "'Amiri', serif" : undefined,
                    fontSize: isRtl ? '17px' : undefined
                  }}
                >
                  {activeDesc}
                </p>

                {/* Table of Contents */}
                <div className="mt-5 pt-4 border-t border-slate-200">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    {r.contents}
                  </div>
                  <div className="space-y-1.5">
                    {activeChapters.map((ch, idx) => (
                      <button
                        key={idx}
                        type="button"
                        data-sound="page"
                        onClick={() => setPage(idx + 1)}
                        className="w-full text-start px-3 py-2 rounded-lg bg-white border border-slate-200/80 hover:border-[#0038A8] hover:text-[#0038A8] text-xs font-medium text-slate-700 transition-colors cursor-pointer flex items-center justify-between gap-2"
                        style={{
                          fontFamily: isRtl ? "'Amiri', serif" : undefined,
                          fontSize: isRtl ? '15px' : undefined
                        }}
                      >
                        <span className="truncate">{ch.title}</span>
                        <ChevronRight
                          size={13}
                          className={`shrink-0 opacity-60 ${
                            isRtl ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    data-sound="page"
                    onClick={() => setPage(1)}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#0038A8] hover:bg-[#F47B00] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <BookOpen size={15} />
                    <span>{r.startReading}</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div
              dir={isRtl ? 'rtl' : 'ltr'}
              className="max-w-2xl mx-auto"
            >
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-[#F47B00]">
                <span>{r.chapterLabel(page, activeChapters.length)}</span>
                <button
                  type="button"
                  data-sound="page"
                  onClick={() => setPage(0)}
                  className="text-slate-500 hover:text-[#0038A8] cursor-pointer"
                >
                  {r.viewCover}
                </button>
              </div>

              <h3
                className="text-2xl sm:text-3xl font-semibold text-[#0B1020] mt-2 pb-4 border-b border-slate-200 text-balance"
                style={{
                  fontFamily: isRtl
                    ? "'Amiri', serif"
                    : "'Fraunces', Georgia, serif"
                }}
              >
                {currentChapter?.title}
              </h3>

              <div className="mt-6 space-y-5">
                {currentChapter?.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={`text-slate-800 ${
                      isRtl
                        ? 'text-xl leading-[2.05]'
                        : 'text-[16px] leading-[1.85]'
                    } ${
                      idx === 0 && !isRtl
                        ? 'first-letter:text-5xl first-letter:font-display first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#0038A8]'
                        : ''
                    }`}
                    style={{
                      fontFamily: isRtl ? "'Amiri', serif" : undefined
                    }}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Pagination */}
        <div className="bg-white border-t border-slate-200 px-6 py-3.5 flex items-center justify-between">
          <button
            type="button"
            data-sound="page"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:border-[#0038A8] hover:text-[#0038A8] disabled:opacity-40 disabled:pointer-events-none inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ChevronLeft size={14} />
            <span>{r.previous}</span>
          </button>

          <span className="font-mono-tabular text-xs font-semibold text-slate-700">
            {page === 0
              ? `${r.coverLabel} · 1 / ${totalPages}`
              : r.footerChapterLabel(page, page + 1, totalPages)}
          </span>

          <button
            type="button"
            data-sound="page"
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page === totalPages - 1}
            className="px-4 py-2 rounded-lg bg-[#0038A8] text-white text-xs font-semibold hover:bg-[#F47B00] disabled:opacity-40 disabled:pointer-events-none inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>{r.next}</span>
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

