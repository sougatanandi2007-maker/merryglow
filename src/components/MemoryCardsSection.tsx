import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Camera,
  Check,
  Copy,
  Download,
  ExternalLink,
  ImagePlus,
  Share2,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  buildMemoryShareUrl,
  MAX_MEMORY_DESC_LENGTH,
  MAX_MEMORY_TITLE_LENGTH,
  MAX_NAME_LENGTH,
  validateMemoryInput,
} from '../utils/giftCodec';
import {
  canUseNativeShare,
  copyTextToClipboard,
  shareOrCopyUrl,
} from '../utils/shareUtils';

interface MemoryCardsSectionProps {
  onShowToast: (message: string, variant?: 'success' | 'error') => void;
  onOpenGeneratedMemory: (url: string) => void;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  startY: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(/\s+/);
  let line = '';
  let y = startY;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = words[i];
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, y);
  }
  return y;
}

export const MemoryCardsSection: React.FC<MemoryCardsSectionProps> = ({
  onShowToast,
  onOpenGeneratedMemory,
}) => {
  const [title, setTitle] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [description, setDescription] = useState('');
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (photoUrl) {
        URL.revokeObjectURL(photoUrl);
      }
    };
  }, [photoUrl]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file.');
      return;
    }
    if (photoUrl) {
      URL.revokeObjectURL(photoUrl);
    }
    setPhotoUrl(URL.createObjectURL(file));
    setError(null);
  };

  const handleRemovePhoto = () => {
    if (photoUrl) {
      URL.revokeObjectURL(photoUrl);
    }
    setPhotoUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleGenerateLink = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const validation = validateMemoryInput({
      title,
      authorName,
      description,
    });

    if (!validation.valid || !validation.normalized) {
      setError(validation.error || 'Please fill in all memory card fields.');
      return;
    }

    try {
      const url = buildMemoryShareUrl(validation.normalized);
      setShareUrl(url);
      setCopied(false);
      onShowToast('Memory card link ready to share!');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create memory link.');
    }
  };

  const handleDownloadCard = async () => {
    const validation = validateMemoryInput({
      title: title || 'Christmas Eve Glow',
      authorName: authorName || 'MerryGlow Keepsake',
      description:
        description || 'Warm lights, quiet snowfall, and a moment worth keeping.',
    });

    if (!validation.valid || !validation.normalized) {
      setError(validation.error || 'Please check your memory card text.');
      return;
    }

    setIsDownloading(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 800;
      canvas.height = 980;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');

      // Warm Polaroid paper background
      ctx.fillStyle = '#FDF8EE';
      ctx.fillRect(0, 0, 800, 980);

      // Subtle inner border
      ctx.strokeStyle = '#E8DCC4';
      ctx.lineWidth = 4;
      ctx.strokeRect(18, 18, 764, 944);

      // Photo frame area
      const frameX = 56;
      const frameY = 56;
      const frameW = 688;
      const frameH = 520;

      const grad = ctx.createLinearGradient(frameX, frameY, frameX + frameW, frameY + frameH);
      grad.addColorStop(0, '#0F3D2E');
      grad.addColorStop(1, '#071F18');
      ctx.fillStyle = grad;
      ctx.fillRect(frameX, frameY, frameW, frameH);

      if (photoUrl) {
        const img = new Image();
        img.src = photoUrl;
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error('Image load failed'));
        });

        // Cover fit inside frame
        const scale = Math.max(frameW / img.width, frameH / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const drawX = frameX + (frameW - drawW) / 2;
        const drawY = frameY + (frameH - drawH) / 2;

        ctx.save();
        ctx.beginPath();
        ctx.rect(frameX, frameY, frameW, frameH);
        ctx.clip();
        ctx.drawImage(img, drawX, drawY, drawW, drawH);
        ctx.restore();
      } else {
        // Decorative festive keepsake illustration when no photo is chosen
        ctx.fillStyle = 'rgba(243, 200, 113, 0.16)';
        ctx.beginPath();
        ctx.arc(400, 316, 120, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#F3C871';
        ctx.font = '600 32px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('✦ MerryGlow Christmas ✦', 400, 306);
        ctx.fillStyle = '#E8DCC4';
        ctx.font = 'italic 22px Georgia, serif';
        ctx.fillText('A Moment Worth Remembering', 400, 348);
      }

      // Text area below photo
      ctx.textAlign = 'left';
      ctx.fillStyle = '#071F18';
      ctx.font = 'bold 34px Georgia, serif';
      ctx.fillText(validation.normalized.title, 56, 646, 688);

      ctx.fillStyle = '#2A3F36';
      ctx.font = 'italic 24px Georgia, serif';
      wrapCanvasText(ctx, `“${validation.normalized.description}”`, 56, 704, 688, 36);

      ctx.fillStyle = '#9E7718';
      ctx.font = '600 20px sans-serif';
      ctx.fillText(`— ${validation.normalized.authorName}`, 56, 905);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#6B7280';
      ctx.font = '500 16px sans-serif';
      ctx.fillText('MerryGlow • Christmas Keepsake', 744, 905);

      const link = document.createElement('a');
      link.download = 'merryglow-memory-card.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
      onShowToast('Memory card downloaded!');
    } catch {
      onShowToast('Unable to export memory card image.', 'error');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleCopy = async () => {
    if (!shareUrl) return;
    const ok = await copyTextToClipboard(shareUrl);
    if (ok) {
      setCopied(true);
      onShowToast('Memory link copied!');
      window.setTimeout(() => setCopied(false), 2500);
    } else {
      onShowToast('Could not copy automatically.', 'error');
    }
  };

  return (
    <section
      id="memories"
      className="relative z-20 mx-auto max-w-6xl px-4 py-20 sm:px-6"
    >
      <div className="mb-12 text-center">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F3C871]">
          <Camera className="h-3.5 w-3.5" />
          Christmas Memory Cards
        </span>
        <h2 className="font-display mt-2 text-3xl font-semibold text-[#FDF8EE] sm:text-4xl md:text-5xl">
          Moments Worth Remembering
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#E8DCC4]/80 sm:text-base">
          Create a Polaroid-inspired Christmas keepsake to download or share with family and friends.
        </p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Form */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-6">
          <form onSubmit={handleGenerateLink} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="memory-title"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAE5A5]"
              >
                Memory Title <span className="text-red-400">*</span>
              </label>
              <input
                id="memory-title"
                type="text"
                required
                maxLength={MAX_MEMORY_TITLE_LENGTH}
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setShareUrl(null);
                  if (error) setError(null);
                }}
                placeholder="e.g. Cocoa by the Fireplace"
                className="w-full rounded-xl border border-[#F3C871]/25 bg-[#071F18]/80 px-4 py-3 text-sm text-[#FDF8EE] placeholder-[#E8DCC4]/35 focus:border-[#F3C871] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="memory-author"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAE5A5]"
              >
                Your Name <span className="text-red-400">*</span>
              </label>
              <input
                id="memory-author"
                type="text"
                required
                maxLength={MAX_NAME_LENGTH}
                value={authorName}
                onChange={(e) => {
                  setAuthorName(e.target.value);
                  setShareUrl(null);
                  if (error) setError(null);
                }}
                placeholder="e.g. Maya"
                className="w-full rounded-xl border border-[#F3C871]/25 bg-[#071F18]/80 px-4 py-3 text-sm text-[#FDF8EE] placeholder-[#E8DCC4]/35 focus:border-[#F3C871] focus:outline-none"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="memory-desc"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#FAE5A5]"
                >
                  Short Description <span className="text-red-400">*</span>
                </label>
                <span className="text-xs text-[#E8DCC4]/60">
                  {description.length}/{MAX_MEMORY_DESC_LENGTH}
                </span>
              </div>
              <textarea
                id="memory-desc"
                rows={3}
                maxLength={MAX_MEMORY_DESC_LENGTH}
                required
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  setShareUrl(null);
                  if (error) setError(null);
                }}
                placeholder="Describe the moment you want to remember..."
                className="w-full resize-none rounded-xl border border-[#F3C871]/25 bg-[#071F18]/80 px-4 py-3 text-sm text-[#FDF8EE] placeholder-[#E8DCC4]/35 focus:border-[#F3C871] focus:outline-none"
              />
            </div>

            {/* Optional Local Photo */}
            <div>
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAE5A5]">
                Photo from Device <span className="text-[#E8DCC4]/50">(optional)</span>
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
                id="memory-photo-input"
              />

              <div className="flex flex-wrap items-center gap-3">
                <label
                  htmlFor="memory-photo-input"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#F3C871]/30 bg-[#071F18]/75 px-4 py-2.5 text-xs font-semibold text-[#FDF8EE] transition-colors hover:border-[#F3C871]"
                >
                  <ImagePlus className="h-4 w-4 text-[#F3C871]" />
                  <span>{photoUrl ? 'Change Photo' : 'Choose Photo'}</span>
                </label>

                {photoUrl && (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-red-400/30 bg-red-950/40 px-3 py-2.5 text-xs font-medium text-red-200 hover:bg-red-950/70"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Remove</span>
                  </button>
                )}
              </div>

              {photoUrl && (
                <p className="mt-2 text-[11px] leading-relaxed text-[#FAE5A5]/80">
                  Note: Local photos stay private on your device and are included when you
                  download the Polaroid PNG, but are not embedded in shareable URLs.
                </p>
              )}
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-400/35 bg-red-950/50 px-4 py-2.5 text-xs font-medium text-red-200"
              >
                {error}
              </p>
            )}

            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
              <button
                type="button"
                disabled={isDownloading}
                onClick={handleDownloadCard}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#F3C871]/45 bg-[#0F3D2E]/80 px-5 py-3.5 text-sm font-semibold text-[#FDF8EE] transition-colors hover:border-[#F3C871] hover:bg-[#14533D]"
              >
                <Download className="h-4 w-4 text-[#F3C871]" />
                <span>{isDownloading ? 'Rendering...' : 'Download PNG'}</span>
              </button>

              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3C871] to-[#D4AF37] px-5 py-3.5 text-sm font-semibold text-[#071F18] shadow-[0_10px_28px_rgba(243,200,113,0.3)]"
              >
                <Share2 className="h-4 w-4" />
                <span>Create Share Link</span>
              </button>
            </div>
          </form>

          {shareUrl && (
            <div className="mt-6 space-y-3 border-t border-[#F3C871]/15 pt-5">
              <div className="rounded-xl border border-[#F3C871]/25 bg-[#04130E]/80 p-3">
                <p className="break-all font-mono text-xs text-[#FAE5A5]/90 select-all">
                  {shareUrl}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F3C871] px-4 py-2 text-xs font-semibold text-[#071F18]"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy Link'}</span>
                </button>
                {canUseNativeShare() && (
                  <button
                    type="button"
                    onClick={() =>
                      shareOrCopyUrl({
                        title: `Christmas Memory: ${title}`,
                        text: description,
                        url: shareUrl,
                        onToast: onShowToast,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F3C871]/40 px-4 py-2 text-xs font-semibold text-[#FDF8EE]"
                  >
                    <Share2 className="h-3.5 w-3.5 text-[#F3C871]" />
                    <span>Share</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onOpenGeneratedMemory(shareUrl)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#F3C871] hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Preview Shared Memory</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Polaroid Live Preview */}
        <div className="flex justify-center lg:col-span-6">
          <motion.div
            whileHover={{ rotate: 0, y: -4 }}
            style={{ rotate: '-1.5deg' }}
            transition={{ type: 'spring', stiffness: 240, damping: 20 }}
            className="relative w-full max-w-sm rounded-2xl bg-[#FDF8EE] p-5 pb-7 text-[#071F18] shadow-[0_28px_60px_rgba(2,10,8,0.65)]"
          >
            {/* Decorative golden tape */}
            <div
              aria-hidden="true"
              className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-1 rounded-sm bg-[#F3C871]/75 shadow-sm"
            />

            {/* Photo Window */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-gradient-to-br from-[#0F3D2E] to-[#071F18]">
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt="Selected Christmas memory"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-6 text-center text-[#FDF8EE]">
                  <Sparkles className="mb-2 h-8 w-8 text-[#F3C871]" />
                  <p className="font-display text-lg text-[#FAE5A5]">
                    MerryGlow Keepsake
                  </p>
                  <p className="mt-1 text-xs text-[#E8DCC4]/70">
                    Add a photo or keep this warm holiday frame
                  </p>
                </div>
              )}
            </div>

            {/* Polaroid Caption */}
            <div className="mt-5 space-y-2">
              <h3 className="font-display text-xl font-bold text-[#071F18]">
                {title.trim() || 'Christmas Eve Glow'}
              </h3>
              <p className="font-message line-clamp-4 min-h-[3.5rem] text-lg italic leading-snug text-[#1F3A30]">
                &ldquo;
                {description.trim() ||
                  'Warm lights, quiet snowfall, and a moment worth keeping forever.'}
                &rdquo;
              </p>
              <div className="flex items-center justify-between pt-2 text-xs font-semibold text-[#8A6712]">
                <span>— {authorName.trim() || 'Your Name'}</span>
                <span className="text-[10px] uppercase tracking-wider text-[#071F18]/45">
                  MerryGlow
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
