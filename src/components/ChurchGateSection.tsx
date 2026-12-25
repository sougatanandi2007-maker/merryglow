import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DoorOpen, Sparkles } from 'lucide-react';

export const ChurchGateSection: React.FC = () => {
  const [imgSrc, setImgSrc] = useState('/images/church-gate.jpg');
  const [entered, setEntered] = useState(false);

  return (
    <section
      id="church-gate"
      className="relative overflow-hidden bg-gradient-to-b from-[#071426] via-[#091a30] to-[#071426] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center mb-14"
        >
          <span className="text-xs font-medium uppercase tracking-[0.28em] text-[#D9B66F]">
            The Grand Entrance
          </span>
          <h2 className="font-display mt-3 text-3xl font-semibold text-[#FFF8E9] sm:text-4xl lg:text-5xl">
            Through the <span className="text-[#D9B66F]">Golden Gate</span>
          </h2>
          <p className="mt-4 text-base text-[#FFF8E9]/75 sm:text-lg">
            Carved stone arches adorned with crimson ribbons, evergreen pine garlands, and
            golden lanterns guide your footsteps along the snow-covered pathway.
          </p>
        </motion.div>

        {/* Immersive Gate Entrance Portal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.05, ease: 'easeOut' }}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-[#D9B66F]/35 shadow-[0_36px_100px_rgba(0,0,0,0.85)]"
        >
          <motion.img
            src={imgSrc}
            onError={() => setImgSrc('/images/cathedral-glow.jpg')}
            alt="Grand stone Gothic church entrance decorated with a large Christmas wreath, red ribbons, pine garlands, and golden lanterns"
            loading="lazy"
            animate={{ scale: entered ? 1.09 : 1 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="h-[460px] sm:h-[560px] w-full object-cover"
          />

          {/* Soft golden doorway aura when stepping inside */}
          <motion.div
            animate={{ opacity: entered ? 0.85 : 0.35 }}
            transition={{ duration: 1.2 }}
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(217,182,111,0.34),rgba(7,20,38,0.75)_72%)]"
          />

          {/* Floating Fairy Lights */}
          <div className="pointer-events-none absolute inset-0">
            {[
              { top: '24%', left: '38%', delay: '0s' },
              { top: '20%', left: '50%', delay: '0.7s' },
              { top: '24%', left: '62%', delay: '1.3s' },
              { top: '42%', left: '32%', delay: '0.5s' },
              { top: '42%', left: '68%', delay: '1.1s' },
            ].map((pt, i) => (
              <span
                key={i}
                className="animate-twinkle absolute h-2.5 w-2.5 rounded-full bg-[#FFF8E9] shadow-[0_0_16px_#D9B66F]"
                style={{ top: pt.top, left: pt.left, animationDelay: pt.delay }}
              />
            ))}
          </div>

          {/* Interactive Entrance Overlay */}
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 bg-gradient-to-t from-[#040b16] via-[#040b16]/80 to-transparent">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-xl">
                <div className="flex flex-wrap gap-2 mb-3">
                  {['Stone Gothic Arch', 'Crimson & Pine Wreath', 'Golden Lanterns'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#D9B66F]/30 bg-[#071426]/70 px-3 py-1 text-[11px] tracking-wide text-[#D9B66F]"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>

                <AnimatePresence mode="wait">
                  {entered ? (
                    <motion.p
                      key="blessing"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="font-message text-xl sm:text-2xl italic text-[#FFF8E9]"
                    >
                      &ldquo;Peace be upon all who enter this holy night. May the light of
                      Christmas warm your heart forever.&rdquo;
                    </motion.p>
                  ) : (
                    <motion.p
                      key="invite"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="text-sm sm:text-base text-[#FFF8E9]/85"
                    >
                      The heavy oak doors stand illuminated by candlelight. Step forward along
                      the snowy stone path to enter the sanctuary.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() => setEntered((prev) => !prev)}
                className="gold-glow-btn shrink-0 inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-semibold tracking-wider uppercase transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                {entered ? (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>Sanctuary Illuminated</span>
                  </>
                ) : (
                  <>
                    <DoorOpen className="h-4 w-4" />
                    <span>Step Inside</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
