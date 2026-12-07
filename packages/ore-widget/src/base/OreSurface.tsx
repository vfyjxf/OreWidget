import React, { forwardRef } from 'react';
import type { OreHoverStyle } from '../theme/types';

export type OreSurfaceVariant =
  | 'window'
  | 'panel'
  | 'elevated'
  | 'header'
  | 'footer'
  | 'well'
  | 'toolbar'
  | 'card';

export type OrePadding = 'none' | 'xs' | 'sm' | 'md' | 'lg';

const PADDING_MAP: Record<OrePadding, string> = {
  none: '0px',
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
};

export interface OreSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: OreSurfaceVariant;
  padding?: OrePadding;
  interactive?: boolean;
  selected?: boolean;
  hoverStyle?: OreHoverStyle;
}

/**
 * L1 Base Primitive: OreSurface
 * Structural OreUI container applying authentic 2px outer frames, 2px top highlight strips,
 * 4px bottom shadow ledges, or clean 2px top-cast recessed wells.
 */
export const OreSurface = forwardRef<HTMLDivElement, OreSurfaceProps>(function OreSurface(
  {
    variant = 'panel',
    padding = 'none',
    interactive = false,
    selected = false,
    hoverStyle,
    className,
    style,
    children,
    ...rest
  },
  ref
) {
  const classes = [
    'ore-surface',
    `ore-surface--${variant}`,
    interactive ? 'ore-surface--interactive' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={ref}
      className={classes}
      data-selected={selected ? 'true' : undefined}
      data-ore-hover={hoverStyle}
      style={{ padding: PADDING_MAP[padding], ...style }}
      {...rest}
    >
      {children}
    </div>
  );
});
