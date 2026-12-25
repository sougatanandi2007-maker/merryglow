import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { ChristmasMessage, WrappingStyleId } from '../types/gift';
import { ChristmasGift } from './ChristmasGift';

export interface TreeGiftSlot {
  id: string;
  messageIndex: number;
  styleId: WrappingStyleId;
  size: 'sm' | 'md' | 'lg';
  topPct: number;
  leftPct: number;
  swayDelay: number;
}

const TREE_GIFTS: TreeGiftSlot[] = [
  { id: 'gift-1', messageIndex: 0, styleId: 'classic-red', size: 'sm', topPct: 24, leftPct: 48, swayDelay: 0 },
  { id: 'gift-2', messageIndex: 1, styleId: 'golden-celebration', size: 'sm', topPct: 33, leftPct: 39, swayDelay: 0.6 },
  { id: 'gift-3', messageIndex: 2, styleId: 'snowflake-silver', size: 'md', topPct: 35, leftPct: 58, swayDelay: 1.2 },
  { id: 'gift-4', messageIndex: 3, styleId: 'candy-cane', size: 'md', topPct: 46, leftPct: 33, swayDelay: 0.3 },
  { id: 'gift-5', messageIndex: 4, styleId: 'emerald-magic', size: 'md', topPct: 47, leftPct: 51, swayDelay: 1.8 },
  { id: 'gift-6', messageIndex: 5, styleId: 'classic-red', size: 'sm', topPct: 49, leftPct: 65, swayDelay: 0.9 },
  { id: 'gift-7', messageIndex: 6, styleId: 'golden-celebration', size: 'lg', topPct: 60, leftPct: 27, swayDelay: 1.5 },
  { id: 'gift-8', messageIndex: 7, styleId: 'snowflake-silver', size: 'md', topPct: 62, leftPct: 44, swayDelay: 0.4 },
  { id: 'gift-9', messageIndex: 8, styleId: 'candy-cane', size: 'lg', topPct: 61, leftPct: 63, swayDelay: 2.1 },
  { id: 'gift-10', messageIndex: 9, styleId: 'emerald-magic', size: 'lg', topPct: 74, leftPct: 23, swayDelay: 0.8 },
  { id: 'gift-11', messageIndex: 10, styleId: 'classic-red', size: 'lg', topPct: 75, leftPct: 49, swayDelay: 1.3 },
  { id: 'gift-12', messageIndex: 11, styleId: 'golden-celebration', size: 'md', topPct: 74, leftPct: 72, swayDelay: 0.2 },
];

const FAIRY_LIGHTS = [
  { x: 250, y: 118, delay: 0.1, color: '#FAE5A5' },
  { x: 222, y: 158, delay: 0.7, color: '#F3C871' },
  { x: 278, y: 162, delay: 1.2, color: '#FAE5A5' },
  { x: 196, y: 215, delay: 0.4, color: '#F3C871' },
  { x: 250, y: 228, delay: 1.6, color: '#FFF3C4' },
  { x: 304, y: 218, delay: 0.9, color: '#F3C871' },
  { x: 170, y: 286, delay: 1.1, color: '#FAE5A5' },
  { x: 226, y: 298, delay: 0.2, color: '#F3C871' },
  { x: 282, y: 294, delay: 1.9, color: '#FFF3C4' },
  { x: 332, y: 284, delay: 0.5, color: '#F3C871' },
  { x: 142, y: 364, delay: 0.8, color: '#FAE5A5' },
  { x: 204, y: 378, delay: 1.4, color: '#F3C871' },
  { x: 268, y: 372, delay: 0.3, color: '#FFF3C4' },
  { x: 328, y: 376, delay: 1.7, color: '#F3C871' },
  { x: 366, y: 360, delay: 1.0, color: '#FAE5A5' },
  { x: 118, y: 446, delay: 0.6, color: '#F3C871' },
  { x: 185, y: 462, delay: 1.3, color: '#FFF3C4' },
  { x: 256, y: 454, delay: 0.1, color: '#F3C871' },
  { x: 322, y: 464, delay: 1.8, color: '#FAE5A5' },
  { x: 386, y: 444, delay: 0.9, color: '#F3C871' },
];

const ORNAMENTS = [
  { x: 235, y: 188, r: 7, fill: '#DC2626', highlight: '#FCA5A5' },
  { x: 286, y: 248, r: 8, fill: '#F3C871', highlight: '#FFFBEB' },
  { x: 186, y: 262, r: 7.5, fill: '#E2E8F0', highlight: '#FFFFFF' },
  { x: 255, y: 332, r: 8.5, fill: '#DC2626', highlight: '#FCA5A5' },
  { x: 152, y: 338, r: 8, fill: '#F3C871', highlight: '#FFFBEB' },
  { x: 342, y: 336, r: 7.5, fill: '#E2E8F0', highlight: '#FFFFFF' },
  { x: 218, y: 416, r: 9, fill: '#DC2626', highlight: '#FCA5A5' },
  { x: 302, y: 422, r: 8.5, fill: '#F3C871', highlight: '#FFFBEB' },
  { x: 132, y: 422, r: 8, fill: '#E2E8F0', highlight: '#FFFFFF' },
  { x: 372, y: 418, r: 8.5, fill: '#DC2626', highlight: '#FCA5A5' },
];

interface ChristmasTreeProps {
  messages: ChristmasMessage[];
  openedGiftIds: Set<string>;
  activeGiftId: string | null;
  onSelectGift: (slot: TreeGiftSlot, message: ChristmasMessage) => void;
}

export const ChristmasTree: React.FC<ChristmasTreeProps> = ({
  messages,
  openedGiftIds,
  activeGiftId,
  onSelectGift,
}) => {
  return (
    <section
      id="tree-experience"
      className="relative z-20 overflow-hidden px-4 pb-24 pt-12 sm:px-6"
    >
      {/* Emerald & Amber Stained-Glass Cathedral Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
        <img
          src="/images/cathedral-glow.jpg"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-35 saturate-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071F18] via-[#071F18]/55 to-[#071F18]" />
        <div className="cathedral-arch-glow absolute inset-0" />
      </div>

      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F3C871]">
            <Sparkles className="h-3.5 w-3.5" />
            Interactive Tree
          </span>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[#FDF8EE] sm:text-4xl">
            Choose a Hanging Gift
          </h2>
          <p className="mx-auto mt-2.5 max-w-lg text-sm text-[#E8DCC4]/85 sm:text-base">
            Tap any gift nestled among the branches to unwrap a special Christmas message.
          </p>
          <p className="mt-3 text-xs font-medium text-[#FAE5A5]/80">
            {openedGiftIds.size} of {TREE_GIFTS.length} gifts unwrapped
          </p>
        </div>

      {/* Tree Container */}
      <div className="relative mx-auto w-full max-w-[540px] aspect-[500/600]">
        {/* Warm Tree Halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[12%] bottom-[10%] top-[14%] rounded-full bg-radial from-[#F3C871]/16 via-[#14533D]/20 to-transparent blur-3xl"
        />

        {/* Layered Realistic SVG Pine Tree */}
        <svg
          viewBox="0 0 500 600"
          fill="none"
          aria-hidden="true"
          className="h-full w-full drop-shadow-[0_24px_48px_rgba(2,10,8,0.75)]"
        >
          <defs>
            <linearGradient id="tierTop" x1="250" y1="68" x2="250" y2="178" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1F6F52" />
              <stop offset="100%" stopColor="#0C3B2B" />
            </linearGradient>
            <linearGradient id="tierMid1" x1="250" y1="138" x2="250" y2="256" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1B6449" />
              <stop offset="100%" stopColor="#0A3325" />
            </linearGradient>
            <linearGradient id="tierMid2" x1="250" y1="204" x2="250" y2="334" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#175941" />
              <stop offset="100%" stopColor="#082B1F" />
            </linearGradient>
            <linearGradient id="tierMid3" x1="250" y1="274" x2="250" y2="414" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#134E39" />
              <stop offset="100%" stopColor="#07241A" />
            </linearGradient>
            <linearGradient id="tierBase" x1="250" y1="350" x2="250" y2="500" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#104431" />
              <stop offset="100%" stopColor="#051B14" />
            </linearGradient>
            <linearGradient id="trunkGrad" x1="226" y1="490" x2="274" y2="490" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4A2C18" />
              <stop offset="50%" stopColor="#7C4A2D" />
              <stop offset="100%" stopColor="#3B2111" />
            </linearGradient>
            <radialGradient id="floorGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(250 552) scale(170 28)">
              <stop stopColor="#F3C871" stopOpacity="0.32" />
              <stop offset="1" stopColor="#071F18" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft floor shadow & golden reflection */}
          <ellipse cx="250" cy="552" rx="170" ry="28" fill="url(#floorGlow)" />

          {/* Trunk */}
          <rect x="228" y="486" width="44" height="62" rx="6" fill="url(#trunkGrad)" />

          {/* Base Tier */}
          <path
            d="M250 342 L434 484 Q392 504 345 488 Q300 508 250 494 Q200 508 155 488 Q108 504 66 484 Z"
            fill="url(#tierBase)"
          />
          {/* Tier 4 */}
          <path
            d="M250 268 L402 402 Q364 420 325 406 Q288 424 250 412 Q212 424 175 406 Q136 420 98 402 Z"
            fill="url(#tierMid3)"
          />
          {/* Tier 3 */}
          <path
            d="M250 198 L368 322 Q335 338 302 326 Q275 340 250 330 Q225 340 198 326 Q165 338 132 322 Z"
            fill="url(#tierMid2)"
          />
          {/* Tier 2 */}
          <path
            d="M250 134 L334 244 Q306 258 280 248 Q264 258 250 250 Q236 258 220 248 Q194 258 166 244 Z"
            fill="url(#tierMid1)"
          />
          {/* Top Tier */}
          <path
            d="M250 68 L302 168 Q282 178 265 171 Q257 177 250 173 Q243 177 235 171 Q218 178 198 168 Z"
            fill="url(#tierTop)"
          />

          {/* Warm Draped Golden Garlands */}
          <path
            d="M208 160 Q250 184 292 158"
            stroke="#F3C871"
            strokeWidth="2.2"
            strokeDasharray="4 4"
            opacity="0.65"
          />
          <path
            d="M174 236 Q250 270 326 234"
            stroke="#F3C871"
            strokeWidth="2.4"
            strokeDasharray="4 4"
            opacity="0.6"
          />
          <path
            d="M140 314 Q250 356 360 312"
            stroke="#F3C871"
            strokeWidth="2.5"
            strokeDasharray="5 5"
            opacity="0.58"
          />
          <path
            d="M104 394 Q250 444 396 392"
            stroke="#F3C871"
            strokeWidth="2.6"
            strokeDasharray="5 5"
            opacity="0.55"
          />
          <path
            d="M78 474 Q250 526 422 472"
            stroke="#F3C871"
            strokeWidth="2.6"
            strokeDasharray="5 5"
            opacity="0.5"
          />

          {/* Ornaments */}
          {ORNAMENTS.map((orn, idx) => (
            <g key={idx}>
              <circle cx={orn.x} cy={orn.y} r={orn.r} fill={orn.fill} />
              <circle
                cx={orn.x - orn.r * 0.3}
                cy={orn.y - orn.r * 0.3}
                r={orn.r * 0.28}
                fill={orn.highlight}
                opacity="0.85"
              />
            </g>
          ))}

          {/* Fairy Lights */}
          {FAIRY_LIGHTS.map((light, idx) => (
            <g key={idx}>
              <circle
                cx={light.x}
                cy={light.y}
                r="7.5"
                fill={light.color}
                opacity="0.18"
                className="animate-twinkle"
                style={{ animationDelay: `${light.delay}s` }}
              />
              <circle
                cx={light.x}
                cy={light.y}
                r="3"
                fill={light.color}
                className="animate-twinkle"
                style={{ animationDelay: `${light.delay}s` }}
              />
            </g>
          ))}

          {/* Glowing Star on Top */}
          <g className="animate-star-pulse">
            <circle cx="250" cy="48" r="24" fill="#F3C871" opacity="0.22" />
            <path
              d="M250 18 L256.8 36.5 L276.5 37.6 L261.2 49.8 L266.4 68.8 L250 58.2 L233.6 68.8 L238.8 49.8 L223.5 37.6 L243.2 36.5 Z"
              fill="#FAE5A5"
              stroke="#F3C871"
              strokeWidth="1.5"
            />
            <circle cx="250" cy="46" r="6" fill="#FFFFFF" opacity="0.7" />
          </g>
        </svg>

        {/* Interactive Hanging Gifts Overlay */}
        {TREE_GIFTS.map((slot) => {
          const msg = messages[slot.messageIndex % messages.length];
          const isOpen = activeGiftId === slot.id;
          const isOpened = openedGiftIds.has(slot.id);

          return (
            <motion.div
              key={slot.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: slot.messageIndex * 0.04 }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                top: `${slot.topPct}%`,
                left: `${slot.leftPct}%`,
              }}
            >
              <ChristmasGift
                styleId={slot.styleId}
                size={slot.size}
                hanging
                swayDelay={slot.swayDelay}
                isOpen={isOpen}
                isOpenedPreviously={isOpened}
                label={`Open ${msg.theme} Christmas gift`}
                onClick={() => onSelectGift(slot, msg)}
              />
            </motion.div>
          );
        })}
        </div>
      </div>
    </section>
  );
};

export { TREE_GIFTS };
