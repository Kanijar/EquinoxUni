import type { SoundId } from './sounds';
import type { MapPoint } from './types-world';

// Kulkevan kauppiaan ja kolikoiden tyypit. Kauppias: data/merchant.ts, säännöt:
// logic/shop.ts (ostaminen ja myyminen), logic/merchant-route.ts (kulku kartalla)
// ja logic/coins.ts (kolikot voitoista).

/** Kauppias, jolta voi ostaa ja jolle voi myydä (scenes/shop-scene.ts). */
export interface ShopKeeperDef {
  readonly id: string;
  /** Nimi pelaajalle. Henkilön nimi on sama molemmilla kielillä. */
  readonly name: string;
  readonly sprite: string;
  /** Mitä kauppias myy (esineiden tunnisteet, data/items.ts). Hinta on esineen price. */
  readonly stock: readonly string[];
  /** Kaupassa näkyy "???"-nappi ja teksti "Tulee pian peliin!" (vihje tulevasta). */
  readonly comingSoon?: boolean;
  /** Ääni, joka kuuluu kaupan auetessa (data/sounds.ts), esim. Kaapon ovikello. */
  readonly openSound?: SoundId;
}

/**
 * Kauppa, joka pysyy paikallaan paikkakunnassa (esim. Venesataman venekauppa). Kauppa aukeaa
 * KAUPPA-napista, kun sankari on paikkakunnassa.
 */
export interface TownShopDef extends ShopKeeperDef {
  /** Paikkakunta (data/towns.ts), jonka vieressä kauppias seisoo. */
  readonly town: string;
}

/**
 * Peikkokuninkaan luola (data/cave.ts): suuaukko kartalla (x, y ruutuina). Luola aukeaa, kun
 * loppuboss on voitettu. Luolassa on miekka kivessä ja Noita, jolta voi ostaa loitsuja.
 */
export interface CaveDef extends MapPoint {
  /** Noita ja hänen kauppansa (loitsukirjat ja voimat). */
  readonly witch: ShopKeeperDef;
  /** Kivessä odottava miekka (esineen tunniste, data/items.ts). Sen saa vain kerran. */
  readonly sword: string;
  /** Miekan voi vetää kivestä vasta tältä tasolta. */
  readonly swordMinLevel: number;
  /** Kuinka monen ruudun päästä suuaukosta luolaan voi mennä. */
  readonly enterTiles: number;
}

/** Kauppias, joka kulkee kartalla paikkakunnasta toiseen teitä pitkin. */
export interface MerchantDef extends ShopKeeperDef {
  /**
   * Paikkakunnat (data/towns.ts), joiden kautta kauppias kulkee järjestyksessä. Viimeisestä
   * hän palaa ensimmäiseen. Peräkkäisten paikkakuntien välillä pitää olla tie (ROADS).
   */
  readonly route: readonly string[];
  /** Kävelynopeus pikseleinä sekunnissa (sankari kulkee 75 px/s). */
  readonly speed: number;
  /** Kuinka kauan (ms) kauppias pysähtyy jokaisessa paikkakunnassa. */
  readonly stopMs: number;
  /** Etäisyys pikseleinä, jolta kauppiaan kanssa voi puhua. Silloin hän odottaa paikallaan. */
  readonly talkRangePx: number;
}

export interface ShopRules {
  /** Kauppias ostaa esineen tällä osuudella hinnasta, esim. 0.5 = puoleen hintaan. */
  readonly sellFactor: number;
}

/** Kolikot voitoista: määrä lasketaan vihollisen kokemuspisteistä. */
export interface CoinRules {
  /** Kolikoita jokaista vihollisen kokemuspistettä kohti, esim. 0.5 = puolet KP:stä. */
  readonly perXp: number;
  /** Satunnaisvaihtelu, esim. 0.25 = ±25 %. Vähintään yksi kolikko tulee aina. */
  readonly variance: number;
}

/**
 * Markkinakoju (data/market.ts): yksi pelin hahmoista myy markkinoilla omia uusia tavaroitaan.
 * Kauppa on sama kuin muilla kauppiailla (scenes/shop-scene.ts).
 */
export interface MarketStallDef extends ShopKeeperDef {
  /** Kojun katoksen raitojen väri kartalla ja markkinanäkymässä (#rrggbb). */
  readonly awning: string;
}

/**
 * Markkinatori ja markkinapäivät (data/market.ts, säännöt logic/market.ts). Tori on kartalla
 * paikassa x, y (ruutuina). Markkinat ovat auki openMs ja kiinni closedMs vuorotellen
 * karttapeliaikaa, ja kierros alkaa auki-ajasta.
 */
export interface MarketDef extends MapPoint {
  /** Kuinka monen ruudun päästä torin keskeltä (vaaka ja pysty) tori on "tässä". */
  readonly reachX: number;
  readonly reachY: number;
  /** Kuinka kauan (ms karttapeliaikaa) markkinapäivä kestää. */
  readonly openMs: number;
  /** Kuinka kauan (ms) markkinat ovat kiinni ennen seuraavaa markkinapäivää. */
  readonly closedMs: number;
  /** Kojut järjestyksessä: kartalla kaksi riviä vasemmalta oikealle. */
  readonly stalls: readonly MarketStallDef[];
  /** Ääni, joka kuuluu markkinapäivän alkaessa (data/sounds.ts). */
  readonly openSound: SoundId;
}
