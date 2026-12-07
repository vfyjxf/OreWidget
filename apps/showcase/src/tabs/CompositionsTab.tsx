import React, { useState } from 'react';
import {
  OreBackground,
  OreBadge,
  OreBanner,
  OreButton,
  OreColorPicker,
  OreCommandInput,
  OreDivider,
  OreFieldset,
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

export interface CompositionsTabProps {
  worldName: string;
  onWorldNameChange: (v: string) => void;
  onOpenModal: () => void;
}

export function CompositionsTab({ worldName, onWorldNameChange, onOpenModal }: CompositionsTabProps) {
  const toast = useOreToast();
  const [selectedWorld, setSelectedWorld] = useState('w1');
  const [worldFilter, setWorldFilter] = useState<'all' | 'survival' | 'creative'>('all');
  const [worldQuery, setWorldQuery] = useState('');
  const [gameMode, setGameMode] = useState<'survival' | 'creative' | 'adventure'>('survival');
  const [worldSeed, setWorldSeed] = useState('-48291044312');

  // Server Console Composition state
  const [cmdLogs, setCmdLogs] = useState<string[]>([
    '[20:42:01] [Server] Loaded 1,248 spawn chunks in 0.42s',
    '[20:42:14] [Auth] Steve joined the game (Bedrock 1.21.50)',
  ]);
  const [maxPlayers, setMaxPlayers] = useState(20);

  // Marketplace Storefront Composition state
  const [addonRating, setAddonRating] = useState(5);
  const [capeColor, setCapeColor] = useState('#7B3FE4');
  const [addonModules, setAddonModules] = useState<string[]>(['shaders', 'ui-pack']);

  const allWorlds = [
    {
      id: 'w1',
      name: 'Aether Peaks Survival',
      mode: 'Survival' as const,
      lastPlayed: 'Today, 20:45',
      sizeLabel: '142.8 MB',
      thumbnailPattern: 'panorama' as const,
      sprite: 'grass-block' as const,
    },
    {
      id: 'w2',
      name: 'Redstone Factory Lab',
      mode: 'Creative' as const,
      lastPlayed: 'Yesterday',
      sizeLabel: '58.4 MB',
      thumbnailPattern: 'stone' as const,
      sprite: 'redstone' as const,
    },
    {
      id: 'w3',
      name: 'Bastion Raid Hardcore',
      mode: 'Hardcore' as const,
      lastPlayed: '3 days ago',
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
        {/* ROW 1: Play Worlds Browser + Create New World Split-Pane */}
        <OreGrid columns="auto-fill" minColumnWidth={460} gap={18} style={{ alignItems: 'start' }}>
          {/* Composition 1: Play Worlds Screen */}
          <OreWindow
            title="01 · Play · Worlds Browser"
            subtitle="OreToolbar + OreSegmentedControl + OreWorldCard + OreSplitButton"
            icon={<OreIcon name="globe" size={16} />}
            variant="elevated"
            headerRight={<OreBadge tone="primary">{visibleWorlds.length} Worlds</OreBadge>}
            footer={
              <OreSplitButton
                label="Create New"
                tone="primary"
                iconLeft={<OreIcon name="plus" size={13} />}
                onClick={() => toast.push({ variant: 'task', title: 'New World Ready', iconSrc: ORE_ITEM_SPRITE_ASSETS['grass-block'] })}
                actions={[
                  { id: 'tpl', label: 'From Template', icon: <OreIcon name="explore" size={16} />, onClick: () => {} },
                  { id: 'import', label: 'Import .mcworld', icon: <OreIcon name="chest" size={16} />, onClick: onOpenModal },
                ]}
              />
            }
          >
            <OreStack gap={10}>
              <OreToolbar>
                <div style={{ flex: 1, minWidth: 140 }}>
                  <OreInput
                    size="sm"
                    placeholder="Filter worlds..."
                    value={worldQuery}
                    onChange={(e) => setWorldQuery(e.target.value)}
                    clearable
                    onClear={() => setWorldQuery('')}
                    prefixIcon={<OreIcon name="search" size={12} />}
                  />
                </div>
                <OreSegmentedControl
                  aria-label="Filter Mode"
                  value={worldFilter}
                  onChange={setWorldFilter}
                  options={[
                    { value: 'all', label: 'All' },
                    { value: 'survival', label: 'Survival' },
                    { value: 'creative', label: 'Creative' },
                  ]}
                />
              </OreToolbar>
              {visibleWorlds.map((w) => (
                <OreWorldCard
                  key={w.id}
                  name={w.name}
                  mode={w.mode}
                  lastPlayed={w.lastPlayed}
                  sizeLabel={w.sizeLabel}
                  thumbnailPattern={w.thumbnailPattern}
                  selected={selectedWorld === w.id}
                  onSelect={() => setSelectedWorld(w.id)}
                  onPlay={() => toast.push({ variant: 'task', title: 'Joining World', description: w.name, iconSrc: ORE_ITEM_SPRITE_ASSETS[w.sprite] })}
                  onEdit={onOpenModal}
                />
              ))}
            </OreStack>
          </OreWindow>

          {/* Composition 2: Create New World Split-Pane Settings */}
          <OreWindow
            title="02 · Create New World Settings"
            subtitle="Vertical OreTabs + OreFieldset + OreFormRow + Controls"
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
                      variant: 'goal',
                      eyebrow: 'WORLD CREATED!',
                      title: worldName,
                      description: `${gameMode} · Ready to explore`,
                      iconSrc: ORE_ITEM_SPRITE_ASSETS['crafting-table'],
                    })
                  }
                >
                  Create World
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
                        <OreInput label="World Name" value={worldName} onChange={(e) => onWorldNameChange(e.target.value)} />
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
                        <OreFormRow label="Starting Map" description="Begin with an empty locator map">
                          <OreSwitch shape="flush" size="sm" defaultChecked aria-label="Starting Map" />
                        </OreFormRow>
                        <OreFormRow label="Bonus Chest" description="Spawn a supply chest near world spawn">
                          <OreSwitch shape="flush" size="sm" aria-label="Bonus Chest" />
                        </OreFormRow>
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
                        <OreInput label="World Seed" value={worldSeed} onChange={(e) => setWorldSeed(e.target.value)} />
                        <OreSlider
                          label="Simulation Distance"
                          variant="blocks"
                          min={4}
                          max={12}
                          step={2}
                          defaultValue={8}
                          formatValue={(v) => `${v} Chunks`}
                        />
                        <OreFormRow label="Show Coordinates" description="Display X/Y/Z overlay in HUD">
                          <OreSwitch shape="labeled" defaultChecked aria-label="Show Coordinates" />
                        </OreFormRow>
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
                        <OreFormRow label="Activate Cheats">
                          <OreSwitch shape="lever" onLabel="ON" offLabel="OFF" aria-label="Activate Cheats" />
                        </OreFormRow>
                        <OreFormRow label="Keep Inventory">
                          <OreSwitch shape="flush" size="sm" aria-label="Keep Inventory" />
                        </OreFormRow>
                        <OreFormRow label="Daylight Cycle">
                          <OreSwitch shape="labeled" variant="gold" onLabel="DAY" offLabel="NITE" defaultChecked aria-label="Daylight Cycle" />
                        </OreFormRow>
                      </OreStack>
                    </div>
                  ),
                },
              ]}
            />
          </OreWindow>
        </OreGrid>

        {/* ROW 2: Dedicated Server Admin Console + Marketplace Add-On Customizer */}
        <OreGrid columns="auto-fill" minColumnWidth={460} gap={18} style={{ alignItems: 'start' }}>
          {/* Composition 3: Dedicated Server Telemetry & Command Console */}
          <OreWindow
            title="03 · Dedicated Server Console & Telemetry"
            subtitle="OreHeaderBar + OreProgressBar + OreCommandInput + OreTagInput + OreKeybindInput"
            icon={<OreIcon name="pixel-chip" size={18} />}
            variant="elevated"
            headerRight={<OreBadge tone="primary">20.0 TPS</OreBadge>}
          >
            <OreStack gap={12}>
              <OreHeaderBar
                title="Aether Peaks Dedicated SMP"
                subtitle="play.orewidget.gg:19132 · Bedrock 1.21.50"
                left={<OreIcon name="pixel-wifi" size={20} />}
                right={<OreBadge tone="accent">14 / {maxPlayers} Online</OreBadge>}
              />

              <OreGrid columns={2} gap={10}>
                <OreProgressBar label="Server TPS Health" rightText="20.0 / 20" value={98} tone="xp" segments={10} />
                <OreProgressBar label="Heap Memory" rightText="3.4 / 8 GB" value={43} tone="accent" segments={10} />
              </OreGrid>

              <OreSurface variant="well" padding="sm" style={{ fontFamily: 'monospace', fontSize: 11.5, lineHeight: 1.55 }}>
                {cmdLogs.slice(-4).map((line, i) => (
                  <div key={i} style={{ color: line.includes('Executed') ? 'var(--ore-led-on)' : 'var(--ore-ink-secondary)' }}>
                    {line}
                  </div>
                ))}
              </OreSurface>

              <OreCommandInput
                label="Live RCON Console"
                onSubmit={(cmd) => {
                  setCmdLogs((prev) => [...prev, `[NOW] [RCON] Executed: ${cmd}`]);
                  toast.push({ variant: 'goal', eyebrow: 'RCON Executed', title: cmd, iconSrc: ORE_ITEM_SPRITE_ASSETS['redstone'] });
                }}
              />

              <OreGrid columns={2} gap={10}>
                <OreNumberInput
                  size="sm"
                  label="Max Players"
                  min={2}
                  max={100}
                  value={maxPlayers}
                  onChange={setMaxPlayers}
                  unit="slots"
                />
                <OreKeybindInput size="sm" label="Quick Console Hotkey" defaultValue="F8" />
              </OreGrid>

              <OreTagInput
                label="Operator Whitelist Tags"
                defaultTags={['Steve', 'Alex', 'Admin']}
                suggestions={['Builder', 'Moderator', 'VIP']}
              />
            </OreStack>
          </OreWindow>

          {/* Composition 4: Marketplace Add-On Storefront & Customizer */}
          <OreWindow
            title="04 · Marketplace Add-On Inspector"
            subtitle="OreBackground + OreBadge + OreRating + OreColorPicker + OreMultiSelect + Gold CTA"
            icon={<OreIcon name="minecoin" size={18} />}
            variant="elevated"
            bodyPadding="none"
            footer={
              <>
                <OreButton tone="neutral" iconLeft={<OreIcon name="heart" size={14} />}>Wishlist</OreButton>
                <OreButton
                  tone="gold"
                  iconLeft={<OreIcon name="minecoin" size={16} />}
                  onClick={() =>
                    toast.push({ variant: 'challenge', eyebrow: 'UNLOCKED!', title: 'OreUI Neon Add-On', iconSrc: ORE_ITEM_SPRITE_ASSETS['emerald'] })
                  }
                >
                  Unlock · 660 Minecoins
                </OreButton>
              </>
            }
          >
            <OreBackground pattern="nether-brick" dim={0.35} vignette>
              <div style={{ padding: '16px 16px 14px' }}>
                <OreStack direction="row" gap={6} wrap style={{ marginBottom: 8 }}>
                  <OreBadge tone="epic" icon={<OreIcon name="nether-portal" size={12} />}>REALMS PLUS</OreBadge>
                  <OreBadge tone="warning">ADD-ON 2.0</OreBadge>
                  <OreBadge tone="primary">4K PIXEL</OreBadge>
                </OreStack>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF', textShadow: '0 2px 0 rgba(0,0,0,0.65)' }}>
                  Deep Dark &amp; Redstone UI Pack
                </div>
                <div style={{ fontSize: 12, color: '#E2E6EE', marginTop: 2 }}>
                  By Mojang Partner Studio · Compatible with Survival &amp; Realms
                </div>
              </div>
            </OreBackground>

            <div style={{ padding: 14 }}>
              <OreStack gap={12}>
                <OreStack direction="row" justify="space-between" align="center" wrap gap={10}>
                  <OreRating label="Community Rating (4.9 · 12.4k)" value={addonRating} onChange={setAddonRating} />
                  <OreSwitch shape="flush" size="sm" variant="gold" defaultChecked label="Auto-Sync" />
                </OreStack>

                <OreDivider />

                <OreColorPicker
                  label="Custom Cape & Banner Accent Dye"
                  value={capeColor}
                  onChange={setCapeColor}
                />

                <OreMultiSelect
                  label="Included Pack Modules"
                  value={addonModules}
                  onChange={setAddonModules}
                  options={[
                    { value: 'shaders', label: 'Deferred Pixel Lighting', icon: <OreIcon name="sun" size={16} /> },
                    { value: 'ui-pack', label: 'OreUI Classic Dark Frames', icon: <OreIcon name="command-block" size={16} /> },
                    { value: 'sfx', label: 'Click & Advancement SFX', icon: <OreIcon name="note-block" size={16} /> },
                    { value: 'hud', label: 'Hardcore Heart Overlay', icon: <OreIcon name="hardcore-heart" size={16} /> },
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
