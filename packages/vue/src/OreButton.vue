<script setup lang="ts">
import OreBrick from './OreBrick.vue';
import OreSpinner from './OreSpinner.vue';
import type { OreButtonProps } from './base';

const { loading, iconOnly, ...brick } = defineProps<
  OreButtonProps & { loading?: boolean; iconOnly?: boolean }
>();
</script>

<template>
  <OreBrick
    v-bind="brick"
    as="button"
    interactive
    :icon-only="iconOnly"
    :disabled="brick.disabled || loading"
    :aria-busy="loading || undefined"
  >
    <OreSpinner v-if="loading" />
    <slot v-else name="iconLeft" />
    <span v-if="$slots.default && !iconOnly"><slot /></span>
    <slot v-else-if="!loading" />
    <slot v-if="!loading" name="iconRight" />
  </OreBrick>
</template>
