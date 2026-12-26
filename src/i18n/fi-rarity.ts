// Esineiden harvinaisuuden nimet suomeksi (data/rarity.ts, ui/item-info.ts).
// Sama englanniksi: i18n/en-rarity.ts.

/** Harvinaisuus nimen perässä repussa ja kaupassa (TEXT.rarity). */
export const FI_RARITY = {
  names: {
    common: 'tavallinen',
    good: 'hyvä',
    rare: 'harvinainen',
    epic: 'eeppinen',
    legendary: 'legendaarinen',
    dev: 'dev',
  },
  nameWith: (name: string, rarity: string): string => `${name} (${rarity})`,
};
