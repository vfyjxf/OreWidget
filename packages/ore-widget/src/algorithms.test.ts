import { describe, expect, it } from 'vitest';
import {
  clampAndRoundOreNumber,
  formatOreNumericDraft,
  layoutTopologyTree,
} from './index';

interface DemoNode {
  id: string;
  children: DemoNode[];
}

const accessors = {
  getId: (n: DemoNode) => n.id,
  getChildren: (n: DemoNode) => n.children,
};

describe('layoutTopologyTree algorithm', () => {
  it('centers parent horizontally over uneven child subtrees without horizontal overlap', () => {
    const tree: DemoNode = {
      id: 'root',
      children: [
        {
          id: 'left',
          children: [
            { id: 'l1', children: [] },
            { id: 'l2', children: [] },
          ],
        },
        { id: 'right', children: [] },
      ],
    };

    const layout = layoutTopologyTree(tree, accessors, undefined, {
      nodeWidth: 200,
      nodeHeight: 100,
      horizontalGap: 20,
      verticalGap: 80,
    });

    const byId = new Map(layout.nodes.map((n) => [n.id, n]));
    const left = byId.get('left')!;
    const right = byId.get('right')!;
    const root = byId.get('root')!;
    const l1 = byId.get('l1')!;
    const l2 = byId.get('l2')!;

    // Left subtree width = 200 + 20 + 200 = 420; right node starts at 440
    expect(l2.x).toBe(l1.x + 220);
    expect(right.x).toBeGreaterThanOrEqual(l2.x + 220);
    expect(left.centerX).toBe((l1.centerX + l2.centerX) / 2);
    expect(root.centerX).toBe((left.centerX + right.centerX) / 2);
    expect(layout.rootCenterX).toBe(root.centerX);
    expect(layout.maxDepth).toBe(2);
    expect(root.descendantCount).toBe(4);
    expect(left.descendantCount).toBe(2);
  });

  it('prunes collapsed subtrees, shrinks total width, and preserves descendant count on collapsed junction', () => {
    const tree: DemoNode = {
      id: 'root',
      children: [
        {
          id: 'branch',
          children: [
            { id: 'c1', children: [] },
            { id: 'c2', children: [] },
            { id: 'c3', children: [] },
          ],
        },
        { id: 'leaf', children: [] },
      ],
    };

    const expanded = layoutTopologyTree(tree, accessors);
    const collapsed = layoutTopologyTree(tree, accessors, new Set(['branch']));

    expect(expanded.nodes).toHaveLength(6);
    expect(collapsed.nodes).toHaveLength(3);
    expect(collapsed.width).toBeLessThan(expanded.width);

    const branchJunction = collapsed.junctions.find((j) => j.id === 'branch');
    expect(branchJunction).toBeDefined();
    expect(branchJunction!.collapsed).toBe(true);
    expect(branchJunction!.descendantCount).toBe(3);
  });

  it('guards against cyclic graphs without infinite recursion', () => {
    const a: DemoNode = { id: 'a', children: [] };
    const b: DemoNode = { id: 'b', children: [a] };
    a.children.push(b);

    const layout = layoutTopologyTree(a, accessors);
    expect(layout.nodes.map((n) => n.id)).toEqual(['b', 'a']);
    expect(layout.edges).toHaveLength(1);
  });
});

describe('OreNumberInput numeric normalization algorithm', () => {
  it('clamps bounds, rounds to precision, and eliminates negative zero', () => {
    expect(clampAndRoundOreNumber(12.3456, { min: 0, max: 100, precision: 2 })).toBe(12.35);
    expect(clampAndRoundOreNumber(-5, { min: 0, max: 100, precision: 2 })).toBe(0);
    expect(clampAndRoundOreNumber(150, { min: 0, max: 100 })).toBe(100);
    expect(Object.is(clampAndRoundOreNumber(-0.001, { precision: 2 }), -0)).toBe(false);
    expect(clampAndRoundOreNumber(-0.001, { precision: 2 })).toBe(0);
  });

  it('formats numeric draft strings cleanly and returns empty for null/undefined/NaN', () => {
    expect(formatOreNumericDraft(undefined)).toBe('');
    expect(formatOreNumericDraft(null)).toBe('');
    expect(formatOreNumericDraft(Number.NaN)).toBe('');
    expect(formatOreNumericDraft(3.14159, 2)).toBe('3.14');
    expect(formatOreNumericDraft(10, 2)).toBe('10');
  });
});
