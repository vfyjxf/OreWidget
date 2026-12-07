import React from 'react';

/**
 * Curated Mojang Bedrock OreUI Icon Palette
 * Reverse-engineered directly from official Mojang OreUI PNG assets
 * (wrench.png, envelope.png, chest.png, book-quill.png, gifts.png, gallery.png, minecoin.png).
 */
export const ORE_PIXEL_PALETTE: Record<string, string> = {
  '#': '#1E1E1F', // Universal Mojang OreUI dark charcoal outer border
  // Pure white & warm parchment (envelope.png / book-quill.png)
  W: '#FCFCFC',
  p: '#FFECD1', // Warm parchment cream
  P: '#EDCC9F', // Parchment mid-shade
  t: '#D89D4F', // Tan / parchment fold edge
  // Oak / leather / wood (chest.png / gallery.png)
  o: '#C4813E', // Bright oak
  O: '#A66E29', // Chest oak mid
  b: '#674A2D', // Dark oak shade
  B: '#453C30', // Deep wood rim
  // Cool steel / silver / iron (wrench.png / gifts.png)
  s: '#E2ECF5', // Bright steel shine
  S: '#B3CFEC', // Mojang cool steel highlight
  i: '#9F9FDC', // Lavender-steel midtone (authentic wrench.png!)
  I: '#6E7891', // Deep iron shadow
  // Slate / plum / terminal screen (wrench.png / OreUI dark)
  U: '#4D3A5D', // Official Mojang plum-slate plaque fill
  u: '#383047', // Plum-slate recessed shadow
  k: '#4A5262', // Blue-slate bevel
  K: '#2C323E', // Console dark slate
  d: '#20242C', // Deep recessed screen
  // Gold / Minecoin / Brass (minecoin.png / gallery.png)
  y: '#FFF29D', // Warm cream-gold specular glint
  Y: '#FFDC16', // Minecoin vivid gold
  g: '#E8A827', // Rich amber gold
  G: '#B17818', // Deep bronze shadow
  // Emerald / Grass / Terminal active (explore.png / gallery.png)
  e: '#A0E081', // Mint glow highlight
  E: '#58BA47', // Vivid emerald
  f: '#3C8527', // OreUI green mid
  F: '#245716', // Deep forest shadow
  // Redstone / Scarlet Wax Seal (envelope.png / gifts.png)
  r: '#FF786E', // Bright coral highlight
  R: '#E74338', // Mojang wax-seal scarlet
  c: '#C42B2B', // Redstone crimson
  C: '#7D1B1B', // Deep crimson shadow
  // Diamond / Sky / Water (gallery.png)
  a: '#8EE8FF', // Ice-diamond glint
  A: '#48ADFA', // Vibrant sky blue
  z: '#337EBE', // Deep azure mid
  Z: '#204B7A', // Ocean shadow
  // Amethyst / Enchant / Realms Portal
  m: '#E4B8FF', // Amethyst bright glint
  M: '#A864F5', // Portal purple
  v: '#7638C2', // Deep amethyst
  V: '#46207A', // Shadow violet
};

export type OreBespokePixelIconName =
  // Original 8 (rebuilt to 16×16 Mojang OreUI craft standard)
  | 'pixel-terminal'
  | 'pixel-key'
  | 'pixel-wifi'
  | 'pixel-chip'
  | 'pixel-gear-gold'
  | 'pixel-bolt'
  | 'pixel-scroll'
  | 'pixel-shield-gold'
  // 16 Essential UI & Game-App OreUI Icons
  | 'pixel-folder'
  | 'pixel-save'
  | 'pixel-download'
  | 'pixel-upload'
  | 'pixel-bell'
  | 'pixel-home'
  | 'pixel-palette'
  | 'pixel-sliders'
  | 'pixel-code'
  | 'pixel-database'
  | 'pixel-cloud'
  | 'pixel-calendar'
  | 'pixel-tag'
  | 'pixel-bookmark'
  | 'pixel-bug'
  | 'pixel-wand';

export const ORE_BESPOKE_ICONS: OreBespokePixelIconName[] = [
  'pixel-terminal',
  'pixel-scroll',
  'pixel-shield-gold',
  'pixel-key',
  'pixel-wifi',
  'pixel-chip',
  'pixel-gear-gold',
  'pixel-bolt',
  'pixel-folder',
  'pixel-save',
  'pixel-download',
  'pixel-upload',
  'pixel-bell',
  'pixel-home',
  'pixel-palette',
  'pixel-sliders',
  'pixel-code',
  'pixel-database',
  'pixel-cloud',
  'pixel-calendar',
  'pixel-tag',
  'pixel-bookmark',
  'pixel-bug',
  'pixel-wand',
];

/**
 * 16×16 pixel-art grids ('.' = transparent).
 * Every icon follows Mojang's official OreUI silhouette grammar:
 * solid #1E1E1F outer outline, full-frame readability, hue-shifted highlight/shadow ramps,
 * and vibrant Minecraft focal accents.
 */
export const BESPOKE_PIXEL_GRIDS: Record<OreBespokePixelIconName, readonly string[]> = {
  // 1. Command Terminal (chunky slate frame, traffic dots, deep screen, emerald >_ prompt)
  'pixel-terminal': [
    '................',
    '.##############.',
    '#kSSSSSSSSSSSSk#',
    '#kRkYkEkkkkkkkk#',
    '################',
    '#KddddddddddddK#',
    '#KdEddddddddddK#',
    '#KddedddddddddK#',
    '#KdddeedddddddK#',
    '#KddedddddddddK#',
    '#KdEdddeeeeeddK#',
    '#KddddddddddddK#',
    '#KKKKKKKKKKKKKK#',
    '#IIIIIIIIIIIIII#',
    '.##############.',
    '................',
  ],

  // 2. Parchment Scroll (oak roller rods, cream paper, crisp text lines, scarlet wax seal)
  'pixel-scroll': [
    '.##############.',
    '#oOOooooooooOOo#',
    '#bBBppppppppBBb#',
    '.###pppppppp###.',
    '..#tppppppppPt#.',
    '..#tppbbbpppPt#.',
    '..#tppppppppPt#.',
    '..#tppbbbbppPt#.',
    '..#tppppppRRPt#.',
    '..#tppbbppRcPt#.',
    '..#tppppppCCPt#.',
    '..#tPPPPPPPPPt#.',
    '.###tttttttt###.',
    '#oOOooooooooOOo#',
    '#bBBBBBBBBBBBBb#',
    '.##############.',
  ],

  // 3. Royal Heater Shield (Minecoin gold bevel frame + sky-diamond crest + white shine)
  'pixel-shield-gold': [
    '................',
    '.##############.',
    '#yYYYYYYYYYYYYg#',
    '#yY##########Gg#',
    '#yY#aAAAzAAA#Gg#',
    '#yY#aAAaWAAA#Gg#',
    '#yY#AAaWAAzA#Gg#',
    '#yY#AaWAAzzA#Gg#',
    '#yY#AWAAzzzA#Gg#',
    '.#Y#AAzzzzzA#G#.',
    '.#g#AzzzzzzA#G#.',
    '..#g#zzzzzz#G#..',
    '...#g#zzzz#G#...',
    '....#G####G#....',
    '.....######.....',
    '................',
  ],

  // 4. Trial Chamber Golden Key (chunky diagonal silhouette, emerald gem bow, 2 crisp teeth)
  'pixel-key': [
    '................',
    '..######........',
    '.#yYYYYg#.......',
    '#yY#ee#Yg#......',
    '#yY#eE#Yg#......',
    '#yY#Ef#Yg#......',
    '.#g####Yg#......',
    '..#gGGyYYg#.....',
    '....##gYYYg#....',
    '......#gYYYg#...',
    '.......#gYYYg#..',
    '........#gYYyg#.',
    '.......#gYg#Yg#.',
    '.......#GG#gYg#.',
    '........##.#GG#.',
    '............##..',
  ],

  // 5. OreUI Signal Plaque (wrench.png-style plum-slate tile with glowing diamond Wi-Fi arcs)
  'pixel-wifi': [
    '.##############.',
    '#UUUUUUUUUUUUUU#',
    '#UuuuuuuuuuuuuU#',
    '#Uu#aaAAAAaa#uU#',
    '#U#aAAzzzzAAa#U#',
    '#U#Az#uuuu#zA#U#',
    '#Uu##u#aa#u##uU#',
    '#Uuuu#aAAa#uuuU#',
    '#Uuuu#z##z#uuuU#',
    '#Uuuuu#uu#uuuuU#',
    '#Uuuuu#aa#uuuuU#',
    '#Uuuuu#AA#uuuuU#',
    '#Uuuuuu##uuuuuU#',
    '#uuuuuuuuuuuuuu#',
    '.##############.',
    '................',
  ],

  // 6. Redstone-Emerald Processor Block (steel pins, plum-slate die, gold traces, emerald core)
  'pixel-chip': [
    '....#S#..#S#....',
    '...############.',
    '..#kUUUUUUUUUUk#',
    '.##kUY#uuuu#YUk#',
    '#SkU##eEEEE##UkS',
    '#IkUu#eEEEE#uUkI',
    '.##Uu#eEeeE#uU##',
    '..#Uu#EEffE#uU#.',
    '.##Uu#Effff#uU##',
    '#SkUu#fffff#uUkS',
    '#IkU##fffff##UkI',
    '.##kUY#uuuu#YUk#',
    '..#kUUUUUUUUUUk#',
    '...############.',
    '....#I#..#I#....',
    '................',
  ],

  // 7. Create-Style Clockwork Brass Gear (full 16×16 8-tooth wheel, steel hub)
  'pixel-gear-gold': [
    '......####......',
    '.....#yYYg#.....',
    '..###yYYYYg###..',
    '.#yYYyYYYYgYYg#.',
    '.#yYYYYYYYYYYg#.',
    '..#yYY####YYg#..',
    '###yY#sSSi#Yg###',
    '#yYYY#sSSi#YYGg#',
    '#gYYY#SSiI#YYGg#',
    '###gY#iIII#YG###',
    '..#gYY####YGG#..',
    '.#gGGYYYYYYGGg#.',
    '.#gGGgGGGGgGGg#.',
    '..###gGGGGg###..',
    '.....#GGGG#.....',
    '......####......',
  ],

  // 8. Enchanted Lightning Bolt (bold chunky diagonal bolt + cyan spark pixels)
  'pixel-bolt': [
    '.......#####....',
    '......#yYYYg#...',
    '.....#yYYYYg#...',
    '....#yYYYYg#..a.',
    '...#yYYYYg#.....',
    '..#yYYYYYg####..',
    '.#yYYYYYYYYYYg#.',
    '.#gGGGGyYYYYg#..',
    '......#yYYYg#...',
    '.....#yYYYg#....',
    '..a.#yYYYg#.....',
    '....#yYYg#......',
    '...#yYYg#.......',
    '...#gGg#........',
    '...###..........',
    '................',
  ],

  // 9. Minecraft Oak-Gold Folder (back tab, peeking parchment sheet, bright gold front cover)
  'pixel-folder': [
    '................',
    '.#######........',
    '#gGGGGGG#.......',
    '#gYYYYYg#######.',
    '#g#pppppppppp##.',
    '#yYYYYYYYYYYYYg#',
    '#yYYYYYYYYYYYYg#',
    '#yYyyyyyyyyYYYg#',
    '#yYYYYYYYYYYYYg#',
    '#yYYYYYYYYYYYYg#',
    '#yYYYYYYYYYYYYg#',
    '#gYYYYYYYYYYYYg#',
    '#gGGGGGGGGGGGGg#',
    '#GGGGGGGGGGGGGG#',
    '.##############.',
    '................',
  ],

  // 10. World Save Disk (azure casing, steel shutter, parchment label with red stripe)
  'pixel-save': [
    '.############...',
    '#aAA#sSSs#AAz#..',
    '#aAA#sSSi#AAzz#.',
    '#aAA#sS#i#AAzzA#',
    '#aAA#SSiI#AAzzA#',
    '#aAA######AAzzA#',
    '#aAAAAAAAAAAzzA#',
    '#aA##########zA#',
    '#aA#RRRRRRRR#zA#',
    '#aA#pppppppp#zA#',
    '#aA#ppbbbbpp#zA#',
    '#zA#pppppppp#zA#',
    '#zA#PPPPPPPP#zA#',
    '#zz##########zz#',
    '.##############.',
    '................',
  ],

  // 11. Emerald Download (vivid emerald arrow dropping into steel tray)
  'pixel-download': [
    '.....######.....',
    '.....#eEEE#.....',
    '.....#eEEf#.....',
    '.....#eEEf#.....',
    '..####eEEf####..',
    '.#eEEEeEEfEEEf#.',
    '..#eEEEEEfEEf#..',
    '...#eEEEEfEf#...',
    '....#eEEEff#....',
    '.....#Efff#.....',
    '.###..####..###.',
    '#sSi#......#sSi#',
    '#sSS########SSi#',
    '#sSSSSSSSSSSSSi#',
    '#IIIIIIIIIIIIII#',
    '.##############.',
  ],

  // 12. Sky-Diamond Upload (vivid sky-blue arrow launching above steel tray)
  'pixel-upload': [
    '.......##.......',
    '......#aA#......',
    '.....#aAAz#.....',
    '....#aAAAAz#....',
    '...#aAAAAAAz#...',
    '..#aAAAAAAAAz#..',
    '.#aAAAaAAzAAAz#.',
    '..####aAAz####..',
    '.....#aAAz#.....',
    '.....#aAAz#.....',
    '.###.#zzzz#.###.',
    '#sSi#.####.#sSi#',
    '#sSS########SSi#',
    '#sSSSSSSSSSSSSi#',
    '#IIIIIIIIIIIIII#',
    '.##############.',
  ],

  // 13. Minecraft Village Bell (oak crossbar, golden bell dome, scarlet unread badge)
  'pixel-bell': [
    '.##############.',
    '#oOOOOOOOOOOOOo#',
    '#bBBBB#YY#BBBBb#',
    '.####yYYYYg####.',
    '....#yYYYYg##R#.',
    '...#yYYYYYY#rRR#',
    '...#yYYYYYY#RRc#',
    '...#yYYYYYYg#c#.',
    '..#yYYYYYYYYg#..',
    '..#yYYYYYYYYg#..',
    '.#yYYYYYYYYYYg#.',
    '.#gGGGGGGGGGGg#.',
    '..#####YY#####..',
    '......#GG#......',
    '.......##.......',
    '................',
  ],

  // 14. Minecraft Cottage Home (terracotta gable roof, cream walls, oak door, blue window)
  'pixel-home': [
    '.......##.......',
    '......#rR#......',
    '.....#rRRR#.....',
    '....#rRRRRc#....',
    '...#rRRRRRRc#...',
    '..#rRRRRRRRRc#..',
    '.#rRRRRRRRRRRc#.',
    '#rRcCCCCCCCCcRc#',
    '.##pppppppppp##.',
    '..#pp#aA#pppp#..',
    '..#pp#Az#pOOo#..',
    '..#pp####pObo#..',
    '..#pppppppOYo#..',
    '..#PPPPPPPobo#..',
    '..############..',
    '................',
  ],

  // 15. Minecraft Dye Palette (oak painter board + Redstone, Gold, Emerald, Diamond dye blobs)
  'pixel-palette': [
    '....########....',
    '..##oOOOOOOo##..',
    '.#oOO#RR#OOOOo#.',
    '#oOO#rRRc#OOOOo#',
    '#oO#YY##EE#OOOo#',
    '#oO#yYg#eEf#OOo#',
    '#oOO##OO##OOOOo#',
    '#oO#AA#OOOOOOOo#',
    '#oO#aAz#OO#####.',
    '#oOO##OOOO#.....',
    '.#oOOOOOO##.....',
    '.#bOOOOO#..##...',
    '..#bOOOO#..#o#..',
    '...##bBB####b#..',
    '.....########...',
    '................',
  ],

  // 16. OreUI Mixers / Sliders (3 crisp channels with bold 4px Emerald, Gold & Diamond knobs)
  'pixel-sliders': [
    '.##############.',
    '#kUUUUUUUUUUUUk#',
    '#u#eEE#dd#dd#du#',
    '#u#EEf#dd#dd#du#',
    '#u#####dd#dd#du#',
    '#udd#dd##dd##du#',
    '#udd#d#yYY#d#du#',
    '#udd#d#YYg#d#du#',
    '#udd#d#####d#du#',
    '#udd#dd#dd#aAA#u',
    '#udd#dd#dd#AAz#u',
    '#udd#dd#dd#####u',
    '#udd#dd#dd#dd#u#',
    '#uuuuuuuuuuuuuu#',
    '.##############.',
    '................',
  ],

  // 17. Code Plaque (wrench.png-style plum-slate tile with symmetric steel < > & gold /)
  'pixel-code': [
    '.##############.',
    '#UUUUUUUUUUUUUU#',
    '#UuuuuuuuuuuuuU#',
    '#Uuuuuuuu#Yu#uU#',
    '#Uuu#Suuu#Yu#uU#',
    '#Uu#SS#u#Yu#S#U#',
    '#U#SS#uuYu#SS#U#',
    '#U#Si#u#Yu#uSS#U',
    '#Uu#Si#Yu#uSS#U#',
    '#Uuu#SiYu#SS#uU#',
    '#Uuuuu#Y#Si#uuU#',
    '#Uuuuu#u#i#uuuU#',
    '#UuuuuuuuuuuuuU#',
    '#uuuuuuuuuuuuuu#',
    '.##############.',
    '................',
  ],

  // 18. Stacked Storage Database (3 bevelled steel tiers with glowing emerald/diamond LEDs)
  'pixel-database': [
    '..############..',
    '.#sSSSSSSSSSSi#.',
    '#sSSsSSSSSSiSSi#',
    '#IIIIIIIIIIIIII#',
    '#kSS#eE#SSSSSSk#',
    '#kII####IIIIIIk#',
    '.##############.',
    '#sSSSSSSSSSSSSi#',
    '#kSS#aA#SSSSSSk#',
    '#kII####IIIIIIk#',
    '.##############.',
    '#sSSSSSSSSSSSSi#',
    '#kSS#eE#SSSSSSk#',
    '#kIIIIIIIIIIIIk#',
    '.##############.',
    '................',
  ],

  // 19. Minecraft Blocky Cloud (fluffy white cloud with sky-blue underside shadow)
  'pixel-cloud': [
    '................',
    '................',
    '.....######.....',
    '....#WWWWWW#....',
    '...#WWWWWWWW#...',
    '..#WWWWWWWWWW##.',
    '.#WWWWWWWWWWWWs#',
    '#WWWWWWWWWWWWWs#',
    '#WWWWWssWWWWWWs#',
    '#sWWWssssWWWWss#',
    '#SsSSSSSSSSSSsS#',
    '#aAAaaaaaaaaAAa#',
    '.##############.',
    '................',
    '................',
    '................',
  ],

  // 20. Minecraft Calendar (scarlet header, steel rings, parchment sheet, emerald highlight day)
  'pixel-calendar': [
    '...##......##...',
    '..#sS#....#sS#..',
    '.##sS######sS##.',
    '#rRRRRRRRRRRRRc#',
    '#RRRRRRRRRRRRRc#',
    '################',
    '#ppppppppppppPP#',
    '#ppIIppIIppIIPP#',
    '#ppppppppppppPP#',
    '#ppIIppEEppIIPP#',
    '#ppppppEfppppPP#',
    '#ppIIppIIppIIPP#',
    '#PPPPPPPPPPPPPP#',
    '#tttttttttttttt#',
    '.##############.',
    '................',
  ],

  // 21. Minecraft Name Tag (diagonal parchment-and-leather tag with steel ring & emerald stripe)
  'pixel-tag': [
    '................',
    '.......#######..',
    '......#tpppppp#.',
    '.....#tppEpp#S#.',
    '....#tppEfpp#i#.',
    '...#tppEfppppP#.',
    '..#tppEfppppPt#.',
    '.#tppppppppPt#..',
    '#tppbbppppPt#...',
    '#PppbbpppPt#....',
    '.#PpppppPt#.....',
    '..#PpppPt#......',
    '...#PPPt#.......',
    '....#tt#........',
    '.....##.........',
    '................',
  ],

  // 22. Enchanted Crimson Bookmark (swallowtail scarlet banner + gold star center)
  'pixel-bookmark': [
    '................',
    '..############..',
    '..#rRRRRRRRRc#..',
    '..#rRRRRRRRRc#..',
    '..#rRRRYYRRRc#..',
    '..#rRRyYYgRRc#..',
    '..#rRRYyyYRRc#..',
    '..#rRRRYYRRRc#..',
    '..#rRRRRRRRRc#..',
    '..#rRRRRRRRRc#..',
    '..#cRRRRRRRRc#..',
    '..#cRRR##RRRc#..',
    '..#cRR#..#RRc#..',
    '..#cC#....#Cc#..',
    '..###......###..',
    '................',
  ],

  // 23. Redstone Debug Beetle (cute chunky Minecraft ladybug/bug with spots & antennae)
  'pixel-bug': [
    '....##....##....',
    '.....#k##k#.....',
    '....#kKKKKk#....',
    '....#KkKKkK#....',
    '..##.######.##..',
    '.#k##rR##Rr##k#.',
    '..##rRR##RRc##..',
    '..#rR#R##R#Rc#..',
    '.##rRRR##RRRc##.',
    '#k#rRRR##RRRc#k#',
    '..#cR#R##R#Rc#..',
    '..#cRRR##RRRc#..',
    '.#k#cCC##CCc#k#.',
    '..#..######..#..',
    '................',
    '................',
  ],

  // 24. Enchanted Magic Wand (diagonal oak rod + glowing amethyst-gold star crystal + sparkles)
  'pixel-wand': [
    '..........#y#...',
    '.........#yYy#..',
    '.......##yYmyY##',
    '....y..#mMYMMMm#',
    '........#vMMMv#.',
    '.......#yYvMvY#.',
    '......#oO#yYy#..',
    '.....#oOb#.#m#..',
    '....#oOb#....a..',
    '...#oOb#........',
    '..#oOb#.........',
    '.#oOb#..........',
    '#oOb#...........',
    '#bB#............',
    '.##.............',
    '................',
  ],
};

interface PixelRect {
  x: number;
  y: number;
  w: number;
  fill: string;
}

const COMPILED_CACHE = new Map<OreBespokePixelIconName, PixelRect[]>();

function compileGrid(name: OreBespokePixelIconName): PixelRect[] {
  const cached = COMPILED_CACHE.get(name);
  if (cached) return cached;

  const rows = BESPOKE_PIXEL_GRIDS[name];
  const rects: PixelRect[] = [];

  for (let y = 0; y < rows.length; y++) {
    const row = rows[y];
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      const fill = ch === '.' ? undefined : ORE_PIXEL_PALETTE[ch];
      if (!fill) {
        x++;
        continue;
      }
      let run = 1;
      while (x + run < row.length && row[x + run] === ch) {
        run++;
      }
      rects.push({ x, y, w: run, fill });
      x += run;
    }
  }

  COMPILED_CACHE.set(name, rects);
  return rects;
}

export function renderBespokePixelIcon(name: OreBespokePixelIconName): React.ReactNode {
  const rects = compileGrid(name);
  return (
    <>
      {rects.map((r, idx) => (
        <rect key={idx} x={r.x} y={r.y} width={r.w} height={1} fill={r.fill} />
      ))}
    </>
  );
}
