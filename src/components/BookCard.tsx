import React from 'react';
import { BookOpen, Lock } from 'lucide-react';
import { Book, BookLanguage } from '../types';
import { BookCoverArt } from './BookCoverArt';
import { UI_STRINGS } from '../i18n';

interface BookCardProps {
  book: Book;
  isUserVip: boolean;
  preferredLanguage: BookLanguage;
  onOpen: (book: Book) => void;
}

export const BookCard: React.FC<BookCardProps> = ({
  book,
  isUserVip,
  preferredLanguage,
  onOpen
}) => {
  const isVipBook = book.tier === 'VIP';
  const isLocked = isVipBook && !isUserVip;
  const activeLang: BookLanguage =
    book.translations && book.translations[preferredLanguage]
      ? preferredLanguage
      : 'en';
  const localized = book.translations?.[activeLang];
  const displayDesc = localized ? localized.desc : book.desc;
  const isRtl = activeLang === 'ar' && Boolean(localized);
  const t = UI_STRINGS[preferredLanguage].card;

  return (
    <article className="group bg-white border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 shadow-xs">
      {/* Book Cover Page */}
      <button
        type="button"
        data-sound="none"
        onClick={() => onOpen(book)}
        aria-label={`Open ${localized ? localized.title : book.title}`}
        className="block text-left w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0038A8]"
      >
        <BookCoverArt book={book} language={activeLang} size="card" />
      </button>

      {/* Card Metadata & Action */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
        <div dir={isRtl ? 'rtl' : 'ltr'}>
          <div
            dir="ltr"
            className="flex items-center flex-wrap gap-1.5 text-[11px] text-slate-500 font-medium"
          >
            <span>{localized ? localized.subtitle : book.category}</span>
            <span aria-hidden="true">·</span>
            <span>{book.readingTime}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#0038A8] font-semibold">
              {book.languages.length > 1 ? t.allLanguagesBadge : 'English'}
            </span>
          </div>
          <p
            className="text-[13px] text-slate-600 leading-relaxed mt-2"
            style={{
              fontFamily: isRtl ? "'Amiri', serif" : undefined,
              fontSize: isRtl ? '15px' : undefined
            }}
          >
            {displayDesc}
          </p>
        </div>

        <button
          type="button"
          data-sound="none"
          onClick={() => onOpen(book)}
          className={`w-full h-10 px-4 rounded-xl text-xs font-semibold tracking-wide flex items-center justify-center gap-2 transition-colors cursor-pointer ${
            isLocked
              ? 'bg-[#0B1020] text-white hover:bg-[#F47B00]'
              : 'bg-[#0038A8] text-white hover:bg-[#F47B00]'
          }`}
        >
          {isLocked ? (
            <>
              <Lock size={14} />
              <span>{t.vipLocked}</span>
            </>
          ) : (
            <>
              <BookOpen size={14} />
              <span>{t.readBook}</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
};

