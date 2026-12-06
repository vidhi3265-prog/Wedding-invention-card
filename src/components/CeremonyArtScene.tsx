import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CeremonyAnimationType } from '../data/weddingData';
import { GlowingDiya, MandalaCrest, ResilientImage } from './RoyalOrnaments';

interface CeremonyArtSceneProps {
  type: CeremonyAnimationType;
  image: string;
  title: string;
  dateBadge?: string;
}

export const CeremonyArtScene: React.FC<CeremonyArtSceneProps> = ({
  type,
  image,
  title,
  dateBadge,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative h-full min-h-[265px] w-full overflow-hidden rounded-t-[8.5rem] rounded-b-2xl border-2 border-[#C6932F]/80 bg-[#2C080F] p-1.5 shadow-md">
      <div className="relative h-full w-full overflow-hidden rounded-t-[8rem] rounded-b-xl">
        {/* Rich Ceremony Photography Base */}
        <motion.div
          initial={prefersReducedMotion ? false : { scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full"
        >
          <ResilientImage
            src={image}
            alt={title}
            className="h-full w-full object-cover"
            fallbackTitle={title}
          />
        </motion.div>

        {/* Warm Atmospheric Scrim */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#24050A]/85 via-[#24050A]/20 to-[#24050A]/25" />

        {/* Inner Fine Gold Arch Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-t-[7.5rem] rounded-b-lg border border-[#F6E3A1]/30"
        />

        {/* Floating Date & Time Ribbon Badge */}
        {dateBadge && (
          <div className="pointer-events-none absolute inset-x-0 top-5 flex justify-center">
            <span className="rounded-full border border-[#D4AF37]/70 bg-[#24050A]/80 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[#F6E3A1] backdrop-blur-xs shadow-sm">
              {dateBadge}
            </span>
          </div>
        )}

      {/* Ceremony-Specific Animated Motif Overlays */}
      {type === 'ganesh' && (
        <div className="pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-center gap-6">
          <GlowingDiya className="h-8 w-8" />
          <GlowingDiya className="h-10 w-10" />
          <GlowingDiya className="h-8 w-8" />
        </div>
      )}

      {type === 'mehendi' && (
        <svg
          viewBox="0 0 180 120"
          className="pointer-events-none absolute bottom-2 right-2 h-24 w-32 opacity-90"
          aria-hidden="true"
        >
          <motion.path
            d="M90 105 C62 105 46 84 54 60 C60 40 80 26 90 16 C100 26 120 40 126 60 C134 84 118 105 90 105 Z"
            fill="none"
            stroke="#F6E3A1"
            strokeWidth="2.2"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="90"
            cy="68"
            r="14"
            fill="none"
            stroke="#E5C67E"
            strokeWidth="1.5"
            strokeDasharray="3 3"
            initial={prefersReducedMotion ? false : { scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.35 }}
          />
        </svg>
      )}

      {type === 'haldi' && !prefersReducedMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {[14, 34, 55, 74, 88].map((left, idx) => (
            <motion.div
              key={idx}
              style={{ left: `${left}%`, top: -16 }}
              animate={{ y: [0, 260], rotate: [0, 200], opacity: [0, 0.95, 0] }}
              transition={{
                duration: 3.2 + idx * 0.4,
                delay: idx * 0.4,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute h-3 w-3 rounded-full bg-[#F59E0B]"
            />
          ))}
        </div>
      )}

      {type === 'mandap' && (
        <svg
          viewBox="0 0 240 48"
          className="pointer-events-none absolute inset-x-0 top-0 h-12 w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {[40, 80, 120, 160, 200].map((x, idx) => (
            <motion.line
              key={x}
              x1={x}
              y1="0"
              x2={x}
              y2={24 + (idx % 2) * 10}
              stroke={idx % 2 === 0 ? '#F59E0B' : '#F4DDA3'}
              strokeWidth="4"
              strokeDasharray="4 3"
              animate={prefersReducedMotion ? undefined : { rotate: [-3, 3, -3] }}
              transition={{ duration: 2.8 + idx * 0.25, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: `${x}px`, originY: '0px' }}
            />
          ))}
        </svg>
      )}

      {type === 'sangeet' && (
        <div className="pointer-events-none absolute bottom-4 right-4 flex items-end gap-1.5 h-8" aria-hidden="true">
          {[14, 24, 18, 30, 20, 26, 14].map((h, idx) => (
            <motion.span
              key={idx}
              style={{ height: h }}
              animate={prefersReducedMotion ? undefined : { scaleY: [0.5, 1.2, 0.6] }}
              transition={{ duration: 1.2, delay: idx * 0.12, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1.5 rounded-full bg-[#F6E3A1] origin-bottom"
            />
          ))}
        </div>
      )}

      {type === 'vivah' && (
        <div className="pointer-events-none absolute bottom-3 inset-x-4 flex items-center justify-between">
          <GlowingDiya className="h-9 w-9" />
          <MandalaCrest className="h-14 w-14 opacity-75 animate-mandala-slow" />
          <GlowingDiya className="h-9 w-9" />
        </div>
      )}

      {type === 'reception' && !prefersReducedMotion && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {[18, 36, 54, 72, 86].map((left, idx) => (
            <motion.span
              key={idx}
              style={{ left: `${left}%`, bottom: 14 }}
              animate={{ y: [0, -160], opacity: [0, 0.95, 0] }}
              transition={{ duration: 2.6 + idx * 0.3, delay: idx * 0.35, repeat: Infinity }}
              className="absolute h-1.5 w-1.5 rounded-full bg-[#FDE68A]"
            />
          ))}
        </div>
      )}
      </div>
    </div>
  );
};
