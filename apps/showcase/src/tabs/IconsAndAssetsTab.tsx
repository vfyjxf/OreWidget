import React, { useState } from 'react';
import {
  ORE_BESPOKE_ICONS,
  ORE_ITEM_SPRITE_ASSETS,
  ORE_PIXEL_ICON_ASSETS,
  OreBackground,
  OreBadge,
  OreGrid,
  OreIcon,
  OreInput,
  OreItemSprite,
  OreStack,
  OreSurface,
  OreSwitch,
  OreToolbar,
  OreWindow,
} from '@ore-widget/react';
import type { OreBackgroundPattern, OreIconName, OreItemSpriteId } from '@ore-widget/react';

const ALL_OFFICIAL_ICONS = (Object.keys(ORE_PIXEL_ICON_ASSETS) as OreIconName[]).filter(
  (k) => k !== ('items_cat' as unknown as OreIconName)
);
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

  const sprites = q ? ALL_SPRITES.filter((id) => id.includes(q)) : ALL_SPRITES;
  const bespoke = q ? ORE_BESPOKE_ICONS.filter((id) => id.includes(q)) : ORE_BESPOKE_ICONS;
  const official = q ? ALL_OFFICIAL_ICONS.filter((id) => id.includes(q)) : ALL_OFFICIAL_ICONS;
  const glyphs = q ? UI_GLYPH_ICONS.filter((id) => id.includes(q)) : UI_GLYPH_ICONS;

  return (
    <OreSurface variant="panel" padding="lg">
      <OreStack gap={20}>
        <OreToolbar>
          <div style={{ flex: 1, minWidth: 220 }}>
            <OreInput
              size="sm"
              placeholder="Search icons, item sprites, glyphs..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              clearable
              onClear={() => setFilter('')}
              prefixIcon={<OreIcon name="search" size={13} />}
            />
          </div>
          <OreBadge tone="primary">{sprites.length} Sprites</OreBadge>
          <OreBadge tone="epic">{bespoke.length} Bespoke</OreBadge>
          <OreBadge tone="accent">{official.length} Mojang UI</OreBadge>
          <OreBadge tone="neutral">{glyphs.length} Glyphs</OreBadge>
        </OreToolbar>

        <OreWindow
          title={`OreItemSprite (${sprites.length} Official Mojang 16×16 Item & Block Sprites)`}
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
          title={`Bespoke 16×16 Mojang-Style OreUI Pixel Icons (${bespoke.length} Original Multi-Tone UI Icons)`}
          subtitle="统一 #1E1E1F 像素描边 · 官方色阶对齐 · 覆盖终端、存储、上传下载、通知、调色盘、代码、云同步、标签与魔法棒等高频 UI 场景"
          variant="elevated"
        >
          <OreGrid columns="auto-fill" minColumnWidth={116} gap={8}>
            {bespoke.map((name) => (
              <OreSurface
                key={name}
                variant="well"
                padding="sm"
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
              >
                <OreIcon name={name} size={32} />
                <span style={{ fontSize: 11, color: 'var(--ore-muted)', textAlign: 'center' }}>{name}</span>
              </OreSurface>
            ))}
          </OreGrid>
        </OreWindow>

        <OreWindow title={`OreIcon (${official.length} Official Mojang OreUI & HUD Pixel Textures)`} variant="elevated">
          <OreGrid columns="auto-fill" minColumnWidth={108} gap={8}>
            {official.map((name) => (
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

        <OreWindow title={`Built-in Pixel UI Glyphs (${glyphs.length} Crisp CurrentColor Vector Pixel Icons)`} variant="elevated">
          <OreGrid columns="auto-fill" minColumnWidth={104} gap={8}>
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
