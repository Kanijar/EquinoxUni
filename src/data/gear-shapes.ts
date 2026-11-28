import type {
  ArmorShape,
  CharmShape,
  GearShape,
  HelmetShape,
  WeaponShape,
} from './types-gear-look';

// Varusteiden kuviot sankarin päällä (16 × 16 sprite, data/hero-looks.ts baseRows).
// Sankarin kädet ovat sarakkeissa 3 ja 12 riveillä 9–10, joten ase on sarakkeessa 13
// (kahva käden vieressä, terä ylöspäin). Kirjaimet: ks. GearShape (data/types-gear-look.ts).

const HANDLE_TO_12 = Array.from({ length: 10 }, () => '.............R..');

/** Aseet kädessä. */
export const WEAPON_SHAPES: Readonly<Record<WeaponShape, GearShape>> = {
  sword: {
    top: 2,
    rows: [
      ...Array.from({ length: 6 }, () => '.............W..'),
      '............GGG.',
      '.............R..',
      '.............R..',
      '.............G..',
    ],
  },
  saber: {
    top: 3,
    rows: [
      '...............W',
      '..............W.',
      '..............W.',
      '.............W..',
      '.............W..',
      '............GGG.',
      '.............R..',
      '.............R..',
    ],
  },
  knife: {
    top: 6,
    rows: [
      '.............W..',
      '.............W..',
      '.............W..',
      '.............G..',
      '.............R..',
    ],
  },
  axe: {
    top: 3,
    rows: ['.............RWW', '.............RGW', '.............RW.', ...HANDLE_TO_12.slice(4)],
  },
  club: {
    top: 3,
    rows: [
      '.............WW.',
      '............GWWG',
      '.............WW.',
      '.............WW.',
      '.............W..',
      ...HANDLE_TO_12.slice(6),
    ],
  },
  hammer: {
    top: 3,
    rows: ['............WWWW', '............GGGG', ...HANDLE_TO_12.slice(3)],
  },
  staff: {
    top: 0,
    rows: ['.............GG.', '............GWWG', '.............GG.', ...HANDLE_TO_12],
  },
  spear: {
    top: 0,
    rows: [
      '.............W..',
      '............WWW.',
      '.............W..',
      '.............G..',
      ...HANDLE_TO_12.slice(1),
    ],
  },
  trident: {
    top: 0,
    rows: ['...........W.W.W', '...........W.W.W', '...........GWWWG', ...HANDLE_TO_12],
  },
  greatsword: {
    // Dev-miekka: leveä hehkuva terä (W ydin, G hehku), leveä väistin ja kahva (R), nuppi G.
    top: 0,
    rows: [
      '.............W..',
      ...Array.from({ length: 7 }, () => '............GWG.'),
      '...........RRRRR',
      '.............R..',
      '.............R..',
      '.............G..',
    ],
  },
};

/** Vartalon varusteet. Peittävät paidan; kädet (sarakkeet 3 ja 12) jäävät näkyviin. */
export const ARMOR_SHAPES: Readonly<Record<ArmorShape, GearShape>> = {
  clothes: {
    top: 7,
    rows: ['....AAAAAAAA....', '...AAAAAAAAAA...', '....AAAAAAAA....', '....TTTTTTTT....'],
  },
  vest: {
    top: 7,
    rows: ['....AAA..AAA....', '...AAAA..AAAA...', '....AAA..AAA....', '....TTTTTTTT....'],
  },
  plate: {
    top: 7,
    rows: ['...TTAAAAAATT...', '...TAAATTAAAT...', '....AAAAAAAA....', '....TTTTTTTT....'],
  },
  scale: {
    top: 7,
    rows: ['....TTTTTTTT....', '...ATATATATAT...', '....TATATATA....', '....ATATATAT....'],
  },
  cloak: {
    // Viitta roikkuu selässä molemmin puolin, soljet olkapäillä, ja paita näkyy keskeltä.
    top: 7,
    rows: [
      '...TTT....TTT...',
      '..AA........AA..',
      '..A..........A..',
      '..A..........A..',
      '..AA........AA..',
      '..AA........AA..',
      '...A........A...',
    ],
  },
  pauldrons: {
    // Dev-haarniska: isot olkasuojat yli olkapäiden, hehkuvat reunat ja vyö (reunuksen värillä).
    top: 7,
    rows: ['..TTTAAAAAATTT..', '..TTAAAAAAAATT..', '....TAAAAAAT....', '....TTTTTTTT....'],
  },
};

/** Korut kaulassa. */
export const CHARM_SHAPES: Readonly<Record<CharmShape, GearShape>> = {
  pendant: {
    top: 7,
    rows: ['.....N....N.....', '......NPPN......', '.......PP.......'],
  },
  star: {
    // Dev-amuletti: iso tähti, jossa on kärki, leveät sakarat ja kaksi jalkaa.
    top: 7,
    rows: ['.....N....N.....', '......NPPN......', '.....PPPPPP.....', '......P..P......'],
  },
};

/**
 * Kypärät päässä. Sankarin hiukset ovat riveillä 0–3 (data/hero-looks.ts), ja eri
 * hiustyylit nousevat eri korkeuksille. Siksi rivi 0 pyyhitään (X), etteivät piikkitukka
 * tai irokeesi pistä kypärän läpi, ja rivillä 3 pyyhitään lippiksen lippa (sarakkeet 13–14).
 * Pitkän tukan sivut jäävät näkyviin kypärän alta.
 */
export const HELMET_SHAPES: Readonly<Record<HelmetShape, GearShape>> = {
  cap: {
    // Nahkalakki: matala kupu ja otsanauha.
    top: 0,
    rows: ['...XXXXXXXXXX...', '.....HHHHHH.....', '....HHHHHHHH....', '...EEEEEEEEEEXX.'],
  },
  helm: {
    // Kupukypärä: leveämpi kuin pää, niitattu nauha ja poskisuojat silmien vieressä.
    top: 0,
    rows: [
      '...XXXHHHHXXX...',
      '....HHHHHHHH....',
      '...HHHHHHHHHH...',
      '...EEEEEEEEEEXX.',
      '...H........H...',
      '...H........H...',
    ],
  },
  horned: {
    // Sarvikypärä: sarvet (E) nousevat sivuilta.
    top: 0,
    rows: ['..EXXXXXXXXXXE..', '..E.HHHHHHHH.E..', '...EHHHHHHHHE...', '...HHHHHHHHHHXX.'],
  },
  plumed: {
    // Töyhtökypärä: töyhtö (E) keskellä päälakea ja poskisuojat.
    top: 0,
    rows: [
      '...XXXXEEXXXX...',
      '....HHHEEHHH....',
      '...HHHHHHHHHH...',
      '...HHHHHHHHHHXX.',
      '...H........H...',
    ],
  },
  spiked: {
    // Piikkikypärä: neljä piikkiä (E) ja koristenauha.
    top: 0,
    rows: [
      '...XEXXEEXXEX...',
      '....HHHHHHHH....',
      '...HHHHHHHHHH...',
      '...EEEEEEEEEEXX.',
      '...H........H...',
    ],
  },
  crown: {
    // Kruunu: viisi kärkeä, joissa jalokivet (E), ja jalokivinen otsanauha.
    top: 0,
    rows: ['...EXXXEEXXXE...', '...H..HHHH..H...', '...HHHHHHHHHH...', '...HEHHEEHHEHXX.'],
  },
};
