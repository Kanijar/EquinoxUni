import { describe, expect, it } from 'vitest';
import { getTown } from '../src/data';
import { textsFor } from '../src/i18n/text';
import { createNewGame, unspentSkillPoints } from '../src/logic/game-state';
import { restAtTown } from '../src/logic/town-rest';

describe('paikkakunnassa lepääminen', () => {
  it('palauttaa elämän, muistaa paikkakunnan ja kertoo siitä', () => {
    const state = createNewGame();
    state.hp = 1;
    const kuusela = getTown('kuusela');
    const message = restAtTown(state, kuusela);
    expect(state.lastTown).toBe('kuusela');
    expect(state.hp).toBeGreaterThan(1);
    expect(message.startsWith('Lepäsit Kuuselassa.')).toBe(true);
  });

  it('muistuttaa käyttämättömistä kykypisteistä', () => {
    const state = createNewGame();
    state.xp = 1_000;
    const points = unspentSkillPoints(state);
    expect(points).toBeGreaterThan(0);
    const reminder = textsFor('fi').world.skillPointsWaiting(points);
    expect(restAtTown(state, getTown('kuusela'))).toContain(`\n${reminder}`);
  });
});
