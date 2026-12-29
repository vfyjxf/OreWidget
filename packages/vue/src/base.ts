import type { OreIconName } from '../../ore-widget/src/icons/iconData';
import type { CSSProperties } from 'vue';
import type { OreHoverStyle } from '../../ore-widget/src/theme/types';

export type OreBrickTone =
  'neutral' | 'primary' | 'accent' | 'realms' | 'gold' | 'danger' | 'stone' | 'ghost';
export type OreBrickSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'hero';
export type OreBrickLipSize = 'none' | 'sm' | 'md' | 'lg';

export interface OreButtonProps {
  tone?: OreBrickTone;
  size?: OreBrickSize;
  lip?: OreBrickLipSize;
  selected?: boolean;
  led?: boolean | string;
  disabled?: boolean;
  fullWidth?: boolean;
  type?: 'button' | 'submit' | 'reset';
  hoverStyle?: OreHoverStyle;
  forceHover?: OreHoverStyle;
}

export interface OreBrickProps extends OreButtonProps {
  as?: 'div' | 'button' | 'span' | 'a';
  href?: string;
  interactive?: boolean;
  iconOnly?: boolean;
  pressed?: boolean;
  capClass?: string;
  capStyle?: CSSProperties;
  lipClass?: string;
}

export type OreSurfaceVariant =
  'window' | 'panel' | 'elevated' | 'header' | 'footer' | 'well' | 'toolbar' | 'card';
export const paddingSizes = { none: '0px', xs: '4px', sm: '8px', md: '12px', lg: '16px' };
export type OrePadding = keyof typeof paddingSizes;

export interface OreTabItem {
  id: string;
  label: string;
  icon?: OreIconName;
  disabled?: boolean;
}
