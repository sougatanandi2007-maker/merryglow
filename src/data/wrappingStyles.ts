import { WrappingStyle, WrappingStyleId } from '../types/gift';

export const WRAPPING_STYLES: WrappingStyle[] = [
  {
    id: 'classic-red',
    name: 'Classic Christmas Red',
    tagline: 'Velvet crimson with warm satin gold',
    boxBase: '#991B1B',
    boxHighlight: '#DC2626',
    boxShadow: '#5C0D0D',
    lidColor: '#B91C1C',
    ribbonMain: '#F3C871',
    ribbonHighlight: '#FAE5A5',
    glowRgba: 'rgba(220, 38, 38, 0.45)',
    pattern: 'dots',
  },
  {
    id: 'golden-celebration',
    name: 'Golden Celebration',
    tagline: 'Champagne gold foil with ivory silk',
    boxBase: '#B08B22',
    boxHighlight: '#F3C871',
    boxShadow: '#6E530E',
    lidColor: '#D4AF37',
    ribbonMain: '#FDF8EE',
    ribbonHighlight: '#FFFFFF',
    glowRgba: 'rgba(243, 200, 113, 0.5)',
    pattern: 'stars',
  },
  {
    id: 'emerald-magic',
    name: 'Emerald Magic',
    tagline: 'Deep forest emerald with antique gold',
    boxBase: '#0F4D39',
    boxHighlight: '#1B6E52',
    boxShadow: '#07291E',
    lidColor: '#145E46',
    ribbonMain: '#F3C871',
    ribbonHighlight: '#FCE9B0',
    glowRgba: 'rgba(27, 110, 82, 0.5)',
    pattern: 'foil',
  },
  {
    id: 'snowflake-silver',
    name: 'Snowflake Silver',
    tagline: 'Frosty winter silver with icy sapphire',
    boxBase: '#475569',
    boxHighlight: '#94A3B8',
    boxShadow: '#1E293B',
    lidColor: '#64748B',
    ribbonMain: '#E0F2FE',
    ribbonHighlight: '#FFFFFF',
    glowRgba: 'rgba(148, 163, 184, 0.45)',
    pattern: 'snowflakes',
  },
  {
    id: 'candy-cane',
    name: 'Candy Cane',
    tagline: 'Peppermint stripes with festive scarlet',
    boxBase: '#F8FAFC',
    boxHighlight: '#FFFFFF',
    boxShadow: '#CBD5E1',
    lidColor: '#F1F5F9',
    ribbonMain: '#DC2626',
    ribbonHighlight: '#F87171',
    glowRgba: 'rgba(248, 113, 113, 0.4)',
    pattern: 'stripes',
  },
];

export const WRAPPING_STYLE_MAP: Record<WrappingStyleId, WrappingStyle> =
  WRAPPING_STYLES.reduce(
    (acc, style) => {
      acc[style.id] = style;
      return acc;
    },
    {} as Record<WrappingStyleId, WrappingStyle>
  );

export function isValidWrappingStyle(value: unknown): value is WrappingStyleId {
  return typeof value === 'string' && value in WRAPPING_STYLE_MAP;
}
