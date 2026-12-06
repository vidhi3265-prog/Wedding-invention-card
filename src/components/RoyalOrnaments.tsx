import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export const GlowingDiya: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="diyaHalo" cx="50%" cy="32%" r="48%">
        <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="32" cy="22" r="20" fill="url(#diyaHalo)" />
    <path
      d="M32 9C32 9 25 18.5 25 24C25 27.8 28.1 31 32 31C35.9 31 39 27.8 39 24C39 18.5 32 9 32 9Z"
      fill="#F59E0B"
      className="animate-diya"
    />
    <path
      d="M32 14.5C32 14.5 28.5 20.5 28.5 24C28.5 26 30.1 27.6 32 27.6C33.9 27.6 35.5 26 35.5 24C35.5 20.5 32 14.5 32 14.5Z"
      fill="#FEF3C7"
      className="animate-diya"
    />
    <path
      d="M12 36C12 43.2 21 50 32 50C43 50 52 43.2 52 36C46.5 38.5 39.6 39.5 32 39.5C24.4 39.5 17.5 38.5 12 36Z"
      fill="#8A5E1B"
      stroke="#D4AF37"
      strokeWidth="1.5"
    />
    <ellipse cx="32" cy="36" rx="20" ry="3.5" fill="#5C1420" stroke="#D4AF37" strokeWidth="1.2" />
    <path d="M24 50H40L42 54H22L24 50Z" fill="#6E4712" stroke="#D4AF37" strokeWidth="1.1" />
  </svg>
);

export const MandalaCrest: React.FC<{ className?: string }> = ({ className = 'w-64 h-64' }) => (
  <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true">
    <circle cx="100" cy="100" r="92" stroke="#B68938" strokeWidth="0.7" strokeDasharray="3 4" />
    <circle cx="100" cy="100" r="76" stroke="#B68938" strokeWidth="0.9" />
    <circle cx="100" cy="100" r="54" stroke="#5C1420" strokeWidth="0.7" strokeOpacity="0.45" />
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = i * 30;
      return (
        <g key={i} transform={`rotate(${angle} 100 100)`}>
          <path
            d="M100 12C107 24 107 38 100 48C93 38 93 24 100 12Z"
            stroke="#B68938"
            strokeWidth="0.9"
            fill="rgba(212, 175, 55, 0.08)"
          />
          <circle cx="100" cy="8" r="2" fill="#B68938" />
        </g>
      );
    })}
    {Array.from({ length: 8 }).map((_, i) => {
      const angle = i * 45 + 22.5;
      return (
        <g key={`inner-${i}`} transform={`rotate(${angle} 100 100)`}>
          <path
            d="M100 46C106 58 106 70 100 80C94 70 94 58 100 46Z"
            stroke="#5C1420"
            strokeWidth="0.8"
            strokeOpacity="0.55"
          />
        </g>
      );
    })}
    <circle cx="100" cy="100" r="14" stroke="#B68938" strokeWidth="1.2" fill="rgba(92,20,32,0.08)" />
    <circle cx="100" cy="100" r="5" fill="#B68938" />
  </svg>
);

export const MarigoldToran: React.FC<{ className?: string }> = ({ className = 'w-full h-9' }) => (
  <svg
    viewBox="0 0 800 44"
    preserveAspectRatio="none"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {/* Scalloped floral garland swags */}
    {[0, 160, 320, 480, 640].map((x, idx) => (
      <g key={idx}>
        <path
          d={`M${x} 2 Q${x + 80} 36 ${x + 160} 2`}
          stroke="#C86D1F"
          strokeWidth="3.5"
          strokeDasharray="6 4"
        />
        <path
          d={`M${x + 10} 2 Q${x + 80} 28 ${x + 150} 2`}
          stroke="#1D5B44"
          strokeWidth="2"
          strokeOpacity="0.75"
        />
        <circle cx={x + 80} cy="22" r="5" fill="#D97706" stroke="#F6E3A1" strokeWidth="1" />
        <circle cx={x + 40} cy="13" r="3" fill="#8C1D24" />
        <circle cx={x + 120} cy="13" r="3" fill="#8C1D24" />
        <path
          d={`M${x + 80} 27 L${x + 76} 38 L${x + 80} 42 L${x + 84} 38 Z`}
          fill="#1D5B44"
          fillOpacity="0.85"
        />
      </g>
    ))}
  </svg>
);

export const RoyalWaxSeal: React.FC<{ className?: string }> = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="waxGrad" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#B82936" />
        <stop offset="55%" stopColor="#7C131F" />
        <stop offset="100%" stopColor="#460810" />
      </radialGradient>
    </defs>
    {/* Organic scalloped wax seal perimeter */}
    <path
      d="M60 6 C72 6 80 11 90 15 C100 20 109 28 111 40 C114 52 117 62 112 74 C107 86 104 97 93 104 C82 110 72 114 59 113 C46 112 36 112 26 104 C16 96 10 86 8 73 C6 60 6 48 11 36 C16 24 24 16 35 12 C45 8 50 6 60 6 Z"
      fill="url(#waxGrad)"
      stroke="#D4AF37"
      strokeWidth="2"
    />
    <circle cx="60" cy="60" r="38" stroke="#E5C158" strokeWidth="1.5" strokeDasharray="3 2.5" />
    <circle cx="60" cy="60" r="31" stroke="#F6E3A1" strokeWidth="1" strokeOpacity="0.65" />
    {/* Sacred Lotus Emboss */}
    <path
      d="M60 34 C66 44 66 56 60 68 C54 56 54 44 60 34 Z"
      fill="#F6E3A1"
      fillOpacity="0.9"
    />
    <path
      d="M60 68 C47 62 41 50 43 40 C51 45 57 56 60 68 Z"
      fill="#D4AF37"
      fillOpacity="0.88"
    />
    <path
      d="M60 68 C73 62 79 50 77 40 C69 45 63 56 60 68 Z"
      fill="#D4AF37"
      fillOpacity="0.88"
    />
    <path
      d="M40 72 Q60 80 80 72"
      stroke="#F6E3A1"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="60" cy="79" r="2.2" fill="#F6E3A1" />
  </svg>
);

export const KalashDivider: React.FC<{ className?: string }> = ({ className = 'w-full max-w-xs' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B68938]/65" />
    <svg viewBox="0 0 36 28" className="w-7 h-5 text-[#B68938]" fill="none">
      <path d="M18 3C15.5 7 13 9 18 12C23 9 20.5 7 18 3Z" fill="#1D5B44" fillOpacity="0.9" />
      <path d="M12 12H24L22 15H14L12 12Z" fill="#B68938" />
      <path
        d="M13 15C10 17.5 10 23 14.5 25H21.5C26 23 26 17.5 23 15H13Z"
        fill="#5C1420"
        stroke="#D4AF37"
        strokeWidth="1.2"
      />
      <circle cx="18" cy="20" r="2" fill="#D4AF37" />
    </svg>
    <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B68938]/65" />
  </div>
);

interface PetalSpec {
  id: number;
  leftPct: number;
  delay: number;
  duration: number;
  size: number;
  sway: number;
  color: string;
}

const DEFAULT_PETALS: PetalSpec[] = [
  { id: 1, leftPct: 8, delay: 0, duration: 11, size: 12, sway: 26, color: '#D97706' },
  { id: 2, leftPct: 19, delay: 2.1, duration: 13, size: 10, sway: -22, color: '#9F1239' },
  { id: 3, leftPct: 33, delay: 4.5, duration: 10.5, size: 13, sway: 30, color: '#EAB308' },
  { id: 4, leftPct: 48, delay: 1.2, duration: 12.5, size: 11, sway: -28, color: '#BE123C' },
  { id: 5, leftPct: 62, delay: 3.6, duration: 11.5, size: 12, sway: 20, color: '#D97706' },
  { id: 6, leftPct: 77, delay: 0.7, duration: 14, size: 10, sway: -24, color: '#B45309' },
  { id: 7, leftPct: 89, delay: 5.1, duration: 12, size: 13, sway: 18, color: '#9F1239' },
];

export const FloatingPetals: React.FC<{ variant?: 'gold-maroon' | 'marigold' }> = ({
  variant = 'gold-maroon',
}) => {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {DEFAULT_PETALS.map((petal) => {
        const fill =
          variant === 'marigold'
            ? petal.id % 2 === 0
              ? '#F59E0B'
              : '#D97706'
            : petal.color;
        return (
          <motion.div
            key={petal.id}
            style={{ left: `${petal.leftPct}%`, top: -24 }}
            initial={{ y: -24, x: 0, opacity: 0, rotate: 0 }}
            animate={{
              y: ['0vh', '105vh'],
              x: [0, petal.sway, -petal.sway * 0.6, 0],
              opacity: [0, 0.75, 0.75, 0],
              rotate: [0, 140, 290],
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute"
          >
            <svg width={petal.size} height={petal.size * 1.3} viewBox="0 0 16 22" fill="none">
              <path
                d="M8 1C12 5 15 10.5 13 16C11.5 19.5 4.5 19.5 3 16C1 10.5 4 5 8 1Z"
                fill={fill}
                fillOpacity="0.68"
              />
            </svg>
          </motion.div>
        );
      })}
    </div>
  );
};

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3EAD8] to-[#E6D5B8] p-6 text-center text-[#5C1420] ${className}`}
        role="img"
        aria-label={alt}
      >
        <MandalaCrest className="w-20 h-20 opacity-60 mb-3" />
        <p className="font-display text-sm tracking-wide">{fallbackTitle || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
