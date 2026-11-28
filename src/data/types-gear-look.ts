// Varusteiden ulkonäkö sankarin päällä (data/gear-looks.ts, data/gear-shapes.ts).
// Sankarin sprite on 16 × 16 pikseliä, ja varusteet piirretään sen päälle
// (logic/hero-gear.ts): ensin vartalon varuste, sitten koru, kypärä ja viimeisenä ase kädessä.

/** Aseen muoto kädessä. Uusi muoto: lisää tähän ja kuvio WEAPON_SHAPES-listaan (data/gear-shapes.ts). */
export type WeaponShape =
  | 'sword'
  | 'saber'
  | 'knife'
  | 'axe'
  | 'club'
  | 'hammer'
  | 'staff'
  | 'spear'
  | 'trident'
  | 'greatsword';

/**
 * Vartalon varusteen muoto: vaatteet, liivi, haarniska, suomupanssari, viitta tai
 * olkasuojallinen haarniska (pauldrons, Dev-haarniska).
 */
export type ArmorShape = 'clothes' | 'vest' | 'plate' | 'scale' | 'cloak' | 'pauldrons';

/** Korun muoto kaulassa: pieni riipus tai iso tähti (Dev-amuletti). */
export type CharmShape = 'pendant' | 'star';

/**
 * Kypärän muoto päässä: nahkalakki, kupukypärä poskisuojilla, sarvikypärä, töyhtökypärä,
 * piikkikypärä tai kruunu (Dev-kruunu). Uusi muoto: lisää tähän ja HELMET_SHAPES-listaan.
 */
export type HelmetShape = 'cap' | 'helm' | 'horned' | 'plumed' | 'spiked' | 'crown';

/** Ase kädessä: terä (tai nuijan pää), koriste (kahva-suojus, liekki) ja varsi. */
export interface WeaponLook {
  readonly slot: 'hand';
  readonly shape: WeaponShape;
  readonly blade: string;
  readonly accent: string;
  readonly handle: string;
}

/** Vartalon varuste: pääväri ja reunus (olkapäät, vyö, kaulus). Peittää paidan. */
export interface ArmorLook {
  readonly slot: 'body';
  readonly shape: ArmorShape;
  readonly main: string;
  readonly trim: string;
}

/** Koru: ketju ja riipus. */
export interface CharmLook {
  readonly slot: 'neck';
  readonly shape: CharmShape;
  readonly chain: string;
  readonly gem: string;
}

/** Kypärä: pääväri ja koriste (otsanauha, sarvet, töyhtö tai jalokivet). Peittää hiukset. */
export interface HelmetLook {
  readonly slot: 'head';
  readonly shape: HelmetShape;
  readonly main: string;
  readonly trim: string;
}

export type GearLook = WeaponLook | ArmorLook | CharmLook | HelmetLook;

/**
 * Kuvio, joka piirretään sankarin päälle. Rivit ovat 16 merkkiä leveitä ja alkavat riviltä
 * top. '.' = sankarin oma pikseli jää näkyviin. Kirjaimet (logic/hero-gear.ts):
 * ase W terä, G koriste, R varsi; vartalo A pääväri, T reunus; koru N ketju, P riipus;
 * kypärä H pääväri, E koriste. X pyyhkii sankarin pikselin pois (hiukset kypärän alla).
 */
export interface GearShape {
  readonly top: number;
  readonly rows: readonly string[];
}

/**
 * Miten sankari lyö kädessä olevalla aseella taistelussa (data/weapon-strikes.ts):
 * slash = miekan iso viilto, smash = nuijan tai kirveen painava murskaisu,
 * thrust = keihään pisto ja magic = sauvan päähän muodostuva taikapallo.
 */
export type StrikeStyle = 'slash' | 'smash' | 'thrust' | 'magic';
