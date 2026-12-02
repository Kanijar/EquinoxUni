import Phaser from 'phaser';
import { COLORS, GAME_HEIGHT, GAME_WIDTH } from './config/game-config';
import { BackpackScene } from './scenes/backpack-scene';
import { BattleScene } from './scenes/battle-scene';
import { BootScene } from './scenes/boot-scene';
import { CaveScene } from './scenes/cave-scene';
import { ExitScene } from './scenes/exit-scene';
import { HeroScene } from './scenes/hero-scene';
import { HouseScene } from './scenes/house-scene';
import { IdeasScene } from './scenes/ideas-scene';
import { LeaveScene } from './scenes/leave-scene';
import { MapScene } from './scenes/map-scene';
import { MarketScene } from './scenes/market-scene';
import { MenuScene } from './scenes/menu-scene';
import { QuestScene } from './scenes/quest-scene';
import { SavesScene } from './scenes/saves-scene';
import { SettingsScene } from './scenes/settings-scene';
import { ShopScene } from './scenes/shop-scene';
import { SkillsScene } from './scenes/skills-scene';
import { VictoryScene } from './scenes/victory-scene';
import { WorldScene } from './scenes/world-scene';
import { requestPersistentStorage, watchInstallPrompt } from './systems/install-prompt';

// Pelin käynnistys. Uusi scene: luo tiedosto scenes/-kansioon ja lisää se listaan.

watchInstallPrompt();
requestPersistentStorage();

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: COLORS.background,
  pixelArt: true,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  input: { activePointers: 3 },
  physics: {
    default: 'arcade',
    arcade: { debug: false },
  },
  scene: [
    BootScene,
    MenuScene,
    HeroScene,
    WorldScene,
    BattleScene,
    VictoryScene,
    SkillsScene,
    SettingsScene,
    SavesScene,
    BackpackScene,
    QuestScene,
    ShopScene,
    CaveScene,
    MarketScene,
    HouseScene,
    IdeasScene,
    MapScene,
    ExitScene,
    LeaveScene,
  ],
});
