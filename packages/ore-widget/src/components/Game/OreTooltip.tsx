import React, { useState } from 'react';

export type OreItemRarity = 'common' | 'uncommon' | 'rare' | 'epic';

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

export function OreItemTooltipCard({
  title,
  rarity = 'common',
  enchantments,
  stats,
  lore,
  style,
  className,
}: OreTooltipContent & { style?: React.CSSProperties; className?: string }) {
  return (
    <div
      className={className}
      style={{
        padding: '8px 10px',
        background: 'var(--ore-tooltip-bg)',
        color: 'var(--ore-tooltip-text)',
        border: '2px solid var(--ore-tooltip-border-outer)',
        boxShadow: 'inset 0 0 0 2px var(--ore-tooltip-border-inner), 0 4px 0 rgba(0,0,0,0.4)',
        fontSize: 12.5,
        lineHeight: 1.38,
        ...style,
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 13.5, color: RARITY_COLOR[rarity] }}>{title}</div>
      {enchantments?.map((line, i) => (
        <div key={i} style={{ color: '#B49CFF', fontSize: 12 }}>
          {line}
        </div>
      ))}
      {stats?.map((line, i) => (
        <div key={i} style={{ color: '#55FF55', fontSize: 12, marginTop: i === 0 ? 4 : 0 }}>
          {line}
        </div>
      ))}
      {lore?.map((line, i) => (
        <div key={i} style={{ color: '#A8A8B3', fontSize: 11.5, marginTop: i === 0 ? 4 : 0 }}>
          {line}
        </div>
      ))}
    </div>
  );
}

export interface OreTooltipProps {
  content: OreTooltipContent | React.ReactNode | null;
  children: React.ReactElement<React.HTMLAttributes<HTMLElement>>;
}

/**
 * Floating cursor-following Minecraft double-bordered purple tooltip.
 */
export function OreTooltip({ content, children }: OreTooltipProps) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  if (!content) return children;

  const isStructured =
    typeof content === 'object' &&
    content !== null &&
    !React.isValidElement(content) &&
    'title' in content;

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
  const left = pos ? Math.min(pos.x + 14, vw - 260) : 0;
  const top = pos ? Math.max(12, pos.y - 12) : 0;

  return (
    <>
      {child}
      {pos && (
        <div role="tooltip" className="ore-tooltip-box" style={{ left, top }}>
          {isStructured ? (
            <>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 13.5,
                  color: RARITY_COLOR[(content as OreTooltipContent).rarity ?? 'common'],
                }}
              >
                {(content as OreTooltipContent).title}
              </div>
              {(content as OreTooltipContent).enchantments?.map((e, i) => (
                <div key={i} style={{ color: '#B49CFF', fontSize: 12 }}>
                  {e}
                </div>
              ))}
              {(content as OreTooltipContent).stats?.map((s, i) => (
                <div key={i} style={{ color: '#55FF55', fontSize: 12, marginTop: i === 0 ? 4 : 0 }}>
                  {s}
                </div>
              ))}
              {(content as OreTooltipContent).lore?.map((l, i) => (
                <div key={i} style={{ color: '#A8A8B3', fontSize: 11.5, marginTop: i === 0 ? 4 : 0 }}>
                  {l}
                </div>
              ))}
            </>
          ) : (
            (content as React.ReactNode)
          )}
        </div>
      )}
    </>
  );
}
