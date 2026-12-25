import React, { useState } from 'react';
import { Menu, Snowflake, Sparkles, Volume2, VolumeX, X } from 'lucide-react';

interface NavbarProps {
  onNavigateHome: () => void;
  onNavigateSection: (sectionId: string) => void;
  snowEnabled: boolean;
  onToggleSnow: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  isSharedView?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onNavigateHome,
  onNavigateSection,
  snowEnabled,
  onToggleSnow,
  soundEnabled,
  onToggleSound,
  isSharedView = false,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#F3C871]/15 bg-[#071F18]/75 backdrop-blur-xl">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6"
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
          <div>
            <span className="font-display block text-xl font-semibold tracking-wide text-[#FDF8EE]">
              Merry<span className="text-[#F3C871]">Glow</span>
            </span>
          </div>
        </button>

        {/* Desktop Links */}
        <div className="hidden items-center gap-7 md:flex">
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="text-sm font-medium text-[#FDF8EE]/85 transition-colors hover:text-[#F3C871]"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('create-gift')}
            className="text-sm font-medium text-[#FDF8EE]/85 transition-colors hover:text-[#F3C871]"
          >
            Create a Gift
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('about')}
            className="text-sm font-medium text-[#FDF8EE]/85 transition-colors hover:text-[#F3C871]"
          >
            About
          </button>
        </div>

        {/* Utility Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSnow}
            aria-pressed={snowEnabled}
            title={snowEnabled ? 'Pause snowfall' : 'Enable snowfall'}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
              snowEnabled
                ? 'border-[#F3C871]/45 bg-[#14533D]/60 text-[#FDF8EE]'
                : 'border-[#FDF8EE]/15 bg-[#0B2D23]/50 text-[#FDF8EE]/60 hover:text-[#FDF8EE]'
            }`}
          >
            <Snowflake className="h-3.5 w-3.5 text-[#F3C871]" />
            <span className="hidden sm:inline">{snowEnabled ? 'Snow On' : 'Snow Off'}</span>
          </button>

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

          {!isSharedView && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-[#F3C871]/25 bg-[#0B2D23]/70 text-[#FDF8EE] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          )}
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && !isSharedView && (
        <div className="border-t border-[#F3C871]/15 bg-[#071F18]/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleLinkClick('hero')}
              className="rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#FDF8EE]/90 transition hover:bg-[#14533D]/50 hover:text-[#F3C871]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('tree-experience')}
              className="rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#FDF8EE]/90 transition hover:bg-[#14533D]/50 hover:text-[#F3C871]"
            >
              Christmas Tree
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('create-gift')}
              className="rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#FDF8EE]/90 transition hover:bg-[#14533D]/50 hover:text-[#F3C871]"
            >
              Create a Gift
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('about')}
              className="rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#FDF8EE]/90 transition hover:bg-[#14533D]/50 hover:text-[#F3C871]"
            >
              About
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
