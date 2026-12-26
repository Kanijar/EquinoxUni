import Phaser from 'phaser';
import { COLORS, FONT } from '../config/game-config';
import { NPC_MAP_VIEW } from '../config/quest-config';
import { getTown, NPCS } from '../data';
import type { NpcDef } from '../data/types';
import { TEXT } from '../i18n/text';
import type { GameState } from '../logic/game-state';
import { npcMarker } from '../logic/quests';
import type { Vec2 } from '../logic/vector';
import { pointTile, townTile } from '../logic/world-grid';
import { tileToWorld } from './world-map';
import { WALK_FRAMES } from '../data/walk-frames';
import { WalkAnimator } from '../entities/walk-animator';

// Tehtävänantajat kartalla: paikkakunnan talon vieressä (Jussi Ketola) tai omassa paikassaan
// (Ossi Ketola tulivuoren kraatterissa). Pään päällä
// pomppii keltainen ! (uusi tehtävä) tai ? (valmis tehtävä palautettavaksi).
// Hahmoa napauttamalla avautuu tehtävänäkymä (kun pelaaja on samassa paikkakunnassa).

interface NpcMarker {
  readonly npc: NpcDef;
  readonly mark: Phaser.GameObjects.Text;
}

export class NpcMarkers {
  private readonly markers: NpcMarker[];

  constructor(scene: Phaser.Scene, onTap: (npc: NpcDef) => void) {
    this.markers = NPCS.map((npc) => this.place(scene, npc, onTap));
  }

  /** Päivittää merkit pelin tilan mukaan (esim. tehtävän valmistuttua ! vaihtuu ?:ksi). */
  update(state: GameState): void {
    for (const { npc, mark } of this.markers) {
      const kind = npcMarker(state, npc.id);
      mark.setText(kind ? TEXT.quests.markers[kind] : '');
    }
  }

  private place(scene: Phaser.Scene, npc: NpcDef, onTap: (npc: NpcDef) => void): NpcMarker {
    const { offsetX, offsetY, depth, markerOffsetY, markerBobPx, markerBobMs } = NPC_MAP_VIEW;
    const { x, y } = npcPosition(npc, offsetX, offsetY);
    const sprite = scene.add.image(x, y, npc.sprite).setDepth(depth).setInteractive();
    sprite.on(Phaser.Input.Events.GAMEOBJECT_POINTER_UP, () => onTap(npc));
    // Hahmo hengittää paikallaan (entities/walk-animator.ts), kukin omassa tahdissaan.
    const walk = new WalkAnimator(sprite, x + y);
    scene.time.addEvent({
      delay: WALK_FRAMES.idleMs / 2,
      loop: true,
      callback: () => walk.update(false, scene.time.now),
    });
    const mark = scene.add
      .text(x, y + markerOffsetY, '', {
        fontFamily: FONT.family,
        fontSize: FONT.medium,
        color: NPC_MAP_VIEW.markerColor,
      })
      .setOrigin(0.5)
      .setStroke(COLORS.textShadow, NPC_MAP_VIEW.markerStroke)
      .setDepth(depth);
    scene.tweens.add({
      targets: mark,
      y: mark.y - markerBobPx,
      duration: markerBobMs,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
    return { npc, mark };
  }
}

/** Hahmon paikka pikseleinä: oma ruutu, tai paikkakunnan talon vieressä. */
function npcPosition(npc: NpcDef, offsetX: number, offsetY: number): Vec2 {
  if (npc.tile) {
    return tileToWorld(pointTile(npc.tile));
  }
  const town = tileToWorld(townTile(getTown(npc.town ?? '')));
  return { x: town.x + offsetX, y: town.y + offsetY };
}
