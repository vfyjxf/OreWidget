<script setup lang="ts">
const { size = 44, interactive = true } = defineProps<{
  size?: number;
  standalone?: boolean;
  interactive?: boolean;
  selected?: boolean;
  picked?: boolean;
  glint?: boolean;
  glintMaskSrc?: string;
}>();
</script>

<template>
  <button
    type="button"
    class="ore-slot-frame"
    :class="{ 'ore-slot-frame--standalone': standalone, 'ore-slot-frame--interactive': interactive }"
    :data-selected="selected || undefined"
    :data-picked="picked || undefined"
    :style="{ '--ore-slot-size': size + 'px' }"
  >
    <span
      v-if="glint"
      class="ore-glint"
      :class="{ 'ore-glint--masked': glintMaskSrc }"
      :style="glintMaskSrc ? { '--ore-glint-mask': 'url(' + JSON.stringify(glintMaskSrc) + ')' } : undefined"
      ><slot
    /></span>
    <slot v-else />
  </button>
</template>
