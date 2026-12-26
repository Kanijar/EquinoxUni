import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH } from '../config/game-config';
import { LIGHTING_VIEW } from '../config/lighting-config';
import { WORLD } from '../data';
import { LIGHTS } from '../data/day-cycle';
import { hexToNumber } from '../logic/color';
import { dayLight } from '../logic/day-cycle';
import type { Vec2 } from '../logic/vector';
import { townTile, type WorldGrid } from '../logic/world-grid';
import { currentSettings } from './game-settings';
import { tileToWorld } from './world-map';

// Vuorokauden valo kartalla (logic/day-cycle.ts): illalla ja yöllä kartan päälle tulee
// sinertävä hämärä, ja kylät, laava ja sankari valaisevat ympäristöään. Asetus "Valaistus":
// täysi = hämärä ja valot, kevyt = vain hämärä, pois = ei mitään (hitaat puhelimet).

interface Light {
  readonly x: number;
  readonly y: number;
  readonly radius: number;
}

/** Pehmeä valopallo: keskeltä läpinäkymätön, reunoilta läpinäkyvä. */
function glowTexture(scene: Phaser.Scene, radius: number): string {
  const key = `light-glow-${radius}`;
  if (scene.textures.exists(key)) {
    return key;
  }
  const canvas = scene.textures.createCanvas(key, radius * 2, radius * 2);
  if (!canvas) {
    throw new Error('Valon kuvan luonti epäonnistui');
  }
  const ctx = canvas.getContext();
  const gradient = ctx.createRadialGradient(radius, radius, 0, radius, radius, radius);
  gradient.addColorStop(0, 'rgba(255,255,255,1)');
  gradient.addColorStop(LIGHTING_VIEW.innerShare, 'rgba(255,255,255,0.85)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, radius * 2, radius * 2);
  canvas.refresh();
  return key;
}

/** Kiinteät valot: kylät ja joka toinen laavaruutu. */
function fixedLights(grid: WorldGrid): Light[] {
  const lights: Light[] = WORLD.towns.map((town) => ({
    ...tileToWorld(townTile(town)),
    radius: LIGHTS.town,
  }));
  grid.cells.forEach((row, y) =>
    row.forEach((terrain, x) => {
      if (terrain === 'lava' && x % LIGHTS.lavaStep === 0 && y % LIGHTS.lavaStep === 0) {
        lights.push({ ...tileToWorld({ x, y }), radius: LIGHTS.lava });
      }
    }),
  );
  return lights;
}

export class DayLight {
  private readonly layer: Phaser.GameObjects.RenderTexture;
  private readonly lights: Light[];
  private nextDrawAt = 0;

  /** Valokerros päivittyy itse joka kuvassa ja seuraa sankaria (follow). */
  constructor(
    private readonly scene: Phaser.Scene,
    grid: WorldGrid,
    follow: Vec2,
  ) {
    this.layer = scene.add
      .renderTexture(0, 0, GAME_WIDTH, GAME_HEIGHT)
      .setOrigin(0, 0)
      .setScrollFactor(0)
      .setDepth(LIGHTING_VIEW.depth)
      .setVisible(false);
    this.lights = fixedLights(grid);
    for (const radius of new Set([LIGHTS.player, LIGHTS.town, LIGHTS.lava])) {
      glowTexture(scene, radius);
    }
    const onUpdate = (time: number): void => this.update({ x: follow.x, y: follow.y }, time);
    scene.events.on(Phaser.Scenes.Events.UPDATE, onUpdate);
    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () =>
      scene.events.off(Phaser.Scenes.Events.UPDATE, onUpdate),
    );
  }

  /** Piirtää hämärän ja valot. player = sankarin paikka kartalla. */
  update(player: Vec2, nowMs: number): void {
    if (nowMs < this.nextDrawAt) {
      return;
    }
    this.nextDrawAt = nowMs + LIGHTING_VIEW.redrawMs;
    const mode = currentSettings().lighting;
    const light = dayLight(Date.now());
    if (mode === 'off' || light.darkness <= 0) {
      this.layer.setVisible(false);
      return;
    }
    this.layer.setVisible(true);
    this.layer.clear();
    this.layer.fill(hexToNumber(light.color), light.darkness);
    if (mode === 'full') {
      this.eraseLights(player);
    }
    this.layer.render();
  }

  private eraseLights(player: Vec2): void {
    const view = this.scene.cameras.main.worldView;
    const visible = (l: Light): boolean =>
      l.x + l.radius > view.x &&
      l.x - l.radius < view.right &&
      l.y + l.radius > view.y &&
      l.y - l.radius < view.bottom;
    const all = [...this.lights, { ...player, radius: LIGHTS.player }];
    for (const l of all.filter(visible)) {
      // Kuva piirtyy keskitettynä annettuun kohtaan.
      this.layer.erase(
        `light-glow-${l.radius}`,
        Math.round(l.x - view.x),
        Math.round(l.y - view.y),
      );
    }
  }
}
