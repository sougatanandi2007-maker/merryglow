import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { WRAPPING_STYLE_MAP } from '../data/wrappingStyles';
import { WrappingStyleId } from '../types/gift';

interface ChristmasGiftProps {
  styleId: WrappingStyleId;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isOpen?: boolean;
  isOpenedPreviously?: boolean;
  hanging?: boolean;
  swayDelay?: number;
  label?: string;
  onClick?: () => void;
  className?: string;
}

const SIZE_MAP = {
  sm: 44,
  md: 54,
  lg: 64,
  xl: 136,
};

export const ChristmasGift: React.FC<ChristmasGiftProps> = ({
  styleId,
  size = 'md',
  isOpen = false,
  isOpenedPreviously = false,
  hanging = false,
  swayDelay = 0,
  label,
  onClick,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const style = WRAPPING_STYLE_MAP[styleId];
  const px = SIZE_MAP[size];

  const boxContent = (
    <div
      className={`relative inline-flex flex-col items-center select-none ${
        hanging ? 'animate-sway' : ''
      } ${className}`}
      style={hanging ? { animationDelay: `${swayDelay}s` } : undefined}
    >
      {hanging && (
        <div
          aria-hidden="true"
          className="h-3.5 w-[1.5px] bg-gradient-to-b from-[#F3C871]/80 to-[#F3C871]"
        />
      )}

      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100"
        style={{ backgroundColor: style.glowRgba }}
      />

      <svg
        width={px}
        height={px}
        viewBox="0 0 100 100"
        fill="none"
        className="overflow-visible drop-shadow-[0_8px_14px_rgba(0,0,0,0.45)]"
      >
        <defs>
          <linearGradient id={`box-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={style.boxHighlight} />
            <stop offset="55%" stopColor={style.boxBase} />
            <stop offset="100%" stopColor={style.boxShadow} />
          </linearGradient>
          <linearGradient id={`rib-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={style.ribbonHighlight} />
            <stop offset="100%" stopColor={style.ribbonMain} />
          </linearGradient>
          {style.pattern === 'stripes' && (
            <pattern
              id={`pat-${uid}`}
              width="14"
              height="14"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(35)"
            >
              <rect width="7" height="14" fill="#DC2626" opacity="0.22" />
            </pattern>
          )}
          {style.pattern === 'dots' && (
            <pattern id={`pat-${uid}`} width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="7" cy="7" r="1.5" fill="#FAE5A5" opacity="0.32" />
            </pattern>
          )}
          {style.pattern === 'stars' && (
            <pattern id={`pat-${uid}`} width="18" height="18" patternUnits="userSpaceOnUse">
              <path
                d="M9 3L10.1 6.5L13.6 7.5L10.1 8.5L9 12L7.9 8.5L4.4 7.5L7.9 6.5L9 3Z"
                fill="#FFFFFF"
                opacity="0.28"
              />
            </pattern>
          )}
          {style.pattern === 'snowflakes' && (
            <pattern id={`pat-${uid}`} width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="9" cy="9" r="1.8" fill="#E0F2FE" opacity="0.4" />
              <circle cx="3" cy="3" r="0.9" fill="#FFFFFF" opacity="0.3" />
            </pattern>
          )}
          {style.pattern === 'foil' && (
            <pattern id={`pat-${uid}`} width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M0 16L16 0" stroke="#F3C871" strokeWidth="0.7" opacity="0.2" />
            </pattern>
          )}
        </defs>

        {/* Box Body */}
        <g>
          <rect
            x="14"
            y="38"
            width="72"
            height="54"
            rx="6"
            fill={`url(#box-${uid})`}
          />
          <rect
            x="14"
            y="38"
            width="72"
            height="54"
            rx="6"
            fill={`url(#pat-${uid})`}
          />
          {/* Subtle inner shadow under lid */}
          <rect x="14" y="38" width="72" height="6" fill="#000000" opacity="0.22" />
          {/* Vertical ribbon on body */}
          <rect x="43" y="38" width="14" height="54" fill={`url(#rib-${uid})`} />
        </g>

        {/* Box Lid + Bow (animates open when isOpen is true) */}
        <motion.g
          animate={
            isOpen
              ? { y: -18, rotate: -11, opacity: 0.92 }
              : { y: 0, rotate: 0, opacity: 1 }
          }
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
          style={{ originX: '14px', originY: '38px' }}
        >
          {/* Lid */}
          <rect
            x="10"
            y="26"
            width="80"
            height="15"
            rx="4"
            fill={style.lidColor}
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1"
          />
          <rect x="43" y="26" width="14" height="15" fill={`url(#rib-${uid})`} />

          {/* Bow Left & Right Loops */}
          <path
            d="M50 26C41 14 25 14 28 24C30 29 44 27 50 26Z"
            fill={style.ribbonMain}
            stroke={style.ribbonHighlight}
            strokeWidth="1"
          />
          <path
            d="M50 26C59 14 75 14 72 24C70 29 56 27 50 26Z"
            fill={style.ribbonMain}
            stroke={style.ribbonHighlight}
            strokeWidth="1"
          />
          {/* Bow Center Knot */}
          <circle
            cx="50"
            cy="25"
            r="5.5"
            fill={style.ribbonHighlight}
            stroke={style.ribbonMain}
            strokeWidth="1.5"
          />
        </motion.g>
      </svg>

      {isOpenedPreviously && (
        <span
          aria-label="Opened"
          className="mt-0.5 rounded-full bg-[#F3C871]/20 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#FAE5A5]"
        >
          Opened
        </span>
      )}
    </div>
  );

  if (onClick) {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        aria-label={label || 'Open Christmas gift'}
        whileHover={{ scale: 1.14, y: -3 }}
        whileTap={{ scale: 0.94 }}
        className="group relative flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl focus-visible:ring-2 focus-visible:ring-[#F3C871]"
      >
        {boxContent}
      </motion.button>
    );
  }

  return boxContent;
};
