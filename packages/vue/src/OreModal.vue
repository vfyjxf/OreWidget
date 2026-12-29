<script setup lang="ts">
import { useTemplateRef, watchPostEffect } from 'vue';
import OreWindow from './OreWindow.vue';

const open = defineModel<boolean>('open', { default: false });
const { maxWidth = 520, persistent } = defineProps<{
  title: string;
  subtitle?: string;
  maxWidth?: number;
  closeLabel?: string;
  persistent?: boolean;
}>();
const emit = defineEmits<{ close: [] }>();
const dialog = useTemplateRef<HTMLDialogElement>('dialog');

watchPostEffect(() => {
  const el = dialog.value;
  if (!el) return;
  if (open.value && !el.open) el.showModal();
  if (!open.value && el.open) el.close();
});

function dismiss() {
  if (persistent) return;
  open.value = false;
  emit('close');
}
</script>

<template>
  <dialog
    ref="dialog"
    class="ore-modal-backdrop"
    :aria-label="title"
    @cancel.prevent="dismiss"
    @click.self="dismiss"
  >
    <div v-if="open" class="ore-modal" :style="{ maxWidth: maxWidth + 'px' }">
      <OreWindow
        :title="title"
        :subtitle="subtitle"
        :closable="!persistent"
        :close-label="closeLabel"
        @close="dismiss"
      >
        <template #icon><slot name="icon" /></template>
        <slot />
        <template v-if="$slots.footer" #footer><slot name="footer" /></template>
      </OreWindow>
    </div>
  </dialog>
</template>

<style scoped>
dialog.ore-modal-backdrop {
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  border: 0;
  margin: 0;
  color: inherit;
}
dialog:not([open]) {
  display: none;
}
dialog::backdrop {
  background: transparent;
}
.ore-modal {
  overflow: auto;
}
</style>
