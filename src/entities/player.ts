import type Phaser from 'phaser';
import type { Vec2 } from '../logic/vector';
import { WalkAnimator } from './walk-animator';

// Pelaajahahmo kartalla. Ei syötteenkäsittelyä (se on systems/controls.ts:ssä)
// eikä taisteluarvoja (ne ovat logic/game-state.ts:ssä).

export class Player {
  readonly sprite: Phaser.Physics.Arcade.Sprite;
  private readonly walk: WalkAnimator;

  constructor(
    scene: Phaser.Scene,
    position: Vec2,
    private readonly speed: number,
    texture: string,
  ) {
    this.sprite = scene.physics.add.sprite(position.x, position.y, texture);
    this.sprite.setCollideWorldBounds(true).setDepth(10);
    this.sprite.body?.setSize(10, 10).setOffset(3, 6);
    this.walk = new WalkAnimator(this.sprite);
  }

  get position(): Vec2 {
    return { x: this.sprite.x, y: this.sprite.y };
  }

  /**
   * Vaihtaa kuvan, esim. sankari Bugattin ratissa (systems/vehicle-control.ts).
   * animated = false kulkuneuvossa: autolla ja veneellä ei ole kävelykuvia.
   */
  setTexture(texture: string, animated = true): void {
    this.walk.setBase(texture, animated);
  }

  /**
   * direction on yksikkövektori tai lyhyempi (joystickin puolivälissä hitaampi).
   * speedFactor tulee maastosta: metsässä alle 1 (logic/terrain-speed.ts).
   */
  move(direction: Vec2, speedFactor = 1): void {
    const speed = this.speed * speedFactor;
    this.sprite.setVelocity(direction.x * speed, direction.y * speed);
    if (direction.x !== 0) {
      this.sprite.setFlipX(direction.x < 0);
    }
    this.walk.update(direction.x !== 0 || direction.y !== 0, this.sprite.scene.time.now);
  }
}
