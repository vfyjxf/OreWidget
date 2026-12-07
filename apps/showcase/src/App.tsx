import React, { useState } from 'react';
import {
  ORE_ITEM_SPRITE_ASSETS,
  ORE_PIXEL_ICON_ASSETS,
  OreAccordion,
  OreBackground,
  OreBadge,
  OreBanner,
  OreBreadcrumb,
  OreBrick,
  OreButton,
  OreCheckbox,
  OreDivider,
  OreGrid,
  OreHeaderBar,
  OreHotbar,
  OreHudBars,
  OreIcon,
  OreIconButton,
  OreInput,
  OreInventory,
  OreItemSprite,
  OreItemTooltipCard,
  OreJoined,
  OreModal,
  OreProgressBar,
  OreRadioGroup,
  OreSegmentedControl,
  OreSelect,
  OreSlider,
  OreSlot,
  OreSoundProvider,
  OreSpinner,
  OreStack,
  OreSurface,
  OreSwitch,
  OreTabs,
  OreTextarea,
  OreThemeProvider,
  OreToastProvider,
  OreToolbar,
  OreTooltip,
  OreWindow,
  OreWorldCard,
  useOreSound,
  useOreTheme,
  useOreToast,
} from '@ore-widget/react';
import type {
  OreBackgroundPattern,
  OreHoverStyle,
  OreIconName,
  OreInventoryItem,
  OreItemSpriteId,
  OreTooltipVariant,
} from '@ore-widget/react';

const INITIAL_INVENTORY: (OreInventoryItem | null)[] = [
  {
    id: 'i1',
    sprite: 'diamond-sword',
    name: 'Diamond Sword',
    rarity: 'rare',
    enchanted: true,
    durability: 84,
    maxStack: 1,
    enchantments: ['Sharpness V', 'Unbreaking III', 'Looting III'],
    stats: ['+10 Attack Damage', '1.6 Attack Speed'],
    lore: ['Forged in the Deep Dark'],
  },
  {
    id: 'i2',
    sprite: 'netherite-pickaxe',
    name: 'Netherite Pickaxe',
    rarity: 'epic',
    enchanted: true,
    durability: 62,
    maxStack: 1,
    enchantments: ['Efficiency V', 'Fortune III', 'Mending'],
    stats: ['Instant Stone Mining'],
  },
  {
    id: 'i3',
    sprite: 'golden-apple',
    name: 'Enchanted Golden Apple',
    rarity: 'epic',
    enchanted: true,
    count: 8,
    maxStack: 64,
    enchantments: ['Absorption IV (2:00)', 'Regeneration II (0:20)'],
    stats: ['Fire Resistance I'],
  },
  { id: 'i4', sprite: 'oak-chest', name: 'Oak Chest', rarity: 'uncommon', count: 4, stats: ['27 Storage Slots'] },
  { id: 'i5', sprite: 'emerald', name: 'Emerald', rarity: 'uncommon', count: 64, lore: ['Villager trade currency'] },
  { id: 'i6', sprite: 'diamond', name: 'Diamond', rarity: 'rare', count: 24, lore: ['Rare overworld gem'] },
  { id: 'i7', sprite: 'redstone', name: 'Redstone Dust', count: 48, lore: ['Conducts power up to 15 blocks'] },
  { id: 'i8', sprite: 'ender-pearl', name: 'Ender Pearl', rarity: 'rare', count: 16, maxStack: 16, stats: ['Teleport on impact'] },
  { id: 'i9', sprite: 'torch', name: 'Torch', count: 52, stats: ['Light Level 14'] },
  { id: 'i10', sprite: 'oak-planks', name: 'Oak Planks', count: 64 },
  { id: 'i11', sprite: 'cobblestone', name: 'Cobblestone', count: 64 },
  { id: 'i12', sprite: 'iron-ingot', name: 'Iron Ingot', count: 32 },
  { id: 'i13', sprite: 'crafting-table', name: 'Crafting Table', count: 1 },
  { id: 'i14', sprite: 'tnt', name: 'TNT', rarity: 'uncommon', count: 12, lore: ['Ignite with flint & steel'] },
  {
    id: 'i15',
    sprite: 'enchanted-book',
    name: 'Enchanted Book',
    rarity: 'uncommon',
    enchanted: true,
    count: 1,
    maxStack: 1,
    enchantments: ['Silk Touch I'],
  },
  { id: 'i16', sprite: 'potion-healing', name: 'Potion of Healing II', rarity: 'rare', count: 1, maxStack: 1, stats: ['Restores 4 Hearts'] },
  { id: 'i17', sprite: 'compass', name: 'Compass', count: 1, maxStack: 1, lore: ['Points to World Spawn'] },
  null, null, null, null, null, null, null, null, null, null,
  // Hotbar (9 slots)
  {
    id: 'h1',
    sprite: 'diamond-sword',
    name: 'Diamond Sword',
    rarity: 'rare',
    enchanted: true,
    durability: 92,
    maxStack: 1,
    enchantments: ['Sharpness V', 'Fire Aspect II'],
    stats: ['+10 Attack Damage'],
  },
  {
    id: 'h2',
    sprite: 'netherite-pickaxe',
    name: 'Netherite Pickaxe',
    rarity: 'epic',
    enchanted: true,
    durability: 78,
    maxStack: 1,
    enchantments: ['Efficiency V', 'Silk Touch'],
  },
  { id: 'h3', sprite: 'torch', name: 'Torch', count: 64, stats: ['Light Level 14'] },
  { id: 'h4', sprite: 'cobblestone', name: 'Cobblestone', count: 64 },
  { id: 'h5', sprite: 'oak-planks', name: 'Oak Planks', count: 40 },
  { id: 'h6', sprite: 'golden-apple', name: 'Golden Apple', rarity: 'uncommon', count: 12 },
  { id: 'h7', sprite: 'ender-pearl', name: 'Ender Pearl', rarity: 'rare', count: 12, maxStack: 16 },
  { id: 'h8', sprite: 'grass-block', name: 'Grass Block', count: 16 },
  { id: 'h9', sprite: 'oak-chest', name: 'Oak Chest', rarity: 'uncommon', count: 2 },
];

const ALL_OFFICIAL_ICONS = Object.keys(ORE_PIXEL_ICON_ASSETS) as OreIconName[];
const ALL_SPRITES = Object.keys(ORE_ITEM_SPRITE_ASSETS) as OreItemSpriteId[];

const ALL_PATTERNS: { id: OreBackgroundPattern; label: string }[] = [
  { id: 'panorama', label: 'Panorama (Animated)' },
  { id: 'dirt', label: 'Classic Dirt' },
  { id: 'stone', label: 'Smooth Stone' },
  { id: 'deepslate', label: 'Deepslate' },
  { id: 'planks', label: 'Oak Planks' },
  { id: 'nether-brick', label: 'Nether Brick' },
  { id: 'grid', label: 'Blueprint Grid' },
];

const HOVER_MODES: { id: OreHoverStyle; label: string; desc: string }[] = [
  { id: 'lift', label: 'H1 · Native Lift', desc: '面片与四边亮内框自然提亮，无突兀外框' },
  { id: 'contour', label: 'H2 · Stepped Contour', desc: 'Bedrock 台阶白边轮廓，紧贴像素外形' },
  { id: 'thumb', label: 'H3 · Thumb Focus', desc: '徽章稳重、滑块亮白 + 底唇 LED 点亮' },
  { id: 'semantic', label: 'H4 · Semantic Rim', desc: '开态翠绿语义内框，关态银白柔光' },
];

function ShowcaseContent() {
  const { themeId, setTheme, hoverStyle, setHoverStyle, fontMode, setFontMode } = useOreTheme();
  const sound = useOreSound();
  const toast = useOreToast();

  // Interactive states
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [toolbarChestOn, setToolbarChestOn] = useState(true);
  const [gameMode, setGameMode] = useState<'survival' | 'creative' | 'adventure'>('survival');
  const [difficulty, setDifficulty] = useState<'peaceful' | 'easy' | 'normal' | 'hard'>('normal');
  const [worldType, setWorldType] = useState<'infinite' | 'flat' | 'old'>('infinite');
  const [renderDist, setRenderDist] = useState(16);
  const [worldName, setWorldName] = useState('Aether Peaks Survival');
  const [worldSeed, setWorldSeed] = useState('-48291044312');
  const [selectedWorld, setSelectedWorld] = useState('w1');

  // Inventory & HUD states
  const [invItems, setInvItems] = useState<(OreInventoryItem | null)[]>(INITIAL_INVENTORY);
  const [hoveredItem, setHoveredItem] = useState<OreInventoryItem | null>(INITIAL_INVENTORY[0]);
  const [hotbarIdx, setHotbarIdx] = useState(0);
  const [hudHealth, setHudHealth] = useState(8);
  const [hudArmor, setHudArmor] = useState(6);
  const [hudHunger, setHudHunger] = useState(9);
  const [hudXp, setHudXp] = useState(74);
  const [bossHp, setBossHp] = useState(68);
  const [spriteGlint, setSpriteGlint] = useState(false);
  const [tooltipStyle, setTooltipStyle] = useState<OreTooltipVariant>('ore');

  return (
    <div style={{ minHeight: '100vh', background: 'var(--ore-bg-page)', color: 'var(--ore-ink)' }}>
      {/* Top Sticky OreUI Chrome Header */}
      <div style={{ position: 'sticky', top: 0, zIndex: 40 }}>
        <OreHeaderBar
          title="OreWidget · @ore-widget/react"
          subtitle="Game-Authentic Minecraft Bedrock OreUI Component Library · Composable Base Architecture"
          left={<OreIcon name="chest" size={24} />}
          right={
            <>
              <OreSegmentedControl
                aria-label="Theme Mode"
                value={themeId as 'ore-dark' | 'ore-light'}
                onChange={(v) => setTheme(v)}
                options={[
                  { value: 'ore-dark', label: 'Dark', icon: <OreIcon name="sunset" size={16} /> },
                  { value: 'ore-light', label: 'Light', icon: <OreIcon name="sun" size={16} /> },
                ]}
              />
              <OreSegmentedControl
                aria-label="Hover Style"
                value={hoverStyle}
                onChange={(v) => setHoverStyle(v)}
                activeTone="accent"
                options={[
                  { value: 'lift', label: 'H1' },
                  { value: 'contour', label: 'H2' },
                  { value: 'thumb', label: 'H3' },
                  { value: 'semantic', label: 'H4' },
                ]}
              />
              <OreButton
                size="sm"
                tone="neutral"
                onClick={() => setFontMode(fontMode === 'ui' ? 'pixel' : 'ui')}
              >
                {fontMode === 'pixel' ? 'Pixel Font' : 'Clean UI'}
              </OreButton>
              <OreIconButton
                size="sm"
                tone="neutral"
                led={sound.enabled}
                aria-label={sound.enabled ? 'Mute UI Sounds' : 'Enable UI Sounds'}
                icon={<OreIcon name={sound.enabled ? 'volume-on' : 'volume-off'} size={14} />}
                onClick={() => sound.setEnabled(!sound.enabled)}
              />
              <OreButton
                size="sm"
                tone="primary"
                iconLeft={<OreIcon name="sparkle" size={12} />}
                onClick={() =>
                  toast.push({
                    title: 'Diamonds!',
                    description: 'Acquired authentic OreUI components',
                    item: 'diamond',
                  })
                }
              >
                Advancement
              </OreButton>
            </>
          }
        />
      </div>

      {/* Hero Panorama Banner */}
      <OreBackground pattern="panorama" dim={0.35} vignette>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '28px 20px' }}>
          <OreStack direction="row" justify="space-between" align="center" wrap gap={16}>
            <div style={{ maxWidth: 640 }}>
              <OreStack direction="row" gap={8} wrap style={{ marginBottom: 10 }}>
                <OreBadge tone="primary">Bedrock OreUI</OreBadge>
                <OreBadge tone="accent">L1 Base Primitives</OreBadge>
                <OreBadge tone="neutral">Dark + Light Themes</OreBadge>
                <OreBadge tone="epic">H1–H4 Hover Modes</OreBadge>
              </OreStack>
              <h1
                style={{
                  margin: 0,
                  fontSize: 28,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  textShadow: '0 2px 0 rgba(0,0,0,0.65)',
                }}
              >
                OreWidget Component Library
              </h1>
              <p
                style={{
                  margin: '8px 0 0',
                  fontSize: 13.5,
                  color: '#E8EDF5',
                  textShadow: '0 1px 0 rgba(0,0,0,0.6)',
                }}
              >
                统一 2px 外框、顶面四周亮内框、双阶 4+2px 挤压底唇、台阶式复合开关与可插拔 H1–H4 悬停高亮体系。从细粒度 Base 原语自由拼装出任意游戏级界面。
              </p>
            </div>

            <OreStack direction="row" gap={10} wrap>
              <OreButton
                tone="primary"
                size="hero"
                iconLeft={<OreIcon name="play" size={16} />}
                onClick={() =>
                  toast.push({
                    eyebrow: 'WORLD LOADED',
                    title: worldName,
                    description: 'Spawned in Overworld · Survival',
                    item: 'grass-block',
                  })
                }
              >
                PLAY WORLD
              </OreButton>
              <OreButton tone="stone" size="lg" onClick={() => setModalOpen(true)}>
                Open Dialog
              </OreButton>
            </OreStack>
          </OreStack>
        </div>
      </OreBackground>

      {/* Main Content Tabs */}
      <main style={{ maxWidth: 1180, margin: '0 auto', padding: '20px 20px 56px' }}>
        <OreTabs
          defaultActiveId="base"
          items={[
            {
              id: 'base',
              label: 'Base & Hover',
              icon: <OreIcon name="command-block" size={20} />,
              content: (
                <OreSurface variant="panel" padding="lg">
                  <OreStack gap={20}>
                    {/* Real Toolbar Composition */}
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>
                        01 · 顶栏实装组合（OreToolbar + OreInput + OreButton + 复合 OreSwitch）
                      </div>
                      <OreToolbar>
                        <div style={{ width: 190 }}>
                          <OreInput
                            placeholder="Search..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            clearable
                            onClear={() => setSearch('')}
                            prefixIcon={<OreIcon name="search" size={13} />}
                          />
                        </div>
                        <OreButton tone="neutral" iconRight={<OreIcon name="chevron-down" size={12} />}>
                          Preset
                        </OreButton>
                        <OreSwitch
                          checked={toolbarChestOn}
                          onChange={setToolbarChestOn}
                          aria-label="Chest Inventory Toggle"
                          badge={(on) => <OreIcon name={on ? 'chest' : 'chest-dim'} size={20} />}
                        />
                        <OreJoined>
                          <OreTooltip content="Undo (Ctrl+Z)" placement="top">
                            <OreIconButton aria-label="Undo" icon={<OreIcon name="undo" size={14} />} />
                          </OreTooltip>
                          <OreTooltip content="Redo (Ctrl+Y)" placement="top">
                            <OreIconButton aria-label="Redo" icon={<OreIcon name="redo" size={14} />} />
                          </OreTooltip>
                        </OreJoined>
                        <OreButton
                          tone="primary"
                          onClick={() =>
                            toast.push({ title: 'Sent!', description: 'Toolbar command executed', item: 'emerald' })
                          }
                        >
                          Send
                        </OreButton>
                        <OreButton tone="accent">Marketplace</OreButton>
                        <OreButton tone="danger" iconLeft={<OreIcon name="trash" size={13} />}>
                          Delete
                        </OreButton>
                      </OreToolbar>
                    </div>

                    <OreDivider strong label="H1–H4 Hover Highlight Matrix (Reference SVG Spec)" />

                    {/* H1–H4 Comparison Matrix (Normal -> Hovered side-by-side matching reference SVG) */}
                    <OreSurface variant="well" padding="md">
                      <div style={{ overflowX: 'auto', overflowY: 'hidden', padding: '4px 2px' }}>
                        <OreStack gap={14} style={{ minWidth: 760 }}>
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: 'minmax(180px, 1.3fr) 110px 110px 110px 110px 160px',
                              alignItems: 'center',
                              gap: 12,
                              fontSize: 11.5,
                              color: 'var(--ore-muted)',
                              paddingBottom: 6,
                              borderBottom: '1px solid var(--ore-rule)',
                            }}
                          >
                            <span>Hover 策略</span>
                            <span style={{ textAlign: 'center' }}>ON · 常态</span>
                            <span style={{ textAlign: 'center' }}>ON · 悬停</span>
                            <span style={{ textAlign: 'center' }}>OFF · 常态</span>
                            <span style={{ textAlign: 'center' }}>OFF · 悬停</span>
                            <span style={{ textAlign: 'center' }}>按钮悬停</span>
                          </div>
                          {HOVER_MODES.map((m, idx) => (
                            <div
                              key={m.id}
                              style={{
                                display: 'grid',
                                gridTemplateColumns: 'minmax(180px, 1.3fr) 110px 110px 110px 110px 160px',
                                alignItems: 'center',
                                gap: 12,
                                paddingBottom: idx < HOVER_MODES.length - 1 ? 14 : 2,
                                borderBottom: idx < HOVER_MODES.length - 1 ? '1px solid var(--ore-rule)' : 'none',
                              }}
                            >
                              <div>
                                <div style={{ fontSize: 12.5, fontWeight: 700 }}>{m.label}</div>
                                <div style={{ fontSize: 11, color: 'var(--ore-muted)' }}>{m.desc}</div>
                              </div>
                              <div style={{ display: 'flex', justifyContent: 'center' }}>
                                <OreSwitch checked onChange={() => {}} aria-label={`${m.label} ON Normal`} badge={<OreIcon name="chest" size={20} />} />
                              </div>
                              <div style={{ display: 'flex', justifyContent: 'center' }}>
                                <OreSwitch checked onChange={() => {}} forceHover={m.id} aria-label={`${m.label} ON Hover`} badge={<OreIcon name="chest" size={20} />} />
                              </div>
                              <div style={{ display: 'flex', justifyContent: 'center' }}>
                                <OreSwitch checked={false} onChange={() => {}} aria-label={`${m.label} OFF Normal`} badge={<OreIcon name="chest-dim" size={20} />} />
                              </div>
                              <div style={{ display: 'flex', justifyContent: 'center' }}>
                                <OreSwitch checked={false} onChange={() => {}} forceHover={m.id} aria-label={`${m.label} OFF Hover`} badge={<OreIcon name="chest-dim" size={20} />} />
                              </div>
                              <OreStack direction="row" gap={6} justify="center">
                                <OreButton size="sm" tone="neutral" forceHover={m.id}>
                                  Neutral
                                </OreButton>
                                <OreButton size="sm" tone="primary" forceHover={m.id}>
                                  Primary
                                </OreButton>
                              </OreStack>
                            </div>
                          ))}
                        </OreStack>
                      </div>
                    </OreSurface>

                    <OreDivider strong label="L1 OreBrick Anatomy & Composable Primitives" />

                    <OreGrid columns="auto-fill" minColumnWidth={360} gap={14} style={{ alignItems: 'start' }}>
                      <OreWindow title="OreBrick Tones & Lip Depths" variant="elevated" bodyPadding="md">
                        <OreStack gap={12}>
                          <OreStack direction="row" gap={8} wrap>
                            <OreButton tone="primary">Primary</OreButton>
                            <OreButton tone="neutral">Neutral</OreButton>
                            <OreButton tone="stone">Stone</OreButton>
                            <OreButton tone="accent">Accent</OreButton>
                            <OreButton tone="danger">Danger</OreButton>
                            <OreButton tone="ghost">Ghost</OreButton>
                          </OreStack>
                          <OreStack direction="row" gap={8} wrap align="center">
                            <OreButton size="sm" tone="primary">Small</OreButton>
                            <OreButton size="md" tone="primary">Medium</OreButton>
                            <OreButton size="lg" tone="primary">Large</OreButton>
                            <OreButton tone="neutral" loading>Loading</OreButton>
                            <OreButton tone="neutral" disabled>Disabled</OreButton>
                          </OreStack>
                          <OreStack direction="row" gap={8} wrap align="center">
                            <OreBrick as="button" interactive led tone="neutral">
                              LED Indicator ON
                            </OreBrick>
                            <OreBrick as="button" interactive led="#E5AA2E" tone="neutral">
                              Custom Gold LED
                            </OreBrick>
                            <OreBrick as="button" interactive pressed tone="primary">
                              Pressed State
                            </OreBrick>
                          </OreStack>
                        </OreStack>
                      </OreWindow>

                      <OreWindow title="OreSurface Variants & Composing Pattern" variant="elevated" bodyPadding="md">
                        <OreStack gap={10}>
                          <OreSurface variant="well" padding="sm">
                            <div style={{ fontSize: 12, fontWeight: 600 }}>OreSurface variant=&quot;well&quot;</div>
                            <div style={{ fontSize: 11.5, color: 'var(--ore-muted)' }}>
                              2px 外框 + 顶部单边 2px 内阴影，适合输入框区、配方槽、参数井。
                            </div>
                          </OreSurface>
                          <OreSurface variant="card" padding="sm" interactive selected>
                            <div style={{ fontSize: 12, fontWeight: 600 }}>OreSurface variant=&quot;card&quot; selected</div>
                            <div style={{ fontSize: 11.5, color: 'var(--ore-muted)' }}>
                              左侧 4px 翠绿指示条 + 顶亮底暗，适合列表项与选项卡片。
                            </div>
                          </OreSurface>
                          <OreBreadcrumb
                            items={[
                              { label: 'Play', onClick: () => {} },
                              { label: 'Worlds', onClick: () => {} },
                              { label: 'Aether Peaks Survival' },
                            ]}
                          />
                        </OreStack>
                      </OreWindow>
                    </OreGrid>
                  </OreStack>
                </OreSurface>
              ),
            },
            {
              id: 'controls',
              label: 'Controls & Forms',
              icon: <OreIcon name="wrench" size={20} />,
              content: (
                <OreSurface variant="panel" padding="lg">
                  <OreGrid columns="auto-fill" minColumnWidth={380} gap={16} style={{ alignItems: 'start' }}>
                    <OreWindow title="Inputs, Select & Sliders" variant="elevated">
                      <OreStack gap={14}>
                        <OreInput
                          label="World Name"
                          value={worldName}
                          onChange={(e) => setWorldName(e.target.value)}
                          hint="Displayed in Bedrock Play Screen"
                        />
                        <OreInput
                          label="World Seed"
                          value={worldSeed}
                          onChange={(e) => setWorldSeed(e.target.value)}
                          prefixIcon={<OreIcon name="globe" size={14} />}
                          clearable
                          onClear={() => setWorldSeed('')}
                        />
                        <OreSelect
                          label="Difficulty"
                          value={difficulty}
                          onChange={setDifficulty}
                          options={[
                            { value: 'peaceful', label: 'Peaceful', description: 'No hostile mobs, rapid regen' },
                            { value: 'easy', label: 'Easy', description: 'Reduced mob damage' },
                            { value: 'normal', label: 'Normal', description: 'Standard Minecraft survival' },
                            { value: 'hard', label: 'Hard', description: 'Zombies break doors, starvation lethal' },
                          ]}
                        />
                        <OreSlider
                          label="Render Distance"
                          min={4}
                          max={32}
                          step={4}
                          value={renderDist}
                          onChange={setRenderDist}
                          formatValue={(v) => `${v} Chunks`}
                        />
                        <OreTextarea label="Server MOTD" defaultValue="Welcome to OreWidget SMP — Built with @ore-widget/react!" rows={2} />
                      </OreStack>
                    </OreWindow>

                    <OreStack gap={16}>
                      <OreWindow title="Switches, Checkboxes & Radio Cards" variant="elevated">
                        <OreStack gap={14}>
                          <OreSwitch
                            fullWidth
                            defaultChecked
                            label="Show Coordinates"
                            description="Display player XYZ position on HUD"
                          />
                          <OreSwitch
                            fullWidth
                            defaultChecked
                            label="Chest Sync (Compound Badge)"
                            description="Fused OreBrick badge + stepped switch track"
                            badge={(on) => <OreIcon name={on ? 'chest' : 'chest-dim'} size={20} />}
                          />
                          <OreDivider />
                          <OreStack direction="row" gap={16} wrap>
                            <OreCheckbox defaultChecked label="Bonus Chest" />
                            <OreCheckbox indeterminate label="Partial Pack" />
                            <OreCheckbox disabled label="Locked" />
                          </OreStack>
                          <OreDivider />
                          <OreRadioGroup
                            label="World Type (Card Variant)"
                            variant="cards"
                            direction="horizontal"
                            value={worldType}
                            onChange={setWorldType}
                            options={[
                              { value: 'infinite', label: 'Infinite', description: 'Endless biomes', icon: <OreIcon name="globe" size={16} /> },
                              { value: 'flat', label: 'Flat', description: 'Redstone sandbox', icon: <OreIcon name="layers" size={16} /> },
                            ]}
                          />
                        </OreStack>
                      </OreWindow>

                      <OreAccordion
                        title="Experimental Features & Feedback"
                        subtitle="OreAccordion · OreBanner · OreSpinner"
                        icon={<OreIcon name="sparkle" size={15} />}
                        defaultOpen
                      >
                        <OreStack gap={10}>
                          <OreBanner tone="warning" title="Achievements Disabled">
                            Enabling cheats or experiments disables Xbox/Bedrock achievements in this world.
                          </OreBanner>
                          <OreBanner tone="success" title="Resource Packs Ready">
                            All 16×16 procedural pixel sprites loaded with zero external network assets.
                          </OreBanner>
                          <OreStack direction="row" gap={12} align="center">
                            <OreSpinner />
                            <span style={{ fontSize: 12.5, color: 'var(--ore-muted)' }}>Syncing chunks with Realm...</span>
                          </OreStack>
                        </OreStack>
                      </OreAccordion>
                    </OreStack>
                  </OreGrid>
                </OreSurface>
              ),
            },
            {
              id: 'inventory',
              label: 'Inventory & HUD',
              icon: <OreIcon name="chest" size={20} />,
              content: (
                <OreSurface variant="panel" padding="lg">
                  <OreStack gap={20}>
                    <OreGrid columns="auto-fill" minColumnWidth={450} gap={16} style={{ alignItems: 'start' }}>
                      <OreWindow
                        title="Survival Inventory"
                        subtitle="左键拾取/交换/合并堆叠 · 右键拆分 · Shift+左键快捷转移"
                        icon={<OreIcon name="chest" size={20} />}
                        variant="elevated"
                      >
                        <div style={{ overflowX: 'auto' }}>
                          <OreInventory
                            items={invItems}
                            onChange={setInvItems}
                            columns={9}
                            hotbarSlots={9}
                            slotSize={44}
                            tooltipVariant={tooltipStyle}
                            onHoverItem={setHoveredItem}
                          />
                        </div>
                      </OreWindow>

                      <OreStack gap={14}>
                        <OreWindow
                          title="2×2 Crafting & Tooltip Style"
                          variant="elevated"
                          headerRight={
                            <OreSegmentedControl
                              aria-label="Tooltip Style"
                              value={tooltipStyle}
                              onChange={setTooltipStyle}
                              options={[
                                { value: 'ore', label: 'OreUI' },
                                { value: 'classic', label: 'Classic' },
                              ]}
                            />
                          }
                        >
                          <OreStack gap={12}>
                            <OreSurface variant="well" padding="md">
                              <OreStack direction="row" align="center" justify="center" gap={14}>
                                <div className="ore-slot-well" style={{ gridTemplateColumns: 'repeat(2, 42px)' }}>
                                  {[0, 1, 2, 3].map((k) => (
                                    <OreSlot
                                      key={k}
                                      size={42}
                                      standalone={false}
                                      tooltipVariant={tooltipStyle}
                                      item={{ id: `p${k}`, sprite: 'oak-planks', name: 'Oak Planks' }}
                                    />
                                  ))}
                                </div>
                                <OreIcon name="arrow" size={28} />
                                <OreSlot
                                  size={48}
                                  standalone
                                  selected
                                  tooltipVariant={tooltipStyle}
                                  item={{
                                    id: 'ct',
                                    sprite: 'crafting-table',
                                    name: 'Crafting Table',
                                    rarity: 'uncommon',
                                    stats: ['Unlocks 3×3 Recipes'],
                                    lore: ['Click to craft!'],
                                  }}
                                  onClick={() =>
                                    toast.push({
                                      title: 'Benchmaking',
                                      description: 'Crafted 1× Crafting Table',
                                      item: 'crafting-table',
                                    })
                                  }
                                />
                              </OreStack>
                            </OreSurface>

                            <OreSurface
                              variant="well"
                              padding="md"
                              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}
                            >
                              <OreItemTooltipCard
                                variant={tooltipStyle}
                                title={hoveredItem?.name ?? 'Diamond Sword'}
                                rarity={hoveredItem?.rarity ?? 'rare'}
                                enchantments={hoveredItem?.enchantments ?? ['Sharpness V', 'Unbreaking III']}
                                stats={hoveredItem?.stats ?? ['+10 Attack Damage']}
                                lore={hoveredItem?.lore}
                              />
                              <span style={{ fontSize: 11.5, color: 'var(--ore-muted)', maxWidth: 160 }}>
                                官方 2px 像素切角提示框，悬停任意物品槽或按钮实时跟随。
                              </span>
                            </OreSurface>
                          </OreStack>
                        </OreWindow>

                        <OreWindow title="Live Survival HUD & Boss Bar" variant="elevated">
                          <OreStack gap={12}>
                            <OreProgressBar label="Ender Dragon" rightText={`${bossHp}%`} value={bossHp} tone="boss" segments={12} />
                            <OreHudBars health={hudHealth} armor={hudArmor} hunger={hudHunger} level={30} xpProgress={hudXp} />
                            <OreGrid columns={2} gap={10}>
                              <OreSlider label="Health" min={0} max={10} value={hudHealth} onChange={setHudHealth} showTicks={false} />
                              <OreSlider label="Armor" min={0} max={10} value={hudArmor} onChange={setHudArmor} showTicks={false} />
                              <OreSlider label="Hunger" min={0} max={10} value={hudHunger} onChange={setHudHunger} showTicks={false} />
                              <OreSlider label="Boss HP" min={0} max={100} step={4} value={bossHp} onChange={setBossHp} showTicks={false} />
                            </OreGrid>
                          </OreStack>
                        </OreWindow>
                      </OreStack>
                    </OreGrid>

                    {/* Standalone Hotbar Demo */}
                    <OreSurface variant="well" padding="md" style={{ display: 'flex', justifyContent: 'center' }}>
                      <OreHotbar
                        items={invItems.slice(27, 36)}
                        selectedIndex={hotbarIdx}
                        onSelect={setHotbarIdx}
                        slotSize={46}
                        enableNumberKeys
                      />
                    </OreSurface>
                  </OreStack>
                </OreSurface>
              ),
            },
            {
              id: 'screens',
              label: 'Bedrock Screens',
              icon: <OreIcon name="overworld" size={20} />,
              content: (
                <OreSurface variant="panel" padding="lg">
                  <OreGrid columns="auto-fill" minColumnWidth={460} gap={18} style={{ alignItems: 'start' }}>
                    {/* Play Screen World List */}
                    <OreWindow
                      title="Play · Worlds"
                      subtitle="Bedrock Play Screen composed from OreWorldCard + OreToolbar"
                      icon={<OreIcon name="globe" size={16} />}
                      variant="elevated"
                      footer={
                        <OreButton
                          tone="primary"
                          iconLeft={<OreIcon name="plus" size={13} />}
                          onClick={() =>
                            toast.push({ title: 'New World Ready', description: 'Opening Create New World', item: 'grass-block' })
                          }
                        >
                          Create New
                        </OreButton>
                      }
                    >
                      <OreStack gap={10}>
                        <OreWorldCard
                          name="Aether Peaks Survival"
                          mode="Survival"
                          lastPlayed="Today, 20:45"
                          sizeLabel="142.8 MB"
                          thumbnailPattern="panorama"
                          selected={selectedWorld === 'w1'}
                          onSelect={() => setSelectedWorld('w1')}
                          onPlay={() => toast.push({ title: 'Joining World', description: 'Aether Peaks Survival', item: 'grass-block' })}
                          onEdit={() => setModalOpen(true)}
                        />
                        <OreWorldCard
                          name="Redstone Factory Lab"
                          mode="Creative"
                          lastPlayed="Yesterday"
                          sizeLabel="58.4 MB"
                          thumbnailPattern="stone"
                          selected={selectedWorld === 'w2'}
                          onSelect={() => setSelectedWorld('w2')}
                          onPlay={() => toast.push({ title: 'Joining World', description: 'Redstone Factory Lab', item: 'redstone' })}
                          onEdit={() => setModalOpen(true)}
                        />
                        <OreWorldCard
                          name="Bastion Raid Hardcore"
                          mode="Hardcore"
                          lastPlayed="3 days ago"
                          sizeLabel="214.1 MB"
                          thumbnailPattern="nether-brick"
                          selected={selectedWorld === 'w3'}
                          onSelect={() => setSelectedWorld('w3')}
                          onPlay={() => toast.push({ title: 'Entering Nether', description: 'Bastion Raid Hardcore', item: 'netherite-pickaxe' })}
                          onEdit={() => setModalOpen(true)}
                        />
                      </OreStack>
                    </OreWindow>

                    {/* Create New World Split-Pane Settings */}
                    <OreWindow
                      title="Create New World"
                      subtitle="Vertical OreTabs + Form Controls"
                      icon={<OreIcon name="gear" size={16} />}
                      variant="elevated"
                      bodyPadding="none"
                      footer={
                        <>
                          <OreButton tone="neutral">Reset</OreButton>
                          <OreButton
                            tone="primary"
                            onClick={() =>
                              toast.push({
                                eyebrow: 'WORLD CREATED!',
                                title: worldName,
                                description: `${gameMode} · ${difficulty}`,
                                item: 'crafting-table',
                              })
                            }
                          >
                            Create
                          </OreButton>
                        </>
                      }
                    >
                      <OreTabs
                        orientation="vertical"
                        items={[
                          {
                            id: 'general',
                            label: 'General',
                            icon: <OreIcon name="command-block" size={22} />,
                            content: (
                              <div style={{ padding: 14 }}>
                                <OreStack gap={12}>
                                  <OreInput label="World Name" value={worldName} onChange={(e) => setWorldName(e.target.value)} />
                                  <div>
                                    <div className="ore-field__label" style={{ marginBottom: 6 }}>Game Mode</div>
                                    <OreSegmentedControl
                                      fullWidth
                                      value={gameMode}
                                      onChange={setGameMode}
                                      options={[
                                        { value: 'survival', label: 'Survival' },
                                        { value: 'creative', label: 'Creative' },
                                        { value: 'adventure', label: 'Adventure' },
                                      ]}
                                    />
                                  </div>
                                  <OreSwitch fullWidth defaultChecked label="Starting Map" />
                                  <OreSwitch fullWidth label="Bonus Chest" />
                                </OreStack>
                              </div>
                            ),
                          },
                          {
                            id: 'advanced',
                            label: 'Advanced',
                            icon: <OreIcon name="furnace" size={22} />,
                            content: (
                              <div style={{ padding: 14 }}>
                                <OreStack gap={12}>
                                  <OreInput label="Seed" value={worldSeed} onChange={(e) => setWorldSeed(e.target.value)} />
                                  <OreSlider
                                    label="Simulation Distance"
                                    min={4}
                                    max={12}
                                    step={2}
                                    defaultValue={8}
                                    formatValue={(v) => `${v} Chunks`}
                                  />
                                  <OreSwitch fullWidth defaultChecked label="Show Coordinates" />
                                </OreStack>
                              </div>
                            ),
                          },
                          {
                            id: 'cheats',
                            label: 'Cheats',
                            icon: <OreIcon name="enchanting-table" size={22} />,
                            content: (
                              <div style={{ padding: 14 }}>
                                <OreStack gap={12}>
                                  <OreBanner tone="warning">
                                    Activating cheats disables achievements permanently for this world.
                                  </OreBanner>
                                  <OreSwitch fullWidth label="Activate Cheats" />
                                  <OreSwitch fullWidth label="Keep Inventory" />
                                  <OreSwitch fullWidth defaultChecked label="Daylight Cycle" />
                                </OreStack>
                              </div>
                            ),
                          },
                        ]}
                      />
                    </OreWindow>
                  </OreGrid>
                </OreSurface>
              ),
            },
            {
              id: 'assets',
              label: 'Icons & Assets',
              icon: <OreIcon name="enchanted-book" size={20} />,
              content: (
                <OreSurface variant="panel" padding="lg">
                  <OreStack gap={20}>
                    <OreWindow
                      title={`OreItemSprite (${ALL_SPRITES.length} Official Mojang 16×16 Item & Block Sprites)`}
                      variant="elevated"
                      headerRight={
                        <OreSwitch
                          checked={spriteGlint}
                          onChange={setSpriteGlint}
                          label="Enchanted Glint"
                        />
                      }
                    >
                      <OreGrid columns="auto-fill" minColumnWidth={110} gap={8}>
                        {ALL_SPRITES.map((id) => (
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

                    <OreWindow title={`OreIcon (${ALL_OFFICIAL_ICONS.length} Official Mojang OreUI & HUD Pixel Textures)`} variant="elevated">
                      <OreGrid columns="auto-fill" minColumnWidth={108} gap={8}>
                        {ALL_OFFICIAL_ICONS.map((name) => (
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

                    <OreWindow title="OreBackground Procedural Textures" variant="elevated">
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
              ),
            },
          ]}
        />
      </main>

      {/* OreModal Example */}
      <OreModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="World Settings Backup"
        subtitle="OreModal composed from OreWindow + OreBanner + OreButton"
        icon={<OreIcon name="chest" size={20} />}
        footer={
          <>
            <OreButton tone="neutral" onClick={() => setModalOpen(false)}>
              Cancel
            </OreButton>
            <OreButton
              tone="primary"
              onClick={() => {
                setModalOpen(false);
                toast.push({
                  eyebrow: 'BACKUP SAVED',
                  title: worldName,
                  description: 'Exported .mcworld snapshot safely',
                  item: 'oak-chest',
                });
              }}
            >
              Export World
            </OreButton>
          </>
        }
      >
        <OreStack gap={12}>
          <OreBanner tone="info">
            Exporting creates a clean snapshot of your terrain chunks, player inventory, and behavior packs.
          </OreBanner>
          <OreSwitch fullWidth defaultChecked label="Include Resource Packs" />
          <OreSwitch fullWidth label="Compress NBT Regions" />
        </OreStack>
      </OreModal>
    </div>
  );
}

export function App() {
  return (
    <OreSoundProvider defaultEnabled={false}>
      <OreThemeProvider defaultTheme="ore-dark" defaultHoverStyle="lift">
        <OreToastProvider>
          <ShowcaseContent />
        </OreToastProvider>
      </OreThemeProvider>
    </OreSoundProvider>
  );
}
