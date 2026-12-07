import type { CSSProperties } from 'react';

/**
 * Light-mode glass system. Panels are translucent white over a pastel daylight canvas.
 *
 *  light  = layer 1  quiet surfaces (footer, secondary blocks): most transparent
 *  medium = layer 2  primary panels, the default: rgba(255,255,255,0.58)
 *  heavy  = layer 3  elevated or selected elements: most opaque, brightest edge
 *
 * Text is always dark ink (#0F172A headings, #475569 body), so the only job of the glass
 * is to stay light enough behind it. Contrast is verified in DESIGN.md.
 */
export type GlassVariant = 'light' | 'medium' | 'heavy';

export interface GlassTier {
  blur: number; // px, desktop
  blurMobile: number; // px, phones
  fill: number; // white alpha, desktop
  fillMobile: number; // white alpha, phones (denser, since blur is lighter)
  border: number; // 1px white edge alpha
  highlight: number; // top specular highlight alpha
  radius: number; // px
}

export const GLASS: Record<GlassVariant, GlassTier> = {
  light: { blur: 18, blurMobile: 10, fill: 0.42, fillMobile: 0.6, border: 0.7, highlight: 0.8, radius: 24 },
  medium: { blur: 18, blurMobile: 10, fill: 0.58, fillMobile: 0.72, border: 0.8, highlight: 0.95, radius: 24 },
  heavy: { blur: 22, blurMobile: 12, fill: 0.74, fillMobile: 0.84, border: 0.9, highlight: 1, radius: 20 },
};

export const INK = '#0F172A';
export const INK_MUTED = '#475569';
/** Primary CTA colour. White text on it is 5.7:1. */
export const ACCENT = '#1F5FD6';

export function glassVars(variant: GlassVariant): CSSProperties {
  const t = GLASS[variant];
  return {
    '--glass-blur': `${t.blur}px`,
    '--glass-blur-m': `${t.blurMobile}px`,
    '--glass-fill': t.fill,
    '--glass-fill-m': t.fillMobile,
    '--glass-border': t.border,
    '--glass-highlight': t.highlight,
    '--glass-radius': `${t.radius}px`,
  } as CSSProperties;
}

export type BackgroundScheme = 'daylight' | 'meadow';

export interface Orb {
  color: string;
  size: number; // 240 to 520 px
  blur: number; // 90 to 120 px
  left: string;
  top: string;
  dx: number;
  dy: number;
  duration: number;
}

export interface BackgroundConfig {
  stops: string[];
  glowA: string;
  glowB: string;
  orbs: Orb[];
}

/** Canvas runs #F6F8FC to #EEF3FA. Orbs are low-saturation sky, mint and peach. */
export const BACKGROUNDS: Record<BackgroundScheme, BackgroundConfig> = {
  daylight: {
    stops: ['#F6F8FC', '#EEF3FA', '#F6F8FC'],
    glowA: 'rgba(96, 140, 210, 0.22)',
    glowB: 'rgba(110, 190, 170, 0.18)',
    orbs: [
      { color: '#A9D8F5', size: 480, blur: 110, left: '-6%', top: '2%', dx: 50, dy: 40, duration: 24 },
      { color: '#A8E6CF', size: 400, blur: 100, left: '64%', top: '14%', dx: -50, dy: 50, duration: 28 },
      { color: '#FFCBA8', size: 440, blur: 120, left: '30%', top: '58%', dx: 60, dy: -40, duration: 32 },
    ],
  },
  meadow: {
    stops: ['#F6F8FC', '#EEF3FA', '#F6F8FC'],
    glowA: 'rgba(110, 190, 170, 0.22)',
    glowB: 'rgba(250, 170, 130, 0.18)',
    orbs: [
      { color: '#A8E6CF', size: 480, blur: 110, left: '-6%', top: '4%', dx: 50, dy: 40, duration: 24 },
      { color: '#FFCBA8', size: 400, blur: 100, left: '62%', top: '10%', dx: -50, dy: 50, duration: 28 },
      { color: '#A9D8F5', size: 440, blur: 120, left: '28%', top: '60%', dx: 60, dy: -40, duration: 32 },
    ],
  },
};
