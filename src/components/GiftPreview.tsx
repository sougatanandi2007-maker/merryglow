import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { WRAPPING_STYLE_MAP } from '../data/wrappingStyles';
import { WrappingStyleId } from '../types/gift';
import { ChristmasGift } from './ChristmasGift';

interface GiftPreviewProps {
  recipientName: string;
  senderName: string;
  message: string;
  wrappingStyle: WrappingStyleId;
  isWrapping?: boolean;
  isWrappedSuccess?: boolean;
}

export const GiftPreview: React.FC<GiftPreviewProps> = ({
  recipientName,
  senderName,
  message,
  wrappingStyle,
  isWrapping = false,
  isWrappedSuccess = false,
}) => {
  const style = WRAPPING_STYLE_MAP[wrappingStyle];

  return (
    <div className="glass-card-subtle relative flex flex-col items-center justify-between overflow-hidden rounded-3xl p-6 text-center sm:p-8">
      {/* Ambient radial glow matching selected wrapping */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-colors duration-500"
        style={{ backgroundColor: style.glowRgba }}
      />

      <div className="relative z-10 w-full">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F3C871]/30 bg-[#071F18]/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#FAE5A5]">
          <Sparkles className="h-3 w-3 text-[#F3C871]" />
          Live Gift Preview
        </span>
      </div>

      {/* Gift Box Visual */}
      <motion.div
        key={wrappingStyle}
        initial={{ scale: 0.92, opacity: 0.7 }}
        animate={
          isWrapping
            ? { scale: [1, 1.08, 0.96, 1], rotate: [0, -3, 3, 0] }
            : { scale: 1, opacity: 1 }
        }
        transition={{ duration: 0.55 }}
        className="relative z-10 my-8 flex items-center justify-center"
      >
        <ChristmasGift
          styleId={wrappingStyle}
          size="xl"
          isOpen={!isWrappedSuccess && !isWrapping && message.trim().length === 0}
        />
      </motion.div>

      {/* Gift Tag Preview */}
      <div className="relative z-10 w-full rounded-2xl border border-[#F3C871]/20 bg-[#071F18]/75 p-4 text-left">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F3C871]/15 pb-2.5 text-xs">
          <span className="font-medium text-[#E8DCC4]/80">
            To:{' '}
            <span className="font-semibold text-[#FDF8EE]">
              {recipientName.trim() || 'Someone Special'}
            </span>
          </span>
          <span className="font-medium text-[#E8DCC4]/80">
            From:{' '}
            <span className="font-semibold text-[#F3C871]">
              {senderName.trim() || 'A Friend'}
            </span>
          </span>
        </div>

        <p className="font-message mt-3 line-clamp-3 min-h-[3.75rem] text-base italic leading-relaxed text-[#FDF8EE]/90">
          {message.trim()
            ? `“${message.trim()}”`
            : '“Your heartfelt Christmas message will appear here when unwrapped…”'}
        </p>

        <div className="mt-3 flex items-center justify-between text-[11px] text-[#E8DCC4]/60">
          <span>{style.name}</span>
          <span>{style.tagline}</span>
        </div>
      </div>
    </div>
  );
};
