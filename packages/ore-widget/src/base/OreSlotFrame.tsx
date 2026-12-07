import React, { forwardRef } from 'react';

export interface OreSlotFrameProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Pixel slot width & height (defaults to 52px) */
  size?: number;
  interactive?: boolean;
  selected?: boolean;
  picked?: boolean;
  /** Wraps slot contents in animated Minecraft enchanted shimmer glint */
  glint?: boolean;
}

/**
 * L1 Base Primitive: OreSlotFrame
 * Classic Mojang recessed pixel slot well with 2px top-left inner bevel shadow
 * and 2px bottom-right inner bevel highlight. Foundation for inventory, crafting, and equipment slots.
 */
export const OreSlotFrame = forwardRef<HTMLButtonElement, OreSlotFrameProps>(function OreSlotFrame(
  {
    size = 52,
    interactive = true,
    selected = false,
    picked = false,
    glint = false,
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
      className={`ore-slot-frame${interactive ? ' ore-slot-frame--interactive' : ''}${className ? ` ${className}` : ''}`}
      data-selected={selected ? 'true' : undefined}
      data-picked={picked ? 'true' : undefined}
      style={{ '--ore-slot-size': `${size}px`, ...style } as React.CSSProperties}
      {...rest}
    >
      {glint ? <span className="ore-glint">{children}</span> : children}
    </button>
  );
});
