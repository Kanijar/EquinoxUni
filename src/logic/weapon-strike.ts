import { WEAPON_SHAPES } from '../data/gear-shapes';
import type { SpriteDef } from '../data/types';
import type { GearShape, StrikeStyle, WeaponLook } from '../data/types-gear-look';
import { HERO_HAND, WEAPON_GRIP, WEAPON_STRIKES } from '../data/weapon-strikes';
import { findGear, type Equipped } from './equipment';
import { dressHero, gearLook, paintShape } from './hero-gear';

// Aseen isku taistelussa. Kartalla ase on piirretty sankarin kuvaan (logic/hero-gear.ts),
// mutta taistelussa sankari jaetaan kahteen kuvaan: vartalo ja ase (käsi mukana). Kun kuvat
// ovat päällekkäin, ne näyttävät täsmälleen samalta kuin kartan sankari, mutta ase voi
// heilahtaa, nousta ja kääntyä kahvansa ympäri. Iskun tapa tulee aseen muodosta.

/** Piste sankarin kuvassa pikseleinä (0–16), vasemmasta yläkulmasta. */
export interface PixelPoint {
  readonly x: number;
  readonly y: number;
}

/** Taistelun sankari kahtena kuvana: vartalo ja ase sekä aseen iskun tiedot. */
export interface HeroWeaponParts {
  readonly body: SpriteDef;
  readonly weapon: SpriteDef;
  readonly style: StrikeStyle;
  /** Kohta, jonka ympäri ase kääntyy. */
  readonly grip: PixelPoint;
  /** Aseen kärki (sauvan pää), josta taikapallo lähtee. */
  readonly tip: PixelPoint;
  /** Aseen terän ja koristeen värit (#rrggbb) iskun efekteihin. */
  readonly blade: string;
  readonly accent: string;
}

/** Aseen kuva näkymää varten: tekstuurin avain ja iskun tiedot. */
export type WeaponArt = Omit<HeroWeaponParts, 'body' | 'weapon'> & { readonly texture: string };

const EMPTY = '.';

/** Kädessä olevan aseen ulkonäkö, tai null, jos käsi on tyhjä (sankari lyö nyrkillä). */
export function heldWeapon(equipped: Equipped): WeaponLook | null {
  const gear = equipped.hand === undefined ? null : findGear(equipped.hand);
  if (!gear) {
    return null;
  }
  const look = gearLook(gear);
  return look.slot === 'hand' ? look : null;
}

/** Miten sankari lyö: aseen mukaan, tai 'punch' ilman asetta. */
export function strikeStyle(equipped: Equipped): StrikeStyle | 'punch' {
  const look = heldWeapon(equipped);
  return look ? WEAPON_STRIKES[look.shape] : 'punch';
}

/** Kuvion ylin pikseli (sauvan pää, miekan kärki). Tyhjä kuvio = kahva. */
export function weaponTip(shape: GearShape): PixelPoint {
  for (const [index, row] of shape.rows.entries()) {
    const cols = [...row].flatMap((char, col) => (char === EMPTY ? [] : [col]));
    if (cols.length > 0) {
      const middle = cols.reduce((sum, col) => sum + col, 0) / cols.length;
      return { x: middle + 0.5, y: shape.top + index + 0.5 };
    }
  }
  return WEAPON_GRIP;
}

function setChar(rows: string[], at: { row: number; col: number }, char: string): void {
  const row = rows[at.row];
  if (row !== undefined) {
    rows[at.row] = row.slice(0, at.col) + char + row.slice(at.col + 1);
  }
}

/**
 * Jakaa varustetun sankarin vartaloksi ja aseeksi. Käsi siirretään aseen kuvaan, jos ase ei
 * peitä sitä. Palauttaa null, jos kädessä ei ole asetta.
 */
export function splitHeroWeapon(hero: SpriteDef, equipped: Equipped): HeroWeaponParts | null {
  const look = heldWeapon(equipped);
  if (!look) {
    return null;
  }
  const full = dressHero(hero, equipped);
  const unarmed = dressHero(hero, { ...equipped, hand: undefined });
  const shape = WEAPON_SHAPES[look.shape];
  const bodyRows = [...unarmed.rows];
  const weaponRows = paintShape(
    unarmed.rows.map((row) => EMPTY.repeat(row.length)),
    shape,
  );
  for (const row of HERO_HAND.rows) {
    const at = { row, col: HERO_HAND.col };
    const hand = bodyRows[row]?.[at.col] ?? EMPTY;
    if (weaponRows[row]?.[at.col] === EMPTY) {
      setChar(weaponRows, at, hand);
      setChar(bodyRows, at, EMPTY);
    }
  }
  return {
    body: { id: `${full.id}#body`, palette: full.palette, rows: bodyRows },
    weapon: { id: `${full.id}#weapon`, palette: full.palette, rows: weaponRows },
    style: WEAPON_STRIKES[look.shape],
    grip: WEAPON_GRIP,
    tip: weaponTip(shape),
    blade: look.blade,
    accent: look.accent,
  };
}
