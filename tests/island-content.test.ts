import { describe, expect, it } from 'vitest';
import { ENEMIES, ITEMS, QUESTS } from '../src/data';
import { FINAL_BOSS } from '../src/data/boss';
import { CAVE } from '../src/data/cave';
import { DEV_GEAR_IDS } from '../src/data/dev-items';
import { FISHING } from '../src/data/fishing';
import { LIKE_SWORD_ID } from '../src/data/idea-items';
import { MARKET } from '../src/data/market';
import { MERCHANT } from '../src/data/merchant';

// Saaren hirviöiden ja varusteiden sisältötestit.

/** Saaren uudet hirviöt: jokainen pudottaa jonkin varusteen. */
const ISLAND_MONSTERS = ['crab', 'mud', 'wisp', 'giant', 'lizard', 'dragon'];

/** Kuvaus mahtuu repun alareunaan LAITA KÄYTTÖÖN -napin viereen. */
const MAX_DESCRIPTION_LENGTH = 45;

const gearIds = new Set(ITEMS.filter((item) => item.kind === 'gear').map((item) => item.id));
const dropped = new Set(ENEMIES.flatMap((enemy) => enemy.drops ?? []).map((drop) => drop.item));
/** Jussi Ketolan tehtävien palkinnot (data/quests.ts). */
const rewarded = new Set(QUESTS.flatMap((quest) => quest.reward.items).map((stack) => stack.id));
/** Kulkevan kauppiaan tavarat (data/merchant.ts). */
const sold = new Set(MERCHANT.stock);
/** Kalastuksen saaliit (data/fishing.ts). */
const fished = new Set(
  FISHING.baits.flatMap((bait) =>
    bait.catches.flatMap((entry) => (entry.kind === 'item' ? [entry.item] : [])),
  ),
);

/** Markkinapäivien kojujen tavarat (data/market.ts). */
const fromMarket = new Set(MARKET.stalls.flatMap((stall) => stall.stock));

/** Peikkokuninkaan luolan kivestä vedettävä miekka (data/cave.ts). */
const fromCave = new Set([CAVE.sword]);
/** Ideaviestien palkinto parhaan idean tekijälle (logic/like-reward.ts). */
const fromIdeas = new Set([LIKE_SWORD_ID]);

/** Dev-varusteet saa vain alkuruudun salaisesta burgerista (data/dev-items.ts). */
const fromBurger = new Set(DEV_GEAR_IDS);

describe('saaren hirviöt ja varusteet', () => {
  it.each(ISLAND_MONSTERS)('%s pudottaa varusteen', (id) => {
    const enemy = ENEMIES.find((e) => e.id === id);
    expect(enemy?.drops?.some((drop) => gearIds.has(drop.item))).toBe(true);
  });

  it('jokaisen varusteen voi saada viholliselta, palkintona, kauppiaalta, markkinoilta, kalastamalla, luolasta, burgerista tai ideoista', () => {
    const sources = [dropped, rewarded, sold, fromMarket, fished, fromCave, fromBurger, fromIdeas];
    for (const id of gearIds) {
      expect(
        sources.some((source) => source.has(id)),
        id,
      ).toBe(true);
    }
  });

  it('dev-varusteita saa vain burgerista', () => {
    for (const id of fromBurger) {
      const elsewhere = [dropped, rewarded, sold, fromMarket, fished, fromCave, fromIdeas].some(
        (source) => source.has(id),
      );
      expect(elsewhere, id).toBe(false);
    }
  });

  it('esineiden kuvaukset mahtuvat repun riville', () => {
    for (const item of ITEMS) {
      expect(item.description.length, item.id).toBeLessThanOrEqual(MAX_DESCRIPTION_LENGTH);
    }
  });

  it('vahvempi vihollinen antaa enemmän kokemusta', () => {
    const power = (e: (typeof ENEMIES)[number]) => e.stats.maxHp * e.stats.attack;
    const sorted = ENEMIES.filter((e) => e.id !== FINAL_BOSS.enemy).sort(
      (a, b) => power(a) - power(b),
    );
    sorted.forEach((enemy, i) => {
      const weaker = sorted[i - 1];
      if (weaker) {
        expect(enemy.xp, `${weaker.id} → ${enemy.id}`).toBeGreaterThanOrEqual(weaker.xp);
      }
    });
  });
});
