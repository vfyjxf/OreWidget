<script setup lang="ts">
import { computed, provide } from 'vue';
import { ORE_THEMES, themeTokensToCssVars } from '../../ore-widget/src/theme/themes';
import type {
  OreBuiltInThemeId,
  OreThemeDefinition,
  OreHoverStyle,
  OreScale,
  OreFontMode,
  OreMotionMode,
} from '../../ore-widget/src/theme/types';
import { themeKey } from './theme';

const {
  theme = 'ore-dark',
  hoverStyle = 'lift',
  fontMode = 'ui',
  scale = 'normal',
  motion = 'smooth',
} = defineProps<{
  theme?: OreBuiltInThemeId | OreThemeDefinition;
  hoverStyle?: OreHoverStyle;
  fontMode?: OreFontMode;
  scale?: OreScale;
  motion?: OreMotionMode;
}>();

const active = computed(() => (typeof theme === 'string' ? ORE_THEMES[theme] : theme));
const variables = computed(() => themeTokensToCssVars(active.value.tokens));
provide(
  themeKey,
  computed(() => ({ theme: active.value, hoverStyle, fontMode, scale, motion })),
);
</script>

<template>
  <div
    class="ore-root"
    :style="variables"
    :data-ore-theme="active.id"
    :data-ore-mode="active.mode"
    :data-ore-hover="hoverStyle"
    :data-ore-font="fontMode"
    :data-ore-scale="scale"
    :data-ore-motion="motion"
  >
    <slot />
  </div>
</template>
