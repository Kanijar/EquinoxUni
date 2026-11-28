import { findBait } from './fishing-gear';
import { ITEMS, MAP_ENEMIES, TOWNS, WORLD } from '../data';
import { FINAL_BOSS } from '../data/boss';
import { GEAR_SLOTS } from '../data/items';
import { PLAYER } from '../data/player';
import type { EyeColor } from '../data/types';
import { SKILLS } from '../data/skills';
import { readCount } from './coins';
import { findGear, type Equipped } from './equipment';
import { readLook } from './hero-look';
import { cleanHeroName } from './hero-name';
import { isHeroId, newHeroId } from './leaderboard';
import { playerStats, type GameState } from './game-state';
import { readMarketMs } from './market';
import { readMerchantMs } from './merchant-route';
import { mapEnemyRespawnMs, type RespawnTimer } from './respawn';
import { readIsles } from './sailing';
import { readQuests } from './save-quests';
import { noSkillPoints, type SkillPoints } from './skill-points';
import type { Vec2 } from './vector';
import { readStairSteps } from './volcano-stairs';

// Tarkistaa tallennuksesta luetun pelin tilan. Selaimen tietoja voi muokata
// käsin tai ne voivat olla vanhasta pelin versiosta, joten mitään ei oleteta.
// Tuntemattomat esineet ja viholliset jätetään pois, puuttuvat kyvyt ovat 0
// ja puuttuvat varusteet tyhjiä. Vanhassa tallennuksessa ei ole nimeä eikä ulkonäköä:
// silloin sankari on oletusnimellä ja -näköinen, joten SAVE_VERSIONia ei tarvinnut nostaa.
// Samoin puuttuvat kolikot ja ostetut kykypisteet ovat 0 ja kauppias kierroksensa alussa,
// tulivuoren rappusista ei ole noussut yhtään askelmaa, sankari ei ole veneessä eikä ole
// löytänyt yhtään pientä saarta.

type RawRecord = Record<string, unknown>;

export function isRecord(value: unknown): value is RawRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0;
}

function readSkills(value: unknown): SkillPoints | null {
  if (!isRecord(value)) {
    return null;
  }
  const skills = noSkillPoints();
  for (const skill of SKILLS) {
    const points = value[skill.id] ?? 0;
    if (!isCount(points)) {
      return null;
    }
    skills[skill.id] = points;
  }
  return skills;
}

function readInventory(value: unknown): Record<string, number> | null {
  if (!isRecord(value)) {
    return null;
  }
  const inventory: Record<string, number> = {};
  for (const item of ITEMS) {
    const count = value[item.id];
    if (isCount(count) && count > 0) {
      inventory[item.id] = count;
    }
  }
  return inventory;
}

/**
 * Käytössä olevat varusteet. Puuttuva (vanha tallennus) = ei varusteita. Tuntematon esine
 * tai varuste väärässä paikassa jätetään pois.
 */
function readEquipped(value: unknown): Equipped {
  const equipped: Equipped = {};
  if (!isRecord(value)) {
    return equipped;
  }
  for (const slot of GEAR_SLOTS) {
    const id = value[slot];
    if (typeof id === 'string' && findGear(id)?.slot === slot) {
      equipped[slot] = id;
    }
  }
  return equipped;
}

/** Palauttaa undefined, jos sijainti on virheellinen (null on sallittu: aloituspaikkakunta). */
function readPosition(value: unknown): Vec2 | null | undefined {
  if (value === null) {
    return null;
  }
  if (!isRecord(value)) {
    return undefined;
  }
  const { x, y } = value;
  if (typeof x !== 'number' || typeof y !== 'number') {
    return undefined;
  }
  return Number.isFinite(x) && Number.isFinite(y) ? { x, y } : undefined;
}

/** Tuntematon tai puuttuva paikkakunta = aloituspaikkakunta. */
function readLastTown(value: unknown): string {
  return TOWNS.some((town) => town.id === value) ? (value as string) : WORLD.startTown;
}

/** Tuntematon tai puuttuva silmien väri = pelin oletusväri. */
function readEyeColor(value: unknown): EyeColor {
  return typeof value === 'string' && Object.keys(PLAYER.eyeColors).includes(value)
    ? (value as EyeColor)
    : PLAYER.eyeColor;
}

function readDefeated(value: unknown): number[] | null {
  if (!Array.isArray(value)) {
    return null;
  }
  const valid = value
    .filter((index): index is number => isCount(index))
    .filter((index) => index < MAP_ENEMIES.length);
  return [...new Set(valid)];
}

function readRespawnTimer(value: unknown, defeated: readonly number[]): RespawnTimer | null {
  if (!isRecord(value)) {
    return null;
  }
  const { index, msLeft } = value;
  if (typeof index !== 'number' || !defeated.includes(index)) {
    return null;
  }
  if (typeof msLeft !== 'number' || !Number.isFinite(msLeft)) {
    return null;
  }
  // Aika pysyy rajoissa: 0 .. vihollisen palautusaika.
  return { index, msLeft: Math.min(Math.max(0, msLeft), mapEnemyRespawnMs(index)) };
}

/**
 * Palautusajat. Puuttuva lista = tyhjä. Virheelliset rivit ja viholliset, joita ei ole
 * voitettu, jätetään pois; sama vihollinen vain kerran.
 */
function readRespawning(value: unknown, defeated: readonly number[]): RespawnTimer[] | null {
  if (value === undefined) {
    return [];
  }
  if (!Array.isArray(value)) {
    return null;
  }
  const timers: RespawnTimer[] = [];
  for (const entry of value) {
    const timer = readRespawnTimer(entry, defeated);
    if (timer && !timers.some((other) => other.index === timer.index)) {
      timers.push(timer);
    }
  }
  return timers;
}

/** Loppubossin tila. Puuttuva tai virheellinen = alusta (laskuri 0, ei voitettu). */
function readBoss(value: RawRecord): { bossProgress: number; bossDefeated: boolean } {
  const bossDefeated = value['bossDefeated'] === true;
  const raw = value['bossProgress'];
  const progress = isCount(raw) ? Math.min(raw, FINAL_BOSS.unlockCount) : 0;
  return { bossProgress: bossDefeated ? FINAL_BOSS.unlockCount : progress, bossDefeated };
}

/** Valittu syötti (logic/fishing-gear.ts). Puuttuva tai tuntematon = ei valittu. */
function readBait(value: unknown): string | null {
  return typeof value === 'string' && findBait(value) ? value : null;
}

/** Lukee pelin tilan. Palauttaa null, jos tila on rikki. */
export function readGameState(value: unknown): GameState | null {
  if (!isRecord(value) || !isCount(value['hp']) || !isCount(value['xp'])) {
    return null;
  }
  const skills = readSkills(value['skills']);
  const inventory = readInventory(value['inventory']);
  const position = readPosition(value['position']);
  const defeated = readDefeated(value['defeated']);
  const respawning = defeated && readRespawning(value['respawning'], defeated);
  if (!skills || !inventory || position === undefined || !defeated || !respawning) {
    return null;
  }
  const state: GameState = {
    hp: value['hp'],
    xp: value['xp'],
    skills,
    inventory,
    equipped: readEquipped(value['equipped']),
    position,
    lastTown: readLastTown(value['lastTown']),
    defeated,
    respawning,
    name: typeof value['name'] === 'string' ? cleanHeroName(value['name']) : '',
    heroId: isHeroId(value['heroId']) ? value['heroId'] : newHeroId(),
    look: readLook(value['look']),
    eyeColor: readEyeColor(value['eyeColor']),
    ...readBoss(value),
    swordTaken: value['swordTaken'] === true,
    completed: value['completed'] === true,
    quests: readQuests(value['quests']),
    driving: value['driving'] === true,
    coins: readCount(value['coins']),
    bonusSkillPoints: readCount(value['bonusSkillPoints']),
    merchantMs: readMerchantMs(value['merchantMs']),
    marketMs: readMarketMs(value['marketMs']),
    stairSteps: readStairSteps(value['stairSteps']),
    bait: readBait(value['bait']),
    sailing: value['sailing'] === true,
    isles: readIsles(value['isles'], WORLD),
  };
  // Elämä pysyy rajoissa: vähintään 1, enintään maksimielämä.
  state.hp = Math.min(Math.max(1, state.hp), playerStats(state).maxHp);
  return state;
}
