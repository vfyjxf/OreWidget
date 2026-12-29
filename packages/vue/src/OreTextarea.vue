<script setup lang="ts">
import { useId, useTemplateRef } from 'vue';
import FieldShell from './FieldShell.vue';

defineOptions({ inheritAttrs: false });
const model = defineModel<string>({ default: '' });
const { id = useId(), rows = 3 } = defineProps<{
  id?: string;
  label?: string;
  hint?: string;
  error?: string;
  rows?: number;
}>();
const textarea = useTemplateRef('textarea');
defineExpose({ textarea });
</script>

<template>
  <FieldShell :id="id" :label="label" :hint="hint" :error="error" multiline>
    <textarea
      ref="textarea"
      v-model="model"
      :id="id"
      class="ore-input-native"
      style="resize: vertical; padding: 0"
      :rows="rows"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="error || hint ? id + '-help' : undefined"
      v-bind="$attrs"
    />
  </FieldShell>
</template>
