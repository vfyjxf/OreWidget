<script setup lang="ts">
import { paddingSizes, type OrePadding, type OreSurfaceVariant } from './base';
import type { OreHoverStyle } from '../../ore-widget/src/theme/types';
const { variant = 'panel', padding = 'none' } = defineProps<{
  variant?: OreSurfaceVariant;
  padding?: OrePadding;
  interactive?: boolean;
  selected?: boolean;
  hoverStyle?: OreHoverStyle;
}>();
</script>

<template>
  <div
    class="ore-surface"
    :class="['ore-surface--' + variant, { 'ore-surface--interactive': interactive }]"
    :style="{ padding: paddingSizes[padding] }"
    :data-selected="selected || undefined"
    :data-ore-hover="hoverStyle"
  >
    <slot />
  </div>
</template>
