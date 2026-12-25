import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  EyeOff,
  ExternalLink,
  Gift,
  RotateCcw,
  Share2,
  Sparkles,
} from 'lucide-react';
import { WRAPPING_STYLES } from '../data/wrappingStyles';
import { WrappingStyleId } from '../types/gift';
import {
  buildShareUrl,
  MAX_MESSAGE_LENGTH,
  MAX_NAME_LENGTH,
  validateGiftInput,
} from '../utils/giftCodec';
import {
  canUseNativeShare,
  copyTextToClipboard,
  shareOrCopyUrl,
} from '../utils/shareUtils';
import { ChristmasGift } from './ChristmasGift';

interface SecretSantaSectionProps {
  onShowToast: (message: string, variant?: 'success' | 'error') => void;
  onOpenGeneratedGift: (url: string) => void;
}

export const SecretSantaSection: React.FC<SecretSantaSectionProps> = ({
  onShowToast,
  onOpenGeneratedGift,
}) => {
  const [recipientName, setRecipientName] = useState('');
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [wrappingStyle, setWrappingStyle] = useState<WrappingStyleId>('emerald-magic');

  const [error, setError] = useState<string | null>(null);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const validation = validateGiftInput({
      recipientName,
      senderName,
      message,
      wrappingStyle,
      isSecret: true,
    });

    if (!validation.valid || !validation.normalized) {
      setError(validation.error || 'Please check your Secret Santa details.');
      return;
    }

    try {
      const url = buildShareUrl(validation.normalized);
      setShareUrl(url);
      setCopied(false);
      onShowToast('Secret Santa gift wrapped!');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to wrap your Secret Santa gift.');
    }
  };

  const handleCopy = async () => {
    if (!shareUrl) return;
    const ok = await copyTextToClipboard(shareUrl);
    if (ok) {
      setCopied(true);
      onShowToast('Secret Santa link copied!');
      window.setTimeout(() => setCopied(false), 2500);
    } else {
      onShowToast('Could not copy automatically—please copy the link manually.', 'error');
    }
  };

  const handleShare = async () => {
    if (!shareUrl) return;
    await shareOrCopyUrl({
      title: 'Someone has a little Christmas surprise for you...',
      text: `${recipientName.trim()}, someone sent you a Secret Santa gift on MerryGlow!`,
      url: shareUrl,
      onToast: onShowToast,
    });
  };

  const handleReset = () => {
    setShareUrl(null);
    setCopied(false);
    setError(null);
  };

  return (
    <section
      id="secret-santa"
      className="relative z-20 mx-auto max-w-6xl px-4 py-20 sm:px-6"
    >
      <div className="mb-12 text-center">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F3C871]">
          <EyeOff className="h-3.5 w-3.5" />
          Secret Santa
        </span>
        <h2 className="font-display mt-2 text-3xl font-semibold text-[#FDF8EE] sm:text-4xl md:text-5xl">
          Send a Little Mystery
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#E8DCC4]/80 sm:text-base">
          Wrap an anonymous or secret Christmas surprise. Your name stays hidden until the
          moment they open the box.
        </p>
      </div>

      <div className="grid items-center gap-8 lg:grid-cols-12">
        {/* Mystery Preview */}
        <div className="glass-card-subtle flex flex-col items-center justify-center rounded-3xl p-8 text-center lg:col-span-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F3C871]/30 bg-[#071F18]/75 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#FAE5A5]">
            <Sparkles className="h-3 w-3 text-[#F3C871]" />
            Mystery Box Preview
          </span>

          <div className="my-8">
            <ChristmasGift styleId={wrappingStyle} size="xl" />
          </div>

          <p className="font-display text-xl text-[#FDF8EE]">
            &ldquo;Someone has a little surprise for you...&rdquo;
          </p>
          <p className="mt-2 text-xs text-[#E8DCC4]/70">
            For:{' '}
            <span className="font-semibold text-[#F3C871]">
              {recipientName.trim() || 'Your Secret Recipient'}
            </span>{' '}
            • Sender hidden until revealed
          </p>
        </div>

        {/* Form / Success */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
          {!shareUrl ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="secret-recipient"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAE5A5]"
                  >
                    Recipient Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="secret-recipient"
                    type="text"
                    required
                    maxLength={MAX_NAME_LENGTH}
                    value={recipientName}
                    onChange={(e) => {
                      setRecipientName(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="e.g. Liam"
                    className="w-full rounded-xl border border-[#F3C871]/25 bg-[#071F18]/80 px-4 py-3 text-sm text-[#FDF8EE] placeholder-[#E8DCC4]/35 focus:border-[#F3C871] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="secret-sender"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAE5A5]"
                  >
                    Your Name <span className="text-[#E8DCC4]/50">(hidden until opened)</span>
                  </label>
                  <input
                    id="secret-sender"
                    type="text"
                    maxLength={MAX_NAME_LENGTH}
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Leave blank to stay anonymous"
                    className="w-full rounded-xl border border-[#F3C871]/25 bg-[#071F18]/80 px-4 py-3 text-sm text-[#FDF8EE] placeholder-[#E8DCC4]/35 focus:border-[#F3C871] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="secret-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#FAE5A5]"
                  >
                    Secret Personal Message <span className="text-red-400">*</span>
                  </label>
                  <span className="text-xs text-[#E8DCC4]/60">
                    {message.length}/{MAX_MESSAGE_LENGTH}
                  </span>
                </div>
                <textarea
                  id="secret-message"
                  rows={4}
                  maxLength={MAX_MESSAGE_LENGTH}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Write a clue or a secret heartfelt Christmas note..."
                  className="w-full resize-none rounded-xl border border-[#F3C871]/25 bg-[#071F18]/80 px-4 py-3 text-sm text-[#FDF8EE] placeholder-[#E8DCC4]/35 focus:border-[#F3C871] focus:outline-none"
                />
              </div>

              <div>
                <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#FAE5A5]">
                  Wrapping Style
                </span>
                <div className="flex flex-wrap gap-2">
                  {WRAPPING_STYLES.map((style) => {
                    const active = wrappingStyle === style.id;
                    return (
                      <button
                        key={style.id}
                        type="button"
                        onClick={() => setWrappingStyle(style.id)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all ${
                          active
                            ? 'border-[#F3C871] bg-[#14533D]/80 text-[#FDF8EE]'
                            : 'border-[#F3C871]/20 bg-[#071F18]/65 text-[#E8DCC4]/80 hover:border-[#F3C871]/45'
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: style.boxHighlight }}
                        />
                        <span>{style.name}</span>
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

              <motion.button
                type="submit"
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3C871] to-[#D4AF37] px-8 py-4 text-sm font-semibold text-[#071F18] shadow-[0_12px_30px_rgba(243,200,113,0.3)] sm:text-base"
              >
                <Gift className="h-4 w-4" />
                <span>Wrap Secret Santa Gift</span>
              </motion.button>
            </form>
          ) : (
            <div className="space-y-5 py-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F3C871]/40 bg-[#F3C871]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#FAE5A5]">
                <Sparkles className="h-3.5 w-3.5" />
                Secret Gift Ready
              </div>

              <h3 className="font-display text-2xl font-semibold text-[#FDF8EE]">
                Your Mystery Surprise is Wrapped
              </h3>
              <p className="text-sm text-[#E8DCC4]/80">
                Send this link to <span className="font-semibold text-[#FDF8EE]">{recipientName}</span>.
                Your identity stays hidden until they click &ldquo;Reveal My Secret Gift&rdquo;.
              </p>

              <div className="rounded-2xl border border-[#F3C871]/25 bg-[#04130E]/80 p-3.5">
                <p className="break-all font-mono text-xs text-[#FAE5A5]/90 select-all">
                  {shareUrl}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3C871] to-[#D4AF37] px-6 py-3.5 text-sm font-semibold text-[#071F18]"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? 'Copied!' : 'Copy Secret Link'}</span>
                </button>

                {canUseNativeShare() && (
                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F3C871]/45 bg-[#0F3D2E]/80 px-6 py-3.5 text-sm font-semibold text-[#FDF8EE]"
                  >
                    <Share2 className="h-4 w-4 text-[#F3C871]" />
                    <span>Share</span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F3C871]/15 pt-4 text-xs">
                <button
                  type="button"
                  onClick={() => onOpenGeneratedGift(shareUrl)}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#F3C871] hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Preview Secret Reveal</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-[#E8DCC4]/75 hover:text-[#FDF8EE]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Create Another Secret Gift</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
