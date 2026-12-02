import Phaser from 'phaser';
import { COLORS, FONT } from '../config/game-config';
import { MARKET_MAP } from '../config/market-config';
import { MARKET } from '../data/market';
import { boothSprite } from '../data/sprites-market';
import type { MarketStallDef } from '../data/types';
import { TEXT } from '../i18n/text';
import type { GameState } from '../logic/game-state';
import {
  advanceMarket,
  atMarket,
  marketChange,
  marketStatus,
  type MarketStatus,
} from '../logic/market';
import type { Vec2 } from '../logic/vector';
import { pointTile } from '../logic/world-grid';
import { cornerButton } from '../ui/corner-stack';
import { TextButton } from '../ui/text-button';
import { playSound } from './sound-fx';
import { tileToWorld } from './world-map';

// Markkinatori kartalla (data/market.ts). Kahdeksan kojua kahdessa rivissä, ja markkinapäivänä
// jokaisen tiskin takana seisoo myyjä. Kiinni ollessa kojujen luukut ovat alhaalla. Torin nimen
// alla näkyy, kauanko markkinat ovat auki tai milloin ne avautuvat. Markkinoiden kello käy
// karttapeliaikaa (logic/market.ts): markkinapäivän alkaessa kuuluu fanfaari ja kerrotaan
// ilmoituksella. Torilla oikeaan alakulmaan tulee MARKKINAT-nappi (kaikki kojut,
// scenes/market-scene.ts), ja kojua napauttamalla aukeaa suoraan sen kauppa.

export interface MarketSquareEvents {
  /** MARKKINAT-nappia painettiin markkinapäivänä torilla. */
  readonly onOpenMarket: () => void;
  /** Kojua napautettiin markkinapäivänä torilla. */
  readonly onOpenStall: (stall: MarketStallDef) => void;
  readonly message: (text: string) => void;
}

interface Booth {
  readonly stall: MarketStallDef;
  readonly booth: Phaser.GameObjects.Image;
  readonly seller: Phaser.GameObjects.Image;
}

export class MarketSquare {
  private readonly booths: Booth[];
  private readonly status: Phaser.GameObjects.Text;
  private readonly button: TextButton;
  private near = false;
  private shownOpen: boolean | null = null;

  constructor(
    scene: Phaser.Scene,
    private readonly state: GameState,
    private readonly events: MarketSquareEvents,
  ) {
    const center = tileToWorld(pointTile(MARKET));
    this.booths = MARKET.stalls.map((stall, index) => this.addBooth(scene, stall, index, center));
    const { labelOffsetY, statusOffsetY, boothDepth } = MARKET_MAP;
    const label = (y: number, text: string, color: string): Phaser.GameObjects.Text =>
      scene.add
        .text(center.x, y, text, { fontFamily: FONT.family, fontSize: FONT.small, color })
        .setOrigin(0.5, 0)
        .setStroke(COLORS.textShadow, 3)
        .setDepth(boothDepth);
    label(center.y + labelOffsetY, TEXT.market.mapLabel, COLORS.notice);
    this.status = label(center.y + statusOffsetY, '', COLORS.text);
    const { buttonStackIndex, buttonWidth } = MARKET_MAP;
    const options = cornerButton(buttonStackIndex, buttonWidth, TEXT.market.button, () =>
      this.tapButton(),
    );
    this.button = new TextButton(scene, options);
    this.button.setVisible(false);
    this.show(this.now());
  }

  /** tile = sankarin ruutu, deltaMs = kulunut karttapeliaika. */
  update(tile: Vec2, deltaMs: number): void {
    const before = this.state.marketMs;
    this.state.marketMs = advanceMarket(before, deltaMs);
    const status = this.now();
    const change = marketChange(before, this.state.marketMs);
    if (change === 'opened') {
      playSound(MARKET.openSound);
      this.events.message(TEXT.market.opened);
    } else if (change === 'closed') {
      this.events.message(TEXT.market.closed(status.leftMs));
    }
    const near = atMarket(tile);
    if (near && !this.near && change === null) {
      this.events.message(this.arrivalText(status));
    }
    this.near = near;
    this.button.setVisible(near);
    this.show(status);
  }

  private now(): MarketStatus {
    return marketStatus(this.state.marketMs);
  }

  private arrivalText(status: MarketStatus): string {
    return status.open
      ? TEXT.market.arriveOpen(status.leftMs)
      : TEXT.market.arriveClosed(status.leftMs);
  }

  private addBooth(scene: Phaser.Scene, stall: MarketStallDef, index: number, center: Vec2): Booth {
    const { columnX, rowY, sellerOffsetY, sellerDepth, boothDepth } = MARKET_MAP;
    const x = center.x + (columnX[index % columnX.length] ?? 0);
    const y = center.y + (rowY[Math.floor(index / columnX.length)] ?? 0);
    const seller = scene.add.image(x, y + sellerOffsetY, stall.sprite).setDepth(sellerDepth);
    const booth = scene.add.image(x, y, boothSprite(stall, true)).setDepth(boothDepth);
    booth.setInteractive();
    booth.on(Phaser.Input.Events.GAMEOBJECT_POINTER_UP, () => this.tapStall(stall));
    return { stall, booth, seller };
  }

  private tapButton(): void {
    if (!this.near) {
      return;
    }
    const status = this.now();
    if (status.open) {
      this.events.onOpenMarket();
    } else {
      this.events.message(this.arrivalText(status));
    }
  }

  private tapStall(stall: MarketStallDef): void {
    const status = this.now();
    if (!status.open) {
      this.events.message(this.arrivalText(status));
    } else if (!this.near) {
      this.events.message(TEXT.market.tooFar(stall.name));
    } else {
      this.events.onOpenStall(stall);
    }
  }

  /** Kojut auki (myyjät tiskien takana) tai kiinni (luukut alhaalla) ja torin tila. */
  private show(status: MarketStatus): void {
    if (this.shownOpen !== status.open) {
      this.shownOpen = status.open;
      for (const { stall, booth, seller } of this.booths) {
        booth.setTexture(boothSprite(stall, status.open));
        seller.setVisible(status.open);
      }
    }
    const text = status.open
      ? TEXT.market.openFor(status.leftMs)
      : TEXT.market.opensIn(status.leftMs);
    if (this.status.text !== text) {
      this.status.setText(text);
    }
  }
}
