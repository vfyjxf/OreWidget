import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ORE_THEMES, ORE_THEME_LIST, themeTokensToCssVars } from './themes';
import type {
  OreBuiltInThemeId,
  OreFontMode,
  OreHoverStyle,
  OreMotionMode,
  OreScale,
  OreThemeDefinition,
} from './types';

export interface OreThemeContextValue {
  theme: OreThemeDefinition;
  themeId: string;
  setTheme: (theme: OreBuiltInThemeId | OreThemeDefinition | string) => void;
  themes: OreThemeDefinition[];
  hoverStyle: OreHoverStyle;
  setHoverStyle: (style: OreHoverStyle) => void;
  fontMode: OreFontMode;
  setFontMode: (mode: OreFontMode) => void;
  scale: OreScale;
  setScale: (scale: OreScale) => void;
  motion: OreMotionMode;
  setMotion: (mode: OreMotionMode) => void;
}

const OreThemeContext = createContext<OreThemeContextValue | null>(null);

export interface OreThemeProviderProps {
  theme?: OreBuiltInThemeId | OreThemeDefinition | string;
  defaultTheme?: OreBuiltInThemeId | OreThemeDefinition;
  customThemes?: OreThemeDefinition[];
  hoverStyle?: OreHoverStyle;
  defaultHoverStyle?: OreHoverStyle;
  defaultFontMode?: OreFontMode;
  defaultScale?: OreScale;
  /** Animation style: 'pixel' (stepped retro frame motion) or 'smooth' (modern fluid spring/cubic-bezier motion) */
  motion?: OreMotionMode;
  defaultMotion?: OreMotionMode;
  applyToRoot?: boolean;
  onThemeChange?: (theme: OreThemeDefinition) => void;
  onHoverStyleChange?: (style: OreHoverStyle) => void;
  onMotionChange?: (mode: OreMotionMode) => void;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export function OreThemeProvider({
  theme: controlledTheme,
  defaultTheme = 'ore-dark',
  customThemes = [],
  hoverStyle: controlledHoverStyle,
  defaultHoverStyle = 'lift',
  defaultFontMode = 'ui',
  defaultScale = 'normal',
  motion: controlledMotion,
  defaultMotion = 'smooth',
  applyToRoot = true,
  onThemeChange,
  onHoverStyleChange,
  onMotionChange,
  className,
  style,
  children,
}: OreThemeProviderProps) {
  const allThemes = useMemo(() => {
    const map = new Map<string, OreThemeDefinition>();
    for (const t of ORE_THEME_LIST) map.set(t.id, t);
    for (const t of customThemes) map.set(t.id, t);
    return map;
  }, [customThemes]);

  const resolveTheme = (input: OreBuiltInThemeId | OreThemeDefinition | string): OreThemeDefinition => {
    if (typeof input !== 'string') return input;
    return allThemes.get(input) ?? ORE_THEMES['ore-dark'];
  };

  const [internalTheme, setInternalTheme] = useState<OreThemeDefinition>(() =>
    resolveTheme(controlledTheme ?? defaultTheme)
  );
  const [internalHover, setInternalHover] = useState<OreHoverStyle>(
    controlledHoverStyle ?? defaultHoverStyle
  );
  const [fontMode, setFontMode] = useState<OreFontMode>(defaultFontMode);
  const [scale, setScale] = useState<OreScale>(defaultScale);
  const [internalMotion, setInternalMotion] = useState<OreMotionMode>(controlledMotion ?? defaultMotion);

  const activeTheme = controlledTheme ? resolveTheme(controlledTheme) : internalTheme;
  const activeHover = controlledHoverStyle ?? internalHover;
  const activeMotion = controlledMotion ?? internalMotion;
  const cssVars = useMemo(() => themeTokensToCssVars(activeTheme.tokens), [activeTheme]);

  useEffect(() => {
    if (!applyToRoot || typeof document === 'undefined') return;
    const root = document.documentElement;
    root.setAttribute('data-ore-theme', activeTheme.id);
    root.setAttribute('data-ore-mode', activeTheme.mode);
    root.setAttribute('data-ore-hover', activeHover);
    root.setAttribute('data-ore-font', fontMode);
    root.setAttribute('data-ore-scale', scale);
    root.setAttribute('data-ore-motion', activeMotion);
    for (const [key, val] of Object.entries(cssVars)) {
      root.style.setProperty(key, val);
    }
  }, [applyToRoot, activeTheme, activeHover, activeMotion, cssVars, fontMode, scale]);

  const handleSetTheme = (next: OreBuiltInThemeId | OreThemeDefinition | string) => {
    const resolved = resolveTheme(next);
    if (!controlledTheme) setInternalTheme(resolved);
    onThemeChange?.(resolved);
  };

  const handleSetHover = (next: OreHoverStyle) => {
    if (!controlledHoverStyle) setInternalHover(next);
    onHoverStyleChange?.(next);
  };

  const handleSetMotion = (next: OreMotionMode) => {
    if (!controlledMotion) setInternalMotion(next);
    onMotionChange?.(next);
  };

  const value = useMemo<OreThemeContextValue>(
    () => ({
      theme: activeTheme,
      themeId: activeTheme.id,
      setTheme: handleSetTheme,
      themes: Array.from(allThemes.values()),
      hoverStyle: activeHover,
      setHoverStyle: handleSetHover,
      fontMode,
      setFontMode,
      scale,
      setScale,
      motion: activeMotion,
      setMotion: handleSetMotion,
    }),
    [activeTheme, allThemes, activeHover, activeMotion, fontMode, scale]
  );

  return (
    <OreThemeContext.Provider value={value}>
      <div
        className={`ore-root${className ? ` ${className}` : ''}`}
        data-ore-theme={activeTheme.id}
        data-ore-mode={activeTheme.mode}
        data-ore-hover={activeHover}
        data-ore-font={fontMode}
        data-ore-scale={scale}
        data-ore-motion={activeMotion}
        style={{ ...(cssVars as React.CSSProperties), ...style }}
      >
        {children}
      </div>
    </OreThemeContext.Provider>
  );
}

export function useOreTheme(): OreThemeContextValue {
  const ctx = useContext(OreThemeContext);
  if (!ctx) {
    return {
      theme: ORE_THEMES['ore-dark'],
      themeId: 'ore-dark',
      setTheme: () => {},
      themes: ORE_THEME_LIST,
      hoverStyle: 'lift',
      setHoverStyle: () => {},
      fontMode: 'ui',
      setFontMode: () => {},
      scale: 'normal',
      setScale: () => {},
      motion: 'smooth',
      setMotion: () => {},
    };
  }
  return ctx;
}
