import React, { useMemo, useState } from 'react';
import {
  OreAvatar,
  OreBadge,
  OreButton,
  OreGrid,
  OreIcon,
  OreIconButton,
  OreInput,
  OreKeyValueList,
  OreSegmentedControl,
  OreSidebar,
  OreStack,
  OreStatCard,
  OreSurface,
  OreSwitch,
  OreTable,
  useOreToast,
} from '@ore-widget/react';
import type { OreSidebarGroup, OreSidebarItem, OreTableColumn } from '@ore-widget/react';
import { useI18n } from '../i18n';
import { ORE_ITEM_SPRITE_ASSETS } from './OreItemSprite';

interface RoleRow {
  id: string;
  name: string;
  members: number;
  scope: string;
  enabled: boolean;
}

export function SidebarShowcase() {
  const { bi } = useI18n();
  const toast = useOreToast();
  const [activeId, setActiveId] = useState('sys-roles');
  const [collapsed, setCollapsed] = useState(false);
  const [accentTone, setAccentTone] = useState<'accent' | 'primary'>('accent');
  const [menuQuery, setMenuQuery] = useState('');
  const [mcpEnabled, setMcpEnabled] = useState(true);
  const [autoSync, setAutoSync] = useState(true);
  const [roles, setRoles] = useState<RoleRow[]>([
    { id: 'r1', name: 'Admin', members: 3, scope: '*', enabled: true },
    { id: 'r2', name: 'Operator', members: 8, scope: 'world.*, player.kick', enabled: true },
    { id: 'r3', name: 'Builder', members: 14, scope: 'world.edit, creative', enabled: true },
    { id: 'r4', name: 'Guest', members: 42, scope: 'world.view', enabled: false },
  ]);

  const rawGroups: OreSidebarGroup[] = useMemo(
    () => [
      {
        items: [
          {
            id: 'dashboard',
            label: bi('仪表盘', 'Dashboard'),
            icon: <OreIcon name="ui-trending" size={16} />,
            children: [
              { id: 'dash-overview', label: bi('运行概览', 'Overview') },
              { id: 'dash-metrics', label: bi('性能监控', 'Metrics'), badge: '20 TPS' },
            ],
          },
          {
            id: 'projects',
            label: bi('项目管理', 'Projects'),
            icon: <OreIcon name="ui-storage" size={16} />,
            children: [
              { id: 'proj-worlds', label: bi('世界存档', 'Worlds'), badge: 3 },
              { id: 'proj-packs', label: bi('资源包', 'Resource Packs') },
            ],
          },
          {
            id: 'home',
            label: bi('我的家园', 'My Home'),
            children: [
              { id: 'home-claims', label: bi('领地列表', 'Claims') },
              { id: 'home-warps', label: bi('传送点', 'Waypoints') },
            ],
          },
          {
            id: 'control',
            label: bi('控制系统', 'Control System'),
            icon: <OreIcon name="ui-server" size={16} />,
            children: [
              { id: 'ctrl-console', label: bi('指令终端', 'Console') },
              { id: 'ctrl-tasks', label: bi('定时任务', 'Schedules'), badge: 2 },
            ],
          },
          {
            id: 'settings',
            label: bi('系统设置', 'System Settings'),
            icon: <OreIcon name="ui-settings" size={16} />,
            children: [
              { id: 'sys-roles', label: bi('权限组管理', 'Role Groups') },
              { id: 'sys-users', label: bi('用户管理', 'Users'), badge: 67 },
              { id: 'sys-mcp', label: bi('MCP 接入', 'MCP Integration'), badge: 'ON', badgeTone: 'primary' },
            ],
          },
          {
            id: 'account',
            label: bi('用户中心', 'User Center'),
            icon: <OreIcon name="ui-profile" size={16} />,
            children: [
              { id: 'acc-profile', label: bi('用户设置', 'Profile Settings') },
              { id: 'acc-security', label: bi('登录安全', 'Security') },
            ],
          },
        ],
      },
    ],
    [bi]
  );

  const groups = useMemo(() => {
    const q = menuQuery.trim().toLowerCase();
    if (!q) return rawGroups;
    const filterItems = (items: OreSidebarItem[]): OreSidebarItem[] => {
      const out: OreSidebarItem[] = [];
      for (const item of items) {
        const matchedChildren = item.children ? filterItems(item.children) : [];
        if (item.label.toLowerCase().includes(q) || matchedChildren.length > 0) {
          out.push({
            ...item,
            children: item.children ? (matchedChildren.length > 0 ? matchedChildren : item.children) : undefined,
          });
        }
      }
      return out;
    };
    return rawGroups.map((g) => ({ ...g, items: filterItems(g.items) })).filter((g) => g.items.length > 0);
  }, [rawGroups, menuQuery]);

  const roleColumns: OreTableColumn<RoleRow>[] = [
    { key: 'name', header: bi('权限组', 'Role'), sortable: true },
    { key: 'members', header: bi('人数', 'Members'), align: 'right', sortable: true, sortValue: (r) => r.members },
    { key: 'scope', header: bi('权限范围', 'Scope') },
    {
      key: 'enabled',
      header: bi('状态', 'Status'),
      render: (r) => (
        <OreSwitch
          shape="flush"
          size="sm"
          checked={r.enabled}
          aria-label={r.name}
          onChange={(next) =>
            setRoles((prev) => prev.map((row) => (row.id === r.id ? { ...row, enabled: next } : row)))
          }
        />
      ),
    },
  ];

  const activeLabel = useMemo(() => {
    for (const g of rawGroups) {
      for (const item of g.items) {
        if (item.id === activeId) return item.label;
        const child = item.children?.find((c) => c.id === activeId);
        if (child) return `${item.label} / ${child.label}`;
      }
    }
    return activeId;
  }, [rawGroups, activeId]);

  return (
    <OreStack gap={12}>
      <OreStack direction="row" justify="space-between" align="center" wrap gap={10}>
        <OreStack direction="row" gap={8} align="center" wrap>
          <OreButton
            size="sm"
            tone="neutral"
            iconLeft={<OreIcon name={collapsed ? 'chevron-right' : 'chevron-left'} size={12} />}
            onClick={() => setCollapsed((v) => !v)}
          >
            {collapsed ? bi('展开侧栏', 'Expand') : bi('收起为图标栏', 'Collapse')}
          </OreButton>
          <OreSegmentedControl
            aria-label={bi('侧栏强调色', 'Sidebar Accent')}
            value={accentTone}
            onChange={setAccentTone}
            activeTone={accentTone}
            options={[
              { value: 'accent', label: bi('科技蓝', 'Blue') },
              { value: 'primary', label: bi('翡翠绿', 'Emerald') },
            ]}
          />
        </OreStack>
        <OreBadge tone={accentTone === 'accent' ? 'accent' : 'primary'}>{activeLabel}</OreBadge>
      </OreStack>

      <div style={{ display: 'flex', gap: 12, alignItems: 'stretch', flexWrap: 'wrap' }}>
        <OreSidebar
          width={236}
          collapsed={collapsed}
          accentTone={accentTone}
          activeId={activeId}
          onSelect={setActiveId}
          defaultExpandedIds={['settings', 'account']}
          header={
            collapsed ? (
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <OreIcon name="command-block" size={20} />
              </div>
            ) : (
              <OreStack gap={8}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <OreIcon name="command-block" size={18} />
                    <span style={{ fontSize: 13, fontWeight: 700 }}>{bi('控制台', 'Console')}</span>
                  </div>
                  <OreIconButton
                    size="xs"
                    tone="neutral"
                    aria-label={bi('折叠侧栏', 'Collapse sidebar')}
                    icon={<OreIcon name="chevron-left" size={12} />}
                    onClick={() => setCollapsed(true)}
                  />
                </div>
                <OreInput
                  size="sm"
                  placeholder={bi('筛选菜单...', 'Filter menu...')}
                  value={menuQuery}
                  onChange={(e) => setMenuQuery(e.target.value)}
                  clearable
                  onClear={() => setMenuQuery('')}
                  prefixIcon={<OreIcon name="search" size={12} />}
                />
              </OreStack>
            )
          }
          groups={groups}
          footer={
            collapsed ? (
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <OreAvatar name="Steve" size="xs" status="online" bg="#3C8527" />
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                  <OreAvatar name="Steve" size="xs" status="online" bg="#3C8527" />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 700 }}>Steve</div>
                    <div style={{ fontSize: 10.5, color: 'var(--ore-muted)' }}>{bi('管理员', 'Admin')}</div>
                  </div>
                </div>
                <OreBadge tone="primary">{bi('在线', 'Online')}</OreBadge>
              </div>
            )
          }
        />

        <OreSurface variant="well" padding="md" style={{ flex: 1, minWidth: 300 }}>
          <OreStack gap={14}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{activeLabel}</div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginTop: 2 }}>
                  {activeId === 'sys-roles'
                    ? bi('管理成员权限组与启用状态', 'Manage role groups and permissions')
                    : activeId === 'sys-mcp'
                      ? bi('配置 MCP 服务接入与同步', 'Configure MCP endpoints and sync')
                      : bi('当前视图联动展示', 'Linked view for selected route')}
                </div>
              </div>
              <OreButton
                size="sm"
                tone="primary"
                onClick={() =>
                  toast.push({
                    variant: 'task',
                    eyebrow: bi('已保存', 'Saved'),
                    title: activeLabel,
                    iconSrc: ORE_ITEM_SPRITE_ASSETS['emerald'],
                  })
                }
              >
                {bi('保存更改', 'Save')}
              </OreButton>
            </div>

            {activeId === 'sys-roles' ? (
              <OreTable columns={roleColumns} data={roles} compact />
            ) : activeId === 'sys-mcp' ? (
              <OreStack gap={12}>
                <OreKeyValueList
                  columns={2}
                  items={[
                    { label: bi('服务地址', 'Endpoint'), value: 'http://127.0.0.1:8787/mcp', copyText: 'http://127.0.0.1:8787/mcp' },
                    { label: bi('协议版本', 'Protocol'), value: 'MCP 2025-03' },
                  ]}
                />
                <OreSwitch fullWidth shape="flush" size="sm" checked={mcpEnabled} onChange={setMcpEnabled} label={bi('启用 MCP 服务', 'Enable MCP Server')} />
                <OreSwitch fullWidth shape="flush" size="sm" checked={autoSync} onChange={setAutoSync} label={bi('自动同步工具列表', 'Auto-Sync Tools')} />
              </OreStack>
            ) : (
              <OreGrid columns={2} gap={10}>
                <OreStatCard label={bi('在线玩家', 'Players')} value="14 / 20" progress={70} progressTone="primary" />
                <OreStatCard label={bi('服务器帧率', 'Tick Rate')} value="20.0 TPS" progress={98} progressTone="accent" />
              </OreGrid>
            )}
          </OreStack>
        </OreSurface>
      </div>
    </OreStack>
  );
}
