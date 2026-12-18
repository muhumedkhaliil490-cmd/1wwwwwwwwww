import React, { useState } from 'react';
import { CheckCircle2, Lock } from 'lucide-react';
import { Book, BookLanguage, ContactMessage, PaymentSubmission } from '../types';
import { CeoOfficeCard } from './CeoOfficeCard';
import { UI_STRINGS } from '../i18n';

interface ManagerOfficeProps {
  language?: BookLanguage;
  books: Book[];
  payments: PaymentSubmission[];
  messages: ContactMessage[];
  isAdmin: boolean;
  onApprovePayment: (paymentId: string) => void;
  onToast?: (message: string, isError?: boolean) => void;
  onGoToVip?: () => void;
}

export const ManagerOffice: React.FC<ManagerOfficeProps> = ({
  language = 'en',
  books,
  payments,
  messages,
  isAdmin,
  onApprovePayment,
  onToast,
  onGoToVip
}) => {
  const [section, setSection] = useState<'payments' | 'messages'>('payments');
  const t = UI_STRINGS[language].managerOffice;
  const isRtl = language === 'ar';

  const freeCount = books.filter((b) => b.tier === 'FREE').length;
  const vipCount = books.filter((b) => b.tier === 'VIP').length;
  const pendingCount = payments.filter((p) => p.status === 'pending').length;

  return (
    <div className="space-y-6">
      {/* CEO & Manager Office Showcase with Portrait, Jigjiga City Ethiopia & Scannable WhatsApp QR */}
      <CeoOfficeCard language={language} onToast={onToast} />

      {/* Administration Panel */}
      <section
        dir={isRtl ? 'rtl' : 'ltr'}
        className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#F47B00]">
              {t.eyebrow}
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#0B1020] mt-1">
              {t.title}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{t.subtitle}</p>
          </div>

          {isAdmin && (
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => setSection('payments')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  section === 'payments'
                    ? 'bg-white text-[#0038A8] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B1020]'
                }`}
              >
                {t.paymentsTab} ({payments.length})
              </button>
              <button
                type="button"
                onClick={() => setSection('messages')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  section === 'messages'
                    ? 'bg-white text-[#0038A8] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B1020]'
                }`}
              >
                {t.messagesTab} ({messages.length})
              </button>
            </div>
          )}
        </div>

        {/* Tabular Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-6">
          <div className="bg-[#FAF8F5] border border-slate-200/80 rounded-xl p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {t.totalBooks}
            </div>
            <div className="font-mono-tabular text-2xl font-bold text-[#0038A8] mt-1">
              {books.length}
            </div>
          </div>
          <div className="bg-[#FAF8F5] border border-slate-200/80 rounded-xl p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {t.freeVip}
            </div>
            <div className="font-mono-tabular text-2xl font-bold text-[#0B1020] mt-1">
              {freeCount} / {vipCount}
            </div>
          </div>
          <div className="bg-[#FAF8F5] border border-slate-200/80 rounded-xl p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {t.pendingVip}
            </div>
            <div className="font-mono-tabular text-2xl font-bold text-[#F47B00] mt-1">
              {pendingCount}
            </div>
          </div>
          <div className="bg-[#FAF8F5] border border-slate-200/80 rounded-xl p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {t.messagesLabel}
            </div>
            <div className="font-mono-tabular text-2xl font-bold text-[#0038A8] mt-1">
              {messages.length}
            </div>
          </div>
        </div>

        {!isAdmin ? (
          <div className="bg-[#FAF8F5] border border-slate-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Lock size={18} className="text-[#0038A8] shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-[#0B1020]">
                  {t.readerNoticeTitle}
                </div>
                <p className="text-xs text-slate-600 mt-1 max-w-xl leading-relaxed">
                  {t.readerNoticeBody}
                </p>
              </div>
            </div>
            {onGoToVip && (
              <button
                type="button"
                onClick={onGoToVip}
                className="px-4 py-2 rounded-xl bg-[#0038A8] hover:bg-[#F47B00] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.goToVipBtn}
              </button>
            )}
          </div>
        ) : section === 'payments' ? (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#FAF8F5] text-start text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-200">
                  <th className="py-3 px-4 text-start">{t.readerCol}</th>
                  <th className="py-3 px-4 text-start">{t.refCol}</th>
                  <th className="py-3 px-4 text-start">{t.amountCol}</th>
                  <th className="py-3 px-4 text-start">{t.statusCol}</th>
                  <th className="py-3 px-4 text-end">{t.actionCol}</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-slate-200/80 last:border-none"
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[#0B1020]">
                        {p.user}
                      </div>
                      <div className="text-xs text-slate-500">{p.email}</div>
                    </td>
                    <td className="py-3.5 px-4 font-mono-tabular text-slate-700">
                      {p.ref}
                    </td>
                    <td className="py-3.5 px-4 font-mono-tabular font-medium text-[#0B1020]">
                      {p.amount}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`text-xs font-semibold ${
                          p.status === 'approved'
                            ? 'text-emerald-700'
                            : 'text-amber-700'
                        }`}
                      >
                        {p.status === 'approved'
                          ? t.approved
                          : t.pendingReview}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-end">
                      {p.status === 'pending' ? (
                        <button
                          type="button"
                          data-sound="none"
                          onClick={() => onApprovePayment(p.id)}
                          className="px-3.5 py-1.5 rounded-lg bg-[#0038A8] hover:bg-[#F47B00] text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          {t.approveVip}
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 size={14} />
                          <span>{t.verified}</span>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#FAF8F5] text-start text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-200">
                  <th className="py-3 px-4 text-start">{t.senderCol}</th>
                  <th className="py-3 px-4 text-start">{t.subjectCol}</th>
                  <th className="py-3 px-4 text-start">{t.messageCol}</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((m) => (
                  <tr
                    key={m.id}
                    className="border-b border-slate-200/80 last:border-none"
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[#0B1020]">
                        {m.name}
                      </div>
                      <div className="text-xs text-slate-500">{m.email}</div>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#0B1020]">
                      {m.subject}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">
                      {m.message}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};


