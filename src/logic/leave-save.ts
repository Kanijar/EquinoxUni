import type { SlotInfo } from './save-slots';

// POISTU-napin tallennus: mihin paikkaan peli tallennetaan, kun pelaaja poistuu kartalta
// alkuruutuun (scenes/leave-scene.ts). Ensisijaisesti samaan paikkaan, josta peli ladattiin
// tai johon se viimeksi tallennettiin. Uusi, vielä tallentamaton peli menee ensimmäiseen
// tyhjään paikkaan. Rikkinäistä tai toisen pelin tallennusta ei koskaan korvata.

/**
 * Palauttaa tallennuspaikan numeron tai null, jos vapaata paikkaa ei ole.
 * known = paikka, johon tämä peli on jo tallennettu tai josta se ladattiin (null = ei mikään).
 */
export function leaveSaveSlot(known: number | null, slots: readonly SlotInfo[]): number | null {
  if (known !== null && slots.some((info) => info.slot === known)) {
    return known;
  }
  return slots.find((info) => info.kind === 'empty')?.slot ?? null;
}
