// Aseiden iskujen ja loitsun valmistelun animaatiot taistelussa (ui/battle/weapon-strikes.ts,
// ui/battle/hero-attacks.ts). Kulmat ovat asteina: 0 = ase pystyssä kuten kartalla,
// plus = kärki kääntyy vihollista kohti, miinus = taaksepäin pään yli. Nosto (liftPx) on
// sankarin kuvan pikseleinä (1 pikseli = 5 ruudun pikseliä).
//
// Kaikki iskut osuvat alle 0,6 sekunnissa ja ovat valmiita ennen seuraavaa taisteluviestiä
// (BATTLE_VIEW.messageMs = 900 ms), joten taistelu ei hidastu.

/**
 * Ase piirretään heti sankarin päälle (sankari on syvyydellä 100). Kun ase on nostettu pään
 * taakse (kulma alle behindBelowDeg), se piirretään sankarin taakse, ettei se peitä kasvoja.
 */
export const WEAPON_DEPTH = { front: 101, behind: 99, behindBelowDeg: -40 } as const;

export const STRIKE = {
  /** Miekka: ase nousee pään taakse, sankari syöksyy ja viiltää ison kaaren. */
  slash: {
    windupMs: 130,
    windupAngle: -25,
    windupLiftPx: 4,
    leanPx: 8,
    dashPx: 72,
    dashMs: 110,
    swingAngle: 120,
    holdMs: 70,
    backMs: 220,
    shakeMs: 130,
    shakeIntensity: 0.008,
  },
  /** Nuija, vasara ja kirves: hyppy, ase korkealle ja raskas murskaisu maahan. */
  smash: {
    windupMs: 180,
    windupAngle: -30,
    windupLiftPx: 5,
    hopPx: 26,
    dashPx: 86,
    slamMs: 110,
    slamAngle: 125,
    /** Lyhyt jähmettyminen osuman jälkeen tekee iskusta painavan. */
    holdMs: 110,
    backMs: 240,
    shakeMs: 220,
    shakeIntensity: 0.018,
    punchZoom: 1.06,
    punchMs: 110,
  },
  /** Keihäs ja atrain: kärki kääntyy vihollista kohti ja sankari pistää pitkällä syöksyllä. */
  thrust: {
    windupMs: 120,
    pullPx: 14,
    aimAngle: 90,
    dashPx: 118,
    dashMs: 90,
    holdMs: 70,
    backMs: 220,
    shakeMs: 110,
    shakeIntensity: 0.007,
  },
  /** Sauva: sauva nousee, pää hehkuu ja taikapallo lentää viholliseen. */
  magic: {
    raiseMs: 140,
    liftPx: 3,
    aimAngle: 18,
    growMs: 180,
    radius: 6,
    flightMs: 220,
    arcPx: 14,
    backMs: 200,
  },
  /** Nyrkki (ei asetta): tavallinen hyppy kohti vihollista (BATTLE_STAGE.lunge). */
} as const;

/** Iskujen efektit (ui/battle/strike-fx.ts). */
export const STRIKE_FX = {
  /** Miekan viilto: valkoinen sirppi vihollisen päällä. Kriittinen osuma on kultainen ja isompi. */
  slashArc: {
    radius: 34,
    width: 8,
    coreWidth: 3,
    startDeg: -125,
    endDeg: 55,
    drawMs: 80,
    fadeMs: 200,
    color: 0xffffff,
    critColor: 0xffd23f,
    critScale: 1.3,
    growScale: 1.2,
  },
  /** Murskaisun paineaalto vihollisen jalkojen alla. */
  shockwave: { width: 34, height: 9, lineWidth: 3, endScale: 3.4, ms: 320, color: 0xfff2c8 },
  /** Piston vauhtiviivat sankarin ja vihollisen välissä. */
  speedLines: { count: 3, length: 70, height: 2, gapPx: 9, ms: 220, color: 0xffffff, alpha: 0.85 },
} as const;

/** Loitsun valmistelu: sankari nostaa aseen tai käden, ja loitsu muodostuu sen päähän. */
export const SPELL_CAST = {
  raiseMs: 120,
  liftPx: 3,
  aimAngle: 12,
  /** Ilman asetta sankari hypähtää loitsiessaan. */
  hopPx: 12,
  /** Pallo alkaa muodostua nostettaessa ja on valmis tämän ajan kuluttua. */
  growDelayMs: 50,
  growMs: 240,
  backMs: 220,
  /** Ilman asetta loitsu muodostuu käden yläpuolelle (sankarin kuvan pikseleinä). */
  handPoint: { x: 13, y: 7 },
  /** Kipinät imeytyvät kasvavaan palloon. */
  gather: { count: 6, radiusPx: 28, size: 2 },
  /** Pallon hehku ja sykkiminen. */
  glowScale: 1.8,
  glowAlpha: 0.45,
  pulseScale: 1.2,
  pulseMs: 70,
} as const;
