import type Phaser from 'phaser';
import type { SpriteDef } from '../data/types';
import { walkSprites } from '../logic/walk-frames';
import { createSpriteTexture } from './sprite-textures';

// Kävely- ja lepokuvien tekstuurit kartan hahmoille (logic/walk-frames.ts). Tehdään
// BootScenessä vihollisille ja hahmoille ja sankarille hänen tekstuurinsa kanssa.
// Kuvia vaihtaa entities/walk-animator.ts.

/** Tekee spriten kävely- ja lepokuvat (esim. 'wolf@left'), jos niitä ei vielä ole. */
export function createWalkTextures(textures: Phaser.Textures.TextureManager, def: SpriteDef): void {
  for (const frame of walkSprites(def)) {
    createSpriteTexture(textures, frame.def);
  }
}
