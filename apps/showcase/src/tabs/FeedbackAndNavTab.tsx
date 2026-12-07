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
import type { OreBadgeTone, OreItemRarity } from '@ore-widget/react';
import { ORE_ITEM_SPRITE_ASSETS } from '../components/OreItemSprite';

const BADGE_TONES: { tone: OreBadgeTone; label: string; icon?: 'sparkle' | 'warning' | 'minecoin' | 'nether-portal' }[] = [
  { tone: 'neutral', label: 'Neutral · v1.21' },
  { tone: 'primary', label: 'Primary · Online' },
  { tone: 'accent', label: 'Accent · Beta' },
  { tone: 'warning', label: 'Warning · Cheats', icon: 'warning' },
  { tone: 'danger', label: 'Danger · Hardcore' },
  { tone: 'epic', label: 'Epic · Realms Plus', icon: 'nether-portal' },
];

const RARITY_DEMOS: { rarity: OreItemRarity; title: string; enchantments?: string[]; stats?: string[]; lore?: string[] }[] = [
  { rarity: 'common', title: 'Cobblestone', stats: ['Blast Resistance 6'], lore: ['Abundant overworld stone'] },
  { rarity: 'uncommon', title: 'Enchanted Book', enchantments: ['Mending I'], lore: ['Apply on an Anvil'] },
  { rarity: 'rare', title: 'Diamond Sword', enchantments: ['Sharpness V', 'Unbreaking III'], stats: ['+10 Attack Damage'] },
  { rarity: 'epic', title: 'Netherite Pickaxe', enchantments: ['Efficiency V', 'Fortune III'], stats: ['Fireproof Netherite'] },
];

export function FeedbackAndNavTab() {
  const toast = useOreToast();
  const [liveProgress, setLiveProgress] = useState(72);
  const [modalKind, setModalKind] = useState<'none' | 'export' | 'danger' | 'quick'>('none');
  const [deleteConfirm, setDeleteConfirm] = useState('');
  const [crumbPath, setCrumbPath] = useState<string[]>(['Play', 'Realms', 'Aether SMP', 'World Backups']);

  return (
    <OreSurface variant="panel" padding="lg">
      <OreStack gap={18}>
        {/* ROW 1: Native Advancement Toasts (4 Variants) & Modal Composition Patterns (3) */}
        <OreGrid columns="auto-fill" minColumnWidth={420} gap={16} style={{ alignItems: 'start' }}>
          <OreWindow
            title="OreToast — All 4 Native Mojang Advancement Variants"
            subtitle="官方 160×32 9-slice 像素框 (task / goal / challenge / recipe)"
            icon={<OreIcon name="enchanted-book" size={18} />}
            variant="elevated"
          >
            <OreStack gap={12}>
              <OreGrid columns={2} gap={8}>
                <OreButton
                  tone="primary"
                  iconLeft={<OreIcon name="sparkle" size={14} />}
                  onClick={() =>
                    toast.push({ variant: 'task', title: 'Diamonds!', iconSrc: ORE_ITEM_SPRITE_ASSETS['diamond'] })
                  }
                >
                  Task (Yellow)
                </OreButton>
                <OreButton
                  tone="accent"
                  iconLeft={<OreIcon name="compass" size={14} />}
                  onClick={() =>
                    toast.push({ variant: 'goal', title: 'Into the Nether', iconSrc: ORE_ITEM_SPRITE_ASSETS['ender-pearl'] })
                  }
                >
                  Goal (Cyan)
                </OreButton>
                <OreButton
                  tone="realms"
                  iconLeft={<OreIcon name="challenge" size={14} />}
                  onClick={() =>
                    toast.push({ variant: 'challenge', title: 'Cover Me in Debris', iconSrc: ORE_ITEM_SPRITE_ASSETS['netherite-pickaxe'] })
                  }
                >
                  Challenge (Magenta)
                </OreButton>
                <OreButton
                  tone="stone"
                  iconLeft={<OreIcon name="crafting-table" size={14} />}
                  onClick={() =>
                    toast.push({ variant: 'recipe', title: 'Check your recipe book', iconSrc: ORE_ITEM_SPRITE_ASSETS['crafting-table'] })
                  }
                >
                  Recipe (White)
                </OreButton>
              </OreGrid>
              <OreButton
                tone="gold"
                fullWidth
                iconLeft={<OreIcon name="minecoin" size={16} />}
                onClick={() => {
                  toast.push({ variant: 'task', title: 'Getting an Upgrade', iconSrc: ORE_ITEM_SPRITE_ASSETS['iron-ingot'] });
                  toast.push({ variant: 'goal', title: 'Sky is the Limit', iconSrc: ORE_ITEM_SPRITE_ASSETS['emerald'] });
                  toast.push({ variant: 'challenge', title: 'Uneasy Alliance', iconSrc: ORE_ITEM_SPRITE_ASSETS['golden-apple'] });
                  toast.push({ variant: 'recipe', title: 'Redstone Repeater', iconSrc: ORE_ITEM_SPRITE_ASSETS['redstone'] });
                }}
              >
                Fire All 4 Toasts (Stack Demo)
              </OreButton>
            </OreStack>
          </OreWindow>

          <OreWindow
            title="OreModal — 3 Real-World Dialog Compositions"
            subtitle="ESC 关闭 · 背景遮罩 · OreWindow 头部/底部操作区"
            icon={<OreIcon name="chest" size={18} />}
            variant="elevated"
          >
            <OreStack gap={10}>
              <OreGrid columns={3} gap={8}>
                <OreButton tone="primary" onClick={() => setModalKind('export')}>
                  Backup Dialog
                </OreButton>
                <OreButton tone="danger" iconLeft={<OreIcon name="trash" size={13} />} onClick={() => setModalKind('danger')}>
                  Delete Confirm
                </OreButton>
                <OreButton tone="realms" onClick={() => setModalKind('quick')}>
                  Quick Picker
                </OreButton>
              </OreGrid>
              <OreDivider label="OreSpinner Sizes (12px · 16px · 24px · 32px)" />
              <OreSurface variant="well" padding="md">
                <OreStack direction="row" gap={20} align="center" justify="space-between" wrap>
                  <OreStack direction="row" gap={14} align="center">
                    <OreSpinner size={12} />
                    <OreSpinner size={16} />
                    <OreSpinner size={24} />
                    <OreSpinner size={32} />
                  </OreStack>
                  <span style={{ fontSize: 12, color: 'var(--ore-muted)' }}>
                    4-Block Pixel Spinner · Syncing chunks...
                  </span>
                </OreStack>
              </OreSurface>
            </OreStack>
          </OreWindow>
        </OreGrid>

        {/* ROW 2: OreBanner All 4 Tones + OreBadge All 6 Tones */}
        <OreGrid columns="auto-fill" minColumnWidth={420} gap={16} style={{ alignItems: 'start' }}>
          <OreWindow title="OreBanner — All 4 Semantic Tones + Inline Action" variant="elevated">
            <OreStack gap={10}>
              <OreBanner tone="info" title="Bedrock Edition 1.21.50 Ready">
                Cross-platform multiplayer is enabled on this Realm.
              </OreBanner>
              <OreBanner
                tone="success"
                title="World Backup Verified"
                action={<OreButton size="xs" tone="primary">Restore</OreButton>}
              >
                Snapshot saved cleanly (142.8 MB · SHA-256 matched).
              </OreBanner>
              <OreBanner tone="warning" title="Achievements Disabled">
                Enabling cheats or experimental toggles disables achievements permanently.
              </OreBanner>
              <OreBanner
                tone="danger"
                title="Hardcore World Deletion"
                action={<OreButton size="xs" tone="danger">Force Wipe</OreButton>}
              >
                Deleting this save cannot be undone once confirmed.
              </OreBanner>
            </OreStack>
          </OreWindow>

          <OreWindow title="OreBadge (6 Tones) & OreProgressBar (4 Tones + Smooth/Segmented)" variant="elevated">
            <OreStack gap={14}>
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 8 }}>OreBadge Tones &amp; Icon Combinations</div>
                <OreStack direction="row" gap={8} wrap>
                  {BADGE_TONES.map((b) => (
                    <OreBadge
                      key={b.tone}
                      tone={b.tone}
                      icon={b.icon ? <OreIcon name={b.icon} size={13} /> : undefined}
                    >
                      {b.label}
                    </OreBadge>
                  ))}
                </OreStack>
              </div>

              <OreDivider label="OreProgressBar — Official OreUI Bars + In-Game XP & Boss Bars" />

              <OreStack gap={12}>
                <OreProgressBar label="OreUI Download (Official 4-Sided Rim)" rightText={`${liveProgress}%`} value={liveProgress} tone="accent" />
                <OreProgressBar label="OreUI Storage Health (10 Discrete Blocks)" rightText={`${Math.round(liveProgress / 10)}/10 Blocks`} value={liveProgress} tone="health" segments={10} />
                <OreProgressBar label="OreUI World Sync (Emerald)" rightText={`${liveProgress}%`} value={liveProgress} tone="primary" />
                <OreProgressBar label="In-Game XP Bar (3-Band Lime · 18 Nubs)" rightText={`${liveProgress}%`} value={liveProgress} tone="xp" />
                <OreProgressBar label="Wither" value={liveProgress} tone="boss" segments={12} />
                <OreSlider
                  size="md"
                  tone="primary"
                  label="Adjust All Progress Bars (Chunky OreUI Slider)"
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

        {/* ROW 3: OreTooltip & OreItemTooltipCard (ore vs classic × 4 rarities × 3 placements) */}
        <OreWindow
          title="OreTooltip & OreItemTooltipCard — Official OreUI vs Classic Purple × 4 Rarities × 3 Placements"
          variant="elevated"
        >
          <OreStack gap={14}>
            <OreStack direction="row" gap={10} wrap align="center">
              <span style={{ fontSize: 12, color: 'var(--ore-muted)' }}>Interactive Hover Placements:</span>
              <OreTooltip content="Top-anchored OreUI tooltip with pixel caret" variant="ore" placement="top">
                <OreButton size="sm" tone="neutral">Hover · Top (OreUI)</OreButton>
              </OreTooltip>
              <OreTooltip content="Bottom-anchored Classic purple tooltip" variant="classic" placement="bottom">
                <OreButton size="sm" tone="realms">Hover · Bottom (Classic)</OreButton>
              </OreTooltip>
              <OreTooltip
                variant="ore"
                placement="cursor"
                content={{
                  title: 'Enchanted Golden Apple',
                  rarity: 'epic',
                  enchantments: ['Absorption IV (2:00)', 'Regeneration II (0:20)'],
                  stats: ['Fire Resistance I'],
                }}
              >
                <OreButton size="sm" tone="gold" iconLeft={<OreIcon name="minecoin" size={14} />}>
                  Hover · Cursor Follow
                </OreButton>
              </OreTooltip>
            </OreStack>

            <OreGrid columns="auto-fill" minColumnWidth={230} gap={12}>
              {RARITY_DEMOS.map((item, idx) => (
                <OreSurface key={item.rarity} variant="well" padding="md" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ fontSize: 11, color: 'var(--ore-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
                    {idx % 2 === 0 ? 'variant="ore"' : 'variant="classic"'} · rarity="{item.rarity}"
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

        {/* ROW 4: Navigation Primitives — OreTabs (with Badge & Disabled), OreAccordion, OreBreadcrumb, Embedded OreHeaderBar & OreWindow Variants */}
        <OreGrid columns="auto-fill" minColumnWidth={420} gap={16} style={{ alignItems: 'start' }}>
          <OreWindow title="OreTabs (Badges + Disabled) · OreBreadcrumb · Embedded OreHeaderBar" variant="elevated">
            <OreStack gap={14}>
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginBottom: 6 }}>OreBreadcrumb (Click any node to navigate)</div>
                <OreBreadcrumb
                  items={crumbPath.map((label, idx) => ({
                    label,
                    onClick: idx < crumbPath.length - 1 ? () => setCrumbPath(crumbPath.slice(0, idx + 1)) : undefined,
                  }))}
                />
                {crumbPath.length < 4 && (
                  <OreButton
                    size="xs"
                    tone="ghost"
                    style={{ marginTop: 6 }}
                    onClick={() => setCrumbPath(['Play', 'Realms', 'Aether SMP', 'World Backups'])}
                  >
                    Reset Path
                  </OreButton>
                )}
              </div>

              <OreTabs
                defaultActiveId="inbox"
                items={[
                  {
                    id: 'inbox',
                    label: 'Inbox',
                    icon: <OreIcon name="envelope" size={16} />,
                    badge: <OreBadge tone="primary">3</OreBadge>,
                    content: (
                      <OreSurface variant="well" padding="md">
                        <div style={{ fontSize: 12.5 }}>You have 3 unread Realm invites from friends.</div>
                      </OreSurface>
                    ),
                  },
                  {
                    id: 'invites',
                    label: 'Invites',
                    icon: <OreIcon name="friends" size={16} />,
                    badge: <OreBadge tone="epic">NEW</OreBadge>,
                    content: (
                      <OreSurface variant="well" padding="md">
                        <div style={{ fontSize: 12.5 }}>Alex invited you to join Deep Dark SMP.</div>
                      </OreSurface>
                    ),
                  },
                  {
                    id: 'locked',
                    label: 'Locked Tab',
                    icon: <OreIcon name="lock" size={13} />,
                    disabled: true,
                    content: <div />,
                  },
                ]}
              />

              <OreHeaderBar
                title="Embedded OreHeaderBar"
                subtitle="Compact panel chrome"
                left={<OreIcon name="command-block" size={20} />}
                right={
                  <>
                    <OreBadge tone="primary">LIVE</OreBadge>
                    <OreIconButton size="xs" aria-label="Settings" icon={<OreIcon name="gear" size={12} />} />
                  </>
                }
              />
            </OreStack>
          </OreWindow>

          <OreStack gap={12}>
            <OreAccordion
              title="OreAccordion — Default Open Section"
              subtitle="Collapsible Bedrock settings drawer"
              icon={<OreIcon name="wrench" size={18} />}
              defaultOpen
            >
              <OreStack gap={10}>
                <OreSwitch fullWidth defaultChecked label="Fancy Graphics" description="Transparent leaves & cloud depth" />
                <OreSwitch fullWidth defaultChecked label="Smooth Lighting" description="Soft ambient block occlusion" />
              </OreStack>
            </OreAccordion>

            <OreAccordion
              title="OreAccordion — Resource Pack Order"
              subtitle="Click header to expand"
              icon={<OreIcon name="shulker-box" size={18} />}
            >
              <OreToolbar>
                <OreBadge tone="primary">#1 OreUI Core</OreBadge>
                <OreBadge tone="accent">#2 Classic SFX</OreBadge>
                <OreButton size="xs" tone="neutral">Reorder</OreButton>
              </OreToolbar>
            </OreAccordion>

            <OreWindow
              title="OreWindow with Header Actions, Close & Footer"
              subtitle='variant="window" · complete chrome'
              icon={<OreIcon name="overworld" size={18} />}
              headerRight={<OreBadge tone="warning">DRAFT</OreBadge>}
              onClose={() => toast.push({ variant: 'recipe', title: 'Close clicked!', iconSrc: ORE_ITEM_SPRITE_ASSETS['torch'] })}
              footer={
                <>
                  <OreButton size="sm" tone="neutral">Discard</OreButton>
                  <OreButton size="sm" tone="primary">Apply Changes</OreButton>
                </>
              }
            >
              <div style={{ fontSize: 12.5, color: 'var(--ore-muted)' }}>
                OreWindow composes header chrome, body padding, optional close icon button, and right-aligned footer bar.
              </div>
            </OreWindow>
          </OreStack>
        </OreGrid>
      </OreStack>

      {/* Modal 1: World Backup Export */}
      <OreModal
        open={modalKind === 'export'}
        onClose={() => setModalKind('none')}
        title="World Settings Backup"
        subtitle="OreModal composed from OreWindow + OreBanner + OreSwitch"
        icon={<OreIcon name="chest" size={20} />}
        footer={
          <>
            <OreButton tone="neutral" onClick={() => setModalKind('none')}>Cancel</OreButton>
            <OreButton
              tone="primary"
              onClick={() => {
                setModalKind('none');
                toast.push({ variant: 'goal', eyebrow: 'BACKUP SAVED', title: 'Aether Peaks.mcworld', iconSrc: ORE_ITEM_SPRITE_ASSETS['oak-chest'] });
              }}
            >
              Export World
            </OreButton>
          </>
        }
      >
        <OreStack gap={12}>
          <OreBanner tone="info">Creates a clean snapshot of terrain chunks, player inventory, and behavior packs.</OreBanner>
          <OreSwitch fullWidth defaultChecked label="Include Resource Packs" />
          <OreSwitch fullWidth label="Compress NBT Regions" />
        </OreStack>
      </OreModal>

      {/* Modal 2: Destructive Delete Confirmation */}
      <OreModal
        open={modalKind === 'danger'}
        onClose={() => { setModalKind('none'); setDeleteConfirm(''); }}
        title="Delete World Permanently?"
        subtitle="Destructive confirmation modal pattern"
        icon={<OreIcon name="warning" size={18} />}
        maxWidth={440}
        footer={
          <>
            <OreButton tone="neutral" onClick={() => { setModalKind('none'); setDeleteConfirm(''); }}>Keep World</OreButton>
            <OreButton
              tone="danger"
              disabled={deleteConfirm.toUpperCase() !== 'DELETE'}
              onClick={() => {
                setModalKind('none');
                setDeleteConfirm('');
                toast.push({ variant: 'challenge', eyebrow: 'WORLD WIPED', title: 'Bastion Raid deleted', iconSrc: ORE_ITEM_SPRITE_ASSETS['tnt'] });
              }}
            >
              Delete Forever
            </OreButton>
          </>
        }
      >
        <OreStack gap={12}>
          <OreBanner tone="danger">
            All 214.1 MB of chunks, structures, and player inventories will be erased permanently.
          </OreBanner>
          <OreInput
            label='Type "DELETE" to confirm'
            placeholder="DELETE"
            value={deleteConfirm}
            onChange={(e) => setDeleteConfirm(e.target.value)}
          />
        </OreStack>
      </OreModal>

      {/* Modal 3: Compact Quick Dimension Picker */}
      <OreModal
        open={modalKind === 'quick'}
        onClose={() => setModalKind('none')}
        title="Quick Teleport Destination"
        icon={<OreIcon name="nether-portal" size={20} />}
        maxWidth={400}
      >
        <OreGrid columns={2} gap={10}>
          <OreTileButton
            icon={<OreIcon name="overworld" size={24} />}
            title="Overworld Spawn"
            subtitle="0, 64, 0"
            tone="primary"
            onClick={() => {
              setModalKind('none');
              toast.push({ variant: 'task', title: 'Teleported to Spawn', iconSrc: ORE_ITEM_SPRITE_ASSETS['compass'] });
            }}
          />
          <OreTileButton
            icon={<OreIcon name="nether-portal" size={24} />}
            title="Nether Hub"
            subtitle="-120, 128, 45"
            tone="realms"
            onClick={() => {
              setModalKind('none');
              toast.push({ variant: 'goal', title: 'Entered Nether Hub', iconSrc: ORE_ITEM_SPRITE_ASSETS['ender-pearl'] });
            }}
          />
        </OreGrid>
      </OreModal>
    </OreSurface>
  );
}
