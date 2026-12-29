<script setup lang="ts">
import { ref, useTemplateRef } from 'vue';
import OreIcon from './OreIcon.vue';
import OreIconButton from './OreIconButton.vue';
import OreSurface from './OreSurface.vue';

const files = defineModel<File[]>({ default: () => [] });
const {
  title = 'Drop files here',
  subtitle = 'Or click to browse',
  disabled,
  multiple = true,
  removeLabel = 'Remove',
} = defineProps<{
  accept?: string;
  title?: string;
  subtitle?: string;
  disabled?: boolean;
  multiple?: boolean;
  removeLabel?: string;
}>();
const picker = useTemplateRef('picker');
const dragging = ref(false);

function add(list: FileList | null | undefined) {
  dragging.value = false;
  if (!list?.length || disabled || picker.value?.matches(':disabled')) return;
  files.value = multiple ? [...files.value, ...list] : [list[0]];
}

function select(event: Event) {
  const input = event.target as HTMLInputElement;
  add(input.files);
  input.value = '';
}
function remove(index: number) {
  if (!disabled) files.value = files.value.filter((_, i) => i !== index);
}
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 8px">
    <input
      ref="picker"
      type="file"
      hidden
      :multiple="multiple"
      :accept="accept"
      :disabled="disabled"
      @change="select"
    />
    <button
      type="button"
      class="ore-dropzone"
      :data-dragging="dragging || undefined"
      :disabled="disabled"
      style="font: inherit; color: inherit"
      @click="picker?.click()"
      @dragover.prevent="dragging = !disabled"
      @dragleave="dragging = false"
      @drop.prevent="add($event.dataTransfer?.files)"
    >
      <slot name="icon"><OreIcon name="book-quill" :size="28" /></slot>
      <span style="font-size: 13px; font-weight: 700">{{ title }}</span>
      <span v-if="subtitle" style="font-size: 11.5px; color: var(--ore-muted)">{{ subtitle }}</span>
    </button>
    <template v-for="(file, index) in files" :key="index">
      <slot name="file" :file="file" :index="index" :remove="() => remove(index)">
        <OreSurface variant="card" padding="sm" style="display: flex; align-items: center; gap: 8px">
          <OreIcon name="chest" :size="16" />
          <span style="flex: 1; overflow-wrap: anywhere">{{ file.name }}</span>
          <OreIconButton
            :label="removeLabel + ' ' + file.name"
            icon="close"
            size="xs"
            tone="ghost"
            :disabled="disabled"
            @click="remove(index)"
          />
        </OreSurface>
      </slot>
    </template>
  </div>
</template>
