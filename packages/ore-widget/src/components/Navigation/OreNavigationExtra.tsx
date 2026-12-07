import React from 'react';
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
   3. OreSidebar (Grouped App / Bedrock Settings Navigation Rail)
   ========================================================================== */
export interface OreSidebarItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  disabled?: boolean;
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
}

export function OreSidebar({
  groups,
  activeId,
  onSelect,
  header,
  footer,
  width = 220,
}: OreSidebarProps) {
  const sound = useOreSound();
  return (
    <aside className="ore-sidebar" style={{ width, flexShrink: 0 }}>
      {header && (
        <div style={{ padding: '10px 12px', borderBottom: '2px solid var(--ore-rule)', background: 'var(--ore-bg-header)' }}>
          {header}
        </div>
      )}
      <div style={{ padding: 6, flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
        {groups.map((g, gi) => (
          <div key={gi} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {g.label && <div className="ore-sidebar__group-label">{g.label}</div>}
            {g.items.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={item.disabled}
                  data-active={active ? 'true' : undefined}
                  className="ore-sidebar__item"
                  onClick={() => {
                    if (item.disabled) return;
                    sound.play('tab');
                    onSelect(item.id);
                  }}
                >
                  {item.icon}
                  <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.label}
                  </span>
                  {item.badge !== undefined && (
                    <OreBadge tone={active ? 'neutral' : 'primary'}>{item.badge}</OreBadge>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      {footer && (
        <div style={{ padding: '8px 10px', borderTop: '2px solid var(--ore-rule)', background: 'var(--ore-bg-footer)' }}>
          {footer}
        </div>
      )}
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
