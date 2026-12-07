# 像素图标绘制与渲染规范

## 图标三级体系与选用优先级

`OreIcon` 内置三类图标，选用时按以下优先级：

1. **官方 OreUI / Bedrock UI / HUD PNG**（`ORE_PIXEL_ICON_ASSETS`）：覆盖导航、设置、操作、状态与 HUD（如 `chest`、`wrench`、`crafting-table`、`ui-settings`、`ui-server`、`minecoin` 等）。优先选用，禁止重复绘制已有官方图标。
2. **单色像素矢量字形**（`OreGlyphIconName`）：用于基础界面符号（`play`、`search`、`plus`、`minus`、`check`、`close`、`chevron-*`、`undo`、`redo`、`trash`、`lock`、`unlock`、`copy` 等），以 `currentColor` 随主题自动着色。
3. **手绘 16x16 像素网格图标**（`BESPOKE_PIXEL_GRIDS`，位于 `packages/ore-widget/src/icons/bespokeIcons.tsx`）：仅当官方 PNG 与单色字形均无法满足场景时新增。

核心组件库保持物品无关：具体 Minecraft 物品 16x16 贴图（如钻石剑、金苹果）由宿主应用或 `apps/showcase/src/assets/items/` 自行托管，通过 `item.icon` / `item.src` 传入 `OreSlot`，或通过 `OreToastOptions.icon` / `iconSrc` 传入 `useOreToast().push`，禁止将游戏物品贴图硬编码回 `@ore-widget/react`。

## 手绘 16x16 像素图标规范

在 `packages/ore-widget/src/icons/bespokeIcons.tsx` 新增手绘图标时，必须遵守：

1. **网格尺寸与注册**：严格使用 16 行 × 每行 16 字符的字符矩阵（`.` 表示透明像素，其余字符映射到 `ORE_PIXEL_PALETTE`，渲染器自动合并同行连续同色像素为 `<rect>`），并必须同步登记到 `OreBespokePixelIconName` 与 `ORE_BESPOKE_ICONS`；否则 `OreIcon` 无法命中分支并会回退渲染默认 `8x8` 方块。
2. **统一哑光色板（`ORE_PIXEL_PALETTE`）**：必须复用已有低饱和度、大地哑光色值，禁止使用高饱和荧光色或纯黑 `#000000` 描边：
   - 外轮廓：`#`（`#1E1E1F`，Mojang 通用深炭描边）
   - 羊皮纸与橡木：`p` `#F2E0C4`、`P` `#DFC195`、`t` `#C4914D`、`o` `#A66E29`、`b` `#6B4C2B`、`B` `#453C30`
   - 石板与钢铁：`s` `#B8C6D6`、`k` `#5A616E`、`K` `#363A42`、`d` `#23262B`、`I` `#474C57`
   - 哑光金与群青：`y` `#F0D57A`、`Y` `#D9A732`、`g` `#A87822`、`G` `#735016`、`a` `#9AC6E8`、`A` `#558AC2`、`z` `#386394`
   - 翡翠绿与蜡红：`e` `#92D474`、`E` `#54A342`、`R` `#C9443C`、`c` `#942B27`
3. **像素造型法则**：
   - 外轮廓采用去四角阶梯描边（顶底边左右各留 1 格 `.`），禁止铺满 16x16 四角形成实心矩形；
   - 遵循顶左受光、底右暗面（2–3 阶明暗过渡），保证 `16px` 原尺寸下轮廓清晰可辨；
   - 禁止在 SVG 像素图标中使用 `<path>` 贝塞尔曲线、渐变模糊或小数坐标。

最小结构示例：

```ts
// packages/ore-widget/src/icons/bespokeIcons.tsx
'pixel-example': [
  '................',
  '.##############.',
  '#kssssssssssssk#',
  '#KddddddddddddK#',
  // 共 16 行，每行严格 16 字符
  '.##############.',
  '................',
]
```

## 像素渲染与缩放约束

1. **按原生分辨率切换插值模式**：
   - `OreIcon` 内部维护全部官方 PNG 的 `ICON_NATIVE_MAX` 原生分辨率表；
   - 仅当渲染尺寸为原生尺寸的正整数倍（`size >= nativeMax && size % nativeMax === 0`）时使用 `.ore-pixel-crisp`（`image-rendering: pixelated`）；
   - 缩小高分辨率 PNG 或非整数倍缩放时必须使用 `.ore-pixel-smooth`（`image-rendering: auto`）；否则最近邻抽样会随机吞掉 1px 描边导致严重锯齿与描边缺损。
2. **16x16 物品精灵严格整数倍吸附**：
   - 16x16 物品图标（`OreSlot` 对应 prop 为 `size`，`OreInventory` / `OreHotbar` 为 `slotSize`）的渲染宽高必须吸附到 `16px` 的正整数倍（`16` / `32` / `48` / `64`，公式 `Math.max(16, Math.floor(Math.max(16, size - 8) / 16) * 16)`）并启用 `image-rendering: pixelated`；
   - 禁止对像素精灵施加非整数倍 `transform: scale(...)`（如 `scale(1.06)`），悬停反馈优先使用整数像素位移动效（如 `translateY(-1px)`）与槽位内白光叠加。
3. **新增官方 PNG 图标同步登记**：向 `ORE_PIXEL_ICON_ASSETS` 添加新 PNG 时，必须同步测量其原始宽高并登记到 `ICON_NATIVE_MAX`，禁止遗漏；否则图标会错误走默认的最近邻缩放逻辑。

## Alpha 轮廓遮罩附魔效果

为物品渲染附魔流光时，必须使用 `.ore-glint.ore-glint--masked` 仅包裹物品 `<img>`（禁止包裹整个槽位容器），并通过内联变量传入物品图地址作为遮罩：

```tsx
<span
  className="ore-glint ore-glint--masked"
  style={{ '--ore-glint-mask': `url("${src}")` } as React.CSSProperties}
>
  <img src={src} width={32} height={32} className="ore-pixel-crisp" alt="" />
</span>
```

- 必须通过 `mask-image` / `-webkit-mask-image` 将双层紫色流光裁剪到贴图不透明轮廓内，禁止使用无遮罩的矩形渐变叠加层；否则会在物品周围露出明显的矩形紫色渐变背景。

## Checklist

- [ ] 是否按官方 PNG → 单色矢量字形 → 手绘 16x16 网格的优先级选用图标，未将游戏物品贴图硬编码回核心库？
- [ ] 新增手绘像素图标是否严格为 16×16 字符矩阵、复用 `ORE_PIXEL_PALETTE`、同步登记到 `OreBespokePixelIconName` 与 `ORE_BESPOKE_ICONS`？
- [ ] 新增官方 PNG 图标是否已测量原始宽高并登记到 `ICON_NATIVE_MAX`？
- [ ] 16x16 物品精灵是否严格吸附 `16px` 正整数倍且未施加非整数倍 `scale()` 悬停动效？
- [ ] 附魔流光是否使用 `.ore-glint.ore-glint--masked` 仅包裹物品 `<img>` 并传入 `--ore-glint-mask`？
