import React, { useState } from 'react';
import {
  OreChatBox,
  OreCraftingGrid,
  OreGrid,
  OreHotbar,
  OreHudBars,
  OreIcon,
  OreInventory,
  OreItemTooltipCard,
  OreProgressBar,
  OreScoreboard,
  OreSegmentedControl,
  OreServerCard,
  OreSlider,
  OreSlot,
  OreStack,
  OreSurface,
  OreWindow,
  useOreToast,
} from '@ore-widget/react';
import type { OreChatMessage, OreInventoryItem, OreTooltipVariant } from '@ore-widget/react';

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

export function InventoryAndHudTab() {
  const toast = useOreToast();
  const [invItems, setInvItems] = useState<(OreInventoryItem | null)[]>(INITIAL_INVENTORY);
  const [hoveredItem, setHoveredItem] = useState<OreInventoryItem | null>(INITIAL_INVENTORY[0]);
  const [hotbarIdx, setHotbarIdx] = useState(0);
  const [hudHealth, setHudHealth] = useState(8);
  const [hudArmor, setHudArmor] = useState(6);
  const [hudHunger, setHudHunger] = useState(9);
  const [hudXp, setHudXp] = useState(74);
  const [bossHp, setBossHp] = useState(68);
  const [tooltipStyle, setTooltipStyle] = useState<OreTooltipVariant>('ore');
  const [selectedServer, setSelectedServer] = useState('s1');
  const [chatMsgs, setChatMsgs] = useState<OreChatMessage[]>([
    { id: 'm1', timestamp: '20:41', text: 'Steve joined the game', tone: 'system' },
    { id: 'm2', timestamp: '20:42', sender: 'Alex', text: 'Grabbing diamonds for a Beacon!' },
    { id: 'm3', timestamp: '20:43', text: 'Alex has made the advancement [Beaconator]', tone: 'success' },
  ]);

  return (
    <OreSurface variant="panel" padding="lg">
      <OreStack gap={20}>
        <OreGrid columns="auto-fill" minColumnWidth={450} gap={16} style={{ alignItems: 'start' }}>
          <OreStack gap={14}>
            <OreWindow
              title="Survival Inventory (OreInventory)"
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

            {/* OreSlot State Variants Gallery */}
            <OreWindow
              title="OreSlot — All Slot States & Durability Bars"
              subtitle="空槽 · 选中 · 拾取态 · 附魔微光 · 绿/黄/红耐久条 · 堆叠角标 · 快捷键"
              variant="elevated"
            >
              <OreStack direction="row" gap={12} wrap align="center">
                <OreStack gap={4} align="center">
                  <OreSlot standalone size={44} item={null} />
                  <span style={{ fontSize: 10.5, color: 'var(--ore-muted)' }}>Empty</span>
                </OreStack>
                <OreStack gap={4} align="center">
                  <OreSlot standalone selected size={44} hotkey={1} tooltipVariant={tooltipStyle} item={{ id: 's1', sprite: 'diamond-sword', name: 'Diamond Sword', rarity: 'rare', durability: 88 }} />
                  <span style={{ fontSize: 10.5, color: 'var(--ore-muted)' }}>High Dur.</span>
                </OreStack>
                <OreStack gap={4} align="center">
                  <OreSlot standalone size={44} hotkey={2} tooltipVariant={tooltipStyle} item={{ id: 's2', sprite: 'netherite-pickaxe', name: 'Worn Pickaxe', rarity: 'epic', durability: 45 }} />
                  <span style={{ fontSize: 10.5, color: 'var(--ore-muted)' }}>Mid Dur.</span>
                </OreStack>
                <OreStack gap={4} align="center">
                  <OreSlot standalone size={44} hotkey={3} tooltipVariant={tooltipStyle} item={{ id: 's3', sprite: 'diamond-sword', name: 'Critical Sword', rarity: 'rare', durability: 16 }} />
                  <span style={{ fontSize: 10.5, color: 'var(--ore-muted)' }}>Low Dur.</span>
                </OreStack>
                <OreStack gap={4} align="center">
                  <OreSlot standalone size={44} tooltipVariant={tooltipStyle} item={{ id: 's4', sprite: 'golden-apple', name: 'Enchanted Apple', rarity: 'epic', enchanted: true, count: 16 }} />
                  <span style={{ fontSize: 10.5, color: 'var(--ore-muted)' }}>Glint + Stack</span>
                </OreStack>
                <OreStack gap={4} align="center">
                  <OreSlot standalone picked size={44} tooltipVariant={tooltipStyle} item={{ id: 's5', sprite: 'ender-pearl', name: 'Picked Pearl', rarity: 'rare', count: 8 }} />
                  <span style={{ fontSize: 10.5, color: 'var(--ore-muted)' }}>Picked</span>
                </OreStack>
              </OreStack>
            </OreWindow>
          </OreStack>

          <OreStack gap={14}>
            <OreWindow
              title="2×2 Crafting & Tooltip Style Comparison"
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
                          variant: 'recipe',
                          title: 'Crafting Table',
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

            <OreWindow title="Live Survival HUD & Boss Bar (OreHudBars + OreProgressBar)" variant="elevated">
              <OreStack gap={12}>
                <OreProgressBar label="Ender Dragon" rightText={`${bossHp}%`} value={bossHp} tone="boss" segments={12} />
                <OreHudBars health={hudHealth} armor={hudArmor} hunger={hudHunger} level={30} xpProgress={hudXp} />
                <OreGrid columns={2} gap={10}>
                  <OreSlider label="Health" min={0} max={10} value={hudHealth} onChange={setHudHealth} showTicks={false} />
                  <OreSlider label="Armor" min={0} max={10} value={hudArmor} onChange={setHudArmor} showTicks={false} />
                  <OreSlider label="Hunger" min={0} max={10} value={hudHunger} onChange={setHudHunger} showTicks={false} />
                  <OreSlider label="XP %" min={0} max={100} step={2} value={hudXp} onChange={setHudXp} showTicks={false} formatValue={(v) => `${v}%`} />
                </OreGrid>
                <OreSlider label="Boss HP" tone="realms" min={0} max={100} step={4} value={bossHp} onChange={setBossHp} showTicks={false} formatValue={(v) => `${v}%`} />
              </OreStack>
            </OreWindow>
          </OreStack>
        </OreGrid>

        {/* Standalone Hotbar Demo */}
        <OreSurface variant="well" padding="md" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <OreHotbar
            items={invItems.slice(27, 36)}
            selectedIndex={hotbarIdx}
            onSelect={setHotbarIdx}
            slotSize={46}
            enableNumberKeys
          />
          <span style={{ fontSize: 11, color: 'var(--ore-muted)' }}>
            按数字键 1–9 或点击快捷栏格子切换选中物品
          </span>
        </OreSurface>

        {/* New Game Companion Modules: Interactive 3x3 Crafting Table, Live Chat + Scoreboard, Multiplayer Server List */}
        <OreGrid columns="auto-fill" minColumnWidth={450} gap={16} style={{ alignItems: 'start' }}>
          <OreWindow
            title="Interactive 3×3 Crafting Table (OreCraftingGrid)"
            subtitle="Click recipe presets or toggle slots · Click output to craft"
            icon={<OreIcon name="crafting-table" size={18} />}
            variant="elevated"
          >
            <OreCraftingGrid
              onCraft={(item) =>
                toast.push({ variant: 'recipe', eyebrow: 'ITEM CRAFTED!', title: item.name, item: item.sprite })
              }
            />
          </OreWindow>

          <OreWindow
            title="Multiplayer Server List (OreServerCard)"
            subtitle="Official Mojang ping signal icons + online player count"
            icon={<OreIcon name="ui-server" size={18} />}
            variant="elevated"
          >
            <OreStack gap={8}>
              <OreServerCard
                name="Aether Peaks SMP"
                address="play.orewidget.gg:19132"
                motd="Vanilla+ Survival · Land Claims & Seasonal Events"
                playersOnline={14}
                playersMax={20}
                pingMs={24}
                icon="overworld"
                selected={selectedServer === 's1'}
                onSelect={() => setSelectedServer('s1')}
                onJoin={() => toast.push({ variant: 'task', title: 'Connecting to Aether Peaks', item: 'emerald' })}
              />
              <OreServerCard
                name="Redstone Mechanics Lab"
                address="redstone.orewidget.gg:19132"
                motd="Creative Plots · WorldEdit & Command Blocks"
                playersOnline={38}
                playersMax={60}
                pingMs={112}
                icon="redstone-lamp"
                selected={selectedServer === 's2'}
                onSelect={() => setSelectedServer('s2')}
                onJoin={() => toast.push({ variant: 'goal', title: 'Joining Redstone Lab', item: 'redstone' })}
              />
              <OreServerCard
                name="Bastion Hardcore Season 4"
                address="hc.orewidget.gg:19132"
                motd="Maintenance in progress — back in 10 minutes"
                playersOnline={0}
                playersMax={40}
                pingMs={null}
                icon="nether-portal"
                selected={selectedServer === 's3'}
                onSelect={() => setSelectedServer('s3')}
                onJoin={() => {}}
              />
            </OreStack>
          </OreWindow>
        </OreGrid>

        <OreWindow
          title="In-Game Chat Console (OreChatBox) & Sidebar Scoreboard (OreScoreboard)"
          icon={<OreIcon name="ui-chat" size={18} />}
          variant="elevated"
        >
          <OreStack direction="row" gap={16} wrap align="flex-start">
            <div style={{ flex: 1, minWidth: 300 }}>
              <OreChatBox
                messages={chatMsgs}
                onSend={(text) =>
                  setChatMsgs((prev) => [
                    ...prev,
                    {
                      id: `m-${Date.now()}`,
                      timestamp: 'NOW',
                      sender: text.startsWith('/') ? undefined : 'You',
                      text,
                      tone: text.startsWith('/') ? 'system' : 'player',
                    },
                  ])
                }
              />
            </div>
            <OreScoreboard
              title="AETHER PEAKS SMP"
              entries={[
                { label: 'Online Players', score: 14, color: '#55FF55' },
                { label: 'Emerald Bank', score: '2,480', color: '#55FFFF' },
                { label: 'World Day', score: 148 },
                { label: 'Deaths', score: 3 },
                { label: 'TPS', score: '20.0', color: '#FFFF55' },
              ]}
              footer="play.orewidget.gg"
            />
          </OreStack>
        </OreWindow>
      </OreStack>
    </OreSurface>
  );
}
