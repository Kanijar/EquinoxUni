import { WALK_FRAMES, WALK_SUFFIX } from '../data/walk-frames';
import type { SpriteDef } from '../data/types';

// Kävely- ja lepokuvat hahmon omasta spritestä (docs/GRAFIIKKA.md). Ei käsin piirrettyjä
// kuvia: jokainen uusi hahmo ja vihollinen saa animaation automaattisesti.

export type WalkPose = 'base' | keyof typeof WALK_SUFFIX;

const isPixel = (def: SpriteDef, char: string | undefined): boolean =>
  char !== undefined && def.palette[char] !== undefined;

/** Alin rivi, jossa on hahmon pikseleitä (−1, jos sprite on tyhjä). */
export function contentBottom(def: SpriteDef): number {
  for (let y = def.rows.length - 1; y >= 0; y--) {
    if ([...(def.rows[y] ?? '')].some((char) => isPixel(def, char))) {
      return y;
    }
  }
  return -1;
}

/** Hahmon keskikohta vaakasuunnassa (jalat jaetaan vasempaan ja oikeaan puoleen). */
export function contentCenter(def: SpriteDef): number {
  let min = Number.POSITIVE_INFINITY;
  let max = Number.NEGATIVE_INFINITY;
  def.rows.forEach((row) =>
    [...row].forEach((char, x) => {
      if (isPixel(def, char)) {
        min = Math.min(min, x);
        max = Math.max(max, x);
      }
    }),
  );
  return min > max ? 0 : (min + max + 1) / 2;
}

/** Nostaa jalat toiselta puolelta 1 px ylös. */
export function liftLegs(def: SpriteDef, side: 'left' | 'right', id: string): SpriteDef {
  const bottom = contentBottom(def);
  const top = bottom - WALK_FRAMES.legRows + 1;
  const center = contentCenter(def);
  const grid = def.rows.map((row) => [...row]);
  for (let y = top; y <= bottom; y++) {
    const row = grid[y];
    if (!row) {
      continue;
    }
    row.forEach((_, x) => {
      if ((side === 'left') === x < center) {
        row[x] = y === bottom ? '.' : (def.rows[y + 1]?.[x] ?? '.');
      }
    });
  }
  return { id, palette: def.palette, rows: grid.map((row) => row.join('')) };
}

/** Hengitys: yläruumis painuu 1 px alas, jalat pysyvät paikallaan. */
export function breathe(def: SpriteDef, id: string): SpriteDef {
  const legsTop = contentBottom(def) - WALK_FRAMES.legRows + 1;
  const rows = def.rows.map((row, y) => {
    if (y >= legsTop) {
      return row;
    }
    return y === 0 ? '.'.repeat(row.length) : (def.rows[y - 1] ?? row);
  });
  return { id, palette: def.palette, rows };
}

/** Kaikki animaation kuvat: avaimen pääte → sprite. */
export function walkSprites(
  def: SpriteDef,
): { readonly suffix: string; readonly def: SpriteDef }[] {
  return [
    { suffix: WALK_SUFFIX.left, def: liftLegs(def, 'left', def.id + WALK_SUFFIX.left) },
    { suffix: WALK_SUFFIX.right, def: liftLegs(def, 'right', def.id + WALK_SUFFIX.right) },
    { suffix: WALK_SUFFIX.breath, def: breathe(def, def.id + WALK_SUFFIX.breath) },
  ];
}

/** Mikä kuva näytetään hetkellä nowMs. Vaihe (phaseMs) erottaa hahmot toisistaan. */
export function walkPose(moving: boolean, nowMs: number, phaseMs = 0): WalkPose {
  const t = Math.max(0, nowMs + phaseMs);
  if (moving) {
    const poses: readonly WalkPose[] = ['base', 'left', 'base', 'right'];
    return poses[Math.floor(t / WALK_FRAMES.stepMs) % poses.length] ?? 'base';
  }
  return Math.floor(t / WALK_FRAMES.idleMs) % 2 === 0 ? 'base' : 'breath';
}
