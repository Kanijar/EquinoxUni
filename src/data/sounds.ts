import { DEATH_SOUNDS } from './death-sounds';
import { STRIKE_SOUNDS } from './strike-sounds';
import type { SoundDef } from './types';

// Pelin ääniefektit. Äänet tehdään koodilla (systems/sound-fx.ts), joten
// tiedostoja ei tarvita. Uusi ääni = uusi rivi tähän ja playSound('tunniste').
// Myöhemmin oikeat äänitiedostot voi ladata BootScenessä Phaserin this.load.audio()-metodilla.

export const SOUNDS = {
  tap: { wave: 'square', gain: 0.15, notes: [{ freq: 660, ms: 40 }] },
  hit: { wave: 'square', gain: 0.25, notes: [{ freq: 300, ms: 90, slideTo: 120 }] },
  hurt: { wave: 'sawtooth', gain: 0.2, notes: [{ freq: 180, ms: 140, slideTo: 70 }] },
  crit: {
    wave: 'square',
    gain: 0.3,
    notes: [
      { freq: 900, ms: 50 },
      { freq: 400, ms: 120, slideTo: 100 },
    ],
  },
  spell: {
    wave: 'sawtooth',
    gain: 0.2,
    notes: [
      { freq: 200, ms: 120, slideTo: 700 },
      { freq: 500, ms: 140, slideTo: 90 },
    ],
  },
  victory: {
    wave: 'triangle',
    gain: 0.35,
    notes: [
      { freq: 523, ms: 100 },
      { freq: 659, ms: 100 },
      { freq: 784, ms: 180 },
    ],
  },
  'level-up': {
    wave: 'square',
    gain: 0.2,
    notes: [
      { freq: 523, ms: 80 },
      { freq: 784, ms: 80 },
      { freq: 1047, ms: 200 },
    ],
  },
  howl: {
    wave: 'triangle',
    gain: 0.3,
    notes: [
      { freq: 330, ms: 120, slideTo: 620 },
      { freq: 620, ms: 380, slideTo: 440 },
    ],
  },
  splat: {
    wave: 'square',
    gain: 0.25,
    notes: [
      { freq: 260, ms: 60, slideTo: 90 },
      { freq: 140, ms: 90, slideTo: 60 },
    ],
  },
  'wolf-magic': {
    wave: 'triangle',
    gain: 0.3,
    notes: [
      { freq: 784, ms: 70 },
      { freq: 988, ms: 70 },
      { freq: 1175, ms: 70 },
      { freq: 1568, ms: 260, slideTo: 1760 },
    ],
  },
  save: {
    wave: 'triangle',
    gain: 0.35,
    notes: [
      { freq: 784, ms: 80 },
      { freq: 1047, ms: 160 },
    ],
  },
  // --- Taistelun efektit ---
  /** Taistelu alkaa: kartta hajoaa pikseleiksi. */
  'battle-start': {
    wave: 'square',
    gain: 0.22,
    notes: [
      { freq: 220, ms: 70 },
      { freq: 330, ms: 70 },
      { freq: 440, ms: 70 },
      { freq: 660, ms: 160, slideTo: 880 },
    ],
  },
  /** Lyönnin sujahdus ennen osumaa. */
  swing: { wave: 'triangle', gain: 0.18, notes: [{ freq: 900, ms: 70, slideTo: 300 }] },
  /** Tulipallo räjähtää vihollisen päällä. */
  boom: {
    wave: 'sawtooth',
    gain: 0.25,
    notes: [
      { freq: 160, ms: 60, slideTo: 90 },
      { freq: 90, ms: 220, slideTo: 40 },
    ],
  },
  /** Kilpi nousee. */
  shield: {
    wave: 'triangle',
    gain: 0.28,
    notes: [
      { freq: 440, ms: 60 },
      { freq: 880, ms: 140, slideTo: 760 },
    ],
  },
  /** Juoma parantaa. */
  heal: {
    wave: 'triangle',
    gain: 0.3,
    notes: [
      { freq: 523, ms: 70 },
      { freq: 784, ms: 70 },
      { freq: 1047, ms: 70 },
      { freq: 1319, ms: 160 },
    ],
  },
  /** Vihollinen kaatuu ja hajoaa pölyksi (jos sillä ei ole omaa kuolinääntä). */
  'enemy-down': {
    wave: 'square',
    gain: 0.2,
    notes: [
      { freq: 440, ms: 80, slideTo: 330 },
      { freq: 330, ms: 80, slideTo: 220 },
      { freq: 220, ms: 220, slideTo: 60 },
    ],
  },
  /** Pakeneminen: nopeat askeleet. */
  flee: {
    wave: 'square',
    gain: 0.15,
    notes: [
      { freq: 300, ms: 50 },
      { freq: 360, ms: 50 },
      { freq: 300, ms: 50 },
      { freq: 420, ms: 90 },
    ],
  },
  /** Loppubossin karjaisu: matala, jyrisevä (voimaiskun valmistelu, bossin herääminen). */
  roar: {
    wave: 'sawtooth',
    gain: 0.3,
    notes: [
      { freq: 90, ms: 180, slideTo: 140 },
      { freq: 140, ms: 320, slideTo: 55 },
    ],
  },
  /** Lumimyrsky: suhiseva liuku alas. */
  storm: {
    wave: 'triangle',
    gain: 0.22,
    notes: [
      { freq: 1200, ms: 160, slideTo: 500 },
      { freq: 900, ms: 260, slideTo: 200 },
    ],
  },
  /** Vihollinen pudotti esineen (voittoruudun "Löysit: ..."). */
  loot: {
    wave: 'square',
    gain: 0.18,
    notes: [
      { freq: 988, ms: 60 },
      { freq: 1319, ms: 60 },
      { freq: 1976, ms: 180 },
    ],
  },
  /** Bugatti käynnistyy: moottori murisee ja kiihtyy (logic/vehicle.ts). */
  engine: {
    wave: 'sawtooth',
    gain: 0.18,
    notes: [
      { freq: 70, ms: 140, slideTo: 90 },
      { freq: 90, ms: 260, slideTo: 260 },
    ],
  },
  /** Bugatti sammuu: moottori hiljenee. */
  'engine-off': { wave: 'sawtooth', gain: 0.15, notes: [{ freq: 160, ms: 220, slideTo: 50 }] },
  /** Kolikot kilahtavat: ostos tai myynti kauppiaalla. */
  coin: {
    wave: 'square',
    gain: 0.18,
    notes: [
      { freq: 1320, ms: 50 },
      { freq: 1760, ms: 120 },
    ],
  },
  /** Alkuruudun salainen burgeri: kaksi nopeaa haukkausta. */
  chomp: {
    wave: 'square',
    gain: 0.2,
    notes: [
      { freq: 240, ms: 50, slideTo: 120 },
      { freq: 200, ms: 70, slideTo: 90 },
    ],
  },
  /** Kalastus: koho molskahtaa veteen. */
  splash: {
    wave: 'sine',
    gain: 0.25,
    notes: [
      { freq: 500, ms: 60, slideTo: 200 },
      { freq: 260, ms: 90, slideTo: 120 },
    ],
  },
  /** Kalastus: kala nappaa, nyt pitää nykäistä! */
  bite: {
    wave: 'square',
    gain: 0.25,
    notes: [
      { freq: 880, ms: 60 },
      { freq: 1180, ms: 80 },
    ],
  },
  /**
   * Kulkevan kauppiaan Kaapon kauppa aukeaa: ovikello kilahtaa "kling-klong".
   * Oman nauhoitetun äänen saa tilalle lisäämällä rivin file: 'sounds/tiedosto.mp3' (docs/AANET.md).
   */
  'shop-bell': {
    wave: 'triangle',
    gain: 0.3,
    ring: true,
    notes: [
      { freq: 1568, ms: 140 },
      { freq: 1175, ms: 420 },
    ],
  },
  // Markkinapäivä alkaa (data/market.ts): iloinen torvifanfaari "tä-tä-tää, tä-tää!".
  'market-fanfare': {
    wave: 'square',
    gain: 0.2,
    notes: [
      { freq: 392, ms: 90 },
      { freq: 523, ms: 90 },
      { freq: 659, ms: 90 },
      { freq: 784, ms: 200 },
      { freq: 659, ms: 90 },
      { freq: 784, ms: 320 },
    ],
  },
  // Vihollisten omat kuolinäänet (EnemyDef.deathSound): data/death-sounds.ts.
  ...DEATH_SOUNDS,
  // Aseiden iskut ja loitsun valmistelu taistelussa: data/strike-sounds.ts.
  ...STRIKE_SOUNDS,
} as const satisfies Record<string, SoundDef>;

/** Äänen tunniste, esim. playSound('hit'). Kirjoitusvirhe huomataan jo käännöksessä. */
export type SoundId = keyof typeof SOUNDS;
