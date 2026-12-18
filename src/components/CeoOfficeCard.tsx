import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  Copy,
  Download,
  MapPin,
  MessageCircle,
  Phone,
  QrCode
} from 'lucide-react';
import { BookLanguage } from '../types';
import { UI_STRINGS } from '../i18n';
import { playSound } from '../utils/soundEffects';

interface CeoOfficeCardProps {
  language?: BookLanguage;
  onToast?: (message: string, isError?: boolean) => void;
}

const PREFILLED_WHATSAPP_MSG = 'I need more information about Taste Reading';
const WHATSAPP_URL = `https://wa.me/251915049444?text=${encodeURIComponent(PREFILLED_WHATSAPP_MSG)}`;
const QR_TARGET_URL = WHATSAPP_URL;
const LOGO_SRC =
  '/assets/aistudio/WhatsApp_Image_2026-12-18_at_11.55.28_AM_81d21588.jpeg';

export const CeoOfficeCard: React.FC<CeoOfficeCardProps> = ({
  language = 'en',
  onToast
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const t = UI_STRINGS[language].ceoCard;
  const isRtl = language === 'ar';

  useEffect(() => {
    let active = true;

    const buildBrandedQr = async () => {
      try {
        const rawQrUrl = await QRCode.toDataURL(QR_TARGET_URL, {
          width: 300,
          margin: 2,
          errorCorrectionLevel: 'H',
          color: {
            dark: '#0B1020',
            light: '#FFFFFF'
          }
        });

        const loadImg = (src: string) =>
          new Promise<HTMLImageElement>((resolve, reject) => {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => resolve(img);
            img.onerror = reject;
            img.src = src;
          });

        try {
          const [qrImg, logoImg] = await Promise.all([
            loadImg(rawQrUrl),
            loadImg(LOGO_SRC)
          ]);

          if (!active) return;

          const canvas = document.createElement('canvas');
          canvas.width = 360;
          canvas.height = 445;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            setQrDataUrl(rawQrUrl);
            return;
          }

          // White background card with Royal Blue frame
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          ctx.strokeStyle = '#0038A8';
          ctx.lineWidth = 6;
          ctx.strokeRect(3, 3, canvas.width - 6, canvas.height - 6);

          // Top Taste Reading Logo
          const maxLogoW = 300;
          const maxLogoH = 58;
          const scale = Math.min(
            maxLogoW / logoImg.naturalWidth,
            maxLogoH / logoImg.naturalHeight
          );
          const drawW = logoImg.naturalWidth * scale;
          const drawH = logoImg.naturalHeight * scale;
          ctx.drawImage(
            logoImg,
            (canvas.width - drawW) / 2,
            16 + (maxLogoH - drawH) / 2,
            drawW,
            drawH
          );

          // Subtle divider
          ctx.fillStyle = '#DBEAFE';
          ctx.fillRect(28, 84, canvas.width - 56, 2);

          // Scannable QR Code (100% unobstructed)
          ctx.drawImage(qrImg, 35, 96, 290, 290);

          // Bottom Royal Blue strip
          ctx.fillStyle = '#0038A8';
          ctx.fillRect(0, 396, canvas.width, 49);

          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 14px "Plus Jakarta Sans", system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('WhatsApp: 0915049444 · Scan to Chat', canvas.width / 2, 426);

          setQrDataUrl(canvas.toDataURL('image/png'));
        } catch {
          if (active) setQrDataUrl(rawQrUrl);
        }
      } catch {
        // ignore QR error
      }
    };

    buildBrandedQr();
    return () => {
      active = false;
    };
  }, []);

  const handleCopyNumber = async () => {
    playSound('chime');
    try {
      await navigator.clipboard.writeText('0915049444');
      setCopied(true);
      onToast?.('0915049444');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onToast?.('0915049444 (+251 915 049 444)');
    }
  };

  return (
    <section
      aria-label="CEO and Manager Office"
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr_250px] items-stretch">
        {/* CEO Portrait */}
        <div className="relative bg-[#091B36] min-h-[240px] lg:min-h-[230px] overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-200">
          <img
            src="/assets/aistudio/WhatsApp_Image_2026-12-17_at_10.06.30_AM__1__70924f68.jpeg"
            alt="Khalil Muhumed Abdulahi — CEO & Manager of Taste Reading"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* CEO & Office Identity + Direct WhatsApp Connection */}
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className="p-6 sm:p-7 flex flex-col justify-between gap-5"
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F47B00]">
              {t.eyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1020] mt-1">
              Khalil Muhumed Abdulahi
            </h2>
            <p
              className="text-sm text-slate-600 mt-2 leading-relaxed max-w-xl"
              style={{
                fontFamily: isRtl ? "'Amiri', serif" : undefined,
                fontSize: isRtl ? '16px' : undefined
              }}
            >
              {t.roleDesc}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 text-xs font-medium text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-[#0038A8] shrink-0" />
                <span>{t.location}</span>
              </span>
              <span
                dir="ltr"
                className="inline-flex items-center gap-1.5 font-mono-tabular"
              >
                <Phone size={14} className="text-[#F47B00] shrink-0" />
                <span>0915049444 (+251 915 049 444)</span>
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-100">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl bg-[#0038A8] hover:bg-[#F47B00] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <MessageCircle size={15} />
              <span>{t.chatWhatsapp}</span>
            </a>

            <a
              href="tel:+251915049444"
              className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:border-[#0038A8] hover:text-[#0038A8] text-[#0B1020] text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <Phone size={15} />
              <span>{t.callBtn}</span>
            </a>

            <button
              type="button"
              data-sound="none"
              onClick={handleCopyNumber}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FAF8F5] hover:border-slate-300 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <Check size={14} className="text-emerald-600" />
              ) : (
                <Copy size={14} />
              )}
              <span>{copied ? t.copiedBtn : t.copyBtn}</span>
            </button>
          </div>
        </div>

        {/* Scannable Branded WhatsApp QR Code Panel (Always Includes Taste Reading Logo) */}
        <div className="bg-[#F4F7FC] border-t lg:border-t-0 lg:border-l border-slate-200 p-4 sm:p-5 flex flex-col items-center justify-center text-center">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#0038A8] mb-2">
            <QrCode size={14} />
            <span>{t.scanHeader}</span>
          </div>

          <div className="bg-white p-1.5 rounded-xl border border-blue-200 shadow-xs">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="Scan Taste Reading QR code to message Khalil Muhumed Abdulahi on WhatsApp (0915049444)"
                className="w-36 h-auto block rounded-lg"
              />
            ) : (
              <div className="w-36 h-44 flex items-center justify-center text-xs text-slate-400">
                ...
              </div>
            )}
          </div>

          <div className="mt-2.5 px-1">
            <div className="text-[11px] font-semibold text-[#0038A8] leading-snug">
              &ldquo;{PREFILLED_WHATSAPP_MSG}&rdquo;
            </div>
            <p className="text-[10.5px] text-slate-500 mt-0.5 leading-snug">
              {t.scanHint}
            </p>
          </div>

          {qrDataUrl && (
            <a
              href={qrDataUrl}
              data-sound="chime"
              download="taste-reading-qr-0915049444.png"
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0038A8] hover:text-[#F47B00] transition-colors"
            >
              <Download size={12} />
              <span>{t.saveQr}</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

