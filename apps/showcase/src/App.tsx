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
  OreKbd,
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
import { I18nProvider, useI18n } from './i18n';

function ShowcaseContent() {
  const { themeId, setTheme, hoverStyle, setHoverStyle, fontMode, setFontMode, motion, setMotion } = useOreTheme();
  const { locale, setLocale, bi } = useI18n();
  const sound = useOreSound();
  const toast = useOreToast();

  const [activeTab, setActiveTab] = useState('base');
  const [modalOpen, setModalOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [worldName, setWorldName] = useState('Survival World');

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
      <div style={{ position: 'sticky', top: 0, zIndex: 40 }}>
        <OreHeaderBar
          title="OreWidget"
          subtitle={bi('Minecraft OreUI 组件库', 'Minecraft OreUI Components')}
          left={<OreIcon name="chest" size={24} />}
          right={
            <>
              <OreSegmentedControl
                aria-label={bi('语言', 'Language')}
                value={locale}
                onChange={setLocale}
                activeTone="gold"
                options={[
                  { value: 'zh', label: '中文' },
                  { value: 'en', label: 'EN' },
                ]}
              />
              <OreSegmentedControl
                aria-label={bi('主题', 'Theme')}
                value={themeId as 'ore-dark' | 'ore-light'}
                onChange={(v) => setTheme(v)}
                options={[
                  { value: 'ore-dark', label: bi('暗色', 'Dark'), icon: <OreIcon name="sunset" size={16} /> },
                  { value: 'ore-light', label: bi('亮色', 'Light'), icon: <OreIcon name="sun" size={16} /> },
                ]}
              />
              <OreSegmentedControl
                aria-label={bi('悬停样式', 'Hover Style')}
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
                aria-label={bi('动效', 'Motion')}
                value={motion}
                onChange={(v) => setMotion(v)}
                activeTone="realms"
                options={[
                  { value: 'smooth', label: bi('平滑', 'Smooth') },
                  { value: 'pixel', label: bi('像素', 'Pixel') },
                ]}
              />
              <OreButton
                size="sm"
                tone="neutral"
                iconLeft={<OreIcon name="ui-search" size={14} />}
                onClick={() => setPaletteOpen(true)}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <span>{bi('检索', 'Search')}</span>
                  <OreKbd size="xs">Ctrl+K</OreKbd>
                </span>
              </OreButton>
              <OreButton
                size="sm"
                tone="neutral"
                onClick={() => setFontMode(fontMode === 'ui' ? 'pixel' : 'ui')}
              >
                {fontMode === 'pixel' ? bi('像素字体', 'Pixel Font') : bi('常规字体', 'UI Font')}
              </OreButton>
              <OreIconButton
                size="sm"
                tone="neutral"
                led={sound.enabled}
                aria-label={sound.enabled ? bi('关闭音效', 'Mute') : bi('开启音效', 'Sound')}
                icon={<OreIcon name={sound.enabled ? 'volume-on' : 'volume-off'} size={14} />}
                onClick={() => sound.setEnabled(!sound.enabled)}
              />
            </>
          }
        />
      </div>

      <OreBackground pattern="panorama" dim={0.35} vignette>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: '24px 20px' }}>
          <OreStack direction="row" justify="space-between" align="center" wrap gap={16}>
            <div style={{ maxWidth: 640 }}>
              <OreStack direction="row" gap={8} wrap style={{ marginBottom: 10 }}>
                <OreBadge tone="primary">OreUI</OreBadge>
                <OreBadge tone="accent">{bi('68 个组件', '68 Components')}</OreBadge>
                <OreBadge tone="neutral">{themeId === 'ore-dark' ? bi('暗色主题', 'Dark') : bi('亮色主题', 'Light')}</OreBadge>
                <OreBadge tone="warning">{motion === 'smooth' ? bi('平滑动效', 'Smooth') : bi('像素动效', 'Pixel')}</OreBadge>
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
                OreWidget
              </h1>
              <p
                style={{
                  margin: '8px 0 0',
                  fontSize: 13.5,
                  color: '#E8EDF5',
                  textShadow: '0 1px 0 rgba(0,0,0,0.6)',
                }}
              >
                {bi(
                  '基于 React 与 TypeScript 的 Minecraft Bedrock OreUI 组件库示例。',
                  'Minecraft Bedrock OreUI component library for React & TypeScript.'
                )}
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
                    eyebrow: bi('已载入世界', 'World Loaded'),
                    title: worldName,
                    description: bi('主世界 · 生存模式', 'Overworld · Survival'),
                    iconSrc: ORE_ITEM_SPRITE_ASSETS['grass-block'],
                  })
                }
              >
                {bi('进入世界', 'Play World')}
              </OreButton>
              <OreButton tone="stone" size="lg" onClick={() => setModalOpen(true)}>
                {bi('打开弹窗', 'Open Dialog')}
              </OreButton>
            </OreStack>
          </OreStack>
        </div>
      </OreBackground>

      <main style={{ maxWidth: 1180, margin: '0 auto', padding: '20px 20px 56px' }}>
        <OreTabs
          activeId={activeTab}
          onChange={setActiveTab}
          items={[
            {
              id: 'base',
              label: bi('基础与按钮', 'Base & Buttons'),
              icon: <OreIcon name="command-block" size={18} />,
              content: <BaseAndButtonsTab onOpenModal={() => setModalOpen(true)} />,
            },
            {
              id: 'controls',
              label: bi('表单控件', 'Forms'),
              icon: <OreIcon name="wrench" size={18} />,
              content: <ControlsAndFormsTab />,
            },
            {
              id: 'data',
              label: bi('数据与侧栏', 'Data & Sidebar'),
              icon: <OreIcon name="ui-storage" size={18} />,
              content: <DataAndMenusTab onOpenPalette={() => setPaletteOpen(true)} />,
            },
            {
              id: 'feedback',
              label: bi('反馈与导航', 'Feedback & Nav'),
              icon: <OreIcon name="ui-bell" size={18} />,
              content: <FeedbackAndNavTab />,
            },
            {
              id: 'inventory',
              label: bi('背包与 HUD', 'Inventory & HUD'),
              icon: <OreIcon name="chest" size={18} />,
              content: <InventoryAndHudTab />,
            },
            {
              id: 'compositions',
              label: bi('界面示例', 'Compositions'),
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
              label: bi('图标与贴图', 'Icons & Assets'),
              icon: <OreIcon name="enchanted-book" size={18} />,
              content: <IconsAndAssetsTab />,
            },
          ]}
        />
      </main>

      <OreModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={bi('世界备份', 'World Backup')}
        icon={<OreIcon name="chest" size={20} />}
        footer={
          <>
            <OreButton tone="neutral" onClick={() => setModalOpen(false)}>
              {bi('取消', 'Cancel')}
            </OreButton>
            <OreButton
              tone="primary"
              onClick={() => {
                setModalOpen(false);
                toast.push({
                  variant: 'goal',
                  eyebrow: bi('备份完成', 'Backup Saved'),
                  title: worldName,
                  description: bi('已导出 .mcworld 文件', 'Exported .mcworld snapshot'),
                  iconSrc: ORE_ITEM_SPRITE_ASSETS['oak-chest'],
                });
              }}
            >
              {bi('导出存档', 'Export')}
            </OreButton>
          </>
        }
      >
        <OreStack gap={12}>
          <OreBanner tone="info">
            {bi('导出包含区块、背包与资源包配置。', 'Exports chunks, inventory, and pack settings.')}
          </OreBanner>
          <OreSwitch fullWidth defaultChecked label={bi('包含资源包', 'Include Resource Packs')} />
          <OreSwitch fullWidth label={bi('压缩区块数据', 'Compress Region Data')} />
        </OreStack>
      </OreModal>

      <OreCommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        placeholder={bi('搜索页面或操作...', 'Search pages or actions...')}
        emptyText={bi('未找到匹配命令', 'No matching commands found.')}
        items={[
          {
            id: 'nav-data',
            label: bi('前往：数据与侧栏', 'Go to: Data & Sidebar'),
            group: bi('导航', 'Navigate'),
            icon: <OreIcon name="ui-storage" size={16} />,
            onSelect: () => setActiveTab('data'),
          },
          {
            id: 'nav-inv',
            label: bi('前往：背包与 HUD', 'Go to: Inventory & HUD'),
            group: bi('导航', 'Navigate'),
            icon: <OreIcon name="chest" size={16} />,
            onSelect: () => setActiveTab('inventory'),
          },
          {
            id: 'toggle-lang',
            label: locale === 'zh' ? 'Switch Language to English' : '切换语言为中文',
            group: bi('偏好', 'Preferences'),
            icon: <OreIcon name="language" size={16} />,
            shortcut: 'L',
            onSelect: () => setLocale(locale === 'zh' ? 'en' : 'zh'),
          },
          {
            id: 'toggle-theme',
            label: themeId === 'ore-dark' ? bi('切换至亮色主题', 'Switch to Light Theme') : bi('切换至暗色主题', 'Switch to Dark Theme'),
            group: bi('偏好', 'Preferences'),
            icon: <OreIcon name={themeId === 'ore-dark' ? 'sun' : 'sunset'} size={16} />,
            shortcut: 'T',
            onSelect: () => setTheme(themeId === 'ore-dark' ? 'ore-light' : 'ore-dark'),
          },
          {
            id: 'toggle-motion',
            label: motion === 'smooth' ? bi('切换至像素动效', 'Switch to Pixel Motion') : bi('切换至平滑动效', 'Switch to Smooth Motion'),
            group: bi('偏好', 'Preferences'),
            icon: <OreIcon name="ui-trending" size={16} />,
            shortcut: 'M',
            onSelect: () => setMotion(motion === 'pixel' ? 'smooth' : 'pixel'),
          },
          {
            id: 'push-toast',
            label: bi('触发成就提示', 'Trigger Toast'),
            group: bi('操作', 'Actions'),
            icon: <OreIcon name="challenge" size={16} />,
            onSelect: () =>
              toast.push({
                variant: 'challenge',
                eyebrow: bi('挑战完成', 'Challenge Complete'),
                title: bi('残骸覆身', 'Cover Me in Debris'),
                iconSrc: ORE_ITEM_SPRITE_ASSETS['netherite-pickaxe'],
              }),
          },
          {
            id: 'open-backup',
            label: bi('打开备份弹窗', 'Open Backup Dialog'),
            group: bi('操作', 'Actions'),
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
    <I18nProvider defaultLocale="zh">
      <OreSoundProvider defaultEnabled={false}>
        <OreThemeProvider defaultTheme="ore-dark" defaultHoverStyle="lift" defaultMotion="smooth">
          <OreToastProvider>
            <ShowcaseContent />
          </OreToastProvider>
        </OreThemeProvider>
      </OreSoundProvider>
    </I18nProvider>
  );
}
