import React from 'react';

/**
 * Restrained Mojang Bedrock OreUI Palette (muted, earthy, matte — directly sampled
 * from official chest.png, envelope.png, wrench.png, and command-block.png).
 */
export const ORE_PIXEL_PALETTE: Record<string, string> = {
  '#': '#1E1E1F', // Universal Mojang dark charcoal outline
  // Parchment & oak (envelope.png / chest.png)
  p: '#F2E0C4',
  P: '#DFC195',
  t: '#C4914D',
  o: '#A66E29',
  b: '#6B4C2B',
  B: '#453C30',
  // Slate & steel (wrench.png / OreUI charcoal)
  s: '#B8C6D6',
  k: '#5A616E',
  K: '#363A42',
  d: '#23262B',
  I: '#474C57',
  // Muted Mojang gold & azure (bell / shield / gallery)
  y: '#F0D57A',
  Y: '#D9A732',
  g: '#A87822',
  G: '#735016',
  a: '#9AC6E8',
  A: '#558AC2',
  z: '#386394',
  // Muted emerald & wax red (envelope.png / explore)
  e: '#92D474',
  E: '#54A342',
  R: '#C9443C',
  c: '#942B27',
};

export type OreBespokePixelIconName = 'pixel-terminal' | 'pixel-scroll' | 'pixel-shield-gold';

export const ORE_BESPOKE_ICONS: OreBespokePixelIconName[] = [
  'pixel-terminal',
  'pixel-scroll',
  'pixel-shield-gold',
];

export const BESPOKE_PIXEL_GRIDS: Record<OreBespokePixelIconName, readonly string[]> = {
  // 1. Command Terminal (chunky matte slate bezel + deep recessed screen + crisp >_ prompt)
  'pixel-terminal': [
    '................',
    '.##############.',
    '#kssssssssssssk#',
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

  // 2. Parchment Scroll (oak roller rods, warm matte parchment, ink lines, wax seal)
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
    '..#tppppppccPt#.',
    '..#tPPPPPPPPPt#.',
    '.###tttttttt###.',
    '#oOOooooooooOOo#',
    '#bBBBBBBBBBBBBb#',
    '.##############.',
  ],

  // 3. Royal Heater Shield (restrained brass-gold bevel + dusty azure crest)
  'pixel-shield-gold': [
    '................',
    '.##############.',
    '#yYYYYYYYYYYYYg#',
    '#yY##########Gg#',
    '#yY#aAAAzAAA#Gg#',
    '#yY#aAAaaAAA#Gg#',
    '#yY#AAaaAAzA#Gg#',
    '#yY#AaaAAzzA#Gg#',
    '#yY#aAAzzzzA#Gg#',
    '.#Y#AAzzzzzA#G#.',
    '.#g#AzzzzzzA#G#.',
    '..#g#zzzzzz#G#..',
    '...#g#zzzz#G#...',
    '....#G####G#....',
    '.....######.....',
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
