import React from 'react';

export type OreIconName =
  | 'chest'
  | 'chest-dim'
  | 'play'
  | 'gear'
  | 'search'
  | 'plus'
  | 'minus'
  | 'check'
  | 'close'
  | 'chevron-down'
  | 'chevron-up'
  | 'chevron-left'
  | 'chevron-right'
  | 'undo'
  | 'redo'
  | 'trash'
  | 'globe'
  | 'users'
  | 'lock'
  | 'unlock'
  | 'star'
  | 'crown'
  | 'volume-on'
  | 'volume-off'
  | 'warning'
  | 'info'
  | 'sparkle'
  | 'layers'
  | 'copy'
  | 'sun'
  | 'moon'
  | 'sword'
  | 'pickaxe'
  | 'heart'
  | 'heart-empty'
  | 'armor'
  | 'armor-empty'
  | 'hunger'
  | 'hunger-empty';

export interface OreIconProps extends React.SVGAttributes<SVGSVGElement> {
  name: OreIconName;
  size?: number;
}

/**
 * Crisp integer-pixel SVG icon set (`shape-rendering="crispEdges"`).
 * Includes authentic multi-tone Minecraft icons (chest, heart, armor, hunger)
 * plus currentColor monochrome UI glyphs for OreUI toolbars and controls.
 */
export function OreIcon({ name, size = 16, className, style, ...rest }: OreIconProps) {
  const is20 = name === 'chest' || name === 'chest-dim';
  const viewBox = is20 ? '0 0 20 20' : '0 0 16 16';

  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      fill="none"
      shapeRendering="crispEdges"
      className={`ore-pixel-crisp${className ? ` ${className}` : ''}`}
      style={{ display: 'inline-block', flexShrink: 0, ...style }}
      aria-hidden={rest['aria-label'] ? undefined : true}
      {...rest}
    >
      {renderIconPixels(name)}
    </svg>
  );
}

function renderIconPixels(name: OreIconName): React.ReactNode {
  switch (name) {
    case 'chest':
      return (
        <>
          <rect x="0" y="0" width="20" height="20" fill="#211307" />
          <rect x="2" y="2" width="16" height="2" fill="#EBB660" />
          <rect x="2" y="4" width="16" height="4" fill="#CE903F" />
          <rect x="2" y="8" width="16" height="2" fill="#472B11" />
          <rect x="2" y="10" width="16" height="6" fill="#AD742E" />
          <rect x="2" y="16" width="16" height="2" fill="#82521A" />
          <rect x="8" y="6" width="4" height="4" fill="#F4F8FC" />
          <rect x="8" y="10" width="4" height="2" fill="#9FAAB8" />
          <rect x="8" y="12" width="4" height="2" fill="#472B11" />
        </>
      );
    case 'chest-dim':
      return (
        <>
          <rect x="0" y="0" width="20" height="20" fill="#2E3036" />
          <rect x="2" y="2" width="16" height="2" fill="#A89A86" />
          <rect x="2" y="4" width="16" height="4" fill="#8F8270" />
          <rect x="2" y="8" width="16" height="2" fill="#474038" />
          <rect x="2" y="10" width="16" height="6" fill="#7A6E5F" />
          <rect x="2" y="16" width="16" height="2" fill="#61574B" />
          <rect x="8" y="6" width="4" height="4" fill="#CED4DE" />
          <rect x="8" y="10" width="4" height="2" fill="#858E9C" />
          <rect x="8" y="12" width="4" height="2" fill="#474038" />
        </>
      );
    case 'play':
      return (
        <>
          <rect x="4" y="2" width="2" height="12" fill="currentColor" />
          <rect x="6" y="3" width="2" height="10" fill="currentColor" />
          <rect x="8" y="4" width="2" height="8" fill="currentColor" />
          <rect x="10" y="5" width="2" height="6" fill="currentColor" />
          <rect x="12" y="7" width="2" height="2" fill="currentColor" />
        </>
      );
    case 'gear':
      return (
        <>
          <rect x="6" y="1" width="4" height="2" fill="currentColor" />
          <rect x="6" y="13" width="4" height="2" fill="currentColor" />
          <rect x="1" y="6" width="2" height="4" fill="currentColor" />
          <rect x="13" y="6" width="2" height="4" fill="currentColor" />
          <rect x="3" y="3" width="10" height="10" fill="currentColor" />
          <rect x="6" y="6" width="4" height="4" fill="var(--ore-bg-panel, #313235)" />
        </>
      );
    case 'search':
      return (
        <>
          <rect x="4" y="2" width="6" height="2" fill="currentColor" />
          <rect x="2" y="4" width="2" height="6" fill="currentColor" />
          <rect x="10" y="4" width="2" height="6" fill="currentColor" />
          <rect x="4" y="10" width="6" height="2" fill="currentColor" />
          <rect x="10" y="10" width="2" height="2" fill="currentColor" />
          <rect x="12" y="12" width="2" height="2" fill="currentColor" />
        </>
      );
    case 'plus':
      return (
        <>
          <rect x="7" y="3" width="2" height="10" fill="currentColor" />
          <rect x="3" y="7" width="10" height="2" fill="currentColor" />
        </>
      );
    case 'minus':
      return <rect x="3" y="7" width="10" height="2" fill="currentColor" />;
    case 'check':
      return (
        <>
          <rect x="2" y="8" width="2" height="2" fill="currentColor" />
          <rect x="4" y="10" width="2" height="2" fill="currentColor" />
          <rect x="6" y="10" width="2" height="2" fill="currentColor" />
          <rect x="8" y="8" width="2" height="2" fill="currentColor" />
          <rect x="10" y="6" width="2" height="2" fill="currentColor" />
          <rect x="12" y="4" width="2" height="2" fill="currentColor" />
        </>
      );
    case 'close':
      return (
        <>
          <rect x="3" y="3" width="2" height="2" fill="currentColor" />
          <rect x="5" y="5" width="2" height="2" fill="currentColor" />
          <rect x="7" y="7" width="2" height="2" fill="currentColor" />
          <rect x="9" y="9" width="2" height="2" fill="currentColor" />
          <rect x="11" y="11" width="2" height="2" fill="currentColor" />
          <rect x="11" y="3" width="2" height="2" fill="currentColor" />
          <rect x="9" y="5" width="2" height="2" fill="currentColor" />
          <rect x="5" y="9" width="2" height="2" fill="currentColor" />
          <rect x="3" y="11" width="2" height="2" fill="currentColor" />
        </>
      );
    case 'chevron-down':
      return (
        <>
          <rect x="3" y="5" width="2" height="2" fill="currentColor" />
          <rect x="5" y="7" width="2" height="2" fill="currentColor" />
          <rect x="7" y="9" width="2" height="2" fill="currentColor" />
          <rect x="9" y="7" width="2" height="2" fill="currentColor" />
          <rect x="11" y="5" width="2" height="2" fill="currentColor" />
        </>
      );
    case 'chevron-up':
      return (
        <>
          <rect x="3" y="9" width="2" height="2" fill="currentColor" />
          <rect x="5" y="7" width="2" height="2" fill="currentColor" />
          <rect x="7" y="5" width="2" height="2" fill="currentColor" />
          <rect x="9" y="7" width="2" height="2" fill="currentColor" />
          <rect x="11" y="9" width="2" height="2" fill="currentColor" />
        </>
      );
    case 'chevron-right':
      return (
        <>
          <rect x="5" y="3" width="2" height="2" fill="currentColor" />
          <rect x="7" y="5" width="2" height="2" fill="currentColor" />
          <rect x="9" y="7" width="2" height="2" fill="currentColor" />
          <rect x="7" y="9" width="2" height="2" fill="currentColor" />
          <rect x="5" y="11" width="2" height="2" fill="currentColor" />
        </>
      );
    case 'chevron-left':
      return (
        <>
          <rect x="9" y="3" width="2" height="2" fill="currentColor" />
          <rect x="7" y="5" width="2" height="2" fill="currentColor" />
          <rect x="5" y="7" width="2" height="2" fill="currentColor" />
          <rect x="7" y="9" width="2" height="2" fill="currentColor" />
          <rect x="9" y="11" width="2" height="2" fill="currentColor" />
        </>
      );
    case 'undo':
      return (
        <>
          <rect x="5" y="3" width="2" height="2" fill="currentColor" />
          <rect x="3" y="5" width="2" height="2" fill="currentColor" />
          <rect x="5" y="7" width="2" height="2" fill="currentColor" />
          <rect x="5" y="5" width="7" height="2" fill="currentColor" />
          <rect x="12" y="7" width="2" height="4" fill="currentColor" />
          <rect x="7" y="11" width="5" height="2" fill="currentColor" />
        </>
      );
    case 'redo':
      return (
        <>
          <rect x="9" y="3" width="2" height="2" fill="currentColor" />
          <rect x="11" y="5" width="2" height="2" fill="currentColor" />
          <rect x="9" y="7" width="2" height="2" fill="currentColor" />
          <rect x="4" y="5" width="7" height="2" fill="currentColor" />
          <rect x="2" y="7" width="2" height="4" fill="currentColor" />
          <rect x="4" y="11" width="5" height="2" fill="currentColor" />
        </>
      );
    case 'trash':
      return (
        <>
          <rect x="6" y="2" width="4" height="2" fill="currentColor" />
          <rect x="2" y="4" width="12" height="2" fill="currentColor" />
          <rect x="4" y="6" width="2" height="8" fill="currentColor" />
          <rect x="7" y="6" width="2" height="8" fill="currentColor" />
          <rect x="10" y="6" width="2" height="8" fill="currentColor" />
          <rect x="4" y="12" width="8" height="2" fill="currentColor" />
        </>
      );
    case 'globe':
      return (
        <>
          <rect x="5" y="2" width="6" height="2" fill="currentColor" />
          <rect x="5" y="12" width="6" height="2" fill="currentColor" />
          <rect x="2" y="5" width="2" height="6" fill="currentColor" />
          <rect x="12" y="5" width="2" height="6" fill="currentColor" />
          <rect x="4" y="4" width="8" height="1" fill="currentColor" />
          <rect x="4" y="7" width="8" height="2" fill="currentColor" />
          <rect x="7" y="3" width="2" height="10" fill="currentColor" />
        </>
      );
    case 'users':
      return (
        <>
          <rect x="5" y="2" width="6" height="6" fill="currentColor" />
          <rect x="2" y="10" width="12" height="4" fill="currentColor" />
          <rect x="4" y="9" width="8" height="2" fill="currentColor" />
        </>
      );
    case 'lock':
      return (
        <>
          <rect x="5" y="2" width="6" height="2" fill="currentColor" />
          <rect x="4" y="4" width="2" height="3" fill="currentColor" />
          <rect x="10" y="4" width="2" height="3" fill="currentColor" />
          <rect x="3" y="7" width="10" height="7" fill="currentColor" />
          <rect x="7" y="9" width="2" height="3" fill="var(--ore-bg-panel, #313235)" />
        </>
      );
    case 'unlock':
      return (
        <>
          <rect x="5" y="2" width="6" height="2" fill="currentColor" />
          <rect x="10" y="4" width="2" height="3" fill="currentColor" />
          <rect x="3" y="7" width="10" height="7" fill="currentColor" />
          <rect x="7" y="9" width="2" height="3" fill="var(--ore-bg-panel, #313235)" />
        </>
      );
    case 'star':
      return (
        <>
          <rect x="7" y="1" width="2" height="4" fill="#F2C94C" />
          <rect x="2" y="5" width="12" height="2" fill="#F2C94C" />
          <rect x="4" y="7" width="8" height="3" fill="#E5AA2E" />
          <rect x="3" y="10" width="4" height="2" fill="#E5AA2E" />
          <rect x="9" y="10" width="4" height="2" fill="#E5AA2E" />
          <rect x="2" y="12" width="3" height="2" fill="#C98A1A" />
          <rect x="11" y="12" width="3" height="2" fill="#C98A1A" />
        </>
      );
    case 'crown':
      return (
        <>
          <rect x="2" y="4" width="2" height="6" fill="#F2C94C" />
          <rect x="7" y="3" width="2" height="7" fill="#FFE680" />
          <rect x="12" y="4" width="2" height="6" fill="#F2C94C" />
          <rect x="2" y="8" width="12" height="4" fill="#E5AA2E" />
          <rect x="2" y="12" width="12" height="2" fill="#B57B14" />
          <rect x="7" y="9" width="2" height="2" fill="#46E8E0" />
        </>
      );
    case 'volume-on':
      return (
        <>
          <rect x="2" y="6" width="3" height="4" fill="currentColor" />
          <rect x="5" y="4" width="2" height="8" fill="currentColor" />
          <rect x="7" y="3" width="2" height="10" fill="currentColor" />
          <rect x="11" y="5" width="2" height="6" fill="currentColor" />
          <rect x="14" y="3" width="2" height="10" fill="currentColor" />
        </>
      );
    case 'volume-off':
      return (
        <>
          <rect x="2" y="6" width="3" height="4" fill="currentColor" />
          <rect x="5" y="4" width="2" height="8" fill="currentColor" />
          <rect x="7" y="3" width="2" height="10" fill="currentColor" />
          <rect x="11" y="5" width="2" height="2" fill="currentColor" />
          <rect x="13" y="7" width="2" height="2" fill="currentColor" />
          <rect x="11" y="9" width="2" height="2" fill="currentColor" />
        </>
      );
    case 'warning':
      return (
        <>
          <rect x="7" y="2" width="2" height="2" fill="#F2C94C" />
          <rect x="5" y="4" width="6" height="3" fill="#F2C94C" />
          <rect x="3" y="7" width="10" height="4" fill="#E5AA2E" />
          <rect x="1" y="11" width="14" height="3" fill="#E5AA2E" />
          <rect x="7" y="6" width="2" height="4" fill="#1E1E1F" />
          <rect x="7" y="11" width="2" height="2" fill="#1E1E1F" />
        </>
      );
    case 'info':
      return (
        <>
          <rect x="3" y="2" width="10" height="12" fill="#4DA3F0" />
          <rect x="2" y="3" width="12" height="10" fill="#4DA3F0" />
          <rect x="7" y="4" width="2" height="2" fill="#FFFFFF" />
          <rect x="7" y="7" width="2" height="5" fill="#FFFFFF" />
        </>
      );
    case 'sparkle':
      return (
        <>
          <rect x="7" y="1" width="2" height="14" fill="currentColor" />
          <rect x="1" y="7" width="14" height="2" fill="currentColor" />
          <rect x="5" y="5" width="6" height="6" fill="currentColor" />
        </>
      );
    case 'layers':
      return (
        <>
          <rect x="3" y="3" width="10" height="3" fill="currentColor" />
          <rect x="2" y="7" width="12" height="2" fill="currentColor" />
          <rect x="2" y="11" width="12" height="2" fill="currentColor" />
        </>
      );
    case 'copy':
      return (
        <>
          <rect x="2" y="2" width="8" height="2" fill="currentColor" />
          <rect x="2" y="4" width="2" height="6" fill="currentColor" />
          <rect x="6" y="6" width="8" height="8" fill="currentColor" />
          <rect x="8" y="8" width="4" height="4" fill="var(--ore-bg-panel, #313235)" />
        </>
      );
    case 'sun':
      return (
        <>
          <rect x="7" y="1" width="2" height="2" fill="currentColor" />
          <rect x="7" y="13" width="2" height="2" fill="currentColor" />
          <rect x="1" y="7" width="2" height="2" fill="currentColor" />
          <rect x="13" y="7" width="2" height="2" fill="currentColor" />
          <rect x="5" y="5" width="6" height="6" fill="currentColor" />
        </>
      );
    case 'moon':
      return (
        <>
          <rect x="5" y="2" width="6" height="2" fill="currentColor" />
          <rect x="3" y="4" width="4" height="8" fill="currentColor" />
          <rect x="5" y="12" width="6" height="2" fill="currentColor" />
          <rect x="7" y="10" width="4" height="2" fill="currentColor" />
          <rect x="7" y="4" width="2" height="2" fill="currentColor" />
        </>
      );
    case 'sword':
      return (
        <>
          <rect x="11" y="2" width="3" height="3" fill="currentColor" />
          <rect x="9" y="4" width="3" height="3" fill="currentColor" />
          <rect x="7" y="6" width="3" height="3" fill="currentColor" />
          <rect x="4" y="8" width="4" height="4" fill="currentColor" />
          <rect x="2" y="12" width="2" height="2" fill="currentColor" />
        </>
      );
    case 'pickaxe':
      return (
        <>
          <rect x="4" y="2" width="8" height="2" fill="currentColor" />
          <rect x="10" y="4" width="3" height="4" fill="currentColor" />
          <rect x="8" y="6" width="2" height="2" fill="currentColor" />
          <rect x="6" y="8" width="2" height="2" fill="currentColor" />
          <rect x="4" y="10" width="2" height="2" fill="currentColor" />
          <rect x="2" y="12" width="2" height="2" fill="currentColor" />
        </>
      );
    case 'heart':
    case 'heart-empty': {
      const full = name === 'heart';
      return (
        <>
          <rect x="2" y="2" width="5" height="3" fill="#141414" />
          <rect x="9" y="2" width="5" height="3" fill="#141414" />
          <rect x="1" y="4" width="14" height="5" fill="#141414" />
          <rect x="3" y="9" width="10" height="3" fill="#141414" />
          <rect x="5" y="12" width="6" height="2" fill="#141414" />
          <rect x="7" y="14" width="2" height="1" fill="#141414" />
          <rect x="3" y="3" width="4" height="3" fill={full ? '#E62222' : '#4A2628'} />
          <rect x="9" y="3" width="4" height="3" fill={full ? '#E62222' : '#4A2628'} />
          <rect x="2" y="5" width="12" height="4" fill={full ? '#D11919' : '#3B1E20'} />
          <rect x="4" y="9" width="8" height="3" fill={full ? '#B51212' : '#301719'} />
          <rect x="6" y="12" width="4" height="1" fill={full ? '#8F0E0E' : '#261214'} />
          {full && <rect x="4" y="4" width="2" height="2" fill="#FF9C9C" />}
        </>
      );
    }
    case 'armor':
    case 'armor-empty': {
      const full = name === 'armor';
      return (
        <>
          <rect x="2" y="1" width="12" height="9" fill="#141414" />
          <rect x="3" y="10" width="10" height="3" fill="#141414" />
          <rect x="5" y="13" width="6" height="2" fill="#141414" />
          <rect x="3" y="2" width="10" height="7" fill={full ? '#CFD9E6' : '#3A3E47'} />
          <rect x="4" y="9" width="8" height="3" fill={full ? '#9AA7B8' : '#2E323B'} />
          <rect x="6" y="12" width="4" height="2" fill={full ? '#7B8799' : '#24272E'} />
          {full && <rect x="4" y="3" width="3" height="3" fill="#FFFFFF" />}
        </>
      );
    }
    case 'hunger':
    case 'hunger-empty': {
      const full = name === 'hunger';
      return (
        <>
          <rect x="5" y="2" width="8" height="7" fill="#141414" />
          <rect x="3" y="8" width="6" height="5" fill="#141414" />
          <rect x="2" y="11" width="4" height="3" fill="#141414" />
          <rect x="6" y="3" width="6" height="5" fill={full ? '#C96D2E' : '#402B1E'} />
          <rect x="7" y="4" width="3" height="2" fill={full ? '#ED9B58' : '#523828'} />
          <rect x="4" y="9" width="4" height="3" fill={full ? '#9E4D1B' : '#332217'} />
          <rect x="3" y="12" width="2" height="1" fill="#E8E4D8" />
        </>
      );
    }
  }
}
