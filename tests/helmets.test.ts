import { describe, expect, it } from 'vitest';
import { ENEMIES, ITEMS } from '../src/data';
import { DEV_ITEMS } from '../src/data/dev-items';
import { HELMET_SHAPES } from '../src/data/gear-shapes';
import { HELMET_ITEMS } from '../src/data/helmet-items';
import { DEFAULT_LOOK, HERO_LOOKS } from '../src/data/hero-looks';
import { GEAR_SLOTS } from '../src/data/items';
import { MERCHANT } from '../src/data/merchant';
import { bestGear } from '../src/logic/burger-secret';
import { equipItem, isGear } from '../src/logic/equipment';
import { createNewGame, playerStats } from '../src/logic/game-state';
import { dressHero, gearLook } from '../src/logic/hero-gear';
import { heroSprite } from '../src/logic/hero-look';
import { decodeSave, encodeSave } from '../src/logic/save-format';
import { buyItem } from '../src/logic/shop';

const helmets = ITEMS.filter(isGear).filter((item) => item.slot === 'head');
const meta = { savedAt: 1_700_000_000_000, place: 'Kotiranta' };

/** Kaikki hiustyylit oletusväreillä (data/hero-looks.ts). */
const hairStyles = HERO_LOOKS.hairStyles.map((_, hairStyle) =>
  heroSprite({ skin: 0, hairStyle, hairColor: 0, shirt: 0, pants: 0 }, 'yellow'),
);

describe('kypärät', () => {
  it('repussa on kypäräpaikka ylimpänä', () => {
    expect(GEAR_SLOTS[0]).toBe('head');
    expect(GEAR_SLOTS).toHaveLength(4);
  });

  it('kypäriä on monta, ja jokainen antaa puolustusta', () => {
    expect(HELMET_ITEMS.length).toBeGreaterThanOrEqual(5);
    for (const helmet of HELMET_ITEMS) {
      expect(helmet.slot, helmet.id).toBe('head');
      expect(helmet.bonus.defense ?? 0, helmet.id).toBeGreaterThan(0);
      expect(ITEMS, helmet.id).toContain(helmet);
    }
  });

  it('kulkeva kauppias myy kypäriä, ja ostetun kypärän voi laittaa päähän', () => {
    const sold = HELMET_ITEMS.filter((item) => MERCHANT.stock.includes(item.id));
    expect(sold.length).toBeGreaterThanOrEqual(3);
    const state = createNewGame();
    state.coins = 10_000;
    const before = playerStats(state).defense;
    expect(buyItem(state, 'iron-helmet')).toBe(true);
    expect(equipItem(state.inventory, state.equipped, 'iron-helmet')).toBe(true);
    expect(state.equipped.head).toBe('iron-helmet');
    expect(playerStats(state).defense).toBe(before + 2);
  });

  it('kaikki kypärät, joita kauppias ei myy, putoavat jostain vihollisesta', () => {
    const dropped = new Set(ENEMIES.flatMap((enemy) => (enemy.drops ?? []).map((d) => d.item)));
    for (const helmet of HELMET_ITEMS.filter((item) => !MERCHANT.stock.includes(item.id))) {
      expect(dropped.has(helmet.id), helmet.id).toBe(true);
    }
  });

  it('Dev-kruunu on voimakkain kypärä, ja burgeri laittaa sen päähän', () => {
    const crown = DEV_ITEMS.find((item) => item.slot === 'head');
    expect(crown?.id).toBe('dev-crown');
    expect(bestGear('head')?.id).toBe('dev-crown');
    if (!crown) throw new Error('Dev-kruunu puuttuu');
    expect(gearLook(crown)).toMatchObject({ slot: 'head', shape: 'crown' });
  });

  it('vanha tallennus ilman kypäräpaikkaa latautuu, ja kypärä tallentuu', () => {
    const state = createNewGame();
    state.equipped.hand = 'club';
    const raw = JSON.parse(encodeSave(state, meta)) as { state: Record<string, unknown> };
    raw.state['equipped'] = { hand: 'club' };
    expect(decodeSave(JSON.stringify(raw))?.state.equipped).toEqual({ hand: 'club' });
    state.equipped.head = 'dragon-helmet';
    expect(decodeSave(encodeSave(state, meta))?.state.equipped.head).toBe('dragon-helmet');
  });

  it('kypärä ei kelpaa muuhun paikkaan eikä muu varuste kypäräpaikkaan', () => {
    const raw = JSON.parse(encodeSave(createNewGame(), meta)) as { state: Record<string, unknown> };
    raw.state['equipped'] = { head: 'club', hand: 'leather-cap' };
    expect(decodeSave(JSON.stringify(raw))?.state.equipped).toEqual({});
  });
});

describe('kypärä sankarin päässä', () => {
  it('kuviot ovat 16 pikseliä leveitä ja mahtuvat pään yläosaan', () => {
    for (const [name, shape] of Object.entries(HELMET_SHAPES)) {
      expect(shape.top + shape.rows.length, name).toBeLessThanOrEqual(7);
      for (const row of shape.rows) {
        expect(row, name).toMatch(/^[.HEX]{16}$/);
      }
    }
  });

  it('jokaisella hiustyylillä kypärä peittää hiusten latvan, ja silmät näkyvät', () => {
    for (const helmet of helmets) {
      for (const hero of hairStyles) {
        const rows = dressHero(hero, { head: helmet.id }).rows;
        const label = `${helmet.id} ${hero.id}`;
        expect(rows[0]?.replace(/[HE]/g, ''), label).toMatch(/^\.+$/);
        expect(rows[4]?.match(/e/g), label).toHaveLength(2);
        expect(rows[3]?.slice(13), label).not.toMatch(/c/);
      }
    }
  });

  it('kypärä piirretään hiusten päälle mutta aseen alle', () => {
    const hero = heroSprite(DEFAULT_LOOK, 'yellow');
    const dressed = dressHero(hero, { head: 'horned-helmet', hand: 'fire-staff' });
    expect(dressed.rows[1]?.[13]).toBe('W');
    expect(dressed.rows[1]?.slice(5, 11)).toBe('HHHHHH');
    expect(dressed.palette['H']).toBe('#8a8f99');
  });
});
