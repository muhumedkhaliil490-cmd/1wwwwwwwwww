import React, { useEffect, useRef, useState } from 'react';
import { BookLanguage } from '../types';
import { playSound } from '../utils/soundEffects';

interface OrangeStickerProps {
  visible: boolean;
  language: BookLanguage;
}

const STICKER_LINES: Record<BookLanguage, string[]> = {
  en: [
    'Open a book today! 📚',
    'Psst... eyes on the pages! 😄',
    '10 pages = 100% smarter! ✨',
    'Your bookshelf misses you! 📖'
  ],
  so: [
    'Buug fur maanta! 📚',
    'Indhahaaga buugga saar! 😄',
    '10 bog = xikmad cusub! ✨',
    'Maktabaddaadu way ku sugaysaa! 📖'
  ],
  ar: [
    'افتح كتاباً اليوم! 📚',
    'ابتسم.. حان وقت القراءة! 😄',
    '١٠ صفحات تصنع فرقاً كبيراً! ✨',
    'رفّ الكتب بانتظارك! 📖'
  ]
};

export const OrangeSticker: React.FC<OrangeStickerProps> = ({
  visible,
  language
}) => {
  const stickerRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);

  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isWaving, setIsWaving] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    if (!visible || isMinimized) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!stickerRef.current) return;
      const rect = stickerRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-5, Math.min(5, (e.clientX - cx) / 55));
      const dy = Math.max(-4, Math.min(4, (e.clientY - cy) / 60));
      setPupilOffset({ x: dx, y: dy });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [visible, isMinimized]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (!visible) return null;

  const lines = STICKER_LINES[language];
  const currentLine = lines[lineIndex % lines.length];
  const isRtl = language === 'ar';
  const bubbleVisible = isHovered || showBubble;

  const handleStickerClick = () => {
    playSound('bubble');
    setLineIndex((prev) => (prev + 1) % lines.length);
    setShowBubble(true);
    setIsWaving(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setShowBubble(false);
      setIsWaving(false);
    }, 3000);
  };

  if (isMinimized) {
    return (
      <button
        type="button"
        onClick={() => setIsMinimized(false)}
        aria-label="Show Taste Reading mascot"
        className="fixed bottom-4 left-4 z-40 w-11 h-11 rounded-full border-2 border-white shadow-lg flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
        style={{
          background: 'linear-gradient(180deg, #FFA94D 0%, #F47B00 100%)',
          boxShadow: '0 8px 20px rgba(244, 123, 0, 0.35)'
        }}
      >
        <span className="flex gap-1.5">
          <span className="w-2 h-2.5 rounded-full bg-white flex items-center justify-center">
            <span className="w-1 h-1 rounded-full bg-[#1E1004]" />
          </span>
          <span className="w-2 h-2.5 rounded-full bg-white flex items-center justify-center">
            <span className="w-1 h-1 rounded-full bg-[#1E1004]" />
          </span>
        </span>
      </button>
    );
  }

  return (
    <div
      className="fixed bottom-4 left-4 z-40 flex flex-col items-start select-none"
      onMouseEnter={() => {
        setIsHovered(true);
        playSound('drop');
      }}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Speech Bubble */}
      <div
        dir={isRtl ? 'rtl' : 'ltr'}
        aria-hidden={!bubbleVisible}
        className={`mb-2 pointer-events-none transition-all duration-300 origin-bottom-left ${
          bubbleVisible
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-2 scale-90'
        }`}
        style={{
          transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
          fontFamily: isRtl ? "'Amiri', serif" : undefined
        }}
      >
        <div className="relative whitespace-nowrap px-3.5 py-1.5 rounded-2xl bg-white text-[#B45309] border-2 border-[#F47B00] shadow-lg shadow-[#F47B00]/20 text-xs font-bold">
          <span>{currentLine}</span>
          <span className="absolute -bottom-[7px] left-6 w-3 h-3 bg-white border-r-2 border-b-2 border-[#F47B00] rotate-45" />
        </div>
      </div>

      {/* Orange Robot Sticker */}
      <div className="relative group">
        <button
          type="button"
          onClick={() => setIsMinimized(true)}
          aria-label="Hide sticker"
          title="Hide"
          className="absolute -top-2 -right-2 z-20 w-5 h-5 rounded-full bg-white border border-orange-200 text-[#B45309] hover:bg-[#F47B00] hover:text-white text-[11px] font-bold flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
        >
          ×
        </button>

        <div
          ref={stickerRef}
          role="button"
          tabIndex={0}
          data-sound="none"
          onClick={handleStickerClick}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleStickerClick();
            }
          }}
          aria-label="Taste Reading Orange Mascot"
          className={`relative w-[84px] h-[64px] cursor-pointer transition-transform duration-300 ${
            isWaving ? '-translate-y-1.5 scale-105' : 'hover:-translate-y-1'
          }`}
          style={{ filter: 'drop-shadow(0 8px 18px rgba(244, 123, 0, 0.38))' }}
        >
          {/* Antenna */}
          <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-1 h-3 bg-[#FFBA66] rounded">
            <div
              className="absolute -top-1.5 -left-[3px] w-2.5 h-2.5 rounded-full bg-[#FF6B00]"
              style={{ boxShadow: '0 0 10px #FF7A00' }}
            />
          </div>

          {/* Head */}
          <div
            className="relative w-[84px] h-[60px] rounded-t-[26px] rounded-b-[18px] border-2 border-white/85 flex items-center justify-center gap-2.5 overflow-hidden"
            style={{
              background:
                'linear-gradient(180deg, #FFC675 0%, #FF8E1F 48%, #EA580C 100%)'
            }}
          >
            {/* Left Eye */}
            <div
              className="w-[21px] h-[24px] bg-white rounded-full relative flex items-center justify-center"
              style={{ boxShadow: 'inset 0 2px 4px rgba(124, 45, 18, 0.22)' }}
            >
              <div
                className="w-[9px] h-[11px] bg-[#1E1004] rounded-full relative transition-transform duration-75 ease-out"
                style={{
                  transform: `translate(${pupilOffset.x}px, ${pupilOffset.y}px)`
                }}
              >
                <span className="absolute top-0.5 right-0.5 w-[3px] h-[3px] rounded-full bg-white" />
              </div>
            </div>

            {/* Right Eye */}
            <div
              className="w-[21px] h-[24px] bg-white rounded-full relative flex items-center justify-center"
              style={{ boxShadow: 'inset 0 2px 4px rgba(124, 45, 18, 0.22)' }}
            >
              <div
                className="w-[9px] h-[11px] bg-[#1E1004] rounded-full relative transition-transform duration-75 ease-out"
                style={{
                  transform: `translate(${pupilOffset.x}px, ${pupilOffset.y}px)`
                }}
              >
                <span className="absolute top-0.5 right-0.5 w-[3px] h-[3px] rounded-full bg-white" />
              </div>
            </div>

            {/* Cute Peeking Hands when clicked or hovered */}
            <div className="absolute inset-0 flex justify-between px-1 pointer-events-none">
              <div
                className="w-7 h-7 rounded-t-xl rounded-b-lg border-2 border-white/85 transition-transform duration-300 flex justify-evenly items-start pt-0.5 px-0.5"
                style={{
                  background: 'linear-gradient(180deg, #FFE4B8 0%, #F47B00 100%)',
                  transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                  transform: isWaving
                    ? 'translateY(16px) rotate(8deg)'
                    : isHovered
                      ? 'translateY(42px) rotate(4deg)'
                      : 'translateY(68px)'
                }}
              >
                <span className="w-[1.5px] h-2.5 rounded-full bg-[#9A3412]/35" />
                <span className="w-[1.5px] h-3 rounded-full bg-[#9A3412]/35" />
              </div>
              <div
                className="w-7 h-7 rounded-t-xl rounded-b-lg border-2 border-white/85 transition-transform duration-300 flex justify-evenly items-start pt-0.5 px-0.5"
                style={{
                  background: 'linear-gradient(180deg, #FFE4B8 0%, #F47B00 100%)',
                  transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                  transform: isWaving
                    ? 'translateY(16px) rotate(-8deg)'
                    : isHovered
                      ? 'translateY(42px) rotate(-4deg)'
                      : 'translateY(68px)'
                }}
              >
                <span className="w-[1.5px] h-2.5 rounded-full bg-[#9A3412]/35" />
                <span className="w-[1.5px] h-3 rounded-full bg-[#9A3412]/35" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
