import { TILE_VARIANTS, VARIANT_SHIFT } from '../data/tile-edges';
import type { SpriteDef, TerrainId } from '../data/types';

// Karttaruutujen kuvaversiot (docs/GRAFIIKKA.md): sama maasto ei toistu samanlaisena ruudusta
// toiseen. Versio 1 on peilattu, versio 2 siirretty sivuttain (tai peilattu, jos maastossa on
// puita tai hautoja, joita ei saa katkaista). Samalla siirrolla liikkuvat vesi ja laava.

/** Peilaa spriten vaakasuunnassa. */
export function mirrorSprite(def: SpriteDef, id: string): SpriteDef {
  return { id, palette: def.palette, rows: def.rows.map((row) => [...row].reverse().join('')) };
}

/** Siirtää spriteä sivuttain kiertäen (oikealta pois menevä tulee vasemmalta takaisin). */
export function shiftSprite(def: SpriteDef, shift: number, id: string): SpriteDef {
  return {
    id,
    palette: def.palette,
    rows: def.rows.map((row) => {
      const n = ((shift % row.length) + row.length) % row.length;
      return row.slice(row.length - n) + row.slice(0, row.length - n);
    }),
  };
}

/** Maaston kaikki kuvaversiot järjestyksessä 0..TILE_VARIANTS-1. */
export function terrainVariants(terrain: TerrainId, def: SpriteDef): SpriteDef[] {
  const shift = VARIANT_SHIFT[terrain] ?? 0;
  const variants: SpriteDef[] = [def, mirrorSprite(def, `${def.id}~1`)];
  const third =
    shift > 0 ? shiftSprite(def, shift, `${def.id}~2`) : mirrorSprite(def, `${def.id}~2`);
  variants.push(third);
  return variants.slice(0, TILE_VARIANTS);
}

/** Version kuva liikkuvalle ruudulle hetkellä frame (siirtyy 1 px kuvaa kohden). */
export function animatedVariant(
  terrain: TerrainId,
  def: SpriteDef,
  variant: number,
  frame: number,
): SpriteDef {
  const base = terrainVariants(terrain, def)[variant] ?? def;
  return shiftSprite(base, frame, base.id);
}
