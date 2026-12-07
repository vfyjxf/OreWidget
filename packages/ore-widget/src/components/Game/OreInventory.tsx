import React, { useEffect, useState } from 'react';
import { OreGrid, OreSlotFrame, OreSurface } from '../../base';
import { useOreSound } from '../../audio/OreSoundProvider';
import { OreTooltip, RARITY_COLOR } from './OreTooltip';
import type { OreItemRarity, OreTooltipVariant } from './OreTooltip';

export interface OreInventoryItem {
  id: string;
  /** Optional item type identifier used for merging identical stacks (defaults to src or name) */
  itemKey?: string;
  /** Custom visual icon/sprite element rendered inside the slot */
  icon?: React.ReactNode;
  /** Convenience image URL rendered crisp & pixelated inside the slot */
  src?: string;
  name: string;
  count?: number;
  maxStack?: number;
  /** 0..100 durability percentage */
  durability?: number;
  rarity?: OreItemRarity;
  enchanted?: boolean;
  enchantments?: string[];
  stats?: string[];
  lore?: string[];
}

export interface OreSlotProps {
  item?: OreInventoryItem | null;
  size?: number;
  standalone?: boolean;
  selected?: boolean;
  picked?: boolean;
  hotkey?: string | number;
  showTooltip?: boolean;
  tooltipVariant?: OreTooltipVariant;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onContextMenu?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onHoverItem?: (item: OreInventoryItem | null) => void;
}

function durabilityColor(pct: number): string {
  if (pct > 60) return '#52E048';
  if (pct > 30) return '#F2C94C';
  return '#E84141';
}

export function OreSlot({
  item = null,
  size = 44,
  standalone = true,
  selected = false,
  picked = false,
  hotkey,
  showTooltip = true,
  tooltipVariant = 'ore',
  onClick,
  onContextMenu,
  onHoverItem,
}: OreSlotProps) {
  // Snap 16x16 item sprites to crisp integer multiples (16, 32, 48...) to prevent irregular mixel distortion
  const spriteSize = Math.max(16, Math.floor(Math.max(16, size - 8) / 16) * 16);

  const renderSprite = () => {
    if (!item) return null;
    if (item.icon) {
      return item.enchanted ? <span className="ore-glint">{item.icon}</span> : item.icon;
    }
    if (!item.src) return null;
    const img = (
      <img
        src={item.src}
        alt={item.name}
        width={spriteSize}
        height={spriteSize}
        draggable={false}
        className="ore-pixel-crisp"
        style={{ width: spriteSize, height: spriteSize, objectFit: 'contain', pointerEvents: 'none', display: 'block' }}
      />
    );
    if (!item.enchanted) return img;
    return (
      <span
        className="ore-glint ore-glint--masked"
        style={{ width: spriteSize, height: spriteSize, '--ore-glint-mask': `url("${item.src}")` } as React.CSSProperties}
      >
        {img}
      </span>
    );
  };

  const slotEl = (
    <OreSlotFrame
      size={size}
      standalone={standalone}
      selected={selected}
      picked={picked}
      aria-label={item ? `${item.name}${item.count && item.count > 1 ? ` x${item.count}` : ''}` : 'Empty slot'}
      onClick={onClick}
      onContextMenu={onContextMenu}
      onMouseEnter={() => onHoverItem?.(item)}
    >
      {hotkey !== undefined && (
        <span
          style={{
            position: 'absolute',
            left: 3,
            top: 2,
            fontSize: 10,
            fontWeight: 600,
            color: 'var(--ore-muted)',
            lineHeight: 1,
            pointerEvents: 'none',
          }}
        >
          {hotkey}
        </span>
      )}

      {renderSprite()}

      {item && item.count !== undefined && item.count > 1 && (
        <span
          style={{
            position: 'absolute',
            right: 3,
            bottom: 2,
            fontSize: 12,
            fontWeight: 700,
            lineHeight: 1,
            color: '#FFFFFF',
            textShadow: '1px 1px 0 #111, -1px 0 0 #111, 0 -1px 0 #111',
            pointerEvents: 'none',
            zIndex: 4,
          }}
        >
          {item.count}
        </span>
      )}

      {item && item.durability !== undefined && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: 5,
            right: 5,
            bottom: 4,
            height: 4,
            background: '#0C0D0E',
            zIndex: 4,
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              display: 'block',
              height: '100%',
              width: `${Math.min(100, Math.max(0, item.durability))}%`,
              background: durabilityColor(item.durability),
            }}
          />
        </span>
      )}
    </OreSlotFrame>
  );

  if (!showTooltip || !item) return slotEl;

  return (
    <OreTooltip
      variant={tooltipVariant}
      content={{
        title: item.name,
        rarity: item.rarity,
        enchantments: item.enchantments,
        stats: item.stats,
        lore: item.lore,
      }}
    >
      {slotEl}
    </OreTooltip>
  );
}

/* ==========================================================================
   OreHotbar (9-slot iconic Minecraft bottom bar with keyboard 1-9 selection)
   ========================================================================== */
export interface OreHotbarProps {
  items: (OreInventoryItem | null)[];
  selectedIndex?: number;
  defaultSelectedIndex?: number;
  onSelect?: (index: number) => void;
  slotSize?: number;
  enableNumberKeys?: boolean;
  showItemName?: boolean;
}

export function OreHotbar({
  items,
  selectedIndex: controlled,
  defaultSelectedIndex = 0,
  onSelect,
  slotSize = 50,
  enableNumberKeys = false,
  showItemName = true,
}: OreHotbarProps) {
  const [internal, setInternal] = useState(defaultSelectedIndex);
  const sound = useOreSound();
  const active = controlled ?? internal;

  const select = (idx: number) => {
    if (idx < 0 || idx >= items.length) return;
    if (controlled === undefined) setInternal(idx);
    sound.play('tab');
    onSelect?.(idx);
  };

  useEffect(() => {
    if (!enableNumberKeys) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const num = Number(e.key);
      if (num >= 1 && num <= items.length) {
        select(num - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enableNumberKeys, items.length]);

  const activeItem = items[active];

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      {showItemName && (
        <div
          className={activeItem ? 'ore-notched ore-label-bg' : undefined}
          style={{
            minHeight: 24,
            fontSize: 12.5,
            fontWeight: 700,
            color: activeItem ? RARITY_COLOR[activeItem.rarity ?? 'common'] : 'var(--ore-muted)',
            textShadow: '0 1px 0 rgba(0, 0, 0, 0.8)',
          }}
        >
          {activeItem?.name ?? ''}
        </div>
      )}
      <div
        className="ore-slot-well"
        style={{ gridTemplateColumns: `repeat(${items.length}, ${slotSize}px)` }}
      >
        {items.map((item, i) => (
          <OreSlot
            key={i}
            item={item}
            size={slotSize}
            standalone={false}
            hotkey={i + 1}
            selected={i === active}
            onClick={() => select(i)}
          />
        ))}
      </div>
    </div>
  );
}

/* ==========================================================================
   OreInventory (Interactive Backpack + Hotbar with click/swap/merge/right-click split)
   ========================================================================== */
export interface OreInventoryProps {
  items?: (OreInventoryItem | null)[];
  defaultItems?: (OreInventoryItem | null)[];
  onChange?: (items: (OreInventoryItem | null)[]) => void;
  columns?: number;
  /** Number of trailing slots styled as separated bottom hotbar row */
  hotbarSlots?: number;
  slotSize?: number;
  tooltipVariant?: OreTooltipVariant;
  onHoverItem?: (item: OreInventoryItem | null) => void;
}

export function OreInventory({
  items: controlled,
  defaultItems = [],
  onChange,
  columns = 9,
  hotbarSlots = 9,
  slotSize = 50,
  tooltipVariant = 'ore',
  onHoverItem,
}: OreInventoryProps) {
  const [internal, setInternal] = useState<(OreInventoryItem | null)[]>(defaultItems);
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);
  const sound = useOreSound();

  const slots = controlled ?? internal;
  const commit = (next: (OreInventoryItem | null)[]) => {
    if (controlled === undefined) setInternal(next);
    onChange?.(next);
  };

  const mainCount = Math.max(0, slots.length - hotbarSlots);
  const mainSlots = slots.slice(0, mainCount);
  const hotbar = slots.slice(mainCount);

  const handleLeftClick = (idx: number, e: React.MouseEvent) => {
    // Shift-click quick-transfer between backpack and hotbar
    if (e.shiftKey && slots[idx] && hotbarSlots > 0 && mainCount > 0) {
      const inHotbar = idx >= mainCount;
      const start = inHotbar ? 0 : mainCount;
      const end = inHotbar ? mainCount : slots.length;
      const emptyIdx = slots.findIndex((s, i) => i >= start && i < end && !s);
      if (emptyIdx !== -1) {
        const next = [...slots];
        next[emptyIdx] = next[idx];
        next[idx] = null;
        setPickedIndex(null);
        sound.play('place');
        commit(next);
        return;
      }
    }

    if (pickedIndex === null) {
      if (!slots[idx]) return;
      setPickedIndex(idx);
      sound.play('pickup');
      return;
    }

    if (pickedIndex === idx) {
      setPickedIndex(null);
      sound.play('place');
      return;
    }

    const next = [...slots];
    const fromItem = next[pickedIndex];
    const toItem = next[idx];

    // Merge identical stackable items
    const fromKey = fromItem ? (fromItem.itemKey ?? fromItem.src ?? fromItem.name) : null;
    const toKey = toItem ? (toItem.itemKey ?? toItem.src ?? toItem.name) : null;
    if (fromItem && toItem && fromKey === toKey && fromItem.name === toItem.name && (toItem.maxStack ?? 64) > 1) {
      const max = toItem.maxStack ?? 64;
      const total = (toItem.count ?? 1) + (fromItem.count ?? 1);
      if (total <= max) {
        next[idx] = { ...toItem, count: total };
        next[pickedIndex] = null;
      } else {
        next[idx] = { ...toItem, count: max };
        next[pickedIndex] = { ...fromItem, count: total - max };
      }
    } else {
      next[idx] = fromItem;
      next[pickedIndex] = toItem;
    }

    setPickedIndex(null);
    sound.play('place');
    commit(next);
  };

  const handleRightClick = (idx: number, e: React.MouseEvent) => {
    e.preventDefault();
    const item = slots[idx];
    if (pickedIndex === null && item && (item.count ?? 1) > 1) {
      // Split stack into nearest empty slot
      const emptyIdx = slots.findIndex((s) => !s);
      if (emptyIdx === -1) return;
      const half = Math.floor((item.count ?? 1) / 2);
      const next = [...slots];
      next[idx] = { ...item, count: (item.count ?? 1) - half };
      next[emptyIdx] = { ...item, id: `${item.id}-split-${Date.now()}`, count: half };
      sound.play('pickup');
      commit(next);
    }
  };

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', gap: 10 }}>
      {mainSlots.length > 0 && (
        <div
          className="ore-slot-well"
          style={{ gridTemplateColumns: `repeat(${columns}, ${slotSize}px)` }}
        >
          {mainSlots.map((item, i) => (
            <OreSlot
              key={i}
              item={item}
              size={slotSize}
              standalone={false}
              tooltipVariant={tooltipVariant}
              picked={pickedIndex === i}
              onClick={(e) => handleLeftClick(i, e)}
              onContextMenu={(e) => handleRightClick(i, e)}
              onHoverItem={onHoverItem}
            />
          ))}
        </div>
      )}

      {hotbar.length > 0 && (
        <div
          className="ore-slot-well"
          style={{ gridTemplateColumns: `repeat(${columns}, ${slotSize}px)` }}
        >
          {hotbar.map((item, offset) => {
            const idx = mainCount + offset;
            return (
              <OreSlot
                key={idx}
                item={item}
                size={slotSize}
                standalone={false}
                tooltipVariant={tooltipVariant}
                picked={pickedIndex === idx}
                onClick={(e) => handleLeftClick(idx, e)}
                onContextMenu={(e) => handleRightClick(idx, e)}
                onHoverItem={onHoverItem}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
