import React, { useState } from 'react';
import {
  OreBackground,
  OreBadge,
  OreBanner,
  OreButton,
  OreColorPicker,
  OreCommandInput,
  OreDivider,
  OreFormRow,
  OreGrid,
  OreHeaderBar,
  OreIcon,
  OreInput,
  OreKeybindInput,
  OreMultiSelect,
  OreNumberInput,
  OreProgressBar,
  OreRating,
  OreSegmentedControl,
  OreSlider,
  OreSplitButton,
  OreStack,
  OreSurface,
  OreSwitch,
  OreTabs,
  OreTagInput,
  OreToolbar,
  OreWindow,
  OreWorldCard,
  useOreToast,
} from '@ore-widget/react';
import { ORE_ITEM_SPRITE_ASSETS } from '../components/OreItemSprite';
import { useI18n } from '../i18n';

export interface CompositionsTabProps {
  worldName: string;
  onWorldNameChange: (v: string) => void;
  onOpenModal: () => void;
}

export function CompositionsTab({ worldName, onWorldNameChange, onOpenModal }: CompositionsTabProps) {
  const { bi } = useI18n();
  const toast = useOreToast();
  const [selectedWorld, setSelectedWorld] = useState('w1');
  const [worldFilter, setWorldFilter] = useState<'all' | 'survival' | 'creative'>('all');
  const [worldQuery, setWorldQuery] = useState('');
  const [gameMode, setGameMode] = useState<'survival' | 'creative' | 'adventure'>('survival');
  const [worldSeed, setWorldSeed] = useState('-48291044312');

  const [cmdLogs, setCmdLogs] = useState<string[]>([
    '[20:42:01] [Server] Loaded 1,248 spawn chunks',
    '[20:42:14] [Auth] Steve joined (1.21.50)',
  ]);
  const [maxPlayers, setMaxPlayers] = useState(20);

  const [addonRating, setAddonRating] = useState(5);
  const [capeColor, setCapeColor] = useState('#7B3FE4');
  const [addonModules, setAddonModules] = useState<string[]>(['shaders', 'ui-pack']);

  const allWorlds = [
    {
      id: 'w1',
      name: bi('主生存存档', 'Survival World'),
      mode: 'Survival' as const,
      modeLabel: bi('生存', 'Survival'),
      lastPlayed: bi('今天 20:45', 'Today 20:45'),
      sizeLabel: '142.8 MB',
      thumbnailPattern: 'panorama' as const,
      sprite: 'grass-block' as const,
    },
    {
      id: 'w2',
      name: bi('红石实验场', 'Redstone Lab'),
      mode: 'Creative' as const,
      modeLabel: bi('创造', 'Creative'),
      lastPlayed: bi('昨天', 'Yesterday'),
      sizeLabel: '58.4 MB',
      thumbnailPattern: 'stone' as const,
      sprite: 'redstone' as const,
    },
    {
      id: 'w3',
      name: bi('极限挑战', 'Hardcore Run'),
      mode: 'Hardcore' as const,
      modeLabel: bi('极限', 'Hardcore'),
      lastPlayed: bi('3 天前', '3 days ago'),
      sizeLabel: '214.1 MB',
      thumbnailPattern: 'nether-brick' as const,
      sprite: 'netherite-pickaxe' as const,
    },
  ];

  const visibleWorlds = allWorlds.filter((w) => {
    if (worldFilter === 'survival' && w.mode === 'Creative') return false;
    if (worldFilter === 'creative' && w.mode !== 'Creative') return false;
    if (worldQuery.trim() && !w.name.toLowerCase().includes(worldQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <OreSurface variant="panel" padding="lg">
      <OreStack gap={20}>
        <OreGrid columns="auto-fill" minColumnWidth={460} gap={18} style={{ alignItems: 'start' }}>
          <OreWindow
            title={bi('世界列表', 'Worlds')}
            icon={<OreIcon name="globe" size={16} />}
            variant="elevated"
            headerRight={<OreBadge tone="primary">{visibleWorlds.length}</OreBadge>}
            footer={
              <OreSplitButton
                label={bi('新建世界', 'New World')}
                tone="primary"
                iconLeft={<OreIcon name="plus" size={13} />}
                onClick={() => toast.push({ variant: 'task', title: bi('已创建世界', 'World Created'), iconSrc: ORE_ITEM_SPRITE_ASSETS['grass-block'] })}
                actions={[
                  { id: 'tpl', label: bi('从模板创建', 'From Template'), icon: <OreIcon name="explore" size={16} />, onClick: () => {} },
                  { id: 'import', label: bi('导入 .mcworld', 'Import .mcworld'), icon: <OreIcon name="chest" size={16} />, onClick: onOpenModal },
                ]}
              />
            }
          >
            <OreStack gap={10}>
              <OreToolbar>
                <div style={{ flex: 1, minWidth: 140 }}>
                  <OreInput
                    size="sm"
                    placeholder={bi('筛选世界...', 'Filter...')}
                    value={worldQuery}
                    onChange={(e) => setWorldQuery(e.target.value)}
                    clearable
                    onClear={() => setWorldQuery('')}
                    prefixIcon={<OreIcon name="search" size={12} />}
                  />
                </div>
                <OreSegmentedControl
                  aria-label={bi('筛选', 'Filter')}
                  value={worldFilter}
                  onChange={setWorldFilter}
                  options={[
                    { value: 'all', label: bi('全部', 'All') },
                    { value: 'survival', label: bi('生存', 'Survival') },
                    { value: 'creative', label: bi('创造', 'Creative') },
                  ]}
                />
              </OreToolbar>
              {visibleWorlds.map((w) => (
                <OreWorldCard
                  key={w.id}
                  name={w.name}
                  mode={w.modeLabel}
                  lastPlayed={w.lastPlayed}
                  sizeLabel={w.sizeLabel}
                  thumbnailPattern={w.thumbnailPattern}
                  selected={selectedWorld === w.id}
                  onSelect={() => setSelectedWorld(w.id)}
                  onPlay={() => toast.push({ variant: 'task', title: bi('载入世界', 'Loading'), description: w.name, iconSrc: ORE_ITEM_SPRITE_ASSETS[w.sprite] })}
                  onEdit={onOpenModal}
                />
              ))}
            </OreStack>
          </OreWindow>

          <OreWindow
            title={bi('创建世界设置', 'World Settings')}
            icon={<OreIcon name="gear" size={16} />}
            variant="elevated"
            bodyPadding="none"
            footer={
              <>
                <OreButton tone="neutral">{bi('重置', 'Reset')}</OreButton>
                <OreButton
                  tone="primary"
                  onClick={() =>
                    toast.push({
                      variant: 'goal',
                      eyebrow: bi('已创建', 'Created'),
                      title: worldName,
                      iconSrc: ORE_ITEM_SPRITE_ASSETS['crafting-table'],
                    })
                  }
                >
                  {bi('创建', 'Create')}
                </OreButton>
              </>
            }
          >
            <OreTabs
              orientation="vertical"
              items={[
                {
                  id: 'general',
                  label: bi('常规', 'General'),
                  icon: <OreIcon name="command-block" size={20} />,
                  content: (
                    <div style={{ padding: 14 }}>
                      <OreStack gap={12}>
                        <OreInput label={bi('世界名称', 'World Name')} value={worldName} onChange={(e) => onWorldNameChange(e.target.value)} />
                        <div>
                          <div className="ore-field__label" style={{ marginBottom: 6 }}>{bi('游戏模式', 'Game Mode')}</div>
                          <OreSegmentedControl
                            fullWidth
                            value={gameMode}
                            onChange={setGameMode}
                            options={[
                              { value: 'survival', label: bi('生存', 'Survival') },
                              { value: 'creative', label: bi('创造', 'Creative') },
                              { value: 'adventure', label: bi('冒险', 'Adventure') },
                            ]}
                          />
                        </div>
                        <OreFormRow label={bi('初始地图', 'Starting Map')}>
                          <OreSwitch shape="flush" size="sm" defaultChecked aria-label="Starting Map" />
                        </OreFormRow>
                        <OreFormRow label={bi('奖励箱', 'Bonus Chest')}>
                          <OreSwitch shape="flush" size="sm" aria-label="Bonus Chest" />
                        </OreFormRow>
                      </OreStack>
                    </div>
                  ),
                },
                {
                  id: 'advanced',
                  label: bi('高级', 'Advanced'),
                  icon: <OreIcon name="furnace" size={20} />,
                  content: (
                    <div style={{ padding: 14 }}>
                      <OreStack gap={12}>
                        <OreInput label={bi('种子', 'Seed')} value={worldSeed} onChange={(e) => setWorldSeed(e.target.value)} />
                        <OreSlider
                          label={bi('模拟距离', 'Simulation Distance')}
                          variant="blocks"
                          min={4}
                          max={12}
                          step={2}
                          defaultValue={8}
                          formatValue={(v) => bi(`${v} 区块`, `${v} Chunks`)}
                        />
                        <OreFormRow label={bi('显示坐标', 'Show Coordinates')}>
                          <OreSwitch shape="labeled" defaultChecked aria-label="Show Coordinates" />
                        </OreFormRow>
                      </OreStack>
                    </div>
                  ),
                },
                {
                  id: 'cheats',
                  label: bi('作弊', 'Cheats'),
                  icon: <OreIcon name="enchanting-table" size={20} />,
                  content: (
                    <div style={{ padding: 14 }}>
                      <OreStack gap={12}>
                        <OreBanner tone="warning">
                          {bi('开启作弊后当前世界无法获得成就。', 'Enabling cheats disables achievements for this world.')}
                        </OreBanner>
                        <OreFormRow label={bi('启用作弊', 'Activate Cheats')}>
                          <OreSwitch shape="lever" onLabel={bi('开', 'ON')} offLabel={bi('关', 'OFF')} aria-label="Cheats" />
                        </OreFormRow>
                        <OreFormRow label={bi('保留物品栏', 'Keep Inventory')}>
                          <OreSwitch shape="flush" size="sm" aria-label="Keep Inventory" />
                        </OreFormRow>
                      </OreStack>
                    </div>
                  ),
                },
              ]}
            />
          </OreWindow>
        </OreGrid>

        <OreGrid columns="auto-fill" minColumnWidth={460} gap={18} style={{ alignItems: 'start' }}>
          <OreWindow
            title={bi('服务器控制台', 'Server Console')}
            icon={<OreIcon name="pixel-chip" size={18} />}
            variant="elevated"
            headerRight={<OreBadge tone="primary">20.0 TPS</OreBadge>}
          >
            <OreStack gap={12}>
              <OreHeaderBar
                title={bi('专用服务器', 'Dedicated Server')}
                subtitle="play.example.com:19132 · 1.21.50"
                left={<OreIcon name="pixel-wifi" size={18} />}
                right={<OreBadge tone="accent">14 / {maxPlayers}</OreBadge>}
              />

              <OreGrid columns={2} gap={10}>
                <OreProgressBar label="TPS" rightText="20.0 / 20" value={98} tone="xp" segments={10} />
                <OreProgressBar label={bi('内存', 'Memory')} rightText="3.4 / 8 GB" value={43} tone="accent" segments={10} />
              </OreGrid>

              <OreSurface variant="well" padding="sm" style={{ fontFamily: 'monospace', fontSize: 11.5, lineHeight: 1.55 }}>
                {cmdLogs.slice(-4).map((line, i) => (
                  <div key={i} style={{ color: line.includes('RCON') ? 'var(--ore-led-on)' : 'var(--ore-ink-secondary)' }}>
                    {line}
                  </div>
                ))}
              </OreSurface>

              <OreCommandInput
                label={bi('RCON 指令', 'RCON Command')}
                onSubmit={(cmd) => {
                  setCmdLogs((prev) => [...prev, `[NOW] [RCON] ${cmd}`]);
                  toast.push({ variant: 'goal', eyebrow: 'RCON', title: cmd, iconSrc: ORE_ITEM_SPRITE_ASSETS['redstone'] });
                }}
              />

              <OreGrid columns={2} gap={10}>
                <OreNumberInput size="sm" label={bi('人数上限', 'Max Players')} min={2} max={100} value={maxPlayers} onChange={setMaxPlayers} />
                <OreKeybindInput size="sm" label={bi('终端快捷键', 'Console Key')} defaultValue="F8" />
              </OreGrid>

              <OreTagInput label={bi('管理员白名单', 'Operators')} defaultTags={['Steve', 'Alex']} suggestions={['Builder', 'Mod']} />
            </OreStack>
          </OreWindow>

          <OreWindow
            title={bi('附加包详情', 'Add-On Inspector')}
            icon={<OreIcon name="minecoin" size={18} />}
            variant="elevated"
            bodyPadding="none"
            footer={
              <>
                <OreButton tone="neutral" iconLeft={<OreIcon name="heart" size={16} />}>{bi('收藏', 'Save')}</OreButton>
                <OreButton
                  tone="gold"
                  iconLeft={<OreIcon name="minecoin" size={16} />}
                  onClick={() => toast.push({ variant: 'challenge', title: bi('已获取', 'Unlocked'), iconSrc: ORE_ITEM_SPRITE_ASSETS['emerald'] })}
                >
                  660 Minecoins
                </OreButton>
              </>
            }
          >
            <OreBackground pattern="nether-brick" dim={0.35} vignette>
              <div style={{ padding: '16px 16px 14px' }}>
                <OreStack direction="row" gap={6} wrap style={{ marginBottom: 8 }}>
                  <OreBadge tone="epic" icon={<OreIcon name="nether-portal" size={12} />}>Realms</OreBadge>
                  <OreBadge tone="warning">v2.0</OreBadge>
                </OreStack>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF', textShadow: '0 2px 0 rgba(0,0,0,0.65)' }}>
                  {bi('深板岩界面资源包', 'Deepslate UI Pack')}
                </div>
                <div style={{ fontSize: 12, color: '#E2E6EE', marginTop: 2 }}>
                  {bi('兼容生存模式与 Realms', 'Compatible with Survival & Realms')}
                </div>
              </div>
            </OreBackground>

            <div style={{ padding: 14 }}>
              <OreStack gap={12}>
                <OreStack direction="row" justify="space-between" align="center" wrap gap={10}>
                  <OreRating label={bi('评分', 'Rating')} value={addonRating} onChange={setAddonRating} />
                  <OreSwitch shape="flush" size="sm" variant="gold" defaultChecked label={bi('自动更新', 'Auto-Sync')} />
                </OreStack>

                <OreDivider />

                <OreColorPicker label={bi('主题强调色', 'Accent Dye')} value={capeColor} onChange={setCapeColor} />

                <OreMultiSelect
                  label={bi('包含模块', 'Modules')}
                  value={addonModules}
                  onChange={setAddonModules}
                  options={[
                    { value: 'shaders', label: bi('光影着色器', 'Shaders'), icon: <OreIcon name="sun" size={16} /> },
                    { value: 'ui-pack', label: bi('界面贴图', 'UI Textures'), icon: <OreIcon name="command-block" size={16} /> },
                    { value: 'sfx', label: bi('界面音效', 'UI SFX'), icon: <OreIcon name="note-block" size={16} /> },
                    { value: 'hud', label: bi('极限 HUD', 'Hardcore HUD'), icon: <OreIcon name="hardcore-heart" size={16} /> },
                  ]}
                />
              </OreStack>
            </div>
          </OreWindow>
        </OreGrid>
      </OreStack>
    </OreSurface>
  );
}
