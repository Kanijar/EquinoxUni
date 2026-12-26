import Phaser from 'phaser';
import { BACKPACK_VIEW, COLORS, FONT } from '../config/game-config';
import type { RarityId } from '../data/rarity';
import { TEXT } from '../i18n/text';
import { hexToNumber as colorNumber } from '../logic/color';
import { rarityDef } from '../logic/rarity';
import { playSound } from '../systems/sound-fx';

// Repun kosketettava ruutu: esineen pikselikuva ja määrä (×3). Valittu ruutu saa
// keltaisen reunuksen. Harvinaisen esineen ruudun pohja hohtaa harvinaisuuden värillä, ja
// legendaarinen ja Dev-esine sykkivät (data/rarity.ts). Leveämpi ruutu toimii varustepaikan rivinä (kuva vasemmassa reunassa).

export interface ItemTileOptions {
  /** Ruudun vasen reuna. */
  readonly left: number;
  /** Ruudun keskikohta pystysuunnassa. */
  readonly y: number;
  readonly width: number;
  readonly onTap: () => void;
}

const BORDER = 1;
/** Harvinaisuuden hohde ruudun pohjalla: tavallinen hohde ja sykkivän hohteen vaihteluväli. */
const GLOW = { alpha: 0.22, pulseMin: 0.15, pulseMax: 0.5, pulseMs: 700, devHueMs: 2400 } as const;
const SELECTED_BORDER = 2;
const COUNT_INSET = 2;

export class ItemTile {
  private readonly box: Phaser.GameObjects.Rectangle;
  private readonly glow: Phaser.GameObjects.Rectangle;
  private glowTween: Phaser.Tweens.Tween | null = null;
  private rarity: RarityId | null = null;
  private readonly icon: Phaser.GameObjects.Image;
  private readonly countText: Phaser.GameObjects.Text;

  constructor(scene: Phaser.Scene, options: ItemTileOptions) {
    const { left, y, width } = options;
    const size = BACKPACK_VIEW.tileSize;
    this.box = scene.add
      .rectangle(left + width / 2, y, width, size, COLORS.slotPanel)
      .setStrokeStyle(BORDER, COLORS.panelBorder)
      .setInteractive();
    this.glow = scene.add
      .rectangle(left + size / 2, y, size - BORDER * 4, size - BORDER * 4, 0xffffff, 0)
      .setVisible(false);
    this.icon = scene.add
      .image(left + size / 2, y, '__DEFAULT')
      .setScale(BACKPACK_VIEW.iconScale)
      .setVisible(false);
    this.countText = scene.add
      .text(left + size - COUNT_INSET, y + size / 2 - COUNT_INSET, '', {
        fontFamily: FONT.family,
        fontSize: FONT.small,
        color: COLORS.text,
      })
      .setOrigin(1, 1)
      .setStroke(COLORS.textShadow, 3);
    this.box.on(Phaser.Input.Events.GAMEOBJECT_POINTER_UP, () => {
      playSound('tap');
      options.onTap();
    });
  }

  /**
   * Näyttää esineen kuvan (tai tyhjän ruudun, kun sprite on null), määrän, jos niitä on monta,
   * ja harvinaisuuden hohteen (null tai tavallinen = ei hohdetta).
   */
  setItem(sprite: string | null, count = 1, rarity: RarityId | null | undefined = null): void {
    if (sprite !== null) {
      this.icon.setTexture(sprite);
    }
    this.showRarity(sprite === null ? null : rarity);
    this.icon.setVisible(sprite !== null);
    this.countText.setText(sprite !== null && count > 1 ? TEXT.backpack.count(count) : '');
  }

  /** Pieni teksti oikeaan alakulmaan määrän paikalle (esim. hinta kaupassa). */
  setNote(text: string, color: string = COLORS.text): void {
    this.countText.setText(text).setColor(color);
  }

  setSelected(selected: boolean): void {
    this.box.setStrokeStyle(
      selected ? SELECTED_BORDER : BORDER,
      selected ? COLORS.selected : COLORS.panelBorder,
    );
  }

  /** Hohde harvinaisuuden värillä. Sama harvinaisuus kuin ennen: ei tehdä mitään. */
  private showRarity(rarity: RarityId | null): void {
    if (rarity === this.rarity) {
      return;
    }
    this.rarity = rarity;
    this.glowTween?.remove();
    this.glowTween = null;
    const def = rarity === null || rarity === 'common' ? null : rarityDef(rarity);
    this.glow.setVisible(def !== null);
    if (!def) {
      return;
    }
    this.glow.setFillStyle(colorNumber(def.color), GLOW.alpha);
    if (def.pulse) {
      this.glowTween = this.glow.scene.tweens.add({
        targets: this.glow,
        fillAlpha: { from: GLOW.pulseMin, to: GLOW.pulseMax },
        duration: GLOW.pulseMs,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
        onUpdate: () => {
          if (rarity === 'dev') {
            const hue = (this.glow.scene.time.now % GLOW.devHueMs) / GLOW.devHueMs;
            this.glow.fillColor = Phaser.Display.Color.HSVToRGB(hue, 1, 1).color;
          }
        },
      });
    }
  }

  setVisible(visible: boolean): void {
    for (const part of [this.box, this.countText]) {
      part.setVisible(visible);
    }
    this.glow.setVisible(visible && this.rarity !== null && this.rarity !== 'common');
    this.icon.setVisible(visible && this.icon.visible);
  }
}
