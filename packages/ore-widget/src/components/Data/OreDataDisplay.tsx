import React, { useMemo, useState } from 'react';
import { OreSurface } from '../../base';
import { OreIcon } from '../../icons';
import type { OreIconName } from '../../icons';
import { useOreSound } from '../../audio/OreSoundProvider';
import { OreButton, OreIconButton } from '../Button/OreButton';
import { OreBadge } from '../Feedback/OreFeedback';
import type { OreBadgeTone } from '../Feedback/OreFeedback';
import { OreProgressBar } from '../Game/OreHud';
import type { OreProgressTone } from '../Game/OreHud';

/* ==========================================================================
   1. OreTable (Sortable, Striped, Selectable OreUI Data Table)
   ========================================================================== */
export interface OreTableColumn<T> {
  key: string;
  header: React.ReactNode;
  width?: number | string;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  sortValue?: (row: T) => string | number;
  render?: (row: T, index: number) => React.ReactNode;
}

export interface OreTableProps<T extends { id: string | number }> {
  columns: OreTableColumn<T>[];
  data: T[];
  compact?: boolean;
  striped?: boolean;
  selectedId?: string | number | null;
  onRowClick?: (row: T) => void;
  emptyText?: string;
}

export function OreTable<T extends { id: string | number }>({
  columns,
  data,
  compact = false,
  striped = true,
  selectedId,
  onRowClick,
  emptyText = 'No records found.',
}: OreTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const sound = useOreSound();

  const sorted = useMemo(() => {
    if (!sortKey) return data;
    const col = columns.find((c) => c.key === sortKey);
    if (!col) return data;
    return [...data].sort((a, b) => {
      const va = col.sortValue ? col.sortValue(a) : String((a as Record<string, unknown>)[sortKey] ?? '');
      const vb = col.sortValue ? col.sortValue(b) : String((b as Record<string, unknown>)[sortKey] ?? '');
      const cmp =
        typeof va === 'number' && typeof vb === 'number'
          ? va - vb
          : String(va).localeCompare(String(vb));
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [data, columns, sortKey, sortDir]);

  const toggleSort = (key: string) => {
    sound.play('click');
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  return (
    <div className="ore-table-wrap">
      <table className={`ore-table${compact ? ' ore-table--compact' : ''}${striped ? ' ore-table--striped' : ''}`}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                style={{ width: col.width, textAlign: col.align ?? 'left' }}
                data-sortable={col.sortable ? 'true' : undefined}
                onClick={col.sortable ? () => toggleSort(col.key) : undefined}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  {col.header}
                  {col.sortable && (
                    <OreIcon
                      name={sortKey === col.key ? (sortDir === 'asc' ? 'chevron-up' : 'chevron-down') : 'ui-sort'}
                      size={11}
                      style={{ opacity: sortKey === col.key ? 1 : 0.45 }}
                    />
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr>
              <td colSpan={columns.length} style={{ textAlign: 'center', padding: 24, color: 'var(--ore-muted)' }}>
                {emptyText}
              </td>
            </tr>
          ) : (
            sorted.map((row, i) => (
              <tr
                key={row.id}
                data-clickable={onRowClick ? 'true' : undefined}
                data-selected={selectedId === row.id ? 'true' : undefined}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
              >
                {columns.map((col) => (
                  <td key={col.key} style={{ textAlign: col.align ?? 'left' }}>
                    {col.render ? col.render(row, i) : String((row as Record<string, unknown>)[col.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

/* ==========================================================================
   2. OreStatCard (KPI Telemetry Metric Card)
   ========================================================================== */
export interface OreStatCardProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  delta?: string;
  deltaTone?: OreBadgeTone;
  subtitle?: string;
  progress?: number;
  progressTone?: OreProgressTone;
}

export function OreStatCard({
  label,
  value,
  icon,
  delta,
  deltaTone = 'primary',
  subtitle,
  progress,
  progressTone = 'primary',
}: OreStatCardProps) {
  return (
    <OreSurface variant="elevated" padding="md" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ore-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          {label}
        </span>
        {icon}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.1 }}>{value}</span>
        {delta && <OreBadge tone={deltaTone}>{delta}</OreBadge>}
      </div>
      {subtitle && <div style={{ fontSize: 11.5, color: 'var(--ore-muted)' }}>{subtitle}</div>}
      {progress !== undefined && <OreProgressBar value={progress} tone={progressTone} height={12} />}
    </OreSurface>
  );
}

/* ==========================================================================
   3. OreKeyValueList (Structured Metadata / World Spec Rows + Copy Button)
   ========================================================================== */
export interface OreKeyValueItem {
  label: string;
  value: React.ReactNode;
  copyText?: string;
}

export interface OreKeyValueListProps {
  items: OreKeyValueItem[];
  columns?: 1 | 2;
}

export function OreKeyValueList({ items, columns = 1 }: OreKeyValueListProps) {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const sound = useOreSound();

  const handleCopy = (idx: number, text: string) => {
    sound.play('click');
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedIdx(idx);
    window.setTimeout(() => setCopiedIdx((c) => (c === idx ? null : c)), 1400);
  };

  return (
    <OreSurface variant="well" padding="sm">
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: columns === 2 ? 'repeat(auto-fit, minmax(220px, 1fr))' : '1fr',
          gap: '6px 16px',
        }}
      >
        {items.map((item, idx) => (
          <div
            key={item.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              padding: '5px 4px',
              borderBottom: '1px solid var(--ore-rule)',
            }}
          >
            <span style={{ fontSize: 12, color: 'var(--ore-muted)', flexShrink: 0 }}>{item.label}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 600 }}>
              <span>{item.value}</span>
              {item.copyText && (
                <OreIconButton
                  size="xs"
                  tone="neutral"
                  aria-label={`Copy ${item.label}`}
                  icon={<OreIcon name={copiedIdx === idx ? 'check' : 'copy'} size={11} />}
                  onClick={() => handleCopy(idx, item.copyText!)}
                />
              )}
            </span>
          </div>
        ))}
      </div>
    </OreSurface>
  );
}

/* ==========================================================================
   4. OreAvatar & OreAvatarGroup (Square Pixel Player/Profile Avatar)
   ========================================================================== */
export type OreAvatarStatus = 'online' | 'away' | 'busy' | 'offline';

const AVATAR_SIZE: Record<'xs' | 'sm' | 'md' | 'lg', number> = { xs: 24, sm: 32, md: 40, lg: 52 };
const STATUS_COLOR: Record<OreAvatarStatus, string> = {
  online: '#52C44B',
  away: '#E5AA2E',
  busy: '#E0484D',
  offline: '#6D717A',
};

export interface OreAvatarProps {
  name: string;
  src?: string;
  icon?: OreIconName;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  status?: OreAvatarStatus;
  bg?: string;
}

export function OreAvatar({ name, src, icon, size = 'md', status, bg }: OreAvatarProps) {
  const px = AVATAR_SIZE[size];
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <span
      className="ore-avatar"
      title={name}
      style={{
        width: px,
        height: px,
        fontSize: Math.round(px * 0.36),
        background: bg ?? undefined,
      }}
    >
      {src ? (
        <img
          src={src}
          alt={name}
          className="ore-pixel-crisp"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : icon ? (
        <OreIcon name={icon} size={Math.round(px * 0.65)} />
      ) : (
        initials
      )}
      {status && (
        <span
          className="ore-avatar__status"
          aria-label={status}
          style={{ background: STATUS_COLOR[status] }}
        />
      )}
    </span>
  );
}

export interface OreAvatarGroupProps {
  avatars: OreAvatarProps[];
  max?: number;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

export function OreAvatarGroup({ avatars, max = 4, size = 'sm' }: OreAvatarGroupProps) {
  const shown = avatars.slice(0, max);
  const rest = avatars.length - shown.length;
  const px = AVATAR_SIZE[size];

  return (
    <span className="ore-avatar-group">
      {shown.map((a, i) => (
        <OreAvatar key={`${a.name}-${i}`} {...a} size={size} />
      ))}
      {rest > 0 && (
        <span className="ore-avatar" style={{ width: px, height: px, fontSize: 11, background: 'var(--ore-bg-header)' }}>
          +{rest}
        </span>
      )}
    </span>
  );
}

/* ==========================================================================
   5. OreEmptyState (Zero-Data / Empty World / Empty Chest Placeholder)
   ========================================================================== */
export interface OreEmptyStateProps {
  title: string;
  description?: string;
  /** Built-in OreIcon name OR any custom ReactNode (e.g. sprite/image) */
  icon?: OreIconName | React.ReactNode;
  action?: React.ReactNode;
}

export function OreEmptyState({ title, description, icon, action }: OreEmptyStateProps) {
  return (
    <OreSurface
      variant="well"
      padding="lg"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: 10,
        padding: '28px 20px',
      }}
    >
      {typeof icon === 'string' ? (
        <OreIcon name={icon as OreIconName} size={36} />
      ) : icon ? (
        icon
      ) : (
        <OreIcon name="chest-dim" size={36} />
      )}
      <div style={{ fontSize: 14, fontWeight: 700 }}>{title}</div>
      {description && (
        <div style={{ fontSize: 12, color: 'var(--ore-muted)', maxWidth: 360 }}>{description}</div>
      )}
      {action && <div style={{ marginTop: 4, display: 'flex', gap: 8, flexWrap: 'wrap' }}>{action}</div>}
    </OreSurface>
  );
}

/* ==========================================================================
   6. OreCodeBlock (NBT / JSON / Command Snippet Viewer with Copy Button)
   ========================================================================== */
export interface OreCodeBlockProps {
  code: string;
  filename?: string;
  language?: string;
  showLineNumbers?: boolean;
}

export function OreCodeBlock({
  code,
  filename,
  language = 'json',
  showLineNumbers = true,
}: OreCodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const sound = useOreSound();
  const lines = code.replace(/\n$/, '').split('\n');

  const copy = () => {
    sound.play('click');
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="ore-codeblock">
      <div className="ore-codeblock__header">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
          <OreIcon name="pixel-terminal" size={14} />
          <span>{filename ?? language.toUpperCase()}</span>
        </span>
        <OreButton size="xs" tone="neutral" iconLeft={<OreIcon name={copied ? 'check' : 'copy'} size={11} />} onClick={copy}>
          {copied ? 'Copied' : 'Copy'}
        </OreButton>
      </div>
      <pre className="ore-codeblock__pre">
        <code>
          {lines.map((line, i) => (
            <span key={i} className="ore-codeblock__line">
              {showLineNumbers && <span className="ore-codeblock__num">{i + 1}</span>}
              <span>{line || ' '}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

/* ==========================================================================
   7. OreTimeline (Server Audit / Changelog / World History Feed)
   ========================================================================== */
export interface OreTimelineItem {
  id: string;
  title: string;
  timestamp: string;
  description?: string;
  tone?: 'primary' | 'accent' | 'warning' | 'danger' | 'epic';
  icon?: React.ReactNode;
}

const TIMELINE_NODE_COLOR: Record<NonNullable<OreTimelineItem['tone']>, string> = {
  primary: 'var(--ore-b-primary-face)',
  accent: 'var(--ore-b-accent-face)',
  warning: '#C98A16',
  danger: 'var(--ore-b-danger-face)',
  epic: 'var(--ore-b-realms-face)',
};

export function OreTimeline({ items }: { items: OreTimelineItem[] }) {
  return (
    <div className="ore-timeline">
      {items.map((item, idx) => (
        <div key={item.id} className="ore-timeline__item">
          <div className="ore-timeline__rail">
            <span
              className="ore-timeline__node"
              style={{ background: TIMELINE_NODE_COLOR[item.tone ?? 'primary'] }}
            />
            {idx < items.length - 1 && <span className="ore-timeline__line" />}
          </div>
          <div style={{ flex: 1, minWidth: 0, marginTop: -2 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 700, minWidth: 0 }}>
                {item.icon}
                <span>{item.title}</span>
              </span>
              <span style={{ fontSize: 11, color: 'var(--ore-muted)', whiteSpace: 'nowrap', flexShrink: 0 }}>{item.timestamp}</span>
            </div>
            {item.description && (
              <div style={{ fontSize: 12, color: 'var(--ore-muted)', marginTop: 2 }}>{item.description}</div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ==========================================================================
   8. OreTreeView (Nested Behavior Pack / NBT / File Explorer)
   ========================================================================== */
export interface OreTreeNode {
  id: string;
  label: string;
  icon?: OreIconName;
  badge?: string;
  children?: OreTreeNode[];
}

export interface OreTreeViewProps {
  nodes: OreTreeNode[];
  selectedId?: string;
  defaultExpandedIds?: string[];
  onSelect?: (node: OreTreeNode) => void;
}

export function OreTreeView({
  nodes,
  selectedId: controlledSelected,
  defaultExpandedIds = [],
  onSelect,
}: OreTreeViewProps) {
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(defaultExpandedIds));
  const [internalSel, setInternalSel] = useState<string | undefined>(undefined);
  const sound = useOreSound();
  const activeId = controlledSelected ?? internalSel;

  const toggle = (id: string) => {
    sound.play('click');
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const renderNodes = (list: OreTreeNode[], depth: number): React.ReactNode =>
    list.map((node) => {
      const hasChildren = Boolean(node.children && node.children.length > 0);
      const isOpen = expanded.has(node.id);
      return (
        <div key={node.id}>
          <button
            type="button"
            className="ore-tree__row"
            data-selected={activeId === node.id ? 'true' : undefined}
            style={{ paddingLeft: 8 + depth * 18 }}
            onClick={() => {
              if (hasChildren) toggle(node.id);
              if (controlledSelected === undefined) setInternalSel(node.id);
              onSelect?.(node);
            }}
          >
            {hasChildren ? (
              <OreIcon name={isOpen ? 'chevron-down' : 'chevron-right'} size={11} />
            ) : (
              <span style={{ width: 11, display: 'inline-block' }} />
            )}
            <OreIcon name={node.icon ?? (hasChildren ? 'ui-storage' : 'pixel-scroll')} size={15} />
            <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {node.label}
            </span>
            {node.badge && <OreBadge tone="neutral">{node.badge}</OreBadge>}
          </button>
          {hasChildren && isOpen && renderNodes(node.children!, depth + 1)}
        </div>
      );
    });

  return (
    <OreSurface variant="well" padding="sm">
      <div role="tree" className="ore-tree">
        {renderNodes(nodes, 0)}
      </div>
    </OreSurface>
  );
}

/* ==========================================================================
   9. OreSkeleton (Stepped Pixel Loading Placeholder)
   ========================================================================== */
export interface OreSkeletonProps {
  width?: number | string;
  height?: number | string;
  lines?: number;
}

export function OreSkeleton({ width = '100%', height = 14, lines = 1 }: OreSkeletonProps) {
  if (lines <= 1) {
    return <span className="ore-skeleton" aria-hidden="true" style={{ width, height }} />;
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width }} aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => (
        <span
          key={i}
          className="ore-skeleton"
          style={{ width: i === lines - 1 ? '68%' : '100%', height }}
        />
      ))}
    </div>
  );
}
