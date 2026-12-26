import type Phaser from 'phaser';
import { WALK_SUFFIX } from '../data/walk-frames';
import { walkPose } from '../logic/walk-frames';

// Vaihtaa kartan hahmon kuvaa kävellessä ja paikallaan (logic/walk-frames.ts). Kuvat tehdään
// etukäteen (systems/walk-animation.ts). Jos kuvia ei ole (esim. Bugatti), hahmo pysyy samana.

export class WalkAnimator {
  private base = '';
  private animated = false;
  private shown = '';

  constructor(
    private readonly target: Phaser.GameObjects.Image | Phaser.GameObjects.Sprite,
    private readonly phaseMs = 0,
  ) {
    this.setBase(target.texture.key);
  }

  /** Vaihtaa perustekstuurin (esim. varusteet vaihtuivat tai sankari nousi autoon). */
  setBase(key: string, animated = true): void {
    this.base = key;
    this.animated = animated && this.target.scene.textures.exists(key + WALK_SUFFIX.breath);
    this.shown = '';
    this.update(false, this.target.scene.time.now);
  }

  /** Näyttää oikean kuvan. moving = hahmo liikkuu. */
  update(moving: boolean, nowMs: number): void {
    const pose = this.animated ? walkPose(moving, nowMs, this.phaseMs) : 'base';
    const key = pose === 'base' ? this.base : this.base + WALK_SUFFIX[pose];
    if (key !== this.shown) {
      this.shown = key;
      this.target.setTexture(key);
    }
  }
}
