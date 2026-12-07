import React from 'react';

export interface OreStackProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: 'row' | 'column';
  /** Gap in pixels (snapped to 2px multiples for pixel alignment) */
  gap?: number;
  align?: React.CSSProperties['alignItems'];
  justify?: React.CSSProperties['justifyContent'];
  wrap?: boolean;
}

/**
 * L1 Base Primitive: OreStack
 * Pixel-aligned flex stack for clean OreUI composition.
 */
export function OreStack({
  direction = 'column',
  gap = 8,
  align,
  justify,
  wrap = false,
  style,
  children,
  ...rest
}: OreStackProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: direction,
        gap: `${gap}px`,
        alignItems: align,
        justifyContent: justify,
        flexWrap: wrap ? 'wrap' : undefined,
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

export interface OreGridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: number | 'auto-fill';
  minColumnWidth?: number;
  gap?: number;
  /** Fixed pixel-cell grid mode (ideal for Inventory / Crafting / Hotbar grids) */
  cellSize?: number;
}

/**
 * L1 Base Primitive: OreGrid
 * Responsive grid OR fixed-cell pixel grid for inventories, crafting matrices, and card galleries.
 */
export function OreGrid({
  columns = 3,
  minColumnWidth = 220,
  gap = 8,
  cellSize,
  style,
  children,
  ...rest
}: OreGridProps) {
  const gridTemplateColumns =
    cellSize && typeof columns === 'number'
      ? `repeat(${columns}, ${cellSize}px)`
      : columns === 'auto-fill'
        ? `repeat(auto-fill, minmax(${minColumnWidth}px, 1fr))`
        : `repeat(${columns}, minmax(0, 1fr))`;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns,
        gap: `${gap}px`,
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

export interface OreJoinedProps extends React.HTMLAttributes<HTMLDivElement> {
  fullWidth?: boolean;
}

/**
 * L1 Base Primitive: OreJoined
 * Collapses adjacent 2px outer borders cleanly (-2px overlap) so OreBricks, OreSwitches,
 * and icon badges fuse into seamless compound OreUI controls.
 */
export function OreJoined({ fullWidth = false, className, style, children, ...rest }: OreJoinedProps) {
  return (
    <div
      className={`ore-joined${className ? ` ${className}` : ''}`}
      style={{ display: fullWidth ? 'flex' : 'inline-flex', width: fullWidth ? '100%' : undefined, ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}

export interface OreDividerProps extends React.HTMLAttributes<HTMLDivElement> {
  strong?: boolean;
  label?: string;
}

/**
 * L1 Base Primitive: OreDivider
 * Crisp 1px interior hairline or 2px strong structural separator.
 */
export function OreDivider({ strong = false, label, className, ...rest }: OreDividerProps) {
  return (
    <div
      role="separator"
      className={`ore-divider${strong ? ' ore-divider--strong' : ''}${className ? ` ${className}` : ''}`}
      {...rest}
    >
      <span className="ore-divider__line" />
      {label && <span className="ore-divider__label">{label}</span>}
      {label && <span className="ore-divider__line" />}
    </div>
  );
}
