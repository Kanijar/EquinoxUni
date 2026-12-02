import Phaser from 'phaser';
import { COLORS, FONT, GAME_WIDTH, GAME_HEIGHT, SCENES } from '../config/game-config';
import { MARKET_VIEW } from '../config/market-config';
import { MARKET } from '../data/market';
import type { MarketStallDef } from '../data/types';
import { TEXT } from '../i18n/text';
import type { GameState } from '../logic/game-state';
import { marketStatus } from '../logic/market';
import { playSound } from '../systems/sound-fx';
import { TextButton } from '../ui/text-button';
import { addLabel, addTitle } from '../ui/title-text';
import type { ShopSceneData } from './shop-scene';

// Markkinapäivät (data/market.ts). Avataan kartalta Markkinatorin MARKKINAT-napista
// markkinapäivänä. Aurinkoisella torilla on kahdeksan kojua: jokaisen tiskin takana seisoo
// yksi pelin hahmoista (kaikki paitsi Ossi Ketola). Kojua napauttamalla aukeaa sen kauppa
// (scenes/shop-scene.ts), ja kaupan sulkeutuessa palataan torille. Kartta nukkuu taustalla,
// joten markkinoiden kello odottaa, kunnes torilta poistutaan POISTU-napista.

export interface MarketSceneData {
  readonly state: GameState;
}

export class MarketScene extends Phaser.Scene {
  private state!: GameState;

  constructor() {
    super(SCENES.market);
  }

  create(data: MarketSceneData): void {
    this.state = data.state;
    this.drawSquare();
    const { doneButtonWidth, margin, titleY, hintY, hintWrap } = MARKET_VIEW;
    const title = addTitle(this, titleY, TEXT.market.title);
    title.setX((GAME_WIDTH - doneButtonWidth - margin * 2) / 2);
    const leftMs = marketStatus(this.state.marketMs).leftMs;
    addLabel(this, { x: title.x, y: hintY, text: TEXT.market.pickStall(leftMs), size: FONT.small })
      .setOrigin(0.5)
      .setWordWrapWidth(hintWrap)
      .setAlign('center')
      .setStroke(COLORS.textShadow, 3);
    this.addLeaveButton();
    MARKET.stalls.forEach((stall, index) => this.addCard(stall, index));
  }

  /** Taivas, nurmikko ja lippunauha kojujen väreissä. */
  private drawSquare(): void {
    const { sky, grass, grassTop, flags } = MARKET_VIEW;
    this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, sky).setOrigin(0);
    this.add.rectangle(0, grassTop, GAME_WIDTH, GAME_HEIGHT - grassTop, grass).setOrigin(0);
    const graphics = this.add.graphics();
    const colors = MARKET.stalls.map((stall) => colorOf(stall.awning));
    for (let index = 0; index * flags.width < GAME_WIDTH; index += 1) {
      const left = index * flags.width;
      graphics.fillStyle(colors[index % colors.length] ?? COLORS.selected, 1);
      graphics.fillTriangle(left, 0, left + flags.width, 0, left + flags.width / 2, flags.height);
    }
  }

  private addLeaveButton(): void {
    const { margin, doneButtonWidth, buttonHeight } = MARKET_VIEW;
    new TextButton(this, {
      x: GAME_WIDTH - margin - doneButtonWidth / 2,
      y: margin + buttonHeight / 2,
      width: doneButtonWidth,
      height: buttonHeight,
      label: TEXT.market.leave,
      onTap: () => this.leave(),
    });
  }

  /** Kojukortti: raidallinen katos, myyjä isona ja nimi. Koko kortti on nappi. */
  private addCard(stall: MarketStallDef, index: number): void {
    const { columns, cardWidth, cardHeight, cardGap, firstCardY, rowGap } = MARKET_VIEW;
    const rowWidth = columns * cardWidth + (columns - 1) * cardGap;
    const x =
      (GAME_WIDTH - rowWidth) / 2 + cardWidth / 2 + (index % columns) * (cardWidth + cardGap);
    const y = firstCardY + Math.floor(index / columns) * rowGap;
    const awning = colorOf(stall.awning);
    const { cardColor, cardBorder, awningHeight, stripeWidth } = MARKET_VIEW;
    const card = this.add.rectangle(x, y, cardWidth, cardHeight, cardColor);
    card.setStrokeStyle(cardBorder, awning).setInteractive();
    card.on(Phaser.Input.Events.GAMEOBJECT_POINTER_UP, () => this.openStall(stall));
    const top = y - cardHeight / 2;
    const stripes = this.add.graphics();
    for (let left = x - cardWidth / 2, n = 0; left < x + cardWidth / 2; left += stripeWidth, n++) {
      stripes.fillStyle(n % 2 === 0 ? awning : COLORS.uiFill, 1);
      stripes.fillRect(left, top, Math.min(stripeWidth, x + cardWidth / 2 - left), awningHeight);
    }
    const { sellerOffsetY, sellerScale, nameOffsetY, nameWrap } = MARKET_VIEW;
    this.add.image(x, y + sellerOffsetY, stall.sprite).setScale(sellerScale);
    addLabel(this, { x, y: y + nameOffsetY, text: stall.name, size: FONT.small, originX: 0.5 })
      .setWordWrapWidth(nameWrap)
      .setAlign('center');
  }

  /** Kojun kauppa avautuu torin päälle, ja tori herää, kun kauppa suljetaan. */
  private openStall(stall: MarketStallDef): void {
    playSound('tap');
    const data: ShopSceneData = { state: this.state, keeper: stall, returnTo: SCENES.market };
    this.scene.sleep();
    this.scene.launch(SCENES.shop, data);
  }

  /** Torilta poistutaan, ja kartta jatkuu siitä, mihin se jäi. */
  private leave(): void {
    this.scene.stop();
    this.scene.wake(SCENES.world);
  }
}

/** '#rrggbb' → 0xrrggbb Phaserin piirtoa varten. */
function colorOf(hex: string): number {
  return Number.parseInt(hex.slice(1), 16);
}
