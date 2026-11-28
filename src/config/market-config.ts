// Markkinapäivien mitat: tori ja kojut kartalla (systems/market-square.ts) sekä markkinanäkymä
// (scenes/market-scene.ts). Kaikki luvut pelin pikseleinä (480 × 270).

/** Markkinatori kartalla: kojut kahdessa rivissä torin keskikohdan ympärillä. */
export const MARKET_MAP = {
  /** Kojujen sarakkeet ja rivit pikseleinä torin keskeltä (MARKET.stalls järjestyksessä). */
  columnX: [-48, -16, 16, 48],
  rowY: [-24, 24],
  /** Myyjä seisoo tiskin takana: pää näkyy katoksen ja tiskin välistä. */
  sellerOffsetY: 1,
  /** Myyjä kojun takana, koju sen edessä, molemmat sankarin (10) alla. */
  sellerDepth: 5,
  boothDepth: 6,
  /** Torin nimi ja tila alimman kojurivin alla. */
  labelOffsetY: 40,
  statusOffsetY: 51,
  /** MARKKINAT-nappi oikean alakulman pinossa KYKYPISTEET-napin paikalla (sitä ei näy torilla). */
  buttonStackIndex: 1,
  buttonWidth: 120,
} as const;

/** Markkinanäkymä: aurinkoinen tori, lippunauha ja kahdeksan kojua kahdessa rivissä. */
export const MARKET_VIEW = {
  sky: 0x7ec8f0,
  grass: 0x5a9a3a,
  grassTop: 150,
  titleY: 24,
  hintY: 46,
  hintWrap: 330,
  margin: 6,
  doneButtonWidth: 110,
  buttonHeight: 40,
  /** Lippunauha otsikon alla: kolmiot vuorotellen kojujen väreissä. */
  flags: { width: 16, height: 9 },
  /** Kojukortit: 4 saraketta ja 2 riviä. */
  columns: 4,
  cardWidth: 108,
  cardHeight: 96,
  cardGap: 8,
  firstCardY: 106,
  rowGap: 100,
  /** Kortin osat kortin keskeltä mitattuna. */
  awningHeight: 14,
  stripeWidth: 9,
  sellerOffsetY: -2,
  sellerScale: 3,
  nameOffsetY: 36,
  nameWrap: 100,
  cardColor: 0x1c2438,
  cardBorder: 2,
} as const;
