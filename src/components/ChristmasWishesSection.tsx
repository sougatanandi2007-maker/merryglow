import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Feather, Heart, Send, Sparkles } from 'lucide-react';

interface WishNote {
  id: string;
  name: string;
  wish: string;
  dateLabel: string;
}

interface ChristmasWishesSectionProps {
  onShowToast: (message: string) => void;
}

const STORAGE_KEY = 'christmas_wonderland_wishes_v1';

const INITIAL_WISHES: WishNote[] = [
  {
    id: 'w1',
    name: 'Clara & Thomas',
    wish: 'May the golden light of Bethlehem guide our family through every season with grace, peace, and boundless love.',
    dateLabel: 'Christmas Eve',
  },
  {
    id: 'w2',
    name: 'Elena Vance',
    wish: 'Wishing warmth to every lonely heart, laughter around every table, and a year ahead filled with quiet miracles.',
    dateLabel: 'December 25',
  },
  {
    id: 'w3',
    name: 'Julian Mercer',
    wish: 'May the spirit of Christmas remind us to give generously, forgive deeply, and cherish every moment together.',
    dateLabel: 'Winter Night',
  },
];

export const ChristmasWishesSection: React.FC<ChristmasWishesSectionProps> = ({
  onShowToast,
}) => {
  const [wishes, setWishes] = useState<WishNote[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as WishNote[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_WISHES;
  });

  const [name, setName] = useState('');
  const [wishText, setWishText] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // ignore storage errors
    }
  }, [wishes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedWish = wishText.trim();
    if (!trimmedName || !trimmedWish) return;

    const newNote: WishNote = {
      id: `wish-${Date.now()}`,
      name: trimmedName,
      wish: trimmedWish,
      dateLabel: 'Just Now',
    };

    setWishes((prev) => [newNote, ...prev]);
    setName('');
    setWishText('');
    onShowToast('Your Christmas wish has been illuminated on the wall!');
  };

  return (
    <section
      id="wishes"
      className="relative overflow-hidden bg-gradient-to-b from-[#071426] via-[#0b1d36] to-[#071426] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_30%,rgba(217,182,111,0.12),transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center mb-14"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D9B66F]/35 bg-[#0d213d]/70 px-4 py-1.5">
            <Feather className="h-3.5 w-3.5 text-[#D9B66F]" />
            <span className="text-xs font-medium uppercase tracking-[0.24em] text-[#D9B66F]">
              Christmas Wishes
            </span>
          </div>
          <h2 className="font-display text-3xl font-semibold text-[#FFF8E9] sm:text-4xl lg:text-5xl">
            Share the <span className="text-[#D9B66F]">Joy of Christmas</span>
          </h2>
          <p className="mt-4 text-base text-[#FFF8E9]/75 sm:text-lg">
            Leave a heartfelt blessing, prayer, or holiday wish for loved ones and
            fellow travelers in Christmas Wonderland.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Wish Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="glass-panel lg:col-span-5 rounded-3xl p-7 sm:p-8 space-y-5"
          >
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-[#D9B66F]" />
              <h3 className="font-display text-xl font-semibold text-[#FFF8E9]">
                Write a Holiday Note
              </h3>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="wish-name"
                className="block text-xs font-medium uppercase tracking-widest text-[#D9B66F]"
              >
                Your Name
              </label>
              <input
                id="wish-name"
                type="text"
                required
                maxLength={60}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Evelyn & Family"
                className="w-full rounded-xl border border-[#D9B66F]/30 bg-[#071426]/80 px-4 py-3 text-sm text-[#FFF8E9] placeholder-[#FFF8E9]/40 focus:border-[#D9B66F] focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="wish-message"
                className="block text-xs font-medium uppercase tracking-widest text-[#D9B66F]"
              >
                Your Christmas Wish
              </label>
              <textarea
                id="wish-message"
                required
                rows={4}
                maxLength={260}
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
                placeholder="Share a wish of hope, love, or peace..."
                className="w-full resize-none rounded-xl border border-[#D9B66F]/30 bg-[#071426]/80 px-4 py-3 text-sm text-[#FFF8E9] placeholder-[#FFF8E9]/40 focus:border-[#D9B66F] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="gold-glow-btn w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>Submit Wish</span>
            </button>
          </motion.form>

          {/* Submitted Wishes Wall */}
          <div className="lg:col-span-7 space-y-4">
            <AnimatePresence initial={false}>
              {wishes.slice(0, 6).map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45 }}
                  className="glass-card-subtle relative overflow-hidden rounded-2xl p-6 sm:p-7"
                >
                  <div className="pointer-events-none absolute top-0 left-0 h-full w-1 bg-gradient-to-b from-[#D9B66F] via-[#B52232] to-transparent" />
                  <p className="font-message text-xl sm:text-2xl italic leading-relaxed text-[#FFF8E9]/95">
                    &ldquo;{item.wish}&rdquo;
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-display font-semibold tracking-wider text-[#D9B66F]">
                      <Heart className="h-3.5 w-3.5 text-[#B52232] fill-[#B52232]" />
                      {item.name}
                    </span>
                    <span className="text-[#FFF8E9]/50">{item.dateLabel}</span>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
