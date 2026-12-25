import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Church, Flame, Sparkles } from 'lucide-react';

interface ChurchSectionProps {
  onExploreChurch: () => void;
}

export const ChurchSection: React.FC<ChurchSectionProps> = ({ onExploreChurch }) => {
  const [imgSrc, setImgSrc] = useState('/images/church-gothic.jpg');
  const [candlesLit, setCandlesLit] = useState(3);

  return (
    <section
      id="church"
      className="relative overflow-hidden bg-[#071426] py-24 sm:py-32"
    >
      {/* Ambient Midnight & Forest Emerald Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_28%_50%,rgba(217,182,111,0.12),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_75%,rgba(18,60,43,0.28),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Gothic Church Architectural Frame */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="group relative overflow-hidden rounded-3xl border border-[#D9B66F]/30 shadow-[0_32px_90px_rgba(2,7,15,0.85)]">
              <img
                src={imgSrc}
                onError={() => setImgSrc('/images/cathedral-glow.jpg')}
                alt="Magnificent snow-covered Gothic church with glowing stained-glass windows and Christmas wreaths"
                loading="lazy"
                className="h-[420px] sm:h-[520px] w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071426] via-[#071426]/20 to-transparent" />

              {/* Stained-glass golden radiance overlay */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(217,182,111,0.18),transparent_62%)]" />

              {/* Caption badge */}
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D9B66F]/25 bg-[#071426]/75 px-5 py-3.5 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <Church className="h-5 w-5 text-[#D9B66F]" />
                  <div>
                    <p className="font-display text-sm font-semibold text-[#FFF8E9]">
                      Cathedral of the Nativity
                    </p>
                    <p className="text-xs text-[#FFF8E9]/70">
                      Stained glass, golden bells &amp; evergreen wreaths
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-[#D9B66F]/40 bg-[#123C2B]/70 px-3 py-1 text-[11px] font-medium tracking-wider text-[#D9B66F] uppercase">
                  Midnight Sanctuary
                </span>
              </div>
            </div>
          </motion.div>

          {/* Editorial Content */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5 space-y-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D9B66F]/30 bg-[#123C2B]/45 px-4 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#D9B66F]" />
              <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#D9B66F]">
                The Christmas Church
              </span>
            </div>

            <h2 className="font-display text-3xl font-semibold leading-tight text-[#FFF8E9] sm:text-4xl lg:text-5xl">
              A Place of Peace,{' '}
              <span className="text-[#D9B66F]">Hope &amp; Faith</span>
            </h2>

            <p className="text-base leading-relaxed text-[#FFF8E9]/80 sm:text-lg">
              Step into the warmth and beauty of Christmas, where faith brings people together
              and every light tells a story. Beneath soaring Gothic spires and glowing
              stained-glass windows, the stillness of winter gives way to sacred warmth.
            </p>

            {/* Architectural details list */}
            <div className="space-y-4 border-t border-b border-[#D9B66F]/20 py-5">
              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#D9B66F] shadow-[0_0_10px_#D9B66F]" />
                <p className="text-sm text-[#FFF8E9]/80">
                  <strong className="font-medium text-[#FFF8E9]">Illuminated Stained Glass:</strong>{' '}
                  Warm golden sanctuary light cascading across snow-dusted stone.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#B52232] shadow-[0_0_10px_#B52232]" />
                <p className="text-sm text-[#FFF8E9]/80">
                  <strong className="font-medium text-[#FFF8E9]">Festive Wreaths &amp; Garlands:</strong>{' '}
                  Hand-woven evergreen boughs welcoming travelers from the winter night.
                </p>
              </div>
            </div>

            {/* Interactive Candle Moment + CTA */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreChurch}
                className="gold-glow-btn rounded-full px-7 py-3.5 text-sm font-semibold tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                Explore the Church
              </button>

              <button
                type="button"
                onClick={() => setCandlesLit((c) => Math.min(c + 1, 99))}
                className="inline-flex items-center gap-2 rounded-full border border-[#D9B66F]/40 bg-[#0d213d]/65 px-5 py-3.5 text-xs font-medium tracking-wide text-[#FFF8E9] transition-all hover:border-[#D9B66F] hover:bg-[#123C2B]/60 cursor-pointer"
              >
                <Flame className="h-4 w-4 text-[#D9B66F]" />
                <span>Light a Candle ({candlesLit})</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
