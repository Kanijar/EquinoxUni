import { describe, expect, it } from 'vitest';
import { MERCHANT } from '../src/data/merchant';
import { SOUNDS } from '../src/data/sounds';
import type { SoundDef } from '../src/data/types';
import { isPlayableSoundFile, soundFileKey, soundFiles } from '../src/logic/sound-files';

const ALL_SOUNDS: Readonly<Record<string, SoundDef>> = SOUNDS;
/** public/-kansion tiedostot (Vite listaa ne lataamatta niitä). */
const PUBLIC_FILES = Object.keys(import.meta.glob('../public/**/*')).map((path) =>
  path.replace('../public/', ''),
);

describe('kaupan ääni', () => {
  it('Kaapon kaupan auetessa kuuluu ovikello', () => {
    expect(MERCHANT.openSound).toBe('shop-bell');
    expect(ALL_SOUNDS['shop-bell']).toBeDefined();
  });

  it('ovikello soi ja hiipuu kuin oikea kello', () => {
    expect(ALL_SOUNDS['shop-bell']?.ring).toBe(true);
  });
});

describe('omat äänitiedostot', () => {
  it('jokainen äänitiedosto on olemassa public/-kansiossa ja soi puhelimessa', () => {
    for (const file of soundFiles(SOUNDS)) {
      expect(isPlayableSoundFile(file.url), file.url).toBe(true);
      expect(PUBLIC_FILES, `public/${file.url} puuttuu`).toContain(file.url);
    }
  });

  it('vain äänet, joilla on file, ladataan tiedostosta', () => {
    const sounds: Record<string, SoundDef> = {
      tap: { wave: 'square', gain: 0.1, notes: [{ freq: 440, ms: 40 }] },
      bell: {
        wave: 'triangle',
        gain: 0.3,
        notes: [{ freq: 880, ms: 100 }],
        file: 'sounds/kello.mp3',
      },
    };
    expect(soundFiles(sounds)).toEqual([{ key: soundFileKey('bell'), url: 'sounds/kello.mp3' }]);
  });

  it('tiedoston avain on eri jokaiselle äänelle', () => {
    expect(soundFileKey('shop-bell')).not.toBe(soundFileKey('coin'));
  });

  it('tunnistaa puhelimessa soivat tiedostomuodot', () => {
    expect(isPlayableSoundFile('sounds/kello.mp3')).toBe(true);
    expect(isPlayableSoundFile('sounds/KELLO.OGG')).toBe(true);
    expect(isPlayableSoundFile('sounds/kello.m4a')).toBe(true);
    expect(isPlayableSoundFile('sounds/kello.txt')).toBe(false);
  });
});
