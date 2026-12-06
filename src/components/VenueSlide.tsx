import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Building2,
  Calendar,
  CalendarPlus,
  Check,
  Compass,
  Copy,
  ExternalLink,
  Image as ImageIcon,
  MapPin,
  Phone,
  Plane,
  Train,
} from 'lucide-react';
import { Language, weddingData } from '../data/weddingData';
import { TranslationDictionary } from '../data/translations';
import { downloadWeddingCalendarEvent } from '../utils/calendarExport';
import { KalashDivider, MandalaCrest, MarigoldToran, ResilientImage } from './RoyalOrnaments';

interface VenueSlideProps {
  language: Language;
  t: TranslationDictionary;
}

type TravelMode = 'air' | 'rail' | 'stay';

export const VenueSlide: React.FC<VenueSlideProps> = ({ language, t }) => {
  const [copied, setCopied] = useState(false);
  const [visualMode, setVisualMode] = useState<'photo' | 'map'>('photo');
  const [activeTravel, setActiveTravel] = useState<TravelMode>('air');
  const prefersReducedMotion = useReducedMotion();

  const fullAddress = `${weddingData.venue.name[language]}, ${weddingData.venue.addressLine1[language]}, ${weddingData.venue.addressLine2[language]}, ${weddingData.venue.cityStatePin[language]}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const travelCards: {
    id: TravelMode;
    label: string;
    detail: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'air',
      label: t.venue.airLabel,
      detail: weddingData.venue.airportDistance[language],
      icon: <Plane className="h-4 w-4" />,
    },
    {
      id: 'rail',
      label: t.venue.railLabel,
      detail: weddingData.venue.railwayDistance[language],
      icon: <Train className="h-4 w-4" />,
    },
    {
      id: 'stay',
      label: t.venue.stayLabel,
      detail: weddingData.venue.stayHotel[language],
      icon: <Building2 className="h-4 w-4" />,
    },
  ];

  const activeTravelDetail =
    travelCards.find((item) => item.id === activeTravel)?.detail ??
    weddingData.venue.airportDistance[language];

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col justify-center px-4 py-5 sm:px-8 sm:py-6">
      <div className="relative overflow-hidden rounded-2xl border-2 border-[#D4AF37]/65 bg-gradient-to-b from-[#FFFDF7] via-[#FCF6E8] to-[#F7EBD2] px-5 pb-6 pt-3 sm:px-8 sm:pb-7 shadow-md">
        <MandalaCrest className="pointer-events-none absolute -right-20 -bottom-20 h-60 w-60 opacity-10 animate-mandala-slow" />
        <MarigoldToran className="w-full h-7 mb-4 opacity-90" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Arched Palace Showcase + Interactive Estate Map */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[320px] sm:min-h-[380px] overflow-hidden rounded-t-[9rem] rounded-b-2xl border-2 border-[#C6932F]/80 bg-[#2C080F] p-1.5 shadow-md">
              <div className="relative h-full w-full overflow-hidden rounded-t-[8.5rem] rounded-b-xl bg-[#24050A]">
                {/* Mode Toggle Pill (Palace Photo / Estate Map) */}
                <div className="absolute inset-x-0 top-4 z-20 flex justify-center">
                  <div
                    role="group"
                    aria-label={t.venue.sectionTitle}
                    className="inline-flex items-center rounded-full border border-[#D4AF37]/65 bg-[#24050A]/85 p-0.5 backdrop-blur-sm shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setVisualMode('photo')}
                      aria-pressed={visualMode === 'photo'}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                        visualMode === 'photo'
                          ? 'bg-[#D4AF37] text-[#24050A]'
                          : 'text-[#F6E3A1] hover:text-white'
                      }`}
                    >
                      <ImageIcon className="h-3 w-3" />
                      <span>{t.venue.palaceView}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisualMode('map')}
                      aria-pressed={visualMode === 'map'}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                        visualMode === 'map'
                          ? 'bg-[#D4AF37] text-[#24050A]'
                          : 'text-[#F6E3A1] hover:text-white'
                      }`}
                    >
                      <Compass className="h-3 w-3" />
                      <span>{t.venue.mapView}</span>
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {visualMode === 'photo' ? (
                    <motion.div
                      key="venue-photo"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="relative h-full w-full"
                    >
                      <ResilientImage
                        src={weddingData.images.venueCourtyard}
                        alt={weddingData.venue.name[language]}
                        className="h-full w-full object-cover"
                        fallbackTitle={weddingData.venue.name[language]}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1F0409]/90 via-[#1F0409]/20 to-[#1F0409]/35" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="venue-map"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="relative flex h-full w-full flex-col justify-between bg-gradient-to-b from-[#2B070E] via-[#3A0B14] to-[#22050A] p-4 pt-16"
                    >
                      {/* Stylized Architectural Estate Map of Ayodhya Dham */}
                      <svg
                        viewBox="0 0 320 260"
                        className="h-full w-full"
                        aria-hidden="true"
                      >
                        {/* Subtle Parchment Grid */}
                        <defs>
                          <pattern id="mapGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                            <path
                              d="M 24 0 L 0 0 0 24"
                              fill="none"
                              stroke="#D4AF37"
                              strokeOpacity="0.12"
                              strokeWidth="0.7"
                            />
                          </pattern>
                        </defs>
                        <rect width="320" height="260" fill="url(#mapGrid)" rx="12" />

                        {/* Saryu River Band */}
                        <path
                          d="M0 44 Q90 28 175 46 T320 38 L320 64 Q230 72 165 62 T0 66 Z"
                          fill="rgba(212, 175, 55, 0.14)"
                          stroke="#D4AF37"
                          strokeOpacity="0.35"
                          strokeWidth="1"
                        />
                        <text
                          x="160"
                          y="55"
                          textAnchor="middle"
                          fill="#F6E3A1"
                          fontSize="8.5"
                          opacity="0.75"
                          letterSpacing="2.5"
                        >
                          SARYU GHAT
                        </text>

                        {/* Airport Route (Highlights when activeTravel === 'air') */}
                        <path
                          d="M46 214 Q102 184 162 132"
                          fill="none"
                          stroke={activeTravel === 'air' ? '#F6E3A1' : '#B68938'}
                          strokeWidth={activeTravel === 'air' ? '2.4' : '1.4'}
                          strokeDasharray="4 4"
                          strokeOpacity={activeTravel === 'air' ? '1' : '0.45'}
                        />
                        <circle
                          cx="46"
                          cy="214"
                          r="7"
                          fill={activeTravel === 'air' ? '#D4AF37' : '#5C1420'}
                          stroke="#F6E3A1"
                          strokeWidth="1.2"
                        />
                        <text x="58" y="218" fill="#F6E3A1" fontSize="9" fontWeight="600">
                          AYJ (20m)
                        </text>

                        {/* Railway Route (Highlights when activeTravel === 'rail') */}
                        <path
                          d="M272 204 Q220 176 162 132"
                          fill="none"
                          stroke={activeTravel === 'rail' ? '#F6E3A1' : '#B68938'}
                          strokeWidth={activeTravel === 'rail' ? '2.4' : '1.4'}
                          strokeDasharray="4 4"
                          strokeOpacity={activeTravel === 'rail' ? '1' : '0.45'}
                        />
                        <circle
                          cx="272"
                          cy="204"
                          r="7"
                          fill={activeTravel === 'rail' ? '#D4AF37' : '#5C1420'}
                          stroke="#F6E3A1"
                          strokeWidth="1.2"
                        />
                        <text
                          x="258"
                          y="222"
                          textAnchor="end"
                          fill="#F6E3A1"
                          fontSize="9"
                          fontWeight="600"
                        >
                          Ayodhya Jn (12m)
                        </text>

                        {/* Ram Ki Paidi Landmark */}
                        <path
                          d="M95 88 L162 132"
                          fill="none"
                          stroke="#D4AF37"
                          strokeWidth="1.2"
                          strokeDasharray="2.5 3"
                          strokeOpacity="0.6"
                        />
                        <circle cx="95" cy="88" r="5" fill="#1D5B44" stroke="#F6E3A1" strokeWidth="1" />
                        <text x="104" y="91" fill="#EADAC0" fontSize="8.5">
                          Ram Ki Paidi (10m)
                        </text>

                        {/* Rajmahal Heritage Courtyard Center Pin */}
                        <circle
                          cx="162"
                          cy="132"
                          r="22"
                          fill="rgba(212, 175, 55, 0.16)"
                          stroke="#F6E3A1"
                          strokeOpacity="0.45"
                          strokeDasharray="3 3"
                        />
                        <circle
                          cx="162"
                          cy="132"
                          r="10"
                          fill="#8C1D24"
                          stroke="#F6E3A1"
                          strokeWidth="1.8"
                        />
                        <circle cx="162" cy="132" r="3.5" fill="#F6E3A1" />
                        <text
                          x="162"
                          y="163"
                          textAnchor="middle"
                          fill="#F6E3A1"
                          fontSize="9.5"
                          fontWeight="700"
                        >
                          Saryu Rajmahal Courtyard
                        </text>
                      </svg>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Inner Gold Hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 rounded-t-[8rem] rounded-b-lg border border-[#F6E3A1]/30"
                />

                {/* Bottom Coordinates & Animated Pin */}
                <div className="absolute inset-x-4 bottom-4 z-10 flex items-end justify-between gap-3 text-[#FBF4E4]">
                  <div>
                    <p className="text-[11px] text-[#EBD6A7] font-medium">
                      {t.venue.coordinatesCaption}
                      <span aria-hidden="true"> · </span>
                      <span className="tabular-nums">{weddingData.venue.coordinatesLabel}</span>
                    </p>
                    <p className="mt-0.5 font-display text-base sm:text-lg font-semibold leading-snug">
                      {weddingData.venue.name[language]}
                    </p>
                  </div>
                  <motion.div
                    animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F6E3A1]/75 bg-[#5C1420] text-[#F6E3A1] shadow-lg"
                    aria-hidden="true"
                  >
                    <MapPin className="h-4 w-4" />
                  </motion.div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Royal Venue Concierge */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8C1D24]">
                {t.venue.sectionEyebrow}
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#4A0D17]">
                {t.venue.sectionTitle}
              </h2>

              <KalashDivider className="my-3.5 max-w-[200px]" />

              {/* Shubh Muhurat Highlight Strip */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D4AF37]/60 bg-[#5C1420] px-4 py-2.5 text-[#FBF4E4] shadow-xs">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#F6E3A1] shrink-0" />
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#F0D9A6]">
                    {t.venue.muhuratHeading}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-[#F6E3A1]">
                  {weddingData.weddingDateDisplay[language]} · {weddingData.muhuratTime[language]}
                </p>
              </div>

              {/* Address Card */}
              <div className="rounded-xl border border-[#D8BE8B] bg-[#FFFDF7]/90 p-4 shadow-xs">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#8C1D24]">
                      {t.venue.addressHeading}
                    </h3>
                    <p className="mt-1 font-display text-base font-bold text-[#4A0D17]">
                      {weddingData.venue.name[language]}
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm text-[#463631]">
                      {weddingData.venue.addressLine1[language]},{' '}
                      {weddingData.venue.addressLine2[language]}
                    </p>
                    <p className="text-xs sm:text-sm text-[#463631]">
                      {weddingData.venue.cityStatePin[language]}
                    </p>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-[#FAF0DC] px-2.5 py-0.5 text-[11px] font-medium text-[#8D6321] border border-[#D8BE8B]/70">
                      <Compass className="h-3 w-3 text-[#B68938]" />
                      <span>{weddingData.venue.landmark[language]}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive Travel & Stay Selector */}
              <div className="mt-4">
                <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#664A3E]">
                  {t.venue.travelHeading}
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {travelCards.map((card) => {
                    const active = card.id === activeTravel;
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => {
                          setActiveTravel(card.id);
                          if (card.id !== 'stay') {
                            setVisualMode('map');
                          }
                        }}
                        aria-pressed={active}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? 'border-[#B68938] bg-[#5C1420] text-[#F6E3A1] shadow-xs'
                            : 'border-[#D8BE8B] bg-[#FFFDF7] text-[#5C1420] hover:border-[#B68938]'
                        }`}
                      >
                        {card.icon}
                        <span>{card.label}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2 rounded-xl border border-[#D8BE8B]/80 bg-[#FBF4E4]/85 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#3E2720]">
                  {activeTravelDetail}
                </div>
              </div>

              {/* Hospitality Note */}
              <div className="mt-4 rounded-xl border border-[#D8BE8B]/75 bg-[#FFFDF7]/80 px-4 py-3">
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#8C1D24]">
                  {t.venue.hospitalityHeading}
                </h3>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#463631]">
                  {weddingData.venue.hospitalityNote[language]}
                </p>
              </div>
            </div>

            {/* Action Bar */}
            <div className="mt-5 pt-4 border-t border-[#D8BE8B]/75 flex flex-wrap items-center gap-2.5">
              <a
                href={weddingData.venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#5C1420] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FBF4E4] hover:bg-[#470E18] transition-colors whitespace-nowrap"
              >
                <MapPin className="h-4 w-4" />
                <span>{t.venue.getDirections}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8BE8B] bg-[#FFFDF7] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#5C1420] hover:border-[#B68938] transition-colors whitespace-nowrap cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4 text-[#1D5B44]" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? t.venue.addressCopied : t.venue.copyAddress}</span>
              </button>

              <button
                type="button"
                onClick={() => downloadWeddingCalendarEvent(language)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8BE8B] bg-[#FFFDF7] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#5C1420] hover:border-[#B68938] transition-colors whitespace-nowrap cursor-pointer"
              >
                <CalendarPlus className="h-4 w-4 text-[#B68938]" />
                <span>{t.venue.addCalendar}</span>
              </button>

              <a
                href={`tel:${weddingData.contact.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8BE8B] bg-[#FFFDF7] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#5C1420] hover:border-[#B68938] transition-colors whitespace-nowrap"
              >
                <Phone className="h-3.5 w-3.5 text-[#1D5B44]" />
                <span>{t.venue.callConcierge}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
