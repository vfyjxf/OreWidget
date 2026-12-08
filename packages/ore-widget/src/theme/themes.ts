import type {
  DeepPartial,
  OreBrickPalette,
  OreBuiltInThemeId,
  OreThemeDefinition,
  OreThemeTokens,
} from './types';

const REALMS_BRICK: OreBrickPalette = {
  border: '#1C0E38',
  face: '#7342C9',
  rim: '#B085FA',
  lipMid: '#4C268F',
  lipDeep: '#331766',
  faceHover: '#8452DB',
  rimHover: '#CCA8FF',
  lipMidHover: '#5B31A6',
  lipDeepHover: '#401E7D',
  faceActive: '#4C268F',
  text: '#FFFFFF',
  textShadow: '0 1px 0 rgba(28, 14, 56, 0.7)',
  semanticBorder: '#2C1457',
  semanticRim: '#D8BDFF',
  semanticFace: '#8452DB',
};

const GOLD_BRICK: OreBrickPalette = {
  border: '#2B1B05',
  face: '#D49B26',
  rim: '#FFE07D',
  lipMid: '#966812',
  lipDeep: '#6B480A',
  faceHover: '#E6AC32',
  rimHover: '#FFEDA8',
  lipMidHover: '#AD7A18',
  lipDeepHover: '#7D550D',
  faceActive: '#966812',
  text: '#1E1406',
  textShadow: '0 1px 0 rgba(255, 240, 180, 0.45)',
  semanticBorder: '#3D2707',
  semanticRim: '#FFF2BD',
  semanticFace: '#E6AC32',
};

const DANGER_BRICK: OreBrickPalette = {
  border: '#2B0B0D',
  face: '#B82E35',
  rim: '#E86B70',
  lipMid: '#7F1D22',
  lipDeep: '#5C1216',
  faceHover: '#CE3A42',
  rimHover: '#FF9499',
  lipMidHover: '#942429',
  lipDeepHover: '#6E181D',
  faceActive: '#7F1D22',
  text: '#FFFFFF',
  textShadow: '0 1px 0 rgba(43, 11, 13, 0.7)',
  semanticBorder: '#4D1014',
  semanticRim: '#FFA1A6',
  semanticFace: '#CE3A42',
};

const REALMS_BRICK_LIGHT: OreBrickPalette = {
  border: '#4D2B8C',
  face: '#7848CE',
  rim: '#B790FC',
  lipMid: '#5830A1',
  lipDeep: '#42227A',
  faceHover: '#8757DC',
  rimHover: '#D0AEFF',
  lipMidHover: '#663BB5',
  lipDeepHover: '#4E2A8F',
  faceActive: '#5830A1',
  text: '#FFFFFF',
  textShadow: '0 1px 0 rgba(54, 26, 102, 0.45)',
  semanticBorder: '#452480',
  semanticRim: '#D8BDFF',
  semanticFace: '#8757DC',
};

const GOLD_BRICK_LIGHT: OreBrickPalette = {
  border: '#8A6014',
  face: '#DBA32C',
  rim: '#FFE38A',
  lipMid: '#AE7A1B',
  lipDeep: '#8C6012',
  faceHover: '#E8B138',
  rimHover: '#FFF0B3',
  lipMidHover: '#BE8722',
  lipDeepHover: '#996A16',
  faceActive: '#AE7A1B',
  text: '#2B1D07',
  textShadow: '0 1px 0 rgba(255, 245, 204, 0.5)',
  semanticBorder: '#7A540E',
  semanticRim: '#FFF2BD',
  semanticFace: '#E8B138',
};

const DANGER_BRICK_LIGHT: OreBrickPalette = {
  border: '#7E2429',
  face: '#C2383F',
  rim: '#EE7B80',
  lipMid: '#94282E',
  lipDeep: '#741E23',
  faceHover: '#D4444C',
  rimHover: '#FF9EA3',
  lipMidHover: '#A63037',
  lipDeepHover: '#852429',
  faceActive: '#94282E',
  text: '#FFFFFF',
  textShadow: '0 1px 0 rgba(90, 20, 24, 0.45)',
  semanticBorder: '#751E23',
  semanticRim: '#FFA8AD',
  semanticFace: '#D4444C',
};

const LIGHT_NEUTRAL_BRICK: OreBrickPalette = {
  border: '#646B78',
  face: '#DCE0E6',
  rim: '#F7F9FC',
  lipMid: '#AAB0BC',
  lipDeep: '#8E95A3',
  faceHover: '#E7EBF0',
  rimHover: '#FFFFFF',
  lipMidHover: '#B6BCC8',
  lipDeepHover: '#9AA1AF',
  faceActive: '#B9BFCB',
  text: '#22262E',
  textShadow: 'none',
  semanticBorder: '#535A67',
  semanticRim: '#FFFFFF',
  semanticFace: '#E8ECF2',
};

const STONE_LIGHT_BRICK: OreBrickPalette = {
  border: '#23272F',
  face: '#D0D2D6',
  rim: '#F2F4F8',
  lipMid: '#9498A0',
  lipDeep: '#787C84',
  faceHover: '#DFE2E7',
  rimHover: '#FFFFFF',
  lipMidHover: '#A5A9B2',
  lipDeepHover: '#8A8E97',
  faceActive: '#9498A0',
  text: '#1E2126',
  textShadow: 'none',
  semanticBorder: '#3B424F',
  semanticRim: '#FFFFFF',
  semanticFace: '#E2E5EA',
};

/**
 * Built-in Theme 1: OreUI Dark (Classic Bedrock Charcoal Slate & Minecraft Emerald)
 */
export const ORE_DARK_THEME: OreThemeDefinition = {
  id: 'ore-dark',
  name: 'OreUI Dark',
  subtitle: 'Bedrock Classic Charcoal & Emerald',
  mode: 'dark',
  swatch: ['#1A1B1E', '#313235', '#484A4E', '#3C8527'],
  tokens: {
    bgPage: '#1A1B1E',
    bgPanel: '#313235',
    bgHeader: '#3C3E42',
    bgFooter: '#292A2D',
    bgInset: '#232427',
    bgElevated: '#414347',
    bgBackdrop: 'rgba(10, 11, 14, 0.76)',

    outerFrame: '#18191C',
    ctrlBorder: '#111215',
    panelTopHi: '#55575C',
    panelBotSh: '#1E1F22',
    ruleColor: '#3E4147',

    ink: '#F4F7FA',
    inkSecondary: '#D0D2D6',
    muted: '#A0A3AA',
    inkInverse: '#1E2126',

    brickNeutral: {
      border: '#121316',
      face: '#484A4E',
      rim: '#73767D',
      lipMid: '#313236',
      lipDeep: '#212225',
      faceHover: '#585A60',
      rimHover: '#8C9099',
      lipMidHover: '#3B3D42',
      lipDeepHover: '#2A2C30',
      faceActive: '#313236',
      text: '#F4F7FA',
      textShadow: '0 1px 0 rgba(0, 0, 0, 0.45)',
      semanticBorder: '#3B3F47',
      semanticRim: '#C8CDD6',
      semanticFace: '#565960',
    },
    brickPrimary: {
      border: '#12290C',
      face: '#3C8527',
      rim: '#68BD4F',
      lipMid: '#245716',
      lipDeep: '#183B0E',
      faceHover: '#499E30',
      rimHover: '#8AE070',
      lipMidHover: '#2E6B1D',
      lipDeepHover: '#1F4A13',
      faceActive: '#245716',
      text: '#F4F7FA',
      textShadow: '0 1px 0 rgba(18, 41, 12, 0.65)',
      semanticBorder: '#12290C',
      semanticRim: '#8AE872',
      semanticFace: '#45962E',
    },
    brickAccent: {
      border: '#0D213B',
      face: '#2B6CB0',
      rim: '#66A8F0',
      lipMid: '#1B497A',
      lipDeep: '#123254',
      faceHover: '#3780CC',
      rimHover: '#8AC0FA',
      lipMidHover: '#225A96',
      lipDeepHover: '#18406B',
      faceActive: '#1B497A',
      text: '#FFFFFF',
      textShadow: '0 1px 0 rgba(13, 33, 59, 0.6)',
      semanticBorder: '#0D213B',
      semanticRim: '#99CCFF',
      semanticFace: '#357CC7',
    },
    brickRealms: REALMS_BRICK,
    brickGold: GOLD_BRICK,
    brickDanger: DANGER_BRICK,
    brickStone: STONE_LIGHT_BRICK,

    trackOnBg: '#3C8527',
    trackOnBgHover: '#499E30',
    trackOnTop: '#1E4A12',
    trackOnBot: '#5BB542',
    trackOnShadow: '#183D0E',
    trackOffBg: '#26272B',
    trackOffBgHover: '#323439',
    trackOffTop: '#17181B',
    trackOffBot: '#3E4046',
    trackOffGlyph: '#9FA3AC',
    trackOffShadow: '#141517',

    thumbFace: '#5B5E64',
    thumbRim: '#969AA3',
    thumbGripShadow: '#393B40',
    thumbGripHighlight: '#838790',
    thumbLipMid: '#36383D',
    thumbLipDeep: '#242529',
    thumbFaceHover: '#6E727A',
    thumbRimHover: '#B5BAC4',
    thumbLipMidHover: '#43464D',
    thumbLipDeepHover: '#2E3036',
    thumbFocusFace: '#7A7E86',
    thumbFocusRim: '#BCC1CC',
    thumbFocusGripShadow: '#50535A',
    thumbFocusGripHighlight: '#A8AEB8',
    thumbFocusLipMid: '#4B4E54',
    thumbFocusLipDeep: '#32343A',
    semOnBorder: '#12290C',
    semOnBadgeRim: '#6BD676',
    semOnBadgeFace: '#46574C',
    semOnBadgeLipMid: '#2B3B30',
    semOnBadgeLipDeep: '#1D2921',
    semOnThumbRim: '#8AE893',
    semOnThumbFace: '#526B58',
    semOnThumbGripShadow: '#364A3B',
    semOnThumbGripHighlight: '#7ED487',
    semOnThumbLipMid: '#2F4234',
    semOnThumbLipDeep: '#1F2E23',

    contourWhite: '#F2F4F8',
    ledOn: '#5EC268',
    ledOnHover: '#82F28D',
    accent: '#52A535',
    accentSoft: 'rgba(82, 165, 53, 0.2)',
    success: '#52B848',
    warning: '#E5AA2E',
    danger: '#E0484D',
    info: '#4DA3F0',

    inputBg: '#212225',
    inputTopShadow: '#141517',

    slotBg: '#3C3E42',
    slotBgHover: '#4E5156',
    slotShadow: '#1E1F22',
    slotHighlight: '#676A70',

    tooltipBg: 'rgba(16, 4, 22, 0.95)',
    tooltipBorderOuter: '#0C0312',
    tooltipBorderInner: '#5229AB',
    tooltipText: '#F4F7FA',

    xpFill: '#7CE832',
    xpHighlight: '#B6FF7D',
    xpShadow: '#489E16',
    xpTrack: '#1B2118',
  },
};

/**
 * Built-in Theme 2: OreUI Light (Classic Bedrock Daylight Stone & Emerald)
 */
export const ORE_LIGHT_THEME: OreThemeDefinition = {
  id: 'ore-light',
  name: 'OreUI Light',
  subtitle: 'Bedrock Classic Stone & Emerald',
  mode: 'light',
  swatch: ['#C4C8D0', '#D9DCE2', '#F3F5F8', '#3C8527'],
  tokens: {
    bgPage: '#C4C8D0',
    bgPanel: '#D9DCE2',
    bgHeader: '#CED2D9',
    bgFooter: '#D1D5DC',
    bgInset: '#C6CBD3',
    bgElevated: '#E4E7EC',
    bgBackdrop: 'rgba(28, 32, 40, 0.44)',

    outerFrame: '#848B98',
    ctrlBorder: '#646B78',
    panelTopHi: '#F3F5F8',
    panelBotSh: '#AAB0BC',
    ruleColor: '#B8BDC7',

    ink: '#22262E',
    inkSecondary: '#434955',
    muted: '#5D6472',
    inkInverse: '#F4F7FA',

    brickNeutral: LIGHT_NEUTRAL_BRICK,
    brickPrimary: {
      border: '#2D6120',
      face: '#408C2A',
      rim: '#76D660',
      lipMid: '#2E691E',
      lipDeep: '#235216',
      faceHover: '#4CA333',
      rimHover: '#94EB80',
      lipMidHover: '#367824',
      lipDeepHover: '#295E1B',
      faceActive: '#2E691E',
      text: '#F6F9F5',
      textShadow: '0 1px 0 rgba(35, 82, 22, 0.48)',
      semanticBorder: '#28591C',
      semanticRim: '#B8F0AA',
      semanticFace: '#489A30',
    },
    brickAccent: {
      border: '#225387',
      face: '#3173B8',
      rim: '#73B1F2',
      lipMid: '#235891',
      lipDeep: '#1B4673',
      faceHover: '#3E84CE',
      rimHover: '#94C8FA',
      lipMidHover: '#2A67A8',
      lipDeepHover: '#215387',
      faceActive: '#235891',
      text: '#FFFFFF',
      textShadow: '0 1px 0 rgba(27, 70, 115, 0.45)',
      semanticBorder: '#1E4C7D',
      semanticRim: '#A8D4FF',
      semanticFace: '#3A7FC9',
    },
    brickRealms: REALMS_BRICK_LIGHT,
    brickGold: GOLD_BRICK_LIGHT,
    brickDanger: DANGER_BRICK_LIGHT,
    brickStone: {
      border: '#3E434E',
      face: '#545965',
      rim: '#7E8492',
      lipMid: '#3F444F',
      lipDeep: '#31353E',
      faceHover: '#626875',
      rimHover: '#9399A8',
      lipMidHover: '#4A505C',
      lipDeepHover: '#3A3F4A',
      faceActive: '#3F444F',
      text: '#F4F7FA',
      textShadow: 'none',
      semanticBorder: '#3E434E',
      semanticRim: '#C8CDD6',
      semanticFace: '#626875',
    },

    trackOnBg: '#408C2A',
    trackOnBgHover: '#4CA333',
    trackOnTop: '#295C1B',
    trackOnBot: '#61BA48',
    trackOnShadow: '#234F17',
    trackOffBg: '#8A909C',
    trackOffBgHover: '#989EAA',
    trackOffTop: '#6C727E',
    trackOffBot: '#A4AAB5',
    trackOffGlyph: '#EDF0F5',
    trackOffShadow: '#646A76',

    thumbFace: '#E2E6EC',
    thumbRim: '#FFFFFF',
    thumbGripShadow: '#B0B6C2',
    thumbGripHighlight: '#F7F9FC',
    thumbLipMid: '#A2A8B4',
    thumbLipDeep: '#888F9C',
    thumbFaceHover: '#EEF1F6',
    thumbRimHover: '#FFFFFF',
    thumbLipMidHover: '#B0B7C4',
    thumbLipDeepHover: '#959CA9',
    thumbFocusFace: '#F4F7FB',
    thumbFocusRim: '#FFFFFF',
    thumbFocusGripShadow: '#BCC3D0',
    thumbFocusGripHighlight: '#FFFFFF',
    thumbFocusLipMid: '#B4BCC9',
    thumbFocusLipDeep: '#99A1B0',
    semOnBorder: '#2D6120',
    semOnBadgeRim: '#B8F0AA',
    semOnBadgeFace: '#DAE3DA',
    semOnBadgeLipMid: '#98B096',
    semOnBadgeLipDeep: '#7C947A',
    semOnThumbRim: '#D8FAD0',
    semOnThumbFace: '#E9F2E8',
    semOnThumbGripShadow: '#A2BC9F',
    semOnThumbGripHighlight: '#FFFFFF',
    semOnThumbLipMid: '#9DB59A',
    semOnThumbLipDeep: '#80997E',

    contourWhite: '#FFFFFF',
    ledOn: '#357A22',
    ledOnHover: '#5CE046',
    accent: '#317520',
    accentSoft: 'rgba(60, 133, 39, 0.14)',
    success: '#2E7D1E',
    warning: '#B57B00',
    danger: '#B82E35',
    info: '#2466AD',

    inputBg: '#F1F3F7',
    inputTopShadow: '#CED3DC',

    slotBg: '#C5C9D1',
    slotBgHover: '#D3D7DF',
    slotShadow: '#9096A2',
    slotHighlight: '#F1F3F7',

    tooltipBg: 'rgba(18, 6, 26, 0.95)',
    tooltipBorderOuter: '#0C0312',
    tooltipBorderInner: '#5E2EE0',
    tooltipText: '#F4F7FA',

    xpFill: '#62D624',
    xpHighlight: '#B2FF7D',
    xpShadow: '#3A8A12',
    xpTrack: '#2C3328',
  },
};

export const ORE_THEMES: Record<OreBuiltInThemeId, OreThemeDefinition> = {
  'ore-dark': ORE_DARK_THEME,
  'ore-light': ORE_LIGHT_THEME,
};

export const ORE_THEME_LIST: OreThemeDefinition[] = Object.values(ORE_THEMES);

function deepMerge<T extends object>(base: T, patch: DeepPartial<T>): T {
  const result = { ...base } as Record<string, unknown>;
  for (const key of Object.keys(patch) as (keyof T)[]) {
    const pv = patch[key];
    if (pv === undefined) continue;
    const bv = base[key];
    if (
      pv !== null &&
      typeof pv === 'object' &&
      !Array.isArray(pv) &&
      bv !== null &&
      typeof bv === 'object' &&
      !Array.isArray(bv)
    ) {
      result[key as string] = deepMerge(bv as object, pv as DeepPartial<object>);
    } else {
      result[key as string] = pv;
    }
  }
  return result as T;
}

/**
 * Derive a custom OreUI theme from either built-in preset (`ore-dark` or `ore-light`).
 */
export function createOreTheme(
  base: OreBuiltInThemeId | OreThemeDefinition,
  overrides: {
    id: string;
    name: string;
    subtitle?: string;
    mode?: 'dark' | 'light';
    swatch?: [string, string, string, string];
    tokens?: DeepPartial<OreThemeTokens>;
  }
): OreThemeDefinition {
  const baseTheme = typeof base === 'string' ? ORE_THEMES[base] : base;
  return {
    id: overrides.id,
    name: overrides.name,
    subtitle: overrides.subtitle ?? baseTheme.subtitle,
    mode: overrides.mode ?? baseTheme.mode,
    swatch: overrides.swatch ?? baseTheme.swatch,
    tokens: overrides.tokens ? deepMerge(baseTheme.tokens, overrides.tokens) : { ...baseTheme.tokens },
  };
}

export function themeTokensToCssVars(t: OreThemeTokens): Record<string, string> {
  const vars: Record<string, string> = {
    '--ore-bg-page': t.bgPage,
    '--ore-bg-panel': t.bgPanel,
    '--ore-bg-header': t.bgHeader,
    '--ore-bg-footer': t.bgFooter,
    '--ore-bg-inset': t.bgInset,
    '--ore-bg-elevated': t.bgElevated,
    '--ore-bg-backdrop': t.bgBackdrop,

    '--ore-outer-frame': t.outerFrame,
    '--ore-ctrl-border': t.ctrlBorder,
    '--ore-panel-top-hi': t.panelTopHi,
    '--ore-panel-bot-sh': t.panelBotSh,
    '--ore-rule': t.ruleColor,

    '--ore-ink': t.ink,
    '--ore-ink-secondary': t.inkSecondary,
    '--ore-muted': t.muted,
    '--ore-ink-inverse': t.inkInverse,

    '--ore-tr-on-bg': t.trackOnBg,
    '--ore-tr-on-bg-hi': t.trackOnBgHover,
    '--ore-tr-on-top': t.trackOnTop,
    '--ore-tr-on-bot': t.trackOnBot,
    '--ore-tr-on-sh': t.trackOnShadow,
    '--ore-tr-off-bg': t.trackOffBg,
    '--ore-tr-off-bg-hi': t.trackOffBgHover,
    '--ore-tr-off-top': t.trackOffTop,
    '--ore-tr-off-bot': t.trackOffBot,
    '--ore-tr-off-glyph': t.trackOffGlyph,
    '--ore-tr-off-sh': t.trackOffShadow,

    '--ore-th-face': t.thumbFace,
    '--ore-th-rim': t.thumbRim,
    '--ore-th-grip-sh': t.thumbGripShadow,
    '--ore-th-grip-hi': t.thumbGripHighlight,
    '--ore-th-lip-mid': t.thumbLipMid,
    '--ore-th-lip-deep': t.thumbLipDeep,
    '--ore-th-face-hi': t.thumbFaceHover,
    '--ore-th-rim-hi': t.thumbRimHover,
    '--ore-th-lip-mid-hi': t.thumbLipMidHover,
    '--ore-th-lip-deep-hi': t.thumbLipDeepHover,
    '--ore-th-focus-face': t.thumbFocusFace,
    '--ore-th-focus-rim': t.thumbFocusRim,
    '--ore-th-focus-grip-sh': t.thumbFocusGripShadow,
    '--ore-th-focus-grip-hi': t.thumbFocusGripHighlight,
    '--ore-th-focus-lip-mid': t.thumbFocusLipMid,
    '--ore-th-focus-lip-deep': t.thumbFocusLipDeep,
    '--ore-sem-on-border': t.semOnBorder,
    '--ore-sem-on-badge-rim': t.semOnBadgeRim,
    '--ore-sem-on-badge-face': t.semOnBadgeFace,
    '--ore-sem-on-badge-lip-mid': t.semOnBadgeLipMid,
    '--ore-sem-on-badge-lip-deep': t.semOnBadgeLipDeep,
    '--ore-sem-on-thumb-rim': t.semOnThumbRim,
    '--ore-sem-on-thumb-face': t.semOnThumbFace,
    '--ore-sem-on-thumb-grip-sh': t.semOnThumbGripShadow,
    '--ore-sem-on-thumb-grip-hi': t.semOnThumbGripHighlight,
    '--ore-sem-on-thumb-lip-mid': t.semOnThumbLipMid,
    '--ore-sem-on-thumb-lip-deep': t.semOnThumbLipDeep,

    '--ore-contour-white': t.contourWhite,
    '--ore-led-on': t.ledOn,
    '--ore-led-on-hi': t.ledOnHover,
    '--ore-accent': t.accent,
    '--ore-accent-soft': t.accentSoft,
    '--ore-success': t.success,
    '--ore-warning': t.warning,
    '--ore-danger': t.danger,
    '--ore-info': t.info,

    '--ore-input-bg': t.inputBg,
    '--ore-input-top-sh': t.inputTopShadow,

    '--ore-slot-bg': t.slotBg,
    '--ore-slot-bg-hi': t.slotBgHover,
    '--ore-slot-sh': t.slotShadow,
    '--ore-slot-hi': t.slotHighlight,

    '--ore-tooltip-bg': t.tooltipBg,
    '--ore-tooltip-border-outer': t.tooltipBorderOuter,
    '--ore-tooltip-border-inner': t.tooltipBorderInner,
    '--ore-tooltip-text': t.tooltipText,

    '--ore-xp-fill': t.xpFill,
    '--ore-xp-hi': t.xpHighlight,
    '--ore-xp-sh': t.xpShadow,
    '--ore-xp-track': t.xpTrack,
  };

  const palettes = [
    ['neutral', t.brickNeutral],
    ['primary', t.brickPrimary],
    ['accent', t.brickAccent],
    ['realms', t.brickRealms],
    ['gold', t.brickGold],
    ['danger', t.brickDanger],
    ['stone', t.brickStone],
  ] as const;

  for (const [k, p] of palettes) {
    vars[`--ore-b-${k}-border`] = p.border;
    vars[`--ore-b-${k}-face`] = p.face;
    vars[`--ore-b-${k}-rim`] = p.rim;
    vars[`--ore-b-${k}-lip-mid`] = p.lipMid;
    vars[`--ore-b-${k}-lip-deep`] = p.lipDeep;
    vars[`--ore-b-${k}-face-hi`] = p.faceHover;
    vars[`--ore-b-${k}-rim-hi`] = p.rimHover;
    vars[`--ore-b-${k}-lip-mid-hi`] = p.lipMidHover;
    vars[`--ore-b-${k}-lip-deep-hi`] = p.lipDeepHover;
    vars[`--ore-b-${k}-face-act`] = p.faceActive;
    vars[`--ore-b-${k}-text`] = p.text;
    vars[`--ore-b-${k}-text-shadow`] = p.textShadow;
    vars[`--ore-b-${k}-sem-border`] = p.semanticBorder;
    vars[`--ore-b-${k}-sem-rim`] = p.semanticRim;
    vars[`--ore-b-${k}-sem-face`] = p.semanticFace;
  }

  return vars;
}
