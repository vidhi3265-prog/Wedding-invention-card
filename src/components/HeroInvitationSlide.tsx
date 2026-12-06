import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Calendar, CalendarPlus, MapPin } from 'lucide-react';
import { Language, weddingData } from '../data/weddingData';
import { TranslationDictionary } from '../data/translations';
import { downloadWeddingCalendarEvent } from '../utils/calendarExport';
import { KalashDivider, MandalaCrest, MarigoldToran, ResilientImage } from './RoyalOrnaments';

interface HeroInvitationSlideProps {
  language: Language;
  t: TranslationDictionary;
  guestName?: string;
  onNext: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getTimeRemaining(targetISO: string): TimeRemaining {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (diff <= 0 || Number.isNaN(diff)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

let hasCountdownRevealedThisVisit = false;

export const HeroInvitationSlide: React.FC<HeroInvitationSlideProps> = ({
  language,
  t,
  guestName,
  onNext,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [countdown, setCountdown] = useState<TimeRemaining>(() =>
    getTimeRemaining(weddingData.weddingDateISO)
  );
  const [isCountdownRevealed, setIsCountdownRevealed] = useState<boolean>(
    () => Boolean(prefersReducedMotion) || hasCountdownRevealedThisVisit
  );
  const countdownSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getTimeRemaining(weddingData.weddingDateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || hasCountdownRevealedThisVisit) {
      hasCountdownRevealedThisVisit = true;
      setIsCountdownRevealed(true);
      return;
    }

    const target = countdownSectionRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') {
      hasCountdownRevealedThisVisit = true;
      setIsCountdownRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          hasCountdownRevealedThisVisit = true;
          setIsCountdownRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35, rootMargin: '0px 0px -36px 0px' }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col justify-center px-4 py-5 sm:px-8 sm:py-6">
      {/* Ornate Antique Kankotri Sheet */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-[#D4AF37]/60 bg-gradient-to-b from-[#FFFDF7] to-[#FAF0DC] px-5 pb-6 pt-3 sm:px-9 sm:pb-8 shadow-sm">
        <MandalaCrest className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 opacity-12 animate-mandala-slow" />
        <MarigoldToran className="w-full h-8 mb-3" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-stretch">
          {/* Left Column: Kankotri Letter, Couple Names & Panchang Muhurat */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <p className="font-display text-sm sm:text-base font-semibold tracking-wider text-[#8C1D24]">
                {weddingData.ganeshaInvocation[language]}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#664A3E]">
                {t.hero.blessingLine}
              </p>

              {guestName ? (
                <p className="mt-2.5 text-sm sm:text-base font-medium text-[#1D5B44]">
                  {t.hero.personalizedWelcome}{' '}
                  <span className="font-semibold text-[#5C1420]">{guestName}</span>
                </p>
              ) : null}

              {/* Authentic Unfolded Kankotri Letter Box */}
              <div className="mt-4 rounded-xl border border-[#D8BE8B] bg-[#FBF4E4]/75 p-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#8C1D24]">
                  {weddingData.kankotriLetter.heading[language]}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#3E2720]">
                  {weddingData.kankotriLetter.body[language]}
                </p>
              </div>

              {/* Groom & Bride Names with Parents */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-11 gap-3 items-center">
                <div className="sm:col-span-5">
                  <h1 className="font-display text-2xl sm:text-[1.7rem] leading-snug font-bold text-[#4A0D17]">
                    {weddingData.groom.fullName[language]}
                  </h1>
                  <p className="mt-0.5 text-xs text-[#664A3E]">
                    {t.hero.parentsPrefixGroom}
                  </p>
                </div>

                <div className="sm:col-span-1 flex items-center sm:justify-center">
                  <span className="font-editorial italic text-xl font-semibold text-[#B68938]">
                    {t.hero.wedsWord}
                  </span>
                </div>

                <div className="sm:col-span-5">
                  <h2 className="font-display text-2xl sm:text-[1.7rem] leading-snug font-bold text-[#4A0D17]">
                    {weddingData.bride.fullName[language]}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#664A3E]">
                    {t.hero.parentsPrefixBride}
                  </p>
                </div>
              </div>

              <KalashDivider className="my-4 max-w-xs" />

              {/* Panchang & Venue Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#241816]">
                <div className="flex items-start gap-2.5">
                  <Calendar className="h-4 w-4 text-[#B68938] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#4A0D17]">{weddingData.weddingDateDisplay[language]}</p>
                    <p className="text-xs text-[#664A3E]">{weddingData.muhuratTime[language]}</p>
                    <p className="text-xs text-[#8D6321] font-medium">
                      {weddingData.vikramSamvat[language]} · {weddingData.tithi[language]}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#B68938] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#4A0D17]">{weddingData.venue.name[language]}</p>
                    <p className="text-xs text-[#664A3E]">{weddingData.venue.cityStatePin[language]}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#D8BE8B]/75 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center gap-2 rounded-lg bg-[#5C1420] px-5 py-2.5 text-sm font-semibold text-[#FBF4E4] hover:bg-[#470E18] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{t.hero.exploreButton}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => downloadWeddingCalendarEvent(language)}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D8BE8B] bg-[#FBF4E4] px-4 py-2.5 text-sm font-medium text-[#5C1420] hover:border-[#B68938] transition-colors cursor-pointer whitespace-nowrap"
              >
                <CalendarPlus className="h-4 w-4 text-[#B68938]" />
                <span>{t.hero.addCalendarButton}</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Warm Golden Royal Mandap Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <div className="relative h-full w-full min-h-[270px] max-h-[430px] overflow-hidden rounded-t-[10rem] rounded-b-xl border-2 border-[#C6932F]/75 bg-[#3B0B13] p-2 shadow-md">
              <div className="h-full w-full overflow-hidden rounded-t-[9.5rem] rounded-b-lg">
                <ResilientImage
                  src={weddingData.images.royalMandapHero}
                  alt="Grand Royal Ayodhya Mandap"
                  className="h-full w-full object-cover object-center"
                  fallbackTitle={weddingData.sanskritInvocation}
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll-Triggered Reveal Wedding Day Countdown Section */}
        <div
          ref={countdownSectionRef}
          className="mt-6 pt-5 border-t border-[#D8BE8B]/75 flex flex-col items-center"
        >
          {/* Step 1: Heading fades in first */}
          <motion.p
            initial={
              prefersReducedMotion || hasCountdownRevealedThisVisit
                ? false
                : { opacity: 0, y: 10 }
            }
            animate={
              isCountdownRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
            }
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 text-center text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#8C1D24]"
          >
            {countdown.isPast ? t.hero.ceremonyStarted : t.hero.countdownTitle}
          </motion.p>

          {/* Step 2: Burgundy countdown card with upward slide, fade-in & subtle golden glow */}
          <div className="relative w-full max-w-md">
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={
                isCountdownRevealed
                  ? prefersReducedMotion
                    ? { opacity: 0.22 }
                    : { opacity: [0, 0.78, 0.25], scale: [0.95, 1.03, 1] }
                  : { opacity: 0, scale: 0.95 }
              }
              transition={{ duration: 1.25, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute -inset-2 rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.42)_0%,rgba(212,175,55,0.14)_55%,transparent_80%)] blur-md"
            />

            <motion.div
              initial={
                prefersReducedMotion || hasCountdownRevealedThisVisit
                  ? false
                  : { opacity: 0, y: 26 }
              }
              animate={
                isCountdownRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }
              }
              transition={{ duration: 0.58, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-xl border border-[#D8BE8B] bg-[#5C1420] px-4 py-3.5 sm:px-6 text-[#FBF4E4] shadow-[0_8px_28px_rgba(92,20,32,0.22)]"
            >
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {[
                  { value: countdown.days, label: t.hero.countdownUnits.days },
                  { value: pad(countdown.hours), label: t.hero.countdownUnits.hours },
                  { value: pad(countdown.minutes), label: t.hero.countdownUnits.minutes },
                  { value: pad(countdown.seconds), label: t.hero.countdownUnits.seconds },
                ].map((unit, idx) => (
                  <motion.div
                    key={unit.label}
                    initial={
                      prefersReducedMotion || hasCountdownRevealedThisVisit
                        ? false
                        : { opacity: 0, y: 14, scale: 0.94 }
                    }
                    animate={
                      isCountdownRevealed
                        ? { opacity: 1, y: 0, scale: 1 }
                        : { opacity: 0, y: 14, scale: 0.94 }
                    }
                    transition={{
                      duration: 0.45,
                      delay: 0.42 + idx * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="rounded-lg border border-[#D4AF37]/30 bg-[#470E18]/75 px-2 py-2.5 text-center"
                  >
                    <div className="overflow-hidden font-display text-xl sm:text-2xl font-semibold text-[#F6E3A1] tabular-nums leading-none">
                      <motion.span
                        key={String(unit.value)}
                        initial={
                          isCountdownRevealed && !prefersReducedMotion
                            ? { opacity: 0.6, y: 3 }
                            : false
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="inline-block"
                      >
                        {unit.value}
                      </motion.span>
                    </div>
                    <div className="mt-1.5 text-[10px] sm:text-[11px] text-[#EADAC0]">
                      {unit.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
