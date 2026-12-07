import React, { forwardRef } from 'react';

export interface OreSlotFrameProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Pixel slot width & height (defaults to 44px) */
  size?: number;
  /** Adds an outer 2px border when rendered outside an .ore-slot-well grid */
  standalone?: boolean;
  interactive?: boolean;
  selected?: boolean;
  picked?: boolean;
  /** Wraps slot contents in animated Minecraft enchanted shimmer glint */
  glint?: boolean;
  /** Optional image URL used as alpha mask so glint clips cleanly to the sprite silhouette */
  glintMaskSrc?: string;
}

/**
 * L1 Base Primitive: OreSlotFrame
 * Classic Mojang recessed pixel slot well with 2px top-left inner bevel shadow
 * and 2px bottom-right inner bevel highlight. Foundation for inventory, crafting, and equipment slots.
 */
export const OreSlotFrame = forwardRef<HTMLButtonElement, OreSlotFrameProps>(function OreSlotFrame(
  {
    size = 44,
    standalone = false,
    interactive = true,
    selected = false,
    picked = false,
    glint = false,
    glintMaskSrc,
    className,
    style,
    type = 'button',
    children,
    ...rest
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={[
        'ore-slot-frame',
        standalone ? 'ore-slot-frame--standalone' : '',
        interactive ? 'ore-slot-frame--interactive' : '',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
      data-selected={selected ? 'true' : undefined}
      data-picked={picked ? 'true' : undefined}
      style={{ '--ore-slot-size': `${size}px`, ...style } as React.CSSProperties}
      {...rest}
    >
      {glint ? (
        <span
          className={`ore-glint${glintMaskSrc ? ' ore-glint--masked' : ''}`}
          style={
            glintMaskSrc
              ? ({ '--ore-glint-mask': `url("${glintMaskSrc}")` } as React.CSSProperties)
              : undefined
          }
        >
          {children}
        </span>
      ) : (
        children
      )}
    </button>
  );
});
