import { MARKET } from './market';
import type { MarketStallDef, SpriteDef } from './types';

// Markkinapäivien kuvat: kojut kartalla (auki ja kiinni) sekä herkut ja juomat (16x16).
// Aseet ja varusteet: data/sprites-market-gear.ts. Esineet: data/market-items.ts.

/** Pullo: k ääriviiva, c korkki, g tyhjä lasi, l juoma, L tumma juoma, o kupla, w kiilto. */
const POTION_ROWS = [
  '................',
  '......kkkk......',
  '......kcck......',
  '.....kkkkkk.....',
  '......kggk......',
  '......kggk......',
  '.....kggggk.....',
  '....kllllllk....',
  '...kllolllllk...',
  '...kwllllollk...',
  '...kwlllllllk...',
  '...kllollllLk...',
  '...kLllllllLk...',
  '....kLLLLLLk....',
  '.....kkkkkk.....',
  '................',
];

const ITEM_SPRITES: readonly SpriteDef[] = [
  {
    // Jussin mummon mustikkapiirakka.
    id: 'blueberry-pie',
    palette: { k: '#4a2a10', c: '#d8a050', C: '#a8743a', b: '#4a3a9a', B: '#7060d0' },
    rows: [
      '................',
      '................',
      '................',
      '................',
      '....kkkkkkkk....',
      '..kkccbccbcckk..',
      '.kcbbcbbcbbcbck.',
      'kcbBbbbBbbbBbbck',
      'kcbbbBbbbBbbbbck',
      'kccbcbccbcbcbcck',
      'kCccccccccccccCk',
      '.kCCCCCCCCCCCCk.',
      '..kkkkkkkkkkkk..',
      '................',
      '................',
      '................',
    ],
  },
  {
    // Kaapon markkinamakkara sämpylässä sinapin kanssa.
    id: 'market-sausage',
    palette: {
      k: '#3a1a0a',
      b: '#e0a050',
      B: '#b07830',
      s: '#c0482a',
      w: '#ff9a7a',
      y: '#ffe030',
    },
    rows: [
      '................',
      '................',
      '................',
      '................',
      '...kkkkkkkkkk...',
      '..kbbbbbbbbbbk..',
      '.kssssssssssssk.',
      'kswyssyssyssyssk',
      '.kssssssssssssk.',
      '..kbbbbbbbbbbk..',
      '..kBBBBBBBBBBk..',
      '...kkkkkkkkkk...',
      '................',
      '................',
      '................',
      '................',
    ],
  },
  {
    id: 'sea-breeze-potion',
    palette: {
      k: '#0a2a3a',
      c: '#a8763e',
      g: '#d8f0ff',
      l: '#3fd0d0',
      L: '#1f8a9a',
      o: '#c8ffff',
      w: '#ffffff',
    },
    rows: POTION_ROWS,
  },
  {
    id: 'bubble-potion',
    palette: {
      k: '#1a0a2a',
      c: '#7a5230',
      g: '#e8d8ff',
      l: '#b04ae0',
      L: '#702a9a',
      o: '#ffd0ff',
      w: '#ffffff',
    },
    rows: POTION_ROWS,
  },
  {
    // Kalle Kompassin kookosjuoma pillillä.
    id: 'coconut-drink',
    palette: { k: '#2a1a0a', p: '#ff6ab0', w: '#fff8e8', b: '#8a5a2b', B: '#5a3a1a' },
    rows: [
      '................',
      '..........kk....',
      '.........kpk....',
      '.........kpk....',
      '........kpk.....',
      '....kkkkpkkkk...',
      '...kwwwwpwwwwk..',
      '..kbwwwwwwwwwbk.',
      '..kbbbbbbbbbbbk.',
      '..kbBbbbbbbBbbk.',
      '..kbbbBbbbbbbbk.',
      '...kbbbbbbbbbk..',
      '....kBBBBBBBk...',
      '.....kkkkkkk....',
      '................',
      '................',
    ],
  },
  {
    // Veera Varjon kummituskarkki: hehkuva haamu tikun nokassa.
    id: 'ghost-candy',
    palette: { k: '#1a3a3a', g: '#c8fff0', e: '#1a1a1a', o: '#4a3a5a', h: '#f0e0c0' },
    rows: [
      '................',
      '.....kkkkkk.....',
      '....kggggggk....',
      '...kggggggggk...',
      '...kgeeggeegk...',
      '...kggggggggk...',
      '...kgggoogggk...',
      '...kggggggggk...',
      '...kgkgkkgkgk...',
      '.......hh.......',
      '.......hh.......',
      '.......hh.......',
      '.......hh.......',
      '.......hh.......',
      '................',
      '................',
    ],
  },
  {
    // Pekka Pakkasen jäätelötötterö: mansikka- ja mustikkapallo.
    id: 'ice-cream',
    palette: {
      k: '#3a2a1a',
      p: '#ff9ac8',
      w: '#ffffff',
      b: '#8ab8ff',
      c: '#e0b070',
      C: '#a8743a',
    },
    rows: [
      '................',
      '......kkkk......',
      '.....kppppk.....',
      '....kpwppppk....',
      '....kppppppk....',
      '...kkbbbbbbkk...',
      '..kbbwbbbbbbbk..',
      '..kbbbbbbbbbbk..',
      '...kcCccCccCk...',
      '....kcCccCck....',
      '.....kcCcCk.....',
      '.....kCccCk.....',
      '......kcck......',
      '.......kk.......',
      '................',
      '................',
    ],
  },
  {
    id: 'thunder-potion',
    palette: {
      k: '#1a1a0a',
      c: '#4a4f5a',
      g: '#fff8d0',
      l: '#ffe030',
      L: '#d0a010',
      o: '#ffffff',
      w: '#ffffff',
    },
    rows: POTION_ROWS,
  },
];

// --- Kojut kartalla: 24 × 20 pikseliä. Katoksen raidat ovat kojun omaa väriä. ---

const BOOTH_WIDTH = 24;
/** Katoksen raidat: a kojun väri, w valkoinen. */
const STRIPES = 'k' + 'aaww'.repeat(6).slice(0, BOOTH_WIDTH - 2) + 'k';
const EDGE = 'k'.repeat(BOOTH_WIDTH);
const OPENING = `.kp${'.'.repeat(BOOTH_WIDTH - 6)}pk.`;
/** Suljettu koju: luukku (s ja S lautoja) peittää aukon. */
const SHUTTER = (plank: string): string => `.kp${plank.repeat(BOOTH_WIDTH - 6)}pk.`;
/** Tiskin etupuoli: c puuta, a kojun värinen raita. */
const COUNTER = (wood: string): string => `k${wood.repeat(BOOTH_WIDTH - 2)}k`;
/** Tiskillä myytävänä tavaroita (värikkäitä pikseleitä). */
const GOODS = `.kp.${'yy..rr..gg..bb..'.padEnd(BOOTH_WIDTH - 8, '.')}.pk.`;

function boothRows(open: boolean): string[] {
  const middle = open
    ? [OPENING, OPENING, OPENING, OPENING, OPENING, OPENING, GOODS]
    : [0, 1, 2, 3, 4, 5, 6].map((row) => SHUTTER(row % 2 === 0 ? 's' : 'S'));
  return [
    `.${'k'.repeat(BOOTH_WIDTH - 2)}.`,
    STRIPES,
    STRIPES,
    STRIPES,
    EDGE,
    ...middle,
    EDGE,
    COUNTER('c'),
    COUNTER('C'),
    COUNTER('a'),
    COUNTER('c'),
    COUNTER('C'),
    COUNTER('c'),
    EDGE,
  ];
}

/** Kojun kuvan tunniste kartalla (auki tai kiinni). */
export function boothSprite(stall: MarketStallDef, open: boolean): string {
  return `${stall.id}-${open ? 'open' : 'closed'}`;
}

function booth(stall: MarketStallDef, open: boolean): SpriteDef {
  return {
    id: boothSprite(stall, open),
    palette: {
      k: '#2a1a10',
      a: stall.awning,
      w: '#ffffff',
      p: '#7a5230',
      c: '#a8763e',
      C: '#8a5a2b',
      s: '#9a6a3a',
      S: '#7a4a20',
      y: '#ffd23f',
      r: '#e0303a',
      g: '#3fbf4a',
      b: '#3a8ee6',
    },
    rows: boothRows(open),
  };
}

export const MARKET_SPRITES: readonly SpriteDef[] = [
  ...ITEM_SPRITES,
  ...MARKET.stalls.flatMap((stall) => [booth(stall, true), booth(stall, false)]),
];
