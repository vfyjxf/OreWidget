<script setup lang="ts">
import { computed } from 'vue';
import {
  glyphRects,
  resolveIcon,
  type OreGlyphIconName,
  type OreIconName,
} from '../../ore-widget/src/icons/iconData';

const {
  name,
  size = 20,
  dimmed,
  ariaLabel,
} = defineProps<{
  name: OreIconName;
  size?: number;
  dimmed?: boolean;
  ariaLabel?: string;
}>();
const asset = computed(() => resolveIcon(name, size));
const rects = computed(() => glyphRects(name as OreGlyphIconName));
</script>

<template>
  <img
    v-if="asset.src"
    :src="asset.src"
    :alt="ariaLabel ?? ''"
    :aria-hidden="ariaLabel ? undefined : true"
    :width="size"
    :height="size"
    draggable="false"
    :class="[
      asset.pixelated ? 'ore-pixel-crisp' : 'ore-pixel-smooth',
      { 'ore-icon--mono-white': asset.monoWhite },
    ]"
    :style="{
      display: 'inline-block',
      objectFit: 'contain',
      flexShrink: 0,
      width: size + 'px',
      height: size + 'px',
      filter: dimmed || asset.dimmed ? 'grayscale(0.8) brightness(0.84) contrast(0.92)' : undefined,
    }"
  />
  <svg
    v-else
    :width="size"
    :height="size"
    viewBox="0 0 16 16"
    fill="none"
    shape-rendering="crispEdges"
    class="ore-pixel-crisp"
    :style="{
      display: 'inline-block',
      flexShrink: 0,
      filter: dimmed ? 'grayscale(0.8) brightness(0.84)' : undefined,
    }"
    :aria-label="ariaLabel"
    :aria-hidden="ariaLabel ? undefined : true"
    role="img"
  >
    <rect
      v-for="([x, y, w, h, fill], index) in rects"
      :key="index"
      :x="x"
      :y="y"
      :width="w"
      :height="h"
      :fill="fill"
    />
  </svg>
</template>
