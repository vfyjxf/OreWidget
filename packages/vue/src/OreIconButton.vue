<script setup lang="ts">
import OreButton from './OreButton.vue';
import OreIcon from './OreIcon.vue';
import type { OreButtonProps } from './base';
import type { OreIconName } from '../../ore-widget/src/icons/iconData';

const { icon, label, ...button } = defineProps<
  OreButtonProps & { icon?: OreIconName; label: string; loading?: boolean }
>();
</script>

<template>
  <OreButton v-bind="button" icon-only :aria-label="label">
    <slot><OreIcon v-if="icon" :name="icon" /></slot>
  </OreButton>
</template>
