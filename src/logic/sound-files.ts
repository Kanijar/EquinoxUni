import { SOUND_FILES } from '../config/sound-config';
import type { SoundDef } from '../data/types';

// Mitkä ääniefektit soitetaan omasta nauhoitetusta tiedostosta (SoundDef.file).
// BootScene lataa tiedostot, ja playSound soittaa ladatun tiedoston koodilla tehdyn äänen tilalla.

export interface SoundFile {
  /** Avain Phaserin äänivälimuistissa. */
  readonly key: string;
  /** Tiedoston polku public/-kansiosta, esim. 'sounds/kaupan-kello.mp3'. */
  readonly url: string;
}

/** Äänitiedoston avain äänen tunnisteesta, esim. 'shop-bell' → 'sound-file-shop-bell'. */
export function soundFileKey(id: string): string {
  return `${SOUND_FILES.keyPrefix}${id}`;
}

/** Kaikki ladattavat äänitiedostot. Äänet ilman tiedostoa tehdään edelleen koodilla. */
export function soundFiles(sounds: Readonly<Record<string, SoundDef>>): SoundFile[] {
  return Object.entries(sounds).flatMap(([id, sound]) =>
    sound.file === undefined ? [] : [{ key: soundFileKey(id), url: sound.file }],
  );
}

/** Onko tiedosto muotoa, jonka puhelimen selain osaa soittaa (mp3, ogg, wav, m4a)? */
export function isPlayableSoundFile(url: string): boolean {
  const lower = url.toLowerCase();
  return SOUND_FILES.formats.some((format) => lower.endsWith(format));
}
