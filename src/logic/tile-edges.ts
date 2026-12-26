import {
  EDGE_ALIAS,
  EDGE_CORNER_RADIUS,
  EDGE_DEPTH,
  EDGE_LAYERS,
  EDGE_PRIORITY,
  EDGE_RIM,
  TILE_VARIANTS,
} from '../data/tile-edges';
import type { TerrainId } from '../data/types';
import { tileNoise } from './tile-noise';
import type { WorldGrid } from './world-grid';

// Maastojen pehmeät rajat (docs/GRAFIIKKA.md): mikä maasto valuu ruudun päälle ja mistä
// suunnasta, ja mitkä pikselit reuna peittää. Piirto: systems/world-edges.ts.

/** Suuntabitit: sivut ja kulmat. */
export const EDGE_BIT = { n: 1, e: 2, s: 4, w: 8, ne: 16, se: 32, sw: 64, nw: 128 } as const;

const SIZE = EDGE_DEPTH.length;
const VARIANT_SEED = 7;

/** Naapurit: [dx, dy, bitti]. */
const NEIGHBOURS = [
  [0, -1, EDGE_BIT.n],
  [1, 0, EDGE_BIT.e],
  [0, 1, EDGE_BIT.s],
  [-1, 0, EDGE_BIT.w],
  [1, -1, EDGE_BIT.ne],
  [1, 1, EDGE_BIT.se],
  [-1, 1, EDGE_BIT.sw],
  [-1, -1, EDGE_BIT.nw],
] as const;

/** Kulma jää pois, jos jompikumpi sen viereisistä sivuista on jo reunana. */
const CORNER_SIDES = [
  [EDGE_BIT.ne, EDGE_BIT.n | EDGE_BIT.e],
  [EDGE_BIT.se, EDGE_BIT.s | EDGE_BIT.e],
  [EDGE_BIT.sw, EDGE_BIT.s | EDGE_BIT.w],
  [EDGE_BIT.nw, EDGE_BIT.n | EDGE_BIT.w],
] as const;

/** Yksi ruudun päälle piirrettävä reuna. */
export interface EdgeOverlay {
  /** Maasto, joka valuu ruudun päälle. */
  readonly terrain: TerrainId;
  /** Suuntabitit (EDGE_BIT), joista maasto tulee. */
  readonly mask: number;
  /** Reunaviivan väri ruudun omalla puolella (vaahto, hehku) tai null. */
  readonly rim: string | null;
}

/** Maasto reunojen kannalta, tai null jos maasto ei osallistu (esim. rappuset). */
export function edgeTerrain(id: TerrainId | undefined): TerrainId | null {
  if (id === undefined) {
    return null;
  }
  const terrain = EDGE_ALIAS[id] ?? id;
  return EDGE_PRIORITY.includes(terrain) ? terrain : null;
}

function priority(id: TerrainId): number {
  return EDGE_PRIORITY.indexOf(id);
}

/** Poistaa kulmat, joiden viereinen sivu on jo reunana. */
export function tidyMask(mask: number): number {
  let result = mask;
  for (const [corner, sides] of CORNER_SIDES) {
    if (result & sides) {
      result &= ~corner;
    }
  }
  return result;
}

/** Ruudun (x, y) päälle piirrettävät reunat alimmasta ylimpään (enintään EDGE_LAYERS). */
export function cellOverlays(grid: WorldGrid, x: number, y: number): EdgeOverlay[] {
  const own = edgeTerrain(grid.cells[y]?.[x]);
  if (own === null) {
    return [];
  }
  const masks = new Map<TerrainId, number>();
  for (const [dx, dy, bit] of NEIGHBOURS) {
    const other = edgeTerrain(grid.cells[y + dy]?.[x + dx]);
    if (other !== null && priority(other) > priority(own)) {
      masks.set(other, (masks.get(other) ?? 0) | bit);
    }
  }
  const rim = EDGE_RIM[own] ?? null;
  return [...masks.entries()]
    .map(([terrain, mask]) => ({ terrain, mask: tidyMask(mask), rim }))
    .sort((a, b) => priority(a.terrain) - priority(b.terrain))
    .slice(-EDGE_LAYERS);
}

/** Peittääkö reuna pikselin (x, y) ruudussa (0..15). */
export function edgeCovers(mask: number, x: number, y: number): boolean {
  const last = SIZE - 1;
  const depthX = EDGE_DEPTH[x] ?? 0;
  const depthY = EDGE_DEPTH[y] ?? 0;
  const sides =
    (mask & EDGE_BIT.n && y < depthX) ||
    (mask & EDGE_BIT.s && last - y < depthX) ||
    (mask & EDGE_BIT.w && x < depthY) ||
    (mask & EDGE_BIT.e && last - x < depthY);
  return Boolean(sides) || cornerCovers(mask, x + 0.5, y + 0.5);
}

function cornerCovers(mask: number, px: number, py: number): boolean {
  const r2 = EDGE_CORNER_RADIUS ** 2;
  const near = (cx: number, cy: number): boolean => (px - cx) ** 2 + (py - cy) ** 2 < r2;
  return (
    (Boolean(mask & EDGE_BIT.ne) && near(SIZE, 0)) ||
    (Boolean(mask & EDGE_BIT.se) && near(SIZE, SIZE)) ||
    (Boolean(mask & EDGE_BIT.sw) && near(0, SIZE)) ||
    (Boolean(mask & EDGE_BIT.nw) && near(0, 0))
  );
}

/** Reunan muoto: true = reunan maaston pikseli, 'rim' = reunaviiva, null = ruudun oma maasto. */
export function edgeShape(mask: number, withRim: boolean): (true | 'rim' | null)[][] {
  const shape: (true | 'rim' | null)[][] = [];
  for (let y = 0; y < SIZE; y++) {
    const row: (true | 'rim' | null)[] = [];
    for (let x = 0; x < SIZE; x++) {
      if (edgeCovers(mask, x, y)) {
        row.push(true);
      } else {
        row.push(withRim && touchesEdge(mask, x, y) ? 'rim' : null);
      }
    }
    shape.push(row);
  }
  return shape;
}

function touchesEdge(mask: number, x: number, y: number): boolean {
  const inside = (nx: number, ny: number): boolean =>
    nx >= 0 && ny >= 0 && nx < SIZE && ny < SIZE && edgeCovers(mask, nx, ny);
  return inside(x, y - 1) || inside(x, y + 1) || inside(x - 1, y) || inside(x + 1, y);
}

/** Ruudun kuvaversio 0..TILE_VARIANTS-1. Sama ruutu saa aina saman version. */
export function tileVariant(x: number, y: number): number {
  return Math.floor(tileNoise(x, y, VARIANT_SEED) * TILE_VARIANTS);
}
