import type { GearStat, ItemDef } from './types';

// Esineiden harvinaisuus (logic/rarity.ts, docs/GRAFIIKKA.md). Varusteen harvinaisuus lasketaan
// sen lisäyksistä, joten uusi varuste saa harvinaisuuden automaattisesti. Muut esineet saavat
// sen lajinsa mukaan, ja yksittäiset poikkeukset ovat RARITY_OVERRIDES-listassa.

export type RarityId = 'common' | 'good' | 'rare' | 'epic' | 'legendary' | 'dev';

export interface RarityDef {
  readonly id: RarityId;
  /** Nimen ja repun ruudun reunan väri. */
  readonly color: string;
  /** Hohtaako repun ruutu (sykkii). */
  readonly pulse: boolean;
}

/** Harvinaisuudet tavallisimmasta harvinaisimpaan. */
export const RARITIES: readonly RarityDef[] = [
  { id: 'common', color: '#e8e8e8', pulse: false },
  { id: 'good', color: '#6fd66f', pulse: false },
  { id: 'rare', color: '#5fa8ff', pulse: false },
  { id: 'epic', color: '#c07aff', pulse: false },
  { id: 'legendary', color: '#ffa040', pulse: true },
  { id: 'dev', color: '#ff5fd2', pulse: true },
];

/** Varusteen pisteet: lisäys kerrotaan painolla ja lasketaan yhteen. */
export const GEAR_SCORE_WEIGHTS: Readonly<Record<GearStat, number>> = {
  attack: 1,
  defense: 1.5,
  maxHp: 0.25,
  critPercent: 0.7,
  magic: 2,
};

/** Varusteen harvinaisuus pisteistä: vähintään näin monta pistettä. */
export const GEAR_SCORE_THRESHOLDS: readonly { readonly rarity: RarityId; readonly min: number }[] =
  [
    { rarity: 'legendary', min: 50 },
    { rarity: 'epic', min: 40 },
    { rarity: 'rare', min: 20 },
    { rarity: 'good', min: 8 },
  ];

/** Muiden kuin varusteiden harvinaisuus lajin mukaan. */
export const KIND_RARITY: Readonly<Partial<Record<ItemDef['kind'], RarityId>>> = {
  spell: 'epic',
  power: 'epic',
  vehicle: 'legendary',
  key: 'good',
  boat: 'good',
  tool: 'good',
};

/** Poikkeukset: tarinan palkinnot ja parhaat työkalut. */
export const RARITY_OVERRIDES: Readonly<Record<string, RarityId>> = {
  excalibur: 'legendary',
  'king-cloak': 'legendary',
  'like-sword': 'legendary',
  'fishing-rod': 'common',
  'golden-rod': 'rare',
  'sea-king-rod': 'epic',
  motorboat: 'rare',
  'luxury-boat': 'epic',
  'golden-fish': 'rare',
};

/** Dev-varusteiden tunnisteiden alku (data/dev-items.ts). */
export const DEV_ITEM_PREFIX = 'dev-';
