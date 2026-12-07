import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Language, weddingData } from './data/weddingData';
import { translations } from './data/translations';
import { audioEngine } from './utils/classicalAudioEngine';
import { loadRsvps, resetSampleRsvps, RsvpEntry, saveRsvp } from './utils/rsvpStorage';
import { TopBar } from './components/TopBar';
import { OpeningGateSlide } from './components/OpeningGateSlide';
import { HeroInvitationSlide } from './components/HeroInvitationSlide';
import { CoupleProfilesSlide } from './components/CoupleProfilesSlide';
import { EventsJourneySlide } from './components/EventsJourneySlide';
import { VenueSlide } from './components/VenueSlide';
import { RsvpSlide } from './components/RsvpSlide';
import { FinalBlessingsSlide } from './components/FinalBlessingsSlide';
import { OrganizerDashboardModal } from './components/OrganizerDashboardModal';

const LANGUAGE_STORAGE_KEY = 'ram_sita_vivah_language';
const TOTAL_SLIDES = 7;

/**
 * Visual guidance for guests who may not realize the invitation is swipeable.
 * Slide 0 opens the invitation by swiping left; middle slides support both
 * directions; the final slide can be swiped right to go back.
 */
function SwipeGuide({
  currentSlide,
  prefersReducedMotion,
  visible,
}: {
  currentSlide: number;
  prefersReducedMotion: boolean | null;
  visible: boolean;
}) {
  if (!visible) return null;

  const isOpening = currentSlide === 0;
  const isFinal = currentSlide === TOTAL_SLIDES - 1;
  const handMovement = isOpening
    ? [0, -13, 0]
    : isFinal
      ? [0, 13, 0]
      : [0, -9, 9, 0];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-[100] flex justify-center px-3">
      <div className="flex max-w-full flex-col items-center gap-1.5 rounded-full border border-[#C5A46D]/45 bg-[#FBF4E9]/95 px-4 py-2.5 text-[#765B48] shadow-lg backdrop-blur-sm sm:px-5 sm:py-3">
        <motion.div
          aria-hidden="true"
          className="text-2xl leading-none sm:text-3xl"
          animate={{ x: prefersReducedMotion ? 0 : handMovement }}
          transition={{
            duration: 1.5,
            repeat: prefersReducedMotion ? 0 : Infinity,
            ease: 'easeInOut',
          }}
        >
          <span role="img" aria-label="swipe hand">👆</span>
        </motion.div>

        {isOpening ? (
          <span className="text-center text-[11px] font-medium sm:text-xs">
            Swipe left to open invitation <span aria-hidden="true">←</span>
          </span>
        ) : isFinal ? (
          <span className="text-center text-[11px] font-medium sm:text-xs">
            <span aria-hidden="true">←</span> Swipe right to go back
          </span>
        ) : (
          <div className="flex items-center justify-center gap-2 whitespace-nowrap text-[9px] font-medium sm:gap-3 sm:text-xs">
            <span><span aria-hidden="true">←</span> Swipe right: Previous</span>
            <span className="h-3.5 w-px bg-[#C5A46D]/70" />
            <span>Swipe left: Next <span aria-hidden="true">→</span></span>
          </div>
        )}
      </div>
    </div>
  );
}

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'gu' || saved === 'hi' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return weddingData.defaultLanguage;
}

function getGuestNameFromUrl(): string {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  return (params.get('guest') || params.get('to') || '').trim();
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);
  const [rsvpEntries, setRsvpEntries] = useState<RsvpEntry[]>(() => loadRsvps());
  const [isOrganizerOpen, setIsOrganizerOpen] = useState<boolean>(false);
  const [dismissedGuideSlides, setDismissedGuideSlides] = useState<number[]>([]);
  const guestName = getGuestNameFromUrl();
  const touchStartX = useRef<number | null>(null);
  const prevSlideRef = useRef<number>(0);
  const prefersReducedMotion = useReducedMotion();

  const t = translations[language];

  useEffect(() => {
    audioEngine.configure(weddingData.audio.customAudioUrl);
    return () => {
      audioEngine.stop();
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  // Play gentle santoor chime when transitioning between slides (after opening)
  useEffect(() => {
    if (prevSlideRef.current !== currentSlide) {
      if (currentSlide > 0 && prevSlideRef.current > 0) {
        audioEngine.playSlideChime();
      }
      prevSlideRef.current = currentSlide;
    }
  }, [currentSlide]);

  // Tactile soft brass tap on interactive button/tab clicks
  const handleGlobalClickCapture = useCallback((e: React.MouseEvent) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    const clickable = target.closest('button, a, [role="tab"]');
    if (!clickable) return;
    if ((clickable as HTMLButtonElement).disabled) return;
    // Opening gate button plays its own dedicated tap + temple bell
    if (clickable.getAttribute('aria-label') === t.opening.openButton) return;
    audioEngine.playBrassTap();
  }, [t.opening.openButton]);

  const handleToggleMusic = useCallback(() => {
    if (isMusicPlaying) {
      audioEngine.stop();
      setIsMusicPlaying(false);
    } else {
      audioEngine.start();
      setIsMusicPlaying(true);
    }
  }, [isMusicPlaying]);

  const handleOpenInvitation = useCallback(() => {
    audioEngine.playTempleBell();
    if (!audioEngine.isPlaying()) {
      audioEngine.start();
      setIsMusicPlaying(true);
    }
    setCurrentSlide(1);
  }, []);

  const goToSlide = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, idx));
    setCurrentSlide(clamped);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentSlide((prev) => Math.max(0, prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(TOTAL_SLIDES - 1, prev + 1));
  }, []);

  // Desktop keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isOrganizerOpen) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'ArrowRight') {
        if (currentSlide === 0) {
          handleOpenInvitation();
        } else {
          handleNext();
        }
      } else if (e.key === 'ArrowLeft' && currentSlide > 0) {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide, isOrganizerOpen, handleNext, handlePrev, handleOpenInvitation]);

  // Mobile horizontal swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || isOrganizerOpen) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) < 55) return;

    // Dismiss the hint only on the slide the visitor has actually swiped.
    setDismissedGuideSlides((previous) =>
      previous.includes(currentSlide) ? previous : [...previous, currentSlide]
    );

    if (delta < 0) {
      if (currentSlide === 0) {
        handleOpenInvitation();
      } else {
        handleNext();
      }
    } else if (delta > 0 && currentSlide > 0) {
      handlePrev();
    }
  };

  const handleSubmitRsvp = useCallback(
    (entry: Omit<RsvpEntry, 'id' | 'submittedAt'>) => {
      const result = saveRsvp(entry);
      setRsvpEntries(result.entries);
      return result;
    },
    []
  );

  const handleResetSample = useCallback(() => {
    setRsvpEntries(resetSampleRsvps());
  }, []);

  const fontClass =
    language === 'gu' ? 'font-gu' : language === 'hi' ? 'font-hi' : 'font-editorial';

  if (currentSlide === 0) {
    return (
      <div
        className={`min-h-screen w-full ${fontClass}`}
        onClickCapture={handleGlobalClickCapture}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <OpeningGateSlide
          language={language}
          onLanguageChange={setLanguage}
          t={t}
          guestName={guestName}
          isMusicPlaying={isMusicPlaying}
          onToggleMusic={handleToggleMusic}
          onOpenInvitation={handleOpenInvitation}
        />
        <SwipeGuide
          currentSlide={currentSlide}
          prefersReducedMotion={prefersReducedMotion}
          visible={!dismissedGuideSlides.includes(currentSlide)}
        />
      </div>
    );
  }

  return (
    <div
      className={`flex min-h-screen flex-col bg-[#FBF4E4] archival-paper-grain text-[#241816] ${fontClass}`}
      onClickCapture={handleGlobalClickCapture}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <TopBar
        language={language}
        onLanguageChange={setLanguage}
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={handleToggleMusic}
        currentSlide={currentSlide}
        onSelectSlide={goToSlide}
        t={t}
      />

      <main className="flex flex-1 items-center justify-center overflow-y-auto royal-scroll">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentSlide}-${language}`}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -18 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            {currentSlide === 1 && (
              <HeroInvitationSlide
                language={language}
                t={t}
                guestName={guestName}
                onNext={() => goToSlide(2)}
              />
            )}
            {currentSlide === 2 && <CoupleProfilesSlide language={language} t={t} />}
            {currentSlide === 3 && <EventsJourneySlide language={language} t={t} />}
            {currentSlide === 4 && <VenueSlide language={language} t={t} />}
            {currentSlide === 5 && (
              <RsvpSlide
                language={language}
                t={t}
                guestName={guestName}
                entries={rsvpEntries}
                onSubmitRsvp={handleSubmitRsvp}
                onOpenDashboard={() => setIsOrganizerOpen(true)}
              />
            )}
            {currentSlide === 6 && (
              <FinalBlessingsSlide
                language={language}
                t={t}
                rsvpEntries={rsvpEntries}
                onReplayGate={() => goToSlide(0)}
                onGoToRsvp={() => goToSlide(5)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <SwipeGuide
        currentSlide={currentSlide}
        prefersReducedMotion={prefersReducedMotion}
        visible={!dismissedGuideSlides.includes(currentSlide)}
      />

      <OrganizerDashboardModal
        isOpen={isOrganizerOpen}
        onClose={() => setIsOrganizerOpen(false)}
        entries={rsvpEntries}
        onResetSample={handleResetSample}
        language={language}
        t={t}
      />
    </div>
  );
}
