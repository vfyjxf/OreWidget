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
import { useI18n } from '../i18n';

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

export function IconsAndAssetsTab() {
  const { bi } = useI18n();
  const [spriteGlint, setSpriteGlint] = useState(false);
  const [filter, setFilter] = useState('');
  const q = filter.trim().toLowerCase();

  const bedrockUi = q ? OFFICIAL_BEDROCK_UI_ICONS.filter((id) => id.includes(q)) : OFFICIAL_BEDROCK_UI_ICONS;
  const officialOre = q ? OFFICIAL_OREUI_ICONS.filter((id) => id.includes(q)) : OFFICIAL_OREUI_ICONS;
  const sprites = q ? ALL_SPRITES.filter((id) => id.includes(q)) : ALL_SPRITES;
  const bespoke = q ? ORE_BESPOKE_ICONS.filter((id) => id.includes(q)) : ORE_BESPOKE_ICONS;
  const glyphs = q ? UI_GLYPH_ICONS.filter((id) => id.includes(q)) : UI_GLYPH_ICONS;

  const patterns: { id: OreBackgroundPattern; label: string }[] = [
    { id: 'panorama', label: bi('全景天空', 'Panorama') },
    { id: 'dirt', label: bi('泥土', 'Dirt') },
    { id: 'stone', label: bi('石头', 'Stone') },
    { id: 'deepslate', label: bi('深板岩', 'Deepslate') },
    { id: 'planks', label: bi('木板', 'Planks') },
    { id: 'nether-brick', label: bi('下界砖', 'Nether Brick') },
    { id: 'grid', label: bi('网格', 'Grid') },
  ];

  return (
    <OreSurface variant="panel" padding="lg">
      <OreStack gap={20}>
        <OreToolbar>
          <div style={{ flex: 1, minWidth: 220 }}>
            <OreInput
              size="sm"
              placeholder={bi('搜索图标或物品...', 'Search icons or items...')}
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              clearable
              onClear={() => setFilter('')}
              prefixIcon={<OreIcon name="search" size={13} />}
            />
          </div>
          <OreBadge tone="primary">{bedrockUi.length} UI</OreBadge>
          <OreBadge tone="accent">{officialOre.length} OreUI</OreBadge>
          <OreBadge tone="epic">{sprites.length} {bi('物品', 'Items')}</OreBadge>
          <OreBadge tone="neutral">{bespoke.length + glyphs.length} SVG</OreBadge>
        </OreToolbar>

        <OreWindow title={`${bi('Bedrock UI 图标', 'Bedrock UI Icons')} (${bedrockUi.length})`} variant="elevated">
          <OreGrid columns="auto-fill" minColumnWidth={110} gap={8}>
            {bedrockUi.map((name) => (
              <OreSurface
                key={name}
                variant="well"
                padding="sm"
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
              >
                <OreIcon name={name} size={24} />
                <span style={{ fontSize: 11, color: 'var(--ore-muted)', textAlign: 'center' }}>{name}</span>
              </OreSurface>
            ))}
          </OreGrid>
        </OreWindow>

        <OreWindow title={`${bi('OreUI 与 HUD 图标', 'OreUI & HUD Icons')} (${officialOre.length})`} variant="elevated">
          <OreGrid columns="auto-fill" minColumnWidth={108} gap={8}>
            {officialOre.map((name) => (
              <OreSurface
                key={name}
                variant="well"
                padding="sm"
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
              >
                <OreIcon name={name} size={24} />
                <span style={{ fontSize: 11, color: 'var(--ore-muted)', textAlign: 'center' }}>{name}</span>
              </OreSurface>
            ))}
          </OreGrid>
        </OreWindow>

        <OreWindow
          title={`${bi('物品贴图 (16×16 → 32px)', 'Item Sprites (16×16 → 32px)')} (${sprites.length})`}
          variant="elevated"
          headerRight={
            <OreSwitch
              size="sm"
              shape="flush"
              checked={spriteGlint}
              onChange={setSpriteGlint}
              label={bi('附魔效果', 'Enchanted Glint')}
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

        <OreWindow title={`${bi('矢量图标与字形', 'Vector Icons & Glyphs')} (${bespoke.length + glyphs.length})`} variant="elevated">
          <OreGrid columns="auto-fill" minColumnWidth={108} gap={8}>
            {bespoke.map((name) => (
              <OreSurface
                key={name}
                variant="well"
                padding="sm"
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
              >
                <OreIcon name={name} size={24} />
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
                <OreIcon name={name} size={16} />
                <span style={{ fontSize: 11, color: 'var(--ore-muted)', textAlign: 'center' }}>{name}</span>
              </OreSurface>
            ))}
          </OreGrid>
        </OreWindow>

        <OreWindow title={bi('背景纹理 (OreBackground)', 'Backgrounds (OreBackground)')} variant="elevated">
          <OreGrid columns="auto-fill" minColumnWidth={145} gap={10}>
            {patterns.map((p) => (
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
