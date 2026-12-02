import { describe, expect, it } from 'vitest';
import { ITEMS } from '../src/data';
import { WEAPON_SHAPES } from '../src/data/gear-shapes';
import { DEFAULT_LOOK } from '../src/data/hero-looks';
import type { WeaponShape } from '../src/data/types-gear-look';
import { HERO_HAND, WEAPON_GRIP, WEAPON_STRIKES } from '../src/data/weapon-strikes';
import { isGear } from '../src/logic/equipment';
import { dressHero } from '../src/logic/hero-gear';
import { heroSprite } from '../src/logic/hero-look';
import { splitHeroWeapon, strikeStyle, weaponTip } from '../src/logic/weapon-strike';

const hero = heroSprite(DEFAULT_LOOK, 'yellow');
const weapons = ITEMS.filter(isGear).filter((gear) => gear.slot === 'hand');

/** Kuvat päällekkäin: ylemmän kuvan pikseli peittää alemman, '.' on läpinäkyvä. */
function overlay(below: readonly string[], above: readonly string[]): string[] {
  return below.map((row, y) =>
    [...row].map((char, x) => (above[y]?.[x] && above[y][x] !== '.' ? above[y][x] : char)).join(''),
  );
}

describe('aseiden iskut taistelussa', () => {
  it('jokaisella asemuodolla on oma isku', () => {
    for (const shape of Object.keys(WEAPON_SHAPES) as WeaponShape[]) {
      expect(WEAPON_STRIKES[shape], shape).toBeDefined();
    }
  });

  it('miekka viiltää, nuija murskaa, keihäs pistää ja taikasauva ampuu taikapallon', () => {
    expect(strikeStyle({ hand: 'iron-sword' })).toBe('slash');
    expect(strikeStyle({ hand: 'club' })).toBe('smash');
    expect(strikeStyle({ hand: 'stone-hammer' })).toBe('smash');
    expect(strikeStyle({ hand: 'rune-axe' })).toBe('smash');
    expect(strikeStyle({ hand: 'serpent-spear' })).toBe('thrust');
    expect(strikeStyle({ hand: 'fire-staff' })).toBe('magic');
  });

  it('tyhjällä kädellä tai tuntemattomalla aseella sankari lyö nyrkillä', () => {
    expect(strikeStyle({})).toBe('punch');
    expect(strikeStyle({ hand: 'ei-ole-olemassa' })).toBe('punch');
    expect(splitHeroWeapon(hero, { body: 'chain-mail' })).toBeNull();
  });

  it('vartalo ja ase päällekkäin näyttävät täsmälleen samalta kuin kartan sankari', () => {
    for (const gear of weapons) {
      const equipped = {
        hand: gear.id,
        body: 'king-cloak',
        neck: 'tooth-necklace',
        head: 'horned-helmet',
      };
      const parts = splitHeroWeapon(hero, equipped);
      expect(parts, gear.id).not.toBeNull();
      if (parts) {
        expect(overlay(parts.body.rows, parts.weapon.rows), gear.id).toEqual(
          dressHero(hero, equipped).rows,
        );
      }
    }
  });

  it('käsi siirtyy aseen kuvaan, jotta se nousee aseen mukana', () => {
    const parts = splitHeroWeapon(hero, { hand: 'fire-staff' });
    for (const row of HERO_HAND.rows) {
      expect(parts?.weapon.rows[row]?.[HERO_HAND.col]).toBe('s');
      expect(parts?.body.rows[row]?.[HERO_HAND.col]).toBe('.');
    }
  });

  it('aseen kuvassa ei ole sankarin vartaloa', () => {
    const parts = splitHeroWeapon(hero, { hand: 'iron-sword' });
    const pixels = parts?.weapon.rows.join('').replace(/\./g, '') ?? '';
    expect(pixels).toMatch(/^[WGRs]+$/);
  });

  it('sauvan pää on ylhäällä kahvan yläpuolella, josta tulipallo lähtee', () => {
    const tip = weaponTip(WEAPON_SHAPES.staff);
    expect(tip.y).toBeLessThan(WEAPON_GRIP.y);
    expect(tip).toEqual({ x: 14, y: 0.5 });
    const parts = splitHeroWeapon(hero, { hand: 'fire-staff' });
    expect(parts?.tip).toEqual(tip);
    expect(parts?.grip).toEqual(WEAPON_GRIP);
  });

  it('aseen värit tulevat varusteen ulkonäöstä', () => {
    const parts = splitHeroWeapon(hero, { hand: 'fire-staff' });
    expect(parts?.blade).toBe('#ffd23f');
    expect(parts?.accent).toBe('#ff7a1a');
  });

  it('vartalon ja aseen kuvilla on omat tunnisteet (tekstuurit eivät mene sekaisin)', () => {
    const parts = splitHeroWeapon(hero, { hand: 'club' });
    expect(parts?.body.id).not.toBe(parts?.weapon.id);
    expect(parts?.body.id).not.toBe(dressHero(hero, { hand: 'club' }).id);
  });
});
