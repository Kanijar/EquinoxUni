// Leave button and leave screen texts in English. Finnish: i18n/fi-leave.ts.
// Kommentit suomeksi: nappi ui/leave-button.ts, näkymä scenes/leave-scene.ts.

/** Kartan POISTU-nappi ja varmistusnäkymä englanniksi (TEXT.leave). */
export const EN_LEAVE = {
  button: 'EXIT',
  title: 'Leave the game?',
  willSave: (slot: number): string => `The game will be saved to slot ${slot}.`,
  resumeHere: 'When you load the game, you continue from this spot.',
  noFreeSlot: 'All save slots are full.',
  noFreeSlotHint: 'Save in a village with the SAVE button.',
  saveAndLeave: 'SAVE AND EXIT',
  leaveWithoutSaving: 'EXIT WITHOUT SAVING',
  keepPlaying: 'KEEP PLAYING',
};
