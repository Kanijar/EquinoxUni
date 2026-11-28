import { describe, expect, it } from 'vitest';
import { ENEMIES } from '../src/data/enemies';
import { DEATH_SOUNDS } from '../src/data/death-sounds';
import { SOUNDS } from '../src/data/sounds';
import type { SoundDef } from '../src/data/types';
import { DEFAULT_DEATH_SOUND, deathSoundOf } from '../src/logic/death-sound';

const ALL_SOUNDS: Readonly<Record<string, SoundDef>> = SOUNDS;
const KILL_SOUNDS: Readonly<Record<string, SoundDef>> = DEATH_SOUNDS;

function enemy(id: string): (typeof ENEMIES)[number] {
  const found = ENEMIES.find((e) => e.id === id);
  if (!found) {
    throw new Error(`vihollista ${id} ei löydy`);
  }
  return found;
}

describe('vihollisten kuolinäänet', () => {
  it('jokaisella vihollisella on oma kuolinääni, joka löytyy äänistä', () => {
    for (const e of ENEMIES) {
      expect(e.deathSound, `${e.id} tarvitsee deathSound-äänen`).toBeDefined();
      expect(KILL_SOUNDS[deathSoundOf(e)], e.id).toBeDefined();
    }
  });

  it('kahdella vihollisella ei ole samaa kuolinääntä', () => {
    const used = ENEMIES.map((e) => deathSoundOf(e));
    expect(new Set(used).size).toBe(used.length);
  });

  it('jokainen kuolinääni on jonkin vihollisen käytössä', () => {
    const used = new Set(ENEMIES.map((e) => deathSoundOf(e)));
    for (const id of Object.keys(DEATH_SOUNDS)) {
      expect(used.has(id as keyof typeof DEATH_SOUNDS), id).toBe(true);
    }
  });

  it('lima kuolee märällä läiskähdyksellä (kohinaa ja plop)', () => {
    const notes = KILL_SOUNDS[deathSoundOf(enemy('slime'))]?.notes ?? [];
    expect(notes.some((note) => note.wave === 'noise')).toBe(true);
    expect(notes.some((note) => note.wave === undefined)).toBe(true);
  });

  it('susi ulvahtaa: sävel nousee ja huojuu', () => {
    const notes = KILL_SOUNDS[deathSoundOf(enemy('wolf'))]?.notes ?? [];
    const [first] = notes;
    expect(first?.slideTo ?? 0).toBeGreaterThan(first?.freq ?? 0);
    expect(notes.some((note) => note.wobble !== undefined)).toBe(true);
  });

  it('vihollinen ilman omaa ääntä kaatuu yleisellä äänellä', () => {
    expect(deathSoundOf({})).toBe(DEFAULT_DEATH_SOUND);
    expect(ALL_SOUNDS[DEFAULT_DEATH_SOUND]).toBeDefined();
  });

  it('kuolinäänet ovat järkevän mittaisia ja voimakkuisia', () => {
    for (const [id, sound] of Object.entries(KILL_SOUNDS)) {
      const ms = sound.notes.reduce((sum, note) => sum + note.ms, 0);
      expect(ms, id).toBeLessThanOrEqual(1600);
      for (const note of sound.notes) {
        const gain = note.gain ?? sound.gain;
        expect(gain, id).toBeGreaterThan(0);
        expect(gain, id).toBeLessThanOrEqual(1);
        expect(note.freq, id).toBeGreaterThan(0);
      }
    }
  });
});
