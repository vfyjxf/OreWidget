import React from 'react';
import { OreSurface } from '../../base';
import type { OrePadding, OreSurfaceVariant } from '../../base';
import { OreIcon } from '../../icons';
import { OreIconButton } from '../Button/OreButton';

/* ==========================================================================
   OreBadge
   ========================================================================== */
export type OreBadgeTone = 'neutral' | 'primary' | 'accent' | 'warning' | 'danger' | 'epic';

const BADGE_STYLES: Record<OreBadgeTone, React.CSSProperties> = {
  neutral: { background: 'var(--ore-b-neutral-face)', color: 'var(--ore-b-neutral-text)' },
  primary: { background: 'var(--ore-b-primary-face)', color: 'var(--ore-b-primary-text)' },
  accent: { background: 'var(--ore-b-accent-face)', color: 'var(--ore-b-accent-text)' },
  warning: { background: '#C98A16', color: '#FFFFFF' },
  danger: { background: '#B82E35', color: '#FFFFFF' },
  epic: { background: '#6E35C4', color: '#FFFFFF' },
};

export interface OreBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: OreBadgeTone;
  icon?: React.ReactNode;
}

export function OreBadge({ tone = 'neutral', icon, className, style, children, ...rest }: OreBadgeProps) {
  return (
    <span className={`ore-badge${className ? ` ${className}` : ''}`} style={{ ...BADGE_STYLES[tone], ...style }} {...rest}>
      {icon}
      {children}
    </span>
  );
}

/* ==========================================================================
   OreKbd (Keyboard Shortcut Keycap Primitive)
   ========================================================================== */
export interface OreKbdProps extends React.HTMLAttributes<HTMLElement> {
  size?: 'xs' | 'sm' | 'md';
  keys?: string | string[];
  separator?: string;
}

export function OreKbd({
  size = 'sm',
  keys,
  separator = '+',
  className,
  children,
  ...rest
}: OreKbdProps) {
  if (Array.isArray(keys) && keys.length > 0) {
    return (
      <span className={`ore-kbd-group${className ? ` ${className}` : ''}`} {...rest}>
        {keys.map((keyLabel, idx) => (
          <React.Fragment key={`${keyLabel}-${idx}`}>
            {idx > 0 && separator && <span className="ore-kbd__sep">{separator}</span>}
            <kbd className={`ore-kbd ore-kbd--${size}`}>{keyLabel}</kbd>
          </React.Fragment>
        ))}
      </span>
    );
  }

  return (
    <kbd className={`ore-kbd ore-kbd--${size}${className ? ` ${className}` : ''}`} {...rest}>
      {keys ?? children}
    </kbd>
  );
}

/* ==========================================================================
   OreBanner (Bedrock Inline Callout / Notice Bar)
   ========================================================================== */
export type OreBannerTone = 'info' | 'success' | 'warning' | 'danger';

const BANNER_COLOR: Record<OreBannerTone, string> = {
  info: 'var(--ore-info)',
  success: 'var(--ore-success)',
  warning: 'var(--ore-warning)',
  danger: 'var(--ore-danger)',
};

export interface OreBannerProps {
  tone?: OreBannerTone;
  title?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}

export function OreBanner({ tone = 'info', title, children, action }: OreBannerProps) {
  const iconName = tone === 'warning' || tone === 'danger' ? 'warning' : 'info';
  return (
    <div
      role="status"
      className="ore-banner"
      style={{ '--_banner-accent': BANNER_COLOR[tone] } as React.CSSProperties}
    >
      <OreIcon name={iconName} size={16} style={{ marginTop: 1 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && <div style={{ fontWeight: 700, marginBottom: 2 }}>{title}</div>}
        <div style={{ color: 'var(--ore-ink-secondary)' }}>{children}</div>
      </div>
      {action}
    </div>
  );
}

/* ==========================================================================
   OreSpinner
   ========================================================================== */
export function OreSpinner({ size = 16, label = 'Loading' }: { size?: number; label?: string }) {
  return (
    <span role="status" aria-label={label} className="ore-spinner" style={{ width: size, height: size }}>
      <span className="ore-spinner__block" />
      <span className="ore-spinner__block" />
      <span className="ore-spinner__block" />
      <span className="ore-spinner__block" />
    </span>
  );
}

/* ==========================================================================
   OreWindow & OrePanel & OreCard (High-level chrome composed on OreSurface)
   ========================================================================== */
export interface OreWindowProps {
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  headerRight?: React.ReactNode;
  footer?: React.ReactNode;
  onClose?: () => void;
  variant?: Extract<OreSurfaceVariant, 'window' | 'panel' | 'elevated'>;
  bodyPadding?: OrePadding;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export function OreWindow({
  title,
  subtitle,
  icon,
  headerRight,
  footer,
  onClose,
  variant = 'window',
  bodyPadding = 'lg',
  className,
  style,
  children,
}: OreWindowProps) {
  const paddingMap: Record<OrePadding, number> = { none: 0, xs: 4, sm: 8, md: 12, lg: 16 };
  return (
    <OreSurface variant={variant} className={className} style={style}>
      {(title || headerRight || onClose) && (
        <div
          className="ore-surface--header"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            padding: '10px 14px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            {icon}
            <div style={{ minWidth: 0 }}>
              {title && <div style={{ fontSize: 13.5, fontWeight: 700 }}>{title}</div>}
              {subtitle && <div style={{ fontSize: 11.5, color: 'var(--ore-muted)' }}>{subtitle}</div>}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {headerRight}
            {onClose && (
              <OreIconButton
                size="sm"
                tone="neutral"
                aria-label="Close"
                icon={<OreIcon name="close" size={12} />}
                onClick={onClose}
              />
            )}
          </div>
        </div>
      )}
      <div style={{ padding: paddingMap[bodyPadding] }}>{children}</div>
      {footer && (
        <div
          className="ore-surface--footer"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: 8,
            padding: '10px 14px',
          }}
        >
          {footer}
        </div>
      )}
    </OreSurface>
  );
}
