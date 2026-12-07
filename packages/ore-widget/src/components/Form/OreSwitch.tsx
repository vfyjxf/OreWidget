import React, { useState } from 'react';
import { OreBrick, OreThumb, OreTrack } from '../../base';
import { OreIcon } from '../../icons';
import { useOreSound } from '../../audio/OreSoundProvider';
import type { OreHoverStyle } from '../../theme/types';

export type OreSwitchSize = 'xs' | 'sm' | 'md' | 'lg';
export type OreSwitchVariant = 'default' | 'hardcore' | 'realms' | 'redstone' | 'gold';
export type OreSwitchShape = 'stepped' | 'flush' | 'labeled' | 'lever';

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
  /**
   * 4 distinct OreUI switch forms:
   * - 'stepped' (default): Classic Bedrock taller thumb over recessed | / O track
   * - 'flush': Sleek flat-rail switch with thumb flush inside border (ideal for dense forms/tables)
   * - 'labeled': Wide track showing explicit ON / OFF (or custom onLabel/offLabel) text
   * - 'lever': Tactile dual-half OreUI rocker switch
   */
  shape?: OreSwitchShape;
  onLabel?: string;
  offLabel?: string;
  label?: string;
  description?: string;
  fullWidth?: boolean;
  /**
   * Optional left icon badge fused seamlessly to the stepped switch track.
   */
  badge?: React.ReactNode | ((checked: boolean) => React.ReactNode);
  badgeLed?: boolean;
  /** Optional icon rendered right inside the thumb cap (e.g. Hardcore Heart) */
  thumbIcon?: React.ReactNode | ((checked: boolean) => React.ReactNode);
  hoverStyle?: OreHoverStyle;
  forceHover?: OreHoverStyle;
  'aria-label'?: string;
  className?: string;
}

export function OreSwitch({
  checked: controlledChecked,
  defaultChecked = false,
  onChange,
  disabled = false,
  locked = false,
  size = 'md',
  variant = 'default',
  shape = 'stepped',
  onLabel = 'ON',
  offLabel = 'OFF',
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

  const renderedBadge = shape === 'stepped' ? (typeof badge === 'function' ? badge(isChecked) : badge) : null;
  const renderedThumbIcon = locked ? (
    <OreIcon name="lock" size={size === 'xs' ? 9 : size === 'sm' ? 10 : size === 'lg' ? 14 : 12} />
  ) : typeof thumbIcon === 'function' ? (
    thumbIcon(isChecked)
  ) : (
    thumbIcon
  );

  const ledValue = badgeLed && isChecked ? (VARIANT_LED_COLOR[variant] ?? true) : false;

  const control =
    shape === 'lever' ? (
      <button
        type="button"
        role="switch"
        aria-checked={isChecked}
        aria-label={ariaLabel ?? label ?? 'Toggle'}
        disabled={isDisabled}
        onClick={toggle}
        className={[
          'ore-switch',
          'ore-switch--shape-lever',
          variant !== 'default' ? `ore-switch--${variant}` : '',
          className ?? '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <span className="ore-switch__rocker">
          <span className="ore-switch__rocker-half" data-active={!isChecked ? 'true' : undefined}>
            <span className="ore-switch__rocker-cap">{offLabel}</span>
          </span>
          <span className="ore-switch__rocker-half ore-switch__rocker-half--on" data-active={isChecked ? 'true' : undefined}>
            <span className="ore-switch__rocker-cap">{onLabel}</span>
          </span>
        </span>
      </button>
    ) : (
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
          shape !== 'stepped' ? `ore-switch--shape-${shape}` : '',
          variant !== 'default' ? `ore-switch--${variant}` : '',
          locked ? 'ore-switch--locked' : '',
          renderedBadge ? 'ore-switch--has-badge' : '',
          className ?? '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {shape === 'stepped' && (
          <span className="ore-switch__contour" aria-hidden="true">
            {renderedBadge && <span className="ore-switch__contour-badge" />}
            <span className="ore-switch__contour-track" />
            <span className="ore-switch__contour-thumb" />
          </span>
        )}

        {renderedBadge && (
          <OreBrick
            as="span"
            tone="neutral"
            lip={size === 'lg' ? 'md' : 'sm'}
            led={ledValue}
            className="ore-switch__badge"
          >
            {renderedBadge}
          </OreBrick>
        )}

        <OreTrack active={isChecked} className="ore-switch__track">
          {shape === 'labeled' ? (
            <>
              <span className="ore-switch__text ore-switch__text--on" aria-hidden="true">
                {onLabel}
              </span>
              <span className="ore-switch__text ore-switch__text--off" aria-hidden="true">
                {offLabel}
              </span>
            </>
          ) : (
            <>
              <span className="ore-switch__glyph-on" aria-hidden="true" />
              <span className="ore-switch__glyph-off" aria-hidden="true" />
            </>
          )}
          <OreThumb ridges={size === 'xs' || size === 'sm' ? 1 : 2} className="ore-switch__thumb">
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
          <div style={{ fontSize: size === 'xs' || size === 'sm' ? 12 : size === 'lg' ? 14 : 13, fontWeight: 600, color: 'var(--ore-ink)' }}>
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
