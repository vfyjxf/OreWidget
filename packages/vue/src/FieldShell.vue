<script setup lang="ts">
defineProps<{
  id: string;
  label?: string;
  hint?: string;
  error?: string;
  size?: 'sm' | 'md' | 'lg';
  multiline?: boolean;
}>();
</script>

<template>
  <div class="ore-field">
    <label v-if="label" class="ore-field__label" :for="id">{{ label }}</label>
    <div
      class="ore-input-shell"
      :class="{ 'ore-input-shell--sm': size === 'sm', 'ore-input-shell--lg': size === 'lg' }"
      :style="multiline ? { alignItems: 'flex-start', padding: '6px 10px' } : undefined"
      :data-error="error ? true : undefined"
    >
      <slot />
    </div>
    <span v-if="error || hint" :id="id + '-help'" :class="error ? 'ore-field__error' : 'ore-field__hint'">{{
      error || hint
    }}</span>
  </div>
</template>
