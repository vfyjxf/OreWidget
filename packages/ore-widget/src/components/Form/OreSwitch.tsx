import React, { useState } from 'react';
import { OreBrick, OreThumb, OreTrack } from '../../base';
import { OreIcon } from '../../icons';
import { useOreSound } from '../../audio/OreSoundProvider';
import type { OreHoverStyle } from '../../theme/types';

export type OreSwitchSize = 'sm' | 'md' | 'lg';
export type OreSwitchVariant = 'default' | 'hardcore' | 'realms' | 'redstone' | 'gold';

const VARIANT_LED_COLOR: Record<OreSwitchVariant, string | undefined> = {
  default: undefined,
  hardcore: '#F0565E',
  realms: '#B085FA',
  redstone: '#FF4747',
  gold: '#FFE07D',
};

export interface OreSwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  /** Authentic Bedrock locked setting state (shows lock icon on thumb and prevents toggling) */
  locked?: boolean;
  size?: OreSwitchSize;
  variant?: OreSwitchVariant;
  label?: string;
  description?: string;
  fullWidth?: boolean;
  /**
   * Optional left icon badge fused seamlessly to the stepped switch track
   * (e.g. Chest ON / OFF icon with embedded bottom LED indicator strip!).
   */
  badge?: React.ReactNode | ((checked: boolean) => React.ReactNode);
  /** Show 2px LED indicator inside the fused badge bottom lip when ON */
  badgeLed?: boolean;
  /** Optional icon rendered right inside the thumb cap (e.g. Hardcore Heart on Hardcore toggle!) */
  thumbIcon?: React.ReactNode | ((checked: boolean) => React.ReactNode);
  hoverStyle?: OreHoverStyle;
  forceHover?: OreHoverStyle;
  'aria-label'?: string;
  className?: string;
}

/**
 * Authentic Minecraft Bedrock OreUI Stepped Toggle Switch.
 * Supports 3 sizes (`sm | md | lg`), 5 semantic variants (`default | hardcore | realms | redstone | gold`),
 * locked state, custom thumb icons, and optional fused left OreBrick icon badge with bottom LED strip.
 */
export function OreSwitch({
  checked: controlledChecked,
  defaultChecked = false,
  onChange,
  disabled = false,
  locked = false,
  size = 'md',
  variant = 'default',
  label,
  description,
  fullWidth = false,
  badge,
  badgeLed = true,
  thumbIcon,
  hoverStyle,
  forceHover,
  'aria-label': ariaLabel,
  className,
}: OreSwitchProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const sound = useOreSound();
  const isChecked = controlledChecked !== undefined ? controlledChecked : internal;
  const isDisabled = disabled || locked;

  const toggle = () => {
    if (isDisabled) return;
    const next = !isChecked;
    if (controlledChecked === undefined) setInternal(next);
    sound.play(next ? 'toggleOn' : 'toggleOff');
    onChange?.(next);
  };

  const renderedBadge = typeof badge === 'function' ? badge(isChecked) : badge;
  const renderedThumbIcon = locked ? (
    <OreIcon name="lock" size={size === 'sm' ? 10 : size === 'lg' ? 16 : 12} />
  ) : typeof thumbIcon === 'function' ? (
    thumbIcon(isChecked)
  ) : (
    thumbIcon
  );

  const ledValue = badgeLed && isChecked ? (VARIANT_LED_COLOR[variant] ?? true) : false;

  const control = (
    <button
      type="button"
      role="switch"
      aria-checked={isChecked}
      aria-label={ariaLabel ?? label ?? 'Toggle'}
      disabled={isDisabled}
      onClick={toggle}
      data-ore-hover={hoverStyle}
      data-force-hover={forceHover}
      className={[
        'ore-switch',
        `ore-switch--${size}`,
        variant !== 'default' ? `ore-switch--${variant}` : '',
        renderedBadge ? 'ore-switch--has-badge' : '',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Razor-sharp stepped white silhouette backing layer for H2 / focus-visible */}
      <span className="ore-switch__contour" aria-hidden="true">
        {renderedBadge && <span className="ore-switch__contour-badge" />}
        <span className="ore-switch__contour-track" />
        <span className="ore-switch__contour-thumb" />
      </span>

      {renderedBadge && (
        <OreBrick
          as="span"
          tone="neutral"
          lip={size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : 'md'}
          led={ledValue}
          className="ore-switch__badge"
        >
          {renderedBadge}
        </OreBrick>
      )}

      <OreTrack active={isChecked} className="ore-switch__track">
        <span className="ore-switch__glyph-on" aria-hidden="true" />
        <span className="ore-switch__glyph-off" aria-hidden="true" />
        <span className="ore-switch__cast" aria-hidden="true" />
        <OreThumb ridges={size === 'sm' ? 1 : 2} className="ore-switch__thumb">
          {renderedThumbIcon}
        </OreThumb>
      </OreTrack>
    </button>
  );

  if (!label && !description) {
    return control;
  }

  return (
    <div className={`ore-switch-field${fullWidth ? ' ore-switch-field--full' : ''}`}>
      <div style={{ minWidth: 0 }}>
        {label && (
          <div style={{ fontSize: size === 'sm' ? 12 : size === 'lg' ? 14 : 13, fontWeight: 600, color: 'var(--ore-ink)' }}>
            {label}
          </div>
        )}
        {description && (
          <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginTop: 1 }}>{description}</div>
        )}
      </div>
      {control}
    </div>
  );
}
