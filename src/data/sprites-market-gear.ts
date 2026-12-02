import { ARMOR_ROWS, CHARM_ROWS, CLOAK_ROWS, SWORD_ROWS } from './sprites-isle-items';
import type { SpriteDef } from './types';

// Markkinapäivien aseiden ja varusteiden pikselispritet (16x16). Esineet: data/market-items.ts.
// Miekat, haarniskat ja viitat käyttävät samoja muotoja kuin saarten esineet
// (data/sprites-isle-items.ts) omilla väreillään.

/** Iso vasara: k ääriviiva, m pää, w kiilto, M pään alareuna, a kuvio, h ja H varsi. */
function hammerRows(emblem: readonly [string, string, string]): string[] {
  return [
    '................',
    '..kkkkkkkkkkkk..',
    '.kmmwwmmmmmmmmk.',
    `.kmm${emblem[0]}mmk.`,
    `.kmm${emblem[1]}mmk.`,
    `.kmm${emblem[2]}mmk.`,
    '.kMMMMMMMMMMMMk.',
    '..kkkkkhhkkkkk..',
    '......khhk......',
    '......khHk......',
    '......khhk......',
    '......kHhk......',
    '......khhk......',
    '......khHk......',
    '......kkkk......',
    '................',
  ];
}

/** Ankkuri vasaran kyljessä (8 pikseliä leveä kuvio). */
const ANCHOR: readonly [string, string, string] = ['mmmaammm', 'mmaaaamm', 'mmmaammm'];
/** Salama vasaran kyljessä. */
const BOLT: readonly [string, string, string] = ['mmmmaamm', 'mmmaammm', 'mmaammmm'];

const GOLD = '#ffd23f';

export const MARKET_GEAR_SPRITES: readonly SpriteDef[] = [
  {
    // Jussi Ketolan heinätalikko: kolme rautapiikkiä ja puuvarsi.
    id: 'pitchfork',
    palette: { k: '#2a1a10', m: '#c9d2dc', w: '#ffffff', h: '#a8763e', H: '#7a5230' },
    rows: [
      '................',
      '...k...k...k....',
      '..kmk.kmk.kmk...',
      '..kmk.kmk.kmk...',
      '..kwk.kwk.kwk...',
      '..kmk.kmk.kmk...',
      '..kmkkkmkkkmk...',
      '..kmmmmmmmmmk...',
      '...kkkkhkkkk....',
      '......khk.......',
      '......khk.......',
      '......kHk.......',
      '......khk.......',
      '......khk.......',
      '......kHk.......',
      '.......k........',
    ],
  },
  {
    // Onnenhevosenkenkä kultaketjussa: naulanreiät näkyvät.
    id: 'horseshoe-charm',
    palette: { k: '#2a2a30', c: GOLD, m: '#a8b0bc', w: '#ffffff', n: '#4a4f5a' },
    rows: [
      '................',
      '......cccc......',
      '.....c....c.....',
      '....kkkkkkkk....',
      '...kmmwwwwmmk...',
      '..kmwmkkkkmmmk..',
      '..kmmk....kmmk..',
      '.kmnmk....kmnmk.',
      '.kmmk......kmmk.',
      '.kmnk......knmk.',
      '.kmmk......kmmk.',
      '.kmnk......knmk.',
      '.kmmk......kmmk.',
      '.kkkk......kkkk.',
      '................',
      '................',
    ],
  },
  {
    // Kaapon onnenkolikko: iso kultakolikko, jossa on K-kirjain.
    id: 'coin-charm',
    palette: { k: '#5a3a10', c: '#e0b040', y: GOLD, Y: '#c08a20', w: '#fff6c0' },
    rows: [
      '................',
      '..c..........c..',
      '...c........c...',
      '....c......c....',
      '.....c....c.....',
      '......kkkk......',
      '.....kyyyyk.....',
      '....kywyYyYk....',
      '....kyyYYyYk....',
      '....kyyYyyYk....',
      '....kyyYYyYk....',
      '....kyyYyYyk....',
      '.....kYYYYk.....',
      '......kkkk......',
      '................',
      '................',
    ],
  },
  {
    // Kauppiaan pitkä punainen takki kultanapeilla.
    id: 'merchant-coat',
    palette: { k: '#2a1010', r: '#a8283a', R: '#701828', o: '#e06070', y: GOLD },
    rows: [
      '................',
      '.....kk..kk.....',
      '...kkrrkkrrkk...',
      '..krrrykkyrrrk..',
      '.krrrryyyyrrrrk.',
      'krrorrkyykrrorrk',
      'krrkrrkyykrrkrrk',
      'krrkrrkyykrrkrrk',
      '.kk.krkyykrk.kk.',
      '....krkyykrk....',
      '....krRyyRrk....',
      '....krrkkrrk....',
      '....kRRkkRRk....',
      '....krrkkrrk....',
      '....kkkkkkkk....',
      '................',
    ],
  },
  {
    // Veikon ankkurinuija: rautainen pää, kyljessä sininen ankkuri.
    id: 'anchor-hammer',
    palette: {
      k: '#1a1a1a',
      m: '#8a929e',
      w: '#d0d8e0',
      M: '#5a606a',
      a: '#1c3f8f',
      h: '#a8763e',
      H: '#7a5230',
    },
    rows: hammerRows(ANCHOR),
  },
  {
    // Pelastusliivi: kirkkaan oranssi, valkoiset hihnat.
    id: 'life-vest',
    palette: { k: '#4a1a00', r: '#ff7a1a', R: '#ffffff', o: '#ffc080' },
    rows: ARMOR_ROWS,
  },
  {
    // Noidan tähtisauva: violetti varsi ja kultainen tähti.
    id: 'star-wand',
    palette: { k: '#1a0a2a', p: '#7a3ab0', P: '#4a1a70', y: '#ffe066', Y: '#ffb020', w: '#ffffff' },
    rows: [
      '...........y....',
      '..........yYy...',
      '.......yyyYwYyyy',
      '........yYYwYYy.',
      '.........yYYYy..',
      '........yYy.yYy.',
      '........yy...yy.',
      '.......kpk......',
      '......kpk.......',
      '.....kpk........',
      '....kpk.........',
      '...kPk..........',
      '..kpk...........',
      '.kPk............',
      '.kk.............',
      '................',
    ],
  },
  {
    // Tähtiviitta: tumman sininen yötaivas ja kultainen solki.
    id: 'star-cloak',
    palette: { k: '#0a0a2a', c: '#2a2a7a', C: '#ffe066', y: '#ffffff' },
    rows: CLOAK_ROWS,
  },
  {
    // Kultasapeli: kultainen kaareva terä ja punainen kädensuoja.
    id: 'gold-cutlass',
    palette: { k: '#3a2a00', w: '#fff6c0', s: GOLD, g: '#e0303a', h: '#4a2a10' },
    rows: [
      '................',
      '..........kk....',
      '.........kwsk...',
      '.........kwsk...',
      '........kwsk....',
      '........kwsk....',
      '.......kwsk.....',
      '......kwsk......',
      '.....kwsk.......',
      '..ggkwsk........',
      '..gkkkk.........',
      '..gkhk..........',
      '..gkhk..........',
      '...kk...........',
      '................',
      '................',
    ],
  },
  {
    // Papukaijakoru: pieni punavihreä papukaija ketjussa.
    id: 'parrot-charm',
    palette: {
      k: '#1a1a1a',
      c: GOLD,
      r: '#e0303a',
      w: '#ffffff',
      e: '#1a1a1a',
      y: '#ffd23f',
      g: '#3fbf4a',
      b: '#3a8ee6',
    },
    rows: [
      '................',
      '...cc......cc...',
      '..c..........c..',
      '..c..........c..',
      '...c........c...',
      '....c......c....',
      '.....cckkcc.....',
      '......krrk......',
      '.....krweyk.....',
      '.....krrrrk.....',
      '....kgrrrgk.....',
      '....kggrggk.....',
      '.....kgggk......',
      '......kbk.......',
      '.......k........',
      '................',
    ],
  },
  {
    // Aavemiekka: läpikuultavan vihreä hehkuva terä.
    id: 'phantom-blade',
    palette: { k: '#1a3a3a', w: '#f0fff8', s: '#9fffe0', g: '#5a5a7a', h: '#2a2a3a' },
    rows: SWORD_ROWS,
  },
  {
    // Hämäränhuntu: harmaanvioletti viitta, hopeinen solki.
    id: 'twilight-veil',
    palette: { k: '#1a1a2a', c: '#5a5a7a', C: '#a890d0', y: '#e8e8f0' },
    rows: CLOAK_ROWS,
  },
  {
    // Jääpuikkomiekka: vaaleansininen jääterä.
    id: 'icicle-sword',
    palette: { k: '#1a3a5a', w: '#ffffff', s: '#bfe6ff', g: '#3fd0ff', h: '#4a5a6a' },
    rows: SWORD_ROWS,
  },
  {
    // Revontulikoru: vihreänä ja violettina hehkuva kivi.
    id: 'aurora-charm',
    palette: { c: '#c8d0dc', b: '#1a3a3a', C: '#4fe0a0', w: '#e0b0ff' },
    rows: CHARM_ROWS,
  },
  {
    // Ukkosvasara: tumma pää, kyljessä keltainen salama.
    id: 'thunder-hammer',
    palette: {
      k: '#0a0a1a',
      m: '#3a4a8a',
      w: '#8aa0e0',
      M: '#1a2a5a',
      a: '#ffe066',
      h: '#c8d0dc',
      H: '#8a929e',
    },
    rows: hammerRows(BOLT),
  },
  {
    // Myrskyhaarniska: myrskynsininen, keltaiset salamaraidat.
    id: 'tempest-armor',
    palette: { k: '#0a0a1a', r: '#2a3a8a', R: '#ffe066', o: '#8aa0e0' },
    rows: ARMOR_ROWS,
  },
];
