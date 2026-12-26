import { DAY_CYCLE } from '../data/day-cycle';
import { parseHex, toHex } from './color';

// Vuorokauden valo (docs/GRAFIIKKA.md): päivä, ilta, yö ja aamu. Pimeys kasvaa illan aikana
// tasaisesti, on yöllä suurimmillaan ja vähenee aamulla. Ei Phaseria, jotta tätä voi testata.

export type DayPhase = 'day' | 'dusk' | 'night' | 'dawn';

export interface DayLight {
  readonly phase: DayPhase;
  /** Pimeys 0..maxDarkness (0 = täysi päivä). */
  readonly darkness: number;
  /** Pimeyden sävy '#rrggbb'. */
  readonly color: string;
}

/** Vuorokauden pituus millisekunteina. */
export const DAY_LENGTH_MS =
  DAY_CYCLE.dayMs + DAY_CYCLE.duskMs + DAY_CYCLE.nightMs + DAY_CYCLE.dawnMs;

function mix(a: string, b: string, t: number): string {
  const x = parseHex(a);
  const y = parseHex(b);
  return toHex({ r: x.r + (y.r - x.r) * t, g: x.g + (y.g - x.g) * t, b: x.b + (y.b - x.b) * t });
}

/** Vuorokauden valo hetkellä nowMs (esim. Date.now()). */
export function dayLight(nowMs: number): DayLight {
  const { dayMs, duskMs, nightMs, maxDarkness, duskColor, nightColor } = DAY_CYCLE;
  const t = ((nowMs % DAY_LENGTH_MS) + DAY_LENGTH_MS) % DAY_LENGTH_MS;
  if (t < dayMs) {
    return { phase: 'day', darkness: 0, color: duskColor };
  }
  if (t < dayMs + duskMs) {
    const k = (t - dayMs) / duskMs;
    return { phase: 'dusk', darkness: maxDarkness * k, color: mix(duskColor, nightColor, k) };
  }
  if (t < dayMs + duskMs + nightMs) {
    return { phase: 'night', darkness: maxDarkness, color: nightColor };
  }
  const k = (t - dayMs - duskMs - nightMs) / DAY_CYCLE.dawnMs;
  return { phase: 'dawn', darkness: maxDarkness * (1 - k), color: mix(nightColor, duskColor, k) };
}

/** Onko nyt yö tai ilta (esim. taistelun yötausta). */
export function isDark(nowMs: number): boolean {
  return dayLight(nowMs).darkness >= DAY_CYCLE.maxDarkness / 2;
}
