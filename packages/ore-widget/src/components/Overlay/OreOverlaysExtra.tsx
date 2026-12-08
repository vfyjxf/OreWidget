import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { OreIcon } from '../../icons';
import { useOreSound } from '../../audio/OreSoundProvider';
import { OreButton, OreIconButton } from '../Button/OreButton';
import { OreBanner, OreBadge } from '../Feedback/OreFeedback';
import { OreInput } from '../Form/OreFormControls';
import { OreModal } from './OreOverlay';

/* ==========================================================================
   1. OreDrawer (Slide-Over Side Sheet — Left or Right)
   ========================================================================== */
export interface OreDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  side?: 'left' | 'right';
  width?: number;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

export function OreDrawer({
  open,
  onClose,
  title,
  subtitle,
  icon,
  side = 'right',
  width = 400,
  footer,
  children,
}: OreDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const drawerEl = (
    <div
      className={`ore-root ore-drawer-backdrop ore-drawer-backdrop--${side}`}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`ore-drawer ore-drawer--${side}`} style={{ width }}>
        <div
          className="ore-surface--header"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            padding: '12px 14px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            {icon}
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{title}</div>
              {subtitle && <div style={{ fontSize: 11.5, color: 'var(--ore-muted)' }}>{subtitle}</div>}
            </div>
          </div>
          <OreIconButton
            size="sm"
            tone="neutral"
            aria-label="Close drawer"
            icon={<OreIcon name="close" size={12} />}
            onClick={onClose}
          />
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>{children}</div>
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
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(drawerEl, document.body) : drawerEl;
}

/* ==========================================================================
   2. OrePopover (Anchored Floating OreUI Card)
   ========================================================================== */
export interface OrePopoverProps {
  trigger: React.ReactElement<React.HTMLAttributes<HTMLElement>>;
  content: React.ReactNode;
  placement?: 'bottom' | 'bottom-end' | 'top';
  width?: number;
}

export function OrePopover({ trigger, content, placement = 'bottom', width = 260 }: OrePopoverProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const clonedTrigger = React.cloneElement(trigger, {
    onClick: (e: React.MouseEvent<HTMLElement>) => {
      trigger.props.onClick?.(e);
      setOpen((v) => !v);
    },
    'aria-expanded': open,
  });

  return (
    <div ref={rootRef} className="ore-floating-anchor">
      {clonedTrigger}
      {open && (
        <div className={`ore-popover ore-popover--${placement}`} style={{ width, padding: 12 }}>
          {content}
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   3. OreDropdownMenu (Action & Context Menu with Icons, Shortcuts & Dividers)
   ========================================================================== */
export type OreMenuEntry =
  | { type: 'label'; label: string }
  | { type: 'divider' }
  | {
      type?: 'item';
      id: string;
      label: string;
      icon?: React.ReactNode;
      shortcut?: string;
      danger?: boolean;
      checked?: boolean;
      disabled?: boolean;
      onSelect?: () => void;
    };

export interface OreDropdownMenuProps {
  trigger: React.ReactElement<React.HTMLAttributes<HTMLElement>>;
  items: OreMenuEntry[];
  align?: 'start' | 'end';
}

export function OreDropdownMenu({ trigger, items, align = 'start' }: OreDropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const sound = useOreSound();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const clonedTrigger = React.cloneElement(trigger, {
    onClick: (e: React.MouseEvent<HTMLElement>) => {
      trigger.props.onClick?.(e);
      setOpen((v) => !v);
    },
    'aria-haspopup': 'menu',
    'aria-expanded': open,
  });

  return (
    <div ref={rootRef} className="ore-floating-anchor">
      {clonedTrigger}
      {open && (
        <div
          role="menu"
          className={`ore-popover ${align === 'end' ? 'ore-popover--bottom-end' : 'ore-popover--bottom'} ore-menu`}
          style={{ minWidth: 210 }}
        >
          {items.map((entry, idx) => {
            if (entry.type === 'divider') {
              return <div key={`sep-${idx}`} className="ore-menu__sep" role="separator" />;
            }
            if (entry.type === 'label') {
              return (
                <div key={`lbl-${idx}`} className="ore-menu__label">
                  {entry.label}
                </div>
              );
            }
            return (
              <button
                key={entry.id}
                type="button"
                role="menuitem"
                disabled={entry.disabled}
                className={`ore-menu__item${entry.danger ? ' ore-menu__item--danger' : ''}`}
                onClick={() => {
                  if (entry.disabled) return;
                  sound.play('click');
                  setOpen(false);
                  entry.onSelect?.();
                }}
              >
                {entry.checked !== undefined ? (
                  <OreIcon name="check" size={12} style={{ opacity: entry.checked ? 1 : 0 }} />
                ) : (
                  entry.icon
                )}
                <span style={{ flex: 1 }}>{entry.label}</span>
                {entry.shortcut && <span className="ore-menu__kbd">{entry.shortcut}</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   4. OreConfirmDialog (Declarative Safety / Destructive Confirmation Preset)
   ========================================================================== */
export interface OreConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  tone?: 'info' | 'warning' | 'danger';
  confirmLabel?: string;
  cancelLabel?: string;
  /** Optional safety keyword user must type to enable Confirm button */
  requireKeyword?: string;
}

export function OreConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  tone = 'warning',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  requireKeyword,
}: OreConfirmDialogProps) {
  const [typed, setTyped] = useState('');
  const canConfirm = !requireKeyword || typed.trim().toUpperCase() === requireKeyword.toUpperCase();

  const handleClose = () => {
    setTyped('');
    onClose();
  };

  return (
    <OreModal
      open={open}
      onClose={handleClose}
      title={title}
      icon={<OreIcon name={tone === 'danger' ? 'ui-error' : tone === 'warning' ? 'ui-warning' : 'info'} size={18} />}
      maxWidth={440}
      footer={
        <>
          <OreButton tone="neutral" onClick={handleClose}>
            {cancelLabel}
          </OreButton>
          <OreButton
            tone={tone === 'danger' ? 'danger' : 'primary'}
            disabled={!canConfirm}
            onClick={() => {
              setTyped('');
              onConfirm();
            }}
          >
            {confirmLabel}
          </OreButton>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <OreBanner tone={tone}>{description}</OreBanner>
        {requireKeyword && (
          <OreInput
            label={`Type "${requireKeyword}" to confirm`}
            placeholder={requireKeyword}
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
          />
        )}
      </div>
    </OreModal>
  );
}

/* ==========================================================================
   5. OreCommandPalette (Quick Search / Cmd+K Action & Command Launcher)
   ========================================================================== */
export interface OreCommandPaletteItem {
  id: string;
  label: string;
  group?: string;
  description?: React.ReactNode;
  searchText?: string;
  icon?: React.ReactNode;
  right?: React.ReactNode;
  shortcut?: string;
  onSelect: () => void;
}

export interface OreCommandPaletteProps {
  open: boolean;
  onClose: () => void;
  items: OreCommandPaletteItem[];
  placeholder?: string;
  emptyText?: string;
  maxResults?: number;
  ariaLabel?: string;
  /** Custom matcher (e.g. pinyin or fuzzy search). Falls back to case-insensitive substring match. */
  filterItem?: (query: string, item: OreCommandPaletteItem) => boolean;
}

function defaultFilterPaletteItem(query: string, item: OreCommandPaletteItem): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (item.label.toLowerCase().includes(q)) return true;
  if (item.group?.toLowerCase().includes(q)) return true;
  if (item.searchText?.toLowerCase().includes(q)) return true;
  if (typeof item.description === 'string' && item.description.toLowerCase().includes(q)) return true;
  return false;
}

export function OreCommandPalette({
  open,
  onClose,
  items,
  placeholder = 'Search worlds, commands, or actions...',
  emptyText = 'No matching commands found.',
  maxResults,
  ariaLabel = 'Command Palette',
  filterItem,
}: OreCommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const sound = useOreSound();

  const filtered = useMemo(() => {
    const trimmed = query.trim();
    const matched = !trimmed
      ? items
      : items.filter((item) => (filterItem ? filterItem(trimmed, item) : defaultFilterPaletteItem(trimmed, item)));
    return maxResults !== undefined && maxResults > 0 ? matched.slice(0, maxResults) : matched;
  }, [items, query, filterItem, maxResults]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIdx(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 0);
    const onGlobalKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', onGlobalKey, true);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onGlobalKey, true);
    };
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const active = listRef.current?.querySelector<HTMLElement>('[data-active="true"]');
    active?.scrollIntoView?.({ block: 'nearest' });
  }, [open, activeIdx]);

  if (!open) return null;

  const triggerItem = (item: OreCommandPaletteItem) => {
    sound.play('click');
    onClose();
    item.onSelect();
  };

  const paletteEl = (
    <div
      className="ore-root ore-palette-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="ore-palette">
        <div className="ore-palette__input-row">
          <OreIcon name="ui-search" size={16} />
          <input
            ref={inputRef}
            className="ore-palette__input"
            placeholder={placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.stopPropagation();
                onClose();
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIdx((i) => Math.min(Math.max(0, filtered.length - 1), i + 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIdx((i) => Math.max(0, i - 1));
              } else if (e.key === 'Enter' && filtered[activeIdx]) {
                e.preventDefault();
                triggerItem(filtered[activeIdx]);
              }
            }}
          />
          <OreBadge tone="neutral">ESC</OreBadge>
        </div>

        <div ref={listRef} className="ore-palette__list" role="listbox">
          {filtered.length === 0 ? (
            <div style={{ padding: 20, textAlign: 'center', fontSize: 12.5, color: 'var(--ore-muted)' }}>
              {emptyText}
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === activeIdx}
                data-active={idx === activeIdx ? 'true' : undefined}
                className="ore-palette__item"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => triggerItem(item)}
              >
                {item.icon}
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ display: 'block', fontWeight: 700 }}>{item.label}</span>
                  {item.description && (
                    <span
                      style={{
                        display: 'block',
                        fontSize: 11,
                        color: idx === activeIdx ? 'rgba(255,255,255,0.82)' : 'var(--ore-muted)',
                      }}
                    >
                      {item.description}
                    </span>
                  )}
                </span>
                {item.right}
                {item.group && <OreBadge tone="neutral">{item.group}</OreBadge>}
                {item.shortcut && <span className="ore-menu__kbd">{item.shortcut}</span>}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(paletteEl, document.body) : paletteEl;
}
