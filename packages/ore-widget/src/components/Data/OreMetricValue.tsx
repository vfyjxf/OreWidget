import React from 'react';

export type OreMetricTone = 'default' | 'gold' | 'profit' | 'loss' | 'accent';

export interface OreMetricValueProps {
  value: number | null | undefined;
  /** Custom numeric formatter; defaults to compact locale string up to 2 decimal places */
  formatter?: (value: number) => string;
  placeholder?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  tone?: OreMetricTone;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

function defaultFormatMetric(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return rounded.toLocaleString(undefined, { maximumFractionDigits: 2 });
}

/**
 * Tabular-nums metric / currency readout with optional crisp pixel icon and semantic tone.
 */
export function OreMetricValue({
  value,
  formatter = defaultFormatMetric,
  placeholder = '—',
  size = 'sm',
  tone = 'gold',
  icon,
  iconPosition = 'right',
  prefix,
  suffix,
  className,
  style,
}: OreMetricValueProps) {
  const valid = typeof value === 'number' && Number.isFinite(value);

  if (!valid) {
    return (
      <span
        className={`ore-metric-val ore-metric-val--${size} ore-metric-val--empty${className ? ` ${className}` : ''}`}
        style={style}
      >
        {placeholder}
      </span>
    );
  }

  return (
    <span
      className={`ore-metric-val ore-metric-val--${size} ore-metric-val--${tone}${className ? ` ${className}` : ''}`}
      style={style}
    >
      {prefix !== undefined && prefix !== null && <span className="ore-metric-val__affix">{prefix}</span>}
      {icon && iconPosition === 'left' && <span className="ore-metric-val__icon">{icon}</span>}
      <span className="ore-metric-val__num">{formatter(value)}</span>
      {icon && iconPosition === 'right' && <span className="ore-metric-val__icon">{icon}</span>}
      {suffix !== undefined && suffix !== null && <span className="ore-metric-val__affix">{suffix}</span>}
    </span>
  );
}
