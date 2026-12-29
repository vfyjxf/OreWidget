<script setup lang="ts">
const { tone = 'neutral' } = defineProps<{
  tone?: 'neutral' | 'primary' | 'accent' | 'warning' | 'danger' | 'epic';
}>();
const backgrounds = {
  neutral: 'var(--ore-b-neutral-face)',
  primary: 'var(--ore-b-primary-face)',
  accent: 'var(--ore-b-accent-face)',
  warning: '#C98A16',
  danger: '#B82E35',
  epic: '#6E35C4',
};
</script>

<template>
  <span
    class="ore-badge"
    :style="{ background: backgrounds[tone], color: 'var(--ore-b-' + tone + '-text, #fff)' }"
  >
    <slot name="icon" /><slot />
  </span>
</template>
