import {
  compressToEncodedURIComponent,
  decompressFromEncodedURIComponent,
} from 'lz-string';
import { isValidWrappingStyle } from '../data/wrappingStyles';
import { DecodedGiftResult, GiftInput, NormalizedGift } from '../types/gift';

export const GIFT_PAYLOAD_VERSION = 1;
export const MAX_MESSAGE_LENGTH = 500;
export const MAX_NAME_LENGTH = 60;
export const MAX_ENCODED_LENGTH = 2000;

interface CompactPayload {
  v: number;
  r?: string;
  s?: string;
  m: string;
  w: string;
}

function sanitizeText(value: string): string {
  // Strip ASCII control characters except newlines/tabs, and normalize whitespace
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
}

export function validateGiftInput(input: GiftInput): {
  valid: boolean;
  error?: string;
  normalized?: NormalizedGift;
} {
  const message = sanitizeText(input.message);
  const recipientName = sanitizeText(input.recipientName);
  const senderName = sanitizeText(input.senderName);

  if (!message) {
    return { valid: false, error: 'Please write a personal Christmas message.' };
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    return {
      valid: false,
      error: `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`,
    };
  }

  if (recipientName.length > MAX_NAME_LENGTH) {
    return {
      valid: false,
      error: `Recipient name must be ${MAX_NAME_LENGTH} characters or fewer.`,
    };
  }

  if (senderName.length > MAX_NAME_LENGTH) {
    return {
      valid: false,
      error: `Sender name must be ${MAX_NAME_LENGTH} characters or fewer.`,
    };
  }

  if (!isValidWrappingStyle(input.wrappingStyle)) {
    return { valid: false, error: 'Please choose a valid wrapping style.' };
  }

  return {
    valid: true,
    normalized: {
      version: GIFT_PAYLOAD_VERSION,
      recipientName,
      senderName,
      message,
      wrappingStyle: input.wrappingStyle,
    },
  };
}

export function encodeGiftPayload(gift: NormalizedGift): string {
  const compact: CompactPayload = {
    v: GIFT_PAYLOAD_VERSION,
    m: gift.message,
    w: gift.wrappingStyle,
  };
  if (gift.recipientName) {
    compact.r = gift.recipientName;
  }
  if (gift.senderName) {
    compact.s = gift.senderName;
  }

  const json = JSON.stringify(compact);
  const encoded = compressToEncodedURIComponent(json);

  if (!encoded || encoded.length > MAX_ENCODED_LENGTH) {
    throw new Error('Gift payload is too large to share.');
  }

  return encoded;
}

export function decodeGiftPayload(rawData: string | null): DecodedGiftResult {
  if (!rawData || typeof rawData !== 'string') {
    return {
      ok: false,
      error: 'This gift link is missing its holiday message data.',
    };
  }

  if (rawData.length > MAX_ENCODED_LENGTH) {
    return {
      ok: false,
      error: 'This gift link appears to be oversized or corrupted.',
    };
  }

  let decompressed: string | null = null;
  try {
    decompressed = decompressFromEncodedURIComponent(rawData);
  } catch {
    return {
      ok: false,
      error: 'We could not unwrap this gift link. It may have been cut off.',
    };
  }

  if (!decompressed) {
    return {
      ok: false,
      error: 'We could not unwrap this gift link. Please check that the full URL was copied.',
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(decompressed);
  } catch {
    return {
      ok: false,
      error: 'The gift data inside this link is malformed.',
    };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, error: 'Invalid gift format.' };
  }

  const record = parsed as Record<string, unknown>;

  if (record.v !== GIFT_PAYLOAD_VERSION) {
    return {
      ok: false,
      error: 'This gift link uses an unsupported version.',
    };
  }

  if (typeof record.m !== 'string') {
    return { ok: false, error: 'This gift link has no valid message.' };
  }

  if (!isValidWrappingStyle(record.w)) {
    return { ok: false, error: 'This gift link specifies an unknown wrapping style.' };
  }

  const recipientName =
    typeof record.r === 'string' ? sanitizeText(record.r).slice(0, MAX_NAME_LENGTH) : '';
  const senderName =
    typeof record.s === 'string' ? sanitizeText(record.s).slice(0, MAX_NAME_LENGTH) : '';
  const message = sanitizeText(record.m);

  if (!message || message.length > MAX_MESSAGE_LENGTH) {
    return {
      ok: false,
      error: 'The message in this gift link is empty or exceeds allowed length.',
    };
  }

  return {
    ok: true,
    gift: {
      version: GIFT_PAYLOAD_VERSION,
      recipientName,
      senderName,
      message,
      wrappingStyle: record.w,
    },
  };
}

export function buildShareUrl(gift: NormalizedGift): string {
  const encoded = encodeGiftPayload(gift);
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://merryglow.app';
  return `${origin}/gift?data=${encoded}`;
}
