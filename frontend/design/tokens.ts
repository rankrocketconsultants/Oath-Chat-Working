export type Palette = {
  bg: string; surface: string; surfaceElevated: string; glass: string; hairline: string;
  textPrimary: string; textSecondary: string; textTertiary: string;
  accent: string; accentPressed: string; accentGlow: string; onAccent: string; pillBg: string;
};

export const Light: Palette = {
  bg:'#FAFAFB', surface:'#FFFFFF', surfaceElevated:'#F3F4F6',
  glass:'rgba(0,0,0,0.04)', hairline:'rgba(0,0,0,0.08)',
  textPrimary:'#111111', textSecondary:'#4B4F56', textTertiary:'#8B9096',
  accent:'#00C896', accentPressed:'#00B284', accentGlow:'rgba(0,200,150,0.10)',
  onAccent:'#FFFFFF', pillBg:'rgba(0,200,150,0.18)'
};

export const Dark: Palette = {
  bg:'#0B0D0E', surface:'#111315', surfaceElevated:'#14171A',
  glass:'rgba(255,255,255,0.06)', hairline:'rgba(255,255,255,0.08)',
  textPrimary:'#ECEDEE', textSecondary:'#A6ACB0', textTertiary:'#777E83',
  accent:'#00C896', accentPressed:'#00B284', accentGlow:'rgba(0,200,150,0.14)',
  onAccent:'#00150F', pillBg:'rgba(0,200,150,0.18)'
};

export const Layout = {
  radius: { sm: 10, md: 14, lg: 18, xl: 24, pill: 999 },
  spacing: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 28, xxxl: 32 },
  // subtle elevation guidance used by components
  shadow: { color: 'rgba(0,0,0,0.08)', offsetY: 2, blur: 16, elevation: 3 }
} as const;

export const Type = { h1: 34, h2: 22, body: 16, sub: 14, tiny: 12 } as const;