import type { GearItemDef } from './types';

// Kypärät (varustepaikka 'head', repussa ylin rivi). Kypärä antaa puolustusta ja elämää,
// kuten muutkin panssarit, mutta vähemmän kuin vartalon haarniska. Enintään kolme lisäystä,
// jotta lisäysten rivi mahtuu repun alareunaan toimintonapin viereen.
// Kolme kypärää myy kulkeva kauppias Kaapo (data/merchant.ts), loput pudottavat viholliset
// (data/enemies.ts, data/isle-enemies.ts). Voimakkain kypärä on Dev-kruunu (data/dev-items.ts),
// jota saa vain salaisesta burgerista.
// Ulkonäkö sankarin päässä: data/gear-looks.ts, kuvat: data/sprites-helmets.ts.
// Englanniksi: i18n/en-content.ts.

export const HELMET_ITEMS: readonly GearItemDef[] = [
  {
    // Halvin kypärä alkupeliin (Kaapo).
    id: 'leather-cap',
    name: 'Nahkalakki',
    description: 'Pehmeä nahkalakki. Parempi kuin ei mitään!',
    kind: 'gear',
    sprite: 'leather-cap',
    price: 35,
    slot: 'head',
    bonus: { defense: 1, maxHp: 4 },
  },
  {
    // Kaapo.
    id: 'iron-helmet',
    name: 'Rautakypärä',
    description: 'Pyöreä rautakypärä poskisuojilla.',
    kind: 'gear',
    sprite: 'iron-helmet',
    price: 110,
    slot: 'head',
    bonus: { defense: 2, maxHp: 8 },
  },
  {
    // Tunturipeikon pudotus.
    id: 'horned-helmet',
    name: 'Sarvikypärä',
    description: 'Peikon sarvikypärä. Puskee ja suojaa!',
    kind: 'gear',
    sprite: 'horned-helmet',
    price: 150,
    slot: 'head',
    bonus: { defense: 3, maxHp: 12 },
  },
  {
    // Kaapon kallein kypärä, sopii Teräshaarniskan pariksi.
    id: 'steel-helmet',
    name: 'Teräskypärä',
    description: 'Kiiltävä teräskypärä sinisellä töyhdöllä.',
    kind: 'gear',
    sprite: 'steel-helmet',
    price: 1000,
    slot: 'head',
    bonus: { defense: 5, maxHp: 20 },
  },
  {
    // Lohikäärmeen pudotus: saaren paras kypärä.
    id: 'dragon-helmet',
    name: 'Lohikäärmekypärä',
    description: 'Punainen kypärä lohikäärmeen sarvista!',
    kind: 'gear',
    sprite: 'dragon-helmet',
    price: 2000,
    slot: 'head',
    bonus: { defense: 7, maxHp: 30, critPercent: 4 },
  },
  {
    // Jäägolemin pudotus pienillä saarilla: paras kypärä Dev-kruunun jälkeen.
    id: 'frost-helmet',
    name: 'Jääkypärä',
    description: 'Ikuista jäätä. Kylmä, mutta kestävä!',
    kind: 'gear',
    sprite: 'frost-helmet',
    price: 4500,
    slot: 'head',
    bonus: { defense: 10, maxHp: 45, critPercent: 5 },
  },
];
