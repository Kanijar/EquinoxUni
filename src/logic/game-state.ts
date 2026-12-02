import { MAP_ENEMIES } from '../data/map-enemies';
import { PLAYER } from '../data/player';
import { WORLD } from '../data/world';
import type { EnemyDef, ItemStack, PlayerStats, SkillId } from '../data/types';
import { recoverStolen, type Battle, type Rng } from './battle';
import { recordBossVictory, type BossNews, type BossProgress } from './boss';
import type { CaveProgress } from './cave';
import type { Fighter } from './combat';
import { rollDrops } from './drops';
import { victoryCoins } from './coins';
import { applyGear, ownsItem, type Equipped } from './equipment';
import { newAppearance, type HeroAppearance } from './hero-look';
import { newHeroId, type LeaderboardProgress } from './leaderboard';
import type { FishingProgress } from './fishing-gear';
import type { MarketProgress } from './market';
import type { MerchantProgress } from './merchant-route';
import { levelForXp } from './progression';
import {
  canQuestDrop,
  questProgress,
  questsWanting,
  recordQuestDefeat,
  type QuestLog,
} from './quest-log';
import { respawnDelayMs, startRespawn, type RespawnTimer } from './respawn';
import {
  applySkillPoints,
  getSkill,
  isSkillMaxed,
  noSkillPoints,
  skillPointsEarned,
  skillPointsLeft,
  type SkillPoints,
} from './skill-points';
import type { SailorState } from './sailing';
import type { Vec2 } from './vector';
import { recordStairsVictory, type StairsNews, type StairsProgress } from './volcano-stairs';

// Pelin eteneminen, joka säilyy kartan ja taistelun välillä: sankarin nimi ja ulkonäkö,
// elämä, kokemus, kykypisteet, esineet ja varusteet, sijainti, voitetut viholliset ja niiden paluu
// sekä tehtävät, kolikot, kulkevan kauppiaan paikka, markkinoiden kello (logic/market.ts), tulivuoren rappuset, vene (saaret) ja
// luolan miekka (logic/cave.ts) sekä 10 parhaan listan sankaritunniste (logic/leaderboard.ts).
// Tila tallennetaan selaimeen (logic/save-format.ts). Kun lisäät kentän, lisää se myös
// tallennuksen tarkistukseen (logic/save-validate.ts), jotta vanhat tallennukset latautuvat.

export interface GameState
  extends
    BossProgress,
    CaveProgress,
    HeroAppearance,
    LeaderboardProgress,
    MarketProgress,
    MerchantProgress,
    StairsProgress,
    FishingProgress,
    SailorState {
  hp: number;
  xp: number;
  /** Kuhunkin kykyyn käytetyt kykypisteet. Käyttämättömät: unspentSkillPoints(). */
  readonly skills: SkillPoints;
  /** Repun esineiden määrät tunnisteittain (käytössä olevat varusteet eivät ole täällä). */
  readonly inventory: Record<string, number>;
  /** Käytössä olevat varusteet paikoittain (logic/equipment.ts). */
  readonly equipped: Equipped;
  /** Sijainti kartalla pikseleinä. null = paikkakunnassa lastTown (esim. pelin alussa). */
  position: Vec2 | null;
  /**
   * Viimeisin paikkakunta, jossa pelaaja on käynyt (tunniste, data/towns.ts).
   * Pelin alussa aloituspaikkakunta. Taistelussa kaatunut sankari herää täällä.
   */
  lastTown: string;
  /**
   * Karttavihollisten järjestysnumerot (data/map-enemies.ts), jotka on voitettu ainakin kerran.
   * Kun kaikki on voitettu, peli on läpäisty.
   */
  readonly defeated: number[];
  /** Kartalta poissa olevat voitetut viholliset ja aika niiden paluuseen (logic/respawn.ts). */
  readonly respawning: RespawnTimer[];
  /**
   * Onko läpäisy (jokainen karttavihollinen voitettu ainakin kerran) jo juhlittu
   * voittoruudulla. Peli jatkuu läpäisyn jälkeen, ja voittoruutu näytetään vain kerran.
   */
  completed: boolean;
  /** Tehtäväkirja: otetut ja palautetut tehtävät (logic/quest-log.ts, data/quests.ts). */
  readonly quests: QuestLog;
  /** Onko kulkuneuvo (Bugattin avaimet) päällä kartalla (logic/vehicle.ts). */
  driving: boolean;
  /** Kolikot: saadaan voitoista ja myymällä, käytetään kauppiaalla (logic/shop.ts). */
  coins: number;
  /** Kauppiaalta ostetut kykypisteet (Voimakristalli). Lisätään tasoista saatuihin. */
  bonusSkillPoints: number;
}

/**
 * Uusi peli Valkeakoskelta. startXp antaa kokemusta heti alkuun (esim. alkuruudun
 * salaisuus, logic/menu-secret.ts): taso ja kykypisteet lasketaan kokemuksesta.
 */
export function createNewGame(startXp = 0): GameState {
  const inventory: Record<string, number> = {};
  for (const stack of PLAYER.startItems) {
    inventory[stack.id] = (inventory[stack.id] ?? 0) + stack.count;
  }
  return {
    hp: PLAYER.stats.maxHp,
    xp: Math.max(0, Math.floor(startXp)),
    skills: noSkillPoints(),
    inventory,
    equipped: {},
    position: null,
    lastTown: WORLD.startTown,
    defeated: [],
    respawning: [],
    ...newAppearance(),
    heroId: newHeroId(),
    bossProgress: 0,
    bossDefeated: false,
    swordTaken: false,
    completed: false,
    quests: {},
    driving: false,
    coins: PLAYER.startCoins,
    bonusSkillPoints: 0,
    merchantMs: 0,
    marketMs: 0,
    stairSteps: 0,
    bait: null,
    sailing: false,
    isles: [],
  };
}

/** Karttaviholliset, joita ei ole vielä voitettu kertaakaan. */
export function enemiesToBeat(state: GameState): number {
  return MAP_ENEMIES.length - state.defeated.length;
}

/**
 * Läpäisy: palauttaa true kerran, kun jokainen karttavihollinen on voitettu ainakin kerran
 * (voittoruutu näytetään). Sen jälkeen false, ja peli jatkuu kartalla.
 */
export function celebrateCompletion(state: GameState): boolean {
  if (state.completed || enemiesToBeat(state) > 0) {
    return false;
  }
  state.completed = true;
  return true;
}

/** Merkitsee karttavihollisen voitetuksi: se lähtee kartalta ja palaa palautusajan jälkeen. */
function markDefeated(state: GameState, mapEnemyIndex: number, enemy: EnemyDef): void {
  if (!state.defeated.includes(mapEnemyIndex)) {
    state.defeated.push(mapEnemyIndex);
  }
  startRespawn(state.respawning, mapEnemyIndex, respawnDelayMs(enemy));
}

export function playerLevel(state: GameState): number {
  return levelForXp(state.xp);
}

/** Arvot kykypisteineen mutta ilman varusteita (kyvyn yläraja koskee näitä). */
export function skillStats(state: GameState): PlayerStats {
  return applySkillPoints(PLAYER.stats, state.skills);
}

/** Pelaajan arvot: perusarvot, kykypisteet ja käytössä olevat varusteet. */
export function playerStats(state: GameState): PlayerStats {
  return applyGear(skillStats(state), state.equipped);
}

/** Kykypisteet, joita pelaaja ei ole vielä käyttänyt (tasoista ja kauppiaalta ostetut). */
export function unspentSkillPoints(state: GameState): number {
  return skillPointsLeft(playerLevel(state), state.skills, state.bonusSkillPoints);
}

/** Voiko kykyyn laittaa pisteen: pisteitä on jäljellä eikä kyky ole ylärajallaan. */
export function canSpendSkillPoint(state: GameState, id: SkillId): boolean {
  return unspentSkillPoints(state) > 0 && !isSkillMaxed(getSkill(id), skillStats(state));
}

/**
 * Laittaa yhden kykypisteen kykyyn. Elinvoima nostaa myös nykyistä elämää saman verran.
 * Palauttaa false, jos käyttämättömiä pisteitä ei ole tai kyky on ylärajallaan.
 */
export function spendSkillPoint(state: GameState, id: SkillId): boolean {
  if (!canSpendSkillPoint(state, id)) {
    return false;
  }
  const maxHpBefore = playerStats(state).maxHp;
  state.skills[id] += 1;
  state.hp += playerStats(state).maxHp - maxHpBefore;
  return true;
}

/** Taisteluhahmo pelaajan nykyisillä arvoilla (tarkkuus prosenteista todennäköisyydeksi). */
export function playerFighter(state: GameState): Fighter {
  const { maxHp, attack, defense, critPercent, magic } = playerStats(state);
  const hp = Math.min(state.hp, maxHp);
  return { hp, maxHp, attack, defense, critChance: critPercent / 100, magic };
}

/** Palauttaa elämän täyteen (esim. paikkakunnassa levätessä). */
export function restoreHp(state: GameState): void {
  state.hp = playerStats(state).maxHp;
}

/** Kokemuksen saamisen tulos: nousiko taso ja paljonko kykypisteitä tuli. */
export interface XpGain {
  readonly xp: number;
  /** Pelaajan kokemuspisteet yhteensä lisäyksen jälkeen. */
  readonly totalXp: number;
  readonly leveledUp: boolean;
  readonly level: number;
  /** Tason noususta saadut uudet kykypisteet (0, jos taso ei noussut). */
  readonly skillPoints: number;
}

/** Lisää kokemusta (voitto tai tehtävä). Tason noustessa elämä palautuu täyteen. */
export function gainXp(state: GameState, xp: number): XpGain {
  const before = playerLevel(state);
  state.xp += xp;
  const level = playerLevel(state);
  const leveledUp = level > before;
  if (leveledUp) {
    restoreHp(state);
  }
  const skillPoints = skillPointsEarned(level) - skillPointsEarned(before);
  return { xp, totalXp: state.xp, leveledUp, level, skillPoints };
}

export interface VictoryReward extends XpGain {
  /** Voitosta saadut kolikot (logic/coins.ts). */
  readonly coins: number;
  /** Esineet, jotka vihollinen pudotti (logic/drops.ts). Puuttuu, jos mitään ei pudonnut. */
  readonly drops?: readonly string[];
  /** Bossin eteneminen: peikkolaskuri kasvoi, boss heräsi tai boss voitettiin (logic/boss.ts). */
  readonly boss?: BossNews;
  /** Esineet, jotka vihollinen oli varastanut ja jotka saatiin takaisin. */
  readonly recovered?: readonly ItemStack[];
  /** Tehtävät, jotka edistyivät voitosta tai pudotuksesta (data/quests.ts). */
  readonly quests?: readonly QuestNews[];
  /** Lohikäärmeen voitto nosti laavasta askelman Ossi Ketolan luo (logic/volcano-stairs.ts). */
  readonly stairs?: StairsNews;
}

/** Tehtävän edistyminen voitossa, esim. Limat kuriin 2/3. */
export interface QuestNews {
  /** Tehtävän tunniste (data/quests.ts). */
  readonly quest: string;
  readonly have: number;
  readonly need: number;
}

/** Karttavihollinen tai väijyjä, jonka kanssa taisteltiin. */
export interface Foe {
  readonly enemy: EnemyDef;
  /** Järjestysnumero data/map-enemies.ts:ssä, tai null, kun vihollinen ei ollut kartalla. */
  readonly mapEnemyIndex: number | null;
}

/**
 * Arpoo vihollisen pudotukset ja laittaa ne reppuun. Tehtävän esine putoaa vain, kun
 * tehtävä on kesken (logic/quest-log.ts).
 */
function collectDrops(state: GameState, enemy: EnemyDef, rng: Rng): string[] {
  const owns = (id: string): boolean => ownsItem(state.inventory, state.equipped, id);
  const allowed = (enemy.drops ?? []).filter((drop) =>
    canQuestDrop(state.quests, state.inventory, drop),
  );
  const drops = rollDrops(allowed, owns, rng);
  for (const id of drops) {
    state.inventory[id] = (state.inventory[id] ?? 0) + 1;
  }
  return drops;
}

/**
 * Voitto vihollisesta: kokemus, kolikot, mahdolliset pudotukset ja tason nousu (ja siitä kykypisteet).
 * mapEnemyIndex on null, kun vihollinen ei ollut kartalla (esim. väijytys).
 */
export function grantVictory(
  state: GameState,
  mapEnemyIndex: number | null,
  enemy: EnemyDef,
  rng: Rng = Math.random,
): VictoryReward {
  if (mapEnemyIndex !== null) {
    markDefeated(state, mapEnemyIndex, enemy);
  }
  const drops = collectDrops(state, enemy, rng);
  const boss = recordBossVictory(state, enemy.id);
  const stairs = recordStairsVictory(state, enemy.id);
  const quests = questUpdates(state, enemy.id, drops);
  const coins = victoryCoins(enemy.xp, rng);
  state.coins += coins;
  const reward: VictoryReward = { ...gainXp(state, enemy.xp), coins };
  const withDrops = drops.length > 0 ? { ...reward, drops } : reward;
  const withQuests = quests.length > 0 ? { ...withDrops, quests } : withDrops;
  const withStairs = stairs ? { ...withQuests, stairs } : withQuests;
  return boss ? { ...withStairs, boss } : withStairs;
}

/** Tehtävät, jotka edistyivät: voitetun vihollisen tehtävät ja pudonneita esineitä odottavat. */
function questUpdates(state: GameState, enemyId: string, drops: readonly string[]): QuestNews[] {
  const defeated = recordQuestDefeat(state.quests, enemyId);
  const brought = drops.flatMap((id) => questsWanting(state.quests, id));
  return [...new Set([...defeated, ...brought])].map((quest) => ({
    quest: quest.id,
    ...questProgress(state.quests, state.inventory, quest),
  }));
}

/**
 * Tallentaa taistelun lopputuloksen peliin: elämä talteen ja voitosta palkinto.
 * Voitosta saa takaisin myös varastetut esineet. Palauttaa palkinnon, jos taistelu voitettiin.
 */
export function applyBattleResult(
  state: GameState,
  battle: Battle,
  foe: Foe,
  rng: Rng = Math.random,
): VictoryReward | null {
  state.hp = Math.max(0, battle.player.hp);
  if (battle.outcome !== 'won') {
    return null;
  }
  const reward = grantVictory(state, foe.mapEnemyIndex, foe.enemy, rng);
  const recovered = recoverStolen(battle);
  return recovered.length > 0 ? { ...reward, recovered } : reward;
}
