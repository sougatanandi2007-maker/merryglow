import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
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
import { GiftPreview } from './GiftPreview';

interface CreateGiftProps {
  onShowToast: (message: string, variant?: 'success' | 'error') => void;
  onOpenGeneratedGift: (url: string) => void;
}

export const CreateGift: React.FC<CreateGiftProps> = ({
  onShowToast,
  onOpenGeneratedGift,
}) => {
  const [recipientName, setRecipientName] = useState('');
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [wrappingStyle, setWrappingStyle] = useState<WrappingStyleId>('classic-red');

  const [error, setError] = useState<string | null>(null);
  const [isWrapping, setIsWrapping] = useState(false);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const copyToClipboard = async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fall through to execCommand fallback
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  };

  const handleWrapGift = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const validation = validateGiftInput({
      recipientName,
      senderName,
      message,
      wrappingStyle,
    });

    if (!validation.valid || !validation.normalized) {
      setError(validation.error || 'Please check your gift details.');
      return;
    }

    setIsWrapping(true);

    window.setTimeout(() => {
      try {
        const url = buildShareUrl(validation.normalized!);
        setShareUrl(url);
        setCopied(false);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Unable to wrap your gift right now.'
        );
      } finally {
        setIsWrapping(false);
      }
    }, 550);
  };

  const handleCopyLink = async () => {
    if (!shareUrl) return;
    const ok = await copyToClipboard(shareUrl);
    if (ok) {
      setCopied(true);
      onShowToast('Gift link copied to clipboard!');
      window.setTimeout(() => setCopied(false), 2500);
    } else {
      onShowToast('Could not copy automatically—please select and copy the link.', 'error');
    }
  };

  const handleNativeShare = async () => {
    if (!shareUrl) return;
    if (!canNativeShare) {
      await handleCopyLink();
      return;
    }

    try {
      await navigator.share({
        title: 'A MerryGlow Christmas Gift for You',
        text: recipientName.trim()
          ? `${recipientName.trim()}, someone wrapped a Christmas gift for you on MerryGlow!`
          : 'Someone wrapped a Christmas gift for you on MerryGlow!',
        url: shareUrl,
      });
    } catch (err) {
      // Ignore user cancellation, fallback on other errors
      if (err instanceof Error && err.name !== 'AbortError') {
        await handleCopyLink();
      }
    }
  };

  const handleReset = () => {
    setShareUrl(null);
    setCopied(false);
    setError(null);
  };

  return (
    <section
      id="create-gift"
      className="relative z-20 mx-auto max-w-6xl px-4 py-20 sm:px-6"
    >
      <div className="mb-12 text-center">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F3C871]">
          <Gift className="h-3.5 w-3.5" />
          Personalize &amp; Share
        </span>
        <h2 className="font-display mt-2 text-3xl font-semibold text-[#FDF8EE] sm:text-4xl md:text-5xl">
          Wrap a Little Happiness
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#E8DCC4]/80 sm:text-base">
          Write a heartfelt Christmas note, choose a festive wrapping paper, and send a private
          unwrapping link to someone you care about.
        </p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Form / Success Panel */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
          {!shareUrl ? (
            <form onSubmit={handleWrapGift} noValidate className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="recipient-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAE5A5]"
                  >
                    Recipient Name <span className="text-[#E8DCC4]/50">(optional)</span>
                  </label>
                  <input
                    id="recipient-name"
                    type="text"
                    maxLength={MAX_NAME_LENGTH}
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="e.g. Clara"
                    className="w-full rounded-xl border border-[#F3C871]/25 bg-[#071F18]/80 px-4 py-3 text-sm text-[#FDF8EE] placeholder-[#E8DCC4]/35 transition-colors focus:border-[#F3C871] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sender-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAE5A5]"
                  >
                    Your Name <span className="text-[#E8DCC4]/50">(optional)</span>
                  </label>
                  <input
                    id="sender-name"
                    type="text"
                    maxLength={MAX_NAME_LENGTH}
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Julian"
                    className="w-full rounded-xl border border-[#F3C871]/25 bg-[#071F18]/80 px-4 py-3 text-sm text-[#FDF8EE] placeholder-[#E8DCC4]/35 transition-colors focus:border-[#F3C871] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="gift-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#FAE5A5]"
                  >
                    Personal Christmas Message <span className="text-red-400">*</span>
                  </label>
                  <span
                    className={`text-xs ${
                      message.length >= MAX_MESSAGE_LENGTH
                        ? 'text-red-400'
                        : 'text-[#E8DCC4]/60'
                    }`}
                  >
                    {message.length}/{MAX_MESSAGE_LENGTH}
                  </span>
                </div>
                <textarea
                  id="gift-message"
                  rows={4}
                  maxLength={MAX_MESSAGE_LENGTH}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Write something warm, kind, or unforgettable for them to unwrap..."
                  className="w-full resize-none rounded-xl border border-[#F3C871]/25 bg-[#071F18]/80 px-4 py-3 text-sm leading-relaxed text-[#FDF8EE] placeholder-[#E8DCC4]/35 transition-colors focus:border-[#F3C871] focus:outline-none"
                />
              </div>

              {/* Wrapping Styles */}
              <div>
                <span className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-[#FAE5A5]">
                  Choose Wrapping Style
                </span>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {WRAPPING_STYLES.map((style) => {
                    const selected = wrappingStyle === style.id;
                    return (
                      <button
                        key={style.id}
                        type="button"
                        onClick={() => setWrappingStyle(style.id)}
                        aria-pressed={selected}
                        className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-all ${
                          selected
                            ? 'border-[#F3C871] bg-[#14533D]/70 shadow-[0_0_18px_rgba(243,200,113,0.2)]'
                            : 'border-[#F3C871]/15 bg-[#071F18]/60 hover:border-[#F3C871]/40'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/20 shadow-inner"
                          style={{
                            background: `linear-gradient(135deg, ${style.boxHighlight}, ${style.boxBase})`,
                          }}
                        >
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: style.ribbonMain }}
                          />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold text-[#FDF8EE]">
                            {style.name}
                          </div>
                          <div className="truncate text-[11px] text-[#E8DCC4]/65">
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

              <motion.button
                type="submit"
                disabled={isWrapping}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                className="flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3C871] to-[#D4AF37] px-8 py-4 text-base font-semibold text-[#071F18] shadow-[0_12px_32px_rgba(243,200,113,0.35)] transition-all hover:shadow-[0_14px_38px_rgba(243,200,113,0.5)] disabled:opacity-70"
              >
                <Gift className="h-5 w-5" />
                <span>{isWrapping ? 'Wrapping Your Gift...' : 'Wrap My Gift'}</span>
              </motion.button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 py-2 text-center sm:text-left"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F3C871]/40 bg-[#F3C871]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#FAE5A5]">
                <Sparkles className="h-3.5 w-3.5" />
                Gift Wrapped &amp; Ready
              </div>

              <div>
                <h3 className="font-display text-2xl font-semibold text-[#FDF8EE] sm:text-3xl">
                  Your Christmas Gift is Ready to Share
                </h3>
                <p className="mt-2 text-sm text-[#E8DCC4]/80">
                  Copy the link below and send it to{' '}
                  <span className="font-semibold text-[#FDF8EE]">
                    {recipientName.trim() || 'your loved one'}
                  </span>
                  . Everything is encoded safely right inside the URL.
                </p>
              </div>

              <div className="rounded-2xl border border-[#F3C871]/25 bg-[#04130E]/80 p-3.5">
                <p className="break-all font-mono text-xs text-[#FAE5A5]/90 select-all">
                  {shareUrl}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3C871] to-[#D4AF37] px-6 py-3.5 text-sm font-semibold text-[#071F18] shadow-[0_8px_24px_rgba(243,200,113,0.3)] transition-transform hover:scale-[1.02]"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? 'Link Copied!' : 'Copy Link'}</span>
                </button>

                {canNativeShare && (
                  <button
                    type="button"
                    onClick={handleNativeShare}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F3C871]/45 bg-[#0F3D2E]/80 px-6 py-3.5 text-sm font-semibold text-[#FDF8EE] transition-colors hover:border-[#F3C871] hover:bg-[#14533D]"
                  >
                    <Share2 className="h-4 w-4 text-[#F3C871]" />
                    <span>Share</span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F3C871]/15 pt-4">
                <button
                  type="button"
                  onClick={() => onOpenGeneratedGift(shareUrl)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3C871] transition-colors hover:text-[#FAE5A5]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Preview Shared Gift Page</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8DCC4]/75 transition-colors hover:text-[#FDF8EE]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Edit or Wrap Another</span>
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Live Preview */}
        <div className="lg:col-span-5">
          <GiftPreview
            recipientName={recipientName}
            senderName={senderName}
            message={message}
            wrappingStyle={wrappingStyle}
            isWrapping={isWrapping}
            isWrappedSuccess={Boolean(shareUrl)}
          />
        </div>
      </div>
    </section>
  );
};
