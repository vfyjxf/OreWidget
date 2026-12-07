import React from 'react';

// Official Mojang vanilla 16x16 item & block sprites (from Mojang/bedrock-samples + mcwiki Ore UI)
import spriteAmethystShard from '../assets/items/amethyst-shard.png';
import spriteBeacon from '../assets/items/beacon.png';
import spriteBow from '../assets/items/bow.png';
import spriteBread from '../assets/items/bread.png';
import spriteBucketLava from '../assets/items/bucket-lava.png';
import spriteBucketWater from '../assets/items/bucket-water.png';
import spriteClock from '../assets/items/clock.png';
import spriteCobblestone from '../assets/items/cobblestone.png';
import spriteComparator from '../assets/items/comparator.png';
import spriteCompass from '../assets/items/compass.png';
import spriteCopperIngot from '../assets/items/copper-ingot.png';
import spriteCraftingTable from '../assets/items/crafting-table.png';
import spriteDiamond from '../assets/items/diamond.png';
import spriteDiamondSword from '../assets/items/diamond-sword.png';
import spriteElytra from '../assets/items/elytra.png';
import spriteEmerald from '../assets/items/emerald.png';
import spriteEnchantedBook from '../assets/items/enchanted-book.png';
import spriteEnderPearl from '../assets/items/ender-pearl.png';
import spriteFirework from '../assets/items/firework.png';
import spriteFlintAndSteel from '../assets/items/flint-and-steel.png';
import spriteGoldIngot from '../assets/items/gold-ingot.png';
import spriteGoldenApple from '../assets/items/golden-apple.png';
import spriteGrassBlock from '../assets/items/grass-block.png';
import spriteIronIngot from '../assets/items/iron-ingot.png';
import spriteLantern from '../assets/items/lantern.png';
import spriteLead from '../assets/items/lead.png';
import spriteNameTag from '../assets/items/name-tag.png';
import spriteNetherStar from '../assets/items/nether-star.png';
import spriteNetheriteIngot from '../assets/items/netherite-ingot.png';
import spriteNetheritePickaxe from '../assets/items/netherite-pickaxe.png';
import spriteOakPlanks from '../assets/items/oak-planks.png';
import spriteObserver from '../assets/items/observer.png';
import spritePiston from '../assets/items/piston.png';
import spritePotionHealing from '../assets/items/potion-healing.png';
import spriteRedstone from '../assets/items/redstone.png';
import spriteRedstoneLampOn from '../assets/items/redstone-lamp-on.png';
import spriteRepeater from '../assets/items/repeater.png';
import spriteShears from '../assets/items/shears.png';
import spriteSpyglass from '../assets/items/spyglass.png';
import spriteTnt from '../assets/items/tnt.png';
import spriteTorch from '../assets/items/torch.png';
import spriteTotem from '../assets/items/totem.png';
import spriteTrident from '../assets/items/trident.png';
import { ORE_PIXEL_ICON_ASSETS } from '@ore-widget/react';

export const ORE_ITEM_SPRITE_ASSETS = {
  'diamond-sword': spriteDiamondSword,
  'netherite-pickaxe': spriteNetheritePickaxe,
  'golden-apple': spriteGoldenApple,
  'oak-chest': ORE_PIXEL_ICON_ASSETS.chest,
  emerald: spriteEmerald,
  diamond: spriteDiamond,
  redstone: spriteRedstone,
  'ender-pearl': spriteEnderPearl,
  torch: spriteTorch,
  'oak-planks': spriteOakPlanks,
  'crafting-table': spriteCraftingTable,
  cobblestone: spriteCobblestone,
  'iron-ingot': spriteIronIngot,
  'gold-ingot': spriteGoldIngot,
  'copper-ingot': spriteCopperIngot,
  'netherite-ingot': spriteNetheriteIngot,
  'amethyst-shard': spriteAmethystShard,
  'grass-block': spriteGrassBlock,
  tnt: spriteTnt,
  'enchanted-book': spriteEnchantedBook,
  'potion-healing': spritePotionHealing,
  compass: spriteCompass,
  clock: spriteClock,
  bow: spriteBow,
  bread: spriteBread,
  'nether-star': spriteNetherStar,
  totem: spriteTotem,
  trident: spriteTrident,
  elytra: spriteElytra,
  spyglass: spriteSpyglass,
  shears: spriteShears,
  'flint-and-steel': spriteFlintAndSteel,
  'bucket-lava': spriteBucketLava,
  'bucket-water': spriteBucketWater,
  firework: spriteFirework,
  lantern: spriteLantern,
  repeater: spriteRepeater,
  comparator: spriteComparator,
  'name-tag': spriteNameTag,
  lead: spriteLead,
  beacon: spriteBeacon,
  observer: spriteObserver,
  piston: spritePiston,
  'redstone-lamp-on': spriteRedstoneLampOn,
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
 * 44 Official Mojang 16x16 Minecraft item & block sprites rendered crisp with `image-rendering: pixelated`.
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
  // 16x16 item sprites snap to integer multiples; oak-chest uses 24x24 icon
  const nativeBase = item === 'oak-chest' ? 24 : 16;
  const isIntegerScale = size >= nativeBase && size % nativeBase === 0;
  const img = (
    <img
      src={src}
      alt={ariaLabel ?? ''}
      aria-hidden={ariaLabel ? undefined : true}
      width={size}
      height={size}
      draggable={false}
      className={`${isIntegerScale ? 'ore-pixel-crisp' : 'ore-pixel-smooth'}${className ? ` ${className}` : ''}`}
      style={{
        display: 'block',
        width: size,
        height: size,
        objectFit: 'contain',
        flexShrink: 0,
        ...style,
      }}
    />
  );

  if (!enchanted) return img;

  return (
    <span
      className="ore-glint ore-glint--masked"
      style={{ width: size, height: size, '--ore-glint-mask': `url("${src}")` } as React.CSSProperties}
    >
      {img}
    </span>
  );
}
