import React, { forwardRef } from 'react';
import { OreBrick, OreJoined } from '../../base';
import type { OreBrickLipSize, OreBrickSize, OreBrickTone } from '../../base';
import { useOreSound } from '../../audio/OreSoundProvider';
import type { OreHoverStyle } from '../../theme/types';

export interface OreButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  tone?: OreBrickTone;
  size?: OreBrickSize;
  lip?: OreBrickLipSize;
  fullWidth?: boolean;
  selected?: boolean;
  loading?: boolean;
  /** Embeds a 2px status indicator bar inside the 3D bottom lip */
  led?: boolean | string;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  hoverStyle?: OreHoverStyle;
  forceHover?: OreHoverStyle;
  silent?: boolean;
  children?: React.ReactNode;
}

export const OreButton = forwardRef<HTMLButtonElement, OreButtonProps>(function OreButton(
  {
    tone = 'neutral',
    size = 'md',
    lip,
    fullWidth = false,
    selected = false,
    loading = false,
    led = false,
    iconLeft,
    iconRight,
    hoverStyle,
    forceHover,
    silent = false,
    disabled = false,
    onClick,
    children,
    ...rest
  },
  ref
) {
  const sound = useOreSound();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) return;
    if (!silent) sound.play('click');
    onClick?.(e);
  };

  return (
    <OreBrick
      ref={ref as React.Ref<HTMLElement>}
      as="button"
      tone={tone}
      size={size}
      lip={lip}
      fullWidth={fullWidth}
      interactive
      selected={selected}
      disabled={disabled || loading}
      led={led}
      hoverStyle={hoverStyle}
      forceHover={forceHover}
      onClick={handleClick as React.MouseEventHandler<HTMLElement>}
      {...(rest as React.HTMLAttributes<HTMLElement>)}
    >
      {loading ? (
        <span className="ore-spinner" aria-hidden="true">
          <span className="ore-spinner__block" />
          <span className="ore-spinner__block" />
          <span className="ore-spinner__block" />
          <span className="ore-spinner__block" />
        </span>
      ) : (
        iconLeft
      )}
      {children && <span>{children}</span>}
      {!loading && iconRight}
    </OreBrick>
  );
});

export interface OreIconButtonProps extends Omit<OreButtonProps, 'iconLeft' | 'iconRight' | 'children'> {
  icon: React.ReactNode;
  'aria-label': string;
}

export const OreIconButton = forwardRef<HTMLButtonElement, OreIconButtonProps>(function OreIconButton(
  { icon, tone = 'neutral', size = 'md', lip, led = false, selected = false, silent = false, disabled = false, onClick, hoverStyle, forceHover, ...rest },
  ref
) {
  const sound = useOreSound();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (!silent) sound.play('click');
    onClick?.(e);
  };

  return (
    <OreBrick
      ref={ref as React.Ref<HTMLElement>}
      as="button"
      tone={tone}
      size={size}
      lip={lip}
      iconOnly
      interactive
      selected={selected}
      disabled={disabled}
      led={led}
      hoverStyle={hoverStyle}
      forceHover={forceHover}
      onClick={handleClick as React.MouseEventHandler<HTMLElement>}
      {...(rest as React.HTMLAttributes<HTMLElement>)}
    >
      {icon}
    </OreBrick>
  );
});

export interface OreSegmentOption<T extends string = string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface OreSegmentedControlProps<T extends string = string> {
  options: OreSegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  size?: 'sm' | 'md';
  fullWidth?: boolean;
  activeTone?: OreBrickTone;
  'aria-label'?: string;
}

export function OreSegmentedControl<T extends string = string>({
  options,
  value,
  onChange,
  size = 'sm',
  fullWidth = false,
  activeTone = 'primary',
  'aria-label': ariaLabel = 'Segmented control',
}: OreSegmentedControlProps<T>) {
  const sound = useOreSound();

  return (
    <OreJoined fullWidth={fullWidth} role="radiogroup" aria-label={ariaLabel} style={{ alignItems: 'flex-end' }}>
      {options.map((opt) => {
        const isActive = opt.value === value;
        return (
          <OreBrick
            key={opt.value}
            as="button"
            role="radio"
            aria-checked={isActive}
            tone={isActive ? activeTone : 'neutral'}
            size={size}
            lip={isActive ? 'none' : 'sm'}
            interactive
            disabled={opt.disabled}
            fullWidth={fullWidth}
            className={isActive ? 'ore-segmented-item--active' : undefined}
            style={{ flex: fullWidth ? 1 : undefined, zIndex: isActive ? 2 : undefined }}
            onClick={() => {
              if (opt.disabled || isActive) return;
              sound.play('tab');
              onChange(opt.value);
            }}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </OreBrick>
        );
      })}
    </OreJoined>
  );
}
