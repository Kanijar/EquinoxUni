import type { SoundDef } from './types';

// Aseiden iskujen äänet taistelussa (ui/battle/weapon-strikes.ts). Soivat tavallisen
// osumaäänen päällä. Oman nauhoituksen saa tilalle rivillä file: 'sounds/...' (docs/AANET.md).

export const STRIKE_SOUNDS = {
  /** Miekan viilto: suhahdus ja teräksen kilahdus "shing". */
  'strike-slash': {
    wave: 'noise',
    gain: 0.22,
    notes: [
      { freq: 4000, ms: 80, slideTo: 1200 },
      { freq: 1760, ms: 90, slideTo: 1320, wave: 'square', gain: 0.1 },
    ],
  },
  /** Nuijan murskaisu: rysähdys ja matala jytinä. */
  'strike-smash': {
    wave: 'noise',
    gain: 0.32,
    notes: [
      { freq: 900, ms: 70, slideTo: 250 },
      { freq: 110, ms: 220, slideTo: 40, wave: 'sawtooth', gain: 0.28 },
    ],
  },
  /** Keihään pisto: nopea viuhahdus ja napakka tökkäys. */
  'strike-thrust': {
    wave: 'noise',
    gain: 0.22,
    notes: [
      { freq: 3000, ms: 60, slideTo: 1500 },
      { freq: 520, ms: 60, slideTo: 260, wave: 'square', gain: 0.18 },
    ],
  },
  /** Taikapallo kasvaa sauvan päässä: nouseva, huojuva sointi. */
  'spell-charge': {
    wave: 'triangle',
    gain: 0.2,
    notes: [{ freq: 280, ms: 240, slideTo: 1100, wobble: { hz: 18, depth: 40 } }],
  },
  /** Sauvan taikapallo osuu: kirkas pamahdus. */
  'strike-magic': {
    wave: 'square',
    gain: 0.2,
    notes: [
      { freq: 1400, ms: 50, slideTo: 600 },
      { freq: 600, ms: 120, slideTo: 120, wave: 'noise', gain: 0.22 },
    ],
  },
} as const satisfies Record<string, SoundDef>;
