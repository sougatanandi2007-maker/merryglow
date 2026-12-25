import { WishCardStyle, WishCardStyleId } from '../types/gift';

export const WISH_CARD_STYLES: WishCardStyle[] = [
  {
    id: 'golden-dreams',
    name: 'Golden Dreams',
    tagline: 'Warm candlelit gold & ivory',
    bgClass: 'bg-gradient-to-br from-[#2B2108]/90 via-[#1B170B]/95 to-[#0D1A14]/95',
    borderClass: 'border-[#F3C871]/45',
    accentColor: '#F3C871',
    badgeClass: 'bg-[#F3C871]/15 text-[#FAE5A5] border-[#F3C871]/35',
  },
  {
    id: 'winter-wishes',
    name: 'Winter Wishes',
    tagline: 'Frosty midnight & starlight',
    bgClass: 'bg-gradient-to-br from-[#10263A]/90 via-[#0B1B2A]/95 to-[#071520]/95',
    borderClass: 'border-sky-300/35',
    accentColor: '#BAE6FD',
    badgeClass: 'bg-sky-300/15 text-sky-200 border-sky-300/30',
  },
  {
    id: 'christmas-red',
    name: 'Christmas Red',
    tagline: 'Velvet crimson & warm holly',
    bgClass: 'bg-gradient-to-br from-[#3B0D11]/90 via-[#24090C]/95 to-[#120709]/95',
    borderClass: 'border-red-400/40',
    accentColor: '#FCA5A5',
    badgeClass: 'bg-red-500/15 text-red-200 border-red-400/35',
  },
  {
    id: 'emerald-magic',
    name: 'Emerald Magic',
    tagline: 'Deep pine forest & antique gold',
    bgClass: 'bg-gradient-to-br from-[#0F3F2F]/90 via-[#0A2B20]/95 to-[#051812]/95',
    borderClass: 'border-emerald-400/35',
    accentColor: '#6EE7B7',
    badgeClass: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/30',
  },
  {
    id: 'snowflake-wishes',
    name: 'Snowflake Wishes',
    tagline: 'Crisp silver frost & pearl',
    bgClass: 'bg-gradient-to-br from-[#1E293B]/90 via-[#131C2B]/95 to-[#0B131E]/95',
    borderClass: 'border-slate-300/35',
    accentColor: '#E2E8F0',
    badgeClass: 'bg-slate-300/15 text-slate-200 border-slate-300/30',
  },
];

export const WISH_CARD_STYLE_MAP: Record<WishCardStyleId, WishCardStyle> =
  WISH_CARD_STYLES.reduce(
    (acc, style) => {
      acc[style.id] = style;
      return acc;
    },
    {} as Record<WishCardStyleId, WishCardStyle>
  );

export function isValidWishCardStyle(value: unknown): value is WishCardStyleId {
  return typeof value === 'string' && value in WISH_CARD_STYLE_MAP;
}

export interface SampleWish {
  id: string;
  authorName: string;
  wish: string;
  cardStyle: WishCardStyleId;
  tiltDeg: number;
}

export const SAMPLE_WISHES: SampleWish[] = [
  {
    id: 'sample-1',
    authorName: 'Elena M.',
    wish: 'May every quiet home have warm light in the window and someone who remembers them this December.',
    cardStyle: 'golden-dreams',
    tiltDeg: -1.5,
  },
  {
    id: 'sample-2',
    authorName: 'Marcus',
    wish: 'Wishing my sister a year of gentle mornings, fearless dreams, and laughter that echoes down the hallway.',
    cardStyle: 'emerald-magic',
    tiltDeg: 1.2,
  },
  {
    id: 'sample-3',
    authorName: 'A Friend in Boston',
    wish: 'Here is to kindness given without expecting anything back—and peace for anyone carrying a heavy year.',
    cardStyle: 'winter-wishes',
    tiltDeg: -1,
  },
  {
    id: 'sample-4',
    authorName: 'Grandma Rose',
    wish: 'May the scent of cinnamon, pine needles, and old stories keep our family close no matter how far we travel.',
    cardStyle: 'christmas-red',
    tiltDeg: 1.6,
  },
  {
    id: 'sample-5',
    authorName: 'Sora K.',
    wish: 'Wishing for soft snow on Christmas Eve, hot cocoa with friends, and a fresh start full of hope.',
    cardStyle: 'snowflake-wishes',
    tiltDeg: -0.8,
  },
];
