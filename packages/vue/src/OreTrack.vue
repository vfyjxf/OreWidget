<script setup lang="ts">
defineProps<{ active?: boolean }>();
</script>

<template>
  <div class="ore-track" :data-active="active || undefined"><slot /></div>
</template>
