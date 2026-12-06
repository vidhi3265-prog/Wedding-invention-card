import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2, ClipboardList, Send, Users } from 'lucide-react';
import { Language, weddingData } from '../data/weddingData';
import { TranslationDictionary } from '../data/translations';
import { normalizePhone, RsvpEntry } from '../utils/rsvpStorage';

interface RsvpSlideProps {
  language: Language;
  t: TranslationDictionary;
  guestName?: string;
  entries: RsvpEntry[];
  onSubmitRsvp: (entry: Omit<RsvpEntry, 'id' | 'submittedAt'>) => {
    ok: boolean;
    reason?: 'duplicate';
    created?: RsvpEntry;
  };
  onOpenDashboard: () => void;
}

export const RsvpSlide: React.FC<RsvpSlideProps> = ({
  language,
  t,
  guestName = '',
  entries,
  onSubmitRsvp,
  onOpenDashboard,
}) => {
  const [name, setName] = useState(guestName);
  const [mobile, setMobile] = useState('');
  const [guestCount, setGuestCount] = useState(2);
  const [status, setStatus] = useState<'confirmed' | 'declined'>('confirmed');
  const [selectedEvents, setSelectedEvents] = useState<string[]>(['vivah', 'reception']);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<RsvpEntry | null>(null);

  const toggleEvent = (id: string) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = name.trim();
    const digits = normalizePhone(mobile);
    if (!cleanName || digits.length < 8) {
      setErrorMsg(t.rsvp.form.validationError);
      return;
    }

    const result = onSubmitRsvp({
      guestName: cleanName,
      mobile: mobile.trim(),
      guestCount: status === 'confirmed' ? Math.max(1, guestCount) : 0,
      status,
      attendingEvents: status === 'confirmed' ? selectedEvents : [],
      message: message.trim(),
    });

    if (!result.ok && result.reason === 'duplicate') {
      setErrorMsg(t.rsvp.form.duplicateError);
      return;
    }

    if (result.created) {
      setSubmittedRecord(result.created);
    }
  };

  const handleResetForm = () => {
    setSubmittedRecord(null);
    setName('');
    setMobile('');
    setMessage('');
    setGuestCount(2);
    setStatus('confirmed');
    setSelectedEvents(['vivah', 'reception']);
    setErrorMsg('');
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col justify-center px-4 py-6 sm:px-8 sm:py-8">
      <div className="rounded-2xl border border-[#DFCFAF] bg-[#FFFDF8] p-5 sm:p-8 shadow-sm">
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#DFCFAF]/80">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B68938]">
              {t.rsvp.sectionEyebrow}
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#3B0B13]">
              {t.rsvp.sectionTitle}
            </h2>
            <p className="mt-1 text-sm text-[#66514B]">{t.rsvp.sectionSubtitle}</p>
          </div>

          <button
            type="button"
            onClick={onOpenDashboard}
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-lg border border-[#B68938]/60 bg-[#FBF7EE] px-4 py-2 text-xs sm:text-sm font-semibold text-[#5C1420] hover:border-[#5C1420] transition-colors whitespace-nowrap cursor-pointer"
          >
            <ClipboardList className="h-4 w-4 text-[#B68938]" />
            <span>{t.rsvp.organizerButton}</span>
            <span className="tabular-nums text-[#8D6321]">({entries.length})</span>
          </button>
        </div>

        {submittedRecord ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-10 text-center max-w-lg mx-auto"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#1D5B44]/10 text-[#1D5B44]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#3B0B13]">
              {t.rsvp.confirmation.title}
            </h3>
            <p className="mt-2 text-base text-[#463631]">
              {submittedRecord.status === 'confirmed'
                ? t.rsvp.confirmation.subtitleConfirmed
                : t.rsvp.confirmation.subtitleDeclined}
            </p>

            <div className="mt-6 rounded-xl border border-[#DFCFAF] bg-[#FBF7EE] p-4 text-sm text-[#241816] space-y-1">
              <p className="font-semibold text-base text-[#5C1420]">{submittedRecord.guestName}</p>
              <p className="text-[#66514B] tabular-nums">
                {submittedRecord.mobile}
                {submittedRecord.status === 'confirmed' && (
                  <>
                    <span aria-hidden="true"> · </span>
                    <span>
                      {submittedRecord.guestCount} {t.rsvp.confirmation.guestBadge}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span>
                      {submittedRecord.attendingEvents.length} {t.rsvp.confirmation.eventsCount}
                    </span>
                  </>
                )}
              </p>
            </div>

            <button
              type="button"
              onClick={handleResetForm}
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-[#DFCFAF] bg-[#FFFDF8] px-5 py-2.5 text-sm font-medium text-[#5C1420] hover:border-[#B68938] transition-colors cursor-pointer"
            >
              {t.rsvp.confirmation.addAnother}
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {errorMsg ? (
              <div
                role="alert"
                className="flex items-center gap-2.5 rounded-lg border border-[#8C2D19]/40 bg-[#FEF2F2] px-4 py-3 text-sm text-[#8C2D19]"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            ) : null}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="rsvp-name" className="block text-xs font-semibold text-[#5C1420] mb-1.5">
                  {t.rsvp.form.nameLabel}
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.rsvp.form.namePlaceholder}
                  className="w-full rounded-lg border border-[#DFCFAF] bg-[#FBF7EE] px-3.5 py-2.5 text-sm text-[#241816] focus:border-[#B68938] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="rsvp-mobile" className="block text-xs font-semibold text-[#5C1420] mb-1.5">
                  {t.rsvp.form.mobileLabel}
                </label>
                <input
                  id="rsvp-mobile"
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder={t.rsvp.form.mobilePlaceholder}
                  className="w-full rounded-lg border border-[#DFCFAF] bg-[#FBF7EE] px-3.5 py-2.5 text-sm text-[#241816] tabular-nums focus:border-[#B68938] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="rsvp-guests" className="block text-xs font-semibold text-[#5C1420] mb-1.5">
                  {t.rsvp.form.guestsLabel}
                </label>
                <div className="relative">
                  <Users className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B68938]" />
                  <select
                    id="rsvp-guests"
                    value={guestCount}
                    disabled={status === 'declined'}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full rounded-lg border border-[#DFCFAF] bg-[#FBF7EE] py-2.5 pl-9 pr-3 text-sm text-[#241816] tabular-nums focus:border-[#B68938] focus:outline-none disabled:opacity-50"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Attendance Toggle */}
            <div>
              <span className="block text-xs font-semibold text-[#5C1420] mb-2">
                {t.rsvp.form.attendanceLabel}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setStatus('confirmed')}
                  className={`rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                    status === 'confirmed'
                      ? 'border-[#1D5B44] bg-[#1D5B44]/10 text-[#1D5B44]'
                      : 'border-[#DFCFAF] bg-[#FBF7EE] text-[#463631]'
                  }`}
                >
                  {t.rsvp.form.attendingYes}
                </button>
                <button
                  type="button"
                  onClick={() => setStatus('declined')}
                  className={`rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                    status === 'declined'
                      ? 'border-[#8C2D19] bg-[#8C2D19]/10 text-[#8C2D19]'
                      : 'border-[#DFCFAF] bg-[#FBF7EE] text-[#463631]'
                  }`}
                >
                  {t.rsvp.form.attendingNo}
                </button>
              </div>
            </div>

            {/* Ceremony Checkboxes */}
            {status === 'confirmed' && (
              <div>
                <span className="block text-xs font-semibold text-[#5C1420] mb-2">
                  {t.rsvp.form.eventsLabel}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {weddingData.events.map((evt) => {
                    const checked = selectedEvents.includes(evt.id);
                    return (
                      <label
                        key={evt.id}
                        className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs sm:text-sm cursor-pointer transition-colors ${
                          checked
                            ? 'border-[#5C1420] bg-[#5C1420]/5 font-medium text-[#5C1420]'
                            : 'border-[#DFCFAF] bg-[#FBF7EE] text-[#463631]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleEvent(evt.id)}
                          className="accent-[#5C1420]"
                        />
                        <span className="truncate">{evt.title[language]}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Message & Submit */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
              <div className="sm:col-span-8">
                <label htmlFor="rsvp-msg" className="block text-xs font-semibold text-[#5C1420] mb-1.5">
                  {t.rsvp.form.messageLabel}
                </label>
                <input
                  id="rsvp-msg"
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.rsvp.form.messagePlaceholder}
                  className="w-full rounded-lg border border-[#DFCFAF] bg-[#FBF7EE] px-3.5 py-2.5 text-sm text-[#241816] focus:border-[#B68938] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-4">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#5C1420] px-5 py-2.5 text-sm font-semibold text-[#FBF7EE] hover:bg-[#470E18] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68938]"
                >
                  <Send className="h-4 w-4" />
                  <span>{t.rsvp.form.submitButton}</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
