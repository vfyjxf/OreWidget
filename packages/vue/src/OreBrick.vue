<script setup lang="ts">
import { computed } from 'vue';
import type { OreBrickProps, OreBrickSize, OreBrickLipSize } from './base';

const { as = 'div', type = 'button', tone = 'neutral', size = 'md', lip } = defineProps<OreBrickProps>();
const defaultLip: Record<OreBrickSize, OreBrickLipSize> = {
  xs: 'sm',
  sm: 'sm',
  md: 'md',
  lg: 'md',
  xl: 'lg',
  hero: 'lg',
};
const depth = computed(() => (tone === 'ghost' ? 'none' : (lip ?? defaultLip[size])));
</script>

<template>
  <component
    :is="as"
    class="ore-brick"
    :class="[
      'ore-brick--' + tone,
      'ore-brick--' + size,
      'ore-brick--lip-' + depth,
      {
        'ore-brick--icon': iconOnly,
        'ore-brick--full': fullWidth,
        'ore-brick--interactive': interactive,
      },
    ]"
    :type="as === 'button' ? type : undefined"
    :disabled="as === 'button' && disabled"
    :href="as === 'a' && !disabled ? href : undefined"
    :aria-disabled="disabled || undefined"
    :data-selected="selected || undefined"
    :data-pressed="pressed || undefined"
    :data-ore-hover="hoverStyle"
    :data-force-hover="forceHover"
  >
    <span class="ore-brick__cap" :class="capClass" :style="capStyle"><slot /></span>
    <span v-if="depth !== 'none'" class="ore-brick__lip" :class="lipClass" aria-hidden="true">
      <span
        v-if="led"
        class="ore-brick__led"
        :style="typeof led === 'string' ? { background: led } : undefined"
      />
    </span>
  </component>
</template>
