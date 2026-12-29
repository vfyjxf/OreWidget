import { compileGrid, ORE_BESPOKE_ICONS, type OreBespokePixelIconName } from './bespokeIcons';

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

export function resolveIcon(name: OreIconName, size: number) {
  const alias = ASSET_ALIAS[name];
  const src = (ORE_PIXEL_ICON_ASSETS as Record<string, string>)[name] ?? alias?.src;
  return {
    src,
    dimmed: alias?.dimmed,
    monoWhite: MONO_WHITE_ICONS.has(name),
    pixelated: shouldUsePixelated(name, size),
  };
}

type GlyphRect = readonly [x: number, y: number, width: number, height: number, fill: string];

const GLYPHS: Partial<Record<OreGlyphIconName, readonly GlyphRect[]>> = {
  'play': [
    [4, 2, 2, 12, 'currentColor'],
    [6, 3, 2, 10, 'currentColor'],
    [8, 4, 2, 8, 'currentColor'],
    [10, 5, 2, 6, 'currentColor'],
    [12, 7, 2, 2, 'currentColor'],
  ],
  'search': [
    [4, 2, 6, 2, 'currentColor'],
    [2, 4, 2, 6, 'currentColor'],
    [10, 4, 2, 6, 'currentColor'],
    [4, 10, 6, 2, 'currentColor'],
    [10, 10, 2, 2, 'currentColor'],
    [12, 12, 2, 2, 'currentColor'],
  ],
  'menu': [
    [2, 3, 12, 2, 'currentColor'],
    [2, 7, 12, 2, 'currentColor'],
    [2, 11, 12, 2, 'currentColor'],
  ],
  'sort': [
    [4, 3, 2, 8, 'currentColor'],
    [2, 5, 2, 2, 'currentColor'],
    [6, 5, 2, 2, 'currentColor'],
    [10, 5, 2, 8, 'currentColor'],
    [8, 9, 2, 2, 'currentColor'],
    [12, 9, 2, 2, 'currentColor'],
  ],
  'sort-asc': [
    [4, 3, 2, 10, 'currentColor'],
    [2, 5, 2, 2, 'currentColor'],
    [6, 5, 2, 2, 'currentColor'],
    [9, 11, 5, 2, 'currentColor'],
    [9, 7, 4, 2, 'currentColor'],
    [9, 3, 2, 2, 'currentColor'],
  ],
  'sort-desc': [
    [4, 3, 2, 10, 'currentColor'],
    [2, 9, 2, 2, 'currentColor'],
    [6, 9, 2, 2, 'currentColor'],
    [9, 3, 5, 2, 'currentColor'],
    [9, 7, 4, 2, 'currentColor'],
    [9, 11, 2, 2, 'currentColor'],
  ],
  'plus': [
    [7, 3, 2, 10, 'currentColor'],
    [3, 7, 10, 2, 'currentColor'],
  ],
  'minus': [
    [3, 7, 10, 2, 'currentColor'],
  ],
  'check': [
    [2, 8, 2, 2, 'currentColor'],
    [4, 10, 2, 2, 'currentColor'],
    [6, 10, 2, 2, 'currentColor'],
    [8, 8, 2, 2, 'currentColor'],
    [10, 6, 2, 2, 'currentColor'],
    [12, 4, 2, 2, 'currentColor'],
  ],
  'close': [
    [3, 3, 2, 2, 'currentColor'],
    [5, 5, 2, 2, 'currentColor'],
    [7, 7, 2, 2, 'currentColor'],
    [9, 9, 2, 2, 'currentColor'],
    [11, 11, 2, 2, 'currentColor'],
    [11, 3, 2, 2, 'currentColor'],
    [9, 5, 2, 2, 'currentColor'],
    [5, 9, 2, 2, 'currentColor'],
    [3, 11, 2, 2, 'currentColor'],
  ],
  'chevron-down': [
    [3, 5, 2, 2, 'currentColor'],
    [5, 7, 2, 2, 'currentColor'],
    [7, 9, 2, 2, 'currentColor'],
    [9, 7, 2, 2, 'currentColor'],
    [11, 5, 2, 2, 'currentColor'],
  ],
  'chevron-up': [
    [3, 9, 2, 2, 'currentColor'],
    [5, 7, 2, 2, 'currentColor'],
    [7, 5, 2, 2, 'currentColor'],
    [9, 7, 2, 2, 'currentColor'],
    [11, 9, 2, 2, 'currentColor'],
  ],
  'chevron-right': [
    [5, 3, 2, 2, 'currentColor'],
    [7, 5, 2, 2, 'currentColor'],
    [9, 7, 2, 2, 'currentColor'],
    [7, 9, 2, 2, 'currentColor'],
    [5, 11, 2, 2, 'currentColor'],
  ],
  'chevron-left': [
    [9, 3, 2, 2, 'currentColor'],
    [7, 5, 2, 2, 'currentColor'],
    [5, 7, 2, 2, 'currentColor'],
    [7, 9, 2, 2, 'currentColor'],
    [9, 11, 2, 2, 'currentColor'],
  ],
  'undo': [
    [5, 3, 2, 2, 'currentColor'],
    [3, 5, 2, 2, 'currentColor'],
    [5, 7, 2, 2, 'currentColor'],
    [5, 5, 7, 2, 'currentColor'],
    [12, 7, 2, 4, 'currentColor'],
    [7, 11, 5, 2, 'currentColor'],
  ],
  'redo': [
    [9, 3, 2, 2, 'currentColor'],
    [11, 5, 2, 2, 'currentColor'],
    [9, 7, 2, 2, 'currentColor'],
    [4, 5, 7, 2, 'currentColor'],
    [2, 7, 2, 4, 'currentColor'],
    [4, 11, 5, 2, 'currentColor'],
  ],
  'trash': [
    [6, 2, 4, 2, 'currentColor'],
    [2, 4, 12, 2, 'currentColor'],
    [4, 6, 2, 8, 'currentColor'],
    [7, 6, 2, 8, 'currentColor'],
    [10, 6, 2, 8, 'currentColor'],
    [4, 12, 8, 2, 'currentColor'],
  ],
  'lock': [
    [5, 2, 6, 2, 'currentColor'],
    [4, 4, 2, 3, 'currentColor'],
    [10, 4, 2, 3, 'currentColor'],
    [3, 7, 10, 7, 'currentColor'],
    [7, 9, 2, 3, 'var(--ore-bg-panel, #313235)'],
  ],
  'unlock': [
    [5, 2, 6, 2, 'currentColor'],
    [10, 4, 2, 3, 'currentColor'],
    [3, 7, 10, 7, 'currentColor'],
    [7, 9, 2, 3, 'var(--ore-bg-panel, #313235)'],
  ],
  'volume-on': [
    [2, 6, 3, 4, 'currentColor'],
    [5, 4, 2, 8, 'currentColor'],
    [7, 3, 2, 10, 'currentColor'],
    [11, 5, 2, 6, 'currentColor'],
    [14, 3, 2, 10, 'currentColor'],
  ],
  'volume-off': [
    [2, 6, 3, 4, 'currentColor'],
    [5, 4, 2, 8, 'currentColor'],
    [7, 3, 2, 10, 'currentColor'],
    [11, 5, 2, 2, 'currentColor'],
    [13, 7, 2, 2, 'currentColor'],
    [11, 9, 2, 2, 'currentColor'],
  ],
  'warning': [
    [7, 2, 2, 2, '#F2C94C'],
    [5, 4, 6, 3, '#F2C94C'],
    [3, 7, 10, 4, '#E5AA2E'],
    [1, 11, 14, 3, '#E5AA2E'],
    [7, 6, 2, 4, '#1E1E1F'],
    [7, 11, 2, 2, '#1E1E1F'],
  ],
  'info': [
    [3, 2, 10, 12, '#4DA3F0'],
    [2, 3, 12, 10, '#4DA3F0'],
    [7, 4, 2, 2, '#FFFFFF'],
    [7, 7, 2, 5, '#FFFFFF'],
  ],
  'copy': [
    [2, 2, 8, 2, 'currentColor'],
    [2, 4, 2, 6, 'currentColor'],
    [6, 6, 8, 8, 'currentColor'],
    [8, 8, 4, 4, 'var(--ore-bg-panel, #313235)'],
  ],
  'moon': [
    [5, 2, 6, 2, 'currentColor'],
    [3, 4, 4, 8, 'currentColor'],
    [5, 12, 6, 2, 'currentColor'],
    [7, 10, 4, 2, 'currentColor'],
    [7, 4, 2, 2, 'currentColor'],
  ],
};

export function glyphRects(name: OreGlyphIconName): readonly GlyphRect[] {
  if (ORE_BESPOKE_ICONS.includes(name as OreBespokePixelIconName)) {
    return compileGrid(name as OreBespokePixelIconName).map(({ x, y, w, fill }) => [x, y, w, 1, fill]);
  }
  return GLYPHS[name] ?? [[4, 4, 8, 8, 'currentColor']];
}
