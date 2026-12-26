// Pelin yhteinen paletti (docs/GRAFIIKKA.md). Kahdeksan väriporrasta, kuusi sävyä kussakin,
// tummimmasta vaaleimpaan. Varjot kääntyvät kohti sinistä tai violettia ja valot kohti keltaista,
// jotta tummuvat värit eivät muutu mudaksi. Hahmojen ääriviiva on oman väriportaan tummin sävy
// (logic/sprite-outline.ts).

export type RampId = 'green' | 'blue' | 'sand' | 'brown' | 'gray' | 'red' | 'violet' | 'skin';

/** Väriportaan sävyjen määrä. */
export const RAMP_SHADES = 6;

export const PALETTE: Readonly<Record<RampId, readonly string[]>> = {
  green: ['#10261c', '#1f4a2c', '#2f6b35', '#4f9a3e', '#86c651', '#c9ec8a'],
  blue: ['#101a3a', '#1c3f8f', '#2f78c0', '#5b8fd0', '#8cc0ec', '#d4ecff'],
  sand: ['#3a2a1c', '#7a5a32', '#b58b5a', '#e0c080', '#f0e070', '#fff6c8'],
  brown: ['#1e120c', '#3e2416', '#5a3b20', '#8a5a30', '#b5803f', '#e0b070'],
  gray: ['#14161e', '#2e3240', '#555b6e', '#8a90a0', '#c0c6d0', '#f4f8ff'],
  red: ['#2a0c14', '#5c1424', '#a02030', '#d04a3c', '#f08060', '#ffc8a0'],
  violet: ['#1c1030', '#3a2060', '#6a3a9a', '#9a5ad0', '#c08aff', '#ecd0ff'],
  skin: ['#3a1e14', '#7a4428', '#b5703f', '#e0a070', '#f2c38f', '#ffe4c4'],
};

/** Paletin sävy nimellä, esim. paletteColor('green', 3). */
export function paletteColor(ramp: RampId, shade: number): string {
  const colors = PALETTE[ramp];
  const index = Math.max(0, Math.min(colors.length - 1, shade));
  return colors[index] ?? colors[0] ?? '#000000';
}
