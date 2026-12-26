import Phaser from 'phaser';
import { BUTTON_FRAME, COLORS, FONT } from '../config/game-config';
import { playSound } from '../systems/sound-fx';

// Suorakulmainen kosketusnappi tekstillä (esim. taistelun HYÖKKÄÄ). Napissa on kaksisävyinen
// kehys (valo ylhäällä, varjo alhaalla) ja kullanväriset kulmanastat (BUTTON_FRAME).
// onTap kutsutaan, kun sormi nostetaan napin päältä. Napautus soittaa äänen.

export interface TextButtonOptions {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly label: string;
  readonly onTap: () => void;
}

const DISABLED_ALPHA = 0.4;
/** Valitun napin reunuksen paksuus. */
const SELECTED_STROKE = 3;

export class TextButton {
  private readonly box: Phaser.GameObjects.Rectangle;
  private readonly frame: Phaser.GameObjects.Graphics;
  private readonly text: Phaser.GameObjects.Text;
  private enabled = true;

  constructor(scene: Phaser.Scene, options: TextButtonOptions) {
    this.box = scene.add
      .rectangle(options.x, options.y, options.width, options.height, COLORS.button)
      .setStrokeStyle(2, COLORS.panelBorder)
      .setScrollFactor(0)
      .setDepth(1000)
      .setInteractive();
    this.frame = drawFrame(scene, options);
    this.text = scene.add
      .text(options.x, options.y, options.label, {
        fontFamily: FONT.family,
        fontSize: FONT.medium,
        color: COLORS.text,
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(1001);
    this.box.on(Phaser.Input.Events.GAMEOBJECT_POINTER_DOWN, () => this.setPressed(true));
    this.box.on(Phaser.Input.Events.GAMEOBJECT_POINTER_OUT, () => this.setPressed(false));
    this.box.on(Phaser.Input.Events.GAMEOBJECT_POINTER_UP, () => {
      this.setPressed(false);
      if (this.enabled) {
        playSound('tap');
        options.onTap();
      }
    });
  }

  setLabel(label: string): void {
    this.text.setText(label);
  }

  /** Siirtää napin vaakasuunnassa (esim. kartan alarivi, jossa näkyvät napit vaihtelevat). */
  setX(x: number): void {
    this.box.setX(x);
    this.frame.setX(x);
    this.text.setX(x);
  }

  setVisible(visible: boolean): void {
    this.box.setVisible(visible);
    this.frame.setVisible(visible);
    this.text.setVisible(visible);
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    this.box.setAlpha(enabled ? 1 : DISABLED_ALPHA);
    this.frame.setAlpha(enabled ? 1 : DISABLED_ALPHA);
    this.text.setAlpha(enabled ? 1 : DISABLED_ALPHA);
  }

  /** Valittu nappi (esim. asetusten kieli) saa keltaisen reunuksen. */
  setSelected(selected: boolean): void {
    this.box.setStrokeStyle(
      selected ? SELECTED_STROKE : 2,
      selected ? COLORS.selected : COLORS.panelBorder,
    );
  }

  private setPressed(pressed: boolean): void {
    this.box.setFillStyle(pressed && this.enabled ? COLORS.buttonPressed : COLORS.button);
  }
}

/** Kehyksen valo- ja varjoraidat sekä kulmanastat. Piirretään napin keskikohdan ympärille. */
function drawFrame(scene: Phaser.Scene, options: TextButtonOptions): Phaser.GameObjects.Graphics {
  const { highlight, shadow, stud, studPx, borderPx } = BUTTON_FRAME;
  const w = options.width - borderPx * 2;
  const h = options.height - borderPx * 2;
  const left = -w / 2;
  const top = -h / 2;
  const g = scene.add.graphics({ x: options.x, y: options.y }).setScrollFactor(0).setDepth(1000);
  g.fillStyle(highlight, 1);
  g.fillRect(left, top, w, 1);
  g.fillRect(left, top, 1, h);
  g.fillStyle(shadow, 1);
  g.fillRect(left, top + h - 1, w, 1);
  g.fillRect(left + w - 1, top, 1, h);
  g.fillStyle(stud, 1);
  const outer = borderPx + studPx / 2;
  for (const [x, y] of [
    [-options.width / 2, -options.height / 2],
    [options.width / 2 - studPx, -options.height / 2],
    [-options.width / 2, options.height / 2 - studPx],
    [options.width / 2 - studPx, options.height / 2 - studPx],
  ] as const) {
    g.fillRect(
      x + (x < 0 ? outer - studPx / 2 : -outer + studPx / 2),
      y + (y < 0 ? outer - studPx / 2 : -outer + studPx / 2),
      studPx,
      studPx,
    );
  }
  return g;
}
