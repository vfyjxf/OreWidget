import React, { useMemo, useState } from 'react';
import { OreBrick, OreJoined } from '../../base';
import { OreIcon } from '../../icons';
import { useOreSound } from '../../audio/OreSoundProvider';
import { OreButton, OreIconButton } from '../Button/OreButton';
import { OreBadge } from '../Feedback/OreFeedback';

/* ==========================================================================
   1. OrePagination (Fused OreJoined Brick Paginator with Smart Ellipsis)
   ========================================================================== */
export interface OrePaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  size?: 'xs' | 'sm' | 'md';
  showSummary?: boolean;
}

function buildPageList(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | 'ellipsis')[] = [1];
  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);
  if (left > 2) pages.push('ellipsis');
  for (let p = left; p <= right; p++) pages.push(p);
  if (right < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

export function OrePagination({
  page,
  totalPages,
  onChange,
  size = 'sm',
  showSummary = true,
}: OrePaginationProps) {
  const safeTotal = Math.max(1, totalPages);
  const safePage = Math.min(safeTotal, Math.max(1, page));
  const pages = buildPageList(safePage, safeTotal);

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
      <OreJoined aria-label="Pagination">
        <OreIconButton
          size={size}
          tone="neutral"
          aria-label="Previous page"
          disabled={safePage <= 1}
          icon={<OreIcon name="chevron-left" size={12} />}
          onClick={() => onChange(safePage - 1)}
        />
        {pages.map((entry, idx) =>
          entry === 'ellipsis' ? (
            <OreBrick key={`e-${idx}`} as="span" size={size} tone="neutral" lip="none" style={{ opacity: 0.65 }}>
              …
            </OreBrick>
          ) : (
            <OreButton
              key={entry}
              size={size}
              tone={entry === safePage ? 'primary' : 'neutral'}
              aria-current={entry === safePage ? 'page' : undefined}
              onClick={() => onChange(entry)}
            >
              {entry}
            </OreButton>
          )
        )}
        <OreIconButton
          size={size}
          tone="neutral"
          aria-label="Next page"
          disabled={safePage >= safeTotal}
          icon={<OreIcon name="chevron-right" size={12} />}
          onClick={() => onChange(safePage + 1)}
        />
      </OreJoined>
      {showSummary && (
        <span style={{ fontSize: 11.5, color: 'var(--ore-muted)' }}>
          Page {safePage} / {safeTotal}
        </span>
      )}
    </div>
  );
}

/* ==========================================================================
   2. OreStepper (Multi-Step Wizard / World Setup Progress)
   ========================================================================== */
export interface OreStepItem {
  id: string;
  label: string;
  description?: string;
}

export interface OreStepperProps {
  steps: OreStepItem[];
  activeIndex: number;
  onStepClick?: (index: number) => void;
}

export function OreStepper({ steps, activeIndex, onStepClick }: OreStepperProps) {
  const sound = useOreSound();
  return (
    <div className="ore-stepper" role="list">
      {steps.map((step, idx) => {
        const state = idx < activeIndex ? 'done' : idx === activeIndex ? 'active' : 'upcoming';
        return (
          <React.Fragment key={step.id}>
            <div role="listitem" style={{ display: 'inline-flex' }}>
              <button
                type="button"
                className="ore-stepper__step"
                data-state={state}
                disabled={!onStepClick}
                onClick={() => {
                  if (!onStepClick) return;
                  sound.play('tab');
                  onStepClick(idx);
                }}
              >
                <span className="ore-stepper__badge">
                  {state === 'done' ? <OreIcon name="check" size={12} /> : idx + 1}
                </span>
                <span style={{ textAlign: 'left' }}>
                  <span style={{ display: 'block', fontSize: 12.5, fontWeight: state === 'upcoming' ? 500 : 700 }}>
                    {step.label}
                  </span>
                  {step.description && (
                    <span style={{ display: 'block', fontSize: 11, color: 'var(--ore-muted)' }}>
                      {step.description}
                    </span>
                  )}
                </span>
              </button>
            </div>
            {idx < steps.length - 1 && (
              <span className="ore-stepper__connector" data-done={idx < activeIndex ? 'true' : undefined} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

/* ==========================================================================
   3. OreSidebar (Collapsible Multi-Level Navigation Rail)
   ========================================================================== */
export interface OreSidebarItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  badgeTone?: 'neutral' | 'primary' | 'accent' | 'warning' | 'danger' | 'epic';
  disabled?: boolean;
  children?: OreSidebarItem[];
}

export interface OreSidebarGroup {
  label?: string;
  items: OreSidebarItem[];
}

export interface OreSidebarProps {
  groups: OreSidebarGroup[];
  activeId: string;
  onSelect: (id: string) => void;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  width?: number;
  collapsedWidth?: number;
  collapsed?: boolean;
  defaultExpandedIds?: string[];
  expandedIds?: string[];
  onExpandedChange?: (ids: string[]) => void;
  /** Highlight palette for active item & ancestor branch ('primary' emerald or 'accent' sky blue) */
  accentTone?: 'primary' | 'accent';
  /** Docked viewport rail mode: removes top/left/bottom outer frame, keeping only the right 2px divider */
  docked?: boolean;
  /** Explicit header height (px) in collapsed mode so header bottom divider aligns with OreHeaderBar */
  headerHeight?: number;
  /** Custom icon box size (px), e.g. 32 for 1x crisp pixel item sprites */
  iconSize?: number;
  className?: string;
  style?: React.CSSProperties;
}

function collectAncestorIds(groups: OreSidebarGroup[], targetId: string): string[] {
  const path: string[] = [];
  const walk = (items: OreSidebarItem[], trail: string[]): boolean => {
    for (const item of items) {
      if (item.id === targetId) {
        path.push(...trail);
        return true;
      }
      if (item.children?.length && walk(item.children, [...trail, item.id])) {
        return true;
      }
    }
    return false;
  };
  for (const g of groups) {
    if (walk(g.items, [])) break;
  }
  return path;
}

export function OreSidebar({
  groups,
  activeId,
  onSelect,
  header,
  footer,
  width = 232,
  collapsedWidth = 58,
  collapsed = false,
  defaultExpandedIds,
  expandedIds: controlledExpanded,
  onExpandedChange,
  accentTone = 'primary',
  docked = false,
  headerHeight,
  iconSize,
  className,
  style,
}: OreSidebarProps) {
  const sound = useOreSound();
  const ancestorIds = useMemo(() => new Set(collectAncestorIds(groups, activeId)), [groups, activeId]);

  const [internalExpanded, setInternalExpanded] = useState<string[]>(() => {
    const initial = new Set<string>(defaultExpandedIds ?? []);
    for (const id of collectAncestorIds(groups, activeId)) initial.add(id);
    return Array.from(initial);
  });

  const expandedSet = useMemo(
    () => new Set(controlledExpanded ?? internalExpanded),
    [controlledExpanded, internalExpanded]
  );

  const toggleExpand = (id: string) => {
    const next = new Set(expandedSet);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    const list = Array.from(next);
    if (controlledExpanded === undefined) setInternalExpanded(list);
    onExpandedChange?.(list);
  };

  const renderItem = (item: OreSidebarItem, depth: number) => {
    const hasChildren = Boolean(item.children && item.children.length > 0);
    const active = item.id === activeId;
    const isAncestor = ancestorIds.has(item.id);
    const isExpanded = !collapsed && expandedSet.has(item.id);

    return (
      <div key={item.id} className="ore-sidebar__node">
        <button
          type="button"
          disabled={item.disabled}
          title={collapsed ? item.label : undefined}
          aria-expanded={hasChildren ? isExpanded : undefined}
          aria-current={active ? 'page' : undefined}
          data-active={active ? 'true' : undefined}
          data-ancestor={!active && isAncestor ? 'true' : undefined}
          data-depth={depth}
          className={`ore-sidebar__item${depth > 0 ? ' ore-sidebar__item--child' : ''}`}
          style={!collapsed && depth > 1 ? { paddingLeft: 10 + (depth - 1) * 14 } : undefined}
          onClick={() => {
            if (item.disabled) return;
            sound.play('tab');
            if (hasChildren) {
              if (collapsed) {
                const firstEnabled = item.children!.find((c) => !c.disabled);
                if (firstEnabled) onSelect(firstEnabled.id);
              } else {
                toggleExpand(item.id);
              }
              return;
            }
            onSelect(item.id);
          }}
        >
          {item.icon ? (
            <span className="ore-sidebar__icon" aria-hidden="true">
              {item.icon}
            </span>
          ) : depth === 0 && !collapsed ? (
            <span className="ore-sidebar__icon-spacer" aria-hidden="true" />
          ) : null}

          {!collapsed && (
            <span className="ore-sidebar__label">{item.label}</span>
          )}

          {!collapsed && item.badge !== undefined && (
            <OreBadge tone={item.badgeTone ?? (active ? 'neutral' : accentTone)}>{item.badge}</OreBadge>
          )}

          {!collapsed && hasChildren && (
            <span className="ore-sidebar__chevron" data-open={isExpanded ? 'true' : undefined} aria-hidden="true">
              <OreIcon name="chevron-down" size={12} />
            </span>
          )}
        </button>

        {hasChildren && !collapsed && (
          <div className="ore-sidebar__sub-collapse" data-open={isExpanded ? 'true' : undefined}>
            <div className="ore-sidebar__sub-list">
              <div className="ore-sidebar__sub-well">
                {item.children!.map((child) => renderItem(child, depth + 1))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const rootStyle: React.CSSProperties = {
    width: collapsed ? collapsedWidth : width,
    flexShrink: 0,
    ...(headerHeight !== undefined ? ({ '--_sb-header-h': `${headerHeight}px` } as React.CSSProperties) : {}),
    ...(iconSize !== undefined ? ({ '--_sb-icon-size': `${iconSize}px` } as React.CSSProperties) : {}),
    ...style,
  };

  return (
    <aside
      className={[
        'ore-sidebar',
        `ore-sidebar--${accentTone}`,
        collapsed ? 'ore-sidebar--collapsed' : '',
        docked ? 'ore-sidebar--docked' : '',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={rootStyle}
    >
      {header && <div className="ore-sidebar__header">{header}</div>}
      <nav className="ore-sidebar__body">
        {groups.map((g, gi) => (
          <div key={gi} className="ore-sidebar__group">
            {g.label && !collapsed && <div className="ore-sidebar__group-label">{g.label}</div>}
            {g.items.map((item) => renderItem(item, 0))}
          </div>
        ))}
      </nav>
      {footer && <div className="ore-sidebar__footer">{footer}</div>}
    </aside>
  );
}

/* ==========================================================================
   4. OreFilterChips (Interactive Category / Tag Filter Chip Bar)
   ========================================================================== */
export interface OreFilterChipOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  count?: number;
}

export interface OreFilterChipsProps {
  options: OreFilterChipOption[];
  selected: string[];
  onChange: (next: string[]) => void;
  multiple?: boolean;
}

export function OreFilterChips({
  options,
  selected,
  onChange,
  multiple = true,
}: OreFilterChipsProps) {
  const toggle = (val: string) => {
    if (!multiple) {
      onChange(selected.includes(val) ? [] : [val]);
      return;
    }
    if (selected.includes(val)) {
      onChange(selected.filter((v) => v !== val));
    } else {
      onChange([...selected, val]);
    }
  };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }} role="group" aria-label="Filters">
      {options.map((opt) => {
        const active = selected.includes(opt.value);
        return (
          <OreButton
            key={opt.value}
            size="xs"
            tone={active ? 'primary' : 'neutral'}
            selected={active}
            iconLeft={opt.icon}
            onClick={() => toggle(opt.value)}
          >
            {opt.label}
            {opt.count !== undefined ? ` (${opt.count})` : ''}
          </OreButton>
        );
      })}
    </div>
  );
}
