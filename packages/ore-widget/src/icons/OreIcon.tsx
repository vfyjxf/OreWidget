import React from 'react';
import { ORE_BESPOKE_ICONS, renderBespokePixelIcon } from './bespokeIcons';
import type { OreBespokePixelIconName } from './bespokeIcons';

export { ORE_BESPOKE_ICONS };
export type { OreBespokePixelIconName };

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

// Official Mojang Bedrock UI Icons (from Mojang/bedrock-samples resource_pack/textures/ui/)
import uiSearch from '../assets/icons/ui-search.png';
import uiEdit from '../assets/icons/ui-edit.png';
import uiTrash from '../assets/icons/ui-trash.png';
import uiCopy from '../assets/icons/ui-copy.png';
import uiUndo from '../assets/icons/ui-undo.png';
import uiExternal from '../assets/icons/ui-external.png';
import uiFilter from '../assets/icons/ui-filter.png';
import uiSort from '../assets/icons/ui-sort.png';
import uiImport from '../assets/icons/ui-import.png';
import uiDownload from '../assets/icons/ui-download.png';
import uiBackup from '../assets/icons/ui-backup.png';
import uiLock from '../assets/icons/ui-lock.png';
import uiUnlock from '../assets/icons/ui-unlock.png';
import uiPreview from '../assets/icons/ui-preview.png';
import uiSettings from '../assets/icons/ui-settings.png';
import uiAdvanced from '../assets/icons/ui-advanced.png';
import uiDev from '../assets/icons/ui-dev.png';
import uiDebug from '../assets/icons/ui-debug.png';
import uiCreator from '../assets/icons/ui-creator.png';
import uiVideo from '../assets/icons/ui-video.png';
import uiStorage from '../assets/icons/ui-storage.png';
import uiCloud from '../assets/icons/ui-cloud.png';
import uiCloudSync from '../assets/icons/ui-cloud-sync.png';
import uiServer from '../assets/icons/ui-server.png';
import uiLan from '../assets/icons/ui-lan.png';
import uiBroadcast from '../assets/icons/ui-broadcast.png';
import uiTouch from '../assets/icons/ui-touch.png';
import uiBell from '../assets/icons/ui-bell.png';
import uiChat from '../assets/icons/ui-chat.png';
import uiSend from '../assets/icons/ui-send.png';
import uiCamera from '../assets/icons/ui-camera.png';
import uiTimer from '../assets/icons/ui-timer.png';
import uiClock from '../assets/icons/ui-clock.png';
import uiSubscription from '../assets/icons/ui-subscription.png';
import uiTip from '../assets/icons/ui-tip.png';
import uiWarning from '../assets/icons/ui-warning.png';
import uiError from '../assets/icons/ui-error.png';
import uiBookmark from '../assets/icons/ui-bookmark.png';
import uiTag from '../assets/icons/ui-tag.png';
import uiPingGreen from '../assets/icons/ui-ping-green.png';
import uiPingYellow from '../assets/icons/ui-ping-yellow.png';
import uiPingRed from '../assets/icons/ui-ping-red.png';
import uiPingOffline from '../assets/icons/ui-ping-offline.png';
import uiPaintbrush from '../assets/icons/ui-paintbrush.png';
import uiColorBrush from '../assets/icons/ui-color-brush.png';
import uiMap from '../assets/icons/ui-map.png';
import uiSign from '../assets/icons/ui-sign.png';
import uiTrade from '../assets/icons/ui-trade.png';
import uiRandom from '../assets/icons/ui-random.png';
import uiTrending from '../assets/icons/ui-trending.png';
import uiHammer from '../assets/icons/ui-hammer.png';
import uiProfile from '../assets/icons/ui-profile.png';
import uiMultiplayer from '../assets/icons/ui-multiplayer.png';
import uiParty from '../assets/icons/ui-party.png';
import uiAddon from '../assets/icons/ui-addon.png';
import uiStructSave from '../assets/icons/ui-struct-save.png';
import uiStructLoad from '../assets/icons/ui-struct-load.png';
import uiStructExport from '../assets/icons/ui-struct-export.png';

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
  // Official Mojang Bedrock UI Icons (58 common UI actions, settings, dev, storage, comms & status)
  'ui-search': uiSearch,
  'ui-edit': uiEdit,
  'ui-trash': uiTrash,
  'ui-copy': uiCopy,
  'ui-undo': uiUndo,
  'ui-external': uiExternal,
  'ui-filter': uiFilter,
  'ui-sort': uiSort,
  'ui-import': uiImport,
  'ui-download': uiDownload,
  'ui-backup': uiBackup,
  'ui-lock': uiLock,
  'ui-unlock': uiUnlock,
  'ui-preview': uiPreview,
  'ui-settings': uiSettings,
  'ui-advanced': uiAdvanced,
  'ui-dev': uiDev,
  'ui-debug': uiDebug,
  'ui-creator': uiCreator,
  'ui-video': uiVideo,
  'ui-storage': uiStorage,
  'ui-cloud': uiCloud,
  'ui-cloud-sync': uiCloudSync,
  'ui-server': uiServer,
  'ui-lan': uiLan,
  'ui-broadcast': uiBroadcast,
  'ui-touch': uiTouch,
  'ui-bell': uiBell,
  'ui-chat': uiChat,
  'ui-send': uiSend,
  'ui-camera': uiCamera,
  'ui-timer': uiTimer,
  'ui-clock': uiClock,
  'ui-subscription': uiSubscription,
  'ui-tip': uiTip,
  'ui-warning': uiWarning,
  'ui-error': uiError,
  'ui-bookmark': uiBookmark,
  'ui-tag': uiTag,
  'ui-ping-green': uiPingGreen,
  'ui-ping-yellow': uiPingYellow,
  'ui-ping-red': uiPingRed,
  'ui-ping-offline': uiPingOffline,
  'ui-paintbrush': uiPaintbrush,
  'ui-color-brush': uiColorBrush,
  'ui-map': uiMap,
  'ui-sign': uiSign,
  'ui-trade': uiTrade,
  'ui-random': uiRandom,
  'ui-trending': uiTrending,
  'ui-hammer': uiHammer,
  'ui-profile': uiProfile,
  'ui-multiplayer': uiMultiplayer,
  'ui-party': uiParty,
  'ui-addon': uiAddon,
  'ui-struct-save': uiStructSave,
  'ui-struct-load': uiStructLoad,
  'ui-struct-export': uiStructExport,
} as const;

export type OrePixelIconAssetName = keyof typeof ORE_PIXEL_ICON_ASSETS;

export type OreGlyphIconName =
  | OreBespokePixelIconName
  | 'pixel-wifi'
  | 'pixel-chip'
  | 'pixel-bolt'
  | 'pixel-gear-gold'
  | 'pixel-key'
  | 'pixel-bell'
  | 'chest-dim'
  | 'play'
  | 'gear'
  | 'search'
  | 'menu'
  | 'sort'
  | 'sort-asc'
  | 'sort-desc'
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
  // Map legacy bespoke icon names directly onto genuine Mojang Bedrock UI PNGs
  'pixel-wifi': { src: uiBroadcast },
  'pixel-chip': { src: uiServer },
  'pixel-bolt': { src: uiTrending },
  'pixel-gear-gold': { src: uiAdvanced },
  'pixel-key': { src: uiLock },
  'pixel-bell': { src: uiBell },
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
const MONO_WHITE_ICONS = new Set<string>([
  'ui-edit',
  'ui-undo',
  'ui-external',
  'ui-cloud',
  'ui-cloud-sync',
  'ui-touch',
  'ui-camera',
  'ui-clock',
  'ui-send',
  'ui-unlock',
  'ui-lan',
  'account',
  'arrow',
]);

/** Native [width, height] of bundled PNG icons used to avoid nearest-neighbor aliasing on downscale or fractional ratios */
const ICON_NATIVE_MAX: Record<string, number> = {
  accessibility: 24, account: 24, 'achievement-book': 24, anvil: 112, arrow: 10,
  'auto-save': 30, barrier: 96, beehive: 24, 'book-quill': 24, bookshelf: 24,
  challenge: 48, chest: 24, 'command-block': 24, compass: 24, compete: 48,
  construction: 17, controller: 24, 'crafting-table': 24, creative: 14,
  'enchanted-book': 16, 'enchanting-table': 24, envelope: 24, equipment: 17,
  everything: 48, explore: 48, expression: 48, friends: 24, furnace: 24,
  gallery: 16, gifts: 12, 'gold-ore': 12, hard: 14, 'items-cat': 17, items_cat: 17,
  language: 24, leader: 18, lectern: 24, marketplace: 48, minecoin: 11,
  nature: 17, 'nether-portal': 24, normal: 14, 'note-block': 24, overworld: 24,
  painting: 24, peaceful: 14, 'ping-high': 8, 'ping-low': 8, 'ping-medium': 8,
  'redstone-lamp': 24, 'search-recipe': 17, 'shulker-box': 24, sleep: 12,
  social: 48, 'star-gold': 24, sun: 24, sunset: 24, survival: 14, world: 24,
  wrench: 24, heart: 9, 'heart-empty': 9, 'hardcore-heart': 20, armor: 9,
  'armor-empty': 9, hunger: 9, 'hunger-empty': 9,
  'ui-addon': 12, 'ui-advanced': 16, 'ui-backup': 23, 'ui-bell': 16,
  'ui-bookmark': 12, 'ui-broadcast': 19, 'ui-camera': 15, 'ui-chat': 11,
  'ui-clock': 11, 'ui-cloud-sync': 12, 'ui-cloud': 12, 'ui-color-brush': 20,
  'ui-copy': 12, 'ui-creator': 17, 'ui-debug': 15, 'ui-dev': 14,
  'ui-download': 17, 'ui-edit': 18, 'ui-error': 20, 'ui-external': 20,
  'ui-filter': 17, 'ui-hammer': 15, 'ui-import': 21, 'ui-lan': 14,
  'ui-lock': 22, 'ui-map': 32, 'ui-multiplayer': 22, 'ui-paintbrush': 24,
  'ui-party': 19, 'ui-ping-green': 7, 'ui-ping-offline': 7, 'ui-ping-red': 7,
  'ui-ping-yellow': 7, 'ui-preview': 14, 'ui-profile': 12, 'ui-random': 14,
  'ui-search': 16, 'ui-send': 21, 'ui-server': 15, 'ui-settings': 45,
  'ui-sign': 28, 'ui-sort': 21, 'ui-storage': 17, 'ui-struct-export': 16,
  'ui-struct-load': 16, 'ui-struct-save': 16, 'ui-subscription': 15,
  'ui-tag': 12, 'ui-timer': 9, 'ui-tip': 19, 'ui-touch': 20, 'ui-trade': 18,
  'ui-trash': 14, 'ui-trending': 24, 'ui-undo': 14, 'ui-unlock': 12,
  'ui-video': 30, 'ui-warning': 20,
};

const ALIAS_NATIVE_KEY: Partial<Record<OreIconName, string>> = {
  'chest-dim': 'chest',
  gear: 'wrench',
  globe: 'world',
  users: 'friends',
  star: 'star-gold',
  crown: 'hard',
  sparkle: 'enchanted-book',
  layers: 'construction',
  sword: 'equipment',
  pickaxe: 'survival',
  'pixel-wifi': 'ui-broadcast',
  'pixel-chip': 'ui-server',
  'pixel-bolt': 'ui-trending',
  'pixel-gear-gold': 'ui-advanced',
  'pixel-key': 'ui-lock',
  'pixel-bell': 'ui-bell',
};

function shouldUsePixelated(name: OreIconName, size: number): boolean {
  const key = ALIAS_NATIVE_KEY[name] ?? name;
  const nativeMax = ICON_NATIVE_MAX[key];
  if (!nativeMax) return true;
  // Only use nearest-neighbor when rendering at an exact integer multiple (1x, 2x, 3x...)
  return size >= nativeMax && size % nativeMax === 0;
}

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
    const isMonoWhite = MONO_WHITE_ICONS.has(name);
    const isPixelated = shouldUsePixelated(name, size);
    return (
      <img
        src={imgSrc}
        alt={ariaLabel ?? ''}
        aria-hidden={ariaLabel ? undefined : true}
        width={size}
        height={size}
        draggable={false}
        className={[
          isPixelated ? 'ore-pixel-crisp' : 'ore-pixel-smooth',
          isMonoWhite ? 'ore-icon--mono-white' : '',
          className ?? '',
        ]
          .filter(Boolean)
          .join(' ')}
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

  const isBespoke = (ORE_BESPOKE_ICONS as string[]).includes(name);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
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
      {isBespoke ? renderBespokePixelIcon(name as OreBespokePixelIconName) : renderUiGlyph(name)}
    </svg>
  );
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
    case 'menu':
      return (
        <>
          <rect x="2" y="3" width="12" height="2" fill="currentColor" />
          <rect x="2" y="7" width="12" height="2" fill="currentColor" />
          <rect x="2" y="11" width="12" height="2" fill="currentColor" />
        </>
      );
    case 'sort':
      return (
        <>
          <rect x="4" y="3" width="2" height="8" fill="currentColor" />
          <rect x="2" y="5" width="2" height="2" fill="currentColor" />
          <rect x="6" y="5" width="2" height="2" fill="currentColor" />
          <rect x="10" y="5" width="2" height="8" fill="currentColor" />
          <rect x="8" y="9" width="2" height="2" fill="currentColor" />
          <rect x="12" y="9" width="2" height="2" fill="currentColor" />
        </>
      );
    case 'sort-asc':
      return (
        <>
          <rect x="4" y="3" width="2" height="10" fill="currentColor" />
          <rect x="2" y="5" width="2" height="2" fill="currentColor" />
          <rect x="6" y="5" width="2" height="2" fill="currentColor" />
          <rect x="9" y="11" width="5" height="2" fill="currentColor" />
          <rect x="9" y="7" width="4" height="2" fill="currentColor" />
          <rect x="9" y="3" width="2" height="2" fill="currentColor" />
        </>
      );
    case 'sort-desc':
      return (
        <>
          <rect x="4" y="3" width="2" height="10" fill="currentColor" />
          <rect x="2" y="9" width="2" height="2" fill="currentColor" />
          <rect x="6" y="9" width="2" height="2" fill="currentColor" />
          <rect x="9" y="3" width="5" height="2" fill="currentColor" />
          <rect x="9" y="7" width="4" height="2" fill="currentColor" />
          <rect x="9" y="11" width="2" height="2" fill="currentColor" />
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
