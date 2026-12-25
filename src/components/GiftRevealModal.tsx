import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gift, Share2, Sparkles, X } from 'lucide-react';
import { ChristmasMessage, WrappingStyleId } from '../types/gift';
import { ChristmasGift } from './ChristmasGift';

interface GiftRevealModalProps {
  isOpen: boolean;
  message: ChristmasMessage | null;
  styleId: WrappingStyleId;
  onClose: () => void;
  onOpenAnother: () => void;
  onShareMessage: (msg: ChristmasMessage, styleId: WrappingStyleId) => void;
}

const SPARKLE_POSITIONS = [
  { x: -92, y: -48, delay: 0.05 },
  { x: 96, y: -42, delay: 0.1 },
  { x: -110, y: 18, delay: 0.15 },
  { x: 112, y: 24, delay: 0.2 },
  { x: -64, y: 68, delay: 0.12 },
  { x: 68, y: 64, delay: 0.18 },
];

export const GiftRevealModal: React.FC<GiftRevealModalProps> = ({
  isOpen,
  message,
  styleId,
  onClose,
  onOpenAnother,
  onShareMessage,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && message && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gift-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#020A07]/75 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="glass-panel relative z-10 w-full max-w-lg overflow-hidden rounded-3xl p-6 text-center sm:p-8"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gift message"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#F3C871]/25 bg-[#071F18]/60 text-[#FDF8EE]/80 transition-colors hover:border-[#F3C871] hover:text-[#FDF8EE]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Sparkle Burst + Opening Gift */}
            <div className="relative mx-auto mb-5 flex h-24 w-24 items-center justify-center">
              {SPARKLE_POSITIONS.map((sp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0.3, 1.1, 0.5],
                    x: sp.x * 0.65,
                    y: sp.y * 0.65,
                  }}
                  transition={{ duration: 1.1, delay: sp.delay, ease: 'easeOut' }}
                  aria-hidden="true"
                  className="pointer-events-none absolute text-[#F3C871]"
                >
                  <Sparkles className="h-4 w-4" />
                </motion.div>
              ))}

              <ChristmasGift styleId={styleId} size="lg" isOpen />
            </div>

            {/* Theme Pill */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F3C871]/35 bg-[#F3C871]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#FAE5A5]">
                <Sparkles className="h-3 w-3" />
                {message.theme}
              </span>
            </motion.div>

            {/* Title & Message */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22 }}
              className="mt-4"
            >
              <h3
                id="gift-modal-title"
                className="font-display text-2xl font-semibold text-[#FDF8EE] sm:text-3xl"
              >
                {message.title}
              </h3>

              <p className="font-message mt-4 text-xl leading-relaxed text-[#FDF8EE]/95 italic sm:text-2xl">
                &ldquo;{message.message}&rdquo;
              </p>

              <p className="mt-4 text-sm font-medium text-[#F3C871]">
                {message.wish}
              </p>
            </motion.div>

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={onOpenAnother}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3C871] to-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#071F18] shadow-[0_8px_24px_rgba(243,200,113,0.3)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Gift className="h-4 w-4" />
                <span>Open Another Gift</span>
              </button>

              <button
                type="button"
                onClick={() => onShareMessage(message, styleId)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F3C871]/40 bg-[#0F3D2E]/70 px-6 py-3 text-sm font-semibold text-[#FDF8EE] transition-colors hover:border-[#F3C871] hover:bg-[#14533D]"
              >
                <Share2 className="h-4 w-4 text-[#F3C871]" />
                <span>Share This Message</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
