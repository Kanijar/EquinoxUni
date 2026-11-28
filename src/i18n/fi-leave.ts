// POISTU-napin ja poistumisnäkymän tekstit suomeksi (ui/leave-button.ts, scenes/leave-scene.ts).
// Sama englanniksi: i18n/en-leave.ts.

/** Kartan POISTU-nappi ja varmistusnäkymä (TEXT.leave). */
export const FI_LEAVE = {
  button: 'POISTU',
  title: 'Poistutaanko pelistä?',
  willSave: (slot: number): string => `Peli tallennetaan paikkaan ${slot}.`,
  resumeHere: 'Kun lataat pelin, jatkat tästä kohdasta.',
  noFreeSlot: 'Kaikki tallennuspaikat ovat täynnä.',
  noFreeSlotHint: 'Tallenna paikkakunnassa TALLENNA-napista.',
  saveAndLeave: 'TALLENNA JA POISTU',
  leaveWithoutSaving: 'POISTU TALLENTAMATTA',
  keepPlaying: 'JATKA PELIÄ',
};
