// POISTU-napin ja poistumisnäkymän mitat (ui/leave-button.ts, scenes/leave-scene.ts).
// Kaikki luvut pelin pikseleinä (480 × 270).

/**
 * POISTU-nappi kartan vasemmassa reunassa minikartan alla. Paikka on vapaa muista napeista
 * (ne ovat oikeassa alakulmassa ja alarivissä), ja ensimmäinen painallus vain avaa
 * varmistusnäkymän, joten vahinkopainallus ei lopeta peliä.
 */
export const LEAVE_BUTTON = {
  x: 8,
  y: 128,
  width: 84,
} as const;

/** Varmistusnäkymä: otsikko, selitys kahdella rivillä ja kaksi nappia allekkain. */
export const LEAVE_VIEW = {
  titleY: 40,
  firstLineY: 88,
  lineGap: 20,
  firstButtonY: 168,
  buttonGap: 50,
  buttonWidth: 240,
} as const;
