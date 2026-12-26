// Värien apufunktiot (#rrggbb). Ei Phaseria, jotta ne voi testata.

export interface Rgb {
  readonly r: number;
  readonly g: number;
  readonly b: number;
}

/** '#rrggbb' → { r, g, b } (0–255). */
export function parseHex(hex: string): Rgb {
  const value = Number.parseInt(hex.slice(1, 7), 16);
  return { r: (value >> 16) & 0xff, g: (value >> 8) & 0xff, b: value & 0xff };
}

/** { r, g, b } → '#rrggbb'. */
export function toHex(rgb: Rgb): string {
  const clamp = (n: number): number => Math.max(0, Math.min(255, Math.round(n)));
  const value = (clamp(rgb.r) << 16) | (clamp(rgb.g) << 8) | clamp(rgb.b);
  return `#${value.toString(16).padStart(6, '0')}`;
}

/** Värin kirkkaus 0–1 (ihmissilmän painotuksin). */
export function luma(hex: string): number {
  const { r, g, b } = parseHex(hex);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

/** Kahden värin etäisyyden neliö RGB-avaruudessa. */
export function colorDistance(a: string, b: string): number {
  const x = parseHex(a);
  const y = parseHex(b);
  return (x.r - y.r) ** 2 + (x.g - y.g) ** 2 + (x.b - y.b) ** 2;
}

/** '#rrggbb' → 0xrrggbb (Phaserin värit). */
export function hexToNumber(hex: string): number {
  return Number.parseInt(hex.slice(1, 7), 16);
}
