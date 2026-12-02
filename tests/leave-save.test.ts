import { describe, expect, it } from 'vitest';
import { leaveSaveSlot } from '../src/logic/leave-save';
import type { SlotInfo } from '../src/logic/save-slots';

function saved(slot: number): SlotInfo {
  return { slot, kind: 'saved', heroName: '', level: 1, xp: 0, place: 'Kotiranta', savedAt: 0 };
}

const empty = (slot: number): SlotInfo => ({ slot, kind: 'empty' });
const broken = (slot: number): SlotInfo => ({ slot, kind: 'broken' });

describe('POISTU-napin tallennuspaikka', () => {
  it('tallentaa samaan paikkaan, josta peli ladattiin, vaikka siinä on jo tallennus', () => {
    expect(leaveSaveSlot(2, [saved(1), saved(2), empty(3)])).toBe(2);
  });

  it('uusi peli menee ensimmäiseen tyhjään paikkaan', () => {
    expect(leaveSaveSlot(null, [saved(1), empty(2), empty(3)])).toBe(2);
  });

  it('ei korvaa toisen pelin eikä rikkinäistä tallennusta', () => {
    expect(leaveSaveSlot(null, [saved(1), broken(2), saved(3)])).toBeNull();
  });

  it('tuntematon paikka (esim. poistettu asetus) käyttää tyhjää paikkaa', () => {
    expect(leaveSaveSlot(7, [empty(1), saved(2), saved(3)])).toBe(1);
  });
});
