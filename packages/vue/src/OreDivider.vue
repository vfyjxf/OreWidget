<script setup lang="ts">
defineProps<{ strong?: boolean; label?: string }>();
</script>

<template>
  <div role="separator" class="ore-divider" :class="{ 'ore-divider--strong': strong }">
    <span class="ore-divider__line" />
    <template v-if="label || $slots.default"
      ><span class="ore-divider__label"
        ><slot>{{ label }}</slot></span
      ><span class="ore-divider__line"
    /></template>
  </div>
</template>
