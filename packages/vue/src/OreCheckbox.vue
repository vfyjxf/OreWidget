<script setup lang="ts">
import OreIcon from './OreIcon.vue';
const checked = defineModel<boolean>({ default: false });
const { size = 'md' } = defineProps<{
  size?: 'sm' | 'md' | 'lg';
  indeterminate?: boolean;
  disabled?: boolean;
  label?: string;
  description?: string;
}>();
</script>

<template>
  <label class="ore-check-row" :data-disabled="disabled || undefined">
    <button
      type="button"
      role="checkbox"
      :aria-checked="indeterminate ? 'mixed' : checked"
      :disabled="disabled"
      @click="checked = !checked"
      class="ore-checkbox"
      :class="{ 'ore-checkbox--sm': size === 'sm', 'ore-checkbox--lg': size === 'lg' }"
    >
      <OreIcon
        v-if="checked || indeterminate"
        :name="indeterminate ? 'minus' : 'check'"
        :size="size === 'sm' ? 10 : size === 'lg' ? 15 : 12"
      />
    </button>
    <span v-if="label || description || $slots.default">
      <slot
        ><strong style="display: block; font-size: 13px">{{ label }}</strong></slot
      >
      <span v-if="description" style="display: block; font-size: 11.5px; color: var(--ore-muted)">{{
        description
      }}</span>
    </span>
  </label>
</template>
