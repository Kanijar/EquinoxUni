import { MARKET } from '../data/market';
import type { MarketDef, MarketStallDef, ShopKeeperDef } from '../data/types';
import type { Vec2 } from './vector';

// Markkinapäivät (data/market.ts). Markkinoiden kello (GameState.marketMs) käy karttapeliaikaa,
// ja kierros on: ensin auki MARKET.openMs, sitten kiinni MARKET.closedMs, ja taas alusta.
// Uusi peli (kello 0) alkaa siis markkinapäivästä. Kun markkinat ovat auki ja sankari on
// torilla, jokaisen kojun kauppa aukeaa. Aika annetaan ulkoa, joten säännöt voi testata.

export interface MarketProgress {
  /** Markkinoiden kello millisekunteina (karttapeliaikaa), aina välillä 0 … kierroksen pituus. */
  marketMs: number;
}

export interface MarketStatus {
  /** Onko nyt markkinapäivä (kojut auki). */
  readonly open: boolean;
  /** Kuinka kauan (ms) on jäljellä: aukiolosta, tai kiinni ollessa seuraavan alkuun. */
  readonly leftMs: number;
}

/** Muutos markkinoissa kellon käydessä: markkinapäivä alkoi tai loppui. */
export type MarketChange = 'opened' | 'closed' | null;

/** Koko kierroksen pituus: auki + kiinni. */
export function marketCycleMs(market: MarketDef = MARKET): number {
  return market.openMs + market.closedMs;
}

/** Ovatko markkinat auki kellonajalla ms, ja paljonko aikaa on jäljellä. */
export function marketStatus(ms: number, market: MarketDef = MARKET): MarketStatus {
  const cycle = marketCycleMs(market);
  const time = ((ms % cycle) + cycle) % cycle;
  return time < market.openMs
    ? { open: true, leftMs: market.openMs - time }
    : { open: false, leftMs: cycle - time };
}

/** Kello käy deltaMs eteenpäin (kierroksen lopusta alkuun). */
export function advanceMarket(ms: number, deltaMs: number, market: MarketDef = MARKET): number {
  return (ms + Math.max(0, deltaMs)) % marketCycleMs(market);
}

/** Alkoiko tai loppuiko markkinapäivä, kun kello siirtyi ajasta before aikaan after. */
export function marketChange(
  before: number,
  after: number,
  market: MarketDef = MARKET,
): MarketChange {
  const wasOpen = marketStatus(before, market).open;
  const isOpen = marketStatus(after, market).open;
  if (wasOpen === isOpen) {
    return null;
  }
  return isOpen ? 'opened' : 'closed';
}

/** Onko sankarin ruutu Markkinatorilla. */
export function atMarket(tile: Vec2, market: MarketDef = MARKET): boolean {
  return (
    Math.abs(tile.x - market.x) <= market.reachX && Math.abs(tile.y - market.y) <= market.reachY
  );
}

/** Markkinakoju tunnisteella, tai null. */
export function findStall(id: string, market: MarketDef = MARKET): MarketStallDef | null {
  return market.stalls.find((stall) => stall.id === id) ?? null;
}

/** Onko kauppias markkinakoju (kaupan otsikko ja tervehdys, ui/shop-texts.ts). */
export function isMarketStall(keeper: ShopKeeperDef, market: MarketDef = MARKET): boolean {
  return findStall(keeper.id, market) !== null;
}

/** Tallennuksen markkinakello. Puuttuva tai virheellinen = 0 (markkinapäivän alku). */
export function readMarketMs(value: unknown, market: MarketDef = MARKET): number {
  const valid = typeof value === 'number' && Number.isFinite(value) && value >= 0;
  return valid ? value % marketCycleMs(market) : 0;
}
