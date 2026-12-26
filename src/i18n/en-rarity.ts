// Item rarity names in English (data/rarity.ts, ui/item-info.ts). Suomeksi: i18n/fi-rarity.ts.

export const EN_RARITY = {
  names: {
    common: 'common',
    good: 'good',
    rare: 'rare',
    epic: 'epic',
    legendary: 'legendary',
    dev: 'dev',
  },
  nameWith: (name: string, rarity: string): string => `${name} (${rarity})`,
};
