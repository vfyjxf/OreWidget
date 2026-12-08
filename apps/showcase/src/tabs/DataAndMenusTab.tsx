import React, { useState } from 'react';
import {
  OreAvatar,
  OreAvatarGroup,
  OreBadge,
  OreButton,
  OreCodeBlock,
  OreConfirmDialog,
  OreDivider,
  OreDrawer,
  OreDropdownMenu,
  OreEmptyState,
  OreFilterChips,
  OreGrid,
  OreIcon,
  OreItemTile,
  OreKbd,
  OreKeyValueList,
  OreMetricValue,
  OrePagination,
  OrePopover,
  OreSkeleton,
  OreStack,
  OreStatCard,
  OreStepper,
  OreSurface,
  OreSwitch,
  OreTable,
  OreTimeline,
  OreTopologyCanvas,
  OreTreeView,
  OreWindow,
  useOreToast,
} from '@ore-widget/react';
import type { OreItemTileTier, OreTableColumn, OreTreeNode } from '@ore-widget/react';
import { ORE_ITEM_SPRITE_ASSETS, OreItemSprite } from '../components/OreItemSprite';
import { SidebarShowcase } from '../components/SidebarShowcase';
import { useI18n } from '../i18n';

interface PlayerRow {
  id: string;
  name: string;
  role: 'Admin' | 'Builder' | 'Member';
  dimension: string;
  ping: number;
  level: number;
  status: 'online' | 'away' | 'offline';
}

const PLAYERS: PlayerRow[] = [
  { id: 'p1', name: 'Steve', role: 'Admin', dimension: 'Overworld', ping: 22, level: 42, status: 'online' },
  { id: 'p2', name: 'Alex', role: 'Builder', dimension: 'Nether', ping: 48, level: 31, status: 'online' },
  { id: 'p3', name: 'Noor', role: 'Member', dimension: 'End', ping: 112, level: 27, status: 'away' },
  { id: 'p4', name: 'Ari', role: 'Builder', dimension: 'Overworld', ping: 34, level: 19, status: 'online' },
  { id: 'p5', name: 'Kai', role: 'Member', dimension: '—', ping: 0, level: 14, status: 'offline' },
];

const PACK_TREE: OreTreeNode[] = [
  {
    id: 'root',
    label: 'oreui_pack.mcpack',
    icon: 'ui-storage',
    badge: 'v1.21',
    children: [
      { id: 'manifest', label: 'manifest.json', icon: 'pixel-scroll', badge: '2 KB' },
      {
        id: 'textures',
        label: 'textures/',
        icon: 'ui-storage',
        children: [
          { id: 'ui-dir', label: 'ui/buttons.png', icon: 'ui-paintbrush' },
          { id: 'hud-dir', label: 'hud/xp_bar.png', icon: 'ui-paintbrush' },
        ],
      },
      {
        id: 'sounds',
        label: 'sounds/',
        icon: 'ui-storage',
        children: [{ id: 'click', label: 'click.ogg', icon: 'note-block' }],
      },
    ],
  },
];

const MANIFEST_SNIPPET = `{
  "format_version": 2,
  "header": {
    "name": "OreWidget Pack",
    "version": [1, 21, 50],
    "min_engine_version": [1, 21, 0]
  }
}`;

interface DemoCraftNode {
  id: string;
  zh: string;
  en: string;
  sprite: keyof typeof ORE_ITEM_SPRITE_ASSETS;
  tier: OreItemTileTier;
  qty: number;
  cost: number;
  stationZh?: string;
  stationEn?: string;
  children: DemoCraftNode[];
}

const DEMO_TOPOLOGY: DemoCraftNode = {
  id: 'netherite-pickaxe',
  zh: '下界合金镐',
  en: 'Netherite Pickaxe',
  sprite: 'netherite-pickaxe',
  tier: 'legendary',
  qty: 1,
  cost: 1280,
  stationZh: '锻造台',
  stationEn: 'Smithing',
  children: [
    {
      id: 'diamond-pick',
      zh: '钻石核心',
      en: 'Diamond Core',
      sprite: 'diamond',
      tier: 'rare',
      qty: 3,
      cost: 540,
      stationZh: '工作台',
      stationEn: 'Crafting',
      children: [
        { id: 'iron-frame', zh: '铁锭框架', en: 'Iron Frame', sprite: 'iron-ingot', tier: 'common', qty: 4, cost: 120, children: [] },
        { id: 'emerald-lens', zh: '绿宝石棱镜', en: 'Emerald Lens', sprite: 'emerald', tier: 'uncommon', qty: 2, cost: 280, children: [] },
      ],
    },
    {
      id: 'redstone-flux',
      zh: '红石充能核',
      en: 'Redstone Flux',
      sprite: 'redstone',
      tier: 'epic',
      qty: 2,
      cost: 360,
      children: [],
    },
  ],
};

export interface DataAndMenusTabProps {
  onOpenPalette: () => void;
}

export function DataAndMenusTab({ onOpenPalette }: DataAndMenusTabProps) {
  const { bi } = useI18n();
  const toast = useOreToast();
  const [selectedRow, setSelectedRow] = useState<string>('p1');
  const [page, setPage] = useState(2);
  const [wizardStep, setWizardStep] = useState(1);
  const [filters, setFilters] = useState<string[]>(['survival', 'realms']);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [autoSave, setAutoSave] = useState(true);
  const [selectedTree, setSelectedTree] = useState<string>('manifest');

  const columns: OreTableColumn<PlayerRow>[] = [
    {
      key: 'name',
      header: bi('玩家', 'Player'),
      sortable: true,
      render: (r) => (
        <OreStack direction="row" gap={8} align="center">
          <OreAvatar name={r.name} size="xs" status={r.status} />
          <span style={{ fontWeight: 700 }}>{r.name}</span>
        </OreStack>
      ),
    },
    {
      key: 'role',
      header: bi('身份', 'Role'),
      sortable: true,
      render: (r) => (
        <OreBadge tone={r.role === 'Admin' ? 'epic' : r.role === 'Builder' ? 'primary' : 'neutral'}>
          {r.role}
        </OreBadge>
      ),
    },
    { key: 'dimension', header: bi('维度', 'Dimension'), sortable: true },
    {
      key: 'level',
      header: bi('等级', 'Level'),
      align: 'right',
      sortable: true,
      sortValue: (r) => r.level,
      render: (r) => <span style={{ color: 'var(--ore-led-on)', fontWeight: 700 }}>Lv.{r.level}</span>,
    },
    {
      key: 'ping',
      header: bi('延迟', 'Ping'),
      align: 'right',
      sortable: true,
      sortValue: (r) => r.ping,
      render: (r) => (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <OreIcon
            name={r.ping === 0 ? 'ui-ping-offline' : r.ping < 80 ? 'ui-ping-green' : 'ui-ping-yellow'}
            size={14}
          />
          <span>{r.ping === 0 ? '—' : `${r.ping}ms`}</span>
        </span>
      ),
    },
  ];

  return (
    <OreSurface variant="panel" padding="lg">
      <OreStack gap={18}>
        <OreWindow
          title={bi('多级侧栏导航 (OreSidebar)', 'Multi-Level Sidebar (OreSidebar)')}
          icon={<OreIcon name="ui-settings" size={18} />}
          variant="elevated"
        >
          <SidebarShowcase />
        </OreWindow>

        <OreGrid columns="auto-fill" minColumnWidth={220} gap={12}>
          <OreStatCard
            label={bi('在线玩家', 'Players')}
            value="14 / 20"
            icon={<OreIcon name="ui-multiplayer" size={20} />}
            delta="+4"
            deltaTone="primary"
            progress={70}
            progressTone="primary"
          />
          <OreStatCard
            label={bi('服务器帧率', 'Tick Rate')}
            value="20.0 TPS"
            icon={<OreIcon name="ui-server" size={18} />}
            delta="99.8%"
            deltaTone="accent"
            progress={98}
            progressTone="accent"
          />
          <OreStatCard
            label={bi('存档占用', 'Storage')}
            value="1.42 GB"
            icon={<OreIcon name="ui-storage" size={18} />}
            delta="71%"
            deltaTone="warning"
            progress={71}
            progressTone="gold"
          />
          <OreStatCard
            label={bi('平均延迟', 'Latency')}
            value="24 ms"
            icon={<OreIcon name="ui-ping-green" size={14} />}
            delta={bi('良好', 'Good')}
            deltaTone="epic"
            subtitle="Tokyo · 1.21.50"
          />
        </OreGrid>

        <OreWindow
          title={bi('表格与分页', 'Table & Pagination')}
          icon={<OreIcon name="ui-profile" size={18} />}
          variant="elevated"
          headerRight={
            <OreAvatarGroup
              size="xs"
              max={4}
              avatars={[
                { name: 'Steve', status: 'online', bg: '#3C8527' },
                { name: 'Alex', status: 'online', bg: '#2B6CB0' },
                { name: 'Noor', status: 'away', bg: '#7B3FE4' },
                { name: 'Ari', status: 'online', bg: '#C98A16' },
                { name: 'Kai', status: 'offline' },
              ]}
            />
          }
          footer={<OrePagination page={page} totalPages={12} onChange={setPage} />}
        >
          <OreStack gap={12}>
            <OreFilterChips
              selected={filters}
              onChange={setFilters}
              options={[
                { value: 'survival', label: bi('生存', 'Survival'), icon: <OreIcon name="survival" size={14} />, count: 12 },
                { value: 'realms', label: 'Realms', icon: <OreIcon name="nether-portal" size={14} />, count: 4 },
                { value: 'addons', label: bi('模组', 'Add-Ons'), icon: <OreIcon name="ui-addon" size={12} />, count: 9 },
                { value: 'hardcore', label: bi('极限', 'Hardcore'), icon: <OreIcon name="hardcore-heart" size={14} />, count: 2 },
              ]}
            />
            <OreTable
              columns={columns}
              data={PLAYERS}
              selectedId={selectedRow}
              onRowClick={(r) => setSelectedRow(r.id)}
            />
          </OreStack>
        </OreWindow>

        <OreGrid columns="auto-fill" minColumnWidth={420} gap={16} style={{ alignItems: 'start' }}>
          <OreWindow title={bi('浮层与菜单', 'Overlays & Menus')} icon={<OreIcon name="ui-settings" size={18} />} variant="elevated">
            <OreStack gap={14}>
              <OreStack direction="row" gap={8} wrap align="center">
                <OreButton tone="primary" iconLeft={<OreIcon name="ui-storage" size={14} />} onClick={() => setDrawerOpen(true)}>
                  {bi('打开抽屉', 'Drawer')}
                </OreButton>
                <OreButton tone="accent" iconLeft={<OreIcon name="ui-search" size={14} />} onClick={onOpenPalette}>
                  {bi('命令面板', 'Palette')} (⌘K)
                </OreButton>
                <OreButton tone="danger" iconLeft={<OreIcon name="ui-trash" size={14} />} onClick={() => setConfirmOpen(true)}>
                  {bi('确认框', 'Confirm')}
                </OreButton>
                <OreDropdownMenu
                  trigger={
                    <OreButton tone="neutral" iconRight={<OreIcon name="chevron-down" size={12} />}>
                      {bi('更多操作', 'Actions')}
                    </OreButton>
                  }
                  items={[
                    { type: 'label', label: bi('存档操作', 'Actions') },
                    { id: 'edit', label: bi('编辑设置', 'Settings'), icon: <OreIcon name="ui-edit" size={14} />, shortcut: '⌘E', onSelect: () => setDrawerOpen(true) },
                    { id: 'copy', label: bi('复制存档', 'Duplicate'), icon: <OreIcon name="ui-copy" size={12} />, shortcut: '⌘D', onSelect: () => toast.push({ variant: 'task', title: bi('已复制', 'Duplicated'), iconSrc: ORE_ITEM_SPRITE_ASSETS['oak-chest'] }) },
                    { id: 'autosave', label: bi('自动备份', 'Auto-Backup'), checked: autoSave, onSelect: () => setAutoSave((v) => !v) },
                    { type: 'divider' },
                    { id: 'delete', label: bi('清理区块', 'Prune Chunks'), icon: <OreIcon name="ui-trash" size={14} />, danger: true, onSelect: () => setConfirmOpen(true) },
                  ]}
                />
                <OrePopover
                  trigger={
                    <OreButton tone="realms" iconLeft={<OreIcon name="ui-tip" size={14} />}>
                      {bi('气泡', 'Popover')}
                    </OreButton>
                  }
                  content={
                    <OreStack gap={10}>
                      <div style={{ fontSize: 13, fontWeight: 700 }}>{bi('云同步', 'Cloud Sync')}</div>
                      <OreSwitch shape="flush" size="sm" checked={autoSave} onChange={setAutoSave} label={bi('自动备份', 'Auto-Backup')} />
                    </OreStack>
                  }
                />
              </OreStack>

              <OreDivider label={bi('步骤条', 'Stepper')} />

              <OreStepper
                activeIndex={wizardStep}
                onStepClick={setWizardStep}
                steps={[
                  { id: 'info', label: bi('基本信息', 'Info') },
                  { id: 'packs', label: bi('资源包', 'Packs') },
                  { id: 'rules', label: bi('规则', 'Rules') },
                  { id: 'launch', label: bi('创建', 'Create') },
                ]}
              />

              <OreDivider label={bi('键值对', 'Key-Value')} />

              <OreKeyValueList
                columns={2}
                items={[
                  { label: bi('地址', 'Address'), value: 'play.example.com', copyText: 'play.example.com:19132' },
                  { label: bi('种子', 'Seed'), value: '-48291044312', copyText: '-48291044312' },
                  { label: bi('版本', 'Version'), value: '1.21.50' },
                  { label: bi('出生点', 'Spawn'), value: '0, 64, 0', copyText: '0 64 0' },
                ]}
              />
            </OreStack>
          </OreWindow>

          <OreWindow title={bi('文件树与代码', 'Tree & Code')} icon={<OreIcon name="ui-debug" size={16} />} variant="elevated">
            <OreStack gap={12}>
              <OreTreeView
                nodes={PACK_TREE}
                selectedId={selectedTree}
                defaultExpandedIds={['root', 'textures']}
                onSelect={(n) => setSelectedTree(n.id)}
              />
              <OreCodeBlock code={MANIFEST_SNIPPET} filename="manifest.json" language="json" />
            </OreStack>
          </OreWindow>
        </OreGrid>

        <OreGrid columns="auto-fill" minColumnWidth={420} gap={16} style={{ alignItems: 'start' }}>
          <OreWindow title={bi('时间线', 'Timeline')} variant="elevated">
            <OreTimeline
              items={[
                { id: 't1', title: bi('完成自动备份', 'Backup completed'), timestamp: bi('2 分钟前', '2m ago'), description: '142.8 MB', tone: 'primary', icon: <OreIcon name="ui-cloud-sync" size={14} /> },
                { id: 't2', title: bi('安装资源包 v1.21', 'Pack v1.21 installed'), timestamp: bi('18 分钟前', '18m ago'), tone: 'epic', icon: <OreIcon name="ui-addon" size={12} /> },
                { id: 't3', title: bi('实体数量偏高', 'High entity count'), timestamp: bi('1 小时前', '1h ago'), tone: 'warning', icon: <OreIcon name="ui-warning" size={14} /> },
                { id: 't4', title: bi('服务器重启', 'Server restarted'), timestamp: bi('3 小时前', '3h ago'), tone: 'accent' },
              ]}
            />
          </OreWindow>

          <OreStack gap={16}>
            <OreWindow title={bi('空状态', 'Empty State')} variant="elevated">
              <OreEmptyState
                icon={<OreItemSprite item="oak-chest" size={48} />}
                title={bi('暂无蓝图', 'No Blueprints')}
                description={bi('导入 .mcstructure 文件以添加到列表。', 'Import a .mcstructure file to get started.')}
                action={
                  <>
                    <OreButton size="sm" tone="primary" iconLeft={<OreIcon name="ui-import" size={14} />}>
                      {bi('导入', 'Import')}
                    </OreButton>
                    <OreButton size="sm" tone="neutral">{bi('浏览模板', 'Templates')}</OreButton>
                  </>
                }
              />
            </OreWindow>

            <OreWindow title={bi('骨架屏', 'Skeleton')} variant="elevated">
              <OreStack direction="row" gap={12} align="center">
                <OreSkeleton width={44} height={44} />
                <div style={{ flex: 1 }}>
                  <OreSkeleton lines={3} height={12} />
                </div>
              </OreStack>
            </OreWindow>

            <OreWindow
              title={bi('物品槽、指标数值与快捷键', 'Item Tile, Metric & Kbd')}
              variant="elevated"
            >
              <OreStack gap={12}>
                <OreStack direction="row" gap={10} align="center" wrap>
                  <OreItemTile src={ORE_ITEM_SPRITE_ASSETS['iron-ingot']} alt="Iron" tier="common" nativeSize={16} />
                  <OreItemTile src={ORE_ITEM_SPRITE_ASSETS['emerald']} alt="Emerald" tier="uncommon" nativeSize={16} />
                  <OreItemTile src={ORE_ITEM_SPRITE_ASSETS['diamond']} alt="Diamond" tier="rare" nativeSize={16} />
                  <OreItemTile src={ORE_ITEM_SPRITE_ASSETS['ender-pearl']} alt="Pearl" tier="epic" nativeSize={16} />
                  <OreItemTile src={ORE_ITEM_SPRITE_ASSETS['netherite-pickaxe']} alt="Netherite" tier="legendary" nativeSize={16} />
                  <OreItemTile fallbackLabel="Ore" seed="ore-demo" />
                  <OreItemTile src={ORE_ITEM_SPRITE_ASSETS['redstone']} alt="Redstone" frameless nativeSize={16} />
                </OreStack>
                <OreDivider />
                <OreStack direction="row" gap={16} align="center" wrap>
                  <OreMetricValue value={24019} size="md" tone="gold" icon={<OreIcon name="minecoin" size={16} />} />
                  <OreMetricValue value={128.5} size="sm" tone="profit" prefix="+" icon={<OreIcon name="minecoin" size={16} />} />
                  <OreMetricValue value={-45} size="sm" tone="loss" icon={<OreIcon name="minecoin" size={16} />} />
                  <OreMetricValue value={null} size="sm" />
                  <OreKbd keys={['Ctrl', 'K']} size="sm" />
                </OreStack>
              </OreStack>
            </OreWindow>
          </OreStack>
        </OreGrid>

        <OreWindow
          title={bi('拓扑画布 (OreTopologyCanvas)', 'Topology Canvas (OreTopologyCanvas)')}
          icon={<OreIcon name="ui-map" size={18} />}
          variant="elevated"
        >
          <OreTopologyCanvas
            root={DEMO_TOPOLOGY}
            getId={(n) => n.id}
            getChildren={(n) => n.children}
            height={460}
            layoutOptions={{ nodeWidth: 224, nodeHeight: 96, horizontalGap: 24, verticalGap: 74 }}
            labels={{
              nodesBadge: (count) => bi(`${count} 节点`, `${count} nodes`),
              hint: bi('拖拽平移 · Ctrl+滚轮缩放 · 点击节点查看详情', 'Drag to pan · Ctrl+Wheel to zoom · Click node to inspect'),
              fitWidth: bi('适宽', 'Fit'),
              centerRoot: bi('居根', 'Center'),
            }}
            renderNode={(entry) => (
              <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <OreItemTile
                    src={ORE_ITEM_SPRITE_ASSETS[entry.node.sprite]}
                    alt={entry.node.en}
                    size="xs"
                    tier={entry.node.tier}
                    nativeSize={16}
                  />
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {bi(entry.node.zh, entry.node.en)}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--ore-muted)' }}>×{entry.node.qty}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 11, color: 'var(--ore-muted)' }}>{bi('成本', 'Cost')}</span>
                  <OreMetricValue value={entry.node.cost} size="xs" tone="gold" icon={<OreIcon name="minecoin" size={14} />} />
                </div>
              </div>
            )}
            renderJunction={(entry, { toggleCollapse }) => (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                {entry.node.stationZh && (
                  <OreBadge tone="neutral">{bi(entry.node.stationZh, entry.node.stationEn ?? '')}</OreBadge>
                )}
                <button
                  type="button"
                  className={`ore-topology__toggle${entry.collapsed ? ' ore-topology__toggle--collapsed' : ''}`}
                  onClick={toggleCollapse}
                >
                  {entry.collapsed ? `+${entry.descendantCount}` : '−'}
                </button>
              </div>
            )}
            renderInspector={(node, { close }) => (
              <OreWindow
                title={bi(node.zh, node.en)}
                variant="window"
                bodyPadding="sm"
                onClose={close}
              >
                <OreKeyValueList
                  items={[
                    { label: bi('数量', 'Quantity'), value: `×${node.qty}` },
                    { label: bi('预估成本', 'Cost'), value: `${node.cost}` },
                    { label: bi('子节点数', 'Children'), value: `${node.children.length}` },
                  ]}
                />
              </OreWindow>
            )}
          />
        </OreWindow>
      </OreStack>

      <OreDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={bi('世界详情', 'World Details')}
        icon={<OreIcon name="ui-storage" size={18} />}
        footer={
          <>
            <OreButton tone="neutral" onClick={() => setDrawerOpen(false)}>{bi('关闭', 'Close')}</OreButton>
            <OreButton
              tone="primary"
              onClick={() => {
                setDrawerOpen(false);
                toast.push({ variant: 'goal', title: bi('已保存', 'Saved'), iconSrc: ORE_ITEM_SPRITE_ASSETS['emerald'] });
              }}
            >
              {bi('保存', 'Save')}
            </OreButton>
          </>
        }
      >
        <OreStack gap={14}>
          <OreKeyValueList
            items={[
              { label: bi('名称', 'Name'), value: 'Survival World' },
              { label: bi('体积', 'Size'), value: '142.8 MB' },
              { label: bi('种子', 'Seed'), value: '-48291044312', copyText: '-48291044312' },
            ]}
          />
          <OreSwitch fullWidth shape="flush" size="sm" checked={autoSave} onChange={setAutoSave} label={bi('自动备份', 'Auto-Backup')} />
          <OreCodeBlock code={MANIFEST_SNIPPET} filename="manifest.json" />
        </OreStack>
      </OreDrawer>

      <OreConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          toast.push({ variant: 'challenge', eyebrow: bi('已清理', 'Pruned'), title: bi('未访问区块已重置', 'Unused chunks reset'), iconSrc: ORE_ITEM_SPRITE_ASSETS['tnt'] });
        }}
        title={bi('清理未访问区块？', 'Prune unused chunks?')}
        description={bi('该操作将永久重置受保护区域外的未访问区块。', 'Resets unvisited chunks outside the spawn area.')}
        tone="danger"
        confirmLabel={bi('确认清理', 'Prune')}
        requireKeyword="PRUNE"
      />
    </OreSurface>
  );
}
