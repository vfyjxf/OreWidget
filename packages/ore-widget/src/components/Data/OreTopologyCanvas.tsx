import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { OreJoined } from '../../base';
import { OreIcon } from '../../icons';
import { OreButton, OreIconButton } from '../Button/OreButton';
import { OreBadge } from '../Feedback/OreFeedback';
import { OreToolbar } from '../Navigation/OreNavigation';
import {
  DEFAULT_TOPOLOGY_NODE_HEIGHT,
  DEFAULT_TOPOLOGY_NODE_WIDTH,
  DEFAULT_TOPOLOGY_PADDING,
  layoutTopologyTree,
} from './topologyLayout';
import type {
  OreTopologyLayout,
  OreTopologyLayoutJunction,
  OreTopologyLayoutNode,
  OreTopologyLayoutOptions,
} from './topologyLayout';

export interface OreTopologyCanvasLabels {
  nodesBadge?: (count: number) => string;
  hint?: string;
  zoomIn?: string;
  zoomOut?: string;
  fitWidth?: string;
  centerRoot?: string;
  resetZoom?: string;
  expandBranch?: string;
  collapseBranch?: string;
}

export interface OreTopologyCanvasProps<T> {
  root: T;
  getId: (node: T) => string;
  getChildren: (node: T) => readonly T[];
  /** Render the card body inside each positioned node container */
  renderNode: (entry: OreTopologyLayoutNode<T>, ctx: { selected: boolean; select: () => void }) => React.ReactNode;
  /** Optional interactive widget anchored on the orthogonal edge below a parent node */
  renderJunction?: (
    entry: OreTopologyLayoutJunction<T>,
    ctx: { toggleCollapse: () => void }
  ) => React.ReactNode;
  /** Optional floating inspector rendered inside viewport corner when a node is selected */
  renderInspector?: (node: T, ctx: { close: () => void }) => React.ReactNode;
  /** Controlled set of collapsed node ids; omit for built-in uncontrolled collapse state */
  collapsedIds?: ReadonlySet<string>;
  defaultCollapsedIds?: Iterable<string>;
  onToggleCollapse?: (id: string) => void;
  /** Controlled selected node id */
  selectedId?: string | null;
  onSelectNode?: (id: string | null, node: T | null) => void;
  /** Layout geometry options */
  layoutOptions?: OreTopologyLayoutOptions;
  padding?: number;
  minZoom?: number;
  maxZoom?: number;
  /** Viewport height (px or CSS value, default 460) */
  height?: number | string;
  /** Extra toolbar content rendered on the left / right */
  toolbarLeft?: React.ReactNode;
  toolbarRight?: React.ReactNode;
  /** Show built-in toolbar (default true) */
  showToolbar?: boolean;
  /** Enable +, -, 0 keyboard zoom shortcuts (default true) */
  enableKeyboardZoom?: boolean;
  /** Key that triggers auto-fit and re-center when changed (defaults to root id) */
  resetKey?: string | number;
  labels?: OreTopologyCanvasLabels;
  className?: string;
  style?: React.CSSProperties;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Interactive pixel-grid topology canvas with orthogonal SVG routing, drag-to-pan,
 * Ctrl+wheel zoom, branch collapse, mid-edge junction widgets, and optional node inspector.
 */
export function OreTopologyCanvas<T>({
  root,
  getId,
  getChildren,
  renderNode,
  renderJunction,
  renderInspector,
  collapsedIds: controlledCollapsed,
  defaultCollapsedIds,
  onToggleCollapse,
  selectedId: controlledSelectedId,
  onSelectNode,
  layoutOptions,
  padding = DEFAULT_TOPOLOGY_PADDING,
  minZoom = 0.25,
  maxZoom = 1.6,
  height = 460,
  toolbarLeft,
  toolbarRight,
  showToolbar = true,
  enableKeyboardZoom = true,
  resetKey,
  labels,
  className,
  style,
}: OreTopologyCanvasProps<T>) {
  const nodeWidth = layoutOptions?.nodeWidth ?? DEFAULT_TOPOLOGY_NODE_WIDTH;
  const nodeHeight = layoutOptions?.nodeHeight ?? DEFAULT_TOPOLOGY_NODE_HEIGHT;

  const [internalCollapsed, setInternalCollapsed] = useState<Set<string>>(
    () => new Set(defaultCollapsedIds ?? [])
  );
  const [internalSelectedId, setInternalSelectedId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [panning, setPanning] = useState(false);

  const collapsedSet = controlledCollapsed ?? internalCollapsed;
  const selectedId = controlledSelectedId !== undefined ? controlledSelectedId : internalSelectedId;

  const scrollerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const panRef = useRef({
    active: false,
    x: 0,
    y: 0,
    left: 0,
    top: 0,
    moved: false,
    captured: false,
  });

  const handleToggleCollapse = useCallback(
    (id: string) => {
      if (onToggleCollapse) {
        onToggleCollapse(id);
        return;
      }
      setInternalCollapsed((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
    },
    [onToggleCollapse]
  );

  const layout: OreTopologyLayout<T> = useMemo(
    () => layoutTopologyTree(root, { getId, getChildren }, collapsedSet, layoutOptions),
    [root, getId, getChildren, collapsedSet, layoutOptions]
  );

  const selectedNode = useMemo(
    () => layout.nodes.find((entry) => entry.id === selectedId)?.node ?? null,
    [layout.nodes, selectedId]
  );

  const setSelection = useCallback(
    (id: string | null, node: T | null) => {
      if (controlledSelectedId === undefined) setInternalSelectedId(id);
      onSelectNode?.(id, node);
    },
    [controlledSelectedId, onSelectNode]
  );

  const centerRoot = useCallback(
    (targetZoom = zoom) => {
      const el = scrollerRef.current;
      if (!el) return;
      const target = (layout.rootCenterX + padding) * targetZoom - el.clientWidth / 2;
      el.scrollLeft = Math.max(0, target);
      el.scrollTop = 0;
    },
    [layout.rootCenterX, padding, zoom]
  );

  const applyZoom = useCallback(
    (nextZoom: number, anchor: 'center' | 'root' | { x: number; y: number } = 'center') => {
      const clamped = clamp(nextZoom, minZoom, maxZoom);
      const el = scrollerRef.current;
      const canvas = canvasRef.current;
      if (!el || !canvas) {
        setZoom(clamped);
        return;
      }

      const oldZoom = zoom;
      const scrollerRect = el.getBoundingClientRect();
      const canvasRect = canvas.getBoundingClientRect();
      const anchorX = typeof anchor === 'object' ? anchor.x : scrollerRect.left + el.clientWidth / 2;
      const anchorY = typeof anchor === 'object' ? anchor.y : scrollerRect.top + el.clientHeight / 2;
      const canvasX = (anchorX - canvasRect.left) / oldZoom;
      const canvasY = (anchorY - canvasRect.top) / oldZoom;

      setZoom(clamped);

      requestAnimationFrame(() => {
        if (anchor === 'root') {
          centerRoot(clamped);
          return;
        }
        const nextRect = canvas.getBoundingClientRect();
        el.scrollLeft += nextRect.left + canvasX * clamped - anchorX;
        el.scrollTop += nextRect.top + canvasY * clamped - anchorY;
      });
    },
    [zoom, minZoom, maxZoom, centerRoot]
  );

  const fitWidth = useCallback(() => {
    const el = scrollerRef.current;
    if (!el || layout.width <= 0) return;
    const scale = (el.clientWidth - padding * 2) / layout.width;
    applyZoom(Math.min(1, scale), 'root');
  }, [layout.width, padding, applyZoom]);

  const resetView = useCallback(() => {
    setZoom(1);
    requestAnimationFrame(() => centerRoot(1));
  }, [centerRoot]);

  const effectiveResetKey = resetKey ?? getId(root);
  const prevResetKeyRef = useRef<string | number | null>(null);
  useEffect(() => {
    if (prevResetKeyRef.current !== null && prevResetKeyRef.current !== effectiveResetKey) {
      setSelection(null, null);
    }
    prevResetKeyRef.current = effectiveResetKey;
    let innerRaf = 0;
    const outerRaf = requestAnimationFrame(() => {
      const el = scrollerRef.current;
      if (!el || layout.width <= 0) return;
      const autoScale = clamp((el.clientWidth - padding * 2) / layout.width, 0.72, 1);
      setZoom(autoScale);
      innerRaf = requestAnimationFrame(() => centerRoot(autoScale));
    });
    return () => {
      cancelAnimationFrame(outerRaf);
      if (innerRaf) cancelAnimationFrame(innerRaf);
    };
  }, [effectiveResetKey]);

  useEffect(() => {
    if (!enableKeyboardZoom) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && (['INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName) || target.isContentEditable)) {
        return;
      }
      if (event.key === '+' || event.key === '=') {
        event.preventDefault();
        applyZoom(zoom * 1.2);
      } else if (event.key === '-') {
        event.preventDefault();
        applyZoom(zoom / 1.2);
      } else if (event.key === '0') {
        event.preventDefault();
        resetView();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enableKeyboardZoom, zoom, applyZoom, resetView]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      const factor = event.deltaY < 0 ? 1.15 : 1 / 1.15;
      applyZoom(zoom * factor, { x: event.clientX, y: event.clientY });
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [zoom, applyZoom]);

  const startPan = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const target = event.target as HTMLElement;
    if (
      target.closest(
        'select, button, input, textarea, .ore-select, .ore-topology__inspector, .ore-topology__junction'
      )
    ) {
      return;
    }
    const el = scrollerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (event.clientX - rect.left > el.clientWidth || event.clientY - rect.top > el.clientHeight) {
      return;
    }
    panRef.current = {
      active: true,
      x: event.clientX,
      y: event.clientY,
      left: el.scrollLeft,
      top: el.scrollTop,
      moved: false,
      captured: false,
    };
  };

  const movePan = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!panRef.current.active) return;
    const el = scrollerRef.current;
    if (!el) return;
    const dx = event.clientX - panRef.current.x;
    const dy = event.clientY - panRef.current.y;
    if (!panRef.current.moved) {
      if (Math.abs(dx) <= 4 && Math.abs(dy) <= 4) return;
      panRef.current.moved = true;
      if (!panRef.current.captured) {
        el.setPointerCapture(event.pointerId);
        panRef.current.captured = true;
      }
      setPanning(true);
    }
    el.scrollLeft = panRef.current.left - dx;
    el.scrollTop = panRef.current.top - dy;
  };

  const endPan = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!panRef.current.active) return;
    panRef.current.active = false;
    setPanning(false);
    const el = scrollerRef.current;
    if (panRef.current.captured && el?.hasPointerCapture(event.pointerId)) {
      el.releasePointerCapture(event.pointerId);
    }
    panRef.current.captured = false;
    if (panRef.current.moved) {
      requestAnimationFrame(() => {
        panRef.current.moved = false;
      });
    }
  };

  const canvasWidth = layout.width + padding * 2;
  const canvasHeight = layout.height + padding * 2;

  return (
    <div className={`ore-topology${className ? ` ${className}` : ''}`} style={style}>
      {showToolbar && (
        <OreToolbar className="ore-topology__toolbar">
          <div className="ore-topology__toolbar-left">
            <OreBadge tone="neutral">
              {labels?.nodesBadge ? labels.nodesBadge(layout.nodes.length) : `${layout.nodes.length} nodes`}
            </OreBadge>
            {labels?.hint !== '' && (
              <span className="ore-topology__hint">
                {labels?.hint ?? 'Drag to pan · Ctrl+Wheel to zoom'}
              </span>
            )}
            {toolbarLeft}
          </div>

          <div className="ore-topology__toolbar-right">
            {toolbarRight}
            <OreJoined>
              <OreIconButton
                size="xs"
                tone="neutral"
                aria-label={labels?.zoomOut ?? 'Zoom out'}
                icon={<OreIcon name="minus" size={11} />}
                onClick={() => applyZoom(zoom / 1.2)}
              />
              <OreButton
                size="xs"
                tone="neutral"
                aria-label={labels?.resetZoom ?? 'Reset zoom'}
                onClick={resetView}
              >
                {Math.round(zoom * 100)}%
              </OreButton>
              <OreIconButton
                size="xs"
                tone="neutral"
                aria-label={labels?.zoomIn ?? 'Zoom in'}
                icon={<OreIcon name="plus" size={11} />}
                onClick={() => applyZoom(zoom * 1.2)}
              />
            </OreJoined>
            <OreJoined>
              <OreButton size="xs" tone="neutral" onClick={fitWidth}>
                {labels?.fitWidth ?? 'Fit'}
              </OreButton>
              <OreButton size="xs" tone="neutral" onClick={() => centerRoot(zoom)}>
                {labels?.centerRoot ?? 'Center'}
              </OreButton>
            </OreJoined>
          </div>
        </OreToolbar>
      )}

      <div className="ore-topology__viewport" style={{ height }}>
        <div
          ref={scrollerRef}
          className={`ore-topology__scroller${panning ? ' ore-topology__scroller--panning' : ''}`}
          onPointerDown={startPan}
          onPointerMove={movePan}
          onPointerUp={endPan}
          onPointerCancel={endPan}
          onClick={(e) => {
            if (panRef.current.moved) {
              panRef.current.moved = false;
              return;
            }
            const target = e.target as HTMLElement;
            if (!target.closest('.ore-topology__node, .ore-topology__inspector')) {
              setSelection(null, null);
            }
          }}
        >
          <div
            className="ore-topology__stage"
            style={{
              width: canvasWidth * zoom,
              height: canvasHeight * zoom,
            }}
          >
            <div
              ref={canvasRef}
              className="ore-topology__canvas"
              style={{
                width: canvasWidth,
                height: canvasHeight,
                transform: `scale(${zoom})`,
                transformOrigin: '0 0',
              }}
            >
              <svg
                className="ore-topology__edges"
                width={canvasWidth}
                height={canvasHeight}
                viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
                aria-hidden="true"
              >
                <g transform={`translate(${padding}, ${padding})`}>
                  {layout.edges.map((edge) => (
                    <path key={edge.id} d={edge.d} className="ore-topology__edge-path" />
                  ))}
                </g>
              </svg>

              {layout.nodes.map((entry) => {
                const isSelected = selectedId === entry.id;
                return (
                  <div
                    key={entry.id}
                    className={`ore-topology__node${isSelected ? ' ore-topology__node--selected' : ''}`}
                    style={{
                      left: entry.x + padding,
                      top: entry.y + padding,
                      width: nodeWidth,
                      minHeight: nodeHeight,
                    }}
                    onClick={() => {
                      if (panRef.current.moved) return;
                      setSelection(isSelected ? null : entry.id, isSelected ? null : entry.node);
                    }}
                  >
                    {renderNode(entry, {
                      selected: isSelected,
                      select: () => setSelection(entry.id, entry.node),
                    })}
                  </div>
                );
              })}

              {layout.junctions.map((entry) => (
                <div
                  key={`junction-${entry.id}`}
                  className="ore-topology__junction"
                  style={{
                    left: entry.x + padding,
                    top: entry.y + padding,
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  {renderJunction ? (
                    renderJunction(entry, {
                      toggleCollapse: () => handleToggleCollapse(entry.id),
                    })
                  ) : (
                    <button
                      type="button"
                      className={`ore-topology__toggle${entry.collapsed ? ' ore-topology__toggle--collapsed' : ''}`}
                      aria-label={
                        entry.collapsed
                          ? labels?.expandBranch ?? 'Expand branch'
                          : labels?.collapseBranch ?? 'Collapse branch'
                      }
                      onClick={() => handleToggleCollapse(entry.id)}
                    >
                      {entry.collapsed ? `+${entry.descendantCount}` : '−'}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {selectedNode && renderInspector && (
          <div className="ore-topology__inspector">
            {renderInspector(selectedNode, { close: () => setSelection(null, null) })}
          </div>
        )}
      </div>
    </div>
  );
}
