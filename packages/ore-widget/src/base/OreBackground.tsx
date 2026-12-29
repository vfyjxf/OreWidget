import React from 'react';
import { PATTERN_STYLES, type OreBackgroundPattern } from './patterns';
export type { OreBackgroundPattern } from './patterns';

export interface OreBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  pattern?: OreBackgroundPattern;
  /** Subtle dark edge vignette */
  vignette?: boolean;
  /** Optional darkening scrim (0..0.9) so foreground UI stays crisp */
  dim?: number;
  /** Animate drifting clouds when pattern="panorama" */
  animated?: boolean;
  children?: React.ReactNode;
}

/**
 * L1 Base Primitive: OreBackground
 * Zero-external-image procedural pixel textures & animated Minecraft panorama skybox.
 */
export function OreBackground({
  pattern = 'deepslate',
  vignette = true,
  dim = 0,
  animated = true,
  className,
  style,
  children,
  ...rest
}: OreBackgroundProps) {
  const isPanorama = pattern === 'panorama';
  const baseStyle = PATTERN_STYLES[pattern];

  return (
    <div
      className={`ore-pixel-crisp${className ? ` ${className}` : ''}`}
      style={{ position: 'relative', overflow: 'hidden', ...baseStyle, ...style }}
      {...rest}
    >
      {isPanorama && (
        <>
          {/* Blocky Sun */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 18,
              right: '14%',
              width: 32,
              height: 32,
              background: '#fff7c2',
              boxShadow: '0 0 0 6px rgba(255, 247, 194, 0.28)',
              pointerEvents: 'none',
            }}
          />
          {/* Drifting Blocky Clouds */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 20,
              left: 0,
              width: '200%',
              height: 28,
              backgroundImage:
                'linear-gradient(90deg, rgba(255,255,255,0.9) 0 56px, transparent 56px 120px, rgba(255,255,255,0.82) 120px 210px, transparent 210px 290px)',
              backgroundSize: '290px 14px',
              backgroundRepeat: 'repeat-x',
              animation: animated ? 'ore-cloud-drift 28s linear infinite' : undefined,
              pointerEvents: 'none',
            }}
          />
          {/* Distant Blocky Hills Silhouette */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: '32%',
              height: 28,
              backgroundImage:
                'linear-gradient(90deg, #3c7828 0 64px, transparent 64px 96px, #478730 96px 190px, transparent 190px 240px, #356b22 240px 320px)',
              backgroundSize: '320px 28px',
              opacity: 0.7,
              pointerEvents: 'none',
            }}
          />
        </>
      )}

      {dim > 0 && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: `rgba(10, 11, 14, ${Math.min(0.92, Math.max(0, dim))})`,
            pointerEvents: 'none',
          }}
        />
      )}

      {vignette && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            boxShadow: 'inset 0 0 64px rgba(0, 0, 0, 0.42)',
            pointerEvents: 'none',
          }}
        />
      )}

      <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
    </div>
  );
}
