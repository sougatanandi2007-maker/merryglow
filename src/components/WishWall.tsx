import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  RotateCcw,
  Share2,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  SAMPLE_WISHES,
  WISH_CARD_STYLE_MAP,
  WISH_CARD_STYLES,
} from '../data/wishes';
import { WishCardStyleId } from '../types/gift';
import {
  buildWishShareUrl,
  MAX_NAME_LENGTH,
  MAX_WISH_LENGTH,
  validateWishInput,
} from '../utils/giftCodec';
import {
  canUseNativeShare,
  copyTextToClipboard,
  shareOrCopyUrl,
} from '../utils/shareUtils';

interface CreatedWishEntry {
  id: string;
  authorName: string;
  wish: string;
  cardStyle: WishCardStyleId;
  shareUrl: string;
}

interface WishWallProps {
  onShowToast: (message: string, variant?: 'success' | 'error') => void;
  onOpenGeneratedWish: (url: string) => void;
}

export const WishWall: React.FC<WishWallProps> = ({
  onShowToast,
  onOpenGeneratedWish,
}) => {
  const [authorName, setAuthorName] = useState('');
  const [wishText, setWishText] = useState('');
  const [cardStyle, setCardStyle] = useState<WishCardStyleId>('golden-dreams');
  const [error, setError] = useState<string | null>(null);

  const [createdWishes, setCreatedWishes] = useState<CreatedWishEntry[]>([]);
  const [latestShareUrl, setLatestShareUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const previewStyle = WISH_CARD_STYLE_MAP[cardStyle];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const validation = validateWishInput({
      authorName,
      wish: wishText,
      cardStyle,
    });

    if (!validation.valid || !validation.normalized) {
      setError(validation.error || 'Please check your wish.');
      return;
    }

    try {
      const shareUrl = buildWishShareUrl(validation.normalized);
      const entry: CreatedWishEntry = {
        id: `user-${Date.now()}`,
        authorName: validation.normalized.authorName,
        wish: validation.normalized.wish,
        cardStyle: validation.normalized.cardStyle,
        shareUrl,
      };
      setCreatedWishes((prev) => [entry, ...prev]);
      setLatestShareUrl(shareUrl);
      setCopied(false);
      onShowToast('Your Christmas wish is glowing on the wall!');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create wish link.');
    }
  };

  const handleCopy = async () => {
    if (!latestShareUrl) return;
    const ok = await copyTextToClipboard(latestShareUrl);
    if (ok) {
      setCopied(true);
      onShowToast('Wish link copied to clipboard!');
      window.setTimeout(() => setCopied(false), 2500);
    } else {
      onShowToast('Could not copy automatically—please copy the link manually.', 'error');
    }
  };

  const handleShare = async () => {
    if (!latestShareUrl) return;
    await shareOrCopyUrl({
      title: 'A Christmas Wish on MerryGlow',
      text: wishText.trim(),
      url: latestShareUrl,
      onToast: onShowToast,
    });
  };

  const handleResetForm = () => {
    setLatestShareUrl(null);
    setWishText('');
    setAuthorName('');
    setCopied(false);
    setError(null);
  };

  return (
    <section
      id="wish-wall"
      className="relative z-20 overflow-hidden px-4 py-24 sm:px-6"
    >
      {/* Subtle golden fairy-light backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-radial from-[#14533D]/25 via-[#071F18] to-[#04130E]"
      />

      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F3C871]">
            <Star className="h-3.5 w-3.5" />
            Christmas Wish Wall
          </span>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[#FDF8EE] sm:text-4xl md:text-5xl">
            A Thousand Little Wishes
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#E8DCC4]/80 sm:text-base">
            Every wish carries a little piece of Christmas magic.
          </p>
        </div>

        {/* Floating Wish Cards Grid */}
        <div className="mb-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {createdWishes.map((item) => {
            const style = WISH_CARD_STYLE_MAP[item.cardStyle];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -4, rotate: 0.5 }}
                transition={{ duration: 0.35 }}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 shadow-xl ${style.bgClass} ${style.borderClass}`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${style.badgeClass}`}
                  >
                    <Sparkles className="h-2.5 w-2.5" />
                    Your Wish
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenGeneratedWish(item.shareUrl)}
                    className="text-xs font-medium text-[#F3C871] hover:underline"
                  >
                    Open Card
                  </button>
                </div>
                <p className="font-message whitespace-pre-line text-xl italic leading-relaxed text-[#FDF8EE]">
                  &ldquo;{item.wish}&rdquo;
                </p>
                <p className="mt-4 text-xs font-medium text-[#E8DCC4]/75">
                  — {item.authorName || 'A Christmas Dreamer'}
                </p>
              </motion.article>
            );
          })}

          {SAMPLE_WISHES.map((sample) => {
            const style = WISH_CARD_STYLE_MAP[sample.cardStyle];
            return (
              <motion.article
                key={sample.id}
                whileHover={{ y: -4, rotate: 0 }}
                style={{ rotate: `${sample.tiltDeg}deg` }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 shadow-xl ${style.bgClass} ${style.borderClass}`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#FDF8EE]/15 bg-[#071F18]/50 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#E8DCC4]/70">
                    Sample Wish
                  </span>
                  <Sparkles
                    className="h-3.5 w-3.5 opacity-70"
                    style={{ color: style.accentColor }}
                  />
                </div>
                <p className="font-message text-xl italic leading-relaxed text-[#FDF8EE]/95">
                  &ldquo;{sample.wish}&rdquo;
                </p>
                <p className="mt-4 text-xs font-medium text-[#E8DCC4]/70">
                  — {sample.authorName}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Create Your Own Wish */}
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-2xl font-semibold text-[#FDF8EE]">
              Add Your Christmas Wish
            </h3>
            <p className="mt-1.5 text-xs text-[#E8DCC4]/75 sm:text-sm">
              Your wish becomes a private, shareable link—no account or server storage needed.
            </p>

            {!latestShareUrl ? (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="wish-author"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAE5A5]"
                  >
                    Your Name <span className="text-[#E8DCC4]/50">(optional)</span>
                  </label>
                  <input
                    id="wish-author"
                    type="text"
                    maxLength={MAX_NAME_LENGTH}
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="e.g. Sophia"
                    className="w-full rounded-xl border border-[#F3C871]/25 bg-[#071F18]/80 px-4 py-3 text-sm text-[#FDF8EE] placeholder-[#E8DCC4]/35 focus:border-[#F3C871] focus:outline-none"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="wish-text"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#FAE5A5]"
                    >
                      Your Christmas Wish <span className="text-red-400">*</span>
                    </label>
                    <span
                      className={`text-xs ${
                        wishText.length >= MAX_WISH_LENGTH
                          ? 'text-red-400'
                          : 'text-[#E8DCC4]/60'
                      }`}
                    >
                      {wishText.length}/{MAX_WISH_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="wish-text"
                    rows={3}
                    maxLength={MAX_WISH_LENGTH}
                    required
                    value={wishText}
                    onChange={(e) => {
                      setWishText(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Write a wish for peace, joy, or someone you love..."
                    className="w-full resize-none rounded-xl border border-[#F3C871]/25 bg-[#071F18]/80 px-4 py-3 text-sm text-[#FDF8EE] placeholder-[#E8DCC4]/35 focus:border-[#F3C871] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#FAE5A5]">
                    Card Style
                  </span>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {WISH_CARD_STYLES.map((style) => {
                      const active = cardStyle === style.id;
                      return (
                        <button
                          key={style.id}
                          type="button"
                          onClick={() => setCardStyle(style.id)}
                          aria-pressed={active}
                          className={`flex items-center gap-3 rounded-xl border p-2.5 text-left transition-all ${
                            active
                              ? 'border-[#F3C871] bg-[#14533D]/70 shadow-[0_0_14px_rgba(243,200,113,0.18)]'
                              : 'border-[#F3C871]/15 bg-[#071F18]/60 hover:border-[#F3C871]/40'
                          }`}
                        >
                          <span
                            className="h-6 w-6 shrink-0 rounded-full border border-white/20"
                            style={{ backgroundColor: style.accentColor }}
                          />
                          <div className="min-w-0">
                            <div className="truncate text-xs font-semibold text-[#FDF8EE]">
                              {style.name}
                            </div>
                            <div className="truncate text-[11px] text-[#E8DCC4]/60">
                              {style.tagline}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-400/35 bg-red-950/50 px-4 py-2.5 text-xs font-medium text-red-200"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3C871] to-[#D4AF37] px-7 py-3.5 text-sm font-semibold text-[#071F18] shadow-[0_10px_28px_rgba(243,200,113,0.3)] transition-transform hover:scale-[1.01]"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Pin &amp; Share My Wish</span>
                </button>
              </form>
            ) : (
              <div className="mt-6 space-y-5">
                <div className="rounded-2xl border border-[#F3C871]/25 bg-[#04130E]/80 p-3.5">
                  <p className="break-all font-mono text-xs text-[#FAE5A5]/90 select-all">
                    {latestShareUrl}
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3C871] to-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#071F18]"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>{copied ? 'Link Copied!' : 'Copy Wish Link'}</span>
                  </button>

                  {canUseNativeShare() && (
                    <button
                      type="button"
                      onClick={handleShare}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F3C871]/40 bg-[#0F3D2E]/80 px-6 py-3 text-sm font-semibold text-[#FDF8EE]"
                    >
                      <Share2 className="h-4 w-4 text-[#F3C871]" />
                      <span>Share</span>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F3C871]/15 pt-4 text-xs">
                  <button
                    type="button"
                    onClick={() => onOpenGeneratedWish(latestShareUrl)}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#F3C871] hover:underline"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open Shared Wish Page</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="inline-flex items-center gap-1.5 text-[#E8DCC4]/75 hover:text-[#FDF8EE]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Write Another Wish</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Live Preview Card */}
          <div className="lg:col-span-5">
            <div
              className={`relative flex min-h-[280px] flex-col justify-between rounded-3xl border p-7 shadow-2xl transition-colors duration-300 ${previewStyle.bgClass} ${previewStyle.borderClass}`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-widest ${previewStyle.badgeClass}`}
                >
                  <Sparkles className="h-3 w-3" />
                  Live Wish Preview
                </span>
                <span className="text-xs text-[#E8DCC4]/60">{previewStyle.name}</span>
              </div>

              <p className="font-message my-8 whitespace-pre-line text-2xl italic leading-relaxed text-[#FDF8EE]">
                {wishText.trim()
                  ? `“${wishText.trim()}”`
                  : '“Your handwritten Christmas wish will glow right here…”'}
              </p>

              <p className="text-sm font-medium text-[#E8DCC4]/80">
                — {authorName.trim() || 'A Christmas Dreamer'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
