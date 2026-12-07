import React from 'react';

export type OreItemSpriteId =
  | 'diamond-sword'
  | 'netherite-pickaxe'
  | 'golden-apple'
  | 'oak-chest'
  | 'emerald'
  | 'diamond'
  | 'redstone'
  | 'ender-pearl'
  | 'torch'
  | 'oak-planks'
  | 'crafting-table'
  | 'cobblestone'
  | 'iron-ingot'
  | 'grass-block'
  | 'tnt'
  | 'enchanted-book'
  | 'potion-healing'
  | 'compass';

export interface OreItemSpriteProps extends React.SVGAttributes<SVGSVGElement> {
  item: OreItemSpriteId;
  size?: number;
  /** Wraps sprite with animated purple Minecraft enchanted glint */
  enchanted?: boolean;
}

/**
 * Hand-crafted 16x16 / 20x20 full-color Minecraft pixel item sprites (`shape-rendering="crispEdges"`).
 */
export function OreItemSprite({
  item,
  size = 32,
  enchanted = false,
  className,
  style,
  ...rest
}: OreItemSpriteProps) {
  const is20 = item === 'oak-chest';
  const svg = (
    <svg
      width={size}
      height={size}
      viewBox={is20 ? '0 0 20 20' : '0 0 16 16'}
      fill="none"
      shapeRendering="crispEdges"
      className={`ore-pixel-crisp${className ? ` ${className}` : ''}`}
      style={{ display: 'inline-block', flexShrink: 0, ...style }}
      aria-hidden={rest['aria-label'] ? undefined : true}
      {...rest}
    >
      {renderItemSprite(item)}
    </svg>
  );

  return enchanted ? <span className="ore-glint">{svg}</span> : svg;
}

function renderItemSprite(item: OreItemSpriteId): React.ReactNode {
  switch (item) {
    case 'diamond-sword':
      return (
        <>
          <rect x="12" y="1" width="3" height="3" fill="#8CFBF6" />
          <rect x="11" y="2" width="3" height="3" fill="#3EE2DA" />
          <rect x="9" y="4" width="3" height="3" fill="#2CC7BF" />
          <rect x="7" y="6" width="3" height="3" fill="#2CC7BF" />
          <rect x="5" y="8" width="3" height="3" fill="#1DA39C" />
          <rect x="10" y="3" width="1" height="1" fill="#E6FFFF" />
          <rect x="8" y="5" width="1" height="1" fill="#A6FFF9" />
          <rect x="3" y="8" width="2" height="2" fill="#14635E" />
          <rect x="6" y="11" width="2" height="2" fill="#14635E" />
          <rect x="4" y="10" width="2" height="2" fill="#704724" />
          <rect x="2" y="12" width="2" height="2" fill="#523217" />
          <rect x="1" y="13" width="2" height="2" fill="#946030" />
        </>
      );
    case 'netherite-pickaxe':
      return (
        <>
          <rect x="4" y="2" width="8" height="2" fill="#5E5259" />
          <rect x="6" y="1" width="5" height="2" fill="#7A6B73" />
          <rect x="10" y="3" width="3" height="4" fill="#473D43" />
          <rect x="12" y="6" width="2" height="3" fill="#332B30" />
          <rect x="9" y="5" width="2" height="2" fill="#82542C" />
          <rect x="7" y="7" width="2" height="2" fill="#6B4423" />
          <rect x="5" y="9" width="2" height="2" fill="#82542C" />
          <rect x="3" y="11" width="2" height="2" fill="#6B4423" />
          <rect x="2" y="13" width="2" height="2" fill="#4F3016" />
        </>
      );
    case 'golden-apple':
      return (
        <>
          <rect x="8" y="1" width="2" height="3" fill="#6B4423" />
          <rect x="5" y="4" width="6" height="2" fill="#FFE64D" />
          <rect x="3" y="6" width="10" height="5" fill="#F5C41D" />
          <rect x="4" y="11" width="8" height="3" fill="#D99A0B" />
          <rect x="5" y="6" width="2" height="2" fill="#FFF9B8" />
          <rect x="10" y="8" width="2" height="4" fill="#B87B05" />
        </>
      );
    case 'oak-chest':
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
    case 'emerald':
      return (
        <>
          <rect x="6" y="2" width="4" height="2" fill="#1EA849" />
          <rect x="4" y="4" width="8" height="8" fill="#17C952" />
          <rect x="6" y="12" width="4" height="2" fill="#0F8236" />
          <rect x="6" y="5" width="3" height="4" fill="#85FFA6" />
          <rect x="9" y="7" width="2" height="4" fill="#10913C" />
        </>
      );
    case 'diamond':
      return (
        <>
          <rect x="6" y="2" width="4" height="2" fill="#9FFDF8" />
          <rect x="4" y="4" width="8" height="4" fill="#46E8E0" />
          <rect x="3" y="6" width="10" height="4" fill="#2CC7BF" />
          <rect x="5" y="10" width="6" height="3" fill="#1DA39C" />
          <rect x="7" y="13" width="2" height="1" fill="#14736E" />
          <rect x="6" y="5" width="2" height="2" fill="#E6FFFF" />
        </>
      );
    case 'redstone':
      return (
        <>
          <rect x="6" y="4" width="4" height="2" fill="#FF3B3B" />
          <rect x="4" y="6" width="8" height="4" fill="#E01B1B" />
          <rect x="5" y="10" width="6" height="2" fill="#A80F0F" />
          <rect x="3" y="9" width="2" height="2" fill="#C91414" />
          <rect x="11" y="9" width="2" height="2" fill="#C91414" />
          <rect x="7" y="6" width="2" height="2" fill="#FFA6A6" />
        </>
      );
    case 'ender-pearl':
      return (
        <>
          <rect x="5" y="2" width="6" height="2" fill="#0C3D35" />
          <rect x="3" y="4" width="10" height="8" fill="#136B5C" />
          <rect x="5" y="12" width="6" height="2" fill="#0C3D35" />
          <rect x="5" y="5" width="6" height="6" fill="#25A68E" />
          <rect x="6" y="6" width="2" height="2" fill="#94FFEB" />
        </>
      );
    case 'torch':
      return (
        <>
          <rect x="7" y="2" width="2" height="2" fill="#FFF799" />
          <rect x="6" y="4" width="4" height="2" fill="#FFAE19" />
          <rect x="7" y="6" width="2" height="2" fill="#E65C00" />
          <rect x="7" y="8" width="2" height="6" fill="#7A4F25" />
          <rect x="7" y="12" width="2" height="2" fill="#523316" />
        </>
      );
    case 'oak-planks':
      return (
        <>
          <rect x="2" y="2" width="12" height="12" fill="#B88D56" />
          <rect x="2" y="2" width="12" height="1" fill="#D4AA70" />
          <rect x="2" y="5" width="12" height="1" fill="#805E34" />
          <rect x="2" y="9" width="12" height="1" fill="#805E34" />
          <rect x="7" y="2" width="1" height="4" fill="#805E34" />
          <rect x="10" y="6" width="1" height="4" fill="#805E34" />
          <rect x="5" y="10" width="1" height="4" fill="#805E34" />
        </>
      );
    case 'crafting-table':
      return (
        <>
          <rect x="2" y="2" width="12" height="12" fill="#9C6C3B" />
          <rect x="2" y="2" width="12" height="4" fill="#C9975B" />
          <rect x="5" y="2" width="2" height="4" fill="#6B4423" />
          <rect x="9" y="2" width="2" height="4" fill="#6B4423" />
          <rect x="2" y="6" width="12" height="2" fill="#4F3016" />
          <rect x="4" y="9" width="3" height="3" fill="#4A4A4A" />
          <rect x="9" y="9" width="3" height="3" fill="#B5B5B5" />
        </>
      );
    case 'cobblestone':
      return (
        <>
          <rect x="2" y="2" width="12" height="12" fill="#7A7D82" />
          <rect x="2" y="2" width="5" height="4" fill="#9A9EA6" />
          <rect x="8" y="3" width="5" height="3" fill="#616469" />
          <rect x="3" y="7" width="6" height="4" fill="#63666B" />
          <rect x="9" y="8" width="4" height="5" fill="#9498A0" />
          <rect x="2" y="11" width="6" height="3" fill="#525559" />
        </>
      );
    case 'iron-ingot':
      return (
        <>
          <rect x="4" y="5" width="8" height="2" fill="#FFFFFF" />
          <rect x="2" y="7" width="12" height="3" fill="#D8DDE6" />
          <rect x="3" y="10" width="10" height="2" fill="#9BA3B0" />
          <rect x="4" y="12" width="8" height="1" fill="#6D7480" />
        </>
      );
    case 'grass-block':
      return (
        <>
          <rect x="2" y="2" width="12" height="4" fill="#59B842" />
          <rect x="2" y="2" width="12" height="2" fill="#7CE05E" />
          <rect x="2" y="6" width="12" height="8" fill="#875C38" />
          <rect x="4" y="6" width="2" height="2" fill="#59B842" />
          <rect x="10" y="6" width="2" height="3" fill="#469632" />
          <rect x="6" y="10" width="3" height="2" fill="#694527" />
        </>
      );
    case 'tnt':
      return (
        <>
          <rect x="2" y="2" width="12" height="12" fill="#C92E2E" />
          <rect x="2" y="6" width="12" height="4" fill="#EAECEF" />
          <rect x="3" y="7" width="3" height="2" fill="#1E1E1F" />
          <rect x="7" y="7" width="2" height="2" fill="#1E1E1F" />
          <rect x="10" y="7" width="3" height="2" fill="#1E1E1F" />
          <rect x="4" y="2" width="2" height="4" fill="#9E1E1E" />
          <rect x="10" y="10" width="2" height="4" fill="#9E1E1E" />
        </>
      );
    case 'enchanted-book':
      return (
        <>
          <rect x="3" y="2" width="10" height="12" fill="#6E3B20" />
          <rect x="4" y="3" width="8" height="10" fill="#8C4E2B" />
          <rect x="10" y="4" width="2" height="8" fill="#F2EAD8" />
          <rect x="6" y="6" width="5" height="2" fill="#E8B93A" />
          <rect x="8" y="4" width="2" height="6" fill="#C92A38" />
        </>
      );
    case 'potion-healing':
      return (
        <>
          <rect x="6" y="2" width="4" height="2" fill="#8F6339" />
          <rect x="6" y="4" width="4" height="2" fill="#D4DCE8" />
          <rect x="4" y="6" width="8" height="7" fill="#E02850" />
          <rect x="5" y="13" width="6" height="1" fill="#A81838" />
          <rect x="5" y="7" width="2" height="3" fill="#FF8AA3" />
        </>
      );
    case 'compass':
      return (
        <>
          <rect x="5" y="2" width="6" height="2" fill="#7D8490" />
          <rect x="3" y="4" width="10" height="8" fill="#9CA3B0" />
          <rect x="5" y="12" width="6" height="2" fill="#636973" />
          <rect x="5" y="4" width="6" height="8" fill="#23272F" />
          <rect x="7" y="5" width="2" height="4" fill="#E63232" />
          <rect x="7" y="9" width="2" height="2" fill="#DCE0E7" />
        </>
      );
  }
}
