<script setup lang="ts">
import OreIcon from './OreIcon.vue';
const { tone = 'info' } = defineProps<{ tone?: 'info' | 'success' | 'warning' | 'danger'; title?: string }>();
</script>

<template>
  <div
    class="ore-banner"
    :role="tone === 'danger' ? 'alert' : 'status'"
    :style="{ '--_banner-accent': 'var(--ore-' + tone + ')' }"
  >
    <OreIcon :name="tone === 'warning' || tone === 'danger' ? 'warning' : 'info'" :size="16" />
    <div style="flex: 1; min-width: 0">
      <div v-if="title" style="font-weight: 700; margin-bottom: 2px">{{ title }}</div>
      <div style="color: var(--ore-ink-secondary)"><slot /></div>
    </div>
    <slot name="action" />
  </div>
</template>
