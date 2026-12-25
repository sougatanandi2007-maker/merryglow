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
}

export interface NormalizedGift {
  version: number;
  recipientName: string;
  senderName: string;
  message: string;
  wrappingStyle: WrappingStyleId;
}

export type DecodedGiftResult =
  | { ok: true; gift: NormalizedGift }
  | { ok: false; error: string };
