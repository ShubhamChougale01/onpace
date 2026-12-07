import { useEffect, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BACKGROUNDS, type BackgroundScheme } from './glass.config';

export interface GradientBackgroundProps {
  scheme?: BackgroundScheme;
}

/** Fixed atmosphere layer: slow multi-stop gradient plus blurred orbs for the glass to refract. */
export function GradientBackground({ scheme = 'daylight' }: GradientBackgroundProps) {
  const reduce = useReducedMotion();
  const cfg = BACKGROUNDS[scheme];

  // panels pick up ambient colour in their shadows
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--glow-a', cfg.glowA);
    root.style.setProperty('--glow-b', cfg.glowB);
  }, [cfg]);

  const vars = {
    '--bg-1': cfg.stops[0],
    '--bg-2': cfg.stops[1],
    '--bg-3': cfg.stops[2],
  } as CSSProperties;

  return (
    <div className="gradient-bg" aria-hidden="true" style={vars}>
      {cfg.orbs.map((o) => (
        <motion.span
          key={o.color}
          className="orb"
          style={{
            width: o.size,
            height: o.size,
            left: o.left,
            top: o.top,
            background: `radial-gradient(circle at 35% 35%, ${o.color}, transparent 70%)`,
            filter: `blur(${o.blur}px)`,
          }}
          animate={reduce ? undefined : { x: [0, o.dx, 0], y: [0, o.dy, 0] }}
          transition={{ duration: o.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}
