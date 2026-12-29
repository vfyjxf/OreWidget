<script setup lang="ts">
import { computed } from 'vue';
const {
  columns = 3,
  minColumnWidth = 220,
  gap = 8,
  cellSize,
} = defineProps<{
  columns?: number | 'auto-fill';
  minColumnWidth?: number;
  gap?: number;
  cellSize?: number;
}>();
const template = computed(() =>
  columns === 'auto-fill'
    ? `repeat(auto-fill, minmax(${minColumnWidth}px, 1fr))`
    : `repeat(${columns}, ${cellSize ? cellSize + 'px' : 'minmax(0, 1fr)'})`,
);
</script>

<template>
  <div :style="{ display: 'grid', gridTemplateColumns: template, gap: gap + 'px' }"><slot /></div>
</template>
