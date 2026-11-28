import { getNpc } from '../data';
import type { TownDef } from '../data/types';
import { TEXT } from '../i18n/text';
import { unspentSkillPoints, type GameState } from './game-state';
import { recordQuestVisit } from './quest-log';
import { visitTown } from './town-visits';

// Paikkakuntaan saapuminen kartalla (scenes/world-scene.ts): elämä palautuu ja paikkakunta
// muistetaan (siellä herätään kaatumisen jälkeen). Ilmoitukseen lisätään tehtävät, jotka voi
// nyt palauttaa, ja muistutus käyttämättömistä kykypisteistä.

/** Lepää paikkakunnassa ja palauttaa kartalla näytettävän ilmoituksen. */
export function restAtTown(state: GameState, town: TownDef): string {
  visitTown(state, town.id);
  const points = unspentSkillPoints(state);
  const reminder = points > 0 ? `\n${TEXT.world.skillPointsWaiting(points)}` : '';
  const quests = recordQuestVisit(state.quests, town.id).map(
    (quest) => `\n${TEXT.quests.readyReturn(TEXT.names.quest(quest).title, getNpc(quest.giver))}`,
  );
  return TEXT.world.rest(town) + quests.join('') + reminder;
}
