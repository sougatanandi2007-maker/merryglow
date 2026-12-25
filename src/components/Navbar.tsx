import React, { useEffect, useRef, useState } from 'react';
import {
  Menu,
  SlidersHorizontal,
  Snowflake,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { SnowIntensity } from '../types/gift';

interface NavbarProps {
  onNavigateHome: () => void;
  onNavigateSection: (sectionId: string) => void;
  snowIntensity: SnowIntensity;
  onChangeSnowIntensity: (intensity: SnowIntensity) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  isSharedView?: boolean;
}

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'tree-experience', label: 'Christmas Tree' },
  { id: 'wish-wall', label: 'Wish Wall' },
  { id: 'create-gift', label: 'Create a Gift' },
  { id: 'secret-santa', label: 'Secret Santa' },
  { id: 'memories', label: 'Memories' },
];

const SNOW_OPTIONS: Array<{ value: SnowIntensity; label: string }> = [
  { value: 'off', label: 'Off' },
  { value: 'gentle', label: 'Gentle' },
  { value: 'classic', label: 'Classic' },
  { value: 'heavy', label: 'Heavy' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onNavigateHome,
  onNavigateSection,
  snowIntensity,
  onChangeSnowIntensity,
  soundEnabled,
  onToggleSound,
  reducedMotion,
  onToggleReducedMotion,
  isSharedView = false,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const settingsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!settingsOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target as Node)) {
        setSettingsOpen(false);
      }
    };
    window.addEventListener('mousedown', handleClickOutside);
    return () => window.removeEventListener('mousedown', handleClickOutside);
  }, [settingsOpen]);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#F3C871]/15 bg-[#071F18]/80 backdrop-blur-xl">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
      >
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onNavigateHome();
          }}
          className="group flex items-center gap-2.5 text-left focus-visible:rounded-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F3C871]/40 bg-gradient-to-br from-[#14533D] to-[#071F18] shadow-[0_0_16px_rgba(243,200,113,0.25)] transition-transform duration-300 group-hover:scale-105">
            <Sparkles className="h-4 w-4 text-[#F3C871]" />
          </span>
          <span className="font-display block text-xl font-semibold tracking-wide text-[#FDF8EE]">
            Merry<span className="text-[#F3C871]">Glow</span>
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden items-center gap-5 lg:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.id)}
              className="text-xs font-medium tracking-wide text-[#FDF8EE]/85 transition-colors hover:text-[#F3C871] xl:text-sm"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Utility Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            title={soundEnabled ? 'Mute Christmas chimes' : 'Play gentle Christmas chimes'}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
              soundEnabled
                ? 'border-[#F3C871]/55 bg-[#F3C871]/15 text-[#FAE5A5] shadow-[0_0_14px_rgba(243,200,113,0.2)]'
                : 'border-[#FDF8EE]/15 bg-[#0B2D23]/50 text-[#FDF8EE]/75 hover:border-[#F3C871]/35 hover:text-[#FDF8EE]'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-[#F3C871]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>

          {/* Atmosphere Settings Popover */}
          <div ref={settingsRef} className="relative">
            <button
              type="button"
              onClick={() => setSettingsOpen((prev) => !prev)}
              aria-expanded={settingsOpen}
              aria-label="Atmosphere settings"
              title="Atmosphere settings"
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                settingsOpen
                  ? 'border-[#F3C871] bg-[#14533D]/80 text-[#FAE5A5]'
                  : 'border-[#FDF8EE]/15 bg-[#0B2D23]/50 text-[#FDF8EE]/80 hover:border-[#F3C871]/35'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#F3C871]" />
              <span className="hidden md:inline">Atmosphere</span>
            </button>

            {settingsOpen && (
              <div className="glass-panel absolute right-0 mt-2.5 w-64 rounded-2xl p-4 shadow-2xl">
                <div className="mb-3 flex items-center justify-between border-b border-[#F3C871]/15 pb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#FAE5A5]">
                    Atmosphere
                  </span>
                  <button
                    type="button"
                    onClick={() => setSettingsOpen(false)}
                    aria-label="Close atmosphere settings"
                    className="text-[#E8DCC4]/60 hover:text-[#FDF8EE]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Snowfall Intensity */}
                <div className="mb-4">
                  <span className="mb-2 flex items-center gap-1.5 text-xs font-medium text-[#FDF8EE]">
                    <Snowflake className="h-3.5 w-3.5 text-[#F3C871]" />
                    Snowfall Intensity
                  </span>
                  <div className="grid grid-cols-4 gap-1">
                    {SNOW_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => onChangeSnowIntensity(opt.value)}
                        className={`rounded-lg py-1.5 text-[11px] font-medium transition-colors ${
                          snowIntensity === opt.value
                            ? 'bg-[#F3C871] text-[#071F18]'
                            : 'bg-[#071F18]/70 text-[#E8DCC4]/75 hover:text-[#FDF8EE]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Reduced Motion */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#FDF8EE]">Reduced Motion</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={reducedMotion}
                    onClick={onToggleReducedMotion}
                    className={`relative h-6 w-11 rounded-full transition-colors ${
                      reducedMotion ? 'bg-[#F3C871]' : 'bg-[#071F18]/90 border border-[#F3C871]/30'
                    }`}
                  >
                    <span
                      className={`block h-4 w-4 rounded-full transition-transform ${
                        reducedMotion
                          ? 'translate-x-6 bg-[#071F18]'
                          : 'translate-x-1 bg-[#E8DCC4]'
                      }`}
                    />
                  </button>
                </div>
              </div>
            )}
          </div>

          {!isSharedView && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-[#F3C871]/25 bg-[#0B2D23]/70 text-[#FDF8EE] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          )}
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && !isSharedView && (
        <div className="border-t border-[#F3C871]/15 bg-[#071F18]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className="rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#FDF8EE]/90 transition hover:bg-[#14533D]/50 hover:text-[#F3C871]"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
