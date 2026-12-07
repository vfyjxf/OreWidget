import React, { useState } from 'react';
import {
  OreAccordion,
  OreBadge,
  OreBanner,
  OreBreadcrumb,
  OreButton,
  OreDivider,
  OreGrid,
  OreHeaderBar,
  OreIcon,
  OreIconButton,
  OreInput,
  OreItemTooltipCard,
  OreModal,
  OreProgressBar,
  OreSegmentedControl,
  OreSlider,
  OreSpinner,
  OreStack,
  OreSurface,
  OreSwitch,
  OreTabs,
  OreTileButton,
  OreToolbar,
  OreTooltip,
  OreWindow,
  useOreToast,
} from '@ore-widget/react';
import type { OreBadgeTone, OreItemRarity, OreToastSurface } from '@ore-widget/react';
import { ORE_ITEM_SPRITE_ASSETS } from '../components/OreItemSprite';
import { useI18n } from '../i18n';

export function FeedbackAndNavTab() {
  const { bi } = useI18n();
  const toast = useOreToast();
  const [liveProgress, setLiveProgress] = useState(72);
  const [toastSurface, setToastSurface] = useState<OreToastSurface>('ore');
  const [modalKind, setModalKind] = useState<'none' | 'export' | 'danger' | 'quick'>('none');
  const [deleteConfirm, setDeleteConfirm] = useState('');
  const [crumbPath, setCrumbPath] = useState<string[]>(['Play', 'Realms', 'Survival', 'Backups']);

  const badgeTones: { tone: OreBadgeTone; label: string; icon?: 'warning' | 'nether-portal' }[] = [
    { tone: 'neutral', label: 'v1.21' },
    { tone: 'primary', label: bi('在线', 'Online') },
    { tone: 'accent', label: 'Beta' },
    { tone: 'warning', label: bi('作弊', 'Cheats'), icon: 'warning' },
    { tone: 'danger', label: bi('极限', 'Hardcore') },
    { tone: 'epic', label: 'Realms', icon: 'nether-portal' },
  ];

  const rarityDemos: { rarity: OreItemRarity; title: string; enchantments?: string[]; stats?: string[]; lore?: string[] }[] = [
    { rarity: 'common', title: bi('圆石', 'Cobblestone'), stats: [bi('爆炸抗性 6', 'Blast Resistance 6')] },
    { rarity: 'uncommon', title: bi('附魔书', 'Enchanted Book'), enchantments: [bi('经验修补 I', 'Mending I')] },
    { rarity: 'rare', title: bi('钻石剑', 'Diamond Sword'), enchantments: [bi('锋利 V', 'Sharpness V')], stats: [bi('+10 攻击伤害', '+10 Attack Damage')] },
    { rarity: 'epic', title: bi('下界合金镐', 'Netherite Pickaxe'), enchantments: [bi('效率 V', 'Efficiency V'), bi('时运 III', 'Fortune III')] },
  ];

  return (
    <OreSurface variant="panel" padding="lg">
      <OreStack gap={18}>
        <OreGrid columns="auto-fill" minColumnWidth={420} gap={16} style={{ alignItems: 'start' }}>
          <OreWindow
            title={bi('通知提示 (OreToast)', 'Toast (OreToast)')}
            icon={<OreIcon name="enchanted-book" size={16} />}
            variant="elevated"
            headerRight={
              <OreSegmentedControl
                aria-label={bi('通知样式', 'Toast Style')}
                value={toastSurface}
                onChange={setToastSurface}
                options={[
                  { value: 'ore', label: 'OreUI' },
                  { value: 'classic', label: bi('经典', 'Classic') },
                ]}
              />
            }
          >
            <OreStack gap={12}>
              <OreGrid columns={2} gap={8}>
                <OreButton tone="primary" iconLeft={<OreIcon name="sparkle" size={16} />} onClick={() => toast.push({ surface: toastSurface, variant: 'task', eyebrow: bi('成就达成', 'Advancement'), title: bi('钻石！', 'Diamonds!'), iconSrc: ORE_ITEM_SPRITE_ASSETS['diamond'] })}>
                  Task
                </OreButton>
                <OreButton tone="accent" iconLeft={<OreIcon name="compass" size={16} />} onClick={() => toast.push({ surface: toastSurface, variant: 'goal', eyebrow: bi('目标达成', 'Goal'), title: bi('深入下界', 'Into the Nether'), iconSrc: ORE_ITEM_SPRITE_ASSETS['ender-pearl'] })}>
                  Goal
                </OreButton>
                <OreButton tone="realms" iconLeft={<OreIcon name="challenge" size={16} />} onClick={() => toast.push({ surface: toastSurface, variant: 'challenge', eyebrow: bi('挑战完成', 'Challenge'), title: bi('残骸覆身', 'Cover Me in Debris'), iconSrc: ORE_ITEM_SPRITE_ASSETS['netherite-pickaxe'] })}>
                  Challenge
                </OreButton>
                <OreButton tone="stone" iconLeft={<OreIcon name="crafting-table" size={16} />} onClick={() => toast.push({ surface: toastSurface, variant: 'recipe', eyebrow: bi('新配方', 'Recipe'), title: bi('已解锁工作台', 'Crafting Table Unlocked'), iconSrc: ORE_ITEM_SPRITE_ASSETS['crafting-table'] })}>
                  Recipe
                </OreButton>
              </OreGrid>
              <OreButton
                tone="gold"
                fullWidth
                iconLeft={<OreIcon name="minecoin" size={16} />}
                onClick={() => {
                  toast.push({ surface: toastSurface, variant: 'task', eyebrow: bi('成就达成', 'Advancement'), title: bi('获得升级', 'Getting an Upgrade'), iconSrc: ORE_ITEM_SPRITE_ASSETS['iron-ingot'] });
                  toast.push({ surface: toastSurface, variant: 'goal', eyebrow: bi('目标达成', 'Goal'), title: bi('天空才是极限', 'Sky is the Limit'), iconSrc: ORE_ITEM_SPRITE_ASSETS['emerald'] });
                }}
              >
                {bi('连续触发', 'Stack Demo')}
              </OreButton>
            </OreStack>
          </OreWindow>

          <OreWindow title={bi('模态框与加载指示器', 'Modal & Spinner')} icon={<OreIcon name="chest" size={18} />} variant="elevated">
            <OreStack gap={10}>
              <OreGrid columns={3} gap={8}>
                <OreButton tone="primary" onClick={() => setModalKind('export')}>{bi('备份弹窗', 'Backup')}</OreButton>
                <OreButton tone="danger" iconLeft={<OreIcon name="trash" size={13} />} onClick={() => setModalKind('danger')}>{bi('危险确认', 'Delete')}</OreButton>
                <OreButton tone="realms" onClick={() => setModalKind('quick')}>{bi('快捷选择', 'Picker')}</OreButton>
              </OreGrid>
              <OreDivider label="OreSpinner" />
              <OreSurface variant="well" padding="md">
                <OreStack direction="row" gap={20} align="center" justify="space-between" wrap>
                  <OreStack direction="row" gap={14} align="center">
                    <OreSpinner size={12} />
                    <OreSpinner size={16} />
                    <OreSpinner size={24} />
                    <OreSpinner size={32} />
                  </OreStack>
                  <span style={{ fontSize: 12, color: 'var(--ore-muted)' }}>
                    {bi('同步中...', 'Syncing...')}
                  </span>
                </OreStack>
              </OreSurface>
            </OreStack>
          </OreWindow>
        </OreGrid>

        <OreGrid columns="auto-fill" minColumnWidth={420} gap={16} style={{ alignItems: 'start' }}>
          <OreWindow title={bi('提示横幅 (OreBanner)', 'Banners (OreBanner)')} variant="elevated">
            <OreStack gap={10}>
              <OreBanner tone="info" title={bi('版本就绪', 'Version Ready')}>
                {bi('当前存档支持跨平台联机。', 'Cross-platform play is enabled.')}
              </OreBanner>
              <OreBanner tone="success" title={bi('备份完成', 'Backup Verified')} action={<OreButton size="xs" tone="primary">{bi('恢复', 'Restore')}</OreButton>}>
                {bi('快照已校验通过（142.8 MB）。', 'Snapshot verified (142.8 MB).')}
              </OreBanner>
              <OreBanner tone="warning" title={bi('成就已关闭', 'Achievements Disabled')}>
                {bi('启用作弊后无法获得成就。', 'Enabling cheats disables achievements.')}
              </OreBanner>
              <OreBanner tone="danger" title={bi('删除存档', 'Delete World')} action={<OreButton size="xs" tone="danger">{bi('删除', 'Wipe')}</OreButton>}>
                {bi('此操作无法撤销。', 'This action cannot be undone.')}
              </OreBanner>
            </OreStack>
          </OreWindow>

          <OreWindow title={bi('徽章与进度条', 'Badges & Progress')} variant="elevated">
            <OreStack gap={14}>
              <OreStack direction="row" gap={8} wrap>
                {badgeTones.map((b) => (
                  <OreBadge key={b.tone} tone={b.tone} icon={b.icon ? <OreIcon name={b.icon} size={14} /> : undefined}>
                    {b.label}
                  </OreBadge>
                ))}
              </OreStack>

              <OreDivider label="OreProgressBar" />

              <OreStack gap={12}>
                <OreProgressBar label={bi('下载进度', 'Download')} rightText={`${liveProgress}%`} value={liveProgress} tone="accent" />
                <OreProgressBar label={bi('存储分段', 'Storage')} rightText={`${Math.round(liveProgress / 10)}/10`} value={liveProgress} tone="health" segments={10} />
                <OreProgressBar label={bi('世界同步', 'Sync')} rightText={`${liveProgress}%`} value={liveProgress} tone="primary" />
                <OreProgressBar label={bi('经验条', 'XP')} rightText={`${liveProgress}%`} value={liveProgress} tone="xp" />
                <OreProgressBar label={bi('凋灵', 'Wither')} value={liveProgress} tone="boss" segments={12} />
                <OreSlider
                  size="md"
                  tone="primary"
                  label={bi('调整进度', 'Value')}
                  min={0}
                  max={100}
                  step={4}
                  value={liveProgress}
                  onChange={setLiveProgress}
                  formatValue={(v) => `${v}%`}
                />
              </OreStack>
            </OreStack>
          </OreWindow>
        </OreGrid>

        <OreWindow title={bi('提示框 (OreTooltip)', 'Tooltips (OreTooltip)')} variant="elevated">
          <OreStack gap={14}>
            <OreStack direction="row" gap={10} wrap align="center">
              <OreTooltip content={bi('上方提示框', 'Top tooltip')} variant="ore" placement="top">
                <OreButton size="sm" tone="neutral">{bi('上方 · OreUI', 'Top · OreUI')}</OreButton>
              </OreTooltip>
              <OreTooltip content={bi('经典紫边提示框', 'Classic tooltip')} variant="classic" placement="bottom">
                <OreButton size="sm" tone="realms">{bi('下方 · 经典', 'Bottom · Classic')}</OreButton>
              </OreTooltip>
              <OreTooltip
                variant="ore"
                placement="cursor"
                content={{
                  title: bi('附魔金苹果', 'Enchanted Golden Apple'),
                  rarity: 'epic',
                  enchantments: [bi('伤害吸收 IV (2:00)', 'Absorption IV (2:00)')],
                  stats: [bi('防火 I', 'Fire Resistance I')],
                }}
              >
                <OreButton size="sm" tone="gold" iconLeft={<OreIcon name="minecoin" size={14} />}>
                  {bi('跟随鼠标', 'Cursor Follow')}
                </OreButton>
              </OreTooltip>
            </OreStack>

            <OreGrid columns="auto-fill" minColumnWidth={230} gap={12}>
              {rarityDemos.map((item, idx) => (
                <OreSurface key={item.rarity} variant="well" padding="md" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ fontSize: 11, color: 'var(--ore-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
                    {idx % 2 === 0 ? 'ore' : 'classic'} · {item.rarity}
                  </div>
                  <OreItemTooltipCard
                    variant={idx % 2 === 0 ? 'ore' : 'classic'}
                    title={item.title}
                    rarity={item.rarity}
                    enchantments={item.enchantments}
                    stats={item.stats}
                    lore={item.lore}
                  />
                </OreSurface>
              ))}
            </OreGrid>
          </OreStack>
        </OreWindow>

        <OreGrid columns="auto-fill" minColumnWidth={420} gap={16} style={{ alignItems: 'start' }}>
          <OreWindow title={bi('面包屑、标签页与顶栏', 'Breadcrumb, Tabs & Header')} variant="elevated">
            <OreStack gap={14}>
              <div>
                <OreBreadcrumb
                  items={crumbPath.map((label, idx) => ({
                    label,
                    onClick: idx < crumbPath.length - 1 ? () => setCrumbPath(crumbPath.slice(0, idx + 1)) : undefined,
                  }))}
                />
                {crumbPath.length < 4 && (
                  <OreButton size="xs" tone="ghost" style={{ marginTop: 6 }} onClick={() => setCrumbPath(['Play', 'Realms', 'Survival', 'Backups'])}>
                    {bi('重置路径', 'Reset')}
                  </OreButton>
                )}
              </div>

              <OreTabs
                defaultActiveId="inbox"
                items={[
                  {
                    id: 'inbox',
                    label: bi('收件箱', 'Inbox'),
                    icon: <OreIcon name="envelope" size={16} />,
                    badge: <OreBadge tone="primary">3</OreBadge>,
                    content: (
                      <OreSurface variant="well" padding="md">
                        <div style={{ fontSize: 12.5 }}>{bi('3 条未读邀请。', '3 unread invites.')}</div>
                      </OreSurface>
                    ),
                  },
                  {
                    id: 'invites',
                    label: bi('邀请', 'Invites'),
                    icon: <OreIcon name="friends" size={16} />,
                    badge: <OreBadge tone="epic">NEW</OreBadge>,
                    content: (
                      <OreSurface variant="well" padding="md">
                        <div style={{ fontSize: 12.5 }}>{bi('Alex 邀请你加入世界。', 'Alex invited you to a world.')}</div>
                      </OreSurface>
                    ),
                  },
                  {
                    id: 'locked',
                    label: bi('禁用项', 'Disabled'),
                    icon: <OreIcon name="lock" size={13} />,
                    disabled: true,
                    content: <div />,
                  },
                ]}
              />

              <OreHeaderBar
                title={bi('内嵌顶栏', 'Header Bar')}
                left={<OreIcon name="command-block" size={20} />}
                right={
                  <>
                    <OreBadge tone="primary">LIVE</OreBadge>
                    <OreIconButton size="xs" aria-label={bi('设置', 'Settings')} icon={<OreIcon name="gear" size={12} />} />
                  </>
                }
              />
            </OreStack>
          </OreWindow>

          <OreStack gap={12}>
            <OreAccordion title={bi('显示设置', 'Display Settings')} icon={<OreIcon name="wrench" size={18} />} defaultOpen>
              <OreStack gap={10}>
                <OreSwitch fullWidth defaultChecked label={bi('精致图像', 'Fancy Graphics')} />
                <OreSwitch fullWidth defaultChecked label={bi('平滑光照', 'Smooth Lighting')} />
              </OreStack>
            </OreAccordion>

            <OreAccordion title={bi('资源包顺序', 'Resource Pack Order')} icon={<OreIcon name="shulker-box" size={18} />}>
              <OreToolbar>
                <OreBadge tone="primary">#1 OreUI Core</OreBadge>
                <OreBadge tone="accent">#2 Classic SFX</OreBadge>
                <OreButton size="xs" tone="neutral">{bi('排序', 'Reorder')}</OreButton>
              </OreToolbar>
            </OreAccordion>

            <OreWindow
              title={bi('标准窗口', 'Window')}
              icon={<OreIcon name="overworld" size={18} />}
              headerRight={<OreBadge tone="warning">{bi('草稿', 'Draft')}</OreBadge>}
              onClose={() => toast.push({ variant: 'recipe', title: bi('已关闭', 'Closed'), iconSrc: ORE_ITEM_SPRITE_ASSETS['torch'] })}
              footer={
                <>
                  <OreButton size="sm" tone="neutral">{bi('取消', 'Cancel')}</OreButton>
                  <OreButton size="sm" tone="primary">{bi('应用', 'Apply')}</OreButton>
                </>
              }
            >
              <div style={{ fontSize: 12.5, color: 'var(--ore-muted)' }}>
                {bi('支持标题栏、关闭按钮与底部操作区。', 'Supports header, close button, and footer actions.')}
              </div>
            </OreWindow>
          </OreStack>
        </OreGrid>
      </OreStack>

      <OreModal
        open={modalKind === 'export'}
        onClose={() => setModalKind('none')}
        title={bi('世界备份', 'World Backup')}
        icon={<OreIcon name="chest" size={20} />}
        footer={
          <>
            <OreButton tone="neutral" onClick={() => setModalKind('none')}>{bi('取消', 'Cancel')}</OreButton>
            <OreButton tone="primary" onClick={() => { setModalKind('none'); toast.push({ variant: 'goal', title: bi('备份已保存', 'Backup Saved'), iconSrc: ORE_ITEM_SPRITE_ASSETS['oak-chest'] }); }}>
              {bi('导出', 'Export')}
            </OreButton>
          </>
        }
      >
        <OreStack gap={12}>
          <OreBanner tone="info">{bi('导出当前世界的区块与资源包配置。', 'Exports chunks and pack configuration.')}</OreBanner>
          <OreSwitch fullWidth defaultChecked label={bi('包含资源包', 'Include Resource Packs')} />
        </OreStack>
      </OreModal>

      <OreModal
        open={modalKind === 'danger'}
        onClose={() => { setModalKind('none'); setDeleteConfirm(''); }}
        title={bi('永久删除存档？', 'Delete world permanently?')}
        icon={<OreIcon name="warning" size={18} />}
        maxWidth={440}
        footer={
          <>
            <OreButton tone="neutral" onClick={() => { setModalKind('none'); setDeleteConfirm(''); }}>{bi('保留', 'Keep')}</OreButton>
            <OreButton
              tone="danger"
              disabled={deleteConfirm.toUpperCase() !== 'DELETE'}
              onClick={() => {
                setModalKind('none');
                setDeleteConfirm('');
                toast.push({ variant: 'challenge', title: bi('已删除', 'Deleted'), iconSrc: ORE_ITEM_SPRITE_ASSETS['tnt'] });
              }}
            >
              {bi('确认删除', 'Delete')}
            </OreButton>
          </>
        }
      >
        <OreStack gap={12}>
          <OreBanner tone="danger">{bi('所有区块和背包数据将被永久删除。', 'All chunks and player data will be erased.')}</OreBanner>
          <OreInput label={bi('输入 DELETE 确认', 'Type DELETE to confirm')} placeholder="DELETE" value={deleteConfirm} onChange={(e) => setDeleteConfirm(e.target.value)} />
        </OreStack>
      </OreModal>

      <OreModal open={modalKind === 'quick'} onClose={() => setModalKind('none')} title={bi('快捷传送', 'Quick Teleport')} icon={<OreIcon name="nether-portal" size={20} />} maxWidth={400}>
        <OreGrid columns={2} gap={10}>
          <OreTileButton
            icon={<OreIcon name="overworld" size={24} />}
            title={bi('主世界出生点', 'Spawn')}
            subtitle="0, 64, 0"
            tone="primary"
            onClick={() => { setModalKind('none'); toast.push({ variant: 'task', title: bi('已传送', 'Teleported'), iconSrc: ORE_ITEM_SPRITE_ASSETS['compass'] }); }}
          />
          <OreTileButton
            icon={<OreIcon name="nether-portal" size={24} />}
            title={bi('下界枢纽', 'Nether Hub')}
            subtitle="-120, 128, 45"
            tone="realms"
            onClick={() => { setModalKind('none'); toast.push({ variant: 'goal', title: bi('已进入下界', 'Entered Nether'), iconSrc: ORE_ITEM_SPRITE_ASSETS['ender-pearl'] }); }}
          />
        </OreGrid>
      </OreModal>
    </OreSurface>
  );
}
