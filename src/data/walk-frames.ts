// Kävely- ja lepoanimaatio kartalla (logic/walk-frames.ts, systems/walk-animation.ts).
// Kuvat tehdään hahmon omasta spritestä: kävellessä jalat nousevat vuorotellen, ja paikallaan
// yläruumis painuu 1 px alas ja nousee takaisin (hengitys).

export const WALK_FRAMES = {
  /** Kävelykuvan kesto millisekunteina (4 kuvaa: perus, vasen, perus, oikea). */
  stepMs: 130,
  /** Lepokuvan kesto: perus ja hengitys vuorotellen. */
  idleMs: 520,
  /** Montako alinta riviä on jalkoja. */
  legRows: 3,
} as const;

/** Kuvien nimet tekstuurin avaimen perässä (esim. 'wolf@left'). */
export const WALK_SUFFIX = { left: '@left', right: '@right', breath: '@breath' } as const;
