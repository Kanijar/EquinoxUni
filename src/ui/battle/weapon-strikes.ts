import type Phaser from 'phaser';
import { STRIKE } from '../../config/strike-config';
import { playSound } from '../../systems/sound-fx';
import type { BattleParticles } from './battle-particles';
import type { FighterSprite } from './fighter-sprite';
import type { HeroWeapon } from './hero-weapon';
import { MagicOrb } from './magic-orb';
import { colorNumber, heavyShake, shockwave, slashArc, speedLines } from './strike-fx';

// Sankarin isku kädessä olevalla aseella (tapa: data/weapon-strikes.ts):
// - slash (miekka): ase nousee pään taakse, syöksy ja iso viiltokaari
// - smash (nuija, vasara, kirves): hyppy, ase korkealle, murskaisu, paineaalto ja pikselisirut
// - thrust (keihäs, atrain): kärki kohti vihollista, pitkä syöksy ja vauhtiviivat
// - magic (sauva): sauva nousee, taikapallo kasvaa sen päähän ja lentää viholliseen
// onImpact kutsutaan osuman hetkellä (vahinkonumero ja elämäpalkki, ui/battle-view.ts).
// Kaikki ajat ovat config/strike-config.ts:ssä.

export interface StrikeContext {
  readonly scene: Phaser.Scene;
  readonly hero: FighterSprite;
  readonly weapon: HeroWeapon;
  readonly target: FighterSprite;
  readonly particles: BattleParticles;
  readonly crit: boolean;
}

export function playStrike(ctx: StrikeContext, onImpact: () => void): void {
  switch (ctx.weapon.art.style) {
    case 'slash':
      return slash(ctx, onImpact);
    case 'smash':
      return smash(ctx, onImpact);
    case 'thrust':
      return thrust(ctx, onImpact);
    case 'magic':
      return magic(ctx, onImpact);
  }
}

/** Sankari ja ase palaavat lepoon iskun jälkeen. */
function recover(ctx: StrikeContext, at: { delay: number; duration: number }): void {
  const { scene, hero, weapon } = ctx;
  scene.tweens.add({
    targets: hero.sprite,
    x: hero.home.x,
    y: hero.home.y,
    ease: 'Quad.easeOut',
    ...at,
  });
  scene.tweens.add({ targets: weapon.pose, angle: 0, lift: 0, ease: 'Quad.easeOut', ...at });
}

function slash(ctx: StrikeContext, onImpact: () => void): void {
  const { scene, hero, weapon, target } = ctx;
  const cfg = STRIKE.slash;
  const hit = cfg.windupMs + cfg.dashMs;
  playSound('swing');
  scene.tweens.add({
    targets: weapon.pose,
    angle: cfg.windupAngle,
    lift: cfg.windupLiftPx,
    duration: cfg.windupMs,
    ease: 'Quad.easeOut',
  });
  scene.tweens.add({ targets: hero.sprite, x: hero.home.x - cfg.leanPx, duration: cfg.windupMs });
  scene.tweens.add({
    targets: hero.sprite,
    x: hero.home.x + cfg.dashPx,
    delay: cfg.windupMs,
    duration: cfg.dashMs,
    ease: 'Quad.easeIn',
  });
  scene.tweens.add({
    targets: weapon.pose,
    angle: cfg.swingAngle,
    lift: 0,
    delay: cfg.windupMs,
    duration: cfg.dashMs,
    ease: 'Cubic.easeIn',
  });
  scene.time.delayedCall(hit, () => {
    playSound('strike-slash');
    slashArc(scene, target.center, { crit: ctx.crit, blade: colorNumber(weapon.art.blade) });
    ctx.particles.burst('slash', target.center.x, target.center.y);
    heavyShake(scene, { ms: cfg.shakeMs, intensity: cfg.shakeIntensity });
    onImpact();
  });
  recover(ctx, { delay: hit + cfg.holdMs, duration: cfg.backMs });
}

function smash(ctx: StrikeContext, onImpact: () => void): void {
  const { scene, hero, weapon, target } = ctx;
  const cfg = STRIKE.smash;
  const hit = cfg.windupMs + cfg.slamMs;
  scene.tweens.add({
    targets: weapon.pose,
    angle: cfg.windupAngle,
    lift: cfg.windupLiftPx,
    duration: cfg.windupMs,
    ease: 'Quad.easeOut',
  });
  scene.tweens.add({
    targets: hero.sprite,
    y: hero.home.y - cfg.hopPx,
    duration: cfg.windupMs,
    ease: 'Quad.easeOut',
  });
  scene.time.delayedCall(cfg.windupMs, () => playSound('swing'));
  scene.tweens.add({
    targets: hero.sprite,
    x: hero.home.x + cfg.dashPx,
    y: hero.home.y,
    delay: cfg.windupMs,
    duration: cfg.slamMs,
    ease: 'Quad.easeIn',
  });
  scene.tweens.add({
    targets: weapon.pose,
    angle: cfg.slamAngle,
    lift: 0,
    delay: cfg.windupMs,
    duration: cfg.slamMs,
    ease: 'Cubic.easeIn',
  });
  scene.time.delayedCall(hit, () => {
    playSound('strike-smash');
    const feet = { x: target.sprite.x, y: target.home.y };
    shockwave(scene, feet);
    ctx.particles.burst('debris', feet.x, feet.y);
    ctx.particles.burst('dust', feet.x, feet.y);
    // Kriittisellä osumalla on oma zoomauksensa (ui/battle/battle-fx.ts critImpact).
    const zoom = ctx.crit ? {} : { zoom: cfg.punchZoom, zoomMs: cfg.punchMs };
    heavyShake(scene, { ms: cfg.shakeMs, intensity: cfg.shakeIntensity, ...zoom });
    onImpact();
  });
  recover(ctx, { delay: hit + cfg.holdMs, duration: cfg.backMs });
}

function thrust(ctx: StrikeContext, onImpact: () => void): void {
  const { scene, hero, weapon, target } = ctx;
  const cfg = STRIKE.thrust;
  const hit = cfg.windupMs + cfg.dashMs;
  scene.tweens.add({
    targets: weapon.pose,
    angle: cfg.aimAngle,
    duration: cfg.windupMs,
    ease: 'Back.easeOut',
  });
  scene.tweens.add({ targets: hero.sprite, x: hero.home.x - cfg.pullPx, duration: cfg.windupMs });
  scene.time.delayedCall(cfg.windupMs, () => {
    playSound('swing');
    speedLines(scene, { from: weapon.tip, to: target.center });
  });
  scene.tweens.add({
    targets: hero.sprite,
    x: hero.home.x + cfg.dashPx,
    delay: cfg.windupMs,
    duration: cfg.dashMs,
    ease: 'Expo.easeIn',
  });
  scene.time.delayedCall(hit, () => {
    playSound('strike-thrust');
    ctx.particles.burst('slash', target.center.x, target.center.y);
    heavyShake(scene, { ms: cfg.shakeMs, intensity: cfg.shakeIntensity });
    onImpact();
  });
  recover(ctx, { delay: hit + cfg.holdMs, duration: cfg.backMs });
}

function magic(ctx: StrikeContext, onImpact: () => void): void {
  const { scene, weapon, target } = ctx;
  const cfg = STRIKE.magic;
  const colors = [colorNumber(weapon.art.blade), colorNumber(weapon.art.accent), 0xffffff];
  scene.tweens.add({
    targets: weapon.pose,
    angle: cfg.aimAngle,
    lift: cfg.liftPx,
    duration: cfg.raiseMs,
    ease: 'Back.easeOut',
  });
  playSound('spell-charge');
  const look = {
    radius: cfg.radius,
    color: colors[0] ?? 0xffffff,
    glowColor: colors[1] ?? 0xffffff,
    coreColor: 0xffffff,
  };
  const orb = new MagicOrb(scene, weapon.tip, look);
  const tipAbove = () => ({ x: weapon.tip.x, y: weapon.tip.y - cfg.radius });
  orb.grow(cfg.raiseMs + cfg.growMs, tipAbove, () => {
    playSound('swing');
    orb.fly({ to: target.center, ms: cfg.flightMs, arcPx: cfg.arcPx }, () => {
      playSound('strike-magic');
      ctx.particles.burst('magic', target.center.x, target.center.y, colors);
      onImpact();
    });
    scene.tweens.add({
      targets: weapon.pose,
      angle: 0,
      lift: 0,
      duration: cfg.backMs,
      ease: 'Quad.easeOut',
    });
  });
}
