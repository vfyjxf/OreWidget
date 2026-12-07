import React, { useState } from 'react';
import {
  ORE_BESPOKE_ICONS,
  ORE_PIXEL_ICON_ASSETS,
  OreBackground,
  OreBadge,
  OreGrid,
  OreIcon,
  OreInput,
  OreStack,
  OreSurface,
  OreSwitch,
  OreToolbar,
  OreWindow,
} from '@ore-widget/react';
import type { OreBackgroundPattern, OreIconName } from '@ore-widget/react';
import { ORE_ITEM_SPRITE_ASSETS, OreItemSprite } from '../components/OreItemSprite';
import type { OreItemSpriteId } from '../components/OreItemSprite';

const ALL_ASSET_KEYS = (Object.keys(ORE_PIXEL_ICON_ASSETS) as OreIconName[]).filter(
  (k) => k !== ('items_cat' as unknown as OreIconName)
);
const OFFICIAL_BEDROCK_UI_ICONS = ALL_ASSET_KEYS.filter((k) => k.startsWith('ui-'));
const OFFICIAL_OREUI_ICONS = ALL_ASSET_KEYS.filter((k) => !k.startsWith('ui-'));
const ALL_SPRITES = Object.keys(ORE_ITEM_SPRITE_ASSETS) as OreItemSpriteId[];

const UI_GLYPH_ICONS: OreIconName[] = [
  'play',
  'search',
  'plus',
  'minus',
  'check',
  'close',
  'chevron-down',
  'chevron-up',
  'chevron-left',
  'chevron-right',
  'undo',
  'redo',
  'trash',
  'lock',
  'unlock',
  'volume-on',
  'volume-off',
  'warning',
  'info',
  'copy',
  'moon',
];

const ALL_PATTERNS: { id: OreBackgroundPattern; label: string }[] = [
  { id: 'panorama', label: 'Panorama (Animated)' },
  { id: 'dirt', label: 'Classic Dirt' },
  { id: 'stone', label: 'Smooth Stone' },
  { id: 'deepslate', label: 'Deepslate' },
  { id: 'planks', label: 'Oak Planks' },
  { id: 'nether-brick', label: 'Nether Brick' },
  { id: 'grid', label: 'Blueprint Grid' },
];

export function IconsAndAssetsTab() {
  const [spriteGlint, setSpriteGlint] = useState(false);
  const [filter, setFilter] = useState('');
  const q = filter.trim().toLowerCase();

  const bedrockUi = q ? OFFICIAL_BEDROCK_UI_ICONS.filter((id) => id.includes(q)) : OFFICIAL_BEDROCK_UI_ICONS;
  const officialOre = q ? OFFICIAL_OREUI_ICONS.filter((id) => id.includes(q)) : OFFICIAL_OREUI_ICONS;
  const sprites = q ? ALL_SPRITES.filter((id) => id.includes(q)) : ALL_SPRITES;
  const bespoke = q ? ORE_BESPOKE_ICONS.filter((id) => id.includes(q)) : ORE_BESPOKE_ICONS;
  const glyphs = q ? UI_GLYPH_ICONS.filter((id) => id.includes(q)) : UI_GLYPH_ICONS;

  return (
    <OreSurface variant="panel" padding="lg">
      <OreStack gap={20}>
        <OreToolbar>
          <div style={{ flex: 1, minWidth: 220 }}>
            <OreInput
              size="sm"
              placeholder="Search Mojang UI icons, items, glyphs..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              clearable
              onClear={() => setFilter('')}
              prefixIcon={<OreIcon name="search" size={13} />}
            />
          </div>
          <OreBadge tone="primary">{bedrockUi.length} Mojang UI</OreBadge>
          <OreBadge tone="accent">{officialOre.length} OreUI / HUD</OreBadge>
          <OreBadge tone="epic">{sprites.length} Sprites</OreBadge>
          <OreBadge tone="neutral">{bespoke.length + glyphs.length} Custom / Glyphs</OreBadge>
        </OreToolbar>

        <OreWindow
          title={`Official Mojang Bedrock UI Icons (${bedrockUi.length} Authentic UI Action, Dev, Storage & Status PNGs)`}
          subtitle="直接提取自 Mojang/bedrock-samples 官方 UI 纹理包 — 覆盖搜索、编辑、删除、复制、筛选、排序、下载、云备份、服务器、调试、通知、调色画笔等全系常用 UI 图标"
          variant="elevated"
        >
          <OreGrid columns="auto-fill" minColumnWidth={110} gap={8}>
            {bedrockUi.map((name) => (
              <OreSurface
                key={name}
                variant="well"
                padding="sm"
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
              >
                <OreIcon name={name} size={28} />
                <span style={{ fontSize: 11, color: 'var(--ore-muted)', textAlign: 'center' }}>{name}</span>
              </OreSurface>
            ))}
          </OreGrid>
        </OreWindow>

        <OreWindow title={`Official Mojang OreUI & HUD Pixel Textures (${officialOre.length})`} variant="elevated">
          <OreGrid columns="auto-fill" minColumnWidth={108} gap={8}>
            {officialOre.map((name) => (
              <OreSurface
                key={name}
                variant="well"
                padding="sm"
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
              >
                <OreIcon name={name} size={28} />
                <span style={{ fontSize: 11, color: 'var(--ore-muted)', textAlign: 'center' }}>{name}</span>
              </OreSurface>
            ))}
          </OreGrid>
        </OreWindow>

        <OreWindow
          title={`Showcase Demo Item Sprites (${sprites.length} Mojang 16×16 Item & Block PNGs — Local to Showcase)`}
          variant="elevated"
          headerRight={
            <OreSwitch
              size="sm"
              shape="flush"
              checked={spriteGlint}
              onChange={setSpriteGlint}
              label="Enchanted Glint"
            />
          }
        >
          <OreGrid columns="auto-fill" minColumnWidth={110} gap={8}>
            {sprites.map((id) => (
              <OreSurface
                key={id}
                variant="well"
                padding="sm"
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
              >
                <OreItemSprite item={id} size={32} enchanted={spriteGlint} />
                <span style={{ fontSize: 11, color: 'var(--ore-muted)', textAlign: 'center' }}>{id}</span>
              </OreSurface>
            ))}
          </OreGrid>
        </OreWindow>

        <OreWindow
          title={`Bespoke OreUI Supplement Icons (${bespoke.length}) & Crisp UI Glyphs (${glyphs.length})`}
          variant="elevated"
        >
          <OreGrid columns="auto-fill" minColumnWidth={108} gap={8}>
            {bespoke.map((name) => (
              <OreSurface
                key={name}
                variant="well"
                padding="sm"
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
              >
                <OreIcon name={name} size={28} />
                <span style={{ fontSize: 11, color: 'var(--ore-muted)', textAlign: 'center' }}>{name}</span>
              </OreSurface>
            ))}
            {glyphs.map((name) => (
              <OreSurface
                key={name}
                variant="well"
                padding="sm"
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
              >
                <OreIcon name={name} size={20} />
                <span style={{ fontSize: 11, color: 'var(--ore-muted)', textAlign: 'center' }}>{name}</span>
              </OreSurface>
            ))}
          </OreGrid>
        </OreWindow>

        <OreWindow title="OreBackground — All 7 Procedural Textures" variant="elevated">
          <OreGrid columns="auto-fill" minColumnWidth={145} gap={10}>
            {ALL_PATTERNS.map((p) => (
              <OreSurface key={p.id} variant="card">
                <OreBackground pattern={p.id} style={{ height: 76, borderBottom: '2px solid var(--ore-outer-frame)' }} />
                <div style={{ padding: '6px 8px', fontSize: 12, fontWeight: 600 }}>{p.label}</div>
              </OreSurface>
            ))}
          </OreGrid>
        </OreWindow>
      </OreStack>
    </OreSurface>
  );
}
