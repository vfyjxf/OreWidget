<script setup lang="ts">
const { size = 'sm', separator = '+' } = defineProps<{
  size?: 'xs' | 'sm' | 'md';
  keys?: string | string[];
  separator?: string;
}>();
</script>

<template>
  <span v-if="Array.isArray(keys)" class="ore-kbd-group">
    <template v-for="(key, i) in keys" :key="i">
      <span v-if="i && separator" class="ore-kbd__sep">{{ separator }}</span>
      <kbd class="ore-kbd" :class="'ore-kbd--' + size">{{ key }}</kbd>
    </template>
  </span>
  <kbd v-else class="ore-kbd" :class="'ore-kbd--' + size"
    ><slot>{{ keys }}</slot></kbd
  >
</template>
