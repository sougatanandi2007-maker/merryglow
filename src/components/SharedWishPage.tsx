import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Home, Sparkles, Star } from 'lucide-react';
import { WISH_CARD_STYLE_MAP } from '../data/wishes';
import { DecodedWishResult } from '../types/gift';

interface SharedWishPageProps {
  decoded: DecodedWishResult;
  onCreateWish: () => void;
  onGoHome: () => void;
}

export const SharedWishPage: React.FC<SharedWishPageProps> = ({
  decoded,
  onCreateWish,
  onGoHome,
}) => {
  if (!decoded.ok) {
    return (
      <main className="relative z-20 flex min-h-[calc(100vh-140px)] items-center justify-center px-4 py-16">
        <div className="glass-panel max-w-md rounded-3xl p-8 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-red-400/35 bg-red-950/50 text-red-300">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <h1 className="font-display text-2xl font-semibold text-[#FDF8EE]">
            Wish Link Unavailable
          </h1>
          <p className="mt-3 text-sm text-[#E8DCC4]/80">{decoded.error}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={onCreateWish}
              className="rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3C871] to-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#071F18]"
            >
              Make a Wish
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="rounded-full border border-[#F3C871]/35 bg-[#0F3D2E]/70 px-6 py-3 text-sm font-semibold text-[#FDF8EE]"
            >
              Return Home
            </button>
          </div>
        </div>
      </main>
    );
  }

  const { wish } = decoded;
  const style = WISH_CARD_STYLE_MAP[wish.cardStyle];

  return (
    <main className="relative z-20 flex min-h-[calc(100vh-140px)] items-center justify-center px-4 py-14 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55 }}
        className={`relative w-full max-w-xl rounded-3xl border p-8 text-center shadow-2xl sm:p-12 ${style.bgClass} ${style.borderClass}`}
      >
        <div className="mb-6 flex justify-center">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest ${style.badgeClass}`}
          >
            <Star className="h-3.5 w-3.5" />
            A Shared Christmas Wish
          </span>
        </div>

        <p className="font-message whitespace-pre-line text-2xl italic leading-relaxed text-[#FDF8EE] sm:text-3xl">
          &ldquo;{wish.wish}&rdquo;
        </p>

        <p className="mt-6 text-sm font-semibold tracking-wide text-[#F3C871]">
          — {wish.authorName || 'A Christmas Dreamer'}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onCreateWish}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3C871] to-[#D4AF37] px-7 py-3.5 text-sm font-semibold text-[#071F18] sm:w-auto"
          >
            <Sparkles className="h-4 w-4" />
            <span>Make Your Own Wish</span>
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#F3C871]/35 bg-[#071F18]/70 px-6 py-3.5 text-sm font-semibold text-[#FDF8EE] sm:w-auto"
          >
            <Home className="h-4 w-4 text-[#F3C871]" />
            <span>Explore MerryGlow</span>
          </button>
        </div>
      </motion.div>
    </main>
  );
};
