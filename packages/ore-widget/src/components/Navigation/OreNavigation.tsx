import React, { useState } from 'react';
import { OreSurface } from '../../base';
import { OreIcon } from '../../icons';
import { useOreSound } from '../../audio/OreSoundProvider';

/* ==========================================================================
   OreTabs (Horizontal Folder Tabs & Vertical Bedrock Settings Sidebar Tabs)
   ========================================================================== */
export interface OreTabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  disabled?: boolean;
  content: React.ReactNode;
}

export interface OreTabsProps {
  items: OreTabItem[];
  activeId?: string;
  defaultActiveId?: string;
  onChange?: (id: string) => void;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

export function OreTabs({
  items,
  activeId: controlled,
  defaultActiveId,
  onChange,
  orientation = 'horizontal',
  className,
}: OreTabsProps) {
  const [internal, setInternal] = useState(defaultActiveId ?? items[0]?.id ?? '');
  const sound = useOreSound();
  const active = controlled ?? internal;
  const activeItem = items.find((i) => i.id === active) ?? items[0];

  const select = (id: string) => {
    if (id === active) return;
    if (controlled === undefined) setInternal(id);
    sound.play('tab');
    onChange?.(id);
  };

  return (
    <div className={`ore-tabs ore-tabs--${orientation}${className ? ` ${className}` : ''}`}>
      <div role="tablist" aria-orientation={orientation} className="ore-tabs__list">
        {items.map((item) => {
          const isActive = item.id === activeItem?.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              disabled={item.disabled}
              data-active={isActive ? 'true' : undefined}
              className="ore-tabs__tab"
              onClick={() => !item.disabled && select(item.id)}
            >
              {item.icon}
              <span style={{ flex: orientation === 'vertical' ? 1 : undefined }}>{item.label}</span>
              {item.badge}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" className="ore-tabs__panel">
        {activeItem?.content}
      </div>
    </div>
  );
}

/* ==========================================================================
   OreHeaderBar & OreToolbar
   ========================================================================== */
export interface OreHeaderBarProps {
  title: string;
  subtitle?: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function OreHeaderBar({ title, subtitle, left, right, className, style }: OreHeaderBarProps) {
  return (
    <OreSurface
      variant="header"
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        padding: '10px 16px',
        flexWrap: 'wrap',
        ...style,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
        {left}
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ore-ink)' }}>{title}</div>
          {subtitle && <div style={{ fontSize: 11.5, color: 'var(--ore-muted)' }}>{subtitle}</div>}
        </div>
      </div>
      {right && <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>{right}</div>}
    </OreSurface>
  );
}

export interface OreToolbarProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function OreToolbar({ className, style, children, ...rest }: OreToolbarProps) {
  return (
    <OreSurface
      variant="toolbar"
      padding="sm"
      className={className}
      style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', ...style }}
      {...rest}
    >
      {children}
    </OreSurface>
  );
}

/* ==========================================================================
   OreAccordion (Collapsible Bedrock Settings Section)
   ========================================================================== */
export interface OreAccordionProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export function OreAccordion({ title, subtitle, icon, defaultOpen = false, children }: OreAccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const sound = useOreSound();

  return (
    <OreSurface variant="panel">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => {
          sound.play('tab');
          setOpen((v) => !v);
        }}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          padding: '10px 14px',
          background: 'var(--ore-bg-header)',
          border: 'none',
          borderBottom: open ? '2px solid var(--ore-panel-bot-sh)' : 'none',
          color: 'var(--ore-ink)',
          fontFamily: 'inherit',
          textAlign: 'left',
          cursor: 'pointer',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {icon}
          <span>
            <span style={{ display: 'block', fontSize: 13, fontWeight: 600 }}>{title}</span>
            {subtitle && (
              <span style={{ display: 'block', fontSize: 11.5, color: 'var(--ore-muted)' }}>{subtitle}</span>
            )}
          </span>
        </span>
        <OreIcon name={open ? 'chevron-up' : 'chevron-down'} size={14} />
      </button>
      {open && <div style={{ padding: 14 }}>{children}</div>}
    </OreSurface>
  );
}

/* ==========================================================================
   OreBreadcrumb
   ========================================================================== */
export interface OreBreadcrumbItem {
  label: string;
  onClick?: () => void;
}

export function OreBreadcrumb({ items }: { items: OreBreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={item.label + idx}>
            {idx > 0 && <OreIcon name="chevron-right" size={12} style={{ color: 'var(--ore-muted)' }} />}
            {item.onClick && !isLast ? (
              <button
                type="button"
                onClick={item.onClick}
                style={{
                  background: 'transparent',
                  border: 'none',
                  padding: '2px 4px',
                  color: 'var(--ore-muted)',
                  fontFamily: 'inherit',
                  fontSize: 12.5,
                  cursor: 'pointer',
                }}
              >
                {item.label}
              </button>
            ) : (
              <span style={{ fontSize: 12.5, fontWeight: isLast ? 600 : 400, color: isLast ? 'var(--ore-ink)' : 'var(--ore-muted)' }}>
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
