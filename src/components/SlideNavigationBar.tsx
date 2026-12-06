import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TranslationDictionary } from '../data/translations';

interface SlideNavigationBarProps {
  currentSlide: number;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
  onSelectSlide: (idx: number) => void;
  t: TranslationDictionary;
}

export const SlideNavigationBar: React.FC<SlideNavigationBarProps> = ({
  currentSlide,
  totalSlides,
  onPrev,
  onNext,
  onSelectSlide,
  t,
}) => {
  const isFirst = currentSlide <= 0;
  const isLast = currentSlide >= totalSlides - 1;

  return (
    <footer className="sticky bottom-0 z-30 border-t border-[#DFCFAF]/80 bg-[#FBF7EE]/94 backdrop-blur-md">
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium text-[#5C1420] hover:bg-[#F3EAD8] disabled:opacity-35 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-default"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>{t.controls.previous}</span>
        </button>

        {/* Progress Dots & Slide Counter */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Slide progress">
            {Array.from({ length: totalSlides }).map((_, idx) => {
              const active = idx === currentSlide;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={t.navLabels[idx]}
                  title={t.navLabels[idx]}
                  onClick={() => onSelectSlide(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    active
                      ? 'w-6 bg-[#5C1420]'
                      : 'w-2 bg-[#B68938]/40 hover:bg-[#B68938]'
                  }`}
                />
              );
            })}
          </div>
          <span className="hidden sm:inline text-xs text-[#66514B] tabular-nums">
            {currentSlide + 1} / {totalSlides}
          </span>
        </div>

        <button
          type="button"
          onClick={onNext}
          disabled={isLast}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#5C1420] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#FBF7EE] hover:bg-[#470E18] disabled:opacity-35 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-default"
        >
          <span>{t.controls.next}</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </footer>
  );
};
