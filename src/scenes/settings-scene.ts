import Phaser from 'phaser';
import { BUTTON, SCENES, SETTINGS_VIEW } from '../config/game-config';
import { TEXT } from '../i18n/text';
import type { Language } from '../i18n/language';
import {
  canStep,
  chooseLanguage,
  nextLighting,
  stepSetting,
  toggleMute,
  type AdjustableSetting,
  type Settings,
} from '../logic/settings';
import { changeSettings, currentSettings } from '../systems/game-settings';
import { addLanguageRow } from '../ui/language-row';
import { SettingRow } from '../ui/setting-row';
import { TextButton } from '../ui/text-button';
import { addLabel, addTitle } from '../ui/title-text';

// Asetukset: valon määrä (kirkkaus), äänenvoimakkuus, äänet päälle/pois, kieli ja kartan
// valaistus (täysi, kevyt, pois). TAKAISIN on vasemmassa yläkulmassa, jotta rivit mahtuvat.
// Muutos näkyy ja kuuluu heti, ja se tallentuu selaimeen (systems/game-settings.ts).

/** Säädettävät asetukset. Nimi haetaan vasta piirrettäessä, jotta se on valitulla kielellä. */
const ADJUSTABLE: readonly {
  readonly key: AdjustableSetting;
  readonly label: () => string;
}[] = [
  { key: 'brightness', label: () => TEXT.settings.brightness },
  { key: 'volume', label: () => TEXT.settings.volume },
];

export class SettingsScene extends Phaser.Scene {
  private rows: { readonly key: AdjustableSetting; readonly row: SettingRow }[] = [];
  private soundToggle!: TextButton;
  private lightingToggle!: TextButton;

  constructor() {
    super(SCENES.settings);
  }

  create(): void {
    const { titleY, firstRowY, rowGap, labelX, lessX, moreX, backButtonWidth } = SETTINGS_VIEW;
    addTitle(this, titleY, TEXT.settings.title);
    this.rows = ADJUSTABLE.map(({ key, label }, index) => ({
      key,
      row: new SettingRow(this, {
        y: firstRowY + index * rowGap,
        label: label(),
        onStep: (direction) => this.change(stepSetting(currentSettings(), key, direction)),
      }),
    }));
    const toggleY = firstRowY + ADJUSTABLE.length * rowGap;
    addLabel(this, { x: labelX, y: toggleY, text: TEXT.settings.sound });
    this.soundToggle = new TextButton(this, {
      x: (lessX + moreX) / 2,
      y: toggleY,
      width: SETTINGS_VIEW.toggleWidth,
      height: BUTTON.height,
      label: '',
      onTap: () => this.change(toggleMute(currentSettings())),
    });
    addLanguageRow(this, {
      y: toggleY + rowGap,
      selected: currentSettings().language,
      onChoose: (language) => this.changeLanguage(language),
    });
    this.lightingToggle = this.addToggleRow(toggleY + 2 * rowGap, TEXT.settings.lighting, () =>
      this.change(nextLighting(currentSettings())),
    );
    new TextButton(this, {
      x: BUTTON.margin + backButtonWidth / 2,
      y: BUTTON.margin + BUTTON.height / 2,
      width: backButtonWidth,
      height: BUTTON.height,
      label: TEXT.settings.back,
      onTap: () => this.scene.start(SCENES.menu),
    });
    this.refresh(currentSettings());
  }

  /** Rivi, jossa on nimi ja yksi leveä nappi (esim. valaistus TÄYSI/KEVYT/POIS). */
  private addToggleRow(y: number, label: string, onTap: () => void): TextButton {
    const { labelX, lessX, moreX, toggleWidth } = SETTINGS_VIEW;
    addLabel(this, { x: labelX, y, text: label });
    return new TextButton(this, {
      x: (lessX + moreX) / 2,
      y,
      width: toggleWidth,
      height: BUTTON.height,
      label: '',
      onTap,
    });
  }

  private change(next: Settings): void {
    changeSettings(this.game, next);
    this.refresh(next);
  }

  /** Uusi kieli: näkymä piirretään alusta, jotta kaikki tekstit vaihtuvat heti. */
  private changeLanguage(language: Language): void {
    if (language === currentSettings().language) return;
    changeSettings(this.game, chooseLanguage(currentSettings(), language));
    this.scene.restart();
  }

  private refresh(settings: Settings): void {
    for (const { key, row } of this.rows) {
      row.update(
        TEXT.settings.percent(settings[key]),
        canStep(settings, key, -1),
        canStep(settings, key, 1),
      );
    }
    this.soundToggle.setLabel(settings.muted ? TEXT.settings.soundOff : TEXT.settings.soundOn);
    this.lightingToggle.setLabel(TEXT.settings.lightingModes[settings.lighting]);
  }
}
