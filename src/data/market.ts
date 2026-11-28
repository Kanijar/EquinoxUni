import { BOAT_SHOP } from './boat-shop';
import { WITCH } from './cave';
import { MERCHANT } from './merchant';
import { NPCS } from './npcs';
import type { MarketDef, MarketStallDef } from './types';

// Markkinapäivät (Väinön toive): Markkinatorilla Kotirannan koillispuolella kaikki pelin
// hahmot paitsi Ossi Ketola (hän on jumissa kraatterissaan) myyvät kojuissaan uusia ja hienoja
// tavaroita (data/market-items.ts). Markkinat ovat auki viisi minuuttia ja kiinni kolme
// minuuttia vuorotellen karttapeliaikaa (logic/market.ts). Uusi peli alkaa markkinapäivästä.
// Hahmojen omat kaupat ja tehtävät toimivat yhä tavallisilla paikoillaan.
// Kartalla: systems/market-square.ts, kojujen valinta: scenes/market-scene.ts.
// Uusi koju: lisää rivi stalls-listaan, tavarat data/market-items.ts:ään ja tervehdys
// i18n/fi-market.ts:ään ja en-market.ts:ään (stallGreet, kojun id).

/** Tehtävänantajan nimi ja kuva (data/npcs.ts) kojua varten. */
function npc(id: string): { readonly name: string; readonly sprite: string } {
  const found = NPCS.find((entry) => entry.id === id);
  if (!found) {
    throw new Error(`Tuntematon hahmo markkinoilla: "${id}"`);
  }
  return found;
}

const stall = (
  id: string,
  who: { readonly name: string; readonly sprite: string },
  awning: string,
  stock: readonly string[],
): MarketStallDef => ({ id, name: who.name, sprite: who.sprite, awning, stock });

export const MARKET: MarketDef = {
  // Pellolla kahdeksan ruutua Kotirannasta (80, 96) koilliseen, sankarin talon (83, 95) takana.
  x: 88,
  y: 90,
  reachX: 4,
  reachY: 3,
  openMs: 5 * 60_000,
  closedMs: 3 * 60_000,
  openSound: 'market-fanfare',
  stalls: [
    // Ylärivi: Kotirannan ja pääsaaren hahmot, alkupelin tavaroita.
    stall('market-jussi', npc('jussi'), '#c0392b', [
      'blueberry-pie',
      'pitchfork',
      'horseshoe-charm',
    ]),
    stall('market-kaapo', MERCHANT, '#e0b040', ['market-sausage', 'coin-charm', 'merchant-coat']),
    stall('market-veikko', BOAT_SHOP, '#2e6fd0', [
      'sea-breeze-potion',
      'anchor-hammer',
      'life-vest',
    ]),
    stall('market-witch', WITCH, '#7a3ab0', ['bubble-potion', 'star-wand', 'star-cloak']),
    // Alarivi: pienten saarten hahmot (data/isles.ts), tasoille 50–90.
    stall('market-kalle', npc('kalle'), '#2f9f4a', [
      'coconut-drink',
      'gold-cutlass',
      'parrot-charm',
    ]),
    stall('market-veera', npc('veera'), '#5a5a7a', [
      'ghost-candy',
      'phantom-blade',
      'twilight-veil',
    ]),
    stall('market-pekka', npc('pekka'), '#6ac8f0', ['ice-cream', 'icicle-sword', 'aurora-charm']),
    stall('market-matti', npc('matti'), '#f0d020', [
      'thunder-potion',
      'thunder-hammer',
      'tempest-armor',
    ]),
  ],
};
