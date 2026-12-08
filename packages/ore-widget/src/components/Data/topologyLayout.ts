export interface OreTopologyNodeBase {
  id: string;
  children?: readonly OreTopologyNodeBase[];
}

export interface OreTopologyLayoutOptions {
  nodeWidth?: number;
  nodeHeight?: number;
  horizontalGap?: number;
  verticalGap?: number;
  /** Vertical offset from parent bottom edge to junction widget center */
  junctionOffset?: number;
  /** Vertical offset from parent bottom edge to horizontal orthogonal branch rail */
  branchOffset?: number;
  /** Extra height reserved below a collapsed junction capsule */
  junctionClearance?: number;
}

export interface OreTopologyLayoutNode<T> {
  id: string;
  node: T;
  x: number;
  y: number;
  depth: number;
  centerX: number;
  collapsed: boolean;
  descendantCount: number;
}

export interface OreTopologyLayoutEdge {
  id: string;
  sourceId: string;
  targetId: string;
  d: string;
}

export interface OreTopologyLayoutJunction<T> {
  id: string;
  node: T;
  x: number;
  y: number;
  collapsed: boolean;
  descendantCount: number;
}

export interface OreTopologyLayout<T> {
  nodes: OreTopologyLayoutNode<T>[];
  edges: OreTopologyLayoutEdge[];
  junctions: OreTopologyLayoutJunction<T>[];
  width: number;
  height: number;
  rootCenterX: number;
  maxDepth: number;
}

export const DEFAULT_TOPOLOGY_NODE_WIDTH = 264;
export const DEFAULT_TOPOLOGY_NODE_HEIGHT = 114;
export const DEFAULT_TOPOLOGY_H_GAP = 28;
export const DEFAULT_TOPOLOGY_V_GAP = 88;
export const DEFAULT_TOPOLOGY_PADDING = 24;

/**
 * Pure orthogonal top-down tree layout algorithm supporting branch collapse,
 * centered parent placement over child spans, and mid-edge junction anchors.
 */
export function layoutTopologyTree<T>(
  root: T,
  accessors: {
    getId: (node: T) => string;
    getChildren: (node: T) => readonly T[];
  },
  collapsedIds?: ReadonlySet<string>,
  options?: OreTopologyLayoutOptions
): OreTopologyLayout<T> {
  const nodeWidth = options?.nodeWidth ?? DEFAULT_TOPOLOGY_NODE_WIDTH;
  const nodeHeight = options?.nodeHeight ?? DEFAULT_TOPOLOGY_NODE_HEIGHT;
  const hGap = options?.horizontalGap ?? DEFAULT_TOPOLOGY_H_GAP;
  const vGap = options?.verticalGap ?? DEFAULT_TOPOLOGY_V_GAP;
  const junctionOffset = options?.junctionOffset ?? Math.round(vGap * 0.375);
  const branchOffset = options?.branchOffset ?? Math.round(vGap * 0.75);
  const junctionClearance = options?.junctionClearance ?? 26;

  const { getId, getChildren } = accessors;
  const widths = new Map<string, number>();
  const descendants = new Map<string, number>();

  function countDescendants(node: T, trail: Set<string>): number {
    const id = getId(node);
    if (trail.has(id)) return 0;
    const nextTrail = new Set(trail);
    nextTrail.add(id);
    let count = 0;
    for (const child of getChildren(node)) {
      const childId = getId(child);
      if (nextTrail.has(childId)) continue;
      count += 1 + countDescendants(child, nextTrail);
    }
    return count;
  }

  function measure(node: T, trail: Set<string>): number {
    const id = getId(node);
    if (trail.has(id)) return nodeWidth;
    const nextTrail = new Set(trail);
    nextTrail.add(id);

    const children = getChildren(node).filter((c) => !nextTrail.has(getId(c)));
    const descCount = countDescendants(node, trail);
    descendants.set(id, descCount);
    const isCollapsed = Boolean(collapsedIds?.has(id));

    if (children.length === 0 || isCollapsed) {
      widths.set(id, nodeWidth);
      return nodeWidth;
    }

    const childrenWidth =
      children.reduce((sum, child) => sum + measure(child, nextTrail), 0) +
      hGap * (children.length - 1);
    const width = Math.max(nodeWidth, childrenWidth);
    widths.set(id, width);
    return width;
  }

  measure(root, new Set());

  const nodes: OreTopologyLayoutNode<T>[] = [];
  const edges: OreTopologyLayoutEdge[] = [];
  const junctions: OreTopologyLayoutJunction<T>[] = [];
  let maxDepth = 0;

  function place(node: T, left: number, depth: number, trail: Set<string>): number {
    const id = getId(node);
    maxDepth = Math.max(maxDepth, depth);
    const nextTrail = new Set(trail);
    nextTrail.add(id);

    const children = getChildren(node).filter((c) => !nextTrail.has(getId(c)));
    const width = widths.get(id) ?? nodeWidth;
    const y = depth * (nodeHeight + vGap);
    const descCount = descendants.get(id) ?? 0;
    const isCollapsed = Boolean(collapsedIds?.has(id)) && children.length > 0;

    if (children.length === 0 || isCollapsed) {
      const centerX = left + width / 2;
      nodes.push({
        id,
        node,
        x: centerX - nodeWidth / 2,
        y,
        depth,
        centerX,
        collapsed: isCollapsed,
        descendantCount: descCount,
      });

      if (isCollapsed) {
        const parentBottom = y + nodeHeight;
        const junctionY = parentBottom + junctionOffset;
        edges.push({
          id: `${id}->collapsed`,
          sourceId: id,
          targetId: `${id}:collapsed`,
          d: `M ${centerX} ${parentBottom} V ${junctionY}`,
        });
        junctions.push({
          id,
          node,
          x: centerX,
          y: junctionY,
          collapsed: true,
          descendantCount: descCount,
        });
      }

      return centerX;
    }

    const childrenWidth =
      children.reduce((sum, child) => sum + (widths.get(getId(child)) ?? nodeWidth), 0) +
      hGap * (children.length - 1);
    let childLeft = left + (width - childrenWidth) / 2;
    const childCenters: Array<{ child: T; childId: string; centerX: number }> = [];

    for (const child of children) {
      const childId = getId(child);
      const childWidth = widths.get(childId) ?? nodeWidth;
      const childCenter = place(child, childLeft, depth + 1, nextTrail);
      childCenters.push({ child, childId, centerX: childCenter });
      childLeft += childWidth + hGap;
    }

    const centerX = (childCenters[0]!.centerX + childCenters[childCenters.length - 1]!.centerX) / 2;
    nodes.push({
      id,
      node,
      x: centerX - nodeWidth / 2,
      y,
      depth,
      centerX,
      collapsed: false,
      descendantCount: descCount,
    });

    const parentBottom = y + nodeHeight;
    const junctionY = parentBottom + junctionOffset;
    const branchY = parentBottom + branchOffset;
    const childTop = (depth + 1) * (nodeHeight + vGap);

    for (const { childId, centerX: childCenter } of childCenters) {
      edges.push({
        id: `${id}->${childId}`,
        sourceId: id,
        targetId: childId,
        d: `M ${centerX} ${parentBottom} V ${branchY} H ${childCenter} V ${childTop}`,
      });
    }

    junctions.push({
      id,
      node,
      x: centerX,
      y: junctionY,
      collapsed: false,
      descendantCount: descCount,
    });

    return centerX;
  }

  place(root, 0, 0, new Set());

  const rootId = getId(root);
  const rootEntry = nodes.find((entry) => entry.id === rootId) ?? nodes[0]!;
  const maxNodeBottom = nodes.reduce((m, n) => Math.max(m, n.y + nodeHeight), 0);
  const maxJunctionBottom = junctions.reduce((m, j) => Math.max(m, j.y + junctionClearance), 0);

  return {
    nodes,
    edges,
    junctions,
    width: widths.get(rootId) ?? nodeWidth,
    height: Math.max(maxNodeBottom, maxJunctionBottom),
    rootCenterX: rootEntry.centerX,
    maxDepth,
  };
}
