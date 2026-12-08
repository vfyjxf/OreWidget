import React from 'react';

export type OreItemTileTier =
  | 'none'
  | 'vanilla'
  | 'common'
  | 'uncommon'
  | 'rare'
  | 'epic'
  | 'legendary'
  | 'machine';

export interface OreItemTileProps {
  /** Image asset URL (optional; renders deterministic fallback monogram or children when omitted) */
  src?: string;
  alt?: string;
  /** Fallback text used to derive a monogram when src and children are omitted */
  fallbackLabel?: string;
  /** Deterministic color seed for fallback monogram background */
  seed?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Native pixel dimension of a 2D sprite (used to decide integer-multiple crisp vs smooth scaling) */
  nativeSize?: number;
  /** True for high-res 3D rendered item/block models (uses smooth filtering and scales with container size) */
  isModel?: boolean;
  /** Semantic rarity tier expressed as a centered bottom indicator strip */
  tier?: OreItemTileTier;
  /** Optional quality/enchantment overlay image rendered atop the icon */
  overlaySrc?: string;
  /** Omit outer recessed slot frame and render the sprite directly (for compact lists, selects, and sidebars) */
  frameless?: boolean;
  tone?: 'auto' | 'gold' | 'neutral';
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

const PIXEL_ITEM_PX: Record<NonNullable<OreItemTileProps['size']>, number> = {
  xs: 32,
  sm: 32,
  md: 32,
  lg: 32,
};

const MODEL_ITEM_PX: Record<NonNullable<OreItemTileProps['size']>, number> = {
  xs: 32,
  sm: 32,
  md: 36,
  lg: 44,
};

const FALLBACK_PALETTES = [
  { face: '#3a5f3b', rim: '#5e9660', text: '#ffffff' },
  { face: '#375875', rim: '#5b88b0', text: '#ffffff' },
  { face: '#6d4b37', rim: '#9c7054', text: '#ffffff' },
  { face: '#5b4278', rim: '#8767ad', text: '#ffffff' },
  { face: '#755c2b', rim: '#ad8945', text: '#ffffff' },
  { face: '#346662', rim: '#529994', text: '#ffffff' },
] as const;

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

function monogramOf(label: string): string {
  const trimmed = label.trim();
  if (!trimmed) return '?';
  return Array.from(trimmed)[0]?.toUpperCase() ?? '?';
}

/**
 * Display-only Minecraft item/model tile.
 * Preserves crisp 1x integer-multiple rendering for 2D pixel sprites while allowing smooth scaling
 * for high-resolution 3D rendered models, with optional rarity bottom strip and quality overlays.
 */
export function OreItemTile({
  src,
  alt = '',
  fallbackLabel = '',
  seed,
  size = 'md',
  nativeSize = 32,
  isModel = false,
  tier = 'none',
  overlaySrc,
  frameless = false,
  tone = 'auto',
  className,
  style,
  children,
}: OreItemTileProps) {
  const imgPx = isModel ? MODEL_ITEM_PX[size] : PIXEL_ITEM_PX[size];

  if (children) {
    const palette =
      tone === 'gold'
        ? { face: 'var(--ore-b-gold-face)', rim: 'var(--ore-b-gold-rim)', text: 'var(--ore-b-gold-text)' }
        : tone === 'neutral'
          ? { face: 'var(--ore-b-neutral-face)', rim: 'var(--ore-b-neutral-rim)', text: 'var(--ore-b-neutral-text)' }
          : FALLBACK_PALETTES[hashString(seed || fallbackLabel || alt) % FALLBACK_PALETTES.length]!;
    return (
      <span
        className={`ore-item-tile ore-item-tile--${size}${className ? ` ${className}` : ''}`}
        style={{
          background: palette.face,
          color: palette.text,
          boxShadow: `inset 2px 2px 0 ${palette.rim}, inset -2px -2px 0 rgba(0, 0, 0, 0.28)`,
          ...style,
        }}
        aria-hidden="true"
      >
        {children}
      </span>
    );
  }

  if (src) {
    const safeNative = Math.max(1, nativeSize);
    const crisp = !isModel && imgPx >= safeNative && imgPx % safeNative === 0;
    const overlayCrisp = imgPx % 32 === 0;

    if (frameless) {
      return (
        <span
          className={`ore-item-tile ore-item-tile--frameless${className ? ` ${className}` : ''}`}
          style={{ width: imgPx, height: imgPx, ...style }}
          aria-hidden="true"
        >
          <img
            src={src}
            alt={alt}
            width={imgPx}
            height={imgPx}
            loading="lazy"
            draggable={false}
            className={`${crisp ? 'ore-pixel-crisp' : 'ore-pixel-smooth'} ore-item-tile__img`}
            style={{ width: imgPx, height: imgPx }}
          />
          {overlaySrc && (
            <img
              src={overlaySrc}
              alt=""
              width={imgPx}
              height={imgPx}
              draggable={false}
              className={`${overlayCrisp ? 'ore-pixel-crisp' : 'ore-pixel-smooth'} ore-item-tile__overlay`}
              style={{ width: imgPx, height: imgPx }}
            />
          )}
        </span>
      );
    }

    return (
      <span
        className={[
          'ore-item-tile',
          'ore-item-tile--asset',
          `ore-item-tile--${size}`,
          tier !== 'none' ? `ore-item-tile--tier-${tier}` : '',
          className ?? '',
        ]
          .filter(Boolean)
          .join(' ')}
        style={style}
        aria-hidden="true"
      >
        <img
          src={src}
          alt={alt}
          width={imgPx}
          height={imgPx}
          loading="lazy"
          draggable={false}
          className={`${crisp ? 'ore-pixel-crisp' : 'ore-pixel-smooth'} ore-item-tile__img`}
          style={{ width: imgPx, height: imgPx }}
        />
        {overlaySrc && (
          <img
            src={overlaySrc}
            alt=""
            width={imgPx}
            height={imgPx}
            draggable={false}
            className={`${overlayCrisp ? 'ore-pixel-crisp' : 'ore-pixel-smooth'} ore-item-tile__overlay`}
            style={{ width: imgPx, height: imgPx }}
          />
        )}
      </span>
    );
  }

  const palette =
    tone === 'gold'
      ? { face: 'var(--ore-b-gold-face)', rim: 'var(--ore-b-gold-rim)', text: 'var(--ore-b-gold-text)' }
      : tone === 'neutral'
        ? { face: 'var(--ore-b-neutral-face)', rim: 'var(--ore-b-neutral-rim)', text: 'var(--ore-b-neutral-text)' }
        : FALLBACK_PALETTES[hashString(seed || fallbackLabel || alt) % FALLBACK_PALETTES.length]!;

  return (
    <span
      className={`ore-item-tile ore-item-tile--${size}${className ? ` ${className}` : ''}`}
      style={{
        background: palette.face,
        color: palette.text,
        boxShadow: `inset 2px 2px 0 ${palette.rim}, inset -2px -2px 0 rgba(0, 0, 0, 0.28)`,
        ...style,
      }}
      aria-hidden="true"
    >
      {monogramOf(fallbackLabel || alt)}
    </span>
  );
}
