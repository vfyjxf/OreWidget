<script setup lang="ts">
import type { CSSProperties } from 'vue';
const { direction = 'column', gap = 8 } = defineProps<{
  direction?: 'row' | 'column';
  gap?: number;
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  wrap?: boolean;
}>();
</script>

<template>
  <div
    :style="{
      display: 'flex',
      flexDirection: direction,
      gap: gap + 'px',
      alignItems: align,
      justifyContent: justify,
      flexWrap: wrap ? 'wrap' : undefined,
    }"
  >
    <slot />
  </div>
</template>
