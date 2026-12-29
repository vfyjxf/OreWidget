<script setup lang="ts">
defineProps<{ active?: boolean; color?: string }>();
</script>

<template>
  <div
    class="ore-brackets"
    :data-active="active || undefined"
    :style="{ '--_bracket-color': color ?? 'var(--ore-contour-white)' }"
  >
    <span
      v-for="corner in ['tl', 'tr', 'bl', 'br']"
      :key="corner"
      :class="'ore-brackets__' + corner"
      aria-hidden="true"
    />
    <slot />
  </div>
</template>
