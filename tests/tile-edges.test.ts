import { describe, expect, it } from 'vitest';
import { getSprite, WORLD } from '../src/data';
import { EDGE_DEPTH, TILE_VARIANTS } from '../src/data/tile-edges';
import type { TerrainId } from '../src/data/types';
import {
  cellOverlays,
  EDGE_BIT,
  edgeCovers,
  edgeShape,
  edgeTerrain,
  tidyMask,
  tileVariant,
} from '../src/logic/tile-edges';
import {
  animatedVariant,
  mirrorSprite,
  shiftSprite,
  terrainVariants,
} from '../src/logic/tile-variants';
import { buildWorldGrid, type WorldGrid } from '../src/logic/world-grid';

const grid = (rows: TerrainId[][]): WorldGrid => ({
  width: rows[0]?.length ?? 0,
  height: rows.length,
  cells: rows,
});

describe('maastojen pehmeät rajat', () => {
  it('pelto valuu hiekan päälle, mutta hiekka ei pellon päälle', () => {
    const g = grid([
      ['field', 'field'],
      ['sand', 'sand'],
    ]);
    expect(cellOverlays(g, 0, 1)).toEqual([{ terrain: 'field', mask: EDGE_BIT.n, rim: null }]);
    expect(cellOverlays(g, 0, 0)).toEqual([]);
  });

  it('veteen tulee vaahtoviiva rannan reunaan', () => {
    const g = grid([['sand'], ['sea']]);
    expect(cellOverlays(g, 0, 1)[0]?.rim).toBe('#cfe8ff');
  });

  it('kulma jää pois, kun viereinen sivu on jo reunana', () => {
    expect(tidyMask(EDGE_BIT.n | EDGE_BIT.ne)).toBe(EDGE_BIT.n);
    expect(tidyMask(EDGE_BIT.ne)).toBe(EDGE_BIT.ne);
  });

  it('kivi on reunojen kannalta metsää ja rappuset eivät saa reunoja', () => {
    expect(edgeTerrain('rock')).toBe('forest');
    expect(edgeTerrain('stairs')).toBeNull();
  });

  it('reunan syvyys on ruudun päissä sama, jotta vierekkäiset ruudut jatkuvat', () => {
    expect(EDGE_DEPTH).toHaveLength(16);
    expect(EDGE_DEPTH[0]).toBe(EDGE_DEPTH[EDGE_DEPTH.length - 1]);
    expect(edgeCovers(EDGE_BIT.n, 0, 0)).toBe(true);
    expect(edgeCovers(EDGE_BIT.n, 8, 15)).toBe(false);
  });

  it('reunaviiva on reunan vieressä mutta ei sen päällä', () => {
    const shape = edgeShape(EDGE_BIT.n, true);
    const x = 0;
    const depth = EDGE_DEPTH[x] ?? 0;
    expect(shape[depth - 1]?.[x]).toBe(true);
    expect(shape[depth]?.[x]).toBe('rim');
    expect(shape[depth + 1]?.[x]).toBeNull();
  });

  it('koko saaren ruuduissa on enintään kaksi reunaa', () => {
    const world = buildWorldGrid(WORLD);
    for (let y = 0; y < world.height; y += 3) {
      for (let x = 0; x < world.width; x += 3) {
        expect(cellOverlays(world, x, y).length).toBeLessThanOrEqual(2);
      }
    }
  });
});

describe('ruutujen kuvaversiot', () => {
  it('sama ruutu saa aina saman version', () => {
    expect(tileVariant(10, 20)).toBe(tileVariant(10, 20));
    for (let i = 0; i < 50; i++) {
      const v = tileVariant(i, i * 3);
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(TILE_VARIANTS);
    }
  });

  it('versioita on kolme ja metsän puita ei katkaista siirrolla', () => {
    const forest = getSprite('tile-forest');
    const variants = terrainVariants('forest', forest);
    expect(variants).toHaveLength(TILE_VARIANTS);
    expect(variants[2]?.rows).toEqual(mirrorSprite(forest, 'x').rows);
    expect(terrainVariants('field', getSprite('tile-field'))[2]?.rows).toEqual(
      shiftSprite(getSprite('tile-field'), 5, 'x').rows,
    );
  });

  it('siirto kiertää: koko leveyden siirto palauttaa alkuperäisen', () => {
    const sea = getSprite('tile-sea');
    expect(shiftSprite(sea, 16, 'x').rows).toEqual(sea.rows);
    expect(animatedVariant('sea', sea, 0, 0).rows).toEqual(sea.rows);
    expect(animatedVariant('sea', sea, 0, 1).rows).not.toEqual(sea.rows);
  });
});
