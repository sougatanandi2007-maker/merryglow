export async function copyTextToClipboard(text: string): Promise<boolean> {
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
}

export function canUseNativeShare(): boolean {
  return typeof navigator !== 'undefined' && typeof navigator.share === 'function';
}

export async function shareOrCopyUrl(options: {
  title: string;
  text: string;
  url: string;
  onToast: (msg: string, variant?: 'success' | 'error') => void;
}): Promise<'shared' | 'copied' | 'failed'> {
  const { title, text, url, onToast } = options;

  if (canUseNativeShare()) {
    try {
      await navigator.share({ title, text, url });
      return 'shared';
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return 'failed';
      }
      // Fall through to clipboard
    }
  }

  const ok = await copyTextToClipboard(url);
  if (ok) {
    onToast('Shareable link copied to clipboard!');
    return 'copied';
  }

  onToast('Could not copy automatically—please copy the link manually.', 'error');
  return 'failed';
}
