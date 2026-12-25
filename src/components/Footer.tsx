import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-20 border-t border-[#F3C871]/15 bg-[#04130E]/85 px-4 py-12 text-center">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4">
        {/* Small Christmas-themed decorative illustration */}
        <svg
          width="88"
          height="36"
          viewBox="0 0 88 36"
          fill="none"
          aria-hidden="true"
          className="opacity-90"
        >
          <path
            d="M8 22C18 14 28 14 38 20"
            stroke="#1B6E52"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M80 22C70 14 60 14 50 20"
            stroke="#1B6E52"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path d="M16 17L21 11M24 16L29 10M31 17L35 12" stroke="#14533D" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M72 17L67 11M64 16L59 10M57 17L53 12" stroke="#14533D" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="38" cy="21" r="3" fill="#DC2626" />
          <circle cx="50" cy="21" r="3" fill="#DC2626" />
          <path
            d="M44 4L46.3 10.2L52.8 10.7L47.8 15L49.3 21.4L44 17.9L38.7 21.4L40.2 15L35.2 10.7L41.7 10.2L44 4Z"
            fill="#F3C871"
          />
        </svg>

        <p className="font-display text-lg font-medium text-[#FDF8EE] sm:text-xl">
          MerryGlow — Made to spread a little Christmas magic.
        </p>
        <p className="text-sm text-[#E8DCC4]/75">
          Give happiness. Share kindness. Keep the magic alive.
        </p>
        <p className="mt-2 text-xs text-[#E8DCC4]/45">
          &ldquo;A little magic. A little kindness. A lot of Christmas.&rdquo;
        </p>
      </div>
    </footer>
  );
};
