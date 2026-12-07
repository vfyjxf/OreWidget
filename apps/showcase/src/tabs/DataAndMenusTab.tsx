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
  OreKeyValueList,
  OrePagination,
  OrePopover,
  OreSidebar,
  OreSkeleton,
  OreStack,
  OreStatCard,
  OreStepper,
  OreSurface,
  OreSwitch,
  OreTable,
  OreTimeline,
  OreTreeView,
  OreWindow,
  useOreToast,
} from '@ore-widget/react';
import type { OreTableColumn, OreTreeNode } from '@ore-widget/react';
import { ORE_ITEM_SPRITE_ASSETS, OreItemSprite } from '../components/OreItemSprite';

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
  { id: 'p2', name: 'Alex', role: 'Builder', dimension: 'The Nether', ping: 48, level: 31, status: 'online' },
  { id: 'p3', name: 'Noor', role: 'Member', dimension: 'The End', ping: 112, level: 27, status: 'away' },
  { id: 'p4', name: 'Ari', role: 'Builder', dimension: 'Overworld', ping: 34, level: 19, status: 'online' },
  { id: 'p5', name: 'Kai', role: 'Member', dimension: 'Offline', ping: 0, level: 14, status: 'offline' },
];

const PACK_TREE: OreTreeNode[] = [
  {
    id: 'root',
    label: 'oreui_resource_pack.mcpack',
    icon: 'ui-storage',
    badge: 'v1.21',
    children: [
      { id: 'manifest', label: 'manifest.json', icon: 'pixel-scroll', badge: '2 KB' },
      {
        id: 'textures',
        label: 'textures/',
        icon: 'ui-storage',
        children: [
          { id: 'ui-dir', label: 'ui/ore_buttons.png', icon: 'ui-paintbrush' },
          { id: 'hud-dir', label: 'hud/xp_bar_3band.png', icon: 'ui-paintbrush' },
        ],
      },
      {
        id: 'sounds',
        label: 'sounds/',
        icon: 'ui-storage',
        children: [{ id: 'click', label: 'ui_click_tap.ogg', icon: 'note-block' }],
      },
    ],
  },
];

const MANIFEST_SNIPPET = `{
  "format_version": 2,
  "header": {
    "name": "OreWidget Bedrock Core",
    "version": [1, 21, 50],
    "min_engine_version": [1, 21, 0]
  }
}`;

export interface DataAndMenusTabProps {
  onOpenPalette: () => void;
}

export function DataAndMenusTab({ onOpenPalette }: DataAndMenusTabProps) {
  const toast = useOreToast();
  const [selectedRow, setSelectedRow] = useState<string>('p1');
  const [page, setPage] = useState(2);
  const [wizardStep, setWizardStep] = useState(1);
  const [sideNav, setSideNav] = useState('worlds');
  const [filters, setFilters] = useState<string[]>(['survival', 'realms']);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [autoSave, setAutoSave] = useState(true);
  const [selectedTree, setSelectedTree] = useState<string>('manifest');

  const columns: OreTableColumn<PlayerRow>[] = [
    {
      key: 'name',
      header: 'Player',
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
      header: 'Role',
      sortable: true,
      render: (r) => (
        <OreBadge tone={r.role === 'Admin' ? 'epic' : r.role === 'Builder' ? 'primary' : 'neutral'}>
          {r.role}
        </OreBadge>
      ),
    },
    { key: 'dimension', header: 'Dimension', sortable: true },
    {
      key: 'level',
      header: 'XP Lvl',
      align: 'right',
      sortable: true,
      sortValue: (r) => r.level,
      render: (r) => <span style={{ color: 'var(--ore-led-on)', fontWeight: 700 }}>Lv.{r.level}</span>,
    },
    {
      key: 'ping',
      header: 'Ping',
      align: 'right',
      sortable: true,
      sortValue: (r) => r.ping,
      render: (r) => (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <OreIcon
            name={r.ping === 0 ? 'ui-ping-offline' : r.ping < 80 ? 'ui-ping-green' : 'ui-ping-yellow'}
            size={12}
          />
          <span>{r.ping === 0 ? '—' : `${r.ping}ms`}</span>
        </span>
      ),
    },
  ];

  return (
    <OreSurface variant="panel" padding="lg">
      <OreStack gap={18}>
        {/* ROW 1: KPI Stat Cards */}
        <OreGrid columns="auto-fill" minColumnWidth={220} gap={12}>
          <OreStatCard
            label="Active Players"
            value="14 / 20"
            icon={<OreIcon name="ui-multiplayer" size={20} />}
            delta="+4 online"
            deltaTone="primary"
            progress={70}
            progressTone="primary"
          />
          <OreStatCard
            label="Server Tick Rate"
            value="20.0 TPS"
            icon={<OreIcon name="ui-server" size={20} />}
            delta="99.8%"
            deltaTone="accent"
            progress={98}
            progressTone="accent"
          />
          <OreStatCard
            label="World Storage"
            value="1.42 GB"
            icon={<OreIcon name="ui-storage" size={20} />}
            delta="71% Used"
            deltaTone="warning"
            progress={71}
            progressTone="gold"
          />
          <OreStatCard
            label="Realm Latency"
            value="24 ms"
            icon={<OreIcon name="ui-ping-green" size={18} />}
            delta="Optimal"
            deltaTone="epic"
            subtitle="Region: Tokyo-East · Bedrock 1.21.50"
          />
        </OreGrid>

        {/* ROW 2: Sortable Data Table + Pagination + Filter Chips */}
        <OreWindow
          title="OreTable · OreFilterChips · OrePagination · OreAvatarGroup"
          subtitle="Click column headers to sort · Click rows to select"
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
                { name: 'Sunny', status: 'offline' },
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
                { value: 'survival', label: 'Survival', icon: <OreIcon name="survival" size={13} />, count: 12 },
                { value: 'realms', label: 'Realms', icon: <OreIcon name="nether-portal" size={13} />, count: 4 },
                { value: 'addons', label: 'Add-Ons', icon: <OreIcon name="ui-addon" size={13} />, count: 9 },
                { value: 'hardcore', label: 'Hardcore', icon: <OreIcon name="hardcore-heart" size={13} />, count: 2 },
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

        {/* ROW 3: Overlays & Menus (Drawer, Popover, DropdownMenu, ConfirmDialog, CommandPalette) + Wizard Stepper */}
        <OreGrid columns="auto-fill" minColumnWidth={420} gap={16} style={{ alignItems: 'start' }}>
          <OreWindow
            title="Overlays & Menus — OreDrawer · OrePopover · OreDropdownMenu · OreConfirmDialog · OreCommandPalette"
            icon={<OreIcon name="ui-settings" size={18} />}
            variant="elevated"
          >
            <OreStack gap={14}>
              <OreStack direction="row" gap={8} wrap align="center">
                <OreButton tone="primary" iconLeft={<OreIcon name="ui-storage" size={14} />} onClick={() => setDrawerOpen(true)}>
                  Open Drawer
                </OreButton>

                <OreButton tone="accent" iconLeft={<OreIcon name="ui-search" size={14} />} onClick={onOpenPalette}>
                  Command Palette (⌘K)
                </OreButton>

                <OreButton tone="danger" iconLeft={<OreIcon name="ui-trash" size={14} />} onClick={() => setConfirmOpen(true)}>
                  Confirm Dialog
                </OreButton>

                <OreDropdownMenu
                  trigger={
                    <OreButton tone="neutral" iconRight={<OreIcon name="chevron-down" size={12} />}>
                      Actions Menu
                    </OreButton>
                  }
                  items={[
                    { type: 'label', label: 'World Actions' },
                    {
                      id: 'edit',
                      label: 'Edit World Settings',
                      icon: <OreIcon name="ui-edit" size={14} />,
                      shortcut: '⌘E',
                      onSelect: () => setDrawerOpen(true),
                    },
                    {
                      id: 'copy',
                      label: 'Duplicate Save',
                      icon: <OreIcon name="ui-copy" size={14} />,
                      shortcut: '⌘D',
                      onSelect: () => toast.push({ variant: 'task', title: 'World Duplicated', iconSrc: ORE_ITEM_SPRITE_ASSETS['oak-chest'] }),
                    },
                    {
                      id: 'autosave',
                      label: 'Cloud Auto-Backup',
                      checked: autoSave,
                      onSelect: () => setAutoSave((v) => !v),
                    },
                    { type: 'divider' },
                    {
                      id: 'delete',
                      label: 'Reset Chunks...',
                      icon: <OreIcon name="ui-trash" size={14} />,
                      danger: true,
                      onSelect: () => setConfirmOpen(true),
                    },
                  ]}
                />

                <OrePopover
                  trigger={
                    <OreButton tone="realms" iconLeft={<OreIcon name="ui-tip" size={14} />}>
                      Quick Popover
                    </OreButton>
                  }
                  content={
                    <OreStack gap={10}>
                      <div style={{ fontSize: 13, fontWeight: 700 }}>Quick Realm Sync</div>
                      <div style={{ fontSize: 12, color: 'var(--ore-muted)' }}>
                        Toggle automatic cloud snapshots whenever all players disconnect.
                      </div>
                      <OreSwitch shape="flush" size="sm" checked={autoSave} onChange={setAutoSave} label="Auto-Backup" />
                    </OreStack>
                  }
                />
              </OreStack>

              <OreDivider label="OreStepper — Multi-Step World Wizard (Click Any Step)" />

              <OreStepper
                activeIndex={wizardStep}
                onStepClick={setWizardStep}
                steps={[
                  { id: 'info', label: 'World Info', description: 'Name & Seed' },
                  { id: 'packs', label: 'Add-Ons', description: 'Packs & SFX' },
                  { id: 'rules', label: 'Game Rules', description: 'Difficulty' },
                  { id: 'launch', label: 'Launch', description: 'Create Save' },
                ]}
              />

              <OreDivider label="OreKeyValueList (With One-Click Copy)" />

              <OreKeyValueList
                columns={2}
                items={[
                  { label: 'Server IP', value: 'play.orewidget.gg', copyText: 'play.orewidget.gg:19132' },
                  { label: 'World Seed', value: '-48291044312', copyText: '-48291044312' },
                  { label: 'Engine', value: 'Bedrock 1.21.50' },
                  { label: 'Spawn Coords', value: 'X 0 · Y 64 · Z 0', copyText: '0 64 0' },
                ]}
              />
            </OreStack>
          </OreWindow>

          {/* OreTreeView + OreCodeBlock */}
          <OreWindow
            title="OreTreeView & OreCodeBlock (Pack Explorer & Manifest Inspector)"
            icon={<OreIcon name="ui-debug" size={18} />}
            variant="elevated"
          >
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

        {/* ROW 4: OreSidebar + OreTimeline + OreEmptyState + OreSkeleton */}
        <OreGrid columns="auto-fill" minColumnWidth={420} gap={16} style={{ alignItems: 'start' }}>
          <OreWindow title="OreSidebar & OreTimeline (Navigation Rail + Server Activity Feed)" variant="elevated">
            <OreStack direction="row" gap={14} wrap align="flex-start">
              <OreSidebar
                width={200}
                activeId={sideNav}
                onSelect={setSideNav}
                header={<div style={{ fontSize: 12.5, fontWeight: 700 }}>Realm Manager</div>}
                groups={[
                  {
                    label: 'Workspace',
                    items: [
                      { id: 'worlds', label: 'Worlds', icon: <OreIcon name="overworld" size={16} />, badge: 3 },
                      { id: 'servers', label: 'Servers', icon: <OreIcon name="ui-server" size={16} />, badge: 'LIVE' },
                      { id: 'packs', label: 'Add-Ons', icon: <OreIcon name="ui-addon" size={16} /> },
                    ],
                  },
                  {
                    label: 'System',
                    items: [
                      { id: 'backups', label: 'Backups', icon: <OreIcon name="ui-cloud-sync" size={16} /> },
                      { id: 'debug', label: 'Diagnostics', icon: <OreIcon name="ui-debug" size={16} /> },
                    ],
                  },
                ]}
              />
              <div style={{ flex: 1, minWidth: 220 }}>
                <OreTimeline
                  items={[
                    {
                      id: 't1',
                      title: 'Automated World Backup Completed',
                      timestamp: '2m ago',
                      description: 'Uploaded 142.8 MB snapshot to Realms Cloud.',
                      tone: 'primary',
                      icon: <OreIcon name="ui-cloud-sync" size={14} />,
                    },
                    {
                      id: 't2',
                      title: 'Behavior Pack v1.21.50 Installed',
                      timestamp: '18m ago',
                      description: 'Enabled OreUI Core + Classic UI Sounds.',
                      tone: 'epic',
                      icon: <OreIcon name="ui-addon" size={14} />,
                    },
                    {
                      id: 't3',
                      title: 'High Entity Count Warning',
                      timestamp: '1h ago',
                      description: 'Mob cap reached 94% near Iron Farm chunk.',
                      tone: 'warning',
                      icon: <OreIcon name="ui-warning" size={14} />,
                    },
                    {
                      id: 't4',
                      title: 'Server Restarted Cleanly',
                      timestamp: '3h ago',
                      tone: 'accent',
                    },
                  ]}
                />
              </div>
            </OreStack>
          </OreWindow>

          <OreStack gap={16}>
            <OreWindow title="OreEmptyState (Zero-Data Placeholder)" variant="elevated">
              <OreEmptyState
                icon={<OreItemSprite item="oak-chest" size={40} />}
                title="No Saved Schematics Yet"
                description="Export a structure block or drag a .mcstructure file here to build your personal blueprint library."
                action={
                  <>
                    <OreButton size="sm" tone="primary" iconLeft={<OreIcon name="ui-import" size={13} />}>
                      Import Schematic
                    </OreButton>
                    <OreButton size="sm" tone="neutral">Browse Templates</OreButton>
                  </>
                }
              />
            </OreWindow>

            <OreWindow title="OreSkeleton (Stepped Pixel Loading Placeholder)" variant="elevated">
              <OreStack direction="row" gap={12} align="center">
                <OreSkeleton width={44} height={44} />
                <div style={{ flex: 1 }}>
                  <OreSkeleton lines={3} height={12} />
                </div>
              </OreStack>
            </OreWindow>
          </OreStack>
        </OreGrid>
      </OreStack>

      {/* Slide-Over OreDrawer */}
      <OreDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="World Inspector Drawer"
        subtitle="OreDrawer · Slide-over detail sheet"
        icon={<OreIcon name="ui-storage" size={18} />}
        footer={
          <>
            <OreButton tone="neutral" onClick={() => setDrawerOpen(false)}>Close</OreButton>
            <OreButton
              tone="primary"
              onClick={() => {
                setDrawerOpen(false);
                toast.push({ variant: 'goal', title: 'Inspector Saved', iconSrc: ORE_ITEM_SPRITE_ASSETS['emerald'] });
              }}
            >
              Save Settings
            </OreButton>
          </>
        }
      >
        <OreStack gap={14}>
          <OreKeyValueList
            items={[
              { label: 'World Name', value: 'Aether Peaks Survival' },
              { label: 'Size on Disk', value: '142.8 MB' },
              { label: 'Seed', value: '-48291044312', copyText: '-48291044312' },
            ]}
          />
          <OreSwitch fullWidth shape="flush" size="sm" checked={autoSave} onChange={setAutoSave} label="Cloud Auto-Backup" />
          <OreCodeBlock code={MANIFEST_SNIPPET} filename="world_behavior_packs.json" />
        </OreStack>
      </OreDrawer>

      {/* Declarative OreConfirmDialog */}
      <OreConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          toast.push({ variant: 'challenge', eyebrow: 'CHUNKS PRUNED', title: 'Unused Nether chunks reset', iconSrc: ORE_ITEM_SPRITE_ASSETS['tnt'] });
        }}
        title="Prune Unvisited Chunks?"
        description="This permanently resets unvisited Nether chunks outside your protected spawn radius."
        tone="danger"
        confirmLabel="Prune Chunks"
        requireKeyword="PRUNE"
      />
    </OreSurface>
  );
}
