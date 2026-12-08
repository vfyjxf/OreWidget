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
  OreMotionMode,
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
  OreFocusBrackets,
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
  OreFocusBracketsProps,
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

// Pixel UI Icons (Official Mojang OreUI + Bedrock UI + HUD + Bespoke)
export { ORE_BESPOKE_ICONS, ORE_PIXEL_ICON_ASSETS, OreIcon } from './icons';
export type {
  OreBespokePixelIconName,
  OreGlyphIconName,
  OreIconName,
  OreIconProps,
  OrePixelIconAssetName,
} from './icons';

// L2: Atomic OreUI Controls & Navigation
export {
  OreButton,
  OreIconButton,
  OreSegmentedControl,
  OreSplitButton,
  OreTileButton,
} from './components/Button/OreButton';
export type {
  OreButtonProps,
  OreIconButtonProps,
  OreSegmentOption,
  OreSegmentedControlProps,
  OreSplitAction,
  OreSplitButtonProps,
  OreTileButtonProps,
} from './components/Button/OreButton';

export { OreSwitch } from './components/Form/OreSwitch';
export type {
  OreSwitchProps,
  OreSwitchShape,
  OreSwitchSize,
  OreSwitchVariant,
} from './components/Form/OreSwitch';

export {
  MINECRAFT_DYE_SWATCHES,
  OreColorPicker,
  OreCommandInput,
  OreDropzone,
  OreFieldset,
  OreFormRow,
  OreKeybindInput,
  OreMultiSelect,
  OreNumberInput,
  OreRating,
  OreTagInput,
  clampAndRoundOreNumber,
  formatOreNumericDraft,
} from './components/Form/OreAdvancedForms';
export type {
  OreColorPickerProps,
  OreCommandInputProps,
  OreDropzoneProps,
  OreFieldsetProps,
  OreFormRowProps,
  OreKeybindInputProps,
  OreMultiSelectOption,
  OreMultiSelectProps,
  OreNumberInputBaseProps,
  OreNumberInputComponent,
  OreNumberInputNullableProps,
  OreNumberInputProps,
  OreNumberInputStrictProps,
  OreRatingProps,
  OreTagInputProps,
} from './components/Form/OreAdvancedForms';

export {
  OreCheckbox,
  OreCounterStepper,
  OreInput,
  OreRadioGroup,
  OreRangeSlider,
  OreSelect,
  OreSlider,
  OreTextarea,
} from './components/Form/OreFormControls';
export type {
  OreCheckboxProps,
  OreCounterStepperProps,
  OreInputProps,
  OreRadioGroupProps,
  OreRadioOption,
  OreRangeSliderProps,
  OreSelectOption,
  OreSelectProps,
  OreSliderProps,
  OreSliderSize,
  OreSliderTone,
  OreSliderVariant,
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

export {
  OreFilterChips,
  OrePagination,
  OreSidebar,
  OreStepper,
} from './components/Navigation/OreNavigationExtra';
export type {
  OreFilterChipOption,
  OreFilterChipsProps,
  OrePaginationProps,
  OreSidebarGroup,
  OreSidebarItem,
  OreSidebarProps,
  OreStepItem,
  OreStepperProps,
} from './components/Navigation/OreNavigationExtra';

export { OreAppShell } from './components/Navigation/OreAppShell';
export type { OreAppShellProps } from './components/Navigation/OreAppShell';

export {
  OreAvatar,
  OreAvatarGroup,
  OreCodeBlock,
  OreEmptyState,
  OreKeyValueList,
  OreSkeleton,
  OreStatCard,
  OreTable,
  OreTimeline,
  OreTreeView,
} from './components/Data/OreDataDisplay';
export type {
  OreAvatarGroupProps,
  OreAvatarProps,
  OreAvatarStatus,
  OreCodeBlockProps,
  OreEmptyStateProps,
  OreKeyValueItem,
  OreKeyValueListProps,
  OreSkeletonProps,
  OreStatCardProps,
  OreTableColumn,
  OreTableProps,
  OreTimelineItem,
  OreTreeNode,
  OreTreeViewProps,
} from './components/Data/OreDataDisplay';

export { OreMetricValue } from './components/Data/OreMetricValue';
export type { OreMetricTone, OreMetricValueProps } from './components/Data/OreMetricValue';

export { OreTopologyCanvas } from './components/Data/OreTopologyCanvas';
export type { OreTopologyCanvasLabels, OreTopologyCanvasProps } from './components/Data/OreTopologyCanvas';
export {
  DEFAULT_TOPOLOGY_H_GAP,
  DEFAULT_TOPOLOGY_NODE_HEIGHT,
  DEFAULT_TOPOLOGY_NODE_WIDTH,
  DEFAULT_TOPOLOGY_PADDING,
  DEFAULT_TOPOLOGY_V_GAP,
  layoutTopologyTree,
} from './components/Data/topologyLayout';
export type {
  OreTopologyLayout,
  OreTopologyLayoutEdge,
  OreTopologyLayoutJunction,
  OreTopologyLayoutNode,
  OreTopologyLayoutOptions,
  OreTopologyNodeBase,
} from './components/Data/topologyLayout';

export { OreBadge, OreBanner, OreKbd, OreSpinner, OreWindow } from './components/Feedback/OreFeedback';
export type {
  OreBadgeProps,
  OreBadgeTone,
  OreBannerProps,
  OreBannerTone,
  OreKbdProps,
  OreWindowProps,
} from './components/Feedback/OreFeedback';

// L3: Game Modules & Overlays
export { OreItemTile } from './components/Game/OreItemTile';
export type { OreItemTileProps, OreItemTileTier } from './components/Game/OreItemTile';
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
export type {
  OreModalProps,
  OreToastOptions,
  OreToastSurface,
  OreToastVariant,
} from './components/Overlay/OreOverlay';

export {
  OreCommandPalette,
  OreConfirmDialog,
  OreDrawer,
  OreDropdownMenu,
  OrePopover,
} from './components/Overlay/OreOverlaysExtra';
export type {
  OreCommandPaletteItem,
  OreCommandPaletteProps,
  OreConfirmDialogProps,
  OreDrawerProps,
  OreDropdownMenuProps,
  OreMenuEntry,
  OrePopoverProps,
} from './components/Overlay/OreOverlaysExtra';

export {
  OreChatBox,
  OreCraftingGrid,
  OreScoreboard,
  OreServerCard,
} from './components/Game/OreGameModulesExtra';
export type {
  OreChatBoxProps,
  OreChatMessage,
  OreCraftingGridProps,
  OreCraftingIngredient,
  OreCraftingRecipe,
  OreScoreboardEntry,
  OreScoreboardProps,
  OreServerCardProps,
} from './components/Game/OreGameModulesExtra';
