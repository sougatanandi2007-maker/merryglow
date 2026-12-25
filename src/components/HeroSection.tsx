import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Sparkles, Star } from 'lucide-react';

interface HeroSectionProps {
  onExploreStory: () => void;
  onEnterWonderland: () => void;
}

const TWINKLE_STARS = [
  { top: '12%', left: '14%', delay: '0s', size: 3 },
  { top: '18%', left: '28%', delay: '0.9s', size: 2 },
  { top: '9%', left: '68%', delay: '0.4s', size: 3 },
  { top: '22%', left: '82%', delay: '1.4s', size: 2.5 },
  { top: '30%', left: '10%', delay: '1.9s', size: 2 },
  { top: '15%', left: '42%', delay: '0.6s', size: 2 },
  { top: '26%', left: '91%', delay: '1.1s', size: 3 },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreStory,
  onEnterWonderland,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [imgSrc, setImgSrc] = useState('/images/hero-village.jpg');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.65], [0, 48]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#071426]"
    >
      {/* Parallax Village Background */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={imgSrc}
          onError={() => setImgSrc('/images/cathedral-glow.jpg')}
          alt="Illuminated European Christmas village at night with a glowing Gothic church and snow-covered rooftops"
          className="h-full w-full object-cover object-center"
        />
        {/* Cinematic Midnight & Golden Atmospheric Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#071426]/80 via-[#071426]/42 to-[#071426]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(217,182,111,0.14)_0%,rgba(7,20,38,0.68)_72%)]" />
      </motion.div>

      {/* Twinkling Starry Sky + Subtle Bethlehem Star */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {TWINKLE_STARS.map((star, idx) => (
          <span
            key={idx}
            className="animate-twinkle absolute rounded-full bg-[#FFF8E9]"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
              boxShadow: '0 0 10px rgba(217,182,111,0.9)',
            }}
          />
        ))}

        {/* Radiant Star of Bethlehem */}
        <div className="absolute top-[11%] left-1/2 -translate-x-1/2 flex flex-col items-center">
          <div className="relative flex items-center justify-center">
            <div className="h-32 w-32 rounded-full bg-[#D9B66F]/15 blur-2xl" />
            <div className="absolute h-44 w-[1px] bg-gradient-to-b from-transparent via-[#D9B66F]/55 to-transparent" />
            <div className="absolute h-[1px] w-44 bg-gradient-to-r from-transparent via-[#D9B66F]/55 to-transparent" />
            <Star
              className="animate-star-pulse absolute h-7 w-7 text-[#FFF8E9] fill-[#D9B66F]"
              strokeWidth={1.3}
            />
          </div>
        </div>
      </div>

      {/* Hero Content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-20 mx-auto max-w-5xl px-4 pt-28 pb-20 text-center sm:px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D9B66F]/35 bg-[#071426]/60 px-4 py-1.5 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#D9B66F]" />
          <span className="text-xs font-medium uppercase tracking-[0.26em] text-[#D9B66F]">
            Christmas Wonderland
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.15, ease: 'easeOut' }}
          className="font-display text-4xl font-semibold leading-[1.12] tracking-wide text-[#FFF8E9] drop-shadow-[0_10px_32px_rgba(0,0,0,0.75)] sm:text-6xl lg:text-7xl"
        >
          Experience the Magic{' '}
          <span className="gold-shimmer-text block sm:inline">of Christmas</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.32, ease: 'easeOut' }}
          className="font-message mx-auto mt-6 max-w-2xl text-xl italic leading-relaxed text-[#FFF8E9]/90 sm:text-2xl md:text-3xl"
        >
          &ldquo;Where love, hope, faith and miracles illuminate the world.&rdquo;
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            type="button"
            onClick={onExploreStory}
            className="gold-glow-btn w-full sm:w-auto rounded-full px-8 py-3.5 text-sm font-semibold tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
          >
            Explore the Christmas Story
          </button>

          <button
            type="button"
            onClick={onEnterWonderland}
            className="w-full sm:w-auto rounded-full border border-[#D9B66F]/55 bg-[#071426]/65 px-8 py-3.5 text-sm font-semibold tracking-wider uppercase text-[#FFF8E9] backdrop-blur-md transition-all duration-300 hover:border-[#D9B66F] hover:bg-[#123C2B]/70 hover:-translate-y-0.5 cursor-pointer"
          >
            Enter the Wonderland
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.button
        type="button"
        onClick={onEnterWonderland}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 7, 0] }}
        transition={{
          opacity: { delay: 1.1, duration: 0.8 },
          y: { repeat: Infinity, duration: 2.4, ease: 'easeInOut' },
        }}
        aria-label="Scroll down into Christmas Wonderland"
        className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-1 text-[#D9B66F]/80 hover:text-[#FFF8E9] cursor-pointer"
      >
        <span className="text-[10px] uppercase tracking-[0.28em]">Enter Village</span>
        <ChevronDown className="h-5 w-5" />
      </motion.button>
    </section>
  );
};
