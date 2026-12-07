import React, { forwardRef } from 'react';
import type { OreHoverStyle } from '../theme/types';

export type OreBrickTone = 'neutral' | 'primary' | 'accent' | 'realms' | 'gold' | 'danger' | 'stone' | 'ghost';
export type OreBrickSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'hero';
export type OreBrickLipSize = 'none' | 'sm' | 'md' | 'lg';

export interface OreBrickProps extends React.HTMLAttributes<HTMLElement> {
  /** Semantic OreUI material tone */
  tone?: OreBrickTone;
  /** Brick sizing preset */
  size?: OreBrickSize;
  /** 3D bottom lip extrusion height (auto-derived from size if omitted) */
  lip?: OreBrickLipSize;
  /** Square icon-sized cap */
  iconOnly?: boolean;
  /** Stretch to fill parent width */
  fullWidth?: boolean;
  /** Enables hover & mechanical press states */
  interactive?: boolean;
  /** Selected / active frame highlight */
  selected?: boolean;
  /** Force pressed state visually */
  pressed?: boolean;
  /** Disabled visual & pointer state */
  disabled?: boolean;
  /** Optional 2px LED indicator embedded in the bottom lip (true uses theme LED color, or pass custom CSS color) */
  led?: boolean | string;
  /** Override theme-level hover strategy (H1 lift / H2 contour / H3 thumb / H4 semantic) */
  hoverStyle?: OreHoverStyle;
  /** Force a hover highlight preview state (great for docs & visual spec matrices) */
  forceHover?: OreHoverStyle;
  /** Underlying element tag */
  as?: 'button' | 'div' | 'span' | 'a';
  type?: 'button' | 'submit' | 'reset';
  href?: string;
  capClassName?: string;
  capStyle?: React.CSSProperties;
  lipClassName?: string;
  children?: React.ReactNode;
}

const DEFAULT_LIP_BY_SIZE: Record<OreBrickSize, OreBrickLipSize> = {
  xs: 'sm',
  sm: 'sm',
  md: 'md',
  lg: 'md',
  xl: 'lg',
  hero: 'lg',
};

/**
 * L1 Base Primitive: OreBrick
 * The core OreUI 3D pixel block — unified 2px outer frame wrapping a full 4-sided 2px
 * bright inner rim cap and a two-tone 4+2px extruded bottom lip.
 */
export const OreBrick = forwardRef<HTMLElement, OreBrickProps>(function OreBrick(
  {
    tone = 'neutral',
    size = 'md',
    lip,
    iconOnly = false,
    fullWidth = false,
    interactive = false,
    selected = false,
    pressed = false,
    disabled = false,
    led = false,
    hoverStyle,
    forceHover,
    as = 'div',
    type,
    href,
    capClassName,
    capStyle,
    lipClassName,
    className,
    children,
    ...rest
  },
  ref
) {
  const resolvedLip: OreBrickLipSize = tone === 'ghost' ? 'none' : (lip ?? DEFAULT_LIP_BY_SIZE[size]);

  const classes = [
    'ore-brick',
    `ore-brick--${tone}`,
    `ore-brick--${size}`,
    `ore-brick--lip-${resolvedLip}`,
    iconOnly ? 'ore-brick--icon' : '',
    fullWidth ? 'ore-brick--full' : '',
    interactive ? 'ore-brick--interactive' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  const Tag = as as React.ElementType;

  return (
    <Tag
      ref={ref}
      className={classes}
      type={as === 'button' ? (type ?? 'button') : undefined}
      href={as === 'a' ? href : undefined}
      disabled={as === 'button' ? disabled : undefined}
      aria-disabled={disabled || undefined}
      data-selected={selected ? 'true' : undefined}
      data-pressed={pressed ? 'true' : undefined}
      data-ore-hover={hoverStyle}
      data-force-hover={forceHover}
      {...rest}
    >
      <span className={`ore-brick__cap${capClassName ? ` ${capClassName}` : ''}`} style={capStyle}>
        {children}
      </span>
      {resolvedLip !== 'none' && (
        <span className={`ore-brick__lip${lipClassName ? ` ${lipClassName}` : ''}`} aria-hidden="true">
          {led && (
            <span
              className="ore-brick__led"
              style={typeof led === 'string' ? { background: led } : undefined}
            />
          )}
        </span>
      )}
    </Tag>
  );
});
