import { describe, expect, it } from 'vitest';
import { getItem, getSprite, ITEMS, NPCS, WORLD } from '../src/data';
import { BOAT_SHOP } from '../src/data/boat-shop';
import { CAVE, WITCH } from '../src/data/cave';
import { DEV_ITEMS } from '../src/data/dev-items';
import { HOUSE } from '../src/data/house';
import { MARKET } from '../src/data/market';
import { MARKET_ITEM_IDS, MARKET_ITEMS } from '../src/data/market-items';
import { MERCHANT } from '../src/data/merchant';
import { boothSprite } from '../src/data/sprites-market';
import type { GearStat } from '../src/data/types';
import { textsFor } from '../src/i18n/text';
import { createNewGame } from '../src/logic/game-state';
import { atHouseDoor } from '../src/logic/house';
import {
  advanceMarket,
  atMarket,
  findStall,
  isMarketStall,
  marketChange,
  marketCycleMs,
  marketStatus,
  readMarketMs,
} from '../src/logic/market';
import { minimapMarkers } from '../src/logic/minimap';
import { minXpForLevel } from '../src/logic/progression';
import { decodeSave, encodeSave } from '../src/logic/save-format';
import { buyBlock, buyItem, shopEntries } from '../src/logic/shop';
import { buildWorldGrid, isWalkable, townAt } from '../src/logic/world-grid';
import { reachableFrom, tileKey } from './walk-reach';

// Markkinapäivät: kaikki hahmot paitsi Ossi Ketola myyvät Markkinatorilla uusia tavaroita.

const meta = { savedAt: 1_700_000_000_000, place: 'Markkinatori' };
const stockIds = MARKET.stalls.flatMap((stall) => stall.stock);

describe('markkinoiden myyjät', () => {
  it('kaikki tehtävänantajat paitsi Ossi Ketola ovat markkinoilla', () => {
    const sprites = MARKET.stalls.map((stall) => stall.sprite);
    for (const npc of NPCS.filter((entry) => entry.id !== 'ossi')) {
      expect(sprites, npc.name).toContain(npc.sprite);
    }
    const ossi = NPCS.find((npc) => npc.id === 'ossi');
    expect(sprites).not.toContain(ossi?.sprite);
    expect(MARKET.stalls.map((stall) => stall.name)).not.toContain(ossi?.name);
  });

  it('myös kauppias Kaapo, venekauppias Veikko ja Noita tulevat markkinoille', () => {
    const sprites = MARKET.stalls.map((stall) => stall.sprite);
    for (const keeper of [MERCHANT, BOAT_SHOP, WITCH, CAVE.witch]) {
      expect(sprites, keeper.name).toContain(keeper.sprite);
    }
  });

  it('jokaisella kojulla on oma tunniste, oma tervehdys molemmilla kielillä ja kuvat', () => {
    const ids = MARKET.stalls.map((stall) => stall.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const stall of MARKET.stalls) {
      expect(findStall(stall.id)).toBe(stall);
      expect(isMarketStall(stall)).toBe(true);
      expect(textsFor('fi').market.stallGreet[stall.id], stall.id).toBeTruthy();
      expect(textsFor('en').market.stallGreet[stall.id], stall.id).toBeTruthy();
      expect(getSprite(stall.sprite).id).toBe(stall.sprite);
      expect(getSprite(boothSprite(stall, true)).rows.length).toBeGreaterThan(0);
      expect(getSprite(boothSprite(stall, false)).rows.length).toBeGreaterThan(0);
      expect(stall.awning).toMatch(/^#[0-9a-f]{6}$/);
    }
    expect(isMarketStall(MERCHANT)).toBe(false);
  });
});

describe('markkinoiden tavarat', () => {
  it('jokainen myyjä myy omia uusia tavaroitaan: herkun tai juoman, aseen ja varusteen', () => {
    expect(new Set(stockIds).size).toBe(stockIds.length);
    expect([...stockIds].sort()).toEqual([...MARKET_ITEM_IDS].sort());
    for (const stall of MARKET.stalls) {
      const items = stall.stock.map(getItem);
      expect(
        items.some((item) => ['heal', 'food'].includes(item.kind)),
        stall.id,
      ).toBe(true);
      expect(
        items.some((item) => item.kind === 'gear'),
        stall.id,
      ).toBe(true);
    }
  });

  it('tavarat ovat uusia: niitä ei myy kukaan muu', () => {
    const elsewhere = [...MERCHANT.stock, ...BOAT_SHOP.stock, ...WITCH.stock];
    for (const id of stockIds) {
      expect(elsewhere, id).not.toContain(id);
    }
  });

  it('jokaisella tavaralla on hinta, kuva ja englanninkielinen nimi', () => {
    for (const item of MARKET_ITEMS) {
      expect(ITEMS).toContain(item);
      expect(item.price ?? 0, item.id).toBeGreaterThan(0);
      expect(getSprite(item.sprite).id).toBe(item.sprite);
      expect(textsFor('en').names.item(item), item.id).not.toBe(item.name);
    }
  });

  it('mikään markkinatavara ei ole yhtä hyvä kuin dev-varusteet', () => {
    for (const item of MARKET_ITEMS) {
      if (item.kind !== 'gear') {
        continue;
      }
      const dev = DEV_ITEMS.find((entry) => entry.slot === item.slot);
      for (const [stat, value] of Object.entries(item.bonus)) {
        expect(dev?.bonus[stat as GearStat] ?? 0, `${item.id} ${stat}`).toBeGreaterThan(value);
      }
    }
  });

  it('mikään markkina-ase ei ylitä Excaliburia', () => {
    const excalibur = getItem(CAVE.sword);
    const best = excalibur.kind === 'gear' ? excalibur.bonus : {};
    for (const item of MARKET_ITEMS) {
      if (item.kind === 'gear' && item.slot === 'hand') {
        expect(item.bonus.attack ?? 0, item.id).toBeLessThan(best.attack ?? 0);
      }
    }
  });

  it('saarten myyjien tavarat vaativat tason: kauppa kertoo sen', () => {
    const state = createNewGame();
    state.coins = 1_000_000;
    expect(buyBlock(state, 'thunder-hammer')).toBe('level');
    expect(buyBlock(state, 'blueberry-pie')).toBeNull();
    const strong = createNewGame(minXpForLevel(92));
    strong.coins = 10_000;
    expect(buyItem(strong, 'thunder-hammer')).toBe(true);
    expect(strong.inventory['thunder-hammer']).toBe(1);
    expect(buyBlock(strong, 'thunder-hammer')).toBe('owned');
  });

  it('kojun kaupan ostopuolella näkyvät kojun tavarat', () => {
    const [first] = MARKET.stalls;
    const entries = shopEntries(createNewGame(), 'buy', first);
    expect(entries.map((entry) => entry.item.id)).toEqual(first?.stock);
  });
});

describe('markkinapäivät', () => {
  const cycle = MARKET.openMs + MARKET.closedMs;

  it('uusi peli alkaa markkinapäivästä', () => {
    const state = createNewGame();
    expect(state.marketMs).toBe(0);
    expect(marketStatus(state.marketMs)).toEqual({ open: true, leftMs: MARKET.openMs });
  });

  it('markkinat ovat ensin auki, sitten kiinni, ja sitten taas auki', () => {
    expect(marketCycleMs()).toBe(cycle);
    expect(marketStatus(MARKET.openMs - 1).open).toBe(true);
    expect(marketStatus(MARKET.openMs)).toEqual({ open: false, leftMs: MARKET.closedMs });
    expect(marketStatus(cycle - 1000)).toEqual({ open: false, leftMs: 1000 });
    expect(marketStatus(cycle).open).toBe(true);
  });

  it('kello käy eteenpäin ja palaa kierroksen alkuun', () => {
    expect(advanceMarket(0, 1000)).toBe(1000);
    expect(advanceMarket(cycle - 500, 1000)).toBe(500);
    expect(advanceMarket(1000, -50)).toBe(1000);
  });

  it('markkinapäivän alku ja loppu huomataan', () => {
    expect(marketChange(MARKET.openMs - 10, MARKET.openMs + 10)).toBe('closed');
    expect(marketChange(cycle - 10, advanceMarket(cycle - 10, 20))).toBe('opened');
    expect(marketChange(100, 200)).toBeNull();
  });

  it('markkinakello tallentuu, ja vanha tallennus alkaa markkinapäivästä', () => {
    const state = createNewGame();
    state.marketMs = 123_456;
    expect(decodeSave(encodeSave(state, meta))?.state.marketMs).toBe(123_456);
    const raw = JSON.parse(encodeSave(state, meta)) as { state: Record<string, unknown> };
    delete raw.state['marketMs'];
    expect(decodeSave(JSON.stringify(raw))?.state.marketMs).toBe(0);
    expect(readMarketMs(-5)).toBe(0);
    expect(readMarketMs('kissa')).toBe(0);
    expect(readMarketMs(cycle + 7)).toBe(7);
  });
});

describe('Markkinatori kartalla', () => {
  const grid = buildWorldGrid(WORLD);
  const home = WORLD.towns.find((town) => town.id === 'kotiranta');

  it('tori on Kotirannan lähellä maalla, ja sinne pääsee kävellen', () => {
    expect(isWalkable(grid, MARKET)).toBe(true);
    expect(Math.abs((home?.x ?? 0) - MARKET.x)).toBeLessThanOrEqual(10);
    expect(Math.abs((home?.y ?? 0) - MARKET.y)).toBeLessThanOrEqual(10);
    const reach = reachableFrom(grid, { x: home?.x ?? 0, y: home?.y ?? 0 });
    expect(reach.has(tileKey(MARKET))).toBe(true);
  });

  it('torilla ei ole paikkakuntaa eikä sankarin talon ovea (napit eivät mene päällekkäin)', () => {
    for (let dy = -MARKET.reachY; dy <= MARKET.reachY; dy += 1) {
      for (let dx = -MARKET.reachX; dx <= MARKET.reachX; dx += 1) {
        const tile = { x: MARKET.x + dx, y: MARKET.y + dy };
        expect(atMarket(tile)).toBe(true);
        expect(townAt(WORLD, tile), tileKey(tile)).toBeUndefined();
        expect(atHouseDoor(tile), tileKey(tile)).toBe(false);
      }
    }
    expect(atMarket({ x: MARKET.x + MARKET.reachX + 1, y: MARKET.y })).toBe(false);
    expect(atMarket(HOUSE)).toBe(false);
  });

  it('tori näkyy minikartalla', () => {
    const markers = minimapMarkers(createNewGame(), WORLD);
    expect(markers.some((marker) => marker.kind === 'market')).toBe(true);
  });
});
