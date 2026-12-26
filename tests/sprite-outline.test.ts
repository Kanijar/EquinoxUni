import { describe, expect, it } from 'vitest';
import { PALETTE, RAMP_SHADES } from '../src/data/palette';
import { SPRITES } from '../src/data';
import { luma } from '../src/logic/color';
import {
  finalPixels,
  outlineColor,
  outlinePixels,
  spritePixels,
  wantsOutline,
} from '../src/logic/sprite-outline';

const DOT = { id: 'test-dot', palette: { a: '#86c651' }, rows: ['...', '.a.', '...'] };

describe('paletti', () => {
  it('jokaisessa väriportaassa on kuusi sävyä tummimmasta vaaleimpaan', () => {
    for (const shades of Object.values(PALETTE)) {
      expect(shades).toHaveLength(RAMP_SHADES);
      for (let i = 1; i < shades.length; i++) {
        expect(luma(shades[i] ?? '')).toBeGreaterThan(luma(shades[i - 1] ?? ''));
      }
    }
  });
});

describe('automaattinen ääriviiva', () => {
  it('piirtää ääriviivan ylä-, ala- ja sivupuolelle mutta ei vinottain', () => {
    const grid = outlinePixels(spritePixels(DOT));
    expect(grid[1]?.[1]).toBe('#86c651');
    expect(grid[0]?.[1]).toBe(PALETTE.green[0]);
    expect(grid[1]?.[0]).toBe(PALETTE.green[0]);
    expect(grid[1]?.[2]).toBe(PALETTE.green[0]);
    expect(grid[2]?.[1]).toBe(PALETTE.green[0]);
    expect(grid[0]?.[0]).toBeNull();
    expect(grid[2]?.[2]).toBeNull();
  });

  it('ääriviiva on oman väriportaan tummin sävy, ja musta pysyy mustana', () => {
    expect(outlineColor('#d04a3c')).toBe(PALETTE.red[0]);
    expect(outlineColor('#f4f8ff')).toBe(PALETTE.gray[0]);
    expect(outlineColor('#1a1a1a')).toBe(PALETTE.gray[0]);
    expect(outlineColor('#000000')).toBe('#000000');
  });

  it('ääriviiva on aina tummempi kuin pikseli, jonka viereen se tulee', () => {
    for (const sprite of SPRITES.filter((s) => wantsOutline(s.id))) {
      for (const color of Object.values(sprite.palette)) {
        expect(luma(outlineColor(color))).toBeLessThanOrEqual(luma(color));
      }
    }
  });

  it('karttaruudut ja ikonit jäävät ilman ääriviivaa', () => {
    expect(wantsOutline('tile-sea')).toBe(false);
    expect(wantsOutline('icon-sword')).toBe(false);
    expect(wantsOutline('hero-house')).toBe(false);
    expect(wantsOutline('wolf')).toBe(true);
    expect(wantsOutline('hero-0-0-0-0#weapon')).toBe(true);
  });

  it('ruudun kuva pysyy samana, kun ääriviivaa ei piirretä', () => {
    const tile = { ...DOT, id: 'tile-test' };
    expect(finalPixels(tile)).toEqual(spritePixels(tile));
  });
});
