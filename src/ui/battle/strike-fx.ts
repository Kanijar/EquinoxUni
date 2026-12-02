import Phaser from 'phaser';
import { STRIKE_FX } from '../../config/strike-config';
import type { Point } from './fireball';

// Aseiden iskujen omat efektit (ui/battle/weapon-strikes.ts): miekan viiltokaari,
// murskaisun paineaalto maassa, piston vauhtiviivat ja raskaan iskun tärähdys.

const FX_DEPTH = 750;

/** Miekan viilto: valkoinen sirppi piirtyy vihollisen yli ylhäältä alas ja haalistuu. */
export function slashArc(
  scene: Phaser.Scene,
  at: Point,
  options: { crit: boolean; blade: number },
): void {
  const fx = STRIKE_FX.slashArc;
  const scale = options.crit ? fx.critScale : 1;
  const outer = options.crit ? fx.critColor : fx.color;
  const arc = scene.add.graphics({ x: at.x, y: at.y }).setDepth(FX_DEPTH);
  const start = Phaser.Math.DegToRad(fx.startDeg);
  const end = Phaser.Math.DegToRad(fx.endDeg);
  const draw = (t: number): void => {
    const stop = Phaser.Math.Linear(start, end, t);
    arc.clear();
    for (const [width, color] of [
      [fx.width * scale, outer],
      [fx.coreWidth * scale, options.blade],
    ] as const) {
      arc.lineStyle(width, color, 1);
      arc.beginPath();
      arc.arc(0, 0, fx.radius * scale, start, stop, false);
      arc.strokePath();
    }
  };
  scene.tweens.addCounter({
    from: 0,
    to: 1,
    duration: fx.drawMs,
    onUpdate: (tween) => draw(tween.getValue() ?? 1),
  });
  scene.tweens.add({
    targets: arc,
    alpha: 0,
    scale: fx.growScale,
    delay: fx.drawMs,
    duration: fx.fadeMs,
    onComplete: () => arc.destroy(),
  });
}

/** Murskaisun paineaalto: litteä rengas leviää vihollisen jalkojen alta. */
export function shockwave(scene: Phaser.Scene, feet: Point): void {
  const { width, height, lineWidth, endScale, ms, color } = STRIKE_FX.shockwave;
  const ring = scene.add
    .ellipse(feet.x, feet.y, width, height)
    .setStrokeStyle(lineWidth, color)
    .setDepth(FX_DEPTH);
  scene.tweens.add({
    targets: ring,
    scaleX: endScale,
    scaleY: endScale / 2,
    alpha: 0,
    duration: ms,
    ease: 'Quad.easeOut',
    onComplete: () => ring.destroy(),
  });
}

/** Piston vauhtiviivat: valkoiset viivat viuhahtavat sankarin edestä kohti vihollista. */
export function speedLines(scene: Phaser.Scene, path: { from: Point; to: Point }): void {
  const { count, length, height, gapPx, ms, color, alpha } = STRIKE_FX.speedLines;
  for (let index = 0; index < count; index += 1) {
    const y = path.from.y + (index - (count - 1) / 2) * gapPx;
    const line = scene.add
      .rectangle(path.from.x, y, length, height, color, alpha)
      .setOrigin(0, 0.5)
      .setDepth(FX_DEPTH);
    scene.tweens.add({
      targets: line,
      x: path.to.x - length,
      scaleX: 0.3,
      alpha: 0,
      delay: index * (ms / (count * 3)),
      duration: ms,
      ease: 'Quad.easeOut',
      onComplete: () => line.destroy(),
    });
  }
}

/** Raskas isku: iso tärähdys ja nopea zoomaus sisään ja ulos. */
export function heavyShake(
  scene: Phaser.Scene,
  shake: { ms: number; intensity: number; zoom?: number; zoomMs?: number },
): void {
  const camera = scene.cameras.main;
  camera.shake(shake.ms, shake.intensity, true);
  if (shake.zoom !== undefined) {
    scene.tweens.add({ targets: camera, zoom: shake.zoom, duration: shake.zoomMs, yoyo: true });
  }
}

/** #rrggbb-väri numeroksi efektejä varten. */
export function colorNumber(hex: string): number {
  return Number.parseInt(hex.slice(1), 16);
}
