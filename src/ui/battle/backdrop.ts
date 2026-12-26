import Phaser from 'phaser';
import {
  BACKDROP_PARALLAX,
  BATTLE_NIGHT,
  BATTLE_STAGE,
  PARTICLE_LIMITS,
} from '../../config/battle-config';
import { GAME_HEIGHT, GAME_WIDTH } from '../../config/game-config';
import { DAY_CYCLE } from '../../data/day-cycle';
import type { BattleBackdropDef, BattleWeatherDef } from '../../data/types';
import { hexToNumber } from '../../logic/color';
import { isDark } from '../../logic/day-cycle';
import { paintBackdrop, type BackdropLayer } from './backdrop-painter';
import { ensurePixelTexture } from './battle-particles';

// Taistelun tausta näkymään: kolme maalattua kerrosta (luodaan kerran ja muistetaan), jotka
// liukuvat alussa paikoilleen eri nopeuksilla, hitaasti liikkuvat pilvet, yöllä tähdet ja
// sää (lumisade, siitepöly tai tulikärpäset).

const BACKDROP_DEPTH = -10;
const CLOUD_DEPTH = -9;
/** Yön sävy pilvien päällä mutta hahmojen takana. */
const NIGHT_DEPTH = -8;
/** Sää näkyy hahmojen edessä mutta nimikylttien, viestien ja nappien takana. */
const WEATHER_DEPTH = 400;
/** Leijuvat hiukkaset pysyvät näyttämöllä, eivät nimikylttien tai nappien päällä. */
const FLOAT_AREA = { top: 60, bottom: 190 };
const FALL_SPEED = { min: 18, max: 34 };
const FLOAT_LIFE_MS = { min: 2600, max: 4200 };

export function drawBattleBackdrop(scene: Phaser.Scene, def: BattleBackdropDef): void {
  const far = addLayer(scene, def, 'far', 0);
  far.setDepth(BACKDROP_DEPTH - 2);
  const hills = addLayer(scene, def, 'hills', BACKDROP_PARALLAX.padPx);
  hills.setDepth(BACKDROP_DEPTH - 1);
  const near = addLayer(scene, def, 'near', BACKDROP_PARALLAX.padPx);
  near.setDepth(BACKDROP_DEPTH);
  slideIn(scene, hills, near);
  addClouds(scene);
  if (isDark(Date.now())) {
    addNight(scene);
  }
  if (def.weather) {
    addWeather(scene, def.weather);
  }
}

/** Yksi taustan kerros. pad = kerros on näin paljon leveämpi molemmilta reunoilta. */
function addLayer(
  scene: Phaser.Scene,
  def: BattleBackdropDef,
  layer: BackdropLayer,
  pad: number,
): Phaser.GameObjects.Image {
  const key = `battle-bg-${def.id}-${layer}`;
  const scale = BATTLE_STAGE.backdropScale;
  if (!scene.textures.exists(key)) {
    const size = {
      width: GAME_WIDTH / scale + pad * 2,
      height: GAME_HEIGHT / scale,
      horizon: BATTLE_STAGE.horizonY / scale,
    };
    const canvas = scene.textures.createCanvas(key, size.width, size.height);
    if (canvas) {
      paintBackdrop(canvas.getContext(), def, size, layer);
      canvas.refresh();
    }
  }
  return scene.add
    .image(-pad * scale, 0, key)
    .setOrigin(0)
    .setScale(scale);
}

/** Taistelun alussa lähemmät kerrokset liukuvat paikoilleen, sitten kukkulat keinuvat. */
function slideIn(
  scene: Phaser.Scene,
  hills: Phaser.GameObjects.Image,
  near: Phaser.GameObjects.Image,
): void {
  const { introMs, introShiftPx, swayPx, swayMs } = BACKDROP_PARALLAX;
  const scale = BATTLE_STAGE.backdropScale;
  const slide = (
    image: Phaser.GameObjects.Image,
    shift: number,
    onComplete = (): void => {},
  ): void => {
    const home = image.x;
    image.setX(home + shift * scale);
    scene.tweens.add({
      targets: image,
      x: home,
      duration: introMs,
      ease: 'Cubic.easeOut',
      onComplete,
    });
  };
  slide(near, introShiftPx.near);
  slide(hills, introShiftPx.hills, () =>
    scene.tweens.add({
      targets: hills,
      x: hills.x - swayPx * scale,
      duration: swayMs / 2,
      ease: 'Sine.easeInOut',
      yoyo: true,
      repeat: -1,
    }),
  );
}

/** Yö: tumma sininen sävy taustan päälle ja tuikkivat tähdet taivaalle. */
function addNight(scene: Phaser.Scene): void {
  const { overlayAlpha, stars, starTop, starBottom, starColors, twinkleMs } = BATTLE_NIGHT;
  scene.add
    .rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, hexToNumber(DAY_CYCLE.nightColor), overlayAlpha)
    .setOrigin(0)
    .setDepth(NIGHT_DEPTH);
  const texture = ensurePixelTexture(scene);
  for (let i = 0; i < stars; i++) {
    const star = scene.add
      .image(Phaser.Math.Between(0, GAME_WIDTH), Phaser.Math.Between(starTop, starBottom), texture)
      .setTint(Phaser.Utils.Array.GetRandom([...starColors]) as number)
      .setDepth(NIGHT_DEPTH + 1);
    scene.tweens.add({
      targets: star,
      alpha: 0.25,
      duration: Phaser.Math.Between(twinkleMs.min, twinkleMs.max),
      yoyo: true,
      repeat: -1,
      delay: Phaser.Math.Between(0, twinkleMs.max),
    });
  }
}

function addClouds(scene: Phaser.Scene): void {
  const { sprite, scale, count, minY, maxY, minMs, maxMs, alpha } = BATTLE_STAGE.clouds;
  for (let i = 0; i < count; i++) {
    const cloud = scene.add
      .image(0, Phaser.Math.Between(minY, maxY), sprite)
      .setScale(scale)
      .setAlpha(alpha)
      .setDepth(CLOUD_DEPTH);
    const margin = cloud.displayWidth;
    const startX = ((i + Math.random() * 0.5) / count) * GAME_WIDTH;
    drift(scene, cloud, startX, { margin, msPerScreen: Phaser.Math.Between(minMs, maxMs) });
  }
}

/** Pilvi liukuu oikealle ja palaa vasemmasta reunasta uudelleen. */
function drift(
  scene: Phaser.Scene,
  cloud: Phaser.GameObjects.Image,
  fromX: number,
  speed: { readonly margin: number; readonly msPerScreen: number },
): void {
  const endX = GAME_WIDTH + speed.margin;
  cloud.setX(fromX);
  scene.tweens.add({
    targets: cloud,
    x: endX,
    duration: ((endX - fromX) / GAME_WIDTH) * speed.msPerScreen,
    onComplete: () => drift(scene, cloud, -speed.margin, speed),
  });
}

/** Lumisade tai leijuvat hiukkaset yhdellä emitterillä. Määrä on rajattu. */
function addWeather(scene: Phaser.Scene, weather: BattleWeatherDef): void {
  const count = Math.min(weather.count, PARTICLE_LIMITS.weather);
  const texture = ensurePixelTexture(scene);
  const tint = { onEmit: () => Phaser.Utils.Array.GetRandom([...weather.colors]) as number };
  if (weather.kind === 'fall') {
    const lifespan = (GAME_HEIGHT / FALL_SPEED.min) * 1000;
    scene.add
      .particles(0, -4, texture, {
        x: { min: 0, max: GAME_WIDTH },
        speedY: FALL_SPEED,
        speedX: { min: -8, max: 8 },
        lifespan,
        frequency: lifespan / count,
        maxAliveParticles: count,
        scale: { min: 0.5, max: 1 },
        tint,
        advance: lifespan,
      })
      .setDepth(WEATHER_DEPTH);
    return;
  }
  const lifespan = FLOAT_LIFE_MS.max;
  scene.add
    .particles(0, 0, texture, {
      x: { min: 0, max: GAME_WIDTH },
      y: { min: FLOAT_AREA.top, max: FLOAT_AREA.bottom },
      speed: { min: 3, max: 10 },
      lifespan: FLOAT_LIFE_MS,
      frequency: lifespan / count,
      maxAliveParticles: count,
      scale: 0.5,
      alpha: { onEmit: () => 0, onUpdate: (_p, _k, t) => Math.sin(t * Math.PI) },
      tint,
      advance: lifespan,
    })
    .setDepth(WEATHER_DEPTH);
}
