import { ISLE_ENEMIES } from './isle-enemies';
import type { EnemyDef } from './types';

// Uusi vihollinen: lisää olio tähän listaan ja sijoita se kartalle (map-enemies.ts).
// Testit tarkistavat, että sprite on olemassa.
// drops: esineet, joita vihollinen voi pudottaa kaatuessaan (chance 0..1, data/items.ts).
// Varustetta, joka pelaajalla jo on, ei pudoteta toista kertaa (logic/drops.ts).
export const ENEMIES: readonly EnemyDef[] = [
  {
    id: 'slime',
    name: 'Lima',
    sprite: 'slime',
    deathSound: 'die-slime',
    stats: { maxHp: 12, attack: 5, defense: 0, speed: 35 },
    aggroRange: 60,
    xp: 6,
  },
  {
    id: 'hiisi',
    name: 'Metsähiisi',
    sprite: 'hiisi',
    deathSound: 'die-hiisi',
    stats: { maxHp: 20, attack: 7, defense: 1, speed: 50 },
    aggroRange: 70,
    xp: 12,
    drops: [{ item: 'potion', chance: 1 }],
  },
  {
    id: 'wolf',
    name: 'Harmaasusi',
    sprite: 'wolf',
    deathSound: 'die-wolf',
    stats: { maxHp: 26, attack: 9, defense: 2, speed: 62 },
    aggroRange: 90,
    xp: 18,
    // Sudenkarvatupsu putoaa vain Jussi Ketolan Sudenkarvaa-tehtävän aikana (data/quests.ts).
    drops: [
      { item: 'tooth-necklace', chance: 0.3 },
      { item: 'wolf-tuft', chance: 0.6, quest: 'wolf-fur' },
    ],
    // Terävät hampaat: susi lyö kriittisen osuman tavallista useammin.
    critChance: 0.12,
  },
  {
    id: 'troll',
    name: 'Tunturipeikko',
    sprite: 'troll',
    deathSound: 'die-troll',
    stats: { maxHp: 45, attack: 13, defense: 4, speed: 40 },
    aggroRange: 70,
    xp: 35,
    // Nuija putoaa usein, jotta peikon voittaminen tuntuu palkitsevalta.
    drops: [
      { item: 'potion', chance: 1 },
      { item: 'club', chance: 0.5 },
      { item: 'horned-helmet', chance: 0.25 },
    ],
    // Peikko on vahva ja antaa paljon kokemusta, joten se palaa hitaammin (2 min).
    respawnMs: 120_000,
  },
  {
    // Ei kulje kartalla, vaan hyökkää väijytyksestä metsässä (data/ambushes.ts).
    id: 'robber',
    name: 'Ryöstäjä',
    sprite: 'robber',
    deathSound: 'die-robber',
    stats: { maxHp: 18, attack: 6, defense: 1, speed: 55 },
    aggroRange: 0,
    xp: 10,
    stealChance: 0.35,
    drops: [
      { item: 'robber-clothes', chance: 0.35 },
      { item: 'knife', chance: 0.35 },
    ],
  },
  {
    // Loppuboss: ei ole kartalla alussa, vaan herää tuntureille, kun tunturipeikkoja on
    // voitettu tarpeeksi (data/boss.ts). Voitettu Peikkokuningas ei palaa.
    id: 'troll-king',
    name: 'Peikkokuningas',
    sprite: 'troll-king',
    deathSound: 'die-troll-king',
    stats: { maxHp: 160, attack: 18, defense: 6, speed: 30 },
    aggroRange: 50,
    xp: 800,
    // Varma pudotus: harvinainen Kuninkaan viitta (saa vain bossilta) ja parannusjuoma.
    drops: [
      { item: 'king-cloak', chance: 1 },
      { item: 'potion', chance: 1 },
    ],
    critChance: 0.1,
    // Tasapaino (simuloitu): järkevillä kykypisteillä voitettavissa noin tasolla 14–15,
    // tulivoimaan panostaneena jo vähän aiemmin. Tunturipeikko on helppo jo tasolla 8.
    // Voimaisku (×3) valmistellaan edellisellä vuorolla (PUOLUSTA puolittaa sen),
    // lumimyrsky ohittaa puolustuksen ja sammuttaa tulipallon liekit.
    moves: { chargeChance: 0.25, chargeMultiplier: 3, specialChance: 0.2, specialPower: 10 },
    backdrop: 'summit',
  },
  // --- Saaren vahvemmat hirviöt ---
  // Viholliset eivät vahvistu pelaajan mukana, joten saaren kaukaisemmat alueet ovat
  // vaikeampia. Tasapaino on simuloitu (kykypisteet jaettu tasaisesti, varusteet päällä):
  // "taso" = millä tasolla hirviö on reilu vastus. Muutamaa tasoa aiemmin se on vaarallinen.
  {
    // Rannoilla. Kova kuori: lyönti tekee vähän vahinkoa, tulipallo ei välitä kuoresta. Taso 5–8.
    id: 'crab',
    name: 'Rantakrapu',
    sprite: 'crab',
    deathSound: 'die-crab',
    stats: { maxHp: 36, attack: 11, defense: 6, speed: 40 },
    aggroRange: 60,
    xp: 22,
    drops: [{ item: 'crab-armor', chance: 0.3 }],
  },
  {
    // Suolla. Hidas mutta sitkeä. Taso 12–16.
    id: 'mud',
    name: 'Liejuhirviö',
    sprite: 'mud',
    deathSound: 'die-mud',
    stats: { maxHp: 110, attack: 24, defense: 10, speed: 32 },
    aggroRange: 60,
    xp: 75,
    drops: [
      { item: 'potion', chance: 1 },
      { item: 'bog-stone', chance: 0.3 },
    ],
  },
  {
    // Suolla. Nopea ja huomaa pelaajan kaukaa, lyö usein kriittisen osuman. Taso 12–16.
    id: 'wisp',
    name: 'Virvatuli',
    sprite: 'wisp',
    deathSound: 'die-wisp',
    stats: { maxHp: 70, attack: 28, defense: 6, speed: 70 },
    aggroRange: 100,
    xp: 70,
    critChance: 0.15,
    drops: [{ item: 'wisp-charm', chance: 0.25 }],
  },
  {
    // Tuntureilla peikkojen seassa. Kivinen ja raskas. Taso 22–26.
    id: 'giant',
    name: 'Kalliojätti',
    sprite: 'giant',
    deathSound: 'die-giant',
    stats: { maxHp: 190, attack: 36, defense: 16, speed: 30 },
    aggroRange: 60,
    xp: 160,
    drops: [
      { item: 'potion', chance: 1 },
      { item: 'stone-hammer', chance: 0.3 },
    ],
    respawnMs: 120_000,
  },
  {
    // Tulivuorella. Taso 30–34.
    id: 'lizard',
    name: 'Tulilisko',
    sprite: 'lizard',
    deathSound: 'die-lizard',
    stats: { maxHp: 240, attack: 46, defense: 21, speed: 55 },
    aggroRange: 80,
    xp: 260,
    critChance: 0.12,
    drops: [
      { item: 'lizard-armor', chance: 0.25 },
      { item: 'potion', chance: 0.5 },
    ],
    respawnMs: 120_000,
  },
  {
    // Tulivuoren kraatterilla. Saaren vahvin hirviö (loppubossin jälkeen): taso 42–50.
    // Valmistelee voimaiskua (×2,5) kuten loppuboss, PUOLUSTA puolittaa sen.
    id: 'dragon',
    name: 'Lohikäärme',
    sprite: 'dragon',
    deathSound: 'die-dragon',
    stats: { maxHp: 480, attack: 57, defense: 25, speed: 45 },
    aggroRange: 90,
    xp: 700,
    critChance: 0.1,
    drops: [
      { item: 'dragon-sword', chance: 0.35 },
      { item: 'dragon-charm', chance: 0.35 },
      { item: 'dragon-helmet', chance: 0.3 },
      { item: 'potion', chance: 1 },
      // Tehtäväesine: putoaa vain, kun Ossi Ketolan tehtävä Lohikäärmeen suomut on kesken.
      { item: 'dragon-scale', chance: 0.5, quest: 'dragon-scales' },
    ],
    moves: { chargeChance: 0.25, chargeMultiplier: 2.5, specialChance: 0, specialPower: 0 },
    respawnMs: 300_000,
  },
  {
    // Ei kulje kartalla: tarttuu joskus onkeen kalastaessa (data/fishing.ts), ja taistelu
    // alkaa rannalla. Vähän rantakrapua vahvempi. Taso 9–12. Vatsasta voi löytyä lohi.
    id: 'shark',
    name: 'Hai',
    sprite: 'shark',
    deathSound: 'die-shark',
    stats: { maxHp: 60, attack: 15, defense: 4, speed: 0 },
    aggroRange: 0,
    xp: 40,
    critChance: 0.1,
    drops: [{ item: 'salmon', chance: 0.5 }],
    backdrop: 'beach',
  },
  {
    // Ei kulje kartalla: tarttuu joskus kiiltävään uistimeen (data/fishing.ts). Kahdeksan
    // lonkeroa lyö kovaa. Taso 18–22. Voi pudottaa kultakalan.
    id: 'octopus',
    name: 'Jättimustekala',
    sprite: 'octopus',
    deathSound: 'die-octopus',
    stats: { maxHp: 150, attack: 30, defense: 10, speed: 0 },
    aggroRange: 0,
    xp: 120,
    drops: [{ item: 'golden-fish', chance: 0.4 }],
    backdrop: 'beach',
  },
  // Pienten saarten viholliset (veneellä): data/isle-enemies.ts.
  ...ISLE_ENEMIES,
];
