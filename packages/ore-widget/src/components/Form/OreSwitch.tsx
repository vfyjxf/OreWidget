import React, { useState } from 'react';
import { OreBrick, OreThumb, OreTrack } from '../../base';
import { useOreSound } from '../../audio/OreSoundProvider';
import type { OreHoverStyle } from '../../theme/types';

export interface OreSwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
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
  hoverStyle?: OreHoverStyle;
  forceHover?: OreHoverStyle;
  'aria-label'?: string;
  className?: string;
}

/**
 * Authentic Minecraft Bedrock OreUI Stepped Toggle Switch.
 * Composed from L1 primitives: optional fused 40x40 OreBrick badge + recessed 58x36 OreTrack
 * (4px top shadow, 2px bottom catch-light, embossed | and O glyphs with 2px pixel shadows,
 * cast thumb shadow) + taller 32x40 OreThumb with 2 vertical grip ridge pairs.
 */
export function OreSwitch({
  checked: controlledChecked,
  defaultChecked = false,
  onChange,
  disabled = false,
  label,
  description,
  fullWidth = false,
  badge,
  badgeLed = true,
  hoverStyle,
  forceHover,
  'aria-label': ariaLabel,
  className,
}: OreSwitchProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const sound = useOreSound();
  const isChecked = controlledChecked !== undefined ? controlledChecked : internal;

  const toggle = () => {
    if (disabled) return;
    const next = !isChecked;
    if (controlledChecked === undefined) setInternal(next);
    sound.play(next ? 'toggleOn' : 'toggleOff');
    onChange?.(next);
  };

  const renderedBadge = typeof badge === 'function' ? badge(isChecked) : badge;

  const control = (
    <button
      type="button"
      role="switch"
      aria-checked={isChecked}
      aria-label={ariaLabel ?? label ?? 'Toggle'}
      disabled={disabled}
      onClick={toggle}
      data-ore-hover={hoverStyle}
      data-force-hover={forceHover}
      className={`ore-switch${renderedBadge ? ' ore-switch--has-badge' : ''}${className ? ` ${className}` : ''}`}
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
          lip="md"
          led={badgeLed && isChecked}
          className="ore-switch__badge"
        >
          {renderedBadge}
        </OreBrick>
      )}

      <OreTrack active={isChecked} className="ore-switch__track">
        <span className="ore-switch__glyph-on" aria-hidden="true" />
        <span className="ore-switch__glyph-off" aria-hidden="true" />
        <span className="ore-switch__cast" aria-hidden="true" />
        <OreThumb ridges={2} className="ore-switch__thumb" />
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
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ore-ink)' }}>{label}</div>
        )}
        {description && (
          <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginTop: 1 }}>{description}</div>
        )}
      </div>
      {control}
    </div>
  );
}
