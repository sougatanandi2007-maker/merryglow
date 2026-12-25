import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Crown, Heart, Sparkles, Star } from 'lucide-react';

interface StoryChapter {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  verse: string;
  description: string;
}

const NATIVITY_CHAPTERS: StoryChapter[] = [
  {
    id: 'journey',
    step: '01',
    title: 'The Journey to Bethlehem',
    subtitle: 'Faithful Steps in the Quiet Night',
    verse: 'Luke 2:4–5',
    description:
      'Guided by quiet faith, Mary and Joseph traveled to Bethlehem. Though the inns were full, a humble stable awaited to shelter the greatest gift the world would ever receive.',
  },
  {
    id: 'star',
    step: '02',
    title: 'The Star of Bethlehem',
    subtitle: 'A Guiding Light in the Heavens',
    verse: 'Matthew 2:2',
    description:
      'Above the midnight-blue sky, a radiant star shone with extraordinary brilliance, announcing to all creation that hope had dawned upon the earth.',
  },
  {
    id: 'manger',
    step: '03',
    title: 'Birth in the Manger',
    subtitle: 'Baby Jesus, Prince of Peace',
    verse: 'Luke 2:7',
    description:
      'Wrapped in swaddling clothes and laid gently in a wooden manger, Baby Jesus entered the world—surrounded by Mary, Joseph, and a serene golden glow.',
  },
  {
    id: 'shepherds',
    step: '04',
    title: 'The Shepherds’ Visit',
    subtitle: 'Glory to God in the Highest',
    verse: 'Luke 2:10–14',
    description:
      'Humble shepherds watching their flocks by night heard the angelic choir proclaim peace on earth and hurried to witness the newborn Savior.',
  },
  {
    id: 'magi',
    step: '05',
    title: 'The Three Wise Men',
    subtitle: 'Gold, Frankincense & Myrrh',
    verse: 'Matthew 2:11',
    description:
      'Following the Star from distant lands, the Three Wise Men knelt before the Child, offering treasures of gold, frankincense, and myrrh in reverence.',
  },
  {
    id: 'meaning',
    step: '06',
    title: 'Love, Hope & Salvation',
    subtitle: 'The Eternal Promise of Christmas',
    verse: 'John 3:16',
    description:
      'Christmas reminds humanity of divine love, compassion, forgiveness, and eternal peace—a light that shines brightly in every heart.',
  },
];

export const NativityStorySection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(2);
  const [imgSrc, setImgSrc] = useState('/images/nativity-scene.jpg');

  const activeChapter = NATIVITY_CHAPTERS[activeIdx];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? NATIVITY_CHAPTERS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === NATIVITY_CHAPTERS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="story"
      className="relative overflow-hidden bg-[#071426] py-24 sm:py-32"
    >
      {/* Warm Bethlehem Golden Aura */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_20%,rgba(217,182,111,0.14),transparent_72%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D9B66F]/35 bg-[#0d213d]/70 px-4 py-1.5">
            <Star className="h-3.5 w-3.5 text-[#D9B66F] fill-[#D9B66F]" />
            <span className="text-xs font-medium uppercase tracking-[0.24em] text-[#D9B66F]">
              The Nativity Story
            </span>
          </div>

          <h2 className="font-display text-3xl font-semibold text-[#FFF8E9] sm:text-4xl lg:text-5xl">
            The True Meaning of{' '}
            <span className="gold-shimmer-text">Christmas</span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#FFF8E9]/80 sm:text-lg">
            Christmas celebrates the birth of Jesus Christ, bringing a message of love,
            compassion, hope, peace and salvation to humanity.
          </p>
        </motion.div>

        {/* Nativity Visual & Active Story Panel */}
        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#D9B66F]/35 shadow-[0_32px_90px_rgba(0,0,0,0.8)]">
              <img
                src={imgSrc}
                onError={() => setImgSrc('/images/cathedral-glow.jpg')}
                alt="The Nativity scene in Bethlehem with Baby Jesus in the manger, Mary, Joseph, shepherds, and the Three Wise Men beneath the Star of Bethlehem"
                loading="lazy"
                className="h-[380px] sm:h-[460px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071426] via-transparent to-[#071426]/30" />

              {/* Soft Star of Bethlehem light ray */}
              <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-40 w-40 rounded-full bg-[#D9B66F]/25 blur-3xl" />

              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-[#D9B66F]/25 bg-[#071426]/75 px-5 py-3 backdrop-blur-md">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#FFF8E9]/90">
                  <Crown className="h-4 w-4 text-[#D9B66F]" />
                  <span>Bethlehem Stable &bull; Star of Bethlehem</span>
                </div>
                <span className="text-xs font-medium text-[#D9B66F]">
                  {activeChapter.verse}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Active Chapter Detail */}
          <div className="lg:col-span-5">
            <div className="glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-9">
              <div className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-[#D9B66F]/12 blur-3xl" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeChapter.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm tracking-[0.25em] text-[#D9B66F]">
                      CHAPTER {activeChapter.step}
                    </span>
                    <Heart className="h-4 w-4 text-[#D9B66F]/80" />
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#FFF8E9] sm:text-3xl">
                    {activeChapter.title}
                  </h3>

                  <p className="font-message text-lg italic text-[#D9B66F]">
                    {activeChapter.subtitle}
                  </p>

                  <p className="text-sm sm:text-base leading-relaxed text-[#FFF8E9]/85">
                    {activeChapter.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Controls */}
              <div className="mt-8 flex items-center justify-between border-t border-[#D9B66F]/20 pt-5">
                <span className="text-xs text-[#FFF8E9]/60">
                  {activeIdx + 1} of {NATIVITY_CHAPTERS.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous Nativity chapter"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9B66F]/35 bg-[#071426]/60 text-[#FFF8E9] transition-colors hover:border-[#D9B66F] hover:text-[#D9B66F] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next Nativity chapter"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9B66F]/35 bg-[#071426]/60 text-[#FFF8E9] transition-colors hover:border-[#D9B66F] hover:text-[#D9B66F] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Interactive Timeline */}
        <div className="mt-14">
          <div className="relative">
            {/* Golden Horizontal Line */}
            <div className="hidden md:block absolute top-6 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#D9B66F]/45 to-transparent" />

            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar md:grid md:grid-cols-6 md:overflow-visible">
              {NATIVITY_CHAPTERS.map((chapter, index) => {
                const isActive = index === activeIdx;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => setActiveIdx(index)}
                    className={`group relative min-w-[210px] md:min-w-0 flex flex-col items-start md:items-center text-left md:text-center rounded-2xl p-4 transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[#0d213d]/85 border border-[#D9B66F]/65 shadow-[0_12px_32px_rgba(217,182,111,0.16)]'
                        : 'bg-[#071426]/40 border border-[#FFF8E9]/10 hover:border-[#D9B66F]/40'
                    }`}
                  >
                    <span
                      className={`mb-3 flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-[#D9B66F] text-[#071426] shadow-[0_0_18px_rgba(217,182,111,0.75)]'
                          : 'bg-[#0d213d] text-[#D9B66F] border border-[#D9B66F]/30'
                      }`}
                    >
                      {isActive ? <Sparkles className="h-3.5 w-3.5" /> : chapter.step}
                    </span>
                    <span className="font-display text-sm font-semibold text-[#FFF8E9] group-hover:text-[#D9B66F] transition-colors">
                      {chapter.title}
                    </span>
                    <span className="mt-1 text-[11px] text-[#FFF8E9]/60">
                      {chapter.verse}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
