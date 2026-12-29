<script setup lang="ts">
defineProps<{ fullWidth?: boolean }>();
</script>

<template>
  <div
    class="ore-joined"
    :style="{ display: fullWidth ? 'flex' : 'inline-flex', width: fullWidth ? '100%' : undefined }"
  >
    <slot />
  </div>
</template>
