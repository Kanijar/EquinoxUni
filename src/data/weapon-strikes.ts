import type { StrikeStyle, WeaponShape } from './types-gear-look';

// Aseiden iskut taistelussa: jokainen asemuoto (data/gear-shapes.ts) lyö omalla tavallaan.
// Animaatiot ovat ui/battle/weapon-strikes.ts:ssä ja niiden ajat config/strike-config.ts:ssä.
// Isku on pelkkää näyttävyyttä: vahingot ja vuorot lasketaan samoin kuin ennenkin.
// Uusi asemuoto: lisää sille isku tähän (TypeScript muistuttaa, jos se unohtuu).

export const WEAPON_STRIKES: Readonly<Record<WeaponShape, StrikeStyle>> = {
  sword: 'slash',
  saber: 'slash',
  knife: 'slash',
  greatsword: 'slash',
  axe: 'smash',
  club: 'smash',
  hammer: 'smash',
  spear: 'thrust',
  trident: 'thrust',
  staff: 'magic',
};

/**
 * Sankarin oikea käsi (data/hero-looks.ts baseRows): sarake 12, rivit 9–10. Taistelussa käsi
 * piirretään aseen kanssa samaan kuvaan, jotta se nousee ja heilahtaa aseen mukana.
 */
export const HERO_HAND = { col: 12, rows: [9, 10] } as const;

/**
 * Kohta, jonka ympäri ase kääntyy (sankarin kuvan pikseleinä): kahva käden vieressä
 * sarakkeessa 13, käden kahden rivin keskellä.
 */
export const WEAPON_GRIP = { x: 13.5, y: 10 } as const;
