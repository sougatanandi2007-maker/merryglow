import {
  compressToEncodedURIComponent,
  decompressFromEncodedURIComponent,
} from 'lz-string';
import { isValidWishCardStyle } from '../data/wishes';
import { isValidWrappingStyle } from '../data/wrappingStyles';
import {
  DecodedGiftResult,
  DecodedMemoryResult,
  DecodedWishResult,
  GiftInput,
  MemoryInput,
  NormalizedGift,
  NormalizedMemory,
  NormalizedWish,
  WishInput,
} from '../types/gift';

export const GIFT_PAYLOAD_VERSION = 1;
export const WISH_PAYLOAD_VERSION = 1;
export const MEMORY_PAYLOAD_VERSION = 1;

export const MAX_MESSAGE_LENGTH = 500;
export const MAX_WISH_LENGTH = 300;
export const MAX_MEMORY_DESC_LENGTH = 300;
export const MAX_MEMORY_TITLE_LENGTH = 80;
export const MAX_NAME_LENGTH = 60;
export const MAX_ENCODED_LENGTH = 2200;

interface CompactGiftPayload {
  v: number;
  r?: string;
  s?: string;
  m: string;
  w: string;
  k?: 's'; // 's' for Secret Santa
}

interface CompactWishPayload {
  v: number;
  t: 'wish';
  n?: string;
  w: string;
  c: string;
}

interface CompactMemoryPayload {
  v: number;
  t: 'memory';
  ti: string;
  n: string;
  d: string;
}

export function sanitizeText(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
}

function compressObject(payload: object, errorMessage: string): string {
  const json = JSON.stringify(payload);
  const encoded = compressToEncodedURIComponent(json);
  if (!encoded || encoded.length > MAX_ENCODED_LENGTH) {
    throw new Error(errorMessage);
  }
  return encoded;
}

function decompressObject(
  rawData: string | null,
  missingMsg: string
): { ok: true; data: Record<string, unknown> } | { ok: false; error: string } {
  if (!rawData || typeof rawData !== 'string') {
    return { ok: false, error: missingMsg };
  }
  if (rawData.length > MAX_ENCODED_LENGTH) {
    return {
      ok: false,
      error: 'This link appears to be oversized or corrupted.',
    };
  }

  let decompressed: string | null = null;
  try {
    decompressed = decompressFromEncodedURIComponent(rawData);
  } catch {
    return {
      ok: false,
      error: 'We could not decode this link. It may have been cut off.',
    };
  }

  if (!decompressed) {
    return {
      ok: false,
      error: 'We could not unwrap this link. Please check that the full URL was copied.',
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(decompressed);
  } catch {
    return { ok: false, error: 'The data inside this link is malformed.' };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, error: 'Invalid link payload format.' };
  }

  return { ok: true, data: parsed as Record<string, unknown> };
}

function getOrigin(): string {
  return typeof window !== 'undefined' ? window.location.origin : 'https://merryglow.app';
}

// --- GIFT & SECRET SANTA CODEC ---

export function validateGiftInput(input: GiftInput): {
  valid: boolean;
  error?: string;
  normalized?: NormalizedGift;
} {
  const message = sanitizeText(input.message);
  const recipientName = sanitizeText(input.recipientName);
  const senderName = sanitizeText(input.senderName);

  if (input.isSecret && !recipientName) {
    return { valid: false, error: 'Please enter the recipient name for your Secret Santa gift.' };
  }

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
      isSecret: Boolean(input.isSecret),
    },
  };
}

export function encodeGiftPayload(gift: NormalizedGift): string {
  const compact: CompactGiftPayload = {
    v: GIFT_PAYLOAD_VERSION,
    m: gift.message,
    w: gift.wrappingStyle,
  };
  if (gift.recipientName) compact.r = gift.recipientName;
  if (gift.senderName) compact.s = gift.senderName;
  if (gift.isSecret) compact.k = 's';

  return compressObject(compact, 'Gift payload is too large to share.');
}

export function decodeGiftPayload(rawData: string | null): DecodedGiftResult {
  const result = decompressObject(
    rawData,
    'This gift link is missing its holiday message data.'
  );
  if (!result.ok) return result;

  const record = result.data;
  if (record.v !== GIFT_PAYLOAD_VERSION) {
    return { ok: false, error: 'This gift link uses an unsupported version.' };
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
      isSecret: record.k === 's',
    },
  };
}

export function buildShareUrl(gift: NormalizedGift): string {
  const encoded = encodeGiftPayload(gift);
  return `${getOrigin()}/gift?data=${encoded}`;
}

// --- WISH CODEC ---

export function validateWishInput(input: WishInput): {
  valid: boolean;
  error?: string;
  normalized?: NormalizedWish;
} {
  const authorName = sanitizeText(input.authorName);
  const wish = sanitizeText(input.wish);

  if (!wish) {
    return { valid: false, error: 'Please write your Christmas wish.' };
  }
  if (wish.length > MAX_WISH_LENGTH) {
    return { valid: false, error: `Wish must be ${MAX_WISH_LENGTH} characters or fewer.` };
  }
  if (authorName.length > MAX_NAME_LENGTH) {
    return { valid: false, error: `Name must be ${MAX_NAME_LENGTH} characters or fewer.` };
  }
  if (!isValidWishCardStyle(input.cardStyle)) {
    return { valid: false, error: 'Please choose a valid wish card style.' };
  }

  return {
    valid: true,
    normalized: {
      version: WISH_PAYLOAD_VERSION,
      authorName,
      wish,
      cardStyle: input.cardStyle,
    },
  };
}

export function encodeWishPayload(wish: NormalizedWish): string {
  const compact: CompactWishPayload = {
    v: WISH_PAYLOAD_VERSION,
    t: 'wish',
    w: wish.wish,
    c: wish.cardStyle,
  };
  if (wish.authorName) compact.n = wish.authorName;

  return compressObject(compact, 'Wish payload is too large to share.');
}

export function decodeWishPayload(rawData: string | null): DecodedWishResult {
  const result = decompressObject(rawData, 'This wish link is missing its wish data.');
  if (!result.ok) return result;

  const record = result.data;
  if (record.v !== WISH_PAYLOAD_VERSION || record.t !== 'wish') {
    return { ok: false, error: 'This wish link format is invalid or unsupported.' };
  }
  if (typeof record.w !== 'string') {
    return { ok: false, error: 'This wish link contains no wish text.' };
  }
  if (!isValidWishCardStyle(record.c)) {
    return { ok: false, error: 'This wish link specifies an unknown card style.' };
  }

  const authorName =
    typeof record.n === 'string' ? sanitizeText(record.n).slice(0, MAX_NAME_LENGTH) : '';
  const wish = sanitizeText(record.w);

  if (!wish || wish.length > MAX_WISH_LENGTH) {
    return { ok: false, error: 'The wish in this link is empty or too long.' };
  }

  return {
    ok: true,
    wish: {
      version: WISH_PAYLOAD_VERSION,
      authorName,
      wish,
      cardStyle: record.c,
    },
  };
}

export function buildWishShareUrl(wish: NormalizedWish): string {
  const encoded = encodeWishPayload(wish);
  return `${getOrigin()}/wish?data=${encoded}`;
}

// --- MEMORY CARD CODEC ---

export function validateMemoryInput(input: MemoryInput): {
  valid: boolean;
  error?: string;
  normalized?: NormalizedMemory;
} {
  const title = sanitizeText(input.title);
  const authorName = sanitizeText(input.authorName);
  const description = sanitizeText(input.description);

  if (!title) {
    return { valid: false, error: 'Please give your Christmas memory a title.' };
  }
  if (title.length > MAX_MEMORY_TITLE_LENGTH) {
    return {
      valid: false,
      error: `Title must be ${MAX_MEMORY_TITLE_LENGTH} characters or fewer.`,
    };
  }
  if (!authorName) {
    return { valid: false, error: 'Please enter your name.' };
  }
  if (authorName.length > MAX_NAME_LENGTH) {
    return {
      valid: false,
      error: `Name must be ${MAX_NAME_LENGTH} characters or fewer.`,
    };
  }
  if (!description) {
    return { valid: false, error: 'Please write a short memory description.' };
  }
  if (description.length > MAX_MEMORY_DESC_LENGTH) {
    return {
      valid: false,
      error: `Description must be ${MAX_MEMORY_DESC_LENGTH} characters or fewer.`,
    };
  }

  return {
    valid: true,
    normalized: {
      version: MEMORY_PAYLOAD_VERSION,
      title,
      authorName,
      description,
    },
  };
}

export function encodeMemoryPayload(memory: NormalizedMemory): string {
  const compact: CompactMemoryPayload = {
    v: MEMORY_PAYLOAD_VERSION,
    t: 'memory',
    ti: memory.title,
    n: memory.authorName,
    d: memory.description,
  };

  return compressObject(compact, 'Memory payload is too large to share.');
}

export function decodeMemoryPayload(rawData: string | null): DecodedMemoryResult {
  const result = decompressObject(rawData, 'This memory link is missing its data.');
  if (!result.ok) return result;

  const record = result.data;
  if (record.v !== MEMORY_PAYLOAD_VERSION || record.t !== 'memory') {
    return { ok: false, error: 'This memory link format is invalid or unsupported.' };
  }
  if (
    typeof record.ti !== 'string' ||
    typeof record.n !== 'string' ||
    typeof record.d !== 'string'
  ) {
    return { ok: false, error: 'This memory link is incomplete.' };
  }

  const title = sanitizeText(record.ti);
  const authorName = sanitizeText(record.n);
  const description = sanitizeText(record.d);

  if (
    !title ||
    title.length > MAX_MEMORY_TITLE_LENGTH ||
    !authorName ||
    authorName.length > MAX_NAME_LENGTH ||
    !description ||
    description.length > MAX_MEMORY_DESC_LENGTH
  ) {
    return { ok: false, error: 'The memory card data in this link is invalid.' };
  }

  return {
    ok: true,
    memory: {
      version: MEMORY_PAYLOAD_VERSION,
      title,
      authorName,
      description,
    },
  };
}

export function buildMemoryShareUrl(memory: NormalizedMemory): string {
  const encoded = encodeMemoryPayload(memory);
  return `${getOrigin()}/memory?data=${encoded}`;
}
