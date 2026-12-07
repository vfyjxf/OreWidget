import React, { forwardRef, useEffect, useRef, useState } from 'react';
import { OreBrick, OreJoined } from '../../base';
import type { OreBrickLipSize, OreBrickSize, OreBrickTone } from '../../base';
import { OreIcon } from '../../icons';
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
  description?: string;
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
  idleTone?: OreBrickTone;
  label?: string;
  description?: string;
  'aria-label'?: string;
}

export function OreSegmentedControl<T extends string = string>({
  options,
  value,
  onChange,
  size = 'sm',
  fullWidth = false,
  activeTone = 'primary',
  idleTone = 'neutral',
  label,
  description,
  'aria-label': ariaLabel = 'Segmented control',
}: OreSegmentedControlProps<T>) {
  const sound = useOreSound();
  const activeOption = options.find((opt) => opt.value === value);
  const hasHeader = Boolean(label || description);
  const hasOptionDesc = Boolean(activeOption?.description);

  const group = (
    <OreJoined
      fullWidth={fullWidth}
      role="radiogroup"
      aria-label={label ?? ariaLabel}
      className={`ore-segmented ore-segmented--${size}`}
      style={{ alignItems: 'stretch' }}
    >
      {options.map((opt) => {
        const isActive = opt.value === value;
        return (
          <OreBrick
            key={opt.value}
            as="button"
            role="radio"
            aria-checked={isActive}
            tone={isActive ? activeTone : idleTone}
            size={size}
            lip={size === 'md' ? 'md' : 'sm'}
            interactive
            pressed={isActive}
            disabled={opt.disabled}
            fullWidth={fullWidth}
            className={isActive ? 'ore-segmented-item ore-segmented-item--active' : 'ore-segmented-item'}
            style={{ flex: fullWidth ? 1 : undefined, zIndex: isActive ? 1 : 2 }}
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

  if (!hasHeader && !hasOptionDesc) {
    return group;
  }

  return (
    <div className={`ore-segmented-field${fullWidth ? ' ore-segmented-field--full' : ''}`}>
      {hasHeader && (
        <div className="ore-segmented-field__head">
          {label && <div className="ore-segmented-field__label">{label}</div>}
          {description && <div className="ore-segmented-field__desc">{description}</div>}
        </div>
      )}
      {group}
      {hasOptionDesc && (
        <div key={activeOption?.value} className="ore-segmented-field__hint">
          {activeOption?.description}
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   OreSplitButton (Fused Primary Action Brick + Dropdown Action Trigger)
   ========================================================================== */
export interface OreSplitAction {
  id: string;
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
}

export interface OreSplitButtonProps {
  label: string;
  iconLeft?: React.ReactNode;
  tone?: OreBrickTone;
  size?: Exclude<OreBrickSize, 'hero'>;
  onClick: () => void;
  actions: OreSplitAction[];
  disabled?: boolean;
}

export function OreSplitButton({
  label,
  iconLeft,
  tone = 'primary',
  size = 'md',
  onClick,
  actions,
  disabled = false,
}: OreSplitButtonProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const sound = useOreSound();

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-flex', alignItems: 'flex-end', alignSelf: 'flex-end' }}>
      <OreJoined>
        <OreButton tone={tone} size={size} iconLeft={iconLeft} disabled={disabled} onClick={onClick}>
          {label}
        </OreButton>
        <OreIconButton
          tone={tone}
          size={size}
          disabled={disabled}
          aria-label="More actions"
          aria-expanded={open}
          icon={<OreIcon name={open ? 'chevron-up' : 'chevron-down'} size={13} />}
          onClick={() => setOpen((v) => !v)}
        />
      </OreJoined>

      {open && (
        <div role="menu" className="ore-select__menu" style={{ minWidth: 180, left: 'auto', right: 0 }}>
          {actions.map((act) => (
            <button
              key={act.id}
              type="button"
              role="menuitem"
              disabled={act.disabled}
              className="ore-select__option"
              onClick={() => {
                if (act.disabled) return;
                sound.play('click');
                act.onClick();
                setOpen(false);
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                {act.icon}
                <span>{act.label}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   OreTileButton (Bedrock Feature Tile / Mode Picker 3D Brick)
   ========================================================================== */
export interface OreTileButtonProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  badge?: React.ReactNode;
  tone?: OreBrickTone;
  selected?: boolean;
  led?: boolean | string;
  disabled?: boolean;
  onClick?: () => void;
}

export function OreTileButton({
  icon,
  title,
  subtitle,
  badge,
  tone = 'neutral',
  selected = false,
  led = false,
  disabled = false,
  onClick,
}: OreTileButtonProps) {
  const sound = useOreSound();
  return (
    <OreBrick
      as="button"
      tone={tone}
      lip="md"
      fullWidth
      interactive
      selected={selected}
      led={led || selected}
      disabled={disabled}
      className="ore-tile-btn"
      onClick={() => {
        if (disabled) return;
        sound.play('click');
        onClick?.();
      }}
      capStyle={{
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '14px 12px',
        gap: 6,
        minHeight: 96,
        whiteSpace: 'normal',
        textAlign: 'center',
      }}
    >
      {badge && (
        <span style={{ position: 'absolute', top: 6, right: 6 }}>{badge}</span>
      )}
      <span className="ore-tile-btn__icon">{icon}</span>
      <span style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.2 }}>{title}</span>
      {subtitle && (
        <span style={{ fontSize: 11, opacity: 0.78, fontWeight: 400, lineHeight: 1.25 }}>{subtitle}</span>
      )}
    </OreBrick>
  );
}
