import React, { useEffect, useState } from 'react';
import {
  OreBackground,
  OreBadge,
  OreBanner,
  OreButton,
  OreCommandPalette,
  OreHeaderBar,
  OreIcon,
  OreIconButton,
  OreModal,
  OreSegmentedControl,
  OreSoundProvider,
  OreStack,
  OreSwitch,
  OreTabs,
  OreThemeProvider,
  OreToastProvider,
  useOreSound,
  useOreTheme,
  useOreToast,
} from '@ore-widget/react';
import { BaseAndButtonsTab } from './tabs/BaseAndButtonsTab';
import { ControlsAndFormsTab } from './tabs/ControlsAndFormsTab';
import { DataAndMenusTab } from './tabs/DataAndMenusTab';
import { FeedbackAndNavTab } from './tabs/FeedbackAndNavTab';
import { InventoryAndHudTab } from './tabs/InventoryAndHudTab';
import { CompositionsTab } from './tabs/CompositionsTab';
import { IconsAndAssetsTab } from './tabs/IconsAndAssetsTab';
import { ORE_ITEM_SPRITE_ASSETS } from './components/OreItemSprite';

function ShowcaseContent() {
  const { themeId, setTheme, hoverStyle, setHoverStyle, fontMode, setFontMode, motion, setMotion } = useOreTheme();
  const sound = useOreSound();
  const toast = useOreToast();

  const [activeTab, setActiveTab] = useState('base');
  const [modalOpen, setModalOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [worldName, setWorldName] = useState('Aether Peaks Survival');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--ore-bg-page)', color: 'var(--ore-ink)' }}>
      {/* Top Sticky OreUI Chrome Header */}
      <div style={{ position: 'sticky', top: 0, zIndex: 40 }}>
        <OreHeaderBar
          title="OreWidget"
          subtitle="Bedrock OreUI · 68 Components"
          left={<OreIcon name="chest" size={24} />}
          right={
            <>
              <OreSegmentedControl
                aria-label="Theme Mode"
                value={themeId as 'ore-dark' | 'ore-light'}
                onChange={(v) => setTheme(v)}
                options={[
                  { value: 'ore-dark', label: 'Dark', icon: <OreIcon name="sunset" size={16} /> },
                  { value: 'ore-light', label: 'Light', icon: <OreIcon name="sun" size={16} /> },
                ]}
              />
              <OreSegmentedControl
                aria-label="Hover Style"
                value={hoverStyle}
                onChange={(v) => setHoverStyle(v)}
                activeTone="accent"
                options={[
                  { value: 'lift', label: 'H1' },
                  { value: 'contour', label: 'H2' },
                  { value: 'thumb', label: 'H3' },
                  { value: 'semantic', label: 'H4' },
                ]}
              />
              <OreSegmentedControl
                aria-label="Motion Style"
                value={motion}
                onChange={(v) => setMotion(v)}
                activeTone="realms"
                options={[
                  { value: 'pixel', label: 'Pixel' },
                  { value: 'smooth', label: 'Smooth' },
                ]}
              />
              <OreButton
                size="sm"
                tone="neutral"
                iconLeft={<OreIcon name="ui-search" size={14} />}
                onClick={() => setPaletteOpen(true)}
              >
                ⌘K
              </OreButton>
              <OreButton
                size="sm"
                tone="neutral"
                onClick={() => setFontMode(fontMode === 'ui' ? 'pixel' : 'ui')}
              >
                {fontMode === 'pixel' ? 'Pixel Font' : 'Clean UI'}
              </OreButton>
              <OreIconButton
                size="sm"
                tone="neutral"
                led={sound.enabled}
                aria-label={sound.enabled ? 'Mute UI Sounds' : 'Enable UI Sounds'}
                icon={<OreIcon name={sound.enabled ? 'volume-on' : 'volume-off'} size={14} />}
                onClick={() => sound.setEnabled(!sound.enabled)}
              />
              <OreButton
                size="sm"
                tone="primary"
                iconLeft={<OreIcon name="sparkle" size={14} />}
                onClick={() =>
                  toast.push({
                    variant: 'task',
                    title: 'Diamonds!',
                    iconSrc: ORE_ITEM_SPRITE_ASSETS['diamond'],
                  })
                }
              >
                Advancement
              </OreButton>
            </>
          }
        />
      </div>

      {/* Hero Panorama Banner */}
      <OreBackground pattern="panorama" dim={0.35} vignette>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '26px 20px' }}>
          <OreStack direction="row" justify="space-between" align="center" wrap gap={16}>
            <div style={{ maxWidth: 650 }}>
              <OreStack direction="row" gap={8} wrap style={{ marginBottom: 10 }}>
                <OreBadge tone="primary">Bedrock OreUI</OreBadge>
                <OreBadge tone="accent">68 Components</OreBadge>
                <OreBadge tone="neutral">Dark + Light Themes</OreBadge>
                <OreBadge tone="epic">H1–H4 Hover Modes</OreBadge>
                <OreBadge tone="warning">Motion: {motion === 'smooth' ? 'Smooth' : 'Pixel'}</OreBadge>
              </OreStack>
              <h1
                style={{
                  margin: 0,
                  fontSize: 28,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  textShadow: '0 2px 0 rgba(0,0,0,0.65)',
                }}
              >
                OreWidget Component Library
              </h1>
              <p
                style={{
                  margin: '8px 0 0',
                  fontSize: 13.5,
                  color: '#E8EDF5',
                  textShadow: '0 1px 0 rgba(0,0,0,0.6)',
                }}
              >
                完整展示 L1 原子原语、按钮、全系表单控件、反馈与浮层、背包 HUD、实装界面组合与官方像素资源库，支持自由组合扩展。
              </p>
            </div>

            <OreStack direction="row" gap={10} wrap>
              <OreButton
                tone="primary"
                size="hero"
                iconLeft={<OreIcon name="play" size={16} />}
                onClick={() =>
                  toast.push({
                    variant: 'task',
                    eyebrow: 'WORLD LOADED',
                    title: worldName,
                    description: 'Spawned in Overworld · Survival',
                    iconSrc: ORE_ITEM_SPRITE_ASSETS['grass-block'],
                  })
                }
              >
                PLAY WORLD
              </OreButton>
              <OreButton tone="stone" size="lg" onClick={() => setModalOpen(true)}>
                Open Dialog
              </OreButton>
            </OreStack>
          </OreStack>
        </div>
      </OreBackground>

      {/* Main Content 6-Tab Full Gallery */}
      <main style={{ maxWidth: 1180, margin: '0 auto', padding: '20px 20px 56px' }}>
        <OreTabs
          activeId={activeTab}
          onChange={setActiveTab}
          items={[
            {
              id: 'base',
              label: 'Base & Buttons',
              icon: <OreIcon name="command-block" size={18} />,
              content: <BaseAndButtonsTab onOpenModal={() => setModalOpen(true)} />,
            },
            {
              id: 'controls',
              label: 'Forms',
              icon: <OreIcon name="wrench" size={18} />,
              content: <ControlsAndFormsTab />,
            },
            {
              id: 'data',
              label: 'Data & Menus',
              icon: <OreIcon name="ui-storage" size={18} />,
              content: <DataAndMenusTab onOpenPalette={() => setPaletteOpen(true)} />,
            },
            {
              id: 'feedback',
              label: 'Feedback & Nav',
              icon: <OreIcon name="ui-bell" size={18} />,
              content: <FeedbackAndNavTab />,
            },
            {
              id: 'inventory',
              label: 'Inventory & HUD',
              icon: <OreIcon name="chest" size={18} />,
              content: <InventoryAndHudTab />,
            },
            {
              id: 'compositions',
              label: 'Compositions',
              icon: <OreIcon name="overworld" size={18} />,
              content: (
                <CompositionsTab
                  worldName={worldName}
                  onWorldNameChange={setWorldName}
                  onOpenModal={() => setModalOpen(true)}
                />
              ),
            },
            {
              id: 'assets',
              label: 'Icons & Assets',
              icon: <OreIcon name="enchanted-book" size={18} />,
              content: <IconsAndAssetsTab />,
            },
          ]}
        />
      </main>

      {/* Global World Backup Modal */}
      <OreModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="World Settings Backup"
        subtitle="OreModal composed from OreWindow + OreBanner + OreButton"
        icon={<OreIcon name="chest" size={20} />}
        footer={
          <>
            <OreButton tone="neutral" onClick={() => setModalOpen(false)}>
              Cancel
            </OreButton>
            <OreButton
              tone="primary"
              onClick={() => {
                setModalOpen(false);
                toast.push({
                  variant: 'goal',
                  eyebrow: 'BACKUP SAVED',
                  title: worldName,
                  description: 'Exported .mcworld snapshot safely',
                  iconSrc: ORE_ITEM_SPRITE_ASSETS['oak-chest'],
                });
              }}
            >
              Export World
            </OreButton>
          </>
        }
      >
        <OreStack gap={12}>
          <OreBanner tone="info">
            Exporting creates a clean snapshot of your terrain chunks, player inventory, and behavior packs.
          </OreBanner>
          <OreSwitch fullWidth defaultChecked label="Include Resource Packs" />
          <OreSwitch fullWidth label="Compress NBT Regions" />
        </OreStack>
      </OreModal>
      {/* Global Command Palette (⌘K) */}
      <OreCommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        items={[
          {
            id: 'nav-data',
            label: 'Go to Data & Menus',
            description: 'Table, StatCard, TreeView, Drawer, DropdownMenu, Stepper',
            group: 'Navigate',
            icon: <OreIcon name="ui-storage" size={16} />,
            onSelect: () => setActiveTab('data'),
          },
          {
            id: 'nav-inv',
            label: 'Go to Inventory & HUD',
            description: 'Survival Inventory, 3×3 Crafting, Chat, Scoreboard, Servers',
            group: 'Navigate',
            icon: <OreIcon name="chest" size={16} />,
            onSelect: () => setActiveTab('inventory'),
          },
          {
            id: 'toggle-theme',
            label: `Switch to ${themeId === 'ore-dark' ? 'Light' : 'Dark'} Theme`,
            description: 'Toggle between OreUI Dark & OreUI Light presets',
            group: 'Theme',
            icon: <OreIcon name={themeId === 'ore-dark' ? 'sun' : 'sunset'} size={16} />,
            shortcut: 'T',
            onSelect: () => setTheme(themeId === 'ore-dark' ? 'ore-light' : 'ore-dark'),
          },
          {
            id: 'toggle-motion',
            label: `Switch Motion to ${motion === 'pixel' ? 'Modern Smooth' : 'Retro Pixel'}`,
            description: 'Toggle between stepped pixel frames and fluid cubic-bezier spring motion',
            group: 'Motion',
            icon: <OreIcon name="ui-trending" size={16} />,
            shortcut: 'M',
            onSelect: () => setMotion(motion === 'pixel' ? 'smooth' : 'pixel'),
          },
          {
            id: 'push-toast',
            label: 'Trigger Challenge Advancement Toast',
            description: 'Test official 9-slice Minecraft advancement toast',
            group: 'Action',
            icon: <OreIcon name="challenge" size={16} />,
            onSelect: () => toast.push({ variant: 'challenge', title: 'Cover Me in Debris', iconSrc: ORE_ITEM_SPRITE_ASSETS['netherite-pickaxe'] }),
          },
          {
            id: 'open-backup',
            label: 'Open World Backup Dialog',
            group: 'Action',
            icon: <OreIcon name="ui-backup" size={16} />,
            onSelect: () => setModalOpen(true),
          },
        ]}
      />
    </div>
  );
}

export function App() {
  return (
    <OreSoundProvider defaultEnabled={false}>
      <OreThemeProvider defaultTheme="ore-dark" defaultHoverStyle="lift">
        <OreToastProvider>
          <ShowcaseContent />
        </OreToastProvider>
      </OreThemeProvider>
    </OreSoundProvider>
  );
}
