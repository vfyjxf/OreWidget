import React, { useMemo, useState } from 'react';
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
import type {
  OreChatMessage,
  OreCraftingIngredient,
  OreCraftingRecipe,
  OreInventoryItem,
  OreTooltipVariant,
} from '@ore-widget/react';
import { ORE_ITEM_SPRITE_ASSETS } from '../components/OreItemSprite';
import type { OreItemSpriteId } from '../components/OreItemSprite';
import { useI18n } from '../i18n';

function mcItem(sprite: OreItemSpriteId, rest: Omit<OreInventoryItem, 'itemKey' | 'src'>): OreInventoryItem {
  return { ...rest, itemKey: sprite, src: ORE_ITEM_SPRITE_ASSETS[sprite] };
}

const CRAFT_INGREDIENTS: Record<string, OreCraftingIngredient> = {
  diamond: { id: 'diamond', name: 'Diamond', src: ORE_ITEM_SPRITE_ASSETS['diamond'] },
  'oak-planks': { id: 'oak-planks', name: 'Oak Planks', src: ORE_ITEM_SPRITE_ASSETS['oak-planks'] },
  'nether-star': { id: 'nether-star', name: 'Nether Star', src: ORE_ITEM_SPRITE_ASSETS['nether-star'] },
  cobblestone: { id: 'cobblestone', name: 'Cobblestone', src: ORE_ITEM_SPRITE_ASSETS['cobblestone'] },
};

const INITIAL_INVENTORY: (OreInventoryItem | null)[] = [
  mcItem('diamond-sword', {
    id: 'i1',
    name: 'Diamond Sword',
    rarity: 'rare',
    enchanted: true,
    durability: 84,
    maxStack: 1,
    enchantments: ['Sharpness V', 'Unbreaking III', 'Looting III'],
    stats: ['+10 Attack Damage'],
  }),
  mcItem('netherite-pickaxe', {
    id: 'i2',
    name: 'Netherite Pickaxe',
    rarity: 'epic',
    enchanted: true,
    durability: 62,
    maxStack: 1,
    enchantments: ['Efficiency V', 'Fortune III', 'Mending'],
  }),
  mcItem('golden-apple', {
    id: 'i3',
    name: 'Enchanted Golden Apple',
    rarity: 'epic',
    enchanted: true,
    count: 8,
    maxStack: 64,
    enchantments: ['Absorption IV (2:00)', 'Regeneration II (0:20)'],
  }),
  mcItem('oak-chest', { id: 'i4', name: 'Oak Chest', rarity: 'uncommon', count: 4 }),
  mcItem('emerald', { id: 'i5', name: 'Emerald', rarity: 'uncommon', count: 64 }),
  mcItem('diamond', { id: 'i6', name: 'Diamond', rarity: 'rare', count: 24 }),
  mcItem('redstone', { id: 'i7', name: 'Redstone Dust', count: 48 }),
  mcItem('ender-pearl', { id: 'i8', name: 'Ender Pearl', rarity: 'rare', count: 16, maxStack: 16 }),
  mcItem('torch', { id: 'i9', name: 'Torch', count: 52 }),
  mcItem('oak-planks', { id: 'i10', name: 'Oak Planks', count: 64 }),
  mcItem('cobblestone', { id: 'i11', name: 'Cobblestone', count: 64 }),
  mcItem('iron-ingot', { id: 'i12', name: 'Iron Ingot', count: 32 }),
  mcItem('crafting-table', { id: 'i13', name: 'Crafting Table', count: 1 }),
  mcItem('tnt', { id: 'i14', name: 'TNT', rarity: 'uncommon', count: 12 }),
  mcItem('enchanted-book', {
    id: 'i15',
    name: 'Enchanted Book',
    rarity: 'uncommon',
    enchanted: true,
    count: 1,
    maxStack: 1,
    enchantments: ['Silk Touch I'],
  }),
  mcItem('potion-healing', { id: 'i16', name: 'Potion of Healing II', rarity: 'rare', count: 1, maxStack: 1 }),
  mcItem('compass', { id: 'i17', name: 'Compass', count: 1, maxStack: 1 }),
  null, null, null, null, null, null, null, null, null, null,
  // Hotbar
  mcItem('diamond-sword', {
    id: 'h1',
    name: 'Diamond Sword',
    rarity: 'rare',
    enchanted: true,
    durability: 92,
    maxStack: 1,
    enchantments: ['Sharpness V', 'Fire Aspect II'],
  }),
  mcItem('netherite-pickaxe', {
    id: 'h2',
    name: 'Netherite Pickaxe',
    rarity: 'epic',
    enchanted: true,
    durability: 78,
    maxStack: 1,
    enchantments: ['Efficiency V', 'Silk Touch'],
  }),
  mcItem('torch', { id: 'h3', name: 'Torch', count: 64 }),
  mcItem('cobblestone', { id: 'h4', name: 'Cobblestone', count: 64 }),
  mcItem('oak-planks', { id: 'h5', name: 'Oak Planks', count: 40 }),
  mcItem('golden-apple', { id: 'h6', name: 'Golden Apple', rarity: 'uncommon', count: 12 }),
  mcItem('ender-pearl', { id: 'h7', name: 'Ender Pearl', rarity: 'rare', count: 12, maxStack: 16 }),
  mcItem('grass-block', { id: 'h8', name: 'Grass Block', count: 16 }),
  mcItem('oak-chest', { id: 'h9', name: 'Oak Chest', rarity: 'uncommon', count: 2 }),
];

export function InventoryAndHudTab() {
  const { bi } = useI18n();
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
    { id: 'm2', timestamp: '20:42', sender: 'Alex', text: 'Ready to build the beacon.' },
    { id: 'm3', timestamp: '20:43', text: 'Alex made the advancement [Beaconator]', tone: 'success' },
  ]);

  const craftRecipes: OreCraftingRecipe[] = useMemo(
    () => [
      {
        id: 'diamond-sword',
        label: bi('钻石剑', 'Diamond Sword'),
        pattern: [null, 'diamond', null, null, 'diamond', null, null, 'oak-planks', null],
        result: mcItem('diamond-sword', { id: 'out-sword', name: bi('钻石剑', 'Diamond Sword'), rarity: 'rare', stats: ['+7 Attack'] }),
      },
      {
        id: 'netherite-pickaxe',
        label: bi('合金镐', 'Pickaxe'),
        pattern: ['diamond', 'diamond', 'diamond', null, 'oak-planks', null, null, 'oak-planks', null],
        result: mcItem('netherite-pickaxe', { id: 'out-pick', name: bi('下界合金镐', 'Netherite Pickaxe'), rarity: 'epic', enchanted: true }),
      },
      {
        id: 'oak-chest',
        label: bi('箱子', 'Chest'),
        pattern: ['oak-planks', 'oak-planks', 'oak-planks', 'oak-planks', null, 'oak-planks', 'oak-planks', 'oak-planks', 'oak-planks'],
        result: mcItem('oak-chest', { id: 'out-chest', name: bi('箱子', 'Oak Chest'), rarity: 'uncommon' }),
      },
      {
        id: 'beacon',
        label: bi('信标', 'Beacon'),
        pattern: ['diamond', 'diamond', 'diamond', 'diamond', 'nether-star', 'diamond', 'cobblestone', 'cobblestone', 'cobblestone'],
        result: mcItem('beacon', { id: 'out-beacon', name: bi('信标', 'Beacon'), rarity: 'epic', enchanted: true }),
      },
    ],
    [bi]
  );

  return (
    <OreSurface variant="panel" padding="lg">
      <OreStack gap={20}>
        <OreGrid columns="auto-fill" minColumnWidth={450} gap={16} style={{ alignItems: 'start' }}>
          <OreStack gap={14}>
            <OreWindow
              title={bi('背包 (OreInventory)', 'Inventory (OreInventory)')}
              subtitle={bi('左键拾取/合并 · 右键拆分 · Shift 快速转移', 'Click move/merge · Right-click split · Shift transfer')}
              icon={<OreIcon name="chest" size={20} />}
              variant="elevated"
            >
              <div style={{ overflowX: 'auto' }}>
                <OreInventory
                  items={invItems}
                  onChange={setInvItems}
                  columns={9}
                  hotbarSlots={9}
                  slotSize={46}
                  tooltipVariant={tooltipStyle}
                  onHoverItem={setHoveredItem}
                />
              </div>
            </OreWindow>

            <OreWindow title={bi('槽位状态 (OreSlot)', 'Slot States (OreSlot)')} variant="elevated">
              <OreStack direction="row" gap={12} wrap align="center">
                <OreStack gap={4} align="center">
                  <OreSlot standalone size={44} item={null} />
                  <span style={{ fontSize: 10.5, color: 'var(--ore-muted)' }}>{bi('空槽', 'Empty')}</span>
                </OreStack>
                <OreStack gap={4} align="center">
                  <OreSlot standalone selected size={44} hotkey={1} tooltipVariant={tooltipStyle} item={mcItem('diamond-sword', { id: 's1', name: 'Diamond Sword', rarity: 'rare', durability: 88 })} />
                  <span style={{ fontSize: 10.5, color: 'var(--ore-muted)' }}>{bi('高耐久', 'High')}</span>
                </OreStack>
                <OreStack gap={4} align="center">
                  <OreSlot standalone size={44} hotkey={2} tooltipVariant={tooltipStyle} item={mcItem('netherite-pickaxe', { id: 's2', name: 'Worn Pickaxe', rarity: 'epic', durability: 45 })} />
                  <span style={{ fontSize: 10.5, color: 'var(--ore-muted)' }}>{bi('中耐久', 'Mid')}</span>
                </OreStack>
                <OreStack gap={4} align="center">
                  <OreSlot standalone size={44} hotkey={3} tooltipVariant={tooltipStyle} item={mcItem('diamond-sword', { id: 's3', name: 'Critical Sword', rarity: 'rare', durability: 16 })} />
                  <span style={{ fontSize: 10.5, color: 'var(--ore-muted)' }}>{bi('低耐久', 'Low')}</span>
                </OreStack>
                <OreStack gap={4} align="center">
                  <OreSlot standalone size={44} tooltipVariant={tooltipStyle} item={mcItem('golden-apple', { id: 's4', name: 'Enchanted Apple', rarity: 'epic', enchanted: true, count: 16 })} />
                  <span style={{ fontSize: 10.5, color: 'var(--ore-muted)' }}>{bi('附魔', 'Glint')}</span>
                </OreStack>
                <OreStack gap={4} align="center">
                  <OreSlot standalone picked size={44} tooltipVariant={tooltipStyle} item={mcItem('ender-pearl', { id: 's5', name: 'Ender Pearl', rarity: 'rare', count: 8 })} />
                  <span style={{ fontSize: 10.5, color: 'var(--ore-muted)' }}>{bi('拾取中', 'Picked')}</span>
                </OreStack>
              </OreStack>
            </OreWindow>
          </OreStack>

          <OreStack gap={14}>
            <OreWindow
              title={bi('合成与物品提示框', 'Crafting & Tooltip')}
              variant="elevated"
              headerRight={
                <OreSegmentedControl
                  aria-label={bi('提示框样式', 'Tooltip Style')}
                  value={tooltipStyle}
                  onChange={setTooltipStyle}
                  options={[
                    { value: 'ore', label: 'OreUI' },
                    { value: 'classic', label: bi('经典', 'Classic') },
                  ]}
                />
              }
            >
              <OreStack gap={12}>
                <OreSurface variant="well" padding="md">
                  <OreStack direction="row" align="center" justify="center" gap={14}>
                    <div className="ore-slot-well" style={{ gridTemplateColumns: 'repeat(2, 44px)' }}>
                      {[0, 1, 2, 3].map((k) => (
                        <OreSlot
                          key={k}
                          size={44}
                          standalone={false}
                          tooltipVariant={tooltipStyle}
                          item={mcItem('oak-planks', { id: `p${k}`, name: bi('橡木木板', 'Oak Planks') })}
                        />
                      ))}
                    </div>
                    <OreIcon name="arrow" size={24} />
                    <OreSlot
                      size={48}
                      standalone
                      selected
                      tooltipVariant={tooltipStyle}
                      item={mcItem('crafting-table', {
                        id: 'ct',
                        name: bi('工作台', 'Crafting Table'),
                        rarity: 'uncommon',
                        stats: [bi('3×3 合成', '3×3 Recipes')],
                      })}
                      onClick={() =>
                        toast.push({
                          variant: 'recipe',
                          title: bi('工作台', 'Crafting Table'),
                          iconSrc: ORE_ITEM_SPRITE_ASSETS['crafting-table'],
                        })
                      }
                    />
                  </OreStack>
                </OreSurface>

                <OreSurface variant="well" padding="md">
                  <OreItemTooltipCard
                    variant={tooltipStyle}
                    title={hoveredItem?.name ?? 'Diamond Sword'}
                    rarity={hoveredItem?.rarity ?? 'rare'}
                    enchantments={hoveredItem?.enchantments ?? ['Sharpness V', 'Unbreaking III']}
                    stats={hoveredItem?.stats ?? ['+10 Attack Damage']}
                    lore={hoveredItem?.lore}
                  />
                </OreSurface>
              </OreStack>
            </OreWindow>

            <OreWindow title={bi('状态栏与 Boss 血条', 'HUD & Boss Bar')} variant="elevated">
              <OreStack gap={12}>
                <OreProgressBar label={bi('末影龙', 'Ender Dragon')} rightText={`${bossHp}%`} value={bossHp} tone="boss" segments={12} />
                <OreHudBars health={hudHealth} armor={hudArmor} hunger={hudHunger} level={30} xpProgress={hudXp} />
                <OreGrid columns={2} gap={10}>
                  <OreSlider label={bi('生命值', 'Health')} min={0} max={10} value={hudHealth} onChange={setHudHealth} showTicks={false} />
                  <OreSlider label={bi('护甲值', 'Armor')} min={0} max={10} value={hudArmor} onChange={setHudArmor} showTicks={false} />
                  <OreSlider label={bi('饥饿值', 'Hunger')} min={0} max={10} value={hudHunger} onChange={setHudHunger} showTicks={false} />
                  <OreSlider label={bi('经验', 'XP')} min={0} max={100} step={2} value={hudXp} onChange={setHudXp} showTicks={false} formatValue={(v) => `${v}%`} />
                </OreGrid>
                <OreSlider label={bi('Boss 血量', 'Boss HP')} tone="realms" min={0} max={100} step={4} value={bossHp} onChange={setBossHp} showTicks={false} formatValue={(v) => `${v}%`} />
              </OreStack>
            </OreWindow>
          </OreStack>
        </OreGrid>

        <OreSurface variant="well" padding="md" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <OreHotbar
            items={invItems.slice(27, 36)}
            selectedIndex={hotbarIdx}
            onSelect={setHotbarIdx}
            slotSize={46}
            enableNumberKeys
          />
          <span style={{ fontSize: 11, color: 'var(--ore-muted)' }}>
            {bi('支持数字键 1–9 切换', 'Press 1–9 to select')}
          </span>
        </OreSurface>

        <OreGrid columns="auto-fill" minColumnWidth={450} gap={16} style={{ alignItems: 'start' }}>
          <OreWindow title={bi('3×3 合成台', '3×3 Crafting Grid')} icon={<OreIcon name="crafting-table" size={18} />} variant="elevated">
            <OreCraftingGrid
              ingredients={CRAFT_INGREDIENTS}
              recipes={craftRecipes}
              defaultIngredientId="diamond"
              slotSize={44}
              onCraft={(item) =>
                toast.push({ variant: 'recipe', eyebrow: bi('合成完成', 'Crafted'), title: item.name, iconSrc: item.src })
              }
            />
          </OreWindow>

          <OreWindow title={bi('服务器列表', 'Servers')} icon={<OreIcon name="ui-server" size={18} />} variant="elevated">
            <OreStack gap={8}>
              <OreServerCard
                name={bi('主生存服', 'Main Survival')}
                address="play.example.com:19132"
                motd={bi('原版生存 · 领地保护', 'Survival · Land Claims')}
                playersOnline={14}
                playersMax={20}
                pingMs={24}
                icon="overworld"
                selected={selectedServer === 's1'}
                onSelect={() => setSelectedServer('s1')}
                onJoin={() => toast.push({ variant: 'task', title: bi('正在连接', 'Connecting'), iconSrc: ORE_ITEM_SPRITE_ASSETS['emerald'] })}
              />
              <OreServerCard
                name={bi('红石测试服', 'Redstone Lab')}
                address="lab.example.com:19132"
                motd={bi('创造地皮 · 命令方块', 'Creative Plots · Commands')}
                playersOnline={38}
                playersMax={60}
                pingMs={112}
                icon="redstone-lamp"
                selected={selectedServer === 's2'}
                onSelect={() => setSelectedServer('s2')}
                onJoin={() => toast.push({ variant: 'goal', title: bi('正在连接', 'Connecting'), iconSrc: ORE_ITEM_SPRITE_ASSETS['redstone'] })}
              />
              <OreServerCard
                name={bi('极限赛季服', 'Hardcore Season')}
                address="hc.example.com:19132"
                motd={bi('维护中', 'Maintenance')}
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

        <OreWindow title={bi('聊天框与计分板', 'Chat & Scoreboard')} icon={<OreIcon name="ui-chat" size={18} />} variant="elevated">
          <OreStack direction="row" gap={16} wrap align="flex-start">
            <div style={{ flex: 1, minWidth: 300 }}>
              <OreChatBox
                messages={chatMsgs}
                placeholder={bi('输入消息或 /指令...', 'Send message or /command...')}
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
              title={bi('服务器状态', 'SERVER')}
              entries={[
                { label: bi('在线', 'Online'), score: 14, color: '#55FF55' },
                { label: bi('绿宝石', 'Emeralds'), score: '2,480', color: '#55FFFF' },
                { label: bi('天数', 'Day'), score: 148 },
                { label: bi('死亡', 'Deaths'), score: 3 },
                { label: 'TPS', score: '20.0', color: '#FFFF55' },
              ]}
              footer="play.example.com"
            />
          </OreStack>
        </OreWindow>
      </OreStack>
    </OreSurface>
  );
}
