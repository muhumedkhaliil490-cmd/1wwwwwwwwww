import React, { useState } from 'react';
import { Book, BookLanguage } from '../types';

interface BookCoverArtProps {
  book: Book;
  language?: BookLanguage;
  size?: 'card' | 'reader';
}

const IllustratedPlateSvg: React.FC<{
  motif: Book['coverPalette']['motif'];
  accent: string;
}> = ({ motif, accent }) => {
  switch (motif) {
    case 'rubelhizb':
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect width="320" height="220" fill="#0B3B2E" />
          <rect x="18" y="16" width="284" height="188" fill="none" stroke="#D4AF37" strokeWidth="1" opacity="0.45" />
          <g transform="translate(160 110)">
            <rect x="-52" y="-52" width="104" height="104" fill="#114E3D" stroke="#E6C36A" strokeWidth="2.2" />
            <rect x="-52" y="-52" width="104" height="104" transform="rotate(45)" fill="#155D49" fillOpacity="0.85" stroke="#E6C36A" strokeWidth="2.2" />
            <circle cx="0" cy="0" r="24" fill="#0B3B2E" stroke="#E6C36A" strokeWidth="1.6" />
            <polygon points="0,-16 5,-5 16,0 5,5 0,16 -5,5 -16,0 -5,-5" fill="#E6C36A" />
          </g>
        </svg>
      );
    case 'mihrab':
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="mihrabGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B3A6B" />
              <stop offset="100%" stopColor="#0C1E3E" />
            </linearGradient>
          </defs>
          <rect width="320" height="220" fill="url(#mihrabGlow)" />
          <path d="M84 204 V108 C84 62 122 34 160 22 C198 34 236 62 236 108 V204 Z" fill="#122B54" stroke="#E6B85C" strokeWidth="2.2" />
          <path d="M104 204 V112 C104 78 130 56 160 46 C190 56 216 78 216 112 V204" fill="none" stroke="#E6B85C" strokeWidth="1.2" opacity="0.7" />
          <line x1="160" y1="46" x2="160" y2="86" stroke="#E6B85C" strokeWidth="1.4" />
          <polygon points="160,86 174,104 170,126 150,126 146,104" fill="#F4B266" opacity="0.92" />
          <circle cx="160" cy="108" r="5" fill="#FFF8E7" />
        </svg>
      );
    case 'crescent':
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect width="320" height="220" fill="#0D2238" />
          <circle cx="160" cy="96" r="68" fill="#143252" />
          <path d="M174 52 A46 46 0 1 0 198 128 A36 36 0 1 1 174 52 Z" fill="#F4C95D" />
          <polygon points="196,68 200,78 210,80 202,86 204,96 196,91 188,96 190,86 182,80 192,78" fill="#F4C95D" />
          <path d="M0 176 Q80 158 160 176 T320 176 L320 220 L0 220 Z" fill="#081626" />
          <circle cx="72" cy="54" r="2" fill="#FFE6A7" opacity="0.8" />
          <circle cx="248" cy="48" r="2" fill="#FFE6A7" opacity="0.8" />
          <circle cx="256" cy="120" r="1.5" fill="#FFE6A7" opacity="0.6" />
        </svg>
      );
    case 'mashrabiya':
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect width="320" height="220" fill="#3A2218" />
          <g stroke="#E6B86E" strokeWidth="1.2" opacity="0.65" fill="none">
            <circle cx="80" cy="55" r="36" />
            <circle cx="160" cy="55" r="36" />
            <circle cx="240" cy="55" r="36" />
            <circle cx="80" cy="135" r="36" />
            <circle cx="160" cy="135" r="36" />
            <circle cx="240" cy="135" r="36" />
            <rect x="124" y="59" width="72" height="72" transform="rotate(45 160 95)" fill="#583324" fillOpacity="0.65" stroke="#F4C95D" strokeWidth="1.8" />
          </g>
          <circle cx="160" cy="95" r="14" fill="#F4C95D" />
        </svg>
      );
    case 'dome':
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="domeSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#16423C" />
              <stop offset="100%" stopColor="#6A9C89" />
            </linearGradient>
          </defs>
          <rect width="320" height="220" fill="url(#domeSky)" />
          <path d="M96 154 C96 102 128 78 160 66 C192 78 224 102 224 154 Z" fill="#1C5D4E" stroke="#E9D8A6" strokeWidth="2" />
          <line x1="160" y1="44" x2="160" y2="66" stroke="#E9D8A6" strokeWidth="2" />
          <circle cx="160" cy="40" r="5" fill="#E9D8A6" />
          <rect x="74" y="154" width="172" height="66" fill="#FAF5EB" />
          <path d="M126 220 V184 C126 170 142 162 160 162 C178 162 194 170 194 184 V220 Z" fill="#16423C" />
        </svg>
      );
    case 'botanical':
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect width="320" height="220" fill="#152B24" />
          <circle cx="160" cy="110" r="78" fill="#21463A" />
          <path d="M160 192 V42" stroke="#D8F3DC" strokeWidth="2.2" />
          <path d="M160 152 C118 152 96 122 104 94 C132 94 156 120 160 152 Z" fill="#A7C957" opacity="0.92" />
          <path d="M160 124 C202 124 224 94 216 66 C188 66 164 92 160 124 Z" fill="#74C69D" opacity="0.9" />
          <path d="M160 92 C128 92 114 68 120 46 C144 46 158 66 160 92 Z" fill="#D8F3DC" opacity="0.85" />
        </svg>
      );
    case 'sun':
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="sunSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1D2D50" />
              <stop offset="55%" stopColor="#C85A32" />
              <stop offset="100%" stopColor="#F4B266" />
            </linearGradient>
          </defs>
          <rect width="320" height="220" fill="url(#sunSky)" />
          <circle cx="160" cy="128" r="46" fill="#FFE6A7" />
          <path d="M0 148 Q85 128 160 144 T320 138 L320 220 L0 220 Z" fill="#2B1E1A" opacity="0.82" />
          <path d="M0 168 Q110 150 210 168 T320 160 L320 220 L0 220 Z" fill="#171211" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect width="320" height="220" fill="#10231B" />
          <polygon points="160,24 272,192 48,192" fill="#1E4635" />
          <polygon points="160,64 220,168 100,168" fill="none" stroke={accent} strokeWidth="2" />
          <circle cx="160" cy="128" r="24" fill="#E9C46A" opacity="0.9" />
        </svg>
      );
  }
};

export const BookCoverArt: React.FC<BookCoverArtProps> = ({
  book,
  language = 'en',
  size = 'card'
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const localized = book.translations?.[language];
  const displayTitle = localized ? localized.title : book.title;
  const displaySubtitle = localized ? localized.subtitle : book.category;
  const isRtl = language === 'ar' && Boolean(localized);
  const isVip = book.tier === 'VIP';
  const hasPhoto = Boolean(book.coverImage) && !imgFailed;

  const headerBg = isVip ? '#0B1020' : book.coverPalette.bg;
  const headerInk = isVip ? '#FFFFFF' : book.coverPalette.ink;
  const headerMuted = isVip ? '#94A3B8' : book.coverPalette.muted;
  const accentColor = isVip ? '#E6A145' : book.coverPalette.accent;

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`relative overflow-hidden select-none flex flex-col ${
        size === 'reader'
          ? 'w-full max-w-[330px] mx-auto aspect-[3/4] rounded-xl border border-slate-300 shadow-2xl'
          : 'w-full aspect-[3/4] border-b border-slate-200'
      }`}
      style={{
        backgroundColor: headerBg,
        color: headerInk
      }}
    >
      {/* Realistic Pressed Book Spine Groove */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-2.5 z-20 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.22) 0%, rgba(255,255,255,0.16) 45%, rgba(0,0,0,0.08) 80%, transparent 100%)'
        }}
      />

      {/* Top Typographic Plaque */}
      <div
        className={`relative z-10 flex flex-col justify-between ${
          size === 'reader' ? 'px-6 pt-5 pb-4' : 'px-5 pt-4 pb-3.5'
        }`}
        style={{ backgroundColor: headerBg }}
      >
        <div
          dir="ltr"
          className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em]"
        >
          <span style={{ color: accentColor }}>
            {isVip
              ? language === 'ar'
                ? 'إصدار VIP'
                : language === 'so'
                  ? 'Daabacaadda VIP'
                  : 'VIP Edition'
              : 'Taste Reading'}
          </span>
          <span className="font-mono-tabular" style={{ color: headerMuted }}>
            {book.editionNumber}
          </span>
        </div>

        <div className="mt-2.5">
          <h3
            className={`font-semibold leading-[1.2] text-balance ${
              size === 'reader' ? 'text-[21px]' : 'text-[17px]'
            } ${isRtl ? 'leading-[1.45]' : 'font-display'}`}
            style={{
              color: headerInk,
              fontFamily: isRtl ? "'Amiri', serif" : undefined
            }}
          >
            {displayTitle}
          </h3>
          <div className="flex items-center gap-2 mt-2">
            <span
              className="w-5 h-[1.5px] shrink-0"
              style={{ backgroundColor: accentColor }}
            />
            <span
              className="text-[11px] font-medium truncate"
              style={{ color: headerMuted }}
            >
              {book.author}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Framed Artwork Plate */}
      <div
        className={`relative flex-1 overflow-hidden ${
          size === 'reader' ? 'mx-5 mb-5' : 'mx-4 mb-4'
        } rounded-md border`}
        style={{
          borderColor: isVip
            ? 'rgba(230, 161, 69, 0.45)'
            : 'rgba(15, 23, 42, 0.14)'
        }}
      >
        {hasPhoto ? (
          <img
            src={book.coverImage}
            alt={`${displayTitle} cover`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <IllustratedPlateSvg
            motif={book.coverPalette.motif}
            accent={book.coverPalette.accent}
          />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none rounded-md ring-1 ring-inset ring-black/10"
        />
      </div>

      {/* Subtle Bottom Colophon Strip */}
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        className={`relative z-10 flex items-center justify-between gap-2 ${
          isRtl ? 'text-[11px]' : 'text-[9.5px] uppercase tracking-[0.14em]'
        } ${size === 'reader' ? 'px-6 pb-3.5' : 'px-5 pb-3'}`}
        style={{
          color: headerMuted,
          fontFamily: isRtl ? "'Amiri', serif" : undefined
        }}
      >
        <span className="truncate">{displaySubtitle}</span>
        {isVip && (
          <span
            dir="ltr"
            style={{ color: accentColor }}
            className="shrink-0 font-semibold text-[9.5px] tracking-[0.12em] uppercase font-sans"
          >
            EN · SO · AR
          </span>
        )}
      </div>
    </div>
  );
};
