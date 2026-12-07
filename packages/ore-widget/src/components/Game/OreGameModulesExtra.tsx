import React, { useMemo, useState } from 'react';
import { OreSurface } from '../../base';
import { OreIcon, OreItemSprite } from '../../icons';
import type { OreIconName, OreItemSpriteId } from '../../icons';
import { useOreSound } from '../../audio/OreSoundProvider';
import { OreButton, OreIconButton } from '../Button/OreButton';
import { OreBadge } from '../Feedback/OreFeedback';
import { OreInput } from '../Form/OreFormControls';
import { OreSlot } from './OreInventory';
import type { OreInventoryItem } from './OreInventory';

/* ==========================================================================
   1. OreChatBox (Authentic Minecraft In-Game / Server Live Chat Console)
   ========================================================================== */
export interface OreChatMessage {
  id: string;
  sender?: string;
  text: string;
  timestamp?: string;
  tone?: 'player' | 'system' | 'whisper' | 'warning' | 'success';
}

const CHAT_COLOR: Record<NonNullable<OreChatMessage['tone']>, string> = {
  player: '#E6ECF5',
  system: '#FFFF55',
  whisper: '#D8A0FF',
  warning: '#FFAA00',
  success: '#55FF55',
};

export interface OreChatBoxProps {
  messages: OreChatMessage[];
  onSend?: (text: string) => void;
  placeholder?: string;
  readOnly?: boolean;
}

export function OreChatBox({
  messages,
  onSend,
  placeholder = 'Send message or /command...',
  readOnly = false,
}: OreChatBoxProps) {
  const [draft, setDraft] = useState('');
  const sound = useOreSound();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed || !onSend) return;
    sound.play('click');
    onSend(trimmed);
    setDraft('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div className="ore-chat__feed" role="log" aria-live="polite">
        {messages.map((m) => (
          <div key={m.id} style={{ color: CHAT_COLOR[m.tone ?? 'player'] }}>
            {m.timestamp && <span style={{ color: '#707784', marginRight: 6 }}>[{m.timestamp}]</span>}
            {m.sender && <span style={{ color: '#8AE872', fontWeight: 700, marginRight: 6 }}>&lt;{m.sender}&gt;</span>}
            <span>{m.text}</span>
          </div>
        ))}
      </div>
      {!readOnly && onSend && (
        <form onSubmit={submit} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <OreInput
              size="sm"
              placeholder={placeholder}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              prefixIcon={<OreIcon name="ui-chat" size={14} />}
            />
          </div>
          <OreButton type="submit" size="sm" tone="primary" disabled={!draft.trim()} iconLeft={<OreIcon name="ui-send" size={13} />}>
            Send
          </OreButton>
        </form>
      )}
    </div>
  );
}

/* ==========================================================================
   2. OreScoreboard (Authentic Bedrock / Java Sidebar Scoreboard HUD)
   ========================================================================== */
export interface OreScoreboardEntry {
  label: string;
  score: number | string;
  color?: string;
}

export interface OreScoreboardProps {
  title: string;
  entries: OreScoreboardEntry[];
  footer?: string;
}

export function OreScoreboard({ title, entries, footer }: OreScoreboardProps) {
  return (
    <div className="ore-scoreboard">
      <div className="ore-scoreboard__title">{title}</div>
      {entries.map((entry, idx) => (
        <div key={`${entry.label}-${idx}`} className="ore-scoreboard__row">
          <span style={{ color: entry.color ?? '#F4F7FA' }}>{entry.label}</span>
          <span className="ore-scoreboard__score">{entry.score}</span>
        </div>
      ))}
      {footer && (
        <div
          style={{
            padding: '5px 10px',
            textAlign: 'center',
            fontSize: 11,
            color: '#FFE066',
            borderTop: '2px solid rgba(255,255,255,0.08)',
          }}
        >
          {footer}
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   3. OreCraftingGrid (Interactive 3×3 Crafting Table with Live Recipe Matcher)
   ========================================================================== */
export interface OreCraftingRecipe {
  id: string;
  label: string;
  /** 9-slot 3x3 sprite grid (null for empty cell) */
  pattern: (OreItemSpriteId | null)[];
  result: OreInventoryItem;
}

export const DEFAULT_CRAFTING_RECIPES: OreCraftingRecipe[] = [
  {
    id: 'diamond-sword',
    label: 'Diamond Sword',
    pattern: [null, 'diamond', null, null, 'diamond', null, null, 'oak-planks', null],
    result: {
      id: 'out-sword',
      sprite: 'diamond-sword',
      name: 'Diamond Sword',
      rarity: 'rare',
      stats: ['+7 Attack Damage'],
    },
  },
  {
    id: 'netherite-pickaxe',
    label: 'Diamond Pickaxe',
    pattern: ['diamond', 'diamond', 'diamond', null, 'oak-planks', null, null, 'oak-planks', null],
    result: {
      id: 'out-pick',
      sprite: 'netherite-pickaxe',
      name: 'Master Pickaxe',
      rarity: 'epic',
      enchanted: true,
      stats: ['Fast Obsidian Mining'],
    },
  },
  {
    id: 'oak-chest',
    label: 'Oak Chest',
    pattern: ['oak-planks', 'oak-planks', 'oak-planks', 'oak-planks', null, 'oak-planks', 'oak-planks', 'oak-planks', 'oak-planks'],
    result: {
      id: 'out-chest',
      sprite: 'oak-chest',
      name: 'Oak Chest',
      rarity: 'uncommon',
      stats: ['27 Storage Slots'],
    },
  },
  {
    id: 'beacon',
    label: 'Beacon',
    pattern: ['diamond', 'diamond', 'diamond', 'diamond', 'nether-star', 'diamond', 'cobblestone', 'cobblestone', 'cobblestone'],
    result: {
      id: 'out-beacon',
      sprite: 'beacon',
      name: 'Beacon',
      rarity: 'epic',
      enchanted: true,
      stats: ['Haste II & Speed II'],
    },
  },
];

export interface OreCraftingGridProps {
  recipes?: OreCraftingRecipe[];
  slotSize?: number;
  onCraft?: (item: OreInventoryItem) => void;
}

export function OreCraftingGrid({
  recipes = DEFAULT_CRAFTING_RECIPES,
  slotSize = 42,
  onCraft,
}: OreCraftingGridProps) {
  const [grid, setGrid] = useState<(OreItemSpriteId | null)[]>(() => [...recipes[0].pattern]);
  const sound = useOreSound();

  const matched = useMemo(() => {
    return recipes.find((r) => r.pattern.every((cell, idx) => cell === grid[idx])) ?? null;
  }, [grid, recipes]);

  return (
    <OreSurface variant="well" padding="md" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Quick Recipe Presets */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: 11, color: 'var(--ore-muted)', marginRight: 2 }}>Recipes:</span>
        {recipes.map((r) => (
          <OreButton
            key={r.id}
            size="xs"
            tone={matched?.id === r.id ? 'primary' : 'neutral'}
            iconLeft={<OreItemSprite item={r.result.sprite} size={14} />}
            onClick={() => setGrid([...r.pattern])}
          >
            {r.label}
          </OreButton>
        ))}
        <OreButton size="xs" tone="neutral" iconLeft={<OreIcon name="ui-trash" size={12} />} onClick={() => setGrid(Array(9).fill(null))}>
          Clear
        </OreButton>
      </div>

      {/* 3x3 Slot Well + Arrow + Output Slot */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
        <div className="ore-slot-well" style={{ gridTemplateColumns: `repeat(3, ${slotSize}px)` }}>
          {grid.map((sprite, idx) => (
            <OreSlot
              key={idx}
              size={slotSize}
              standalone={false}
              item={sprite ? { id: `c-${idx}`, sprite, name: sprite.replace(/-/g, ' ') } : null}
              onClick={() => {
                sound.play('click');
                setGrid((prev) => {
                  const next = [...prev];
                  next[idx] = next[idx] ? null : 'diamond';
                  return next;
                });
              }}
            />
          ))}
        </div>

        <OreIcon name="arrow" size={28} />

        <OreSlot
          size={slotSize + 6}
          standalone
          selected={Boolean(matched)}
          item={matched ? matched.result : null}
          onClick={() => {
            if (!matched) return;
            sound.play('success');
            onCraft?.(matched.result);
          }}
        />
      </div>
    </OreSurface>
  );
}

/* ==========================================================================
   4. OreServerCard (Multiplayer Server List Row with Live Mojang Ping Bars)
   ========================================================================== */
export interface OreServerCardProps {
  name: string;
  address: string;
  motd: string;
  playersOnline: number;
  playersMax: number;
  /** Latency in ms; null or < 0 means offline */
  pingMs: number | null;
  version?: string;
  icon?: OreIconName;
  selected?: boolean;
  onSelect?: () => void;
  onJoin?: () => void;
}

function resolvePingIcon(pingMs: number | null): OreIconName {
  if (pingMs === null || pingMs < 0) return 'ui-ping-offline';
  if (pingMs < 80) return 'ui-ping-green';
  if (pingMs < 180) return 'ui-ping-yellow';
  return 'ui-ping-red';
}

export function OreServerCard({
  name,
  address,
  motd,
  playersOnline,
  playersMax,
  pingMs,
  version = '1.21.50',
  icon = 'ui-server',
  selected = false,
  onSelect,
  onJoin,
}: OreServerCardProps) {
  const online = pingMs !== null && pingMs >= 0;
  return (
    <OreSurface
      variant="card"
      interactive
      selected={selected}
      padding="sm"
      onClick={onSelect}
      style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: onSelect ? 'pointer' : undefined }}
    >
      <OreSurface
        variant="well"
        style={{
          width: 48,
          height: 48,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <OreIcon name={icon} size={28} />
      </OreSurface>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 13.5, fontWeight: 700 }}>{name}</span>
          <OreBadge tone={online ? 'primary' : 'danger'}>{version}</OreBadge>
        </div>
        <div style={{ fontSize: 12, color: 'var(--ore-muted)', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {motd}
        </div>
        <div style={{ fontSize: 11, color: 'var(--ore-muted)', marginTop: 2, fontFamily: 'monospace' }}>
          {address}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6, flexShrink: 0 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700 }}>
          <span>
            {online ? `${playersOnline}/${playersMax}` : 'Offline'}
          </span>
          <OreIcon name={resolvePingIcon(pingMs)} size={14} />
          {online && <span style={{ fontSize: 11, color: 'var(--ore-muted)' }}>{pingMs}ms</span>}
        </div>
        {onJoin && (
          <OreIconButton
            size="sm"
            tone={online ? 'primary' : 'neutral'}
            disabled={!online}
            aria-label={`Join ${name}`}
            icon={<OreIcon name="play" size={12} />}
            onClick={(e) => {
              e.stopPropagation();
              onJoin();
            }}
          />
        )}
      </div>
    </OreSurface>
  );
}
