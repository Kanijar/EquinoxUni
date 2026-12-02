import type Phaser from 'phaser';
import { SCENES } from '../config/game-config';
import type { ShopKeeperDef } from '../data/types';
import type { GameState } from '../logic/game-state';
import type { Vec2 } from '../logic/vector';
import { CaveEntrance } from './cave-entrance';
import { HouseDoor } from './house-door';
import { MarketSquare } from './market-square';

// Kartan paikat, joista avautuu oma näkymä kartan päälle: Peikkokuninkaan luola
// (systems/cave-entrance.ts), sankarin talo (systems/house-door.ts) ja Markkinatori
// (systems/market-square.ts), jonka kojuista aukeaa suoraan kauppa.

export interface LandmarkEvents {
  /** Avaa näkymän kartan päälle (luola, talo tai markkinat). */
  readonly open: (scene: string) => void;
  /** Avaa kaupan kartan päälle (markkinakoju). */
  readonly openShop: (keeper: ShopKeeperDef) => void;
  readonly message: (text: string) => void;
}

export class Landmarks {
  private readonly cave: CaveEntrance;
  private readonly house: HouseDoor;
  private readonly market: MarketSquare;

  constructor(scene: Phaser.Scene, state: GameState, events: LandmarkEvents) {
    this.cave = new CaveEntrance(scene, state, {
      onOpen: () => events.open(SCENES.cave),
      message: events.message,
    });
    this.house = new HouseDoor(scene, () => events.open(SCENES.house));
    this.market = new MarketSquare(scene, state, {
      onOpenMarket: () => events.open(SCENES.market),
      onOpenStall: (stall) => events.openShop(stall),
      message: events.message,
    });
  }

  /** tile = sankarin ruutu, deltaMs = kulunut karttapeliaika (markkinoiden kello). */
  update(tile: Vec2, deltaMs: number): void {
    this.cave.update(tile);
    this.house.update(tile);
    this.market.update(tile, deltaMs);
  }
}
