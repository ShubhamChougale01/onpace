import type { CSSProperties } from 'react';

/**
 * Central glass material system. Every panel in the kit reads these values,
 * so a change here restyles the whole interface.
 *
 *  light  = layer 1  background-level glass: strongest blur, lowest fill
 *  medium = layer 2  primary content panels: the default
 *  heavy  = layer 3  elevated elements (tooltips, recommended plan): lowest blur, highest fill and edge light
 *
 * `tint` is a dark navy layer under the white `fill`. It keeps text above 4.5:1 even where the
 * panel sits over the brightest part of the gradient (see DESIGN.md, "Readability strategy").
 */
export type GlassVariant = 'light' | 'medium' | 'heavy';

export interface GlassTier {
  /** backdrop blur in px on desktop / mobile */
  blur: number;
  blurMobile: number;
  /** white fill alpha (the "frost") */
  fill: number;
  /** navy tint alpha desktop / mobile (mobile is denser because blur is lighter) */
  tint: number;
  tintMobile: number;
  /** 1px edge alpha, and top-edge highlight alpha */
  border: number;
  highlight: number;
  /** corner radius in px */
  radius: number;
}

export const GLASS: Record<GlassVariant, GlassTier> = {
  light: { blur: 24, blurMobile: 12, fill: 0.08, tint: 0.6, tintMobile: 0.66, border: 0.18, highlight: 0.2, radius: 24 },
  medium: { blur: 20, blurMobile: 10, fill: 0.1, tint: 0.6, tintMobile: 0.66, border: 0.26, highlight: 0.28, radius: 24 },
  heavy: { blur: 14, blurMobile: 8, fill: 0.14, tint: 0.66, tintMobile: 0.72, border: 0.35, highlight: 0.4, radius: 20 },
};

/** RGB triplet of the tint colour, used as rgba(var(--g-tint), alpha). */
export const GLASS_TINT_RGB = '7, 10, 36';

/** Accent pulled from the gradient's teal stop, used for buttons, focus and active states. */
export const ACCENT = '#34E0C0';
export const ACCENT_INK = '#04201B';

export function glassVars(variant: GlassVariant): CSSProperties {
  const t = GLASS[variant];
  return {
    '--glass-blur': `${t.blur}px`,
    '--glass-blur-m': `${t.blurMobile}px`,
    '--glass-fill': t.fill,
    '--glass-tint': t.tint,
    '--glass-tint-m': t.tintMobile,
    '--glass-border': t.border,
    '--glass-highlight': t.highlight,
    '--glass-radius': `${t.radius}px`,
  } as CSSProperties;
}

export type BackgroundScheme = 'ocean' | 'sunset';

export interface Orb {
  color: string;
  size: number; // px, 200 to 500
  blur: number; // px, 80 to 120
  left: string;
  top: string;
  dx: number;
  dy: number;
  duration: number;
}

export interface BackgroundConfig {
  stops: string[];
  glowA: string; // ambient shadow colours picked up by panels
  glowB: string;
  orbs: Orb[];
}

export const BACKGROUNDS: Record<BackgroundScheme, BackgroundConfig> = {
  ocean: {
    stops: ['#4A00E0', '#2196F3', '#00BFA5'],
    glowA: 'rgba(33, 150, 243, 0.38)',
    glowB: 'rgba(74, 0, 224, 0.45)',
    orbs: [
      { color: '#7C4DFF', size: 460, blur: 110, left: '-6%', top: '4%', dx: 60, dy: 40, duration: 22 },
      { color: '#00E5FF', size: 380, blur: 100, left: '62%', top: '18%', dx: -50, dy: 60, duration: 26 },
      { color: '#1DE9B6', size: 420, blur: 120, left: '28%', top: '62%', dx: 70, dy: -40, duration: 30 },
    ],
  },
  sunset: {
    stops: ['#FF6B6B', '#FFD93D', '#C850C0'],
    glowA: 'rgba(255, 107, 107, 0.38)',
    glowB: 'rgba(200, 80, 192, 0.45)',
    orbs: [
      { color: '#FF8A65', size: 440, blur: 110, left: '-4%', top: '8%', dx: 50, dy: 50, duration: 24 },
      { color: '#FFD93D', size: 360, blur: 100, left: '60%', top: '12%', dx: -60, dy: 50, duration: 28 },
      { color: '#E040FB', size: 420, blur: 120, left: '30%', top: '60%', dx: 60, dy: -50, duration: 32 },
    ],
  },
};
