export type WrappingStyleId =
  | 'classic-red'
  | 'golden-celebration'
  | 'emerald-magic'
  | 'snowflake-silver'
  | 'candy-cane';

export interface WrappingStyle {
  id: WrappingStyleId;
  name: string;
  tagline: string;
  boxBase: string;
  boxHighlight: string;
  boxShadow: string;
  lidColor: string;
  ribbonMain: string;
  ribbonHighlight: string;
  glowRgba: string;
  pattern: 'dots' | 'stars' | 'foil' | 'snowflakes' | 'stripes';
}

export interface ChristmasMessage {
  id: string;
  theme: string;
  title: string;
  message: string;
  wish: string;
}

export interface GiftInput {
  recipientName: string;
  senderName: string;
  message: string;
  wrappingStyle: WrappingStyleId;
  isSecret?: boolean;
}

export interface NormalizedGift {
  version: number;
  recipientName: string;
  senderName: string;
  message: string;
  wrappingStyle: WrappingStyleId;
  isSecret?: boolean;
}

export type DecodedGiftResult =
  | { ok: true; gift: NormalizedGift }
  | { ok: false; error: string };

// --- Wish Wall Types ---

export type WishCardStyleId =
  | 'golden-dreams'
  | 'winter-wishes'
  | 'christmas-red'
  | 'emerald-magic'
  | 'snowflake-wishes';

export interface WishCardStyle {
  id: WishCardStyleId;
  name: string;
  tagline: string;
  bgClass: string;
  borderClass: string;
  accentColor: string;
  badgeClass: string;
}

export interface WishInput {
  authorName: string;
  wish: string;
  cardStyle: WishCardStyleId;
}

export interface NormalizedWish {
  version: number;
  authorName: string;
  wish: string;
  cardStyle: WishCardStyleId;
}

export type DecodedWishResult =
  | { ok: true; wish: NormalizedWish }
  | { ok: false; error: string };

// --- Memory Card Types ---

export interface MemoryInput {
  title: string;
  authorName: string;
  description: string;
}

export interface NormalizedMemory {
  version: number;
  title: string;
  authorName: string;
  description: string;
}

export type DecodedMemoryResult =
  | { ok: true; memory: NormalizedMemory }
  | { ok: false; error: string };

// --- Atmosphere Types ---

export type SnowIntensity = 'off' | 'gentle' | 'classic' | 'heavy';
