import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Camera, Home, Sparkles } from 'lucide-react';
import { DecodedMemoryResult } from '../types/gift';

interface SharedMemoryPageProps {
  decoded: DecodedMemoryResult;
  onCreateMemory: () => void;
  onGoHome: () => void;
}

export const SharedMemoryPage: React.FC<SharedMemoryPageProps> = ({
  decoded,
  onCreateMemory,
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
            Memory Card Unavailable
          </h1>
          <p className="mt-3 text-sm text-[#E8DCC4]/80">{decoded.error}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={onCreateMemory}
              className="rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3C871] to-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#071F18]"
            >
              Create a Memory Card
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

  const { memory } = decoded;

  return (
    <main className="relative z-20 flex min-h-[calc(100vh-140px)] flex-col items-center justify-center px-4 py-14 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20, rotate: -1.5 }}
        animate={{ opacity: 1, y: 0, rotate: -1 }}
        transition={{ duration: 0.55 }}
        className="relative w-full max-w-md rounded-2xl bg-[#FDF8EE] p-6 pb-8 text-[#071F18] shadow-[0_28px_70px_rgba(2,10,8,0.7)]"
      >
        <div
          aria-hidden="true"
          className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-1 rounded-sm bg-[#F3C871]/80 shadow-sm"
        />

        <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-lg bg-gradient-to-br from-[#0F3D2E] via-[#0A2B20] to-[#071F18] p-6 text-center text-[#FDF8EE]">
          <Sparkles className="mb-3 h-9 w-9 text-[#F3C871]" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FAE5A5]">
            Shared Christmas Memory
          </span>
          <h1 className="font-display mt-2 text-2xl font-semibold text-[#FDF8EE] sm:text-3xl">
            {memory.title}
          </h1>
        </div>

        <div className="mt-6 space-y-3">
          <p className="font-message whitespace-pre-line text-xl italic leading-relaxed text-[#1F3A30] sm:text-2xl">
            &ldquo;{memory.description}&rdquo;
          </p>
          <div className="flex items-center justify-between pt-2 text-xs font-semibold text-[#8A6712]">
            <span>— {memory.authorName}</span>
            <span className="text-[10px] uppercase tracking-wider text-[#071F18]/45">
              MerryGlow Keepsake
            </span>
          </div>
        </div>
      </motion.div>

      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onCreateMemory}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3C871] to-[#D4AF37] px-7 py-3.5 text-sm font-semibold text-[#071F18]"
        >
          <Camera className="h-4 w-4" />
          <span>Create Your Own Memory Card</span>
        </button>

        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F3C871]/35 bg-[#0F3D2E]/75 px-6 py-3.5 text-sm font-semibold text-[#FDF8EE]"
        >
          <Home className="h-4 w-4 text-[#F3C871]" />
          <span>Explore MerryGlow</span>
        </button>
      </div>
    </main>
  );
};
