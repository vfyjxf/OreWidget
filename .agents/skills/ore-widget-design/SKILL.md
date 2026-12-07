---
name: ore-widget-design
description: 用于基于 @ore-widget/react 开发界面、扩展或修改 OreWidget 组件库、绘制像素图标与规划布局时加载；覆盖 OreUI 设计理念、底侧短色条规范、固定底座物理按压、OreThemeProvider、OreBrick、OreSwitch、OreTabs、OreSegmentedControl、OreSidebar、OreIcon 与 BESPOKE_PIXEL_GRIDS 约束。
---

# OreWidget 设计与开发指南

## 参考文档导航

| 任务场景 | 查阅文档 |
|---|---|
| 组件分层选型、主题与明暗适配、布局嵌套、CSS 层叠约束 | [components-and-layout.md](./references/components-and-layout.md) |
| 使用 `OreIcon`、绘制 16x16 像素图标、物品整数倍渲染与附魔遮罩 | [pixel-icons-and-assets.md](./references/pixel-icons-and-assets.md) |

## 核心设计规则

1. **像素几何与现代 Web 平滑动效**：必须保持 0 圆角（`border-radius: 0`）、统一 `2px` 深色像素外框、内缘高光与立体底唇；动画必须使用平滑缓动（`OreThemeProvider` 默认 `defaultMotion="smooth"`），禁止使用 `steps()` 阶梯过渡，并尊重 `prefers-reduced-motion`。
2. **底侧短色条优先，禁止左/右侧色条**：表达选中、激活或语义提示时，必须优先使用底侧短色条（高 `2px`、宽 `16px`–`44px`；表格选中行位于首列底侧左对齐 `left: 12px`、宽 `24px`，其余控件居中对齐），禁止在卡片、横幅、侧栏、标签页、表格行或通知中绘制左/右侧竖直色条。
3. **固定底座与键帽独立下压**：所有 3D 砖块交互控件（`OreBrick`、`OreButton`、`OreSegmentedControl`、翘板开关）必须锁定外盒尺寸、命中区与底边基线；按压仅允许键帽沿 `translateY` 向下平移，禁止通过改动 `margin-top` 或压缩底座 `height` 引发布局抖动。
4. **明暗主题语义对齐**：通用未选中中性表面必须使用 `neutral`（`--ore-b-neutral-*`，暗色为深石板灰、亮色为浅石面），禁止将反色对比砖 `stone`（`--ore-b-stone-*`）用作默认中性未选中态；否则暗色与亮色模式会出现颜色反转。
5. **切换式控件的物理落差**：`OreSegmentedControl` 选中项与 `OreSwitch shape="lever"` 开启项必须压下贴底并呈现主题色与底侧短色条（`lever` 关闭态压下使用 `--ore-bg-inset`），未选中项保持抬起 + `neutral` 砖面 + 更高 `z-index`。
6. **实色 OreUI 控件质感**：导航与面板交互项（`OreSidebar`、`OreTabs`、`.ore-toast`）必须采用不透明 OreUI 砖块与内凹井槽表达层级，禁止使用半透明背景叠加细边框或左侧装饰竖线。
7. **文案与双语简洁克制**：界面与示例文案必须使用最简自然语言，禁止堆砌营销式修饰词与冗余副标题；示例站新增文案必须同步维护中/英双语（`useI18n().bi(zh, en)`）。

## 标准工作流

1. **选型优先复用 L2/L3 成品组件**：先查阅 [components-and-layout.md](./references/components-and-layout.md) 确认现有组件，禁止绕过原语手写重复按钮、表单或浮层样式。
2. **自定义控件基于 L1 原语组合**：无现成组件时，必须组合 `OreSurface`、`OreBrick`、`OreTrack`、`OreThumb`、`OreSlotFrame`、`OreJoined`、`OreFocusBrackets` 构建，并沿用主题 CSS 变量（`--ore-*`），禁止硬编码破坏亮色模式适配的固定深色值。
3. **图标先查后画**：先检索 `OreIcon` 内置图标；仅当缺失时，按 [pixel-icons-and-assets.md](./references/pixel-icons-and-assets.md) 的 `ORE_PIXEL_PALETTE` 色板与 16x16 网格规范补充像素图标。
4. **构建与双模式实测**：改动核心库或样式后，必须执行 `pnpm typecheck && pnpm test && pnpm build`，并在浏览器同时核验暗色与亮色模式下的边框闭合、基线稳定、底侧短色条与动效表现。

## Checklist

- [ ] 新增或修改的控件是否保持 0 圆角、`2px` 外框与平滑 Web 过渡，未引入 `steps()` 阶梯过渡？
- [ ] 是否已杜绝左/右侧竖直色条，选中态与提示态统一使用底侧短色条？
- [ ] 3D 按钮与切换控件按压时，外盒尺寸与相邻元素底边基线偏移是否为 `0px`？
- [ ] 暗色（`ore-dark`）与亮色（`ore-light`）模式下，未选中中性面是否均使用 `neutral` 且无硬编码固定深色值？
- [ ] 互斥切换控件是否呈现选中项压下贴底与未选中项抬起的物理高低差，且未选中项具备更高 `z-index`？
- [ ] 导航与浮层交互项是否采用不透明 OreUI 砖块与内凹井槽，未使用半透明背景或左侧装饰竖线？
- [ ] 界面文案是否简洁克制，且示例站新增文案已通过 `useI18n().bi(zh, en)` 覆盖中/英双语？
- [ ] 是否优先复用 L2/L3 组件与 `OreIcon` 内置图标，并仅在缺失时按 L1 原语与像素规范扩展？
- [ ] 修改后是否已通过 `pnpm typecheck`、`pnpm test`、`pnpm build` 并在浏览器核验暗色与亮色模式？
