import React, { useState } from 'react';
import {
  OreBrick,
  OreButton,
  OreDivider,
  OreFocusBrackets,
  OreGrid,
  OreIcon,
  OreIconButton,
  OreInput,
  OreJoined,
  OreSegmentedControl,
  OreSlotFrame,
  OreSplitButton,
  OreStack,
  OreSurface,
  OreSwitch,
  OreThumb,
  OreTileButton,
  OreToolbar,
  OreTooltip,
  OreTrack,
  OreWindow,
  useOreToast,
} from '@ore-widget/react';
import type { OreBrickTone, OreHoverStyle, OreSurfaceVariant } from '@ore-widget/react';
import { ORE_ITEM_SPRITE_ASSETS, OreItemSprite } from '../components/OreItemSprite';

const HOVER_MODES: { id: OreHoverStyle; label: string; desc: string }[] = [
  { id: 'lift', label: 'H1 · Native Lift', desc: '面片与四边亮内框自然提亮，无突兀外框' },
  { id: 'contour', label: 'H2 · Stepped Contour', desc: 'Bedrock 台阶白边轮廓，紧贴像素外形' },
  { id: 'thumb', label: 'H3 · Thumb Focus', desc: '徽章稳重、滑块金属提亮 + 底唇 LED 点亮' },
  { id: 'semantic', label: 'H4 · Semantic Rim', desc: '开态翠绿语义内框，关态银白柔光' },
];

const SURFACE_VARIANTS: { id: OreSurfaceVariant; label: string; desc: string }[] = [
  { id: 'window', label: 'window', desc: '主窗口外框' },
  { id: 'panel', label: 'panel', desc: '内容面板' },
  { id: 'elevated', label: 'elevated', desc: '抬升卡片层' },
  { id: 'header', label: 'header', desc: '顶部标题带' },
  { id: 'footer', label: 'footer', desc: '底部操作栏' },
  { id: 'well', label: 'well', desc: '内凹深槽' },
  { id: 'toolbar', label: 'toolbar', desc: '工具条带' },
  { id: 'card', label: 'card', desc: '轻量内容卡' },
];

const ALL_BRICK_TONES: OreBrickTone[] = [
  'primary',
  'neutral',
  'stone',
  'accent',
  'realms',
  'gold',
  'danger',
  'ghost',
];

export interface BaseAndButtonsTabProps {
  onOpenModal: () => void;
}

export function BaseAndButtonsTab({ onOpenModal }: BaseAndButtonsTabProps) {
  const toast = useOreToast();
  const [search, setSearch] = useState('');
  const [toolbarChestOn, setToolbarChestOn] = useState(true);
  const [selectedTile, setSelectedTile] = useState<'realms' | 'explore' | 'challenge' | 'gold'>('realms');
  const [segToneA, setSegToneA] = useState<'survival' | 'creative' | 'adventure'>('survival');
  const [segToneB, setSegToneB] = useState<'overworld' | 'nether' | 'end'>('overworld');
  const [segIcons, setSegIcons] = useState<'list' | 'grid' | 'compact'>('grid');
  const [diyActive, setDiyActive] = useState(true);
  const [pageIdx, setPageIdx] = useState(2);

  return (
    <OreSurface variant="panel" padding="lg">
      <OreStack gap={20}>
        {/* 01 · Real Toolbar Composition */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>
            01 · 顶栏实装组合（OreToolbar + OreInput + OreButton + 复合 OreSwitch + OreJoined）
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
                toast.push({ variant: 'task', title: 'Toolbar Sent!', description: 'Command executed', iconSrc: ORE_ITEM_SPRITE_ASSETS['emerald'] })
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

        <OreDivider strong label="02 · L1 Base Primitives (OreSurface · OreBrick · OreTrack · OreThumb · OreSlotFrame · OreFocusBrackets)" />

        {/* L1 Surfaces & DIY Control Anatomy */}
        <OreGrid columns="auto-fill" minColumnWidth={420} gap={14} style={{ alignItems: 'start' }}>
          <OreWindow title="OreSurface — All 8 Structural Variants" subtitle="2px 外框 + 2px 顶部高光 + 4px 底部厚影" variant="elevated" bodyPadding="md">
            <OreGrid columns={4} gap={8}>
              {SURFACE_VARIANTS.map((s) => (
                <OreSurface key={s.id} variant={s.id} padding="sm" style={{ minHeight: 62 }}>
                  <div style={{ fontSize: 11.5, fontWeight: 700 }}>{s.label}</div>
                  <div style={{ fontSize: 10.5, color: 'var(--ore-muted)', marginTop: 2 }}>{s.desc}</div>
                </OreSurface>
              ))}
            </OreGrid>
            <div style={{ marginTop: 10 }}>
              <OreGrid columns={2} gap={8}>
                <OreSurface variant="card" padding="sm" interactive>
                  <div style={{ fontSize: 12, fontWeight: 700 }}>Interactive Card</div>
                  <div style={{ fontSize: 11, color: 'var(--ore-muted)' }}>Hover responds to H1–H4</div>
                </OreSurface>
                <OreSurface variant="card" padding="sm" interactive selected>
                  <div style={{ fontSize: 12, fontWeight: 700 }}>Selected Card</div>
                  <div style={{ fontSize: 11, color: 'var(--ore-muted)' }}>Active crisp border highlight</div>
                </OreSurface>
              </OreGrid>
            </div>
          </OreWindow>

          <OreWindow title="L1 DIY Building Blocks (OreBrick · OreTrack · OreThumb · OreSlotFrame)" subtitle="可自由拼装自定义像素控件的最小原子原语" variant="elevated" bodyPadding="md">
            <OreStack gap={12}>
              {/* Brick Lip Heights & Custom LEDs */}
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 6 }}>
                  OreBrick Lip Depths (none / sm / md / lg) &amp; LED Indicators
                </div>
                <OreStack direction="row" gap={8} wrap align="flex-end">
                  <OreBrick as="button" interactive tone="neutral" lip="none">Lip None</OreBrick>
                  <OreBrick as="button" interactive tone="neutral" lip="sm">Lip SM</OreBrick>
                  <OreBrick as="button" interactive tone="neutral" lip="md">Lip MD</OreBrick>
                  <OreBrick as="button" interactive tone="neutral" lip="lg">Lip LG</OreBrick>
                  <OreBrick as="button" interactive tone="neutral" led>Green LED</OreBrick>
                  <OreBrick as="button" interactive tone="neutral" led="#E5AA2E">Gold LED</OreBrick>
                  <OreBrick as="button" interactive tone="neutral" led="#A864F5">Realms LED</OreBrick>
                </OreStack>
              </div>

              <OreDivider label="OreTrack + OreThumb + OreSlotFrame" />

              <OreStack direction="row" gap={16} wrap align="center">
                {/* Custom Track + Thumb */}
                <OreStack gap={6}>
                  <span style={{ fontSize: 11, color: 'var(--ore-muted)' }}>OreTrack (OFF / ON)</span>
                  <OreStack direction="row" gap={8} align="center">
                    <OreTrack style={{ width: 64, height: 22 }} />
                    <OreTrack
                      active={diyActive}
                      style={{ width: 64, height: 22, cursor: 'pointer' }}
                      onClick={() => setDiyActive((v) => !v)}
                    />
                  </OreStack>
                </OreStack>

                {/* Standalone OreThumb */}
                <OreStack gap={6}>
                  <span style={{ fontSize: 11, color: 'var(--ore-muted)' }}>OreThumb (0 / 1 / 2 ridges)</span>
                  <OreStack direction="row" gap={8} align="center">
                    <OreThumb ridges={0} style={{ width: 24, height: 30 }} />
                    <OreThumb ridges={1} style={{ width: 24, height: 30 }} />
                    <OreThumb ridges={2} style={{ width: 30, height: 34 }} />
                  </OreStack>
                </OreStack>

                {/* Standalone OreSlotFrame states */}
                <OreStack gap={6}>
                  <span style={{ fontSize: 11, color: 'var(--ore-muted)' }}>OreSlotFrame (base / selected / glint)</span>
                  <OreStack direction="row" gap={6} align="center">
                    <OreSlotFrame standalone size={38} aria-label="Empty frame" />
                    <OreSlotFrame standalone selected size={38} aria-label="Selected frame">
                      <OreItemSprite item="emerald" size={24} />
                    </OreSlotFrame>
                    <OreSlotFrame standalone glint size={38} aria-label="Glint frame">
                      <OreItemSprite item="diamond-sword" size={24} />
                    </OreSlotFrame>
                  </OreStack>
                </OreStack>
              </OreStack>
            </OreStack>
          </OreWindow>
        </OreGrid>

        <OreDivider strong label="03 · OreButton All Tones (8) × All Sizes (6) × States · IconButton · SplitButton · Segmented" />

        {/* Complete Button & Action Controls Matrix */}
        <OreGrid columns="auto-fill" minColumnWidth={420} gap={14} style={{ alignItems: 'start' }}>
          <OreWindow title="OreButton — 8 Tones × 6 Sizes × Interactive States" variant="elevated" bodyPadding="md">
            <OreStack gap={12}>
              {/* All 8 Tones */}
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 6 }}>All 8 Semantic Tones</div>
                <OreStack direction="row" gap={8} wrap>
                  {ALL_BRICK_TONES.map((tone) => (
                    <OreButton
                      key={tone}
                      tone={tone}
                      iconLeft={tone === 'gold' ? <OreIcon name="minecoin" size={16} /> : undefined}
                    >
                      {tone.charAt(0).toUpperCase() + tone.slice(1)}
                    </OreButton>
                  ))}
                </OreStack>
              </div>

              {/* All 6 Sizes */}
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 6 }}>All 6 Sizes (xs → hero)</div>
                <OreStack direction="row" gap={8} wrap align="flex-end">
                  <OreButton size="xs" tone="primary">XS</OreButton>
                  <OreButton size="sm" tone="primary">SM</OreButton>
                  <OreButton size="md" tone="primary">MD</OreButton>
                  <OreButton size="lg" tone="primary">LG</OreButton>
                  <OreButton size="xl" tone="realms">XL Realms</OreButton>
                  <OreButton size="hero" tone="gold" iconLeft={<OreIcon name="play" size={15} />}>
                    HERO CTA
                  </OreButton>
                </OreStack>
              </div>

              {/* States & LEDs */}
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 6 }}>States (Loading · Disabled · Selected · LED · FullWidth)</div>
                <OreStack direction="row" gap={8} wrap align="center">
                  <OreButton tone="primary" loading>Saving...</OreButton>
                  <OreButton tone="neutral" disabled>Disabled</OreButton>
                  <OreButton tone="accent" selected>Selected</OreButton>
                  <OreButton tone="neutral" led iconLeft={<OreIcon name="pixel-wifi" size={16} />}>Online</OreButton>
                  <OreButton tone="stone" iconRight={<OreIcon name="chevron-right" size={12} />}>Next</OreButton>
                </OreStack>
              </div>

              <OreButton tone="primary" fullWidth iconLeft={<OreIcon name="play" size={14} />}>
                Full-Width Primary Action Button
              </OreButton>
            </OreStack>
          </OreWindow>

          <OreWindow title="OreIconButton · OreSplitButton · OreJoined · OreSegmentedControl" variant="elevated" bodyPadding="md">
            <OreStack gap={14}>
              {/* IconButton Sizes & Tones */}
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 6 }}>OreIconButton (xs / sm / md / lg × tones + LED)</div>
                <OreStack direction="row" gap={8} wrap align="flex-end">
                  <OreIconButton size="xs" tone="neutral" aria-label="XS Gear" icon={<OreIcon name="gear" size={12} />} />
                  <OreIconButton size="sm" tone="primary" aria-label="SM Play" icon={<OreIcon name="play" size={13} />} />
                  <OreIconButton size="md" tone="accent" led="#4DA3F0" aria-label="MD Globe" icon={<OreIcon name="globe" size={16} />} />
                  <OreIconButton size="md" tone="realms" led="#A864F5" aria-label="MD Portal" icon={<OreIcon name="nether-portal" size={18} />} />
                  <OreIconButton size="md" tone="gold" aria-label="MD Coin" icon={<OreIcon name="minecoin" size={18} />} />
                  <OreIconButton size="lg" tone="danger" aria-label="LG Trash" icon={<OreIcon name="trash" size={16} />} />
                  <OreIconButton size="md" tone="stone" disabled aria-label="Locked" icon={<OreIcon name="lock" size={14} />} />
                </OreStack>
              </div>

              {/* SplitButton Variants */}
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 6 }}>OreSplitButton Variants (primary · realms · gold · neutral)</div>
                <OreStack direction="row" gap={8} wrap>
                  <OreSplitButton
                    label="Play World"
                    tone="primary"
                    iconLeft={<OreIcon name="play" size={13} />}
                    onClick={() => toast.push({ variant: 'task', title: 'Joining Overworld', iconSrc: ORE_ITEM_SPRITE_ASSETS['grass-block'] })}
                    actions={[
                      { id: 'realms', label: 'Create on Realms', icon: <OreIcon name="nether-portal" size={16} />, onClick: () => toast.push({ variant: 'challenge', title: 'Realm Started!', iconSrc: ORE_ITEM_SPRITE_ASSETS['nether-star'] }) },
                      { id: 'export', label: 'Export .mcworld', icon: <OreIcon name="chest" size={16} />, onClick: onOpenModal },
                    ]}
                  />
                  <OreSplitButton
                    label="Deploy"
                    size="sm"
                    tone="realms"
                    iconLeft={<OreIcon name="pixel-bolt" size={14} />}
                    onClick={() => toast.push({ variant: 'goal', title: 'Realm Deployed', iconSrc: ORE_ITEM_SPRITE_ASSETS['ender-pearl'] })}
                    actions={[
                      { id: 'staging', label: 'Staging Realm', onClick: () => {} },
                      { id: 'backup', label: 'Snapshot Backup', onClick: onOpenModal },
                    ]}
                  />
                  <OreSplitButton
                    label="Buy Pass"
                    size="sm"
                    tone="gold"
                    iconLeft={<OreIcon name="minecoin" size={14} />}
                    onClick={() => toast.push({ variant: 'recipe', title: 'Pass Activated', iconSrc: ORE_ITEM_SPRITE_ASSETS['golden-apple'] })}
                    actions={[
                      { id: 'gift', label: 'Gift to Friend', onClick: () => {} },
                      { id: 'redeem', label: 'Redeem Code', onClick: () => {} },
                    ]}
                  />
                </OreStack>
              </div>

              {/* Joined Pagination & Action Strip */}
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 6 }}>OreJoined (Fused Pagination &amp; Mixed Strip)</div>
                <OreStack direction="row" gap={12} wrap align="center">
                  <OreJoined>
                    <OreIconButton size="sm" aria-label="Prev Page" icon={<OreIcon name="chevron-left" size={12} />} onClick={() => setPageIdx((p) => Math.max(1, p - 1))} />
                    {[1, 2, 3, 4].map((p) => (
                      <OreButton key={p} size="sm" tone={pageIdx === p ? 'primary' : 'neutral'} onClick={() => setPageIdx(p)}>
                        {p}
                      </OreButton>
                    ))}
                    <OreIconButton size="sm" aria-label="Next Page" icon={<OreIcon name="chevron-right" size={12} />} onClick={() => setPageIdx((p) => Math.min(4, p + 1))} />
                  </OreJoined>
                  <OreJoined>
                    <OreButton size="sm" tone="neutral" iconLeft={<OreIcon name="copy" size={12} />}>Clone</OreButton>
                    <OreButton size="sm" tone="accent">Share</OreButton>
                    <OreIconButton size="sm" tone="danger" aria-label="Delete" icon={<OreIcon name="trash" size={12} />} />
                  </OreJoined>
                </OreStack>
              </div>

              {/* Segmented Controls */}
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 6 }}>OreSegmentedControl (primary · realms · gold · icon+label · fullWidth)</div>
                <OreStack gap={8}>
                  <OreStack direction="row" gap={8} wrap>
                    <OreSegmentedControl
                      aria-label="Game Mode"
                      value={segToneA}
                      onChange={setSegToneA}
                      activeTone="primary"
                      options={[
                        { value: 'survival', label: 'Survival' },
                        { value: 'creative', label: 'Creative' },
                        { value: 'adventure', label: 'Adventure' },
                      ]}
                    />
                    <OreSegmentedControl
                      aria-label="Layout Mode"
                      value={segIcons}
                      onChange={setSegIcons}
                      activeTone="gold"
                      options={[
                        { value: 'list', label: 'List', icon: <OreIcon name="pixel-scroll" size={14} /> },
                        { value: 'grid', label: 'Grid', icon: <OreIcon name="crafting-table" size={14} /> },
                        { value: 'compact', label: 'Dense', icon: <OreIcon name="pixel-chip" size={14} /> },
                      ]}
                    />
                  </OreStack>
                  <OreSegmentedControl
                    aria-label="Dimension"
                    fullWidth
                    size="md"
                    activeTone="realms"
                    value={segToneB}
                    onChange={setSegToneB}
                    options={[
                      { value: 'overworld', label: 'Overworld', icon: <OreIcon name="overworld" size={16} /> },
                      { value: 'nether', label: 'The Nether', icon: <OreIcon name="nether-portal" size={16} /> },
                      { value: 'end', label: 'The End', icon: <OreIcon name="shulker-box" size={16} /> },
                    ]}
                  />
                </OreStack>
              </div>
            </OreStack>
          </OreWindow>
        </OreGrid>

        {/* Feature Tile Buttons + Gamepad Focus Brackets */}
        <OreWindow title="04 · OreTileButton + OreFocusBrackets (Gamepad / Keyboard Target Selection)" variant="elevated" bodyPadding="md">
          <OreGrid columns="auto-fill" minColumnWidth={180} gap={10}>
            <OreFocusBrackets active={selectedTile === 'realms'}>
              <OreTileButton
                icon={<OreIcon name="nether-portal" size={28} />}
                title="Realms Plus"
                subtitle="10-Player Cloud"
                tone={selectedTile === 'realms' ? 'realms' : 'neutral'}
                selected={selectedTile === 'realms'}
                onClick={() => setSelectedTile('realms')}
              />
            </OreFocusBrackets>
            <OreFocusBrackets active={selectedTile === 'explore'} color="#68BD4F">
              <OreTileButton
                icon={<OreIcon name="explore" size={28} />}
                title="Templates"
                subtitle="Curated Worlds"
                tone={selectedTile === 'explore' ? 'primary' : 'neutral'}
                selected={selectedTile === 'explore'}
                onClick={() => setSelectedTile('explore')}
              />
            </OreFocusBrackets>
            <OreFocusBrackets active={selectedTile === 'gold'} color="#FFE07D">
              <OreTileButton
                icon={<OreIcon name="minecoin" size={28} />}
                title="Marketplace"
                subtitle="Add-Ons &amp; Skins"
                tone={selectedTile === 'gold' ? 'gold' : 'neutral'}
                selected={selectedTile === 'gold'}
                onClick={() => setSelectedTile('gold')}
              />
            </OreFocusBrackets>
            <OreFocusBrackets active={selectedTile === 'challenge'} color="#F57A7E">
              <OreTileButton
                icon={<OreIcon name="challenge" size={28} />}
                title="Hardcore"
                subtitle="1 Life · Locked"
                tone={selectedTile === 'challenge' ? 'danger' : 'neutral'}
                selected={selectedTile === 'challenge'}
                onClick={() => setSelectedTile('challenge')}
              />
            </OreFocusBrackets>
          </OreGrid>
        </OreWindow>

        <OreDivider strong label="05 · H1–H4 Hover Highlight Matrix (Reference SVG Spec)" />

        {/* H1–H4 Comparison Matrix */}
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
      </OreStack>
    </OreSurface>
  );
}
