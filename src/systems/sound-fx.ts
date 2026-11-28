import type Phaser from 'phaser';
import { SOUNDS, type SoundId } from '../data/sounds';
import type { SoundDef } from '../data/types';
import { soundFileKey, soundFiles } from '../logic/sound-files';
import { synthSound } from './sound-synth';

// Ääniefektit (data/sounds.ts). Useimmat tehdään koodilla (systems/sound-synth.ts), mutta äänelle voi antaa oman
// nauhoitetun tiedoston (file), joka soi silloin koodilla tehdyn tilalla (ohje: docs/AANET.md).
// Äänet kulkevat Phaserin äänijärjestelmän läpi, joten pelin äänenvoimakkuus ja mykistys
// koskevat niitä (systems/game-settings.ts). Phaser myös "avaa" äänet ensimmäisestä
// kosketuksesta, joten selain ei estä niitä (autoplay-rajoitus).

let manager: Phaser.Sound.WebAudioSoundManager | null = null;

export function initSoundFx(game: Phaser.Game): void {
  // Vain Web Audio osaa tehdä ääniä koodilla. Tunnistus ilman Phaserin luokkaa,
  // jotta tätä tiedostoa käyttävät osat voi testata ilman selainta.
  manager = 'context' in game.sound ? game.sound : null;
}

/** Lataa omat äänitiedostot (data/sounds.ts: file). Kutsutaan BootScenen preload()-metodissa. */
export function preloadSoundFiles(load: Phaser.Loader.LoaderPlugin): void {
  for (const file of soundFiles(SOUNDS)) {
    load.audio(file.key, file.url);
  }
}

/**
 * Soittaa ääniefektin tunnisteella. Jos äänelle on ladattu oma tiedosto, soitetaan se,
 * muuten ääni tehdään koodilla. Ei tee mitään, jos selain ei tue ääntä tai äänet ovat pois.
 */
export function playSound(id: SoundId): void {
  if (!manager || manager.locked || manager.mute) {
    return;
  }
  const fileKey = soundFileKey(id);
  if (manager.game.cache.audio.exists(fileKey)) {
    manager.play(fileKey);
    return;
  }
  const sound: SoundDef = SOUNDS[id];
  synthSound(manager, sound, manager.context.currentTime);
}
