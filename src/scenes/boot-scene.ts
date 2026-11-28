import Phaser from 'phaser';
import { SCENES } from '../config/game-config';
import { SPRITES } from '../data';
import { initSettings } from '../systems/game-settings';
import { initPlayerCount } from '../systems/player-count';
import { preloadSoundFiles } from '../systems/sound-fx';
import { createSpriteTexture } from '../systems/sprite-textures';
import { createWorldTileset } from '../systems/world-map';

// Ensimmäinen scene: lataa omat äänitiedostot (jos niitä on), luo grafiikat, ottaa tallennetut
// asetukset käyttöön, käynnistää pelaajalaskurin (jos se on määritetty) ja siirtyy alkuruutuun.
// Oikeat kuvat ladataan myöhemmin preload()-metodissa: this.load.image('hero', 'assets/hero.png').

export class BootScene extends Phaser.Scene {
  constructor() {
    super(SCENES.boot);
  }

  preload(): void {
    preloadSoundFiles(this.load);
  }

  create(): void {
    for (const sprite of SPRITES) {
      createSpriteTexture(this.textures, sprite);
    }
    createWorldTileset(this.textures);
    initSettings(this.game);
    initPlayerCount();
    this.scene.start(SCENES.menu);
  }
}
