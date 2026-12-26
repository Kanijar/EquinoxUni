import type { TerrainId } from './types';

// Maastojen pehmeät rajat ja ruutujen versiot (logic/tile-edges.ts, systems/world-edges.ts).
// Kun kaksi maastoa kohtaa, korkeammalla listassa oleva maasto "valuu" toisen päälle rosoisena
// reunana, joten rannat ja metsänreunat eivät ole enää suoria portaita.

/** Maastot alimmasta ylimpään: myöhempi valuu aiemman päälle. Puuttuva maasto ei saa reunoja. */
export const EDGE_PRIORITY: readonly TerrainId[] = [
  'sea',
  'lake',
  'lava',
  'road',
  'sand',
  'ash',
  'basalt',
  'swamp',
  'field',
  'grave',
  'jungle',
  'forest',
  'snow',
  'ice',
];

/** Maasto, jota ruutu esittää reunojen kannalta (kivi on metsän maata). */
export const EDGE_ALIAS: Readonly<Partial<Record<TerrainId, TerrainId>>> = { rock: 'forest' };

/** Reunaviiva vastaanottavan maaston puolelle: vaahto vedessä, hehku laavassa. */
export const EDGE_RIM: Readonly<Partial<Record<TerrainId, string>>> = {
  sea: '#cfe8ff',
  lake: '#d4ecff',
  lava: '#ffcc55',
};

/** Reunan syvyys pikseleinä ruudun sivun jokaisessa kohdassa (päät 3, jotta ruudut jatkuvat). */
export const EDGE_DEPTH: readonly number[] = [3, 3, 4, 4, 5, 4, 3, 3, 4, 5, 5, 4, 4, 3, 3, 3];

/** Kulman pyöristyksen säde pikseleinä (vain vinottain naapuri). */
export const EDGE_CORNER_RADIUS = 4.5;

/** Montako eri maaston reunaa yhteen ruutuun piirretään enintään (kerroksia kartalla). */
export const EDGE_LAYERS = 2;

/** Ruutujen versiot: 0 alkuperäinen, 1 peilattu, 2 siirretty sivuttain. */
export const TILE_VARIANTS = 3;

/** Version 2 siirto sivuttain pikseleinä. 0 = versio 2 on sama kuin peilattu (puut, haudat). */
export const VARIANT_SHIFT: Readonly<Partial<Record<TerrainId, number>>> = {
  sea: 5,
  lake: 5,
  field: 5,
  snow: 5,
  road: 5,
  sand: 5,
  swamp: 5,
  ash: 5,
  lava: 5,
  ice: 5,
  basalt: 5,
};

/** Liikkuvat ruudut: kuva siirtyy 1 px sivuttain näin monen millisekunnin välein. */
export const ANIMATED_TILES: Readonly<Partial<Record<TerrainId, number>>> = {
  sea: 260,
  lake: 380,
  lava: 520,
};
