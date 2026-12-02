import Phaser from 'phaser';
import { SPELL_CAST } from '../../config/strike-config';
import type { Point } from './fireball';

// Hehkuva taikapallo, joka muodostuu sauvan päähän (tai käden yläpuolelle): pallo kasvaa
// tyhjästä, kipinät imeytyvät siihen ja se sykkii. Valmiin pallon voi lennättää viholliseen
// (sauvan isku) tai vaihtaa loitsun omaan efektiin (tulipallo, jäänuoli, salama).

const ORB_DEPTH = 800;

export interface OrbLook {
  readonly radius: number;
  readonly color: number;
  readonly glowColor: number;
  readonly coreColor: number;
}

export class MagicOrb {
  private readonly parts: Phaser.GameObjects.Arc[];
  private readonly sparks: Phaser.GameObjects.Rectangle[] = [];
  private position: Point;

  constructor(
    private readonly scene: Phaser.Scene,
    at: Point,
    private readonly look: OrbLook,
  ) {
    const { radius, color, glowColor, coreColor } = look;
    const { glowScale, glowAlpha, pulseMs } = SPELL_CAST;
    this.position = at;
    const glow = scene.add.circle(at.x, at.y, radius * glowScale, glowColor, glowAlpha);
    const ball = scene.add.circle(at.x, at.y, radius, color);
    const core = scene.add.circle(at.x, at.y, radius / 2, coreColor);
    this.parts = [glow, ball, core];
    for (const part of this.parts) {
      part.setDepth(ORB_DEPTH).setScale(0);
    }
    scene.tweens.add({
      targets: [glow, core],
      alpha: { from: 1, to: 0.6 },
      duration: pulseMs,
      yoyo: true,
      repeat: -1,
    });
  }

  /** Missä pallo on nyt. */
  get at(): Point {
    return this.position;
  }

  /**
   * Pallo kasvaa täyteen kokoonsa growMs-ajassa. follow kertoo joka hetki, missä sauvan pää on
   * (sauva liikkuu vielä noustessaan). onReady kutsutaan, kun pallo on valmis.
   */
  grow(growMs: number, follow: () => Point, onReady: () => void): void {
    this.gather(growMs);
    this.scene.tweens.addCounter({
      from: 0,
      to: 1,
      duration: growMs,
      ease: 'Back.easeOut',
      onUpdate: (tween) => {
        const t = tween.getValue() ?? 0;
        const wobble = 1 + (SPELL_CAST.pulseScale - 1) * Math.sin(t * Math.PI * 4);
        this.moveTo(follow(), t * wobble);
      },
      onComplete: () => {
        this.moveTo(follow(), 1);
        onReady();
      },
    });
  }

  /** Pallo lentää matalassa kaaressa kohteeseen, ja onHit kutsutaan osuessa. */
  fly(
    path: { readonly to: Point; readonly ms: number; readonly arcPx: number },
    onHit: () => void,
  ): void {
    const from = this.position;
    this.scene.tweens.addCounter({
      from: 0,
      to: 1,
      duration: path.ms,
      ease: 'Sine.easeIn',
      onUpdate: (tween) => {
        const t = tween.getValue() ?? 0;
        const x = Phaser.Math.Linear(from.x, path.to.x, t);
        const y = Phaser.Math.Linear(from.y, path.to.y, t) - Math.sin(t * Math.PI) * path.arcPx;
        this.moveTo({ x, y }, 1);
      },
      onComplete: () => {
        this.destroy();
        onHit();
      },
    });
  }

  destroy(): void {
    for (const part of [...this.parts, ...this.sparks]) {
      this.scene.tweens.killTweensOf(part);
      part.destroy();
    }
  }

  private moveTo(at: Point, scale: number): void {
    this.position = at;
    for (const part of this.parts) {
      part.setPosition(at.x, at.y).setScale(scale);
    }
  }

  /** Kipinät lähtevät pallon ympäriltä ja imeytyvät siihen. */
  private gather(ms: number): void {
    const { count, radiusPx, size } = SPELL_CAST.gather;
    for (let index = 0; index < count; index += 1) {
      const angle = (index / count) * Math.PI * 2;
      const spark = this.scene.add
        .rectangle(0, 0, size, size, index % 2 === 0 ? this.look.glowColor : this.look.coreColor)
        .setDepth(ORB_DEPTH);
      this.sparks.push(spark);
      this.scene.tweens.addCounter({
        from: 1,
        to: 0,
        duration: ms,
        delay: (index * ms) / (count * 2),
        onUpdate: (tween) => {
          const t = tween.getValue() ?? 0;
          const at = this.position;
          spark.setPosition(
            at.x + Math.cos(angle) * radiusPx * t,
            at.y + Math.sin(angle) * radiusPx * t,
          );
          spark.setAlpha(1 - t / 2);
        },
        onComplete: () => spark.setVisible(false),
      });
    }
  }
}
