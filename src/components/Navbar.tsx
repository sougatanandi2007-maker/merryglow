import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Snowflake, Sparkles, TreePine, Volume2, VolumeX, X } from 'lucide-react';

interface NavbarProps {
  snowEnabled: boolean;
  onToggleSnow: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onNavigateSection: (sectionId: string) => void;
  onNavigateHome: () => void;
  onCelebrate: () => void;
}

const NAV_LINKS = [
  { label: 'Home', target: 'hero' },
  { label: 'Christmas Story', target: 'story' },
  { label: 'The Church', target: 'church' },
  { label: "Santa's World", target: 'santa' },
  { label: 'Christmas Tree', target: 'tree' },
  { label: 'Contact', target: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  snowEnabled,
  onToggleSnow,
  soundEnabled,
  onToggleSound,
  onNavigateSection,
  onNavigateHome,
  onCelebrate,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    if (target === 'hero') {
      onNavigateHome();
    } else {
      onNavigateSection(target);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#071426]/82 backdrop-blur-xl border-b border-[#D9B66F]/20 shadow-[0_12px_40px_rgba(2,7,15,0.65)] py-3'
          : 'bg-gradient-to-b from-[#071426]/70 via-[#071426]/30 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleLinkClick('hero')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B66F]/45 bg-[#123C2B]/70 shadow-[0_0_18px_rgba(217,182,111,0.28)] transition-transform duration-300 group-hover:scale-105">
            <TreePine className="h-4.5 w-4.5 text-[#D9B66F]" />
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#FFF8E9] shadow-[0_0_8px_#D9B66F]" />
          </span>
          <div>
            <span className="font-display block text-base sm:text-lg font-semibold tracking-wider text-[#FFF8E9]">
              Christmas <span className="text-[#D9B66F]">Wonderland</span>
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => handleLinkClick(item.target)}
              className="relative text-sm font-medium tracking-wide text-[#FFF8E9]/85 transition-colors hover:text-[#D9B66F] py-1 cursor-pointer after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#D9B66F] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleSnow}
            aria-label={snowEnabled ? 'Pause snowfall' : 'Enable snowfall'}
            title={snowEnabled ? 'Pause snowfall' : 'Enable snowfall'}
            className={`hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all cursor-pointer ${
              snowEnabled
                ? 'border-[#D9B66F]/45 bg-[#0d213d]/70 text-[#D9B66F]'
                : 'border-[#FFF8E9]/15 bg-[#071426]/50 text-[#FFF8E9]/50 hover:text-[#FFF8E9]'
            }`}
          >
            <Snowflake className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute Christmas chimes' : 'Play Christmas chimes'}
            title={soundEnabled ? 'Mute Christmas chimes' : 'Play Christmas chimes'}
            className={`hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all cursor-pointer ${
              soundEnabled
                ? 'border-[#D9B66F]/45 bg-[#0d213d]/70 text-[#D9B66F]'
                : 'border-[#FFF8E9]/15 bg-[#071426]/50 text-[#FFF8E9]/50 hover:text-[#FFF8E9]'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onCelebrate}
            className="gold-glow-btn hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Celebrate Christmas</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#D9B66F]/30 bg-[#071426]/75 text-[#FFF8E9]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28 }}
            className="lg:hidden overflow-hidden border-t border-[#D9B66F]/20 bg-[#071426]/95 backdrop-blur-2xl"
          >
            <div className="mx-auto max-w-7xl px-5 py-5 space-y-3">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleLinkClick(item.target)}
                  className="block w-full text-left py-2 text-base font-medium text-[#FFF8E9]/90 hover:text-[#D9B66F] border-b border-[#FFF8E9]/5"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onToggleSnow}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D9B66F]/30 px-3 py-1.5 text-xs text-[#FFF8E9]/85"
                  >
                    <Snowflake className="h-3.5 w-3.5 text-[#D9B66F]" />
                    {snowEnabled ? 'Snow On' : 'Snow Off'}
                  </button>
                  <button
                    type="button"
                    onClick={onToggleSound}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D9B66F]/30 px-3 py-1.5 text-xs text-[#FFF8E9]/85"
                  >
                    {soundEnabled ? (
                      <Volume2 className="h-3.5 w-3.5 text-[#D9B66F]" />
                    ) : (
                      <VolumeX className="h-3.5 w-3.5 text-[#FFF8E9]/60" />
                    )}
                    Chimes
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onCelebrate();
                  }}
                  className="gold-glow-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Celebrate Christmas
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
