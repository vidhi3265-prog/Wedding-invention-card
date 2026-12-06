import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Copy, Flower2, HeartHandshake, RotateCcw, Send, Share2 } from 'lucide-react';
import { Language, weddingData } from '../data/weddingData';
import { TranslationDictionary } from '../data/translations';
import { audioEngine } from '../utils/classicalAudioEngine';
import { RsvpEntry } from '../utils/rsvpStorage';
import { FireworksBackdrop } from './FireworksBackdrop';
import { GlowingDiya, KalashDivider, MarigoldToran, ResilientImage } from './RoyalOrnaments';

interface FinalBlessingsSlideProps {
  language: Language;
  t: TranslationDictionary;
  rsvpEntries?: RsvpEntry[];
  onReplayGate: () => void;
  onGoToRsvp: () => void;
}

const BLESSINGS_COUNT_KEY = 'ram_sita_vivah_blessings_count';
const INITIAL_BLESSING_COUNT = 108;

function loadBlessingCount(): number {
  try {
    const raw = localStorage.getItem(BLESSINGS_COUNT_KEY);
    if (raw) {
      const parsed = Number.parseInt(raw, 10);
      if (!Number.isNaN(parsed) && parsed >= 0) return parsed;
    }
  } catch {
    // Ignore storage errors
  }
  return INITIAL_BLESSING_COUNT;
}

const SHOWER_PETALS = [
  { id: 1, left: '12%', dx: -24, delay: 0, color: '#D97706' },
  { id: 2, left: '24%', dx: 20, delay: 0.06, color: '#9F1239' },
  { id: 3, left: '36%', dx: -16, delay: 0.12, color: '#F59E0B' },
  { id: 4, left: '48%', dx: 26, delay: 0.04, color: '#BE123C' },
  { id: 5, left: '60%', dx: -20, delay: 0.1, color: '#D97706' },
  { id: 6, left: '72%', dx: 18, delay: 0.08, color: '#9F1239' },
  { id: 7, left: '84%', dx: -14, delay: 0.14, color: '#EAB308' },
  { id: 8, left: '30%', dx: 14, delay: 0.18, color: '#BE123C' },
  { id: 9, left: '54%', dx: -22, delay: 0.16, color: '#F59E0B' },
  { id: 10, left: '78%', dx: 22, delay: 0.2, color: '#D97706' },
];

export const FinalBlessingsSlide: React.FC<FinalBlessingsSlideProps> = ({
  language,
  t,
  rsvpEntries = [],
  onReplayGate,
  onGoToRsvp,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [blessingCount, setBlessingCount] = useState<number>(loadBlessingCount);
  const [burstKey, setBurstKey] = useState<number>(0);
  const [guestLinkName, setGuestLinkName] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const guestWishes = useMemo(
    () => rsvpEntries.filter((entry) => entry.message.trim().length > 0).slice(0, 3),
    [rsvpEntries]
  );

  const personalizedUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    const base = `${window.location.origin}${window.location.pathname}`;
    const trimmed = guestLinkName.trim();
    return trimmed ? `${base}?guest=${encodeURIComponent(trimmed)}` : base;
  }, [guestLinkName]);

  const handleOfferPushpanjali = () => {
    audioEngine.playTempleBell();
    setBurstKey((prev) => prev + 1);
    setBlessingCount((prev) => {
      const next = prev + 1;
      try {
        localStorage.setItem(BLESSINGS_COUNT_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleCopyInviteLink = async () => {
    if (!personalizedUrl) return;
    try {
      await navigator.clipboard.writeText(personalizedUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleWhatsAppShare = () => {
    if (!personalizedUrl) return;
    const coupleNames = `${weddingData.groom.firstName[language]} & ${weddingData.bride.firstName[language]}`;
    const greeting = guestLinkName.trim()
      ? `${t.opening.greetingPrefix} ${guestLinkName.trim()}\n`
      : '';
    const text = `${greeting}${coupleNames} — ${weddingData.weddingDateDisplay[language]}\n${personalizedUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="relative flex min-h-[calc(100vh-3.5rem)] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#2B070D] via-[#450D17] to-[#26060B] px-4 py-6 sm:px-8 sm:py-8">
      {/* Golden Fireworks Backdrop on Finale */}
      <FireworksBackdrop intensity="celebration" />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl border-2 border-[#D4AF37]/75 bg-gradient-to-b from-[#FCF5E5] via-[#F7EAD0] to-[#EFE0BE] px-6 pb-8 pt-4 sm:px-12 sm:pb-9 text-center shadow-[0_24px_64px_rgba(0,0,0,0.55)]"
      >
        {/* Pushpanjali Floral Shower Burst */}
        <AnimatePresence>
          {burstKey > 0 && !prefersReducedMotion && (
            <div
              key={burstKey}
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
              aria-hidden="true"
            >
              {SHOWER_PETALS.map((petal) => (
                <motion.div
                  key={petal.id}
                  style={{ left: petal.left, top: -18 }}
                  initial={{ y: -18, x: 0, opacity: 0, rotate: 0, scale: 0.8 }}
                  animate={{
                    y: ['0%', '100%'],
                    x: [0, petal.dx, -petal.dx * 0.5],
                    opacity: [0, 1, 0.9, 0],
                    rotate: [0, 180, 320],
                    scale: [0.85, 1.15, 0.95],
                  }}
                  transition={{
                    duration: 2.3,
                    delay: petal.delay,
                    ease: 'easeOut',
                  }}
                  className="absolute"
                >
                  <svg width="16" height="22" viewBox="0 0 16 22" fill="none">
                    <path
                      d="M8 1C12 5 15 10.5 13 16C11.5 19.5 4.5 19.5 3 16C1 10.5 4 5 8 1Z"
                      fill={petal.color}
                    />
                  </svg>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>

        <MarigoldToran className="w-full h-8 mb-3" />

        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#8C1D24]">
          {t.blessings.eyebrow}
        </p>

        <div className="mx-auto my-4 h-40 w-56 sm:h-48 sm:w-72 overflow-hidden rounded-t-full rounded-b-xl border-2 border-[#C6932F]/75 bg-[#3B0B13] p-1.5 shadow-sm">
          <ResilientImage
            src={weddingData.images.royalMandapHero}
            alt="Royal Ayodhya Mandap Blessings"
            className="h-full w-full rounded-t-full rounded-b-lg object-cover"
            fallbackTitle={weddingData.sanskritInvocation}
          />
        </div>

        <p className="font-display text-lg sm:text-xl font-semibold text-[#5C1420]">
          {t.blessings.sanskritVerse}
        </p>
        <p className="mt-1 text-sm text-[#664A3E] max-w-xl mx-auto">
          {t.blessings.verseTranslation}
        </p>

        <KalashDivider className="mx-auto my-4 max-w-[200px]" />

        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#4A0D17]">
          {weddingData.groom.firstName[language]} &amp; {weddingData.bride.firstName[language]}
        </h2>
        <p className="mt-0.5 text-sm font-medium text-[#8D6321]">
          {weddingData.weddingDateDisplay[language]}
        </p>

        <blockquote className="mt-3 font-editorial italic text-xl sm:text-2xl text-[#5C1420] max-w-2xl mx-auto">
          {t.blessings.presenceQuote}
        </blockquote>
        <p className="mt-1.5 text-sm text-[#463631] max-w-xl mx-auto">
          {t.blessings.closingMessage}
        </p>

        {/* Interactive Pushpanjali (Floral Blessing) Action */}
        <div className="mt-5 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={handleOfferPushpanjali}
            className="inline-flex items-center gap-2 rounded-full border border-[#B68938] bg-gradient-to-r from-[#6D1726] via-[#5C1420] to-[#6D1726] px-5 py-2.5 text-sm font-semibold text-[#F6E3A1] shadow-sm hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
          >
            <Flower2 className="h-4 w-4 text-[#F6E3A1]" />
            <span>{t.blessings.pushpanjaliButton}</span>
          </button>
          <p className="text-xs font-medium text-[#8D6321] tabular-nums">
            ✦ {blessingCount} {t.blessings.pushpanjaliCountLabel}
          </p>
        </div>

        {/* Live Guest Wishes Wall */}
        {guestWishes.length > 0 && (
          <div className="mt-6 border-t border-[#D8BE8B]/75 pt-5 text-left">
            <p className="mb-3 flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8C1D24]">
              <HeartHandshake className="h-3.5 w-3.5 text-[#B68938]" />
              <span>{t.blessings.wishesHeading}</span>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {guestWishes.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-xl border border-[#D8BE8B]/80 bg-[#FFFDF7]/85 px-3.5 py-2.5 shadow-xs"
                >
                  <p className="text-xs italic leading-relaxed text-[#3E2720] line-clamp-3">
                    “{entry.message}”
                  </p>
                  <p className="mt-1.5 text-[11px] font-semibold text-[#5C1420]">
                    — {entry.guestName}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Personalized Guest Invite Link Generator & WhatsApp Share */}
        <div className="mt-6 rounded-xl border border-[#D8BE8B] bg-[#FFFDF7]/80 p-4 text-left">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8C1D24]">
            {t.blessings.shareTitle}
          </p>
          <div className="mt-2.5 flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={guestLinkName}
              onChange={(e) => setGuestLinkName(e.target.value)}
              placeholder={t.blessings.sharePlaceholder}
              className="flex-1 rounded-lg border border-[#D8BE8B] bg-[#FBF7EE] px-3 py-2 text-xs sm:text-sm text-[#241816] placeholder:text-[#8E796F] focus:border-[#5C1420] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleCopyInviteLink}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D8BE8B] bg-[#FBF4E4] px-3.5 py-2 text-xs font-semibold text-[#5C1420] hover:border-[#B68938] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedLink ? (
                <Check className="h-3.5 w-3.5 text-[#1D5B44]" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-[#B68938]" />
              )}
              <span>{copiedLink ? t.blessings.copiedInviteLink : t.blessings.copyInviteLink}</span>
            </button>
            <button
              type="button"
              onClick={handleWhatsAppShare}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1D5B44] px-3.5 py-2 text-xs font-semibold text-[#FBF4E4] hover:bg-[#164835] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>{t.blessings.whatsappShare}</span>
            </button>
          </div>
        </div>

        <div className="mt-5 text-xs sm:text-sm text-[#664A3E]">
          <span>{t.blessings.hostedBy}</span>
          <span aria-hidden="true"> · </span>
          <span className="font-semibold text-[#241816]">
            {weddingData.contact.familyHostName[language]}
          </span>
          <span aria-hidden="true"> · </span>
          <span className="tabular-nums">{weddingData.contact.phone}</span>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onGoToRsvp}
            className="inline-flex items-center gap-2 rounded-lg bg-[#5C1420] px-5 py-2.5 text-sm font-semibold text-[#FBF4E4] hover:bg-[#470E18] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Send className="h-4 w-4" />
            <span>{t.blessings.rsvpShortcut}</span>
          </button>
          <button
            type="button"
            onClick={onReplayGate}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D8BE8B] bg-[#FBF4E4] px-4 py-2.5 text-sm font-medium text-[#5C1420] hover:border-[#B68938] transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" />
            <span>{t.blessings.replayGate}</span>
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-8" aria-hidden="true">
          <GlowingDiya className="h-8 w-8" />
          <GlowingDiya className="h-9 w-9" />
          <GlowingDiya className="h-8 w-8" />
        </div>
      </motion.div>
    </div>
  );
};
