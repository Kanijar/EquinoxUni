import type { SoundId } from '../data/sounds';
import type { EnemyDef } from '../data/types';

// Mikä ääni kuuluu, kun vihollinen kuolee taistelussa (data/death-sounds.ts).

/** Yleinen kaatumisääni viholliselle, jolla ei ole omaa kuolinääntä. */
export const DEFAULT_DEATH_SOUND: SoundId = 'enemy-down';

/** Vihollisen oma kuolinääni, esim. lima → 'die-slime' ("splurts"), susi → 'die-wolf' ("auuu"). */
export function deathSoundOf(enemy: Pick<EnemyDef, 'deathSound'>): SoundId {
  return enemy.deathSound ?? DEFAULT_DEATH_SOUND;
}
