import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  Clock,
  LayoutGrid,
  MapPin,
  Shirt,
  Sparkles,
} from 'lucide-react';
import { Language, weddingData } from '../data/weddingData';
import { TranslationDictionary } from '../data/translations';
import { CeremonyArtScene } from './CeremonyArtScene';
import { KalashDivider, MandalaCrest, MarigoldToran, ResilientImage } from './RoyalOrnaments';

interface EventsJourneySlideProps {
  language: Language;
  t: TranslationDictionary;
}

export const EventsJourneySlide: React.FC<EventsJourneySlideProps> = ({ language, t }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'stage' | 'schedule'>('stage');
  const events = weddingData.events;
  const activeEvent = events[selectedIndex] ?? events[0];

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col justify-center px-4 py-5 sm:px-8 sm:py-6">
      {/* Header + Creative Stage / Itinerary Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8C1D24]">
            {t.events.sectionEyebrow}
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#4A0D17]">
            {t.events.sectionTitle}
          </h2>
        </div>

        <div
          role="group"
          aria-label={t.events.sectionTitle}
          className="inline-flex self-start sm:self-auto items-center rounded-xl border border-[#D8BE8B] bg-[#FBF4E4] p-1 shadow-xs"
        >
          <button
            type="button"
            onClick={() => setViewMode('stage')}
            aria-pressed={viewMode === 'stage'}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              viewMode === 'stage'
                ? 'bg-[#5C1420] text-[#F6E3A1] shadow-xs'
                : 'text-[#5C1420] hover:bg-[#F3E3C3]/60'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t.events.stageView}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('schedule')}
            aria-pressed={viewMode === 'schedule'}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              viewMode === 'schedule'
                ? 'bg-[#5C1420] text-[#F6E3A1] shadow-xs'
                : 'text-[#5C1420] hover:bg-[#F3E3C3]/60'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>{t.events.scheduleView}</span>
          </button>
        </div>
      </div>

      {viewMode === 'schedule' ? (
        /* Full 7-Ceremony Visual Itinerary Grid */
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {events.map((evt, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={evt.id}
                type="button"
                onClick={() => {
                  setSelectedIndex(idx);
                  setViewMode('stage');
                }}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#B68938] bg-[#FFFDF7] ring-2 ring-[#D4AF37]/40 shadow-md'
                    : 'border-[#D8BE8B] bg-[#FFFDF7] hover:border-[#B68938] hover:shadow-md'
                }`}
              >
                <div className="relative h-36 w-full overflow-hidden bg-[#2C080F]">
                  <ResilientImage
                    src={evt.image}
                    alt={evt.title[language]}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallbackTitle={evt.title[language]}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#24050A]/85 via-[#24050A]/25 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full border border-[#D4AF37]/70 bg-[#24050A]/80 px-2.5 py-0.5 font-display text-[11px] font-semibold text-[#F6E3A1]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="absolute inset-x-3 bottom-2.5 flex items-end justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#FBF4E4] leading-snug">
                      {evt.title[language]}
                    </h3>
                    <span className="inline-flex items-center gap-1 shrink-0" aria-hidden="true">
                      {evt.dressSwatches.map((hex) => (
                        <span
                          key={hex}
                          className="h-3 w-3 rounded-full border border-white/70 shadow-xs"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <p className="text-xs leading-relaxed text-[#463631] line-clamp-2">
                    {evt.description[language]}
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-[#D8BE8B]/60 flex items-center justify-between text-[11px] font-medium text-[#5C1420]">
                    <span>{evt.date[language]}</span>
                    <span className="text-[#8D6321]">{evt.time[language]}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </motion.div>
      ) : (
        <>
          {/* Illuminated 7-Medallion Ceremony Timeline Selector */}
          <div className="relative mb-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-4 right-4 top-1/2 hidden lg:block h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent"
            />
            <div
              role="tablist"
              aria-label={t.events.sectionTitle}
              className="relative flex items-center gap-2 overflow-x-auto pb-2 royal-scroll lg:grid lg:grid-cols-7 lg:overflow-visible lg:pb-0"
            >
              {events.map((evt, idx) => {
                const active = idx === selectedIndex;
                const accentHex = evt.dressSwatches[0] ?? '#D4AF37';
                return (
                  <button
                    key={evt.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedIndex(idx)}
                    className={`relative flex items-center lg:flex-col lg:justify-center gap-2 lg:gap-1 rounded-xl px-3 py-2.5 text-left lg:text-center transition-all whitespace-nowrap lg:whitespace-normal shrink-0 cursor-pointer border ${
                      active
                        ? 'border-[#B68938] bg-[#5C1420] text-[#FBF4E4] shadow-md'
                        : 'border-[#D8BE8B] bg-[#FFFDF7]/95 text-[#5C1420] hover:border-[#B68938] hover:bg-[#FBF4E4]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-white/60 shrink-0"
                        style={{ backgroundColor: accentHex }}
                        aria-hidden="true"
                      />
                      <span
                        className={`font-display text-[11px] font-bold tracking-wider ${
                          active ? 'text-[#F6E3A1]' : 'text-[#8D6321]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <span className="text-xs font-semibold leading-tight line-clamp-2">
                      {evt.title[language]}
                    </span>
                    {active && (
                      <motion.span
                        layoutId="activeCeremonyHighlight"
                        className="pointer-events-none absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-[#F6E3A1]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ornate Royal Kankotri Ceremony Stage Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeEvent.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-2xl border-2 border-[#D4AF37]/65 bg-gradient-to-b from-[#FFFDF7] via-[#FCF6E8] to-[#F7EBD2] px-5 pb-6 pt-3 sm:px-8 sm:pb-7 shadow-md"
            >
              <MandalaCrest className="pointer-events-none absolute -right-16 -bottom-16 h-56 w-56 opacity-10 animate-mandala-slow" />
              <MarigoldToran className="w-full h-7 mb-4 opacity-90" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                {/* Left Column: Arched Animated Ceremony Scene */}
                <div className="lg:col-span-5 h-72 sm:h-80 lg:h-auto">
                  <CeremonyArtScene
                    type={activeEvent.animationType}
                    image={activeEvent.image}
                    title={activeEvent.title[language]}
                    dateBadge={`${activeEvent.date[language]} · ${activeEvent.time[language]}`}
                  />
                </div>

                {/* Right Column: Ceremony Details, Ritual Parchment & Dress Palette */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8C1D24]">
                        {activeEvent.subtitle[language]}
                      </p>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8BE8B] bg-[#FFFDF7] px-2.5 py-0.5 text-[11px] font-medium text-[#5C1420]">
                        {activeEvent.dressSwatches.map((hex) => (
                          <span
                            key={hex}
                            className="h-2.5 w-2.5 rounded-full border border-[#D8BE8B]"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#4A0D17]">
                      {activeEvent.title[language]}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#463631]">
                      {activeEvent.description[language]}
                    </p>

                    <KalashDivider className="my-4 max-w-[220px]" />

                    {/* Elevated Ritual Meaning Parchment Box */}
                    <div className="rounded-xl border border-[#D8BE8B] bg-[#FFFDF7]/85 p-4 shadow-xs">
                      <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8C1D24]">
                        <Sparkles className="h-3.5 w-3.5 text-[#B68938]" />
                        <span>{t.events.ritualLabel}</span>
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#3E2720]">
                        {activeEvent.ritualMeaning[language]}
                      </p>
                    </div>
                  </div>

                  {/* 4 Stylized Royal Info Tiles */}
                  <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-start gap-2.5 rounded-xl border border-[#D8BE8B]/80 bg-[#FFFDF7]/80 p-3">
                      <Calendar className="h-4 w-4 text-[#B68938] mt-0.5 shrink-0" />
                      <div>
                        <dt className="text-[11px] uppercase tracking-wider text-[#664A3E]">
                          {t.events.dateLabel}
                        </dt>
                        <dd className="font-semibold text-[#241816]">
                          {activeEvent.date[language]}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 rounded-xl border border-[#D8BE8B]/80 bg-[#FFFDF7]/80 p-3">
                      <Clock className="h-4 w-4 text-[#B68938] mt-0.5 shrink-0" />
                      <div>
                        <dt className="text-[11px] uppercase tracking-wider text-[#664A3E]">
                          {t.events.timeLabel}
                        </dt>
                        <dd className="font-semibold text-[#241816]">
                          {activeEvent.time[language]}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 rounded-xl border border-[#D8BE8B]/80 bg-[#FFFDF7]/80 p-3">
                      <MapPin className="h-4 w-4 text-[#B68938] mt-0.5 shrink-0" />
                      <div>
                        <dt className="text-[11px] uppercase tracking-wider text-[#664A3E]">
                          {t.events.venueLabel}
                        </dt>
                        <dd className="font-semibold text-[#241816]">
                          {activeEvent.venue[language]}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 rounded-xl border border-[#D8BE8B]/80 bg-[#FFFDF7]/80 p-3">
                      <Shirt className="h-4 w-4 text-[#B68938] mt-0.5 shrink-0" />
                      <div>
                        <dt className="text-[11px] uppercase tracking-wider text-[#664A3E]">
                          {t.events.attireLabel}
                        </dt>
                        <dd className="font-semibold text-[#241816] flex items-center gap-2 flex-wrap">
                          <span>{activeEvent.attire[language]}</span>
                          <span className="inline-flex items-center gap-1" aria-hidden="true">
                            {activeEvent.dressSwatches.map((hex) => (
                              <span
                                key={hex}
                                className="h-3.5 w-3.5 rounded-full border border-[#D8BE8B] ring-1 ring-white"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </span>
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </>
      )}
    </div>
  );
};
