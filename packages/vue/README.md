# @ore-widget/vue

Native Vue 3.5+ single-file components for OreWidget. Vue is the only runtime peer. Both the React and Vue builds use the same CSS, theme definitions, pixel assets, vector glyphs and background patterns.

## Try the workspace package

From the repository root, run `pnpm install --frozen-lockfile`, then `pnpm --filter @ore-widget/vue build`. Run `pnpm pack` in `packages/vue` and install the resulting tarball in a Vue app. Use the named exports and import the stylesheet once.

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { OreThemeProvider, OreWindow, OreInput, OreSwitch, OreButton, OreIcon, OreModal } from '@ore-widget/vue';
import '@ore-widget/vue/styles.css';

const name = ref('');
const multiplayer = ref(true);
const open = ref(false);
</script>

<template>
  <OreThemeProvider theme="ore-dark" hover-style="contour">
    <OreWindow title="World settings">
      <OreInput v-model="name" label="World name" clearable />
      <OreSwitch v-model="multiplayer" label="Multiplayer" />
      <template #footer>
        <OreButton tone="primary" :disabled="!name.trim()" @click="open = true">
          <template #iconLeft><OreIcon name="play" /></template>
          Preview
        </OreButton>
      </template>
    </OreWindow>
    <OreModal v-model:open="open" title="World preview">
      {{ name }} · {{ multiplayer ? 'Multiplayer' : 'Single player' }}
      <template #footer>
        <OreButton @click="open = false">Done</OreButton>
      </template>
    </OreModal>
  </OreThemeProvider>
</template>
```

## Components

The Vue package currently exports these 30 components. The React showcase also includes components and sound features outside this set.

| Area | Exports |
| --- | --- |
| Theme and layout | OreThemeProvider, OreBackground, OreSurface, OreWindow, OreStack, OreGrid, OreJoined, OreDivider |
| Primitives | OreBrick, OreFocusBrackets, OreSlotFrame, OreTrack, OreThumb, OreIcon |
| Actions and navigation | OreButton, OreIconButton, OreTileButton, OreTabs |
| Forms | OreFieldset, OreFormRow, OreInput, OreTextarea, OreCheckbox, OreSwitch, OreDropzone |
| Feedback | OreBanner, OreBadge, OreSpinner, OreKbd, OreModal |

- **Theme.** Use `ore-dark`, `ore-light` or a definition from `createOreTheme`. Bind `theme`, `hover-style`, `scale`, `motion` and `font-mode` on the provider. Descendants can read the reactive context via `useOreTheme().value`.
- **Actions.** Buttons default to `type="button"`. Use `type="submit"` in forms. Give `OreIconButton` a required `label` for its accessible name, plus an `icon` name or default slot.
- **Inputs.** Bind strings to `OreInput` and `OreTextarea`, booleans to `OreCheckbox` and `OreSwitch`. Native attributes and listeners on text fields go to the input itself. Set `label`, `hint` or `error` to associate help text.
- **Files.** Bind a `File[]` to `OreDropzone` with `v-model`. The picker and drop target emit original file objects. Set `:multiple="false"` to replace the selection. Use `#file="{ file, index, remove }"` for custom previews. To validate before accepting changes, pass `:model-value` and handle `@update:model-value`. The picker’s `accept` attribute is a browser hint.
- **Tabs.** Pass a `label`, an array of `OreTabItem` objects with unique IDs and labels, and bind the selected ID via `v-model`. The default slot receives `{ item }` for the current panel. Use `#tab="{ item, active }"` for custom labels. Arrow keys, Home and End skip disabled items.
- **Dialogs.** `OreModal` uses native `<dialog>` for modal focus management. Escape, the close button and backdrop clicks request dismissal unless `persistent` is set. Bind `v-model:open` and provide a `title`.

## Development

Run `pnpm --filter @ore-widget/vue test` and `pnpm --filter @ore-widget/vue typecheck` from the repository root. The library build emits ES modules, CommonJS, TypeScript declarations and `styles.css`.

See the [repository](https://github.com/vfyjxf/OreWidget) for license and asset credits.
