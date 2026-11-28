import type Phaser from 'phaser';
import { BATTLE_VIEW } from '../../config/game-config';
import { SPELL_CAST } from '../../config/strike-config';
import type { SpellDef } from '../../data/types';
import { playSound } from '../../systems/sound-fx';
import type { BattleParticles } from './battle-particles';
import type { Point } from './fireball';
import type { FighterSprite } from './fighter-sprite';
import { HeroWeapon, spritePixelToWorld } from './hero-weapon';
import { MagicOrb, type OrbLook } from './magic-orb';
import { playStrike } from './weapon-strikes';
import type { WeaponArt } from '../../logic/weapon-strike';

// Sankarin hyökkäykset taistelussa: lyönti kädessä olevalla aseella (ui/battle/weapon-strikes.ts)
// ja loitsun valmistelu. Loitsiessa sankari nostaa aseensa (tai kätensä), ja loitsu muodostuu
// sen päähän: tulipallo kasvaa sauvan päässä ja lähtee vasta sitten lentoon.

type SpellEffect = SpellDef['effect'];

/** Muodostuvan pallon ulkonäkö loitsun mukaan (samat värit kuin lentävällä loitsulla). */
function orbLook(effect: SpellEffect): OrbLook {
  const { fireball, iceArrow, lightning } = BATTLE_VIEW;
  switch (effect) {
    case 'burn':
      return fireball;
    case 'freeze':
      return {
        radius: iceArrow.width,
        color: iceArrow.color,
        glowColor: iceArrow.color,
        coreColor: iceArrow.coreColor,
      };
    case 'bolt':
    case 'heal':
      return {
        radius: lightning.width + 1,
        color: lightning.color,
        glowColor: lightning.glowColor,
        coreColor: 0xffffff,
      };
  }
}

export class HeroAttacks {
  private readonly weapon: HeroWeapon | null;

  constructor(
    private readonly scene: Phaser.Scene,
    private readonly fighters: { readonly hero: FighterSprite; readonly target: FighterSprite },
    private readonly particles: BattleParticles,
    weapon: WeaponArt | null,
  ) {
    this.weapon = weapon ? new HeroWeapon(scene, fighters.hero.sprite, weapon) : null;
  }

  /** Sankarin lyönti: aseen oma isku, tai ilman asetta hyppy kohti vihollista. */
  strike(crit: boolean, onImpact: () => void): void {
    const { hero, target } = this.fighters;
    if (!this.weapon) {
      playSound('swing');
      hero.lunge(onImpact);
      return;
    }
    playStrike(
      { scene: this.scene, hero, weapon: this.weapon, target, particles: this.particles, crit },
      onImpact,
    );
  }

  /**
   * Loitsun valmistelu: ase (tai käsi) nousee, ja loitsun pallo kasvaa sen päähän. Kun pallo on
   * valmis, launch(from) kutsutaan, ja loitsun oma efekti lähtee siitä kohdasta.
   */
  cast(effect: SpellEffect, launch: (from: Point) => void): void {
    const look = orbLook(effect);
    const point = (): Point => this.castPoint(look.radius);
    this.raise();
    playSound('spell-charge');
    const orb = new MagicOrb(this.scene, point(), look);
    this.scene.time.delayedCall(SPELL_CAST.growDelayMs, () => {
      orb.grow(SPELL_CAST.growMs, point, () => {
        const from = orb.at;
        orb.destroy();
        playSound('spell');
        launch(from);
        this.lower();
      });
    });
  }

  /** Missä loitsu muodostuu: aseen kärjen yläpuolella, tai ilman asetta käden yläpuolella. */
  private castPoint(radius: number): Point {
    if (this.weapon) {
      const tip = this.weapon.tip;
      return { x: tip.x, y: tip.y - radius };
    }
    return spritePixelToWorld(this.fighters.hero.sprite, SPELL_CAST.handPoint);
  }

  private raise(): void {
    const { raiseMs, liftPx, aimAngle, hopPx } = SPELL_CAST;
    if (this.weapon) {
      this.scene.tweens.add({
        targets: this.weapon.pose,
        angle: aimAngle,
        lift: liftPx,
        duration: raiseMs,
        ease: 'Back.easeOut',
      });
      return;
    }
    const hero = this.fighters.hero;
    this.scene.tweens.add({
      targets: hero.sprite,
      y: hero.home.y - hopPx,
      duration: raiseMs,
      ease: 'Quad.easeOut',
    });
  }

  private lower(): void {
    const { backMs } = SPELL_CAST;
    const hero = this.fighters.hero;
    this.scene.tweens.add({
      targets: hero.sprite,
      y: hero.home.y,
      duration: backMs,
      ease: 'Quad.easeIn',
    });
    if (this.weapon) {
      this.scene.tweens.add({
        targets: this.weapon.pose,
        angle: 0,
        lift: 0,
        duration: backMs,
        ease: 'Quad.easeOut',
      });
    }
  }
}
