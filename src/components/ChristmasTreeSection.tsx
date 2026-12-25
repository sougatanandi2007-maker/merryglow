import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Palette, Plus, RotateCcw, Sparkles, Star } from 'lucide-react';

interface Ornament {
  id: string;
  x: number; // percentage 0..100 inside SVG viewBox
  y: number; // percentage 0..100 inside SVG viewBox
  color: string;
  size: number;
}

type ThemeKey = 'classic' | 'champagne' | 'winter' | 'royal';

const DECOR_THEMES: Record<
  ThemeKey,
  { name: string; primary: string; secondary: string; accent: string; lightColor: string }
> = {
  classic: {
    name: 'Classic Red & Gold',
    primary: '#B52232',
    secondary: '#D9B66F',
    accent: '#FFF8E9',
    lightColor: '#FFD98E',
  },
  champagne: {
    name: 'Champagne & Ivory',
    primary: '#D9B66F',
    secondary: '#FFF8E9',
    accent: '#E7C988',
    lightColor: '#FFF3CC',
  },
  winter: {
    name: 'Winter Silver & Ice',
    primary: '#93C5FD',
    secondary: '#E2E8F0',
    accent: '#FFF8E9',
    lightColor: '#BAE6FD',
  },
  royal: {
    name: 'Emerald & Crimson',
    primary: '#1E7A56',
    secondary: '#B52232',
    accent: '#D9B66F',
    lightColor: '#FDE68A',
  },
};

const INITIAL_ORNAMENTS: Ornament[] = [
  { id: 'o1', x: 50, y: 31, color: '#B52232', size: 7.5 },
  { id: 'o2', x: 42, y: 42, color: '#D9B66F', size: 8 },
  { id: 'o3', x: 58, y: 44, color: '#B52232', size: 8 },
  { id: 'o4', x: 36, y: 56, color: '#D9B66F', size: 8.5 },
  { id: 'o5', x: 51, y: 54, color: '#FFF8E9', size: 7.5 },
  { id: 'o6', x: 64, y: 57, color: '#B52232', size: 8.5 },
  { id: 'o7', x: 31, y: 69, color: '#B52232', size: 9 },
  { id: 'o8', x: 46, y: 68, color: '#D9B66F', size: 9 },
  { id: 'o9', x: 60, y: 70, color: '#B52232', size: 8.5 },
  { id: 'o10', x: 70, y: 71, color: '#D9B66F', size: 8.5 },
];

const FAIRY_LIGHT_POINTS = [
  { x: 47, y: 27 },
  { x: 53, y: 29 },
  { x: 40, y: 37 },
  { x: 50, y: 38 },
  { x: 60, y: 38 },
  { x: 34, y: 49 },
  { x: 45, y: 48 },
  { x: 56, y: 49 },
  { x: 65, y: 50 },
  { x: 29, y: 62 },
  { x: 41, y: 61 },
  { x: 53, y: 62 },
  { x: 66, y: 63 },
  { x: 26, y: 74 },
  { x: 38, y: 74 },
  { x: 51, y: 75 },
  { x: 63, y: 74 },
  { x: 74, y: 75 },
];

export const ChristmasTreeSection: React.FC = () => {
  const [themeKey, setThemeKey] = useState<ThemeKey>('classic');
  const [lightsOn, setLightsOn] = useState(true);
  const [starOnTop, setStarOnTop] = useState(true);
  const [ornaments, setOrnaments] = useState<Ornament[]>(INITIAL_ORNAMENTS);
  const [treeMessage, setTreeMessage] = useState(
    'May peace, love, and golden light fill your home this Christmas.'
  );

  const activeTheme = DECOR_THEMES[themeKey];

  const handleThemeChange = (key: ThemeKey) => {
    setThemeKey(key);
    const nextTheme = DECOR_THEMES[key];
    setOrnaments((prev) =>
      prev.map((orb, idx) => ({
        ...orb,
        color:
          idx % 3 === 0
            ? nextTheme.primary
            : idx % 3 === 1
            ? nextTheme.secondary
            : nextTheme.accent,
      }))
    );
  };

  const handleAddOrnament = (customX?: number, customY?: number) => {
    if (ornaments.length >= 28) return;
    const y = customY ?? 30 + Math.random() * 44;
    // Constrain X within the triangular tree silhouette based on Y
    const halfWidth = Math.max(4, ((y - 20) / 58) * 26);
    const x =
      customX ?? 50 + (Math.random() * 2 - 1) * halfWidth;

    const palette = [activeTheme.primary, activeTheme.secondary, activeTheme.accent];
    const color = palette[ornaments.length % palette.length];

    setOrnaments((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}-${Math.random()}`,
        x: Math.min(76, Math.max(24, x)),
        y: Math.min(75, Math.max(26, y)),
        color,
        size: 7.5 + (ornaments.length % 3),
      },
    ]);
  };

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    if (yPct >= 24 && yPct <= 77) {
      handleAddOrnament(xPct, yPct);
    }
  };

  const handleReset = () => {
    setThemeKey('classic');
    setLightsOn(true);
    setStarOnTop(true);
    setOrnaments(INITIAL_ORNAMENTS);
  };

  return (
    <section
      id="tree"
      className="relative overflow-hidden bg-[#071426] py-24 sm:py-32"
    >
      {/* Forest Green & Golden Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_35%_52%,rgba(18,60,43,0.42),transparent_72%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_35%_35%,rgba(217,182,111,0.12),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center mb-14"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D9B66F]/35 bg-[#123C2B]/55 px-4 py-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#D9B66F]" />
            <span className="text-xs font-medium uppercase tracking-[0.24em] text-[#D9B66F]">
              Interactive Christmas Tree
            </span>
          </div>
          <h2 className="font-display text-3xl font-semibold text-[#FFF8E9] sm:text-4xl lg:text-5xl">
            Let Your <span className="gold-shimmer-text">Christmas Shine</span>
          </h2>
          <p className="mt-4 text-base text-[#FFF8E9]/75 sm:text-lg">
            Click anywhere on the snow-dusted pine branches to hang an ornament, switch
            festive color palettes, illuminate the fairy lights, and leave your personal
            holiday message below the tree.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Interactive Giant Christmas Tree */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="relative w-full max-w-[520px] rounded-3xl border border-[#D9B66F]/25 bg-gradient-to-b from-[#0a1b34]/90 to-[#050e1c]/95 p-6 shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
              {/* Glowing background particles */}
              {lightsOn && (
                <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
                  <div className="absolute top-12 left-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-[#D9B66F]/15 blur-3xl" />
                </div>
              )}

              <svg
                viewBox="0 0 100 100"
                onClick={handleSvgClick}
                className="relative z-10 w-full h-auto cursor-crosshair select-none"
                role="img"
                aria-label="Interactive decorated Christmas tree"
              >
                <defs>
                  <linearGradient id="treePine" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1b543c" />
                    <stop offset="100%" stopColor="#0c291d" />
                  </linearGradient>
                  <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFF8E9" stopOpacity="1" />
                    <stop offset="45%" stopColor="#D9B66F" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#D9B66F" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Snow floor */}
                <ellipse cx="50" cy="87" rx="34" ry="5.5" fill="#e8eef5" opacity="0.16" />

                {/* Tree Trunk */}
                <rect x="46.5" y="76" width="7" height="10" rx="1" fill="#4a2e1b" />

                {/* Snow-covered Tree Tiers */}
                <polygon points="50,18 33,38 67,38" fill="url(#treePine)" />
                <polygon points="50,28 28,53 72,53" fill="url(#treePine)" />
                <polygon points="50,40 22,67 78,67" fill="url(#treePine)" />
                <polygon points="50,53 17,78 83,78" fill="url(#treePine)" />

                {/* Subtle snow accents on branch tips */}
                <path d="M33 38 Q50 40 67 38" stroke="#FFF8E9" strokeWidth="0.6" strokeOpacity="0.35" fill="none" />
                <path d="M28 53 Q50 55 72 53" stroke="#FFF8E9" strokeWidth="0.6" strokeOpacity="0.35" fill="none" />
                <path d="M22 67 Q50 69 78 67" stroke="#FFF8E9" strokeWidth="0.6" strokeOpacity="0.35" fill="none" />
                <path d="M17 78 Q50 80 83 78" stroke="#FFF8E9" strokeWidth="0.7" strokeOpacity="0.4" fill="none" />

                {/* Golden Garland Swags */}
                <path
                  d="M36 37 Q50 43 64 37 M30 51 Q50 58 70 51 M24 65 Q50 73 76 65"
                  stroke="#D9B66F"
                  strokeWidth="0.7"
                  strokeOpacity={lightsOn ? 0.78 : 0.35}
                  strokeDasharray="1.5 1.2"
                  fill="none"
                />

                {/* Star on Top */}
                {starOnTop && (
                  <g className="animate-star-pulse">
                    <circle cx="50" cy="14" r="9" fill="url(#starGlow)" />
                    <polygon
                      points="50,6.5 52,11.5 57.5,11.5 53,14.8 54.8,20 50,16.8 45.2,20 47,14.8 42.5,11.5 48,11.5"
                      fill="#FFF8E9"
                      stroke="#D9B66F"
                      strokeWidth="0.6"
                    />
                  </g>
                )}

                {/* Fairy Lights */}
                {lightsOn &&
                  FAIRY_LIGHT_POINTS.map((pt, idx) => (
                    <g key={idx}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="1.9"
                        fill={activeTheme.lightColor}
                        opacity="0.35"
                      />
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="0.85"
                        fill="#FFF8E9"
                      />
                    </g>
                  ))}

                {/* Ornaments */}
                {ornaments.map((orb) => (
                  <g key={orb.id}>
                    <circle
                      cx={orb.x}
                      cy={orb.y}
                      r={orb.size * 0.27}
                      fill={orb.color}
                      stroke="#FFF8E9"
                      strokeWidth="0.35"
                      strokeOpacity="0.65"
                    />
                    <circle
                      cx={orb.x - orb.size * 0.08}
                      cy={orb.y - orb.size * 0.08}
                      r={orb.size * 0.07}
                      fill="#FFF8E9"
                      opacity="0.7"
                    />
                  </g>
                ))}

                {/* Gift Boxes Below the Tree */}
                <g>
                  <rect x="27" y="80" width="9" height="7" rx="0.8" fill="#B52232" stroke="#D9B66F" strokeWidth="0.4" />
                  <rect x="31" y="80" width="1.2" height="7" fill="#D9B66F" />
                  <rect x="61" y="79" width="10" height="8" rx="0.8" fill="#123C2B" stroke="#D9B66F" strokeWidth="0.4" />
                  <rect x="65.4" y="79" width="1.2" height="8" fill="#D9B66F" />
                  <rect x="38" y="82" width="7" height="5" rx="0.6" fill="#D9B66F" />
                  <rect x="41" y="82" width="1" height="5" fill="#B52232" />
                </g>
              </svg>

              {/* Personalized Message Plaque */}
              {treeMessage.trim() && (
                <div className="mt-4 rounded-2xl border border-[#D9B66F]/30 bg-[#071426]/85 px-5 py-3.5 text-center">
                  <p className="font-message text-lg italic text-[#FFF8E9]">
                    &ldquo;{treeMessage}&rdquo;
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Interactive Customization Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#FFF8E9]">
                  Customize Your Tree
                </h3>
                <p className="mt-1 text-xs text-[#FFF8E9]/65">
                  {ornaments.length} ornaments hung &bull; Click the tree or use the controls
                </p>
              </div>

              {/* Color Palette Selector */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#D9B66F]">
                  <Palette className="h-3.5 w-3.5" />
                  <span>Decoration Colors</span>
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {(Object.keys(DECOR_THEMES) as ThemeKey[]).map((key) => {
                    const t = DECOR_THEMES[key];
                    const selected = themeKey === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleThemeChange(key)}
                        className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all cursor-pointer ${
                          selected
                            ? 'border-[#D9B66F] bg-[#0d213d] text-[#FFF8E9]'
                            : 'border-[#FFF8E9]/10 bg-[#071426]/50 text-[#FFF8E9]/75 hover:border-[#D9B66F]/45'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/30"
                          style={{ backgroundColor: t.primary }}
                        />
                        <span className="truncate">{t.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action Toggles */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleAddOrnament()}
                  className="gold-glow-btn flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Ornament</span>
                </button>

                <button
                  type="button"
                  onClick={() => setLightsOn((prev) => !prev)}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    lightsOn
                      ? 'border-[#D9B66F] bg-[#123C2B]/70 text-[#FFF8E9]'
                      : 'border-[#FFF8E9]/20 bg-[#071426]/60 text-[#FFF8E9]/65'
                  }`}
                >
                  <Lightbulb className="h-4 w-4 text-[#D9B66F]" />
                  <span>{lightsOn ? 'Lights On' : 'Lights Off'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStarOnTop((prev) => !prev)}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    starOnTop
                      ? 'border-[#D9B66F] bg-[#0d213d]/80 text-[#D9B66F]'
                      : 'border-[#FFF8E9]/20 bg-[#071426]/60 text-[#FFF8E9]/65'
                  }`}
                >
                  <Star className="h-4 w-4" />
                  <span>{starOnTop ? 'Star Placed' : 'Add Top Star'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#FFF8E9]/15 bg-[#071426]/50 px-4 py-3 text-xs font-medium uppercase tracking-wider text-[#FFF8E9]/75 hover:border-[#D9B66F]/50 hover:text-[#FFF8E9] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Tree</span>
                </button>
              </div>

              {/* Personalized Message Input */}
              <div className="space-y-2 border-t border-[#D9B66F]/20 pt-5">
                <label
                  htmlFor="tree-message-input"
                  className="block text-xs font-medium uppercase tracking-widest text-[#D9B66F]"
                >
                  Personalized Tree Message
                </label>
                <input
                  id="tree-message-input"
                  type="text"
                  maxLength={110}
                  value={treeMessage}
                  onChange={(e) => setTreeMessage(e.target.value)}
                  placeholder="Write a message to display under the tree..."
                  className="w-full rounded-xl border border-[#D9B66F]/30 bg-[#071426]/80 px-4 py-3 text-sm text-[#FFF8E9] placeholder-[#FFF8E9]/40 focus:border-[#D9B66F] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
