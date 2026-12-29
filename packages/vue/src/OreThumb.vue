<script setup lang="ts">
const { ridges = 2 } = defineProps<{ ridges?: 0 | 1 | 2 }>();
</script>

<template>
  <div class="ore-thumb">
    <span class="ore-thumb__cap"
      ><slot><span v-for="i in ridges" :key="i" class="ore-thumb__grip" aria-hidden="true" /></slot
    ></span>
    <span class="ore-thumb__lip" aria-hidden="true" />
  </div>
</template>
