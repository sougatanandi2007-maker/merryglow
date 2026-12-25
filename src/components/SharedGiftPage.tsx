import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Gift, Home, Sparkles } from 'lucide-react';
import { WRAPPING_STYLE_MAP } from '../data/wrappingStyles';
import { DecodedGiftResult } from '../types/gift';
import { ChristmasGift } from './ChristmasGift';

interface SharedGiftPageProps {
  decoded: DecodedGiftResult;
  onCreateNewGift: () => void;
  onGoHome: () => void;
  onPlaySparkle?: () => void;
}

const BURST_PARTICLES = [
  { x: -120, y: -70, delay: 0.04 },
  { x: 125, y: -65, delay: 0.08 },
  { x: -140, y: 10, delay: 0.12 },
  { x: 145, y: 15, delay: 0.16 },
  { x: -85, y: 80, delay: 0.1 },
  { x: 90, y: 85, delay: 0.14 },
  { x: 0, y: -110, delay: 0.06 },
];

export const SharedGiftPage: React.FC<SharedGiftPageProps> = ({
  decoded,
  onCreateNewGift,
  onGoHome,
  onPlaySparkle,
}) => {
  const [isOpened, setIsOpened] = useState(false);

  if (!decoded.ok) {
    return (
      <main className="relative z-20 flex min-h-[calc(100vh-140px)] items-center justify-center px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel max-w-md rounded-3xl p-8 text-center"
        >
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-red-400/35 bg-red-950/50 text-red-300">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <h1 className="font-display text-2xl font-semibold text-[#FDF8EE] sm:text-3xl">
            This Gift Couldn&apos;t Be Unwrapped
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#E8DCC4]/80">
            {decoded.error}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={onCreateNewGift}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3C871] to-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#071F18]"
            >
              <Gift className="h-4 w-4" />
              <span>Create a Gift</span>
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F3C871]/35 bg-[#0F3D2E]/70 px-6 py-3 text-sm font-semibold text-[#FDF8EE]"
            >
              <Home className="h-4 w-4 text-[#F3C871]" />
              <span>Visit MerryGlow</span>
            </button>
          </div>
        </motion.div>
      </main>
    );
  }

  const { gift } = decoded;
  const style = WRAPPING_STYLE_MAP[gift.wrappingStyle];

  const handleOpenGift = () => {
    setIsOpened(true);
    onPlaySparkle?.();
  };

  return (
    <main className="relative z-20 flex min-h-[calc(100vh-140px)] flex-col items-center justify-center overflow-hidden px-4 py-14 text-center sm:px-6">
      {/* Emerald Cathedral Sanctuary Backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20">
        <img
          src="/images/cathedral-glow.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071F18]/85 via-[#071F18]/65 to-[#04130E]/95" />
      </div>

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] transition-colors duration-700"
        style={{ backgroundColor: style.glowRgba }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-panel relative w-full max-w-2xl overflow-hidden rounded-3xl px-6 py-10 sm:px-12 sm:py-14"
      >
        {/* Festive Intro */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#F3C871]/35 bg-[#F3C871]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAE5A5]">
          <Sparkles className="h-3.5 w-3.5 text-[#F3C871]" />
          <span>A Christmas Gift Awaits You</span>
        </div>

        <h1 className="font-display mt-5 text-3xl font-semibold text-[#FDF8EE] sm:text-4xl md:text-5xl">
          {gift.recipientName ? (
            <>
              For <span className="gold-shimmer-text italic">{gift.recipientName}</span>
            </>
          ) : (
            <>
              Wrapped With <span className="gold-shimmer-text italic">Warmth</span>
            </>
          )}
        </h1>

        {/* Gift Box + Sparkle Burst */}
        <div className="relative mx-auto my-8 flex h-40 w-40 items-center justify-center">
          {isOpened &&
            BURST_PARTICLES.map((p, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0.4, 1.2, 0.5],
                  x: p.x,
                  y: p.y,
                }}
                transition={{ duration: 1.25, delay: p.delay, ease: 'easeOut' }}
                aria-hidden="true"
                className="pointer-events-none absolute text-[#F3C871]"
              >
                <Sparkles className="h-5 w-5" />
              </motion.div>
            ))}

          <motion.div
            animate={
              isOpened
                ? { scale: [1, 1.08, 1] }
                : { y: [0, -6, 0] }
            }
            transition={
              isOpened
                ? { duration: 0.6 }
                : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            <ChristmasGift styleId={gift.wrappingStyle} size="xl" isOpen={isOpened} />
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          {!isOpened ? (
            <motion.div
              key="closed-cta"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <p className="mx-auto max-w-md text-sm text-[#E8DCC4]/80 sm:text-base">
                {gift.senderName
                  ? `${gift.senderName} sent you a personal Christmas message.`
                  : 'Someone special sent you a personal Christmas message.'}
              </p>

              <motion.button
                type="button"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleOpenGift}
                className="mt-2 inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3C871] to-[#D4AF37] px-9 py-4 text-base font-semibold text-[#071F18] shadow-[0_12px_34px_rgba(243,200,113,0.4)] transition-shadow hover:shadow-[0_16px_42px_rgba(243,200,113,0.55)]"
              >
                <Gift className="h-5 w-5" />
                <span>Open Your Gift</span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="opened-message"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="space-y-6"
            >
              <div className="rounded-2xl border border-[#F3C871]/25 bg-[#071F18]/70 px-6 py-7 sm:px-8">
                <p className="font-message whitespace-pre-line text-2xl italic leading-relaxed text-[#FDF8EE] sm:text-3xl">
                  &ldquo;{gift.message}&rdquo;
                </p>

                {gift.senderName && (
                  <p className="mt-6 text-sm font-semibold tracking-wide text-[#F3C871]">
                    — With Christmas warmth, {gift.senderName}
                  </p>
                )}
              </div>

              <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onCreateNewGift}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3C871] to-[#D4AF37] px-7 py-3.5 text-sm font-semibold text-[#071F18] shadow-[0_10px_28px_rgba(243,200,113,0.3)] sm:w-auto"
                >
                  <Gift className="h-4 w-4" />
                  <span>Create a Gift for Someone Else</span>
                </motion.button>

                <button
                  type="button"
                  onClick={onGoHome}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#F3C871]/35 bg-[#0F3D2E]/70 px-6 py-3.5 text-sm font-semibold text-[#FDF8EE] transition-colors hover:border-[#F3C871] sm:w-auto"
                >
                  <Home className="h-4 w-4 text-[#F3C871]" />
                  <span>Explore the Tree</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </main>
  );
};
