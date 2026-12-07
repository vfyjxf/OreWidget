# OreWidget (`@ore-widget/react`)

A game-authentic **Minecraft Bedrock OreUI** React + TypeScript component library engineered from a fine-grained, composable **Base Primitive Layer** so both developers and AI models can effortlessly assemble or extend custom OreUI interfaces.

## Key Visual & Architectural Principles
- **Authentic OreUI Multi-Layer Brick Geometry**: Unified `2px` outer border enclosing both the cap (with a full 4-sided `2px` bright inner highlight rim) and a two-tone `4px + 2px` extruded bottom lip, plus optional `2px` embedded LED status indicator bars.
- **2 Perfectionist Built-In Themes + Extensible Theme Factory**: `ore-dark` (Classic Bedrock Charcoal & Emerald) and `ore-light` (Classic Bedrock Stone & Emerald), plus `createOreTheme(base, overrides)` to derive custom biome themes in a few lines.
- **4 First-Class Hover Highlight Strategies (`hoverStyle`)**:
  - `lift` (**H1**): Native tone lift across face, 4-sided inner rim, and bottom lip
  - `contour` (**H2**): Bedrock stepped white silhouette outer border
  - `thumb` (**H3**): Calm housing with lifted white-silver thumb & illuminated LED strip
  - `semantic` (**H4**): Semantic emerald/accent inner rim glow on active controls
- **Zero-Dependency Self-Contained Assets**: 36+ crisp `shape-rendering="crispEdges"` pixel UI icons (`OreIcon`), 18+ full-color Minecraft pixel item sprites (`OreItemSprite`), 7 procedural pixel backgrounds (`OreBackground`), and optional Web Audio UI sound effects (`OreSoundProvider`).

## Composable Layer Architecture

| Layer | Primitives & Components | Purpose |
| :--- | :--- | :--- |
| **L0 · Theme & Audio** | `OreThemeProvider`, `useOreTheme`, `createOreTheme`, `OreSoundProvider` | CSS token variables, Dark/Light presets, H1–H4 hover strategies, tactile audio |
| **L1 · Base Primitives** | `OreBrick`, `OreSurface`, `OreTrack`, `OreThumb`, `OreSlotFrame`, `OreBackground`, `OreStack`, `OreGrid`, `OreJoined`, `OreDivider` | Ultra-fine composable building blocks for crafting arbitrary new OreUI widgets |
| **L2 · Atomic Controls** | `OreButton`, `OreIconButton`, `OreSegmentedControl`, `OreSwitch`, `OreCheckbox`, `OreRadioGroup`, `OreSlider`, `OreInput`, `OreTextarea`, `OreSelect`, `OreTabs`, `OreHeaderBar`, `OreToolbar`, `OreAccordion`, `OreBreadcrumb`, `OreBadge`, `OreBanner`, `OreSpinner`, `OreWindow` | Production-ready Bedrock OreUI interactive controls |
| **L3 · Game Modules** | `OreSlot`, `OreInventory`, `OreHotbar`, `OreTooltip`, `OreItemTooltipCard`, `OreProgressBar`, `OreHudBars`, `OreWorldCard`, `OreModal`, `OreToastProvider` | In-game inventory, crafting, hotbar, HUD, world cards, modals & advancement toasts |

## Composing Custom Widgets (Example)
```tsx
import {
  OreThemeProvider,
  OreSurface,
  OreJoined,
  OreBrick,
  OreSwitch,
  OreIcon,
  createOreTheme,
} from '@ore-widget/react';
import '@ore-widget/react/styles.css';

// 1. Derive a custom theme in 5 lines
const netherTheme = createOreTheme('ore-dark', {
  id: 'nether-crimson',
  name: 'Nether Crimson',
  tokens: { brickPrimary: { face: '#B82E42', rim: '#F07587', lipMid: '#7A1A28', lipDeep: '#540F1A' } },
});

// 2. Compose custom compound OreUI controls from L1 Base Primitives
export function CustomWorkbenchBar() {
  return (
    <OreThemeProvider defaultTheme="ore-dark" defaultHoverStyle="lift" customThemes={[netherTheme]}>
      <OreSurface variant="toolbar" padding="sm" style={{ display: 'flex', gap: 8 }}>
        <OreSwitch
          defaultChecked
          badge={(on) => <OreIcon name={on ? 'chest' : 'chest-dim'} size={20} />}
        />
        <OreJoined>
          <OreBrick as="button" interactive tone="neutral" led>Enchant</OreBrick>
          <OreBrick as="button" interactive tone="primary">Craft</OreBrick>
        </OreJoined>
      </OreSurface>
    </OreThemeProvider>
  );
}
```

## Development
```bash
pnpm install
pnpm test            # Run library unit tests (Vitest + Testing Library)
pnpm typecheck       # TypeScript strict check across all workspaces
pnpm build           # Build @ore-widget/react (ESM + CJS + d.ts + styles.css) & showcase
pnpm dev             # Launch interactive Showcase & Playground
```
