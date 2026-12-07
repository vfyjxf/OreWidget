import React, { useState } from 'react';
import {
  OreBackground,
  OreBadge,
  OreBanner,
  OreButton,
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
import { FeedbackAndNavTab } from './tabs/FeedbackAndNavTab';
import { InventoryAndHudTab } from './tabs/InventoryAndHudTab';
import { CompositionsTab } from './tabs/CompositionsTab';
import { IconsAndAssetsTab } from './tabs/IconsAndAssetsTab';

function ShowcaseContent() {
  const { themeId, setTheme, hoverStyle, setHoverStyle, fontMode, setFontMode } = useOreTheme();
  const sound = useOreSound();
  const toast = useOreToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [worldName, setWorldName] = useState('Aether Peaks Survival');

  return (
    <div style={{ minHeight: '100vh', background: 'var(--ore-bg-page)', color: 'var(--ore-ink)' }}>
      {/* Top Sticky OreUI Chrome Header */}
      <div style={{ position: 'sticky', top: 0, zIndex: 40 }}>
        <OreHeaderBar
          title="OreWidget · @ore-widget/react"
          subtitle="Game-Authentic Minecraft Bedrock OreUI Component Library · All 46 Components & Compositions"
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
                    item: 'diamond',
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
                <OreBadge tone="accent">46 Components</OreBadge>
                <OreBadge tone="neutral">Dark + Light Themes</OreBadge>
                <OreBadge tone="epic">H1–H4 Hover Modes</OreBadge>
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
                    item: 'grass-block',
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
          defaultActiveId="base"
          items={[
            {
              id: 'base',
              label: 'Base & Buttons',
              icon: <OreIcon name="command-block" size={20} />,
              content: <BaseAndButtonsTab onOpenModal={() => setModalOpen(true)} />,
            },
            {
              id: 'controls',
              label: 'Controls & Forms',
              icon: <OreIcon name="wrench" size={20} />,
              content: <ControlsAndFormsTab />,
            },
            {
              id: 'feedback',
              label: 'Feedback & Nav',
              icon: <OreIcon name="pixel-bell" size={20} />,
              content: <FeedbackAndNavTab />,
            },
            {
              id: 'inventory',
              label: 'Inventory & HUD',
              icon: <OreIcon name="chest" size={20} />,
              content: <InventoryAndHudTab />,
            },
            {
              id: 'compositions',
              label: 'Compositions',
              icon: <OreIcon name="overworld" size={20} />,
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
              icon: <OreIcon name="enchanted-book" size={20} />,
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
                  item: 'oak-chest',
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
