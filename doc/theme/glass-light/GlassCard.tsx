import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { glassVars, type GlassVariant } from './glass.config';

export interface GlassCardProps extends HTMLAttributes<HTMLElement> {
  /** light = background layer, medium = primary panel, heavy = elevated */
  variant?: GlassVariant;
  /** thin gradient edge that catches the background light */
  luminous?: boolean;
  /** lift and brighten on hover */
  interactive?: boolean;
  as?: 'div' | 'section' | 'article' | 'aside' | 'header' | 'footer';
  children?: ReactNode;
}

export function GlassCard({
  variant = 'medium',
  luminous = true,
  interactive = false,
  as = 'div',
  className,
  style,
  children,
  ...rest
}: GlassCardProps) {
  const Tag = as;
  const merged: CSSProperties = { ...glassVars(variant), ...style };
  return (
    <Tag
      {...rest}
      className={['glass', className].filter(Boolean).join(' ')}
      data-variant={variant}
      data-luminous={luminous}
      data-interactive={interactive}
      style={merged}
    >
      {children}
    </Tag>
  );
}
