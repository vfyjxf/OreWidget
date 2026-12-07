export type OreBuiltInThemeId = 'ore-dark' | 'ore-light';

export type OreThemeMode = 'dark' | 'light';

/**
 * 4 authentic OreUI hover highlight strategies:
 * - 'lift'     (H1): Native tone lift — face, 4-sided rim, and lip brighten harmoniously (cleanest for toolbars)
 * - 'contour'  (H2): Bedrock stepped silhouette white border — crisp 2px outer outline hugging stepped geometry
 * - 'thumb'    (H3): Focused thumb / handle lift — calm chrome, lifted bright thumb & glowing LED bar
 * - 'semantic' (H4): Semantic inner rim glow — active/primary tints 4-sided inner rim semantically, off/neutral silver
 */
export type OreHoverStyle = 'lift' | 'contour' | 'thumb' | 'semantic';

export type OreFontMode = 'ui' | 'pixel';
export type OreScale = 'compact' | 'normal' | 'comfortable';
export type OreMotionMode = 'pixel' | 'smooth';

export interface OreBrickPalette {
  border: string;
  face: string;
  rim: string;
  lipMid: string;
  lipDeep: string;
  faceHover: string;
  rimHover: string;
  lipMidHover: string;
  lipDeepHover: string;
  faceActive: string;
  text: string;
  textShadow: string;
  semanticBorder: string;
  semanticRim: string;
  semanticFace: string;
}

export interface OreThemeTokens {
  // Page & Window / Panel Surfaces
  bgPage: string;
  bgPanel: string;
  bgHeader: string;
  bgFooter: string;
  bgInset: string;
  bgElevated: string;
  bgBackdrop: string;

  // Frame, Top Highlight & Bottom Ledge
  outerFrame: string;
  ctrlBorder: string;
  panelTopHi: string;
  panelBotSh: string;
  ruleColor: string;

  // Typography
  ink: string;
  inkSecondary: string;
  muted: string;
  inkInverse: string;

  // Brick Semantic Palettes (unified 2px border + 4-sided 2px rim + 4+2px lip)
  brickNeutral: OreBrickPalette;
  brickPrimary: OreBrickPalette;
  brickAccent: OreBrickPalette;
  brickRealms: OreBrickPalette;
  brickGold: OreBrickPalette;
  brickDanger: OreBrickPalette;
  brickStone: OreBrickPalette;

  // Recessed Track (Switch / Slider / Progress)
  trackOnBg: string;
  trackOnBgHover: string;
  trackOnTop: string;
  trackOnBot: string;
  trackOnShadow: string;
  trackOffBg: string;
  trackOffBgHover: string;
  trackOffTop: string;
  trackOffBot: string;
  trackOffGlyph: string;
  trackOffShadow: string;

  // Elevated Thumb (Switch / Slider knob with grip ridges)
  thumbFace: string;
  thumbRim: string;
  thumbGripShadow: string;
  thumbGripHighlight: string;
  thumbLipMid: string;
  thumbLipDeep: string;
  thumbFaceHover: string;
  thumbRimHover: string;
  thumbLipMidHover: string;
  thumbLipDeepHover: string;
  // H3 Focused Thumb harmonious lifted palette
  thumbFocusFace: string;
  thumbFocusRim: string;
  thumbFocusGripShadow: string;
  thumbFocusGripHighlight: string;
  thumbFocusLipMid: string;
  thumbFocusLipDeep: string;
  // H4 Semantic ON harmonious tinted palette
  semOnBorder: string;
  semOnBadgeRim: string;
  semOnBadgeFace: string;
  semOnBadgeLipMid: string;
  semOnBadgeLipDeep: string;
  semOnThumbRim: string;
  semOnThumbFace: string;
  semOnThumbGripShadow: string;
  semOnThumbGripHighlight: string;
  semOnThumbLipMid: string;
  semOnThumbLipDeep: string;

  // Hover & Highlight Accents
  contourWhite: string;
  ledOn: string;
  ledOnHover: string;
  accent: string;
  accentSoft: string;
  success: string;
  warning: string;
  danger: string;
  info: string;

  // Clean Recessed Input
  inputBg: string;
  inputTopShadow: string;

  // Inventory Slot Well
  slotBg: string;
  slotBgHover: string;
  slotShadow: string;
  slotHighlight: string;

  // Classic Minecraft Purple Tooltip
  tooltipBg: string;
  tooltipBorderOuter: string;
  tooltipBorderInner: string;
  tooltipText: string;

  // HUD Meters
  xpFill: string;
  xpHighlight: string;
  xpShadow: string;
  xpTrack: string;
}

export interface OreThemeDefinition {
  id: string;
  name: string;
  subtitle: string;
  mode: OreThemeMode;
  swatch: [string, string, string, string];
  tokens: OreThemeTokens;
}

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};
