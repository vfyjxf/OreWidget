import { inject, type ComputedRef, type InjectionKey } from 'vue';
import type {
  OreThemeDefinition,
  OreHoverStyle,
  OreScale,
  OreFontMode,
  OreMotionMode,
} from '../../ore-widget/src/theme/types';

export interface OreThemeContext {
  theme: OreThemeDefinition;
  hoverStyle: OreHoverStyle;
  fontMode: OreFontMode;
  scale: OreScale;
  motion: OreMotionMode;
}

export const themeKey: InjectionKey<ComputedRef<OreThemeContext>> = Symbol('OreTheme');

export function useOreTheme() {
  const theme = inject(themeKey);
  if (!theme) throw new Error('useOreTheme() requires an OreThemeProvider ancestor.');
  return theme;
}
