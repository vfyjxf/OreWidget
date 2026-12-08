# 组件选型、布局与 CSS 规范

## 架构分层与组件速查

| 层级 | 职责 | 核心导出 |
|---|---|---|
| **L0 基础设施** | 主题、字体、动效、悬停模式、Web Audio 音效 | `OreThemeProvider`、`useOreTheme`、`createOreTheme`、`OreSoundProvider`、`useOreSound` |
| **L1 基础原语** | 表面、3D 砖块、轨道滑块、物品槽、布局与连接 | `OreSurface`、`OreBrick`、`OreTrack`、`OreThumb`、`OreSlotFrame`、`OreJoined`、`OreFocusBrackets`、`OreBackground`、`OreDivider`、`OreStack`、`OreGrid` |
| **L2 原子控件** | 按钮、开关、表单、导航、数据展示、反馈 | `OreButton`、`OreIconButton`、`OreSplitButton`、`OreTileButton`、`OreSegmentedControl`、`OreSwitch`、`OreInput`、`OreNumberInput`、`OreSelect`、`OreSlider`、`OreTabs`、`OreSidebar`、`OreHeaderBar`、`OreAppShell`、`OreToolbar`、`OreTable`、`OreMetricValue`、`OreTopologyCanvas`、`OreBanner`、`OreBadge`、`OreKbd`、`OreWindow`、`OreSpinner` 等 |
| **L3 游戏模块与浮层** | 背包、HUD、物品提示卡、弹窗、抽屉、通知 | `OreInventory`、`OreHotbar`、`OreSlot`、`OreItemTile`、`OreHudBars`、`OreProgressBar`、`OreWorldCard`、`OreServerCard`、`OreCraftingGrid`、`OreChatBox`、`OreScoreboard`、`OreTooltip`、`OreItemTooltipCard`、`OreModal`、`OreDrawer`、`OreCommandPalette`、`OreToastProvider`、`useOreToast` |

## 根部装配与主题配置

应用根部必须包裹 `OreThemeProvider`，需要通知或音效时组合 `OreSoundProvider` 与 `OreToastProvider`：

```tsx
import '@ore-widget/react/styles.css';
import { OreSoundProvider, OreThemeProvider, OreToastProvider } from '@ore-widget/react';

export function AppRoot({ children }: { children: React.ReactNode }) {
  return (
    <OreThemeProvider defaultTheme="ore-dark" defaultHoverStyle="lift" defaultMotion="smooth">
      <OreSoundProvider defaultEnabled={false}>
        <OreToastProvider>{children}</OreToastProvider>
      </OreSoundProvider>
    </OreThemeProvider>
  );
}
```

- 必须使用主题 CSS 变量（`--ore-bg-*`、`--ore-ink*`、`--ore-outer-frame`、`--ore-b-neutral-*`、`--ore-tab-indicator`）编写自定义样式，禁止在组件样式中写死深色十六进制色值背景或前景；否则切换到 `ore-light` 亮色主题时会出现不可读或反色。
- `OreSwitch` 主题色变体（`hardcore`、`realms`、`redstone`、`gold`）必须通过覆写局部 `--ore-tr-on-*` 变量实现，禁止在通用 hover 选择器中覆盖背景色；否则悬停时状态色会错误回退为默认绿色。

## 关键控件行为规范

| 控件 | 核心约束 |
|---|---|
| `OreButton` / `OreBrick` | 底座高度通过 `lip="none" \| "sm" \| "md" \| "lg"` 控制；需要底部状态指示时使用 `led` 属性（嵌于底唇内的 `2px` 指示条）。 |
| `OreSegmentedControl` | 默认 `idleTone="neutral"`、`activeTone="primary"`；支持可选 `label`、`description` 与每项 `option.description`，在按钮组下方联动展示当前项说明。 |
| `OreSwitch` | 阶梯式（`stepped`）通过局部几何变量 `--_sw-h`、`--_sw-track-w`、`--_sw-track-h`、`--_sw-thumb-w` 统一推导轨道、滑块、行程、外轮廓与滑块伪元素投影；`md` 为 `56x26`（总高 `30px`）、`lg` 为 `68x32`（总高 `36px`）；`labeled` 底边与轨道齐平；`lever` 翘板按压落差 `4px`。 |
| `OreTabs` | 水平与垂直标签页激活项均使用底侧居中短色条（`--ore-tab-indicator`）；所有样式规则必须使用直接子代选择器 `>`，禁止后代选择器；否则嵌套 Tabs 时外层样式会穿透污染内层导致边框缺失。 |
| `OreSidebar` | 支持多级 `children` 平滑折叠、`collapsed` 图标栏模式、`docked` 停靠模式（仅保留右侧 `2px` 分隔线并支持 `headerHeight` 对齐顶栏）、`iconSize` 与 `accentTone="primary" \| "accent"`；激活项为实色 OreUI 主题砖与底侧居中白色短色条，展开子菜单必须收纳于 `.ore-sidebar__sub-well` 内凹井槽内，禁止使用贯穿子菜单的左侧竖线。 |
| `OreAppShell` | 组合 `OreSidebar docked`、吸顶 `OreHeaderBar docked` 与移动端自动 `OreDrawer`，通过共享 `topbarHeight`（默认 `60px`）保证收缩侧栏头部与顶栏零偏差对齐。 |
| `OreSelect` | 默认通过 `createPortal` 挂载（支持视口上下自动翻转、左右贴边与 `minMenuWidth`），支持 `searchable` + 自定义 `filterOption`（方便业务按需接入拼音检索）、选项 `icon`/`right`/`searchText`、`xs` 紧凑尺寸与完整键盘导航。 |
| `OreNumberInput` | 基于草稿态文本输入（失焦再按 `min`/`max`/`precision` 归一化），支持 `allowEmpty` 留空、`controls={false}` 隐藏右侧微调砖块、`clearable`、`prefix`/`suffix` 自定义节点与 `align="right"`。 |
| `OreCommandPalette` | 支持 `filterItem` 自定义匹配器、`description?: ReactNode`、`right?: ReactNode`、`emptyText`、`maxResults`、方向键自动滚动跟随与全局 `Escape` 关闭。 |
| `OreItemTile` / `OreMetricValue` | `OreItemTile` 区分 2D 像素图（严格 1x 整数倍 `ore-pixel-crisp`）与 3D 精模（`ore-pixel-smooth`），支持 `frameless`、`overlaySrc` 与稀有度底侧色条；`OreMetricValue` 提供等宽数字 + 语义色 + 图标插槽。 |
| `OreTopologyCanvas` | 像素网格可平移缩放树形拓扑画布（配套纯布局算法 `layoutTopologyTree`），支持正交折线、局部折叠/展开、连线中点交互挂件与节点详情浮窗。 |
| `OreToastProvider` / `useOreToast` | `OreToastOptions.surface` 默认为 `'ore'`（OreUI 风格 + 内凹图标槽 + 关闭按钮 + 底部倒计时条，无左侧色条），通过内部 `leaving` 状态切换 `.ore-toast--leaving` 执行平滑退场动画；仅当需要 Java 版经典 9-slice 样式时显式传入 `surface: 'classic'`。 |
| `OreHeaderBar` | 位于顶层页面时可启用 `docked` 与侧栏底边统一为 `--ore-outer-frame`；嵌套在 `OreSurface`（面板/窗口）内部时由 `.ore-surface .ore-headerbar` 自动补齐四边 `2px` 外框，内嵌场景禁止覆盖该边框规则，保证四边 `2px` 外框闭合。 |
| `OreTooltip` / `.ore-root--transparent` | `OreTooltip` 自动按 `maxWidth`（默认 `280px`）折行防溢出；自定义全屏或浮层 Portal 挂载 `.ore-root` 时必须同时附带 `.ore-root--transparent` 避免继承不透明页面底色。 |

## 布局规范

1. **表面层级递进**：外层页面使用 `var(--ore-bg-page)`（或 `OreBackground`）→ 主容器用 `OreWindow` 或 `OreSurface variant="panel"` → 次级卡片用 `variant="elevated"` 或 `variant="card"` → 内凹槽、代码与输入展示区用 `variant="well"`。
2. **网格与对齐**：优先使用 `OreGrid`（响应式多列用 `columns="auto-fill" minColumnWidth={...}`，并通过 `style={{ alignItems: 'start' }}` 防止相邻不等高卡片拉伸留白）与 `OreStack`；并排不同高度或带不同 `lip` 的砖块按钮必须设置 `align="flex-end"` 保证底边对齐。
3. **无隙拼接**：相邻按钮组、分页器、分裂按钮必须用 `OreJoined` 包裹（通过 `-2px` 负边距共享 `2px` 像素边框），禁止在按钮组中出现 `4px` 双倍边框。
4. **表单行排版**：设置页键值开关或选项行必须使用 `OreFieldset` + `OreFormRow` 排版，禁止手写独立分隔线破坏行间 `1px` 分隔样式。

## 样式层叠与动效约束

- **刚体绑定动态附着元素**：随滑块或键帽一同做弹簧过冲运动的元素（如开关侧向阴影），必须作为该运动元素的子元素或伪元素绑定，禁止放在父容器独立过渡；否则弹簧过冲时必然与主体分离。
- **保护末尾 `[data-ore-motion='smooth']` 区块**：`packages/ore-widget/src/styles/index.css` 末尾的 `smooth` 覆写块优先级高于基础规则，必须遵守：
  - 禁止用 `animation` 简写覆盖含独立 `animation-delay` 的多帧元素（如 `.ore-spinner__block` 仅允许覆写 `animation-timing-function`）；
  - 涉及进出场状态切换的元素（如 `.ore-toast`），进场选择器必须排除退场类 `:not(.ore-toast--leaving)` 并显式声明退场动画。

## Checklist

- [ ] 应用根部是否包裹 `OreThemeProvider`，且自定义样式全部使用 `--ore-*` 变量而非写死深色十六进制色值？
- [ ] `OreSwitch` 主题色变体是否通过局部 `--ore-tr-on-*` 变量覆写，且几何尺寸由 `--_sw-*` 变量统一推导？
- [ ] `OreTabs` 样式是否严格使用直接子代选择器 `>`，且嵌套 `OreHeaderBar` 四边 `2px` 边框完整闭合？
- [ ] `OreSidebar` 子菜单是否收纳于 `.ore-sidebar__sub-well` 内凹井槽，无贯穿子菜单的左侧竖线？
- [ ] 并排按钮组是否通过 `OreJoined` 共享边框，不等高 `OreGrid` 是否传入 `style={{ alignItems: 'start' }}`，表单行是否使用 `OreFieldset` + `OreFormRow`？
- [ ] 随弹簧过冲运动的元素是否已刚体绑定至运动主体，且末尾 `[data-ore-motion='smooth']` 区块未破坏 `animation-delay` 与 `.ore-toast--leaving` 退场动画？
