import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Language } from '../data/weddingData';
import { TranslationDictionary } from '../data/translations';

interface TopBarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  currentSlide: number;
  onSelectSlide: (slideIndex: number) => void;
  t: TranslationDictionary;
}

const LANGUAGES: Language[] = ['gu', 'hi', 'en'];

export const TopBar: React.FC<TopBarProps> = ({
  language,
  onLanguageChange,
  isMusicPlaying,
  onToggleMusic,
  currentSlide,
  onSelectSlide,
  t,
}) => {
  const navIndices = [1, 2, 3, 4, 5, 6];

  return (
    <header className="sticky top-0 z-40 border-b border-[#D8BE8B]/80 bg-[#FBF4E4]/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-14 max-w-6xl items-center justify-between gap-2 px-2.5 py-2 sm:gap-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <button
          type="button"
          onClick={() => onSelectSlide(1)}
          className="font-display text-sm sm:text-base font-semibold tracking-wider text-[#5C1420] hover:text-[#8C1D24] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68938]"
        >
          {t.brandTitle}
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Invitation sections"
          className="hidden md:flex items-center gap-4 lg:gap-6"
        >
          {navIndices.map((idx) => {
            const isActive = currentSlide === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectSlide(idx)}
                className={`relative py-1 text-xs lg:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68938] ${isActive
                    ? 'text-[#5C1420] font-semibold'
                    : 'text-[#664A3E] hover:text-[#241816]'
                  }`}
              >
                {t.navLabels[idx]}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#B68938]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher & Music Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-md border border-[#D8BE8B] bg-[#F2E4C9]/75 p-0.5"
          >
            {LANGUAGES.map((lang) => {
              const active = language === lang;
              const shortLabel = lang === 'gu' ? 'ગુ' : lang === 'hi' ? 'हि' : 'EN';
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onLanguageChange(lang)}
                  aria-pressed={active}
                  title={t.languageNames[lang]}
                  className={`px-2 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#B68938] ${active
                      ? 'bg-[#5C1420] text-[#FBF4E4]'
                      : 'text-[#5C1420]/80 hover:text-[#5C1420]'
                    }`}
                >
                  <span className="sm:hidden">{shortLabel}</span>
                  <span className="hidden sm:inline">{t.languageNames[lang]}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={isMusicPlaying}
            aria-label={isMusicPlaying ? t.musicOn : t.musicOff}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68938] ${isMusicPlaying
                ? 'border-[#B68938] bg-[#5C1420] text-[#FBF4E4]'
                : 'border-[#D8BE8B] bg-[#FFFDF7] text-[#5C1420] hover:border-[#B68938]'
              }`}
          >
            {isMusicPlaying ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span className="hidden lg:inline">
              {isMusicPlaying ? t.musicOn : t.musicOff}
            </span>
          </button>
        </div>
      </div>

      {/* Compact mobile section navigation: desktop navigation above remains unchanged. */}
      <nav
        aria-label="Invitation sections"
        className="flex md:hidden items-center gap-1 overflow-x-auto border-t border-[#D8BE8B]/55 px-2 py-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {navIndices.map((idx) => {
          const isActive = currentSlide === idx;
          return (
            <button
              key={`mobile-${idx}`}
              type="button"
              onClick={() => onSelectSlide(idx)}
              aria-current={isActive ? 'page' : undefined}
              className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold whitespace-nowrap transition-colors ${isActive
                  ? 'bg-[#5C1420] text-[#FBF4E4] shadow-sm'
                  : 'text-[#664A3E] hover:bg-[#F2E4C9]'
                }`}
            >
              {t.navLabels[idx]}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
