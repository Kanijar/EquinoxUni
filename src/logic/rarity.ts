import {
  DEV_ITEM_PREFIX,
  GEAR_SCORE_THRESHOLDS,
  GEAR_SCORE_WEIGHTS,
  KIND_RARITY,
  RARITIES,
  RARITY_OVERRIDES,
  type RarityDef,
  type RarityId,
} from '../data/rarity';
import type { GearStat, ItemDef, StatBonus } from '../data/types';

// Esineen harvinaisuus (data/rarity.ts): varusteella lisäyksistä laskettu, muilla lajin mukaan.

/** Varusteen pisteet painotetuista lisäyksistä. */
export function gearScore(bonus: StatBonus): number {
  return (Object.entries(bonus) as [GearStat, number][]).reduce(
    (sum, [stat, value]) => sum + value * GEAR_SCORE_WEIGHTS[stat],
    0,
  );
}

export function itemRarity(item: ItemDef): RarityId {
  if (item.id.startsWith(DEV_ITEM_PREFIX)) {
    return 'dev';
  }
  const override = RARITY_OVERRIDES[item.id];
  if (override) {
    return override;
  }
  if (item.kind === 'gear') {
    const score = gearScore(item.bonus);
    return GEAR_SCORE_THRESHOLDS.find((t) => score >= t.min)?.rarity ?? 'common';
  }
  return KIND_RARITY[item.kind] ?? 'common';
}

export function rarityDef(id: RarityId): RarityDef {
  return RARITIES.find((r) => r.id === id) ?? (RARITIES[0] as RarityDef);
}
