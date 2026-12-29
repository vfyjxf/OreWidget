<script setup lang="ts">
import { computed, useId } from 'vue';
import type { OreTabItem } from './base';
import OreIcon from './OreIcon.vue';

const { items, orientation = 'horizontal' } = defineProps<{
  items: readonly OreTabItem[];
  orientation?: 'horizontal' | 'vertical';
  label: string;
}>();
const model = defineModel<string>();
const id = useId();
const enabled = computed(() => items.filter((item) => !item.disabled));
const active = computed(() => enabled.value.find((item) => item.id === model.value) ?? enabled.value[0]);

function navigate(event: KeyboardEvent) {
  const [back, forward] =
    orientation === 'horizontal' ? ['ArrowLeft', 'ArrowRight'] : ['ArrowUp', 'ArrowDown'];
  const tabs = enabled.value;
  if (!tabs.length || ![back, forward, 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  const index = tabs.findIndex((item) => item === active.value);
  const offset = event.key === back ? -1 : 1;
  const next =
    event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? tabs.length - 1
        : (index + offset + tabs.length) % tabs.length;
  model.value = tabs[next].id;
  const list = event.currentTarget as HTMLElement;
  list.querySelectorAll<HTMLButtonElement>('button[role="tab"]:enabled')[next].focus();
}
</script>

<template>
  <div class="ore-tabs" :class="'ore-tabs--' + orientation">
    <div
      class="ore-tabs__list"
      role="tablist"
      :aria-orientation="orientation"
      :aria-label="label"
      @keydown="navigate"
    >
      <button
        v-for="item in items"
        :key="item.id"
        type="button"
        role="tab"
        class="ore-tabs__tab"
        :id="id + '-tab-' + item.id"
        :aria-controls="id + '-panel'"
        :disabled="item.disabled"
        :data-active="item === active || undefined"
        :aria-selected="item === active"
        :tabindex="item === active ? 0 : -1"
        @click="model = item.id"
      >
        <slot name="tab" :item="item" :active="item === active">
          <OreIcon v-if="item.icon" :name="item.icon" :size="16" />{{ item.label }}
        </slot>
      </button>
    </div>
    <div
      v-if="active"
      :key="active.id"
      class="ore-tabs__panel"
      role="tabpanel"
      tabindex="0"
      :id="id + '-panel'"
      :aria-labelledby="id + '-tab-' + active.id"
    >
      <slot :item="active" />
    </div>
  </div>
</template>
