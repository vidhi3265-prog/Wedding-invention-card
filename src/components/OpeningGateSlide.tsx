import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import { Language, weddingData } from '../data/weddingData';
import { TranslationDictionary } from '../data/translations';
import { audioEngine } from '../utils/classicalAudioEngine';
import { FireworksBackdrop } from './FireworksBackdrop';
import {
  FloatingPetals,
  GlowingDiya,
  KalashDivider,
  MarigoldToran,
  ResilientImage,
  RoyalWaxSeal,
} from './RoyalOrnaments';

interface OpeningGateSlideProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: TranslationDictionary;
  guestName?: string;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  onOpenInvitation: () => void;
}

const LANGUAGES: Language[] = ['gu', 'hi', 'en'];

export const OpeningGateSlide: React.FC<OpeningGateSlideProps> = ({
  language,
  onLanguageChange,
  t,
  guestName,
  isMusicPlaying,
  onToggleMusic,
  onOpenInvitation,
}) => {
  const [isOpeningDoors, setIsOpeningDoors] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleOpen = () => {
    if (isOpeningDoors) return;
    audioEngine.playBrassTap();
    setIsOpeningDoors(true);
    const delayMs = prefersReducedMotion ? 140 : 1200;
    window.setTimeout(() => {
      onOpenInvitation();
    }, delayMs);
  };

  return (
    <section
      className="relative min-h-screen w-full overflow-hidden bg-[#26060B] text-[#FBF4E4] flex flex-col justify-between"
      style={{ perspective: '1600px' }}
    >
      {/* Golden Mandap & Fireworks Revealed Behind the Carved Doors */}
      <div className="absolute inset-0 z-0">
        <ResilientImage
          src={weddingData.images.royalMandapHero}
          alt="Royal Ayodhya Mandap Revealed"
          className="h-full w-full object-cover opacity-55"
          fallbackTitle={weddingData.sanskritInvocation}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2A070D]/80 via-[#3B0B13]/45 to-[#22050A]/90" />
        <FireworksBackdrop intensity="celebration" />
      </div>

      {/* Visible Carved Left Royal Palace Door */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%', rotateY: 0 }}
        animate={{
          x: isOpeningDoors ? '-100%' : '0%',
          rotateY: isOpeningDoors && !prefersReducedMotion ? 22 : 0,
        }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'left center' }}
        className="pointer-events-none fixed inset-y-0 left-0 z-10 w-1/2 border-r-2 border-[#D4AF37]/80 bg-gradient-to-r from-[#26060C] via-[#450D17] to-[#591320] shadow-[12px_0_40px_rgba(0,0,0,0.65)]"
      >
        <div className="h-full w-full p-4 sm:p-8 lg:p-12 flex items-center justify-end">
          <div className="relative h-[86%] w-full max-w-md rounded-tl-[8rem] border-2 border-[#D4AF37]/50 bg-[#320810]/65 p-3 sm:p-5">
            <div className="h-full w-full rounded-tl-[7rem] border border-[#D4AF37]/35 flex items-center justify-end pr-3 sm:pr-6">
              {/* Ornate Carved Panel Grid */}
              <div className="hidden sm:grid grid-cols-2 gap-3 w-2/3 h-3/4 opacity-40 mr-6">
                <div className="border border-[#D4AF37]/60 rounded-t-full" />
                <div className="border border-[#D4AF37]/60 rounded-t-full" />
                <div className="border border-[#D4AF37]/60 rounded-md" />
                <div className="border border-[#D4AF37]/60 rounded-md" />
              </div>
              {/* Brass Ring Knocker */}
              <div className="flex flex-col items-center gap-1">
                <div className="h-4 w-4 rounded-full bg-[#D4AF37] shadow-md" />
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full border-[3px] border-[#E5C158] bg-[#24050A]/80 shadow-lg" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Visible Carved Right Royal Palace Door */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%', rotateY: 0 }}
        animate={{
          x: isOpeningDoors ? '100%' : '0%',
          rotateY: isOpeningDoors && !prefersReducedMotion ? -22 : 0,
        }}
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'right center' }}
        className="pointer-events-none fixed inset-y-0 right-0 z-10 w-1/2 border-l-2 border-[#D4AF37]/80 bg-gradient-to-l from-[#26060C] via-[#450D17] to-[#591320] shadow-[-12px_0_40px_rgba(0,0,0,0.65)]"
      >
        <div className="h-full w-full p-4 sm:p-8 lg:p-12 flex items-center justify-start">
          <div className="relative h-[86%] w-full max-w-md rounded-tr-[8rem] border-2 border-[#D4AF37]/50 bg-[#320810]/65 p-3 sm:p-5">
            <div className="h-full w-full rounded-tr-[7rem] border border-[#D4AF37]/35 flex items-center justify-start pl-3 sm:pl-6">
              {/* Brass Ring Knocker */}
              <div className="flex flex-col items-center gap-1">
                <div className="h-4 w-4 rounded-full bg-[#D4AF37] shadow-md" />
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full border-[3px] border-[#E5C158] bg-[#24050A]/80 shadow-lg" />
              </div>
              <div className="hidden sm:grid grid-cols-2 gap-3 w-2/3 h-3/4 opacity-40 ml-6">
                <div className="border border-[#D4AF37]/60 rounded-t-full" />
                <div className="border border-[#D4AF37]/60 rounded-t-full" />
                <div className="border border-[#D4AF37]/60 rounded-md" />
                <div className="border border-[#D4AF37]/60 rounded-md" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Luminous Golden Seam Bloom when Doors Part */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.25, scaleX: 1 }}
        animate={{
          opacity: isOpeningDoors ? 0.95 : 0.25,
          scaleX: isOpeningDoors ? 18 : 1,
        }}
        transition={{ duration: 0.9 }}
        className="pointer-events-none fixed inset-y-0 left-1/2 z-10 w-2 -translate-x-1/2 bg-gradient-to-b from-transparent via-[#F6E3A1] to-transparent blur-md"
      />

      {/* Subtle Floating Petals & Soft Top Fireworks Glow */}
      <div className="pointer-events-none fixed inset-0 z-10">
        <FireworksBackdrop intensity="subtle" />
        <FloatingPetals variant="gold-maroon" />
      </div>

      {/* Top Bar Controls inside Opening Screen */}
      <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-4 pt-5 sm:px-8">
        <span className="text-xs sm:text-sm tracking-widest text-[#F0D9A6]">
          {weddingData.ganeshaInvocation[language]}
        </span>

        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-md border border-[#D4AF37]/45 bg-[#24060B]/85 p-0.5 backdrop-blur-sm"
          >
            {LANGUAGES.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onLanguageChange(lang)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === lang
                    ? 'bg-[#D4AF37] text-[#24060B] font-semibold'
                    : 'text-[#F3EAD8]/85 hover:text-white'
                }`}
              >
                {t.languageNames[lang]}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={isMusicPlaying}
            aria-label={isMusicPlaying ? t.musicOn : t.musicOff}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#D4AF37]/45 bg-[#24060B]/85 px-3 py-1.5 text-xs font-medium text-[#FBF7EE] hover:border-[#D4AF37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-3.5 w-3.5 text-[#D4AF37]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-[#EBD6A7]" />
            )}
            <span className="hidden sm:inline">{isMusicPlaying ? t.musicOn : t.musicOff}</span>
          </button>
        </div>
      </div>

      {/* Central Wax-Seal Kankotri Medallion Over the Doors */}
      <main className="relative z-20 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{
            opacity: isOpeningDoors ? 0 : 1,
            scale: isOpeningDoors ? 1.05 : 1,
          }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-xl overflow-hidden rounded-2xl border-2 border-[#D4AF37]/80 bg-gradient-to-b from-[#FCF5E5] via-[#F7EAD0] to-[#EFE0BE] px-6 pb-8 pt-4 sm:px-10 sm:pb-9 text-[#2B1713] shadow-[0_26px_70px_rgba(0,0,0,0.65)]"
        >
          <MarigoldToran className="w-full h-8 mb-2" />

          <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#8C1D24]">
            {t.opening.eyebrow}
          </p>

          <p className="mt-2 font-display text-base sm:text-lg font-semibold text-[#5C1420]">
            {t.opening.shlokaLine}
          </p>
          <p className="mt-1 text-xs sm:text-sm text-[#664A3E] max-w-md mx-auto leading-relaxed">
            {t.opening.shlokaMeaning}
          </p>

          <KalashDivider className="mx-auto my-4 max-w-[210px]" />

          {guestName ? (
            <p className="mb-2 text-base sm:text-lg font-medium text-[#1D5B44]">
              {t.opening.greetingPrefix}{' '}
              <span className="font-semibold text-[#5C1420] underline decoration-[#B68938]/70 underline-offset-4">
                {guestName}
              </span>
            </p>
          ) : null}

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wide text-[#4A0D17] text-balance">
            {weddingData.groom.firstName[language]} &amp; {weddingData.bride.firstName[language]}
          </h1>
          <p className="mt-2 text-sm sm:text-base font-medium text-[#5C4137] max-w-md mx-auto">
            {t.opening.subtitle}
          </p>
          <p className="mt-1 text-xs sm:text-sm font-semibold text-[#8D6321]">
            {weddingData.weddingDateDisplay[language]}
            <span aria-hidden="true"> · </span>
            {weddingData.vikramSamvat[language]}
          </p>

          {/* Interactive Royal Wax Seal Button */}
          <div className="mt-6 flex flex-col items-center gap-2.5">
            <motion.button
              type="button"
              onClick={handleOpen}
              disabled={isOpeningDoors}
              aria-label={t.opening.openButton}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.06, rotate: 2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              className="group relative flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C1D24] disabled:opacity-75"
            >
              <RoyalWaxSeal className="h-22 w-22 sm:h-24 sm:w-24 drop-shadow-[0_10px_18px_rgba(92,20,32,0.45)] transition-transform" />
              <span className="mt-2 rounded-lg bg-[#5C1420] px-6 py-2.5 text-sm sm:text-base font-semibold text-[#FBF4E4] shadow-md group-hover:bg-[#7A1B2B] transition-colors whitespace-nowrap">
                {t.opening.openButton}
              </span>
            </motion.button>
            <p className="text-xs font-medium text-[#664A3E]">{t.opening.sealCaption}</p>
            <p className="text-[11px] text-[#7A5E50]">{t.opening.audioHint}</p>
          </div>
        </motion.div>
      </main>

      {/* Bottom Glowing Brass Diyas */}
      <footer className="relative z-20 mx-auto flex w-full max-w-4xl items-end justify-center gap-8 sm:gap-16 pb-4">
        <GlowingDiya className="w-9 h-9 sm:w-11 sm:h-11" />
        <GlowingDiya className="w-11 h-11 sm:w-13 sm:h-13" />
        <GlowingDiya className="w-9 h-9 sm:w-11 sm:h-11" />
      </footer>
    </section>
  );
};
