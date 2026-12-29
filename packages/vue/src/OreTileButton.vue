<script setup lang="ts">
import OreBrick from './OreBrick.vue';
import type { OreBrickTone } from './base';
defineProps<{
  title: string;
  subtitle?: string;
  tone?: OreBrickTone;
  selected?: boolean;
  led?: boolean | string;
  disabled?: boolean;
}>();
</script>

<template>
  <OreBrick
    as="button"
    class="ore-tile-btn"
    full-width
    interactive
    :tone="tone"
    :selected="selected"
    :disabled="disabled"
    :led="led || selected"
    :cap-style="{
      flexDirection: 'column',
      padding: '14px 12px',
      gap: '6px',
      minHeight: '96px',
      whiteSpace: 'normal',
      textAlign: 'center',
    }"
  >
    <span v-if="$slots.badge" style="position: absolute; top: 6px; right: 6px"><slot name="badge" /></span>
    <span class="ore-tile-btn__icon"><slot name="icon" /></span>
    <strong style="font-size: 13px">{{ title }}</strong>
    <span v-if="subtitle" style="font-size: 11px; opacity: 0.78; font-weight: 400">{{ subtitle }}</span>
  </OreBrick>
</template>
