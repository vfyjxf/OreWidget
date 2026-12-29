<script setup lang="ts">
const { size = 16, label = 'Loading' } = defineProps<{ size?: number; label?: string }>();
</script>

<template>
  <span
    role="status"
    :aria-label="label"
    class="ore-spinner"
    :style="{ width: size + 'px', height: size + 'px' }"
  >
    <span v-for="n in 4" :key="n" class="ore-spinner__block" />
  </span>
</template>
