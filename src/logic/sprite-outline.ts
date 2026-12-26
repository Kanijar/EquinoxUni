import { PALETTE } from '../data/palette';
import { OUTLINE_RULES } from '../data/sprite-outline';
import type { SpriteDef } from '../data/types';
import { colorDistance, luma } from './color';

// Automaattinen ääriviiva (docs/GRAFIIKKA.md): jokainen läpinäkyvä pikseli, jonka vieressä
// (ylä-, ala- tai sivulla, ei vinottain) on hahmon pikseli, saa ääriviivan värin. Väri on
// viereisen pikselin oman väriportaan tummin sävy (data/palette.ts), ei musta.

/** Pikselikartta: väri tai null (läpinäkyvä). */
export type PixelGrid = readonly (readonly (string | null)[])[];

const NEIGHBOURS = [
  [0, -1],
  [0, 1],
  [-1, 0],
  [1, 0],
] as const;

/** Saako tämä sprite ääriviivan (data/sprite-outline.ts). */
export function wantsOutline(id: string): boolean {
  const baseId = id.split(/[+#@~]/)[0] ?? id;
  if (OUTLINE_RULES.skipPrefixes.some((prefix) => baseId.startsWith(prefix))) {
    return false;
  }
  return !(OUTLINE_RULES.skipIds as readonly string[]).includes(baseId);
}

/** Spriten pikselit väreinä ilman ääriviivaa. */
export function spritePixels(def: SpriteDef): PixelGrid {
  return def.rows.map((row) => [...row].map((char) => def.palette[char] ?? null));
}

/** Väriportaan tummin sävy, jonka portaaseen väri lähimmin kuuluu. */
export function outlineColor(color: string): string {
  let best = OUTLINE_RULES.darkest as string;
  let bestDistance = Number.POSITIVE_INFINITY;
  for (const shades of Object.values(PALETTE)) {
    for (const shade of shades) {
      const distance = colorDistance(color, shade);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = shades[0] ?? best;
      }
    }
  }
  if (luma(color) >= luma(best)) {
    return best;
  }
  // Jo valmiiksi hyvin tumma väri: ääriviiva on paletin tummin väri tai väri itse.
  return luma(color) < luma(OUTLINE_RULES.darkest) ? color : OUTLINE_RULES.darkest;
}

/** Tummin viereinen väri (tai null, jos vieressä ei ole hahmon pikseliä). */
function darkestNeighbour(grid: PixelGrid, x: number, y: number): string | null {
  let darkest: string | null = null;
  for (const [dx, dy] of NEIGHBOURS) {
    const color = grid[y + dy]?.[x + dx] ?? null;
    if (color && (darkest === null || luma(color) < luma(darkest))) {
      darkest = color;
    }
  }
  return darkest;
}

/** Pikselit ääriviivan kanssa. Ääriviiva piirretään vain spriten omalle alueelle. */
export function outlinePixels(grid: PixelGrid): PixelGrid {
  return grid.map((row, y) =>
    row.map((color, x) => {
      if (color) {
        return color;
      }
      const neighbour = darkestNeighbour(grid, x, y);
      return neighbour ? outlineColor(neighbour) : null;
    }),
  );
}

/** Spriten lopulliset pikselit: ääriviiva mukana, jos sprite sen saa. */
export function finalPixels(def: SpriteDef): PixelGrid {
  const pixels = spritePixels(def);
  return wantsOutline(def.id) ? outlinePixels(pixels) : pixels;
}
