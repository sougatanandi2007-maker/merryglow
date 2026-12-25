import React from 'react';
import { Heart, Lock, Sparkles } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative z-20 mx-auto max-w-5xl px-4 pb-24 pt-8 sm:px-6"
    >
      <div className="glass-card-subtle rounded-3xl p-8 sm:p-12">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F3C871]">
            <Sparkles className="h-3.5 w-3.5" />
            About MerryGlow
          </span>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[#FDF8EE] sm:text-4xl">
            Small Gestures, Lasting Warmth
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#E8DCC4]/80 sm:text-base">
            MerryGlow was crafted to bring back the quiet joy of handwritten Christmas notes—no
            accounts, no clutter, just a glowing tree and a thoughtful gift you can share in seconds.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#F3C871]/15 bg-[#071F18]/65 p-5">
            <Heart className="h-5 w-5 text-[#F3C871]" />
            <h3 className="font-display mt-3 text-lg font-semibold text-[#FDF8EE]">
              Built for Kindness
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#E8DCC4]/75">
              Unwrap twelve curated messages on the tree or craft your own personal note for a
              friend, family member, or colleague.
            </p>
          </div>

          <div className="rounded-2xl border border-[#F3C871]/15 bg-[#071F18]/65 p-5">
            <Sparkles className="h-5 w-5 text-[#F3C871]" />
            <h3 className="font-display mt-3 text-lg font-semibold text-[#FDF8EE]">
              Effortless Sharing
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#E8DCC4]/75">
              Every wrapped gift becomes a compact, shareable link that opens into a dedicated
              unwrapping celebration.
            </p>
          </div>

          <div className="rounded-2xl border border-[#F3C871]/15 bg-[#071F18]/65 p-5">
            <Lock className="h-5 w-5 text-[#F3C871]" />
            <h3 className="font-display mt-3 text-lg font-semibold text-[#FDF8EE]">
              Private by Design
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#E8DCC4]/75">
              Your message lives right inside the URL—no database, no sign-ups, and no stored
              personal data.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
