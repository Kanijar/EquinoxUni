// Vuorokausi ja valot kartalla (logic/day-cycle.ts, systems/day-light.ts, docs/GRAFIIKKA.md).
// Vuorokausi kulkee kellon mukaan, joten kaikilla pelaajilla on samaan aikaan ilta tai yö.

const MINUTE_MS = 60_000;

export const DAY_CYCLE = {
  /** Vaiheet järjestyksessä ja niiden kestot. */
  dayMs: 7 * MINUTE_MS,
  duskMs: 1 * MINUTE_MS,
  nightMs: 3 * MINUTE_MS,
  dawnMs: 1 * MINUTE_MS,
  /** Pimeys enimmillään (0,45 = kirkkaus vähintään 55 %, jotta puhelimella näkee ulkona). */
  maxDarkness: 0.45,
  /** Illan ja yön sävy. Ilta on punertava, yö sininen. */
  duskColor: '#3a1838',
  nightColor: '#0b1030',
} as const;

/** Valonlähteet kartalla: säde pikseleinä. */
export const LIGHTS = {
  player: 44,
  town: 64,
  lava: 30,
  /** Laavasta valaistaan joka toinen ruutu (molempiin suuntiin), jotta valoja ei ole liikaa. */
  lavaStep: 2,
} as const;
