import React from 'react';

// Official Mojang OreUI Icons (from Minecraft Wiki Category:Ore UI icon textures)
import iconAccessibility from '../assets/icons/accessibility.png';
import iconAccount from '../assets/icons/account.png';
import iconAchievementBook from '../assets/icons/achievement-book.png';
import iconAnvil from '../assets/icons/anvil.png';
import iconArrow from '../assets/icons/arrow.png';
import iconAutoSave from '../assets/icons/auto-save.png';
import iconBarrier from '../assets/icons/barrier.png';
import iconBeehive from '../assets/icons/beehive.png';
import iconBookQuill from '../assets/icons/book-quill.png';
import iconBookshelf from '../assets/icons/bookshelf.png';
import iconChallenge from '../assets/icons/challenge.png';
import iconChest from '../assets/icons/chest.png';
import iconCommandBlock from '../assets/icons/command-block.png';
import iconCompass from '../assets/icons/compass.png';
import iconCompete from '../assets/icons/compete.png';
import iconConstruction from '../assets/icons/construction.png';
import iconController from '../assets/icons/controller.png';
import iconCraftingTable from '../assets/icons/crafting-table.png';
import iconCreative from '../assets/icons/creative.png';
import iconEnchantedBook from '../assets/icons/enchanted-book.png';
import iconEnchantingTable from '../assets/icons/enchanting-table.png';
import iconEnvelope from '../assets/icons/envelope.png';
import iconEquipment from '../assets/icons/equipment.png';
import iconEverything from '../assets/icons/everything.png';
import iconExplore from '../assets/icons/explore.png';
import iconExpression from '../assets/icons/expression.png';
import iconFriends from '../assets/icons/friends.png';
import iconFurnace from '../assets/icons/furnace.png';
import iconGallery from '../assets/icons/gallery.png';
import iconGifts from '../assets/icons/gifts.png';
import iconGoldOre from '../assets/icons/gold-ore.png';
import iconHard from '../assets/icons/hard.png';
import iconItemsCat from '../assets/icons/items-cat.png';
import iconLanguage from '../assets/icons/language.png';
import iconLeader from '../assets/icons/leader.png';
import iconLectern from '../assets/icons/lectern.png';
import iconMarketplace from '../assets/icons/marketplace.png';
import iconMinecoin from '../assets/icons/minecoin.png';
import iconNature from '../assets/icons/nature.png';
import iconNetherPortal from '../assets/icons/nether-portal.png';
import iconNormal from '../assets/icons/normal.png';
import iconNoteBlock from '../assets/icons/note-block.png';
import iconOverworld from '../assets/icons/overworld.png';
import iconPainting from '../assets/icons/painting.png';
import iconPeaceful from '../assets/icons/peaceful.png';
import iconPingHigh from '../assets/icons/ping-high.png';
import iconPingLow from '../assets/icons/ping-low.png';
import iconPingMedium from '../assets/icons/ping-medium.png';
import iconRedstoneLamp from '../assets/icons/redstone-lamp.png';
import iconSearchRecipe from '../assets/icons/search-recipe.png';
import iconShulkerBox from '../assets/icons/shulker-box.png';
import iconSleep from '../assets/icons/sleep.png';
import iconSocial from '../assets/icons/social.png';
import iconStarGold from '../assets/icons/star-gold.png';
import iconSun from '../assets/icons/sun.png';
import iconSunset from '../assets/icons/sunset.png';
import iconSurvival from '../assets/icons/survival.png';
import iconWorld from '../assets/icons/world.png';
import iconWrench from '../assets/icons/wrench.png';

// Official Mojang HUD Sprites
import hudArmor from '../assets/hud/armor.png';
import hudArmorEmpty from '../assets/hud/armor-empty.png';
import hudHardcoreHeart from '../assets/hud/hardcore-heart.png';
import hudHeart from '../assets/hud/heart.png';
import hudHeartEmpty from '../assets/hud/heart-empty.png';
import hudHunger from '../assets/hud/hunger.png';
import hudHungerEmpty from '../assets/hud/hunger-empty.png';

export const ORE_PIXEL_ICON_ASSETS = {
  // Block & World OreUI Icons
  chest: iconChest,
  'crafting-table': iconCraftingTable,
  'command-block': iconCommandBlock,
  furnace: iconFurnace,
  'enchanting-table': iconEnchantingTable,
  'enchanted-book': iconEnchantedBook,
  'redstone-lamp': iconRedstoneLamp,
  'shulker-box': iconShulkerBox,
  bookshelf: iconBookshelf,
  lectern: iconLectern,
  beehive: iconBeehive,
  'note-block': iconNoteBlock,
  compass: iconCompass,
  world: iconWorld,
  overworld: iconOverworld,
  'nether-portal': iconNetherPortal,
  marketplace: iconMarketplace,
  wrench: iconWrench,
  accessibility: iconAccessibility,
  account: iconAccount,
  controller: iconController,
  'book-quill': iconBookQuill,
  sun: iconSun,
  sunset: iconSunset,
  friends: iconFriends,
  envelope: iconEnvelope,
  gifts: iconGifts,
  gallery: iconGallery,
  painting: iconPainting,
  language: iconLanguage,
  'star-gold': iconStarGold,
  minecoin: iconMinecoin,
  survival: iconSurvival,
  creative: iconCreative,
  peaceful: iconPeaceful,
  normal: iconNormal,
  hard: iconHard,
  'search-recipe': iconSearchRecipe,
  construction: iconConstruction,
  equipment: iconEquipment,
  nature: iconNature,
  items_cat: iconItemsCat,
  'items-cat': iconItemsCat,
  arrow: iconArrow,
  anvil: iconAnvil,
  barrier: iconBarrier,
  'ping-high': iconPingHigh,
  'ping-medium': iconPingMedium,
  'ping-low': iconPingLow,
  'auto-save': iconAutoSave,
  leader: iconLeader,
  social: iconSocial,
  challenge: iconChallenge,
  explore: iconExplore,
  compete: iconCompete,
  'achievement-book': iconAchievementBook,
  sleep: iconSleep,
  'gold-ore': iconGoldOre,
  expression: iconExpression,
  everything: iconEverything,
  // HUD Sprites
  heart: hudHeart,
  'heart-empty': hudHeartEmpty,
  'hardcore-heart': hudHardcoreHeart,
  armor: hudArmor,
  'armor-empty': hudArmorEmpty,
  hunger: hudHunger,
  'hunger-empty': hudHungerEmpty,
} as const;

export type OrePixelIconAssetName = keyof typeof ORE_PIXEL_ICON_ASSETS;

export type OreBespokePixelIconName =
  | 'pixel-terminal'
  | 'pixel-key'
  | 'pixel-wifi'
  | 'pixel-chip'
  | 'pixel-gear-gold'
  | 'pixel-bolt'
  | 'pixel-scroll'
  | 'pixel-shield-gold';

export const ORE_BESPOKE_ICONS: OreBespokePixelIconName[] = [
  'pixel-terminal',
  'pixel-key',
  'pixel-wifi',
  'pixel-chip',
  'pixel-gear-gold',
  'pixel-bolt',
  'pixel-scroll',
  'pixel-shield-gold',
];

export type OreGlyphIconName =
  | OreBespokePixelIconName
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
  | 'moon'
  | 'sword'
  | 'pickaxe';

export type OreIconName = OrePixelIconAssetName | OreGlyphIconName;

/** Friendly aliases mapping legacy icon names to official Mojang OreUI textures */
const ASSET_ALIAS: Partial<Record<OreIconName, { src: string; dimmed?: boolean }>> = {
  'chest-dim': { src: iconChest, dimmed: true },
  gear: { src: iconWrench },
  globe: { src: iconWorld },
  users: { src: iconFriends },
  star: { src: iconStarGold },
  crown: { src: iconHard },
  sparkle: { src: iconEnchantedBook },
  layers: { src: iconConstruction },
  sword: { src: iconEquipment },
  pickaxe: { src: iconSurvival },
};

export interface OreIconProps {
  name: OreIconName;
  /** Icon pixel size (defaults to 20px for crisp OreUI visibility) */
  size?: number;
  /** Dimmed/desaturated visual state (ideal for OFF state in compound OreSwitch badges) */
  dimmed?: boolean;
  className?: string;
  style?: React.CSSProperties;
  'aria-label'?: string;
}

/**
 * Authentic Minecraft Bedrock OreUI Icon component.
 * Renders official Mojang OreUI & HUD pixel-art PNG textures (`image-rendering: pixelated`)
 * for rich game icons, and crisp integer-pixel SVG glyphs for monochrome toolbar chrome.
 */
export function OreIcon({
  name,
  size = 20,
  dimmed = false,
  className,
  style,
  'aria-label': ariaLabel,
}: OreIconProps) {
  const directAsset = (ORE_PIXEL_ICON_ASSETS as Record<string, string>)[name];
  const alias = ASSET_ALIAS[name];
  const imgSrc = directAsset ?? alias?.src;

  if (imgSrc) {
    const isDim = dimmed || Boolean(alias?.dimmed);
    return (
      <img
        src={imgSrc}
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
          filter: isDim ? 'grayscale(0.8) brightness(0.84) contrast(0.92)' : undefined,
          ...style,
        }}
      />
    );
  }

  const isBespoke20 = (ORE_BESPOKE_ICONS as string[]).includes(name);

  return (
    <svg
      width={size}
      height={size}
      viewBox={isBespoke20 ? '0 0 20 20' : '0 0 16 16'}
      fill="none"
      shapeRendering="crispEdges"
      className={`ore-pixel-crisp${className ? ` ${className}` : ''}`}
      style={{
        display: 'inline-block',
        flexShrink: 0,
        filter: dimmed ? 'grayscale(0.8) brightness(0.84)' : undefined,
        ...style,
      }}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
    >
      {isBespoke20 ? renderBespoke20Icon(name as OreBespokePixelIconName) : renderUiGlyph(name)}
    </svg>
  );
}

/**
 * Original 20x20 multi-tone pixel-art icons drawn with the same outlined Mojang stroke craft
 * as the Chest icon in OreUI (2px dark outline + specular top edge + shaded body).
 */
function renderBespoke20Icon(name: OreBespokePixelIconName): React.ReactNode {
  switch (name) {
    case 'pixel-terminal':
      return (
        <>
          <rect x="0" y="2" width="20" height="16" fill="#14181F" />
          <rect x="2" y="4" width="16" height="2" fill="#63708A" />
          <rect x="2" y="6" width="16" height="10" fill="#232B38" />
          <rect x="4" y="8" width="2" height="2" fill="#63E65E" />
          <rect x="6" y="10" width="2" height="2" fill="#63E65E" />
          <rect x="4" y="12" width="2" height="2" fill="#63E65E" />
          <rect x="10" y="12" width="6" height="2" fill="#B5FFAC" />
        </>
      );
    case 'pixel-key':
      return (
        <>
          <rect x="2" y="4" width="8" height="8" fill="#3B2409" />
          <rect x="4" y="6" width="4" height="4" fill="#FFE680" />
          <rect x="4" y="8" width="4" height="2" fill="#D49B26" />
          <rect x="10" y="6" width="8" height="4" fill="#3B2409" />
          <rect x="10" y="7" width="7" height="2" fill="#F2C94C" />
          <rect x="12" y="10" width="2" height="4" fill="#3B2409" />
          <rect x="15" y="10" width="2" height="3" fill="#3B2409" />
          <rect x="12" y="9" width="2" height="3" fill="#D49B26" />
          <rect x="15" y="9" width="2" height="2" fill="#D49B26" />
        </>
      );
    case 'pixel-wifi':
      return (
        <>
          <rect x="2" y="4" width="16" height="4" fill="#0F2A38" />
          <rect x="3" y="5" width="14" height="2" fill="#52D1FF" />
          <rect x="5" y="9" width="10" height="4" fill="#0F2A38" />
          <rect x="6" y="10" width="8" height="2" fill="#32B2E6" />
          <rect x="8" y="14" width="4" height="4" fill="#0F2A38" />
          <rect x="9" y="15" width="2" height="2" fill="#A6ECFF" />
        </>
      );
    case 'pixel-chip':
      return (
        <>
          <rect x="6" y="0" width="2" height="3" fill="#A5ACB8" />
          <rect x="12" y="0" width="2" height="3" fill="#A5ACB8" />
          <rect x="6" y="17" width="2" height="3" fill="#A5ACB8" />
          <rect x="12" y="17" width="2" height="3" fill="#A5ACB8" />
          <rect x="0" y="6" width="3" height="2" fill="#A5ACB8" />
          <rect x="0" y="12" width="3" height="2" fill="#A5ACB8" />
          <rect x="17" y="6" width="3" height="2" fill="#A5ACB8" />
          <rect x="17" y="12" width="3" height="2" fill="#A5ACB8" />
          <rect x="3" y="3" width="14" height="14" fill="#181C24" />
          <rect x="5" y="5" width="10" height="10" fill="#3B4559" />
          <rect x="7" y="7" width="6" height="6" fill="#5EC268" />
          <rect x="8" y="8" width="2" height="2" fill="#B8FFBE" />
        </>
      );
    case 'pixel-gear-gold':
      return (
        <>
          <rect x="8" y="0" width="4" height="20" fill="#3B2508" />
          <rect x="0" y="8" width="20" height="4" fill="#3B2508" />
          <rect x="3" y="3" width="14" height="14" fill="#3B2508" />
          <rect x="9" y="2" width="2" height="16" fill="#F2C94C" />
          <rect x="2" y="9" width="16" height="2" fill="#F2C94C" />
          <rect x="5" y="5" width="10" height="10" fill="#D9A126" />
          <rect x="5" y="5" width="10" height="2" fill="#FFF0A6" />
          <rect x="8" y="8" width="4" height="4" fill="#3B2508" />
        </>
      );
    case 'pixel-bolt':
      return (
        <>
          <rect x="8" y="1" width="7" height="3" fill="#3D2605" />
          <rect x="6" y="4" width="7" height="3" fill="#3D2605" />
          <rect x="4" y="7" width="12" height="4" fill="#3D2605" />
          <rect x="8" y="11" width="6" height="4" fill="#3D2605" />
          <rect x="6" y="15" width="6" height="4" fill="#3D2605" />
          <rect x="9" y="2" width="4" height="3" fill="#FFF59E" />
          <rect x="7" y="5" width="5" height="3" fill="#FFE047" />
          <rect x="6" y="8" width="8" height="2" fill="#F5B81D" />
          <rect x="9" y="10" width="4" height="4" fill="#F5B81D" />
          <rect x="7" y="14" width="4" height="3" fill="#D9900B" />
        </>
      );
    case 'pixel-scroll':
      return (
        <>
          <rect x="3" y="1" width="14" height="18" fill="#382514" />
          <rect x="5" y="3" width="10" height="2" fill="#F5E6C8" />
          <rect x="5" y="5" width="10" height="10" fill="#E3CCA1" />
          <rect x="5" y="15" width="10" height="2" fill="#C4A570" />
          <rect x="7" y="7" width="6" height="2" fill="#7D5E3C" />
          <rect x="7" y="11" width="4" height="2" fill="#7D5E3C" />
          <rect x="13" y="11" width="3" height="4" fill="#C92E38" />
        </>
      );
    case 'pixel-shield-gold':
      return (
        <>
          <rect x="2" y="1" width="16" height="11" fill="#211A14" />
          <rect x="4" y="12" width="12" height="4" fill="#211A14" />
          <rect x="7" y="16" width="6" height="3" fill="#211A14" />
          <rect x="4" y="3" width="12" height="8" fill="#D49B26" />
          <rect x="4" y="3" width="12" height="2" fill="#FFE680" />
          <rect x="6" y="11" width="8" height="4" fill="#A67416" />
          <rect x="8" y="15" width="4" height="2" fill="#7D540C" />
          <rect x="6" y="5" width="8" height="5" fill="#2B6CB0" />
          <rect x="7" y="6" width="3" height="2" fill="#6AAAEF" />
        </>
      );
  }
}

function renderUiGlyph(name: OreIconName): React.ReactNode {
  switch (name) {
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
    case 'copy':
      return (
        <>
          <rect x="2" y="2" width="8" height="2" fill="currentColor" />
          <rect x="2" y="4" width="2" height="6" fill="currentColor" />
          <rect x="6" y="6" width="8" height="8" fill="currentColor" />
          <rect x="8" y="8" width="4" height="4" fill="var(--ore-bg-panel, #313235)" />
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
    default:
      return <rect x="4" y="4" width="8" height="8" fill="currentColor" />;
  }
}
