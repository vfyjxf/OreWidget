<script setup lang="ts">
import OreBrick from './OreBrick.vue';
import OreTrack from './OreTrack.vue';
import OreThumb from './OreThumb.vue';
import OreIcon from './OreIcon.vue';
import type { OreHoverStyle } from '../../ore-widget/src/theme/types';

defineOptions({ inheritAttrs: false });
const checked = defineModel<boolean>({ default: false });
const {
  size = 'md',
  variant = 'default',
  shape = 'stepped',
  onLabel = 'ON',
  offLabel = 'OFF',
  badgeLed = true,
} = defineProps<{
  size?: 'xs' | 'sm' | 'md' | 'lg';
  variant?: 'default' | 'hardcore' | 'realms' | 'redstone' | 'gold';
  shape?: 'stepped' | 'flush' | 'labeled' | 'lever';
  onLabel?: string;
  offLabel?: string;
  label?: string;
  description?: string;
  disabled?: boolean;
  locked?: boolean;
  fullWidth?: boolean;
  badgeLed?: boolean;
  hoverStyle?: OreHoverStyle;
  forceHover?: OreHoverStyle;
}>();
const colors = {
  default: true,
  hardcore: '#F0565E',
  realms: '#B085FA',
  redstone: '#FF4747',
  gold: '#FFE07D',
};
</script>

<template>
  <div class="ore-switch-field" :class="{ 'ore-switch-field--full': fullWidth }">
    <div v-if="label || description" style="min-width: 0">
      <strong v-if="label" style="font-size: 13px">{{ label }}</strong>
      <div v-if="description" style="color: var(--ore-muted); font-size: 11.5px">{{ description }}</div>
    </div>
    <button
      type="button"
      role="switch"
      :aria-checked="checked"
      :aria-label="label"
      :disabled="disabled || locked"
      :data-ore-hover="hoverStyle"
      :data-force-hover="forceHover"
      class="ore-switch"
      v-bind="$attrs"
      :class="[
        shape !== 'lever' && 'ore-switch--' + size,
        shape !== 'stepped' && 'ore-switch--shape-' + shape,
        variant !== 'default' && 'ore-switch--' + variant,
        { 'ore-switch--locked': locked, 'ore-switch--has-badge': shape === 'stepped' && $slots.badge },
      ]"
      @click="checked = !checked"
    >
      <span v-if="shape === 'lever'" class="ore-switch__rocker">
        <span class="ore-switch__rocker-half" :data-active="!checked || undefined"
          ><span class="ore-switch__rocker-cap">{{ offLabel }}</span></span
        >
        <span class="ore-switch__rocker-half ore-switch__rocker-half--on" :data-active="checked || undefined"
          ><span class="ore-switch__rocker-cap">{{ onLabel }}</span></span
        >
      </span>
      <template v-else>
        <template v-if="shape === 'stepped'">
          <span class="ore-switch__contour" aria-hidden="true">
            <span v-if="$slots.badge" class="ore-switch__contour-badge" />
            <span class="ore-switch__contour-track" /><span class="ore-switch__contour-thumb" />
          </span>
          <OreBrick
            v-if="$slots.badge"
            as="span"
            class="ore-switch__badge"
            :lip="size === 'lg' ? 'md' : 'sm'"
            :led="badgeLed && checked && colors[variant]"
          >
            <slot name="badge" :checked="checked" />
          </OreBrick>
        </template>
        <OreTrack :active="checked" class="ore-switch__track">
          <template v-if="shape === 'labeled'">
            <span class="ore-switch__text ore-switch__text--on" aria-hidden="true">{{ onLabel }}</span>
            <span class="ore-switch__text ore-switch__text--off" aria-hidden="true">{{ offLabel }}</span>
          </template>
          <template v-else>
            <span class="ore-switch__glyph-on" aria-hidden="true" /><span
              class="ore-switch__glyph-off"
              aria-hidden="true"
            />
          </template>
          <OreThumb :ridges="size === 'xs' || size === 'sm' ? 1 : 2" class="ore-switch__thumb">
            <OreIcon v-if="locked" name="lock" :size="{ xs: 9, sm: 10, md: 12, lg: 14 }[size]" />
            <slot v-else name="thumb" :checked="checked" />
          </OreThumb>
        </OreTrack>
      </template>
    </button>
  </div>
</template>
