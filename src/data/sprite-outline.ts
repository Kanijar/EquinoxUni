// Mihin spriteihin piirretään automaattinen ääriviiva (logic/sprite-outline.ts).
// Hahmot, viholliset, esineet ja veneet saavat ääriviivan, jotta ne erottuvat maastosta.
// Karttaruudut, käyttöliittymän ikonit ja isot kartan rakennukset jäävät ilman.

export const OUTLINE_RULES = {
  /** Näillä alkavat tunnisteet jäävät ilman ääriviivaa. */
  skipPrefixes: ['tile-', 'icon-'],
  /** Nämä tunnisteet jäävät ilman ääriviivaa. */
  skipIds: [
    'cloud',
    'town',
    'hero-house',
    'cave-mouth',
    'cave-boulder',
    'sword-stone',
    'stone-empty',
    'burger',
    'burger-bitten',
  ],
  /** Hyvin tumma väri, jota ei enää tummenneta: ääriviiva on silloin tämä. */
  darkest: '#120e18',
} as const;
