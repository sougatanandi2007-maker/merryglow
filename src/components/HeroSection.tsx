import React from 'react';
import { motion } from 'framer-motion';
import { Gift, Sparkles, TreePine } from 'lucide-react';

interface HeroSectionProps {
  onExploreTree: () => void;
  onCreateGift: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreTree,
  onCreateGift,
}) => {
  return (
    <section
      id="hero"
      className="relative z-20 flex min-h-[86vh] flex-col items-center justify-center overflow-hidden px-4 pb-20 pt-16 text-center sm:px-6 md:pt-20"
    >
      {/* Santa Sleigh & Twilight Pine Sky Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
        <img
          src="/images/santa-sleigh-sky.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-55 brightness-90 contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071F18]/75 via-[#071F18]/45 to-[#071F18]" />
        <div className="absolute inset-0 bg-radial from-[#F3C871]/10 via-transparent to-[#04130E]/85" />
      </div>

      {/* Ambient radial halo behind hero text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F3C871]/12 blur-[100px] sm:h-[480px] sm:w-[480px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="mx-auto max-w-3xl"
      >
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F3C871]/40 bg-[#071F18]/70 px-4 py-1.5 text-xs font-medium tracking-wide text-[#FAE5A5] shadow-[0_0_24px_rgba(243,200,113,0.18)] backdrop-blur-md sm:text-sm">
          <Sparkles className="h-3.5 w-3.5 text-[#F3C871]" />
          <span>A little magic. A little kindness. A lot of Christmas.</span>
        </div>

        <h1 className="font-display text-4xl font-semibold leading-[1.12] tracking-tight text-[#FDF8EE] drop-shadow-[0_6px_28px_rgba(4,19,14,0.85)] sm:text-5xl md:text-6xl lg:text-7xl">
          The Magic of Christmas{' '}
          <span className="gold-shimmer-text italic">Lives in Giving.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#FDF8EE]/90 drop-shadow-[0_2px_12px_rgba(4,19,14,0.85)] sm:text-lg md:text-xl">
          This Christmas, send someone a little happiness wrapped in a gift.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onExploreTree}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3C871] to-[#D4AF37] px-7 py-3.5 text-sm font-semibold text-[#071F18] shadow-[0_10px_30px_rgba(243,200,113,0.38)] transition-shadow hover:shadow-[0_14px_36px_rgba(243,200,113,0.55)] sm:w-auto sm:text-base"
          >
            <TreePine className="h-4 w-4" />
            <span>Explore the Christmas Tree</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={onCreateGift}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#F3C871]/55 bg-[#071F18]/75 px-7 py-3.5 text-sm font-semibold text-[#FDF8EE] backdrop-blur-md transition-colors hover:border-[#F3C871] hover:bg-[#14533D]/85 sm:w-auto sm:text-base"
          >
            <Gift className="h-4 w-4 text-[#F3C871]" />
            <span>Create a Gift</span>
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
};
