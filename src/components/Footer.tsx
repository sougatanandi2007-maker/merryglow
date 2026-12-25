import React, { useState } from 'react';
import { Globe, Heart, Mail, Share2, TreePine } from 'lucide-react';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onNavigateHome: () => void;
}

const FOOTER_LINKS = [
  { label: 'Home', target: 'hero' },
  { label: 'Christmas Story', target: 'story' },
  { label: 'The Church', target: 'church' },
  { label: "Santa's World", target: 'santa' },
  { label: 'Christmas Tree', target: 'tree' },
  { label: 'Wishes', target: 'wishes' },
];

export const Footer: React.FC<FooterProps> = ({
  onNavigateSection,
  onNavigateHome,
}) => {
  const [imgSrc, setImgSrc] = useState('/images/footer-village.jpg');

  const handleNav = (target: string) => {
    if (target === 'hero') {
      onNavigateHome();
    } else {
      onNavigateSection(target);
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[#D9B66F]/25 bg-[#040b16]"
    >
      {/* Snowy Christmas Village Night Backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src={imgSrc}
          onError={() => setImgSrc('/images/hero-village.jpg')}
          alt="Snow-covered European Christmas village at night under a starry midnight sky"
          loading="lazy"
          className="h-full w-full object-cover object-bottom opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040b16] via-[#040b16]/85 to-[#071426]/95" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Festive Heading */}
        <div className="text-center border-b border-[#D9B66F]/20 pb-12">
          <h2 className="font-display text-3xl font-semibold tracking-wide text-[#FFF8E9] sm:text-4xl lg:text-5xl">
            Merry Christmas &amp;{' '}
            <span className="gold-shimmer-text">Happy New Year</span>
          </h2>
          <p className="font-message mx-auto mt-4 max-w-2xl text-xl italic text-[#FFF8E9]/85">
            &ldquo;May the peace of Christ, the warmth of family, and the wonder of winter
            snowfall brighten every day of the coming year.&rdquo;
          </p>
        </div>

        {/* Footer Grid */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 items-center">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-3 text-center md:text-left">
            <button
              type="button"
              onClick={onNavigateHome}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D9B66F]/45 bg-[#123C2B]/75">
                <TreePine className="h-4 w-4 text-[#D9B66F]" />
              </span>
              <span className="font-display text-lg font-semibold tracking-wider text-[#FFF8E9]">
                Christmas <span className="text-[#D9B66F]">Wonderland</span>
              </span>
            </button>
            <p className="text-xs leading-relaxed text-[#FFF8E9]/65 max-w-xs">
              A sanctuary of holiday light, faith, and festive magic crafted for winter
              evenings.
            </p>
          </div>

          {/* Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5"
          >
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.target}
                type="button"
                onClick={() => handleNav(link.target)}
                className="text-xs font-medium uppercase tracking-wider text-[#FFF8E9]/75 hover:text-[#D9B66F] transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Social & Contact Icons */}
          <div className="flex items-center justify-center md:justify-end gap-3">
            {[
              { icon: Globe, label: 'Website', href: '#hero' },
              { icon: Mail, label: 'Send Wishes', href: '#wishes' },
              { icon: Share2, label: 'Share Wonderland', href: '#tree' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9B66F]/30 bg-[#071426]/75 text-[#D9B66F] transition-all hover:border-[#D9B66F] hover:bg-[#123C2B]/70 hover:-translate-y-0.5"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#FFF8E9]/10 pt-8 text-xs text-[#FFF8E9]/55 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Christmas Wonderland. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            <span>Crafted with</span>
            <Heart className="h-3.5 w-3.5 text-[#B52232] fill-[#B52232]" />
            <span>for the Holiday Season</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
