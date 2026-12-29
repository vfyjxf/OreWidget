<script setup lang="ts">
defineProps<{ legend: string }>();
</script>

<template>
  <div class="ore-fieldset" role="group" :aria-label="legend">
    <div class="ore-fieldset__legend">
      <span style="display: inline-flex; align-items: center; gap: 8px"><slot name="icon" />{{ legend }}</span
      ><slot name="headerRight" />
    </div>
    <div><slot /></div>
  </div>
</template>
