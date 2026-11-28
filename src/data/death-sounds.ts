import type { SoundDef } from './types';

// Vihollisten kuolinäänet: jokainen hirviö kuolee omalla tavallaan (EnemyDef.deathSound).
// Lima läiskähtää "splurts", susi ulvahtaa "auuu", luuranko kolisee ja jäägolemi särkyy.
// Sävelet soivat peräkkäin. wave: 'noise' on kohinaa (läiske, suhina, rytinä), ja silloin
// freq kertoo kohinan kirkkauden. wobble saa sävelen huojumaan kuin ulvonta.
// Omaa nauhoitettua ääntä voi käyttää tässäkin: lisää rivi file (docs/AANET.md).

export const DEATH_SOUNDS = {
  /** Lima: märkä "splurts" (läiskähdys, plop ja lopun suhahdus). */
  'die-slime': {
    wave: 'sine',
    gain: 0.35,
    notes: [
      { freq: 2600, ms: 110, slideTo: 300, wave: 'noise', gain: 0.5 },
      { freq: 280, ms: 90, slideTo: 70 },
      { freq: 160, ms: 70, slideTo: 340 },
      { freq: 4500, ms: 80, slideTo: 2500, wave: 'noise', gain: 0.2 },
    ],
  },
  /** Metsähiisi: kimeä, vapiseva "iiik!". */
  'die-hiisi': {
    wave: 'square',
    gain: 0.16,
    notes: [
      { freq: 900, ms: 60, slideTo: 1400 },
      { freq: 1300, ms: 260, slideTo: 300, wobble: { hz: 18, depth: 80 } },
    ],
  },
  /** Harmaasusi: pitkä ulvahdus "auuuu". */
  'die-wolf': {
    wave: 'triangle',
    gain: 0.32,
    notes: [
      { freq: 360, ms: 150, slideTo: 700 },
      { freq: 700, ms: 650, slideTo: 540, wobble: { hz: 6, depth: 18 } },
      { freq: 540, ms: 300, slideTo: 260, wave: 'sine', wobble: { hz: 6, depth: 12 } },
    ],
  },
  /** Tunturipeikko: syvä voihkaisu "uuoh" ja raskas tömähdys maahan. */
  'die-troll': {
    wave: 'sawtooth',
    gain: 0.22,
    notes: [
      { freq: 170, ms: 200, slideTo: 110 },
      { freq: 110, ms: 380, slideTo: 50, wobble: { hz: 5, depth: 8 } },
      { freq: 500, ms: 180, slideTo: 50, wave: 'noise', gain: 0.6 },
    ],
  },
  /** Ryöstäjä: "aargh!" ja kaatuminen. */
  'die-robber': {
    wave: 'sawtooth',
    gain: 0.18,
    notes: [
      { freq: 300, ms: 120, slideTo: 380 },
      { freq: 380, ms: 300, slideTo: 140, wobble: { hz: 8, depth: 15 } },
      { freq: 700, ms: 140, slideTo: 80, wave: 'noise', gain: 0.45 },
    ],
  },
  /** Peikkokuningas: valtava viimeinen karjaisu ja maata tärisyttävä romahdus. */
  'die-troll-king': {
    wave: 'sawtooth',
    gain: 0.28,
    notes: [
      { freq: 110, ms: 220, slideTo: 170 },
      { freq: 170, ms: 600, slideTo: 45, wobble: { hz: 4, depth: 14 } },
      { freq: 800, ms: 550, slideTo: 40, wave: 'noise', gain: 0.7 },
    ],
  },
  /** Rantakrapu: kuori rasahtaa ja sakset napsuvat viimeisen kerran. */
  'die-crab': {
    wave: 'square',
    gain: 0.15,
    notes: [
      { freq: 6000, ms: 50, slideTo: 2000, wave: 'noise', gain: 0.5 },
      { freq: 1400, ms: 35 },
      { freq: 6000, ms: 25, wave: 'noise', gain: 0.3 },
      { freq: 1100, ms: 35 },
      { freq: 3000, ms: 150, slideTo: 400, wave: 'noise', gain: 0.4 },
    ],
  },
  /** Liejuhirviö: iso mutainen molskahdus ja kuplat "blubb blubb". */
  'die-mud': {
    wave: 'sine',
    gain: 0.35,
    notes: [
      { freq: 1000, ms: 220, slideTo: 120, wave: 'noise', gain: 0.6 },
      { freq: 120, ms: 70, slideTo: 320 },
      { freq: 150, ms: 70, slideTo: 420 },
      { freq: 100, ms: 220, slideTo: 40 },
    ],
  },
  /** Virvatuli: liekki sammuu "pffsss". */
  'die-wisp': {
    wave: 'sine',
    gain: 0.25,
    notes: [
      { freq: 1500, ms: 120, slideTo: 2200, wobble: { hz: 30, depth: 200 } },
      { freq: 8000, ms: 380, slideTo: 900, wave: 'noise', gain: 0.35 },
    ],
  },
  /** Kalliojätti: kivet rytisevät ja vierivät maahan. */
  'die-giant': {
    wave: 'square',
    gain: 0.2,
    notes: [
      { freq: 1500, ms: 260, slideTo: 100, wave: 'noise', gain: 0.6 },
      { freq: 70, ms: 200, slideTo: 40 },
      { freq: 900, ms: 350, slideTo: 60, wave: 'noise', gain: 0.55 },
    ],
  },
  /** Tulilisko: sähisee ja tuli sammuu tsihisten. */
  'die-lizard': {
    wave: 'sawtooth',
    gain: 0.16,
    notes: [
      { freq: 7000, ms: 260, slideTo: 3000, wave: 'noise', gain: 0.35 },
      { freq: 420, ms: 220, slideTo: 120 },
      { freq: 5000, ms: 250, slideTo: 1500, wave: 'noise', gain: 0.25 },
    ],
  },
  /** Lohikäärme: pitkä mahtava karjaisu ja raskas kaatuminen. */
  'die-dragon': {
    wave: 'sawtooth',
    gain: 0.26,
    notes: [
      { freq: 200, ms: 220, slideTo: 320 },
      { freq: 320, ms: 750, slideTo: 60, wobble: { hz: 5, depth: 22 } },
      { freq: 700, ms: 550, slideTo: 40, wave: 'noise', gain: 0.7 },
    ],
  },
  /** Hai: viimeinen haukkaus ja iso loiskahdus. */
  'die-shark': {
    wave: 'square',
    gain: 0.2,
    notes: [
      { freq: 300, ms: 60, slideTo: 120 },
      { freq: 3000, ms: 280, slideTo: 300, wave: 'noise', gain: 0.55 },
      { freq: 200, ms: 120, slideTo: 80, wave: 'sine', gain: 0.3 },
    ],
  },
  /** Jättimustekala: märkä "blorp" ja lonkerot litisevät. */
  'die-octopus': {
    wave: 'sine',
    gain: 0.35,
    notes: [
      { freq: 400, ms: 100, slideTo: 120 },
      { freq: 1500, ms: 150, slideTo: 200, wave: 'noise', gain: 0.5 },
      { freq: 300, ms: 100, slideTo: 90 },
      { freq: 200, ms: 160, slideTo: 50 },
    ],
  },
  /** Merirosvo: pärisevä "arrrgh!" ja tömähdys kannelle. */
  'die-pirate': {
    wave: 'sawtooth',
    gain: 0.18,
    notes: [
      { freq: 220, ms: 160, slideTo: 260, wobble: { hz: 28, depth: 25 } },
      { freq: 260, ms: 340, slideTo: 110, wobble: { hz: 28, depth: 20 } },
      { freq: 700, ms: 140, slideTo: 80, wave: 'noise', gain: 0.45 },
    ],
  },
  /** Viidakkokäärme: pitkä sihahdus "sssss". */
  'die-snake': {
    wave: 'noise',
    gain: 0.3,
    notes: [
      { freq: 9000, ms: 420, slideTo: 5000 },
      { freq: 5000, ms: 260, slideTo: 1800, gain: 0.2 },
    ],
  },
  /** Luurankosoturi: luut kolisevat kasaan. */
  'die-skeleton': {
    wave: 'square',
    gain: 0.14,
    notes: [
      { freq: 1800, ms: 30 },
      { freq: 5000, ms: 30, wave: 'noise', gain: 0.3 },
      { freq: 1300, ms: 30 },
      { freq: 2100, ms: 30 },
      { freq: 5000, ms: 40, wave: 'noise', gain: 0.3 },
      { freq: 900, ms: 30 },
      { freq: 1500, ms: 30 },
      { freq: 3500, ms: 160, slideTo: 600, wave: 'noise', gain: 0.4 },
    ],
  },
  /** Sumuhaamu: huojuva "uuuuu", joka katoaa sumuun. */
  'die-ghost': {
    wave: 'sine',
    gain: 0.3,
    notes: [
      { freq: 500, ms: 320, slideTo: 720, wobble: { hz: 5, depth: 40 } },
      { freq: 720, ms: 700, slideTo: 180, wobble: { hz: 5, depth: 40 } },
    ],
  },
  /** Jäägolemi: jää särkyy helisten palasiksi. */
  'die-ice-golem': {
    wave: 'triangle',
    gain: 0.25,
    ring: true,
    notes: [
      { freq: 9000, ms: 70, slideTo: 5000, wave: 'noise', gain: 0.5 },
      { freq: 2600, ms: 70 },
      { freq: 3100, ms: 70 },
      { freq: 2200, ms: 90 },
      { freq: 6000, ms: 300, slideTo: 1200, wave: 'noise', gain: 0.4 },
    ],
  },
  /** Kristallihämähäkki: kirkaisu ja kristallit kilisevät. */
  'die-spider': {
    wave: 'square',
    gain: 0.12,
    notes: [
      { freq: 2500, ms: 80, slideTo: 3400, wobble: { hz: 35, depth: 250 } },
      { freq: 3000, ms: 200, slideTo: 800, wave: 'sawtooth' },
      { freq: 2800, ms: 90, wave: 'triangle', gain: 0.25 },
      { freq: 3500, ms: 140, wave: 'triangle', gain: 0.2 },
    ],
  },
  /** Ukkoslintu: kirkuna ja jyrisevä ukkosen jylinä. */
  'die-thunderbird': {
    wave: 'sawtooth',
    gain: 0.16,
    notes: [
      { freq: 1800, ms: 120, slideTo: 2400 },
      { freq: 2400, ms: 260, slideTo: 900 },
      { freq: 1200, ms: 650, slideTo: 50, wave: 'noise', gain: 0.7 },
    ],
  },
  /** Merikäärme: sihisevä karjaisu ja valtava loiskahdus mereen. */
  'die-sea-serpent': {
    wave: 'sawtooth',
    gain: 0.24,
    notes: [
      { freq: 150, ms: 220, slideTo: 230 },
      { freq: 230, ms: 600, slideTo: 60, wobble: { hz: 6, depth: 15 } },
      { freq: 3000, ms: 500, slideTo: 200, wave: 'noise', gain: 0.65 },
    ],
  },
} as const satisfies Record<string, SoundDef>;
