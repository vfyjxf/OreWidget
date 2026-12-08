import React, { useState } from 'react';
import { OreIcon } from '../../icons';
import { OreIconButton } from '../Button/OreButton';
import { OreDrawer } from '../Overlay/OreOverlaysExtra';
import { OreHeaderBar } from './OreNavigation';
import type { OreHeaderBarProps } from './OreNavigation';
import { OreSidebar } from './OreNavigationExtra';
import type { OreSidebarGroup, OreSidebarProps } from './OreNavigationExtra';

export interface OreAppShellProps {
  /** Navigation groups rendered inside OreSidebar (desktop) and OreDrawer (mobile) */
  sidebarGroups: OreSidebarGroup[];
  activeId: string;
  onSelect: (id: string) => void;
  sidebarHeader?: React.ReactNode;
  sidebarCollapsedHeader?: React.ReactNode;
  sidebarFooter?: React.ReactNode;
  sidebarWidth?: number;
  sidebarCollapsedWidth?: number;
  sidebarIconSize?: number;
  sidebarAccentTone?: OreSidebarProps['accentTone'];
  defaultExpandedIds?: string[];
  /** Controlled collapsed state for desktop sidebar */
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Top sticky OreHeaderBar configuration */
  headerTitle: string;
  headerSubtitle?: string;
  headerLeft?: React.ReactNode;
  headerRight?: React.ReactNode;
  headerProps?: Partial<Omit<OreHeaderBarProps, 'title' | 'subtitle' | 'left' | 'right'>>;
  /** Mobile navigation drawer title */
  mobileDrawerTitle?: string;
  mobileDrawerWidth?: number;
  /** Shared top bar / collapsed sidebar header height in px (default 60) */
  topbarHeight?: number;
  /** Show built-in collapse/mobile menu toggle button in top bar left slot (default true) */
  showSidebarToggle?: boolean;
  className?: string;
  mainClassName?: string;
  children: React.ReactNode;
}

/**
 * Full-viewport OreUI application shell combining a docked collapsible OreSidebar,
 * a pixel-aligned sticky OreHeaderBar, and an automatic mobile OreDrawer.
 */
export function OreAppShell({
  sidebarGroups,
  activeId,
  onSelect,
  sidebarHeader,
  sidebarCollapsedHeader,
  sidebarFooter,
  sidebarWidth = 248,
  sidebarCollapsedWidth = 64,
  sidebarIconSize,
  sidebarAccentTone = 'primary',
  defaultExpandedIds,
  collapsed: controlledCollapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  headerTitle,
  headerSubtitle,
  headerLeft,
  headerRight,
  headerProps,
  mobileDrawerTitle = 'Navigation',
  mobileDrawerWidth = 280,
  topbarHeight = 60,
  showSidebarToggle = true,
  className,
  mainClassName,
  children,
}: OreAppShellProps) {
  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isCollapsed = controlledCollapsed !== undefined ? controlledCollapsed : internalCollapsed;
  const setCollapsed = (next: boolean) => {
    if (controlledCollapsed === undefined) setInternalCollapsed(next);
    onCollapsedChange?.(next);
  };

  const resolvedSidebarHeader =
    isCollapsed && sidebarCollapsedHeader !== undefined ? sidebarCollapsedHeader : sidebarHeader;

  return (
    <div
      className={`ore-app-shell${className ? ` ${className}` : ''}`}
      style={{ '--ore-topbar-height': `${topbarHeight}px` } as React.CSSProperties}
    >
      <div className="ore-app-shell__sidebar">
        <OreSidebar
          docked
          groups={sidebarGroups}
          activeId={activeId}
          onSelect={onSelect}
          header={resolvedSidebarHeader}
          footer={sidebarFooter}
          width={sidebarWidth}
          collapsedWidth={sidebarCollapsedWidth}
          collapsed={isCollapsed}
          headerHeight={topbarHeight}
          iconSize={sidebarIconSize}
          accentTone={sidebarAccentTone}
          defaultExpandedIds={defaultExpandedIds}
        />
      </div>

      <div className="ore-app-shell__workspace">
        <div className="ore-app-shell__topbar">
          <OreHeaderBar
            {...headerProps}
            docked
            height={topbarHeight}
            title={headerTitle}
            subtitle={headerSubtitle}
            left={
              <div className="ore-app-shell__topbar-left">
                {showSidebarToggle && (
                  <>
                    <OreIconButton
                      size="sm"
                      tone="neutral"
                      className="ore-app-shell__desktop-toggle"
                      aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                      icon={<OreIcon name={isCollapsed ? 'chevron-right' : 'chevron-left'} size={12} />}
                      onClick={() => setCollapsed(!isCollapsed)}
                    />
                    <OreIconButton
                      size="sm"
                      tone="neutral"
                      className="ore-app-shell__mobile-toggle"
                      aria-label="Open navigation"
                      icon={<OreIcon name="menu" size={14} />}
                      onClick={() => setMobileOpen(true)}
                    />
                  </>
                )}
                {headerLeft}
              </div>
            }
            right={headerRight}
          />
        </div>

        <main className={`ore-app-shell__main${mainClassName ? ` ${mainClassName}` : ''}`}>{children}</main>
      </div>

      <OreDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        title={mobileDrawerTitle}
        side="left"
        width={mobileDrawerWidth}
      >
        <div className="ore-app-shell__mobile-nav">
          <OreSidebar
            groups={sidebarGroups}
            activeId={activeId}
            onSelect={(id) => {
              onSelect(id);
              setMobileOpen(false);
            }}
            header={sidebarHeader}
            footer={sidebarFooter}
            width={mobileDrawerWidth - 32}
            iconSize={sidebarIconSize}
            accentTone={sidebarAccentTone}
            defaultExpandedIds={defaultExpandedIds}
          />
        </div>
      </OreDrawer>
    </div>
  );
}
