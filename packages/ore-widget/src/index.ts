import './styles/index.css';

// L0: Theme Engine & Web Audio Feedback
export { OreThemeProvider, useOreTheme } from './theme/OreThemeProvider';
export type { OreThemeContextValue, OreThemeProviderProps } from './theme/OreThemeProvider';
export {
  ORE_DARK_THEME,
  ORE_LIGHT_THEME,
  ORE_THEMES,
  ORE_THEME_LIST,
  createOreTheme,
  themeTokensToCssVars,
} from './theme/themes';
export type {
  DeepPartial,
  OreBrickPalette,
  OreBuiltInThemeId,
  OreFontMode,
  OreHoverStyle,
  OreScale,
  OreThemeDefinition,
  OreThemeMode,
  OreThemeTokens,
} from './theme/types';

export { OreSoundProvider, useOreSound } from './audio/OreSoundProvider';
export type { OreSoundContextValue, OreSoundEffect, OreSoundProviderProps } from './audio/OreSoundProvider';

// L1: Fine-Grained Composable Base Primitives
export {
  OreBackground,
  OreBrick,
  OreDivider,
  OreGrid,
  OreJoined,
  OreSlotFrame,
  OreStack,
  OreSurface,
  OreThumb,
  OreTrack,
} from './base';
export type {
  OreBackgroundPattern,
  OreBackgroundProps,
  OreBrickLipSize,
  OreBrickProps,
  OreBrickSize,
  OreBrickTone,
  OreDividerProps,
  OreGridProps,
  OreJoinedProps,
  OrePadding,
  OreSlotFrameProps,
  OreStackProps,
  OreSurfaceProps,
  OreSurfaceVariant,
  OreThumbProps,
  OreTrackProps,
} from './base';

// Pixel Icons & Item Sprites (Official Mojang OreUI + Vanilla Textures)
export { ORE_ITEM_SPRITE_ASSETS, ORE_PIXEL_ICON_ASSETS, OreIcon, OreItemSprite } from './icons';
export type {
  OreGlyphIconName,
  OreIconName,
  OreIconProps,
  OreItemSpriteId,
  OreItemSpriteProps,
  OrePixelIconAssetName,
} from './icons';

// L2: Atomic OreUI Controls & Navigation
export { OreButton, OreIconButton, OreSegmentedControl } from './components/Button/OreButton';
export type {
  OreButtonProps,
  OreIconButtonProps,
  OreSegmentOption,
  OreSegmentedControlProps,
} from './components/Button/OreButton';

export { OreSwitch } from './components/Form/OreSwitch';
export type { OreSwitchProps } from './components/Form/OreSwitch';

export {
  OreCheckbox,
  OreInput,
  OreRadioGroup,
  OreSelect,
  OreSlider,
  OreTextarea,
} from './components/Form/OreFormControls';
export type {
  OreCheckboxProps,
  OreInputProps,
  OreRadioGroupProps,
  OreRadioOption,
  OreSelectOption,
  OreSelectProps,
  OreSliderProps,
  OreTextareaProps,
} from './components/Form/OreFormControls';

export {
  OreAccordion,
  OreBreadcrumb,
  OreHeaderBar,
  OreTabs,
  OreToolbar,
} from './components/Navigation/OreNavigation';
export type {
  OreAccordionProps,
  OreBreadcrumbItem,
  OreHeaderBarProps,
  OreTabItem,
  OreTabsProps,
  OreToolbarProps,
} from './components/Navigation/OreNavigation';

export { OreBadge, OreBanner, OreSpinner, OreWindow } from './components/Feedback/OreFeedback';
export type {
  OreBadgeProps,
  OreBadgeTone,
  OreBannerProps,
  OreBannerTone,
  OreWindowProps,
} from './components/Feedback/OreFeedback';

// L3: Game Modules & Overlays
export { OreItemTooltipCard, OreTooltip, RARITY_COLOR } from './components/Game/OreTooltip';
export type {
  OreItemRarity,
  OreItemTooltipCardProps,
  OreTooltipContent,
  OreTooltipPlacement,
  OreTooltipProps,
  OreTooltipVariant,
} from './components/Game/OreTooltip';

export { OreHotbar, OreInventory, OreSlot } from './components/Game/OreInventory';
export type {
  OreHotbarProps,
  OreInventoryItem,
  OreInventoryProps,
  OreSlotProps,
} from './components/Game/OreInventory';

export { OreHudBars, OreProgressBar, OreWorldCard } from './components/Game/OreHud';
export type {
  OreHudBarsProps,
  OreProgressBarProps,
  OreProgressTone,
  OreWorldCardProps,
} from './components/Game/OreHud';

export { OreModal, OreToastProvider, useOreToast } from './components/Overlay/OreOverlay';
export type { OreModalProps, OreToastOptions, OreToastVariant } from './components/Overlay/OreOverlay';
