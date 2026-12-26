import type Phaser from 'phaser';
import { getSprite, TERRAINS } from '../data';
import { ANIMATED_TILES, TILE_VARIANTS } from '../data/tile-edges';
import { animatedVariant } from '../logic/tile-variants';
import { redrawStripTile } from './sprite-textures';

// Liikkuva vesi ja laava kartalla: meren, järvien ja laavan kuvat siirtyvät hitaasti sivuttain
// karttaruutujen kuvassa (systems/world-map.ts). Ajastin pysähtyy, kun kartta suljetaan.

/** Käynnistää liikkuvat ruudut. key = karttaruutujen kuvan avain. */
export function startTileAnimation(scene: Phaser.Scene, key: string): void {
  TERRAINS.forEach((terrain, terrainIndex) => {
    const stepMs = ANIMATED_TILES[terrain.id];
    if (stepMs === undefined) {
      return;
    }
    const def = getSprite(terrain.sprite);
    let frame = 0;
    scene.time.addEvent({
      delay: stepMs,
      loop: true,
      callback: () => {
        frame = (frame + 1) % def.rows.length;
        for (let variant = 0; variant < TILE_VARIANTS; variant++) {
          const sprite = animatedVariant(terrain.id, def, variant, frame);
          redrawStripTile(scene.textures, key, sprite, terrainIndex * TILE_VARIANTS + variant);
        }
      },
    });
  });
}
