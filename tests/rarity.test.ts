import { describe, expect, it } from 'vitest';
import { getItem, ITEMS } from '../src/data';
import { RARITIES } from '../src/data/rarity';
import { gearScore, itemRarity, rarityDef } from '../src/logic/rarity';
import { FI } from '../src/i18n/fi';
import { EN } from '../src/i18n/en';

describe('esineiden harvinaisuus', () => {
  it('varusteen pisteet lasketaan painotetuista lisäyksistä', () => {
    expect(gearScore({ attack: 10 })).toBe(10);
    expect(gearScore({ defense: 2, maxHp: 8 })).toBe(5);
  });

  it('heikko ase on tavallinen ja vahva on harvinaisempi', () => {
    expect(itemRarity(getItem('club'))).toBe('common');
    expect(itemRarity(getItem('dragon-sword'))).toBe('rare');
    expect(itemRarity(getItem('crystal-armor'))).toBe('epic');
  });

  it('tarinan palkinnot ovat legendaarisia ja Dev-varusteet omaa luokkaansa', () => {
    expect(itemRarity(getItem('excalibur'))).toBe('legendary');
    expect(itemRarity(getItem('king-cloak'))).toBe('legendary');
    expect(itemRarity(getItem('bugatti-keys'))).toBe('legendary');
    expect(itemRarity(getItem('dev-sword'))).toBe('dev');
    expect(itemRarity(getItem('dev-crown'))).toBe('dev');
  });

  it('muut esineet saavat harvinaisuuden lajinsa mukaan', () => {
    expect(itemRarity(getItem('potion'))).toBe('common');
    expect(itemRarity(getItem('spell-ice'))).toBe('epic');
  });

  it('vain Dev-varusteet ovat dev-harvinaisia', () => {
    for (const item of ITEMS) {
      expect(itemRarity(item) === 'dev').toBe(item.id.startsWith('dev-'));
    }
  });

  it('jokaisella harvinaisuudella on väri ja nimi molemmilla kielillä', () => {
    for (const rarity of RARITIES) {
      expect(rarityDef(rarity.id).color).toMatch(/^#[0-9a-f]{6}$/);
      expect(FI.rarity.names[rarity.id]).toBeTruthy();
      expect(EN.rarity.names[rarity.id]).toBeTruthy();
    }
  });
});
