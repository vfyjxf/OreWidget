<script setup lang="ts">
import OreSurface from './OreSurface.vue';
import OreIconButton from './OreIconButton.vue';
import OreIcon from './OreIcon.vue';
import { paddingSizes, type OrePadding } from './base';

const {
  variant = 'window',
  bodyPadding = 'lg',
  closeLabel = 'Close',
} = defineProps<{
  variant?: 'window' | 'panel' | 'elevated';
  title?: string;
  subtitle?: string;
  bodyPadding?: OrePadding;
  closable?: boolean;
  closeLabel?: string;
}>();
defineEmits<{ close: [] }>();
</script>

<template>
  <OreSurface :variant="variant">
    <div
      v-if="title || subtitle || closable || $slots.headerRight || $slots.icon"
      class="ore-surface--header"
    >
      <slot name="icon" />
      <div style="min-width: 0; flex: 1">
        <strong v-if="title" style="font-size: 13.5px">{{ title }}</strong>
        <div v-if="subtitle" style="font-size: 11.5px; color: var(--ore-muted)">{{ subtitle }}</div>
      </div>
      <slot name="headerRight" />
      <OreIconButton v-if="closable" size="sm" :label="closeLabel" @click="$emit('close')"
        ><OreIcon name="close" :size="12"
      /></OreIconButton>
    </div>
    <div :style="{ padding: paddingSizes[bodyPadding] }"><slot /></div>
    <div v-if="$slots.footer" class="ore-surface--footer"><slot name="footer" /></div>
  </OreSurface>
</template>

<style scoped>
.ore-surface--header,
.ore-surface--footer {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
}
.ore-surface--footer {
  justify-content: flex-end;
}
</style>
