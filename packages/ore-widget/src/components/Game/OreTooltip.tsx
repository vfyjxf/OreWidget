import React, { useState } from 'react';

export type OreItemRarity = 'common' | 'uncommon' | 'rare' | 'epic';
export type OreTooltipVariant = 'ore' | 'classic';
export type OreTooltipPlacement = 'cursor' | 'top' | 'bottom';

export const RARITY_COLOR: Record<OreItemRarity, string> = {
  common: '#FFFFFF',
  uncommon: '#FFFF55',
  rare: '#55FFFF',
  epic: '#FF55FF',
};

export interface OreTooltipContent {
  title: string;
  rarity?: OreItemRarity;
  enchantments?: string[];
  stats?: string[];
  lore?: string[];
}

export interface OreItemTooltipCardProps extends OreTooltipContent {
  /** 'ore' = Official Bedrock OreUI matte charcoal notched box; 'classic' = Minecraft vertical purple-gradient notched box */
  variant?: OreTooltipVariant;
  maxWidth?: number;
  style?: React.CSSProperties;
  className?: string;
}

function renderStructuredBody({ title, rarity = 'common', enchantments, stats, lore }: OreTooltipContent) {
  return (
    <>
      <div
        style={{
          fontWeight: 700,
          fontSize: 13,
          color: RARITY_COLOR[rarity],
          textShadow: '0 1px 0 rgba(0, 0, 0, 0.75)',
        }}
      >
        {title}
      </div>
      {enchantments && enchantments.length > 0 && (
        <div style={{ marginTop: 2 }}>
          {enchantments.map((line, i) => (
            <div key={i} style={{ color: '#B4B4D8', fontSize: 12 }}>
              {line}
            </div>
          ))}
        </div>
      )}
      {stats && stats.length > 0 && (
        <div style={{ marginTop: 5 }}>
          {stats.map((line, i) => (
            <div key={i} style={{ color: '#55FF55', fontSize: 12 }}>
              {line}
            </div>
          ))}
        </div>
      )}
      {lore && lore.length > 0 && (
        <div style={{ marginTop: 5 }}>
          {lore.map((line, i) => (
            <div key={i} style={{ color: '#9EA2AB', fontSize: 11.5 }}>
              {line}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

/**
 * Pixel-notched OreUI / Classic Minecraft Tooltip surface.
 * Snug fit-content box with authentic 2px notched pixel corners (`Ore UI - "Tooltip".png`).
 */
export function OreItemTooltipCard({
  variant = 'ore',
  maxWidth,
  style,
  className,
  ...content
}: OreItemTooltipCardProps) {
  const mergedStyle = maxWidth !== undefined ? { maxWidth, ...style } : style;
  return (
    <div
      className={`ore-notched ore-tooltip-surface ore-tooltip-surface--${variant}${className ? ` ${className}` : ''}`}
      style={mergedStyle}
    >
      {variant === 'classic' ? (
        <div className="ore-tooltip-surface__rim">
          <div className="ore-tooltip-surface__inner">{renderStructuredBody(content)}</div>
        </div>
      ) : (
        <div className="ore-tooltip-surface__inner">{renderStructuredBody(content)}</div>
      )}
    </div>
  );
}

export interface OreTooltipProps {
  content: OreTooltipContent | React.ReactNode | null;
  /** 'ore' (Bedrock OreUI matte charcoal notched box) or 'classic' (Minecraft purple-gradient notched box) */
  variant?: OreTooltipVariant;
  /** 'cursor' tracks pointer (best for inventory slots); 'top' / 'bottom' anchors with pixel caret (best for buttons) */
  placement?: OreTooltipPlacement;
  /** Max width in px before wrapping tooltip body (default 280) */
  maxWidth?: number;
  children: React.ReactElement<React.HTMLAttributes<HTMLElement>>;
}

/**
 * Official OreUI pixel-notched floating tooltip (supports both cursor-following item tooltips
 * and anchored UI control tooltips with pixel carets).
 */
export function OreTooltip({
  content,
  variant = 'ore',
  placement = 'cursor',
  maxWidth,
  children,
}: OreTooltipProps) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [open, setOpen] = useState(false);

  if (!content) return children;

  const isStructured =
    typeof content === 'object' &&
    content !== null &&
    !React.isValidElement(content) &&
    'title' in content;

  const innerBody = isStructured
    ? renderStructuredBody(content as OreTooltipContent)
    : (content as React.ReactNode);

  const box = (
    <div
      className={`ore-notched ore-tooltip-surface ore-tooltip-surface--${variant}`}
      style={maxWidth !== undefined ? { maxWidth } : undefined}
    >
      {variant === 'classic' ? (
        <div className="ore-tooltip-surface__rim">
          <div className="ore-tooltip-surface__inner">{innerBody}</div>
        </div>
      ) : (
        <div className="ore-tooltip-surface__inner">{innerBody}</div>
      )}
    </div>
  );

  if (placement !== 'cursor') {
    const child = React.cloneElement(children, {
      onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
        setOpen(true);
        children.props.onMouseEnter?.(e);
      },
      onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
        setOpen(false);
        children.props.onMouseLeave?.(e);
      },
      onFocus: (e: React.FocusEvent<HTMLElement>) => {
        setOpen(true);
        children.props.onFocus?.(e);
      },
      onBlur: (e: React.FocusEvent<HTMLElement>) => {
        setOpen(false);
        children.props.onBlur?.(e);
      },
    });

    return (
      <span className="ore-tooltip-anchor">
        {child}
        {open && (
          <span role="tooltip" className={`ore-tooltip-popover ore-tooltip-popover--${placement}`}>
            {box}
            <span className="ore-tooltip-caret" aria-hidden="true" />
          </span>
        )}
      </span>
    );
  }

  const child = React.cloneElement(children, {
    onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
      setPos({ x: e.clientX, y: e.clientY });
      children.props.onMouseEnter?.(e);
    },
    onMouseMove: (e: React.MouseEvent<HTMLElement>) => {
      setPos({ x: e.clientX, y: e.clientY });
      children.props.onMouseMove?.(e);
    },
    onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
      setPos(null);
      children.props.onMouseLeave?.(e);
    },
  });

  const vw = typeof window !== 'undefined' ? window.innerWidth : 1200;
  const boundW = Math.max(180, maxWidth ?? 280);
  const left = pos ? Math.max(8, Math.min(pos.x + 14, vw - boundW - 12)) : 0;
  const top = pos ? Math.max(12, pos.y - 10) : 0;

  return (
    <>
      {child}
      {pos && (
        <div role="tooltip" className="ore-tooltip-floating" style={{ left, top }}>
          {box}
        </div>
      )}
    </>
  );
}
