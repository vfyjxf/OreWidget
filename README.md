# OreWidget (`@ore-widget/react`)

A **Minecraft Bedrock OreUI** React + TypeScript component library built on a fine-grained, composable **L1 Base Primitive** layer — easy for both developers and AI agents to compose into game-authentic interfaces.

## Vue 3

See [@ore-widget/vue](packages/vue/README.md) for the native Vue components, supported exports, and examples. Both packages share the theme tokens, icon definitions, background patterns, and CSS. The API below describes the React package.

## Highlights

- **Authentic OreUI Craft**: Unified `2px` dark outer borders, full 4-sided `2px` bright inner rims, `4+2px` extruded bottom lips, pixel-notched tooltips, official 9-slice advancement toasts, and 3-band center-luminous XP / Boss HUD bars.
- **2 Core Themes + Factory**: `ore-dark` and `ore-light`, plus `createOreTheme(base, overrides)` for custom biome palettes.
- **4 Pluggable Hover Modes (`hoverStyle`)**: `lift` (H1), `contour` (H2), `thumb` (H3), and `semantic` (H4).
- **2 Built-In Motion Styles (`motion`)**: `pixel` (retro frame-stepped `steps()` motion) and `smooth` (modern refined spring & `cubic-bezier` fluid micro-interactions, plus automatic `prefers-reduced-motion` support).
- **Zero-Network Bundled UI Assets**: 58 official Mojang Bedrock UI icons, 66 official OreUI / HUD textures, 21 pixel glyphs, 7 procedural backgrounds, and optional Web Audio UI SFX. Game-specific item sprites stay decoupled in `apps/showcase` so `@ore-widget/react` remains lean and item-agnostic.

## Architecture & Components (68 Exports)

| Layer | Exports |
| :--- | :--- |
| **L0 · Theme & Audio** | `OreThemeProvider`, `useOreTheme`, `createOreTheme`, `OreSoundProvider`, `useOreSound` |
| **L1 · Base Primitives** | `OreBrick`, `OreSurface`, `OreTrack`, `OreThumb`, `OreSlotFrame`, `OreFocusBrackets`, `OreBackground`, `OreStack`, `OreGrid`, `OreJoined`, `OreDivider` |
| **L2 · Buttons & Nav** | `OreButton`, `OreIconButton`, `OreSplitButton`, `OreTileButton`, `OreSegmentedControl`, `OreTabs`, `OreHeaderBar`, `OreToolbar`, `OreAccordion`, `OreBreadcrumb`, `OrePagination`, `OreStepper`, `OreSidebar`, `OreFilterChips` |
| **L2 · Forms & Controls** | `OreSwitch` (4 shapes × 4 sizes), `OreSlider`, `OreRangeSlider`, `OreCounterStepper`, `OreNumberInput`, `OreInput`, `OreTextarea`, `OreSelect`, `OreMultiSelect`, `OreCommandInput`, `OreTagInput`, `OreColorPicker`, `OreRating`, `OreKeybindInput`, `OreCheckbox`, `OreRadioGroup`, `OreDropzone`, `OreFieldset`, `OreFormRow` |
| **L2 · Data Display** | `OreTable`, `OreStatCard`, `OreKeyValueList`, `OreAvatar`, `OreAvatarGroup`, `OreEmptyState`, `OreCodeBlock`, `OreTimeline`, `OreTreeView`, `OreSkeleton` |
| **L2 · Feedback & Overlays** | `OreBadge`, `OreBanner`, `OreSpinner`, `OreWindow`, `OreModal`, `OreDrawer`, `OrePopover`, `OreDropdownMenu`, `OreConfirmDialog`, `OreCommandPalette`, `OreToastProvider`, `useOreToast` |
| **L3 · Game Modules & Assets** | `OreInventory`, `OreSlot`, `OreHotbar`, `OreCraftingGrid`, `OreChatBox`, `OreScoreboard`, `OreServerCard`, `OreTooltip`, `OreItemTooltipCard`, `OreProgressBar`, `OreHudBars`, `OreWorldCard`, `OreIcon` |

## Quick Start

```tsx
import {
  OreThemeProvider,
  OreToastProvider,
  OreWindow,
  OreButton,
  OreSwitch,
  OreSlider,
  OreIcon,
  createOreTheme,
} from '@ore-widget/react';
import '@ore-widget/react/styles.css';

const customTheme = createOreTheme('ore-dark', {
  id: 'nether-crimson',
  name: 'Nether Crimson',
  tokens: { brickPrimary: { face: '#B82E42', rim: '#F07587', lipMid: '#7A1A28', lipDeep: '#540F1A' } },
});

export function App() {
  return (
    <OreThemeProvider defaultTheme="ore-dark" defaultHoverStyle="lift" defaultMotion="smooth" customThemes={[customTheme]}>
      <OreToastProvider>
        <OreWindow title="World Settings" icon={<OreIcon name="ui-settings" size={18} />}>
          <OreSwitch shape="flush" size="sm" defaultChecked label="Show Coordinates" />
          <OreSlider label="Render Distance" variant="blocks" min={4} max={32} step={4} defaultValue={16} />
          <OreButton tone="primary" iconLeft={<OreIcon name="play" size={14} />}>
            Play World
          </OreButton>
        </OreWindow>
      </OreToastProvider>
    </OreThemeProvider>
  );
}
```

## Workspace Structure

```text
OreWidget/
├── packages/ore-widget/   # @ore-widget/react library (components, themes, CSS, bundled Mojang PNGs)
├── packages/vue/          # @ore-widget/vue library (native Vue 3 components)
└── apps/showcase/         # 7-tab interactive Showcase & Playground
```

## Scripts

```bash
pnpm install       # Install workspace dependencies
pnpm dev           # Start interactive Showcase (http://127.0.0.1:5173)
pnpm test          # Run Vitest unit tests
pnpm typecheck     # Run strict TypeScript checks across all packages
pnpm build         # Build both libraries (ESM + CJS + d.ts + styles.css) & showcase
```
