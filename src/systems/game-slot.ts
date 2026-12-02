import type { GameState } from '../logic/game-state';

// Muistaa tämän käynnin ajan, mihin tallennuspaikkaan käynnissä oleva peli kuuluu
// (ladattu paikasta tai tallennettu paikkaan). POISTU-nappi tallentaa samaan paikkaan
// (logic/leave-save.ts). Uusi peli on uusi olio, joten sillä ei ole paikkaa ennen tallennusta.

const slots = new WeakMap<GameState, number>();

export function rememberSlot(state: GameState, slot: number): void {
  slots.set(state, slot);
}

/** Paikka, johon peli kuuluu, tai null. */
export function slotOf(state: GameState): number | null {
  return slots.get(state) ?? null;
}
