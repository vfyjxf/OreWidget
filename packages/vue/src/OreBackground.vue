<script setup lang="ts">
import { PATTERN_STYLES, type OreBackgroundPattern } from '../../ore-widget/src/base/patterns';
const {
  pattern = 'deepslate',
  vignette = true,
  dim = 0,
  animated = true,
} = defineProps<{
  pattern?: OreBackgroundPattern;
  vignette?: boolean;
  dim?: number;
  animated?: boolean;
}>();
</script>

<template>
  <div class="ore-pixel-crisp" style="position: relative; overflow: hidden" :style="PATTERN_STYLES[pattern]">
    <template v-if="pattern === 'panorama'">
      <div aria-hidden="true" class="sun" />
      <div aria-hidden="true" class="clouds" :class="{ animated }" />
      <div aria-hidden="true" class="hills" />
    </template>
    <div
      v-if="dim > 0"
      aria-hidden="true"
      style="inset: 0; background: #0a0b0e"
      :style="{ opacity: Math.min(0.92, dim) }"
    />
    <div
      v-if="vignette"
      aria-hidden="true"
      style="inset: 0; box-shadow: inset 0 0 64px rgba(0, 0, 0, 0.42)"
    />
    <div style="position: relative; z-index: 1"><slot /></div>
  </div>
</template>

<style scoped>
[aria-hidden] {
  position: absolute;
  pointer-events: none;
}
.sun {
  top: 18px;
  right: 14%;
  width: 32px;
  height: 32px;
  background: #fff7c2;
  box-shadow: 0 0 0 6px rgba(255, 247, 194, 0.28);
}
.clouds {
  top: 20px;
  left: 0;
  width: 200%;
  height: 28px;
  background: linear-gradient(
      90deg,
      #ffffffe6 0 56px,
      transparent 56px 120px,
      #ffffffd1 120px 210px,
      transparent 210px 290px
    )
    0 0/290px 14px repeat-x;
}
.animated {
  animation: ore-cloud-drift 28s linear infinite;
}
.hills {
  left: 0;
  right: 0;
  bottom: 32%;
  height: 28px;
  background: linear-gradient(
      90deg,
      #3c7828 0 64px,
      transparent 64px 96px,
      #478730 96px 190px,
      transparent 190px 240px,
      #356b22 240px 320px
    )
    0 0/320px 28px;
  opacity: 0.7;
}
</style>
