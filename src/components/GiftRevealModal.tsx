import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gift, PenLine, RotateCcw, Share2, Sparkles, X } from 'lucide-react';
import { useCinematicGiftSequence } from '../hooks/useCinematicGiftSequence';
import { ChristmasMessage, WrappingStyleId } from '../types/gift';
import { ChristmasGift } from './ChristmasGift';

interface GiftRevealModalProps {
  isOpen: boolean;
  message: ChristmasMessage | null;
  styleId: WrappingStyleId;
  reducedMotion?: boolean;
  onClose: () => void;
  onOpenAnother: () => void;
  onCreateAnother: () => void;
  onShareMessage: (msg: ChristmasMessage, styleId: WrappingStyleId) => void;
}

const SPARKLE_POSITIONS = [
  { x: -105, y: -54, delay: 0.05 },
  { x: 108, y: -48, delay: 0.1 },
  { x: -124, y: 16, delay: 0.15 },
  { x: 126, y: 20, delay: 0.2 },
  { x: -72, y: 74, delay: 0.12 },
  { x: 76, y: 70, delay: 0.18 },
  { x: 0, y: -88, delay: 0.08 },
];

export const GiftRevealModal: React.FC<GiftRevealModalProps> = ({
  isOpen,
  message,
  styleId,
  reducedMotion = false,
  onClose,
  onOpenAnother,
  onCreateAnother,
  onShareMessage,
}) => {
  const { stage, visibleText, isTextComplete, startSequence } = useCinematicGiftSequence({
    styleId,
    message: message?.message ?? '',
    autoStart: isOpen && Boolean(message),
    reducedMotion,
  });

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

  const showOpenedBox = stage === 'opening' || stage === 'revealed';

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
            className="fixed inset-0 bg-[#020A07]/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 250, damping: 22 }}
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

            {/* Cinematic Gift Stage */}
            <div className="relative mx-auto mb-5 flex h-28 w-28 items-center justify-center">
              {(stage === 'shaking' || stage === 'opening' || stage === 'revealed') &&
                SPARKLE_POSITIONS.map((sp, i) => (
                  <motion.div
                    key={`${stage}-${i}`}
                    initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0.3, 1.15, 0.5],
                      x: sp.x * 0.65,
                      y: sp.y * 0.65,
                    }}
                    transition={{ duration: 1.15, delay: sp.delay, ease: 'easeOut' }}
                    aria-hidden="true"
                    className="pointer-events-none absolute text-[#F3C871]"
                  >
                    <Sparkles className="h-4 w-4" />
                  </motion.div>
                ))}

              <ChristmasGift
                styleId={styleId}
                size="lg"
                isShaking={stage === 'shaking'}
                ribbonUntied={stage === 'untying' || showOpenedBox}
                isOpen={showOpenedBox}
                innerGlow={showOpenedBox}
              />
            </div>

            {/* Theme Pill */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F3C871]/35 bg-[#F3C871]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#FAE5A5]">
                <Sparkles className="h-3 w-3" />
                {message.theme}
              </span>
            </motion.div>

            {/* Title & Letter-by-Letter Message */}
            <div className="mt-4 min-h-[168px]">
              <h3
                id="gift-modal-title"
                className="font-display text-2xl font-semibold text-[#FDF8EE] sm:text-3xl"
              >
                {message.title}
              </h3>

              {stage === 'revealed' ? (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="font-message mt-4 text-xl leading-relaxed text-[#FDF8EE]/95 italic sm:text-2xl">
                    &ldquo;{visibleText}&rdquo;
                    {!isTextComplete && (
                      <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-[#F3C871] align-middle" />
                    )}
                  </p>

                  {isTextComplete && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-4 text-sm font-medium text-[#F3C871]"
                    >
                      {message.wish}
                    </motion.p>
                  )}
                </motion.div>
              ) : (
                <p className="mt-6 text-sm italic text-[#FAE5A5]/75">
                  Unwrapping your Christmas message...
                </p>
              )}
            </div>

            {/* Controls */}
            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={onOpenAnother}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3C871] to-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#071F18] shadow-[0_8px_24px_rgba(243,200,113,0.3)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Gift className="h-4 w-4" />
                <span>Open Another Gift</span>
              </button>

              <button
                type="button"
                onClick={() => onShareMessage(message, styleId)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F3C871]/40 bg-[#0F3D2E]/70 px-5 py-3 text-sm font-semibold text-[#FDF8EE] transition-colors hover:border-[#F3C871] hover:bg-[#14533D]"
              >
                <Share2 className="h-4 w-4 text-[#F3C871]" />
                <span>Share This Gift</span>
              </button>
            </div>

            <div className="mt-4 flex items-center justify-center gap-5 text-xs text-[#E8DCC4]/75">
              <button
                type="button"
                onClick={startSequence}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F3C871]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay animation</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onCreateAnother();
                }}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F3C871]"
              >
                <PenLine className="h-3.5 w-3.5" />
                <span>Create another gift</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
