// Kartan valokerroksen mitat (systems/day-light.ts). Vuorokauden ajat ja valojen säteet:
// data/day-cycle.ts.

export const LIGHTING_VIEW = {
  /** Valokerros kartan ja hahmojen päällä mutta nappien ja tietojen alla (HUD 900). */
  depth: 800,
  /** Valokerros piirretään uudelleen näin monen millisekunnin välein. */
  redrawMs: 50,
  /** Valon reunan pehmeys: valo on täysi tähän osuuteen säteestä asti. */
  innerShare: 0.35,
} as const;
