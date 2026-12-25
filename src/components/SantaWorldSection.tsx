import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gift, Sparkles, X } from 'lucide-react';

interface SantaGift {
  id: string;
  label: string;
  ribbonColor: string;
  boxGradient: string;
  message: string;
  from: string;
}

const SANTA_GIFTS: SantaGift[] = [
  {
    id: 'joy',
    label: 'Gift of Joy',
    ribbonColor: '#D9B66F',
    boxGradient: 'from-[#B52232] to-[#7d1320]',
    message:
      'May your home echo with warm laughter, joyful carols, and moments that turn into lifelong memories.',
    from: 'Santa Claus & Reindeer',
  },
  {
    id: 'peace',
    label: 'Gift of Peace',
    ribbonColor: '#FFF8E9',
    boxGradient: 'from-[#123C2B] to-[#0a2319]',
    message:
      'In the quiet hush of falling snow, may peace settle gently upon your heart and everyone you hold dear.',
    from: 'North Pole Workshop',
  },
  {
    id: 'wonder',
    label: 'Gift of Wonder',
    ribbonColor: '#B52232',
    boxGradient: 'from-[#D9B66F] to-[#a9823a]',
    message:
      'Never lose the childlike wonder of Christmas Eve—miracles await those who believe in kindness and love.',
    from: 'Santa’s Sleigh',
  },
  {
    id: 'kindness',
    label: 'Gift of Giving',
    ribbonColor: '#D9B66F',
    boxGradient: 'from-[#0d213d] to-[#071426]',
    message:
      'The brightest gift beneath any Christmas tree is a generous heart shared freely with others.',
    from: 'Christmas Wonderland',
  },
];

export const SantaWorldSection: React.FC = () => {
  const [imgSrc, setImgSrc] = useState('/images/santa-workshop.jpg');
  const [openedGifts, setOpenedGifts] = useState<Set<string>>(() => new Set());
  const [meetSantaOpen, setMeetSantaOpen] = useState(false);

  const toggleGift = (id: string) => {
    setOpenedGifts((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const scrollToGifts = () => {
    document.getElementById('santa-gifts')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="santa"
      className="relative overflow-hidden bg-gradient-to-b from-[#071426] via-[#0c1d35] to-[#071426] py-24 sm:py-32"
    >
      {/* Animated Sleigh Crossing the Night Sky */}
      <div className="pointer-events-none relative mx-auto mb-10 h-16 max-w-7xl overflow-hidden">
        <div className="animate-sleigh absolute top-2 left-0 flex items-center gap-3 whitespace-nowrap">
          <svg
            viewBox="0 0 220 48"
            className="h-11 w-48 drop-shadow-[0_0_14px_rgba(217,182,111,0.65)]"
            fill="none"
          >
            {/* Sleigh */}
            <path
              d="M12 34 C18 42, 46 42, 54 34 L50 22 L22 22 L16 14 L8 16 Z"
              fill="#D9B66F"
            />
            <path d="M6 40 H58 C64 40, 68 35, 66 30" stroke="#FFF8E9" strokeWidth="2" strokeLinecap="round" />
            {/* Reins */}
            <path d="M52 24 L158 21" stroke="#D9B66F" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
            {/* Reindeer 1 */}
            <path
              d="M95 34 L98 24 L108 22 L114 14 L118 18 L112 24 L114 34 M102 25 L100 34"
              stroke="#D9B66F"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Reindeer 2 (Rudolph) */}
            <path
              d="M142 32 L145 22 L156 20 L162 12 L166 16 L160 22 L162 32 M149 23 L147 32"
              stroke="#FFF8E9"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="167" cy="17" r="2.5" fill="#B52232" />
          </svg>
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9B66F]/70">
            Santa&apos;s Sleigh in Flight
          </span>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Editorial Left */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B52232]/50 bg-[#B52232]/20 px-4 py-1.5">
              <Gift className="h-3.5 w-3.5 text-[#D9B66F]" />
              <span className="text-xs font-medium uppercase tracking-[0.24em] text-[#D9B66F]">
                Santa&apos;s Magical World
              </span>
            </div>

            <h2 className="font-display text-3xl font-semibold leading-tight text-[#FFF8E9] sm:text-4xl lg:text-5xl">
              Enter Santa&apos;s{' '}
              <span className="text-[#D9B66F]">Magical World</span>
            </h2>

            <p className="text-base leading-relaxed text-[#FFF8E9]/80 sm:text-lg">
              Discover a world filled with happiness, surprises, gifts and the magic of
              giving. Inside the firelit workshop, crimson ribbons and golden bells prepare
              for a midnight journey across the starry sky.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => setMeetSantaOpen(true)}
                className="gold-glow-btn rounded-full px-7 py-3.5 text-sm font-semibold tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                Meet Santa
              </button>

              <button
                type="button"
                onClick={scrollToGifts}
                className="rounded-full border border-[#D9B66F]/50 bg-[#B52232]/80 px-7 py-3.5 text-sm font-semibold tracking-wider uppercase text-[#FFF8E9] transition-all duration-300 hover:bg-[#B52232] hover:-translate-y-0.5 cursor-pointer"
              >
                Discover Gifts
              </button>
            </div>
          </motion.div>

          {/* Santa Workshop Visual */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#D9B66F]/35 shadow-[0_32px_90px_rgba(0,0,0,0.82)]">
              <img
                src={imgSrc}
                onError={() => setImgSrc('/images/santa-sleigh-sky.jpg')}
                alt="Santa Claus in his traditional crimson velvet suit inside a warm firelit Christmas workshop with gift boxes and snowy village outside"
                loading="lazy"
                className="h-[390px] sm:h-[470px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071426] via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_75%,rgba(217,182,111,0.22),transparent_55%)]" />
            </div>
          </motion.div>
        </div>

        {/* Interactive Gift Boxes */}
        <div id="santa-gifts" className="mt-16">
          <div className="mb-8 text-center">
            <p className="font-message text-xl italic text-[#D9B66F]">
              Tap any gift box below to unwrap a festive message from Santa&apos;s Workshop
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SANTA_GIFTS.map((gift, idx) => {
              const isOpened = openedGifts.has(gift.id);
              return (
                <motion.button
                  key={gift.id}
                  type="button"
                  onClick={() => toggleGift(gift.id)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                  className="glass-card-subtle group relative flex min-h-[210px] flex-col items-center justify-center rounded-2xl p-6 text-center transition-all cursor-pointer"
                >
                  <AnimatePresence mode="wait">
                    {!isOpened ? (
                      <motion.div
                        key="closed"
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        className="flex flex-col items-center"
                      >
                        {/* Gift Box Graphic */}
                        <div className="relative mb-4">
                          <div
                            className={`h-16 w-20 rounded-lg bg-gradient-to-br ${gift.boxGradient} border border-[#D9B66F]/40 shadow-[0_14px_30px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-105`}
                          />
                          {/* Vertical & Horizontal Ribbon */}
                          <div
                            className="absolute inset-y-0 left-1/2 w-2.5 -translate-x-1/2"
                            style={{ backgroundColor: gift.ribbonColor }}
                          />
                          <div
                            className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2"
                            style={{ backgroundColor: gift.ribbonColor }}
                          />
                          <Sparkles className="absolute -top-3 -right-3 h-4 w-4 text-[#D9B66F] opacity-80 group-hover:opacity-100" />
                        </div>
                        <h3 className="font-display text-base font-semibold text-[#FFF8E9]">
                          {gift.label}
                        </h3>
                        <span className="mt-1 text-xs text-[#D9B66F]/85">
                          Click to Unwrap
                        </span>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="opened"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-3"
                      >
                        <Sparkles className="mx-auto h-5 w-5 text-[#D9B66F]" />
                        <p className="font-message text-base italic leading-relaxed text-[#FFF8E9]">
                          &ldquo;{gift.message}&rdquo;
                        </p>
                        <span className="block text-[11px] uppercase tracking-widest text-[#D9B66F]">
                          — {gift.from}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Meet Santa Modal */}
      <AnimatePresence>
        {meetSantaOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040b16]/80 p-4 backdrop-blur-md"
            onClick={() => setMeetSantaOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 18 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-lg rounded-3xl p-7 sm:p-9 text-center"
            >
              <button
                type="button"
                onClick={() => setMeetSantaOpen(false)}
                aria-label="Close Santa greeting"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B66F]/30 text-[#FFF8E9]/80 hover:text-[#D9B66F] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#D9B66F]/45 bg-[#B52232]/80 shadow-[0_0_24px_rgba(181,34,50,0.5)]">
                <Gift className="h-6 w-6 text-[#FFF8E9]" />
              </div>

              <span className="text-xs uppercase tracking-[0.26em] text-[#D9B66F]">
                From the North Pole
              </span>
              <h3 className="font-display mt-2 text-2xl sm:text-3xl font-semibold text-[#FFF8E9]">
                Ho, Ho, Ho! Merry Christmas!
              </h3>
              <p className="font-message mt-4 text-lg sm:text-xl italic leading-relaxed text-[#FFF8E9]/90">
                &ldquo;Welcome to Christmas Wonderland, dear friend! The reindeer are
                harnessed, the sleigh bells are ringing, and my workshop is glowing with
                gifts made with love. May your Christmas be filled with warmth, kindness,
                and unforgettable joy.&rdquo;
              </p>
              <p className="mt-5 font-display text-sm tracking-widest text-[#D9B66F]">
                — SANTA CLAUS
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
