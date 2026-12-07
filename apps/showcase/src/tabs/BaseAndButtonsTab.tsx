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
import { useI18n } from '../i18n';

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
  const { bi } = useI18n();
  const toast = useOreToast();
  const [search, setSearch] = useState('');
  const [toolbarChestOn, setToolbarChestOn] = useState(true);
  const [selectedTile, setSelectedTile] = useState<'realms' | 'explore' | 'challenge' | 'gold'>('realms');
  const [segToneA, setSegToneA] = useState<'survival' | 'creative' | 'adventure'>('survival');
  const [segToneB, setSegToneB] = useState<'overworld' | 'nether' | 'end'>('overworld');
  const [segIcons, setSegIcons] = useState<'list' | 'grid' | 'compact'>('grid');
  const [diyActive, setDiyActive] = useState(true);
  const [pageIdx, setPageIdx] = useState(2);

  const hoverModes: { id: OreHoverStyle; label: string; desc: string }[] = [
    { id: 'lift', label: bi('H1 · 提亮', 'H1 · Lift'), desc: bi('表面与内缘提亮', 'Brightens face and rim') },
    { id: 'contour', label: bi('H2 · 轮廓', 'H2 · Contour'), desc: bi('2px 白色外描边', '2px white outer outline') },
    { id: 'thumb', label: bi('H3 · 滑块', 'H3 · Thumb'), desc: bi('提亮滑块与底唇 LED', 'Highlights thumb and LED') },
    { id: 'semantic', label: bi('H4 · 语义内框', 'H4 · Semantic'), desc: bi('按语义色点亮内缘', 'Tints inner rim by state') },
  ];

  const surfaceVariants: { id: OreSurfaceVariant; label: string; desc: string }[] = [
    { id: 'window', label: 'window', desc: bi('窗口', 'Window') },
    { id: 'panel', label: 'panel', desc: bi('面板', 'Panel') },
    { id: 'elevated', label: 'elevated', desc: bi('抬升层', 'Elevated') },
    { id: 'header', label: 'header', desc: bi('顶栏', 'Header') },
    { id: 'footer', label: 'footer', desc: bi('底栏', 'Footer') },
    { id: 'well', label: 'well', desc: bi('内凹槽', 'Well') },
    { id: 'toolbar', label: 'toolbar', desc: bi('工具条', 'Toolbar') },
    { id: 'card', label: 'card', desc: bi('卡片', 'Card') },
  ];

  return (
    <OreSurface variant="panel" padding="lg">
      <OreStack gap={20}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>
            {bi('工具栏', 'Toolbar')}
          </div>
          <OreToolbar>
            <div style={{ width: 190 }}>
              <OreInput
                placeholder={bi('搜索...', 'Search...')}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                clearable
                onClear={() => setSearch('')}
                prefixIcon={<OreIcon name="search" size={13} />}
              />
            </div>
            <OreButton tone="neutral" iconRight={<OreIcon name="chevron-down" size={12} />}>
              {bi('预设', 'Preset')}
            </OreButton>
            <OreSwitch
              checked={toolbarChestOn}
              onChange={setToolbarChestOn}
              aria-label={bi('箱子开关', 'Chest Toggle')}
              badge={(on) => <OreIcon name={on ? 'chest' : 'chest-dim'} size={16} />}
            />
            <OreJoined>
              <OreTooltip content={bi('撤销 (Ctrl+Z)', 'Undo (Ctrl+Z)')} placement="top">
                <OreIconButton aria-label={bi('撤销', 'Undo')} icon={<OreIcon name="undo" size={14} />} />
              </OreTooltip>
              <OreTooltip content={bi('重做 (Ctrl+Y)', 'Redo (Ctrl+Y)')} placement="top">
                <OreIconButton aria-label={bi('重做', 'Redo')} icon={<OreIcon name="redo" size={14} />} />
              </OreTooltip>
            </OreJoined>
            <OreButton
              tone="primary"
              onClick={() =>
                toast.push({
                  variant: 'task',
                  eyebrow: bi('已执行', 'Done'),
                  title: bi('指令已发送', 'Command sent'),
                  iconSrc: ORE_ITEM_SPRITE_ASSETS['emerald'],
                })
              }
            >
              {bi('发送', 'Send')}
            </OreButton>
            <OreButton tone="accent">{bi('市场', 'Store')}</OreButton>
            <OreButton tone="danger" iconLeft={<OreIcon name="trash" size={13} />}>
              {bi('删除', 'Delete')}
            </OreButton>
          </OreToolbar>
        </div>

        <OreDivider strong label={bi('基础原语', 'Base Primitives')} />

        <OreGrid columns="auto-fill" minColumnWidth={420} gap={14} style={{ alignItems: 'start' }}>
          <OreWindow title={bi('容器表面 (OreSurface)', 'Surfaces (OreSurface)')} variant="elevated" bodyPadding="md">
            <OreGrid columns={4} gap={8}>
              {surfaceVariants.map((s) => (
                <OreSurface key={s.id} variant={s.id} padding="sm" style={{ minHeight: 62 }}>
                  <div style={{ fontSize: 11.5, fontWeight: 700 }}>{s.label}</div>
                  <div style={{ fontSize: 10.5, color: 'var(--ore-muted)', marginTop: 2 }}>{s.desc}</div>
                </OreSurface>
              ))}
            </OreGrid>
            <div style={{ marginTop: 10 }}>
              <OreGrid columns={2} gap={8}>
                <OreSurface variant="card" padding="sm" interactive>
                  <div style={{ fontSize: 12, fontWeight: 700 }}>{bi('可交互卡片', 'Interactive Card')}</div>
                  <div style={{ fontSize: 11, color: 'var(--ore-muted)' }}>{bi('支持悬停反馈', 'Hover feedback')}</div>
                </OreSurface>
                <OreSurface variant="card" padding="sm" interactive selected>
                  <div style={{ fontSize: 12, fontWeight: 700 }}>{bi('选中卡片', 'Selected Card')}</div>
                  <div style={{ fontSize: 11, color: 'var(--ore-muted)' }}>{bi('底侧高亮指示', 'Bottom indicator')}</div>
                </OreSurface>
              </OreGrid>
            </div>
          </OreWindow>

          <OreWindow title={bi('砖块、轨道与槽位', 'Brick, Track & Slot')} variant="elevated" bodyPadding="md">
            <OreStack gap={12}>
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 6 }}>
                  {bi('底座厚度与 LED 指示条', 'Base Lip Depth & LED')}
                </div>
                <OreStack direction="row" gap={8} wrap align="flex-end">
                  <OreBrick as="button" interactive tone="neutral" lip="none">None</OreBrick>
                  <OreBrick as="button" interactive tone="neutral" lip="sm">SM</OreBrick>
                  <OreBrick as="button" interactive tone="neutral" lip="md">MD</OreBrick>
                  <OreBrick as="button" interactive tone="neutral" lip="lg">LG</OreBrick>
                  <OreBrick as="button" interactive tone="neutral" led>Green</OreBrick>
                  <OreBrick as="button" interactive tone="neutral" led="#E5AA2E">Gold</OreBrick>
                  <OreBrick as="button" interactive tone="neutral" led="#A864F5">Purple</OreBrick>
                </OreStack>
              </div>

              <OreDivider label="OreTrack · OreThumb · OreSlotFrame" />

              <OreStack direction="row" gap={16} wrap align="center">
                <OreStack gap={6}>
                  <span style={{ fontSize: 11, color: 'var(--ore-muted)' }}>OreTrack</span>
                  <OreStack direction="row" gap={8} align="center">
                    <OreTrack style={{ width: 64, height: 22 }} />
                    <OreTrack
                      active={diyActive}
                      style={{ width: 64, height: 22, cursor: 'pointer' }}
                      onClick={() => setDiyActive((v) => !v)}
                    />
                  </OreStack>
                </OreStack>

                <OreStack gap={6}>
                  <span style={{ fontSize: 11, color: 'var(--ore-muted)' }}>OreThumb</span>
                  <OreStack direction="row" gap={8} align="center">
                    <OreThumb ridges={0} style={{ width: 24, height: 30 }} />
                    <OreThumb ridges={1} style={{ width: 24, height: 30 }} />
                    <OreThumb ridges={2} style={{ width: 30, height: 34 }} />
                  </OreStack>
                </OreStack>

                <OreStack gap={6}>
                  <span style={{ fontSize: 11, color: 'var(--ore-muted)' }}>OreSlotFrame</span>
                  <OreStack direction="row" gap={6} align="center">
                    <OreSlotFrame standalone size={44} aria-label={bi('空槽位', 'Empty slot')} />
                    <OreSlotFrame standalone selected size={44} aria-label={bi('选中槽位', 'Selected slot')}>
                      <OreItemSprite item="emerald" size={32} />
                    </OreSlotFrame>
                    <OreSlotFrame standalone size={44} aria-label={bi('附魔槽位', 'Enchanted slot')}>
                      <OreItemSprite item="diamond-sword" size={32} enchanted />
                    </OreSlotFrame>
                  </OreStack>
                </OreStack>
              </OreStack>
            </OreStack>
          </OreWindow>
        </OreGrid>

        <OreDivider strong label={bi('按钮与操作控件', 'Buttons & Actions')} />

        <OreGrid columns="auto-fill" minColumnWidth={420} gap={14} style={{ alignItems: 'start' }}>
          <OreWindow title={bi('按钮 (OreButton)', 'Buttons (OreButton)')} variant="elevated" bodyPadding="md">
            <OreStack gap={12}>
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 6 }}>{bi('色调', 'Tones')}</div>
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

              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 6 }}>{bi('尺寸', 'Sizes')}</div>
                <OreStack direction="row" gap={8} wrap align="flex-end">
                  <OreButton size="xs" tone="primary">XS</OreButton>
                  <OreButton size="sm" tone="primary">SM</OreButton>
                  <OreButton size="md" tone="primary">MD</OreButton>
                  <OreButton size="lg" tone="primary">LG</OreButton>
                  <OreButton size="xl" tone="realms">XL</OreButton>
                  <OreButton size="hero" tone="gold" iconLeft={<OreIcon name="play" size={15} />}>
                    Hero
                  </OreButton>
                </OreStack>
              </div>

              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 6 }}>{bi('状态', 'States')}</div>
                <OreStack direction="row" gap={8} wrap align="center">
                  <OreButton tone="primary" loading>{bi('保存中...', 'Saving...')}</OreButton>
                  <OreButton tone="neutral" disabled>{bi('禁用', 'Disabled')}</OreButton>
                  <OreButton tone="accent" selected>{bi('选中', 'Selected')}</OreButton>
                  <OreButton tone="neutral" led iconLeft={<OreIcon name="pixel-wifi" size={16} />}>{bi('在线', 'Online')}</OreButton>
                  <OreButton tone="stone" iconRight={<OreIcon name="chevron-right" size={12} />}>{bi('下一步', 'Next')}</OreButton>
                </OreStack>
              </div>

              <OreButton tone="primary" fullWidth iconLeft={<OreIcon name="play" size={14} />}>
                {bi('通栏主按钮', 'Full-Width Action')}
              </OreButton>
            </OreStack>
          </OreWindow>

          <OreWindow title={bi('图标按钮、分裂按钮与分段器', 'Icon, Split & Segmented')} variant="elevated" bodyPadding="md">
            <OreStack gap={14}>
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 6 }}>OreIconButton</div>
                <OreStack direction="row" gap={8} wrap align="flex-end">
                  <OreIconButton size="xs" tone="neutral" aria-label="XS" icon={<OreIcon name="gear" size={12} />} />
                  <OreIconButton size="sm" tone="primary" aria-label="SM" icon={<OreIcon name="play" size={13} />} />
                  <OreIconButton size="md" tone="accent" led="#4DA3F0" aria-label="MD" icon={<OreIcon name="globe" size={16} />} />
                  <OreIconButton size="md" tone="realms" led="#A864F5" aria-label="Portal" icon={<OreIcon name="nether-portal" size={18} />} />
                  <OreIconButton size="md" tone="gold" aria-label="Coin" icon={<OreIcon name="minecoin" size={18} />} />
                  <OreIconButton size="lg" tone="danger" aria-label="Delete" icon={<OreIcon name="trash" size={16} />} />
                  <OreIconButton size="md" tone="stone" disabled aria-label="Locked" icon={<OreIcon name="lock" size={14} />} />
                </OreStack>
              </div>

              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 6 }}>OreSplitButton</div>
                <OreStack direction="row" gap={8} wrap>
                  <OreSplitButton
                    label={bi('开始游戏', 'Play')}
                    tone="primary"
                    iconLeft={<OreIcon name="play" size={13} />}
                    onClick={() => toast.push({ variant: 'task', title: bi('进入主世界', 'Joining Overworld'), iconSrc: ORE_ITEM_SPRITE_ASSETS['grass-block'] })}
                    actions={[
                      { id: 'realms', label: bi('部署至 Realms', 'Deploy to Realms'), icon: <OreIcon name="nether-portal" size={16} />, onClick: () => {} },
                      { id: 'export', label: bi('导出存档', 'Export Save'), icon: <OreIcon name="chest" size={16} />, onClick: onOpenModal },
                    ]}
                  />
                  <OreSplitButton
                    label={bi('发布', 'Deploy')}
                    size="sm"
                    tone="realms"
                    iconLeft={<OreIcon name="pixel-bolt" size={14} />}
                    onClick={() => toast.push({ variant: 'goal', title: bi('已发布', 'Deployed'), iconSrc: ORE_ITEM_SPRITE_ASSETS['ender-pearl'] })}
                    actions={[
                      { id: 'staging', label: bi('测试服', 'Staging'), onClick: () => {} },
                      { id: 'backup', label: bi('快照备份', 'Backup'), onClick: onOpenModal },
                    ]}
                  />
                </OreStack>
              </div>

              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 6 }}>OreJoined</div>
                <OreStack direction="row" gap={12} wrap align="center">
                  <OreJoined>
                    <OreIconButton size="sm" aria-label={bi('上一页', 'Prev')} icon={<OreIcon name="chevron-left" size={12} />} onClick={() => setPageIdx((p) => Math.max(1, p - 1))} />
                    {[1, 2, 3, 4].map((p) => (
                      <OreButton key={p} size="sm" tone={pageIdx === p ? 'primary' : 'neutral'} onClick={() => setPageIdx(p)}>
                        {p}
                      </OreButton>
                    ))}
                    <OreIconButton size="sm" aria-label={bi('下一页', 'Next')} icon={<OreIcon name="chevron-right" size={12} />} onClick={() => setPageIdx((p) => Math.min(4, p + 1))} />
                  </OreJoined>
                  <OreJoined>
                    <OreButton size="sm" tone="neutral" iconLeft={<OreIcon name="copy" size={12} />}>{bi('复制', 'Copy')}</OreButton>
                    <OreButton size="sm" tone="accent">{bi('分享', 'Share')}</OreButton>
                    <OreIconButton size="sm" tone="danger" aria-label={bi('删除', 'Delete')} icon={<OreIcon name="trash" size={12} />} />
                  </OreJoined>
                </OreStack>
              </div>

              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 6 }}>OreSegmentedControl</div>
                <OreStack gap={12}>
                  <OreSegmentedControl
                    label={bi('游戏模式', 'Game Mode')}
                    description={bi('切换世界的默认玩法规则', 'Select the default gameplay rules')}
                    fullWidth
                    size="md"
                    activeTone="primary"
                    value={segToneA}
                    onChange={setSegToneA}
                    options={[
                      { value: 'survival', label: bi('生存', 'Survival'), description: bi('采集资源、合成装备并抵御怪物。', 'Gather resources, craft gear, and survive mobs.') },
                      { value: 'creative', label: bi('创造', 'Creative'), description: bi('无限资源、自由飞行与即时破坏方块。', 'Unlimited blocks, flight, and instant breaking.') },
                      { value: 'adventure', label: bi('冒险', 'Adventure'), description: bi('仅允许使用指定工具与场景交互。', 'Interact with maps using designated tools only.') },
                    ]}
                  />
                  <OreStack direction="row" gap={8} wrap>
                    <OreSegmentedControl
                      aria-label={bi('布局', 'Layout')}
                      value={segIcons}
                      onChange={setSegIcons}
                      activeTone="gold"
                      options={[
                        { value: 'list', label: bi('列表', 'List'), icon: <OreIcon name="pixel-scroll" size={14} /> },
                        { value: 'grid', label: bi('网格', 'Grid'), icon: <OreIcon name="crafting-table" size={14} /> },
                        { value: 'compact', label: bi('紧凑', 'Dense'), icon: <OreIcon name="pixel-chip" size={14} /> },
                      ]}
                    />
                  </OreStack>
                  <OreSegmentedControl
                    aria-label={bi('维度', 'Dimension')}
                    fullWidth
                    size="sm"
                    activeTone="realms"
                    value={segToneB}
                    onChange={setSegToneB}
                    options={[
                      { value: 'overworld', label: bi('主世界', 'Overworld'), icon: <OreIcon name="overworld" size={16} /> },
                      { value: 'nether', label: bi('下界', 'Nether'), icon: <OreIcon name="nether-portal" size={16} /> },
                      { value: 'end', label: bi('末地', 'The End'), icon: <OreIcon name="shulker-box" size={16} /> },
                    ]}
                  />
                </OreStack>
              </div>
            </OreStack>
          </OreWindow>
        </OreGrid>

        <OreWindow title={bi('磁贴按钮与焦点括号', 'Tile Buttons & Focus Brackets')} variant="elevated" bodyPadding="md">
          <OreGrid columns="auto-fill" minColumnWidth={180} gap={10}>
            <OreFocusBrackets active={selectedTile === 'realms'}>
              <OreTileButton
                icon={<OreIcon name="nether-portal" size={24} />}
                title="Realms"
                subtitle={bi('多人云服', 'Cloud Server')}
                tone={selectedTile === 'realms' ? 'realms' : 'neutral'}
                selected={selectedTile === 'realms'}
                onClick={() => setSelectedTile('realms')}
              />
            </OreFocusBrackets>
            <OreFocusBrackets active={selectedTile === 'explore'} color="#68BD4F">
              <OreTileButton
                icon={<OreIcon name="explore" size={24} />}
                title={bi('世界模板', 'Templates')}
                subtitle={bi('预设地图', 'Starter Maps')}
                tone={selectedTile === 'explore' ? 'primary' : 'neutral'}
                selected={selectedTile === 'explore'}
                onClick={() => setSelectedTile('explore')}
              />
            </OreFocusBrackets>
            <OreFocusBrackets active={selectedTile === 'gold'} color="#FFE07D">
              <OreTileButton
                icon={<OreIcon name="minecoin" size={22} />}
                title={bi('商店', 'Store')}
                subtitle={bi('模组与皮肤', 'Add-Ons & Skins')}
                tone={selectedTile === 'gold' ? 'gold' : 'neutral'}
                selected={selectedTile === 'gold'}
                onClick={() => setSelectedTile('gold')}
              />
            </OreFocusBrackets>
            <OreFocusBrackets active={selectedTile === 'challenge'} color="#F57A7E">
              <OreTileButton
                icon={<OreIcon name="challenge" size={24} />}
                title={bi('极限模式', 'Hardcore')}
                subtitle={bi('单命锁定', 'Single Life')}
                tone={selectedTile === 'challenge' ? 'danger' : 'neutral'}
                selected={selectedTile === 'challenge'}
                onClick={() => setSelectedTile('challenge')}
              />
            </OreFocusBrackets>
          </OreGrid>
        </OreWindow>

        <OreDivider strong label={bi('悬停模式对比 (H1–H4)', 'Hover Modes (H1–H4)')} />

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
                <span>{bi('模式', 'Mode')}</span>
                <span style={{ textAlign: 'center' }}>{bi('开 · 常态', 'ON · Rest')}</span>
                <span style={{ textAlign: 'center' }}>{bi('开 · 悬停', 'ON · Hover')}</span>
                <span style={{ textAlign: 'center' }}>{bi('关 · 常态', 'OFF · Rest')}</span>
                <span style={{ textAlign: 'center' }}>{bi('关 · 悬停', 'OFF · Hover')}</span>
                <span style={{ textAlign: 'center' }}>{bi('按钮悬停', 'Buttons')}</span>
              </div>
              {hoverModes.map((m, idx) => (
                <div
                  key={m.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(180px, 1.3fr) 110px 110px 110px 110px 160px',
                    alignItems: 'center',
                    gap: 12,
                    paddingBottom: idx < hoverModes.length - 1 ? 14 : 2,
                    borderBottom: idx < hoverModes.length - 1 ? '1px solid var(--ore-rule)' : 'none',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 700 }}>{m.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--ore-muted)' }}>{m.desc}</div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <OreSwitch checked onChange={() => {}} aria-label={`${m.id} ON`} badge={<OreIcon name="chest" size={16} />} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <OreSwitch checked onChange={() => {}} forceHover={m.id} aria-label={`${m.id} ON Hover`} badge={<OreIcon name="chest" size={16} />} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <OreSwitch checked={false} onChange={() => {}} aria-label={`${m.id} OFF`} badge={<OreIcon name="chest-dim" size={16} />} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <OreSwitch checked={false} onChange={() => {}} forceHover={m.id} aria-label={`${m.id} OFF Hover`} badge={<OreIcon name="chest-dim" size={16} />} />
                  </div>
                  <OreStack direction="row" gap={6} justify="center">
                    <OreButton size="sm" tone="neutral" forceHover={m.id}>
                      {bi('默认', 'Neutral')}
                    </OreButton>
                    <OreButton size="sm" tone="primary" forceHover={m.id}>
                      {bi('主要', 'Primary')}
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
