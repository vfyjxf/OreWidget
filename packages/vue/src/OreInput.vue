<script setup lang="ts">
import { useId, useTemplateRef } from 'vue';
import FieldShell from './FieldShell.vue';
import OreIcon from './OreIcon.vue';

defineOptions({ inheritAttrs: false });
const model = defineModel<string>({ default: '' });
const { id = useId(), clearLabel = 'Clear' } = defineProps<{
  id?: string;
  label?: string;
  hint?: string;
  error?: string;
  size?: 'sm' | 'md' | 'lg';
  clearable?: boolean;
  clearLabel?: string;
  disabled?: boolean;
  readonly?: boolean;
}>();
const input = useTemplateRef('input');
function clear() {
  model.value = '';
  input.value?.focus();
}
defineExpose({ input });
</script>

<template>
  <FieldShell :id="id" :label="label" :hint="hint" :error="error" :size="size">
    <slot name="prefix" />
    <input
      ref="input"
      v-model="model"
      class="ore-input-native"
      :id="id"
      :disabled="disabled"
      :readonly="readonly"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="error || hint ? id + '-help' : undefined"
      v-bind="$attrs"
    />
    <button
      v-if="clearable && model && !disabled && !readonly"
      type="button"
      :aria-label="clearLabel"
      style="background: none; border: 0; padding: 2px; cursor: pointer; color: var(--ore-muted)"
      @click="clear"
    >
      <OreIcon name="close" :size="12" />
    </button>
    <slot name="suffix" />
  </FieldShell>
</template>
