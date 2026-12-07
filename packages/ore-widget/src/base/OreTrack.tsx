import React, { forwardRef } from 'react';

export interface OreTrackProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Uses semantic active (green/accent) fill with deep top shadow & bright bottom catch-light */
  active?: boolean;
}

/**
 * L1 Base Primitive: OreTrack
 * Recessed OreUI channel (2px outer frame, 4px top cast shadow, 2px bottom catch-light).
 * Foundation for OreSwitch, OreSlider, OreProgressBar, and custom gauges.
 */
export const OreTrack = forwardRef<HTMLDivElement, OreTrackProps>(function OreTrack(
  { active = false, className, children, ...rest },
  ref
) {
  return (
    <div
      ref={ref}
      className={`ore-track${className ? ` ${className}` : ''}`}
      data-active={active ? 'true' : undefined}
      {...rest}
    >
      {children}
    </div>
  );
});

export interface OreThumbProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Number of embossed vertical tactile grip ridge pairs (0, 1, or 2) */
  ridges?: 0 | 1 | 2;
}

/**
 * L1 Base Primitive: OreThumb
 * Elevated 3D tactile handle with full 4-sided inner rim, embossed grip ridges, and two-tone 4+2px bottom lip.
 */
export const OreThumb = forwardRef<HTMLDivElement, OreThumbProps>(function OreThumb(
  { ridges = 2, className, children, ...rest },
  ref
) {
  return (
    <div ref={ref} className={`ore-thumb${className ? ` ${className}` : ''}`} {...rest}>
      <span className="ore-thumb__cap">
        {children ??
          Array.from({ length: ridges }, (_, i) => <span key={i} className="ore-thumb__grip" aria-hidden="true" />)}
      </span>
      <span className="ore-thumb__lip" aria-hidden="true" />
    </div>
  );
});
