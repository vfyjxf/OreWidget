<script setup lang="ts">
defineProps<{ label: string; description?: string }>();
</script>

<template>
  <div class="ore-form-row">
    <div style="min-width: 0; flex: 1">
      <strong style="font-size: 13px">{{ label }}</strong>
      <div v-if="description" style="font-size: 11.5px; color: var(--ore-muted)">{{ description }}</div>
    </div>
    <div style="flex-shrink: 0"><slot /></div>
  </div>
</template>
