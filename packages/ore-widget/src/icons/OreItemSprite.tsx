import React from 'react';

// Official Mojang vanilla 16x16 item & block sprites (from Mojang/bedrock-samples + mcwiki Ore UI)
import spriteBow from '../assets/items/bow.png';
import spriteBread from '../assets/items/bread.png';
import spriteCobblestone from '../assets/items/cobblestone.png';
import spriteCompass from '../assets/items/compass.png';
import spriteCraftingTable from '../assets/items/crafting-table.png';
import spriteDiamond from '../assets/items/diamond.png';
import spriteDiamondSword from '../assets/items/diamond-sword.png';
import spriteEmerald from '../assets/items/emerald.png';
import spriteEnchantedBook from '../assets/items/enchanted-book.png';
import spriteEnderPearl from '../assets/items/ender-pearl.png';
import spriteGoldenApple from '../assets/items/golden-apple.png';
import spriteGrassBlock from '../assets/items/grass-block.png';
import spriteIronIngot from '../assets/items/iron-ingot.png';
import spriteNetherStar from '../assets/items/nether-star.png';
import spriteNetheritePickaxe from '../assets/items/netherite-pickaxe.png';
import spriteOakPlanks from '../assets/items/oak-planks.png';
import spritePotionHealing from '../assets/items/potion-healing.png';
import spriteRedstone from '../assets/items/redstone.png';
import spriteTnt from '../assets/items/tnt.png';
import spriteTorch from '../assets/items/torch.png';
import spriteOakChest from '../assets/icons/chest.png';

export const ORE_ITEM_SPRITE_ASSETS = {
  'diamond-sword': spriteDiamondSword,
  'netherite-pickaxe': spriteNetheritePickaxe,
  'golden-apple': spriteGoldenApple,
  'oak-chest': spriteOakChest,
  emerald: spriteEmerald,
  diamond: spriteDiamond,
  redstone: spriteRedstone,
  'ender-pearl': spriteEnderPearl,
  torch: spriteTorch,
  'oak-planks': spriteOakPlanks,
  'crafting-table': spriteCraftingTable,
  cobblestone: spriteCobblestone,
  'iron-ingot': spriteIronIngot,
  'grass-block': spriteGrassBlock,
  tnt: spriteTnt,
  'enchanted-book': spriteEnchantedBook,
  'potion-healing': spritePotionHealing,
  compass: spriteCompass,
  bow: spriteBow,
  bread: spriteBread,
  'nether-star': spriteNetherStar,
} as const;

export type OreItemSpriteId = keyof typeof ORE_ITEM_SPRITE_ASSETS;

export interface OreItemSpriteProps {
  item: OreItemSpriteId;
  size?: number;
  /** Adds subtle Minecraft enchanted shimmer aura */
  enchanted?: boolean;
  className?: string;
  style?: React.CSSProperties;
  'aria-label'?: string;
}

/**
 * Official Mojang 16x16 Minecraft item & block sprites rendered crisp with `image-rendering: pixelated`.
 */
export function OreItemSprite({
  item,
  size = 32,
  enchanted = false,
  className,
  style,
  'aria-label': ariaLabel,
}: OreItemSpriteProps) {
  const src = ORE_ITEM_SPRITE_ASSETS[item];
  const img = (
    <img
      src={src}
      alt={ariaLabel ?? ''}
      aria-hidden={ariaLabel ? undefined : true}
      width={size}
      height={size}
      draggable={false}
      className={`ore-pixel-crisp${className ? ` ${className}` : ''}`}
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        objectFit: 'contain',
        flexShrink: 0,
        ...style,
      }}
    />
  );

  return enchanted ? <span className="ore-glint">{img}</span> : img;
}
