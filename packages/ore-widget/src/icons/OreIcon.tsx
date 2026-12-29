import React from 'react';
import { glyphRects, resolveIcon, type OreGlyphIconName, type OreIconName } from './iconData';

export { ORE_BESPOKE_ICONS, type OreBespokePixelIconName } from './bespokeIcons';
export { ORE_PIXEL_ICON_ASSETS, type OreGlyphIconName, type OreIconName, type OrePixelIconAssetName } from './iconData';

export interface OreIconProps {
  name: OreIconName;
  /** Icon pixel size (defaults to 20px for crisp OreUI visibility) */
  size?: number;
  /** Dimmed/desaturated visual state (ideal for OFF state in compound OreSwitch badges) */
  dimmed?: boolean;
  className?: string;
  style?: React.CSSProperties;
  'aria-label'?: string;
}

/**
 * Authentic Minecraft Bedrock OreUI Icon component.
 * Renders official Mojang OreUI & HUD pixel-art PNG textures (`image-rendering: pixelated`)
 * for rich game icons, and crisp integer-pixel SVG glyphs for monochrome toolbar chrome.
 */
export function OreIcon({
  name,
  size = 20,
  dimmed = false,
  className,
  style,
  'aria-label': ariaLabel,
}: OreIconProps) {
  const { src: imgSrc, dimmed: aliasDimmed, monoWhite: isMonoWhite, pixelated: isPixelated } = resolveIcon(name, size);

  if (imgSrc) {
    const isDim = dimmed || aliasDimmed;
    return (
      <img
        src={imgSrc}
        alt={ariaLabel ?? ''}
        aria-hidden={ariaLabel ? undefined : true}
        width={size}
        height={size}
        draggable={false}
        className={[
          isPixelated ? 'ore-pixel-crisp' : 'ore-pixel-smooth',
          isMonoWhite ? 'ore-icon--mono-white' : '',
          className ?? '',
        ]
          .filter(Boolean)
          .join(' ')}
        style={{
          display: 'inline-block',
          width: size,
          height: size,
          objectFit: 'contain',
          flexShrink: 0,
          filter: isDim ? 'grayscale(0.8) brightness(0.84) contrast(0.92)' : undefined,
          ...style,
        }}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      className={`ore-pixel-crisp${className ? ` ${className}` : ''}`}
      style={{
        display: 'inline-block',
        flexShrink: 0,
        filter: dimmed ? 'grayscale(0.8) brightness(0.84)' : undefined,
        ...style,
      }}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
    >
      {glyphRects(name as OreGlyphIconName).map(([x, y, width, height, fill], i) => (
        <rect key={i} x={x} y={y} width={width} height={height} fill={fill} />
      ))}
    </svg>
  );
}
