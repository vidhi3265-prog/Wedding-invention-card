import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, Heart, Sparkles, X } from 'lucide-react';
import { Language, PersonProfile, weddingData } from '../data/weddingData';
import { TranslationDictionary } from '../data/translations';
import { KalashDivider, MarigoldToran, ResilientImage } from './RoyalOrnaments';

interface CoupleProfilesSlideProps {
  language: Language;
  t: TranslationDictionary;
}

interface ProfileCardProps {
  person: PersonProfile;
  roleLabel: string;
  parentsLabel: string;
  hometownLabel: string;
  language: Language;
  delay: number;
}

const ProfileCard: React.FC<ProfileCardProps> = ({
  person,
  roleLabel,
  parentsLabel,
  hometownLabel,
  language,
  delay,
}) => (
  <motion.article
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.45, delay }}
    className="flex flex-col sm:flex-row gap-5 rounded-2xl border-2 border-[#D8BE8B] bg-gradient-to-b from-[#FFFDF7] to-[#FAF0DC] px-5 pb-6 pt-3 shadow-sm relative overflow-hidden"
  >
    <div className="mx-auto sm:mx-0 w-40 sm:w-44 shrink-0 pt-2">
      <div className="aspect-[3/4] overflow-hidden rounded-t-full rounded-b-xl border-2 border-[#C6932F]/75 bg-[#F2E4C9] p-1.5">
        <ResilientImage
          src={person.photo}
          alt={person.fullName[language]}
          className="h-full w-full rounded-t-full rounded-b-lg object-cover object-top"
          fallbackTitle={person.firstName[language]}
        />
      </div>
    </div>

    <div className="flex flex-1 flex-col justify-between text-center sm:text-left pt-2">
      <div>
        <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8C1D24]">
          {roleLabel}
          <span aria-hidden="true"> · </span>
          <span className="text-[#664A3E] normal-case tracking-normal font-medium">
            {hometownLabel}: {person.hometown[language]}
          </span>
        </p>

        <h3 className="mt-1.5 font-display text-2xl sm:text-[1.65rem] font-bold text-[#4A0D17] leading-snug">
          {person.fullName[language]}
        </h3>

        <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#463631]">
          {person.bio[language]}
        </p>
      </div>

      <div className="mt-4 pt-3.5 border-t border-[#D8BE8B]/75 space-y-1 text-xs sm:text-sm">
        <p className="font-semibold text-[#5C1420]">{parentsLabel}</p>
        <p className="text-[#241816]">{person.motherName[language]}</p>
        <p className="text-[#241816]">{person.fatherName[language]}</p>
        <p className="pt-1 text-xs italic text-[#664A3E]">{person.grandparents[language]}</p>
      </div>
    </div>
  </motion.article>
);

export const CoupleProfilesSlide: React.FC<CoupleProfilesSlideProps> = ({ language, t }) => {
  const [activeGalleryIdx, setActiveGalleryIdx] = useState<number | null>(null);
  const galleryItems = weddingData.gallery;
  const activeGalleryItem = activeGalleryIdx !== null ? galleryItems[activeGalleryIdx] ?? null : null;

  useEffect(() => {
    if (activeGalleryIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveGalleryIdx(null);
      } else if (e.key === 'ArrowRight') {
        e.stopPropagation();
        setActiveGalleryIdx((prev) =>
          prev === null ? null : (prev + 1) % galleryItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        e.stopPropagation();
        setActiveGalleryIdx((prev) =>
          prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [activeGalleryIdx, galleryItems.length]);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col justify-center px-4 py-6 sm:px-8 sm:py-8">
      <div className="text-center max-w-2xl mx-auto mb-6">
        <MarigoldToran className="mx-auto max-w-md h-7 mb-2" />
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8C1D24]">
          {t.couple.sectionEyebrow}
        </p>
        <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#4A0D17] text-balance">
          {t.couple.sectionTitle}
        </h2>
        <p className="mt-1.5 text-sm sm:text-base text-[#664A3E]">{t.couple.sectionSubtitle}</p>
        <KalashDivider className="mx-auto mt-3 max-w-[180px]" />
      </div>

      {/* Symmetrical Groom & Bride Ornamental Portraits */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <ProfileCard
          person={weddingData.groom}
          roleLabel={t.couple.groomRole}
          parentsLabel={t.couple.sonOf}
          hometownLabel={t.couple.hometownLabel}
          language={language}
          delay={0.04}
        />
        <ProfileCard
          person={weddingData.bride}
          roleLabel={t.couple.brideRole}
          parentsLabel={t.couple.daughterOf}
          hometownLabel={t.couple.hometownLabel}
          language={language}
          delay={0.1}
        />
      </div>

      {/* Story Journey Timeline + Family Elders & Maternal Mosal */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Story Milestones */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14 }}
          className="lg:col-span-7 rounded-2xl border border-[#D8BE8B] bg-[#FFFDF7] p-5 sm:p-6 shadow-sm"
        >
          <div className="flex items-center gap-2 mb-4">
            <Heart className="h-4 w-4 text-[#8C1D24]" />
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#4A0D17]">
              {t.couple.storyHeading}
            </h3>
          </div>

          <div className="relative space-y-4 pl-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-[#D8BE8B]">
            {weddingData.storyMilestones.map((item) => (
              <div key={item.year} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-6 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-[#B68938] bg-[#5C1420] text-[10px] font-semibold text-[#F6E3A1] shadow-xs"
                >
                  ✦
                </span>
                <div className="rounded-xl border border-[#D8BE8B]/75 bg-[#FBF4E4]/70 px-4 py-3 transition-colors hover:border-[#B68938]">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#5C1420]/10 px-2 py-0.5 font-display text-[11px] font-bold text-[#5C1420] tabular-nums">
                      {item.year}
                    </span>
                    <h4 className="font-display text-sm sm:text-base font-semibold text-[#4A0D17]">
                      {item.title[language]}
                    </h4>
                  </div>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#463631]">
                    {item.description[language]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Elders' Blessings & Maternal Mosal */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
          className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#D8BE8B] bg-gradient-to-b from-[#FAF0DC] to-[#F3E3C3] p-5 sm:p-6 shadow-sm"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-4 w-4 text-[#B68938]" />
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#4A0D17]">
                {t.couple.eldersHeading}
              </h3>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-[#3E2720]">
              <div className="rounded-xl border border-[#D8BE8B] bg-[#FFFDF7]/85 p-3.5">
                <p className="font-medium leading-relaxed text-[#4A0D17]">
                  {weddingData.familyElders.paternalElders[language]}
                </p>
              </div>
              <div className="rounded-xl border border-[#D8BE8B] bg-[#FFFDF7]/85 p-3.5">
                <p className="leading-relaxed text-[#3E2720]">
                  {weddingData.familyElders.maternalMosal[language]}
                </p>
              </div>
              <div className="rounded-xl border border-[#D8BE8B]/80 bg-[#5C1420] p-3.5 text-[#FBF4E4]">
                <p className="text-xs sm:text-sm leading-relaxed text-[#F6E3A1]">
                  {weddingData.familyElders.warmHosts[language]}
                </p>
              </div>
            </div>
          </div>

          <KalashDivider className="mt-4 max-w-[180px] mx-auto" />
        </motion.section>
      </div>

      {/* Royal Moments Interactive Gallery */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.22 }}
        className="mt-6 rounded-2xl border border-[#D8BE8B] bg-[#FFFDF7] p-5 sm:p-6 shadow-sm"
      >
        <div className="flex items-center justify-between gap-3 mb-4">
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#4A0D17]">
            {t.couple.galleryHeading}
          </h3>
          <span className="text-xs font-medium text-[#8D6321] tabular-nums">
            {galleryItems.length}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {galleryItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveGalleryIdx(idx)}
              className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-[#D8BE8B] bg-[#3B0B13] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68938]"
            >
              <ResilientImage
                src={item.src}
                alt={item.title[language]}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                fallbackTitle={item.title[language]}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#24050A]/90 via-[#24050A]/20 to-transparent" />
              <span
                aria-hidden="true"
                className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border border-[#F6E3A1]/40 bg-[#24050A]/60 text-[#F6E3A1] opacity-0 transition-opacity group-hover:opacity-100"
              >
                <Expand className="h-3.5 w-3.5" />
              </span>
              <div className="absolute inset-x-2.5 bottom-2.5">
                <p className="font-display text-xs sm:text-sm font-semibold text-[#F6E3A1] leading-snug">
                  {item.title[language]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </motion.section>

      {/* Gallery Lightbox Modal */}
      <AnimatePresence>
        {activeGalleryItem && activeGalleryIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveGalleryIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={activeGalleryItem.title[language]}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border-2 border-[#D4AF37]/80 bg-[#26060B] text-[#FBF4E4] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveGalleryIdx(null)}
                aria-label="Close gallery"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#26060B]/80 text-[#F6E3A1] hover:bg-[#5C1420] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative h-72 sm:h-96 w-full bg-[#190408]">
                <ResilientImage
                  src={activeGalleryItem.src}
                  alt={activeGalleryItem.title[language]}
                  className="h-full w-full object-contain"
                  fallbackTitle={activeGalleryItem.title[language]}
                />
                <button
                  type="button"
                  onClick={() =>
                    setActiveGalleryIdx(
                      (activeGalleryIdx - 1 + galleryItems.length) % galleryItems.length
                    )
                  }
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#26060B]/75 text-[#F6E3A1] hover:bg-[#5C1420] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveGalleryIdx((activeGalleryIdx + 1) % galleryItems.length)
                  }
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#26060B]/75 text-[#F6E3A1] hover:bg-[#5C1420] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="border-t border-[#D4AF37]/30 px-5 py-4 text-center">
                <h4 className="font-display text-lg sm:text-xl font-semibold text-[#F6E3A1]">
                  {activeGalleryItem.title[language]}
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-[#EADAC0]">
                  {activeGalleryItem.caption[language]}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
