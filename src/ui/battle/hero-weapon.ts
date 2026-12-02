import Phaser from 'phaser';
import { WEAPON_DEPTH } from '../../config/strike-config';
import type { PixelPoint, WeaponArt } from '../../logic/weapon-strike';
import type { Point } from './fireball';

// Sankarin ase omana kuvanaan taistelussa (logic/weapon-strike.ts jakaa sankarin vartaloksi ja
// aseeksi). Ase seuraa sankaria joka ruudunpäivityksellä: liikkuu, venyy hengityksen mukana,
// kääntyy kaatuessa ja välähtää samalla värillä. Lisäksi aseella on oma asento (pose), jota
// iskut tweenaavat: kulma kahvan ympäri ja nosto ylöspäin.

/** Sankarin kuvan pikseli (0–16) ruudun koordinaateiksi spriten paikan, koon ja kulman mukaan. */
export function spritePixelToWorld(
  sprite: Phaser.GameObjects.Sprite,
  pixel: PixelPoint,
  liftPx = 0,
): Point {
  // Peilattu sprite (pako) kääntyy keskikohtansa ympäri, joten x vaihtaa merkkiä.
  const flip = sprite.flipX ? -1 : 1;
  const dx = (pixel.x - sprite.displayOriginX) * sprite.scaleX * flip;
  const dy = (pixel.y - liftPx - sprite.displayOriginY) * sprite.scaleY;
  const cos = Math.cos(sprite.rotation);
  const sin = Math.sin(sprite.rotation);
  return { x: sprite.x + dx * cos - dy * sin, y: sprite.y + dx * sin + dy * cos };
}

export class HeroWeapon {
  readonly image: Phaser.GameObjects.Image;
  /** Aseen asento: kulma asteina (plus = kohti vihollista) ja nosto kuvan pikseleinä. */
  readonly pose = { angle: 0, lift: 0 };

  constructor(
    scene: Phaser.Scene,
    private readonly hero: Phaser.GameObjects.Sprite,
    readonly art: WeaponArt,
  ) {
    this.image = scene.add.image(0, 0, art.texture).setDepth(WEAPON_DEPTH.front);
    this.image.setOrigin(art.grip.x / this.image.width, art.grip.y / this.image.height);
    const sync = (): void => this.sync();
    scene.events.on(Phaser.Scenes.Events.POST_UPDATE, sync);
    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      scene.events.off(Phaser.Scenes.Events.POST_UPDATE, sync);
    });
    this.sync();
  }

  /** Kahvan kohta ruudulla. */
  get grip(): Point {
    return spritePixelToWorld(this.hero, this.art.grip, this.pose.lift);
  }

  /** Aseen kärki ruudulla nykyisessä asennossa (sauvan pää, josta taikapallo lähtee). */
  get tip(): Point {
    const grip = this.grip;
    const flip = this.hero.flipX ? -1 : 1;
    const rotation = this.rotation(flip);
    const vx = (this.art.tip.x - this.art.grip.x) * this.hero.scaleX * flip;
    const vy = (this.art.tip.y - this.art.grip.y) * this.hero.scaleY;
    const cos = Math.cos(rotation);
    const sin = Math.sin(rotation);
    return { x: grip.x + vx * cos - vy * sin, y: grip.y + vx * sin + vy * cos };
  }

  /** Siirtää aseen sankarin käteen. Kutsutaan joka ruudunpäivityksellä. */
  sync(): void {
    const hero = this.hero;
    const flip = hero.flipX ? -1 : 1;
    const grip = this.grip;
    this.image
      .setPosition(grip.x, grip.y)
      .setScale(hero.scaleX * flip, hero.scaleY)
      .setRotation(this.rotation(flip))
      .setAlpha(hero.alpha)
      .setVisible(hero.visible)
      .setDepth(
        this.pose.angle < WEAPON_DEPTH.behindBelowDeg ? WEAPON_DEPTH.behind : WEAPON_DEPTH.front,
      );
    if (this.image.tint !== hero.tint || this.image.tintMode !== hero.tintMode) {
      this.image.setTint(hero.tint).setTintMode(hero.tintMode);
    }
  }

  private rotation(flip: number): number {
    return this.hero.rotation + Phaser.Math.DegToRad(this.pose.angle) * flip;
  }
}
