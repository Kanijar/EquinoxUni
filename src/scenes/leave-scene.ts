import Phaser from 'phaser';
import { BUTTON, GAME_WIDTH, SCENES } from '../config/game-config';
import { LEAVE_VIEW } from '../config/leave-config';
import { TEXT } from '../i18n/text';
import type { GameState } from '../logic/game-state';
import { leaveSaveSlot } from '../logic/leave-save';
import { listSlots, saveToSlot } from '../logic/save-slots';
import { browserStore } from '../systems/browser-storage';
import { rememberSlot, slotOf } from '../systems/game-slot';
import { playSound } from '../systems/sound-fx';
import { TextButton } from '../ui/text-button';
import { addLabel, addTitle } from '../ui/title-text';

// Kartan POISTU-napin varmistusnäkymä. Kartta nukkuu alla. TALLENNA JA POISTU tallentaa pelin
// (samaan paikkaan, josta se ladattiin, tai ensimmäiseen tyhjään, logic/leave-save.ts) ja
// palaa alkuruutuun. Jos tallennuspaikkoja ei ole vapaana, voi poistua tallentamatta.
// JATKA PELIÄ palaa kartalle samaan kohtaan.

export interface LeaveSceneData {
  readonly state: GameState;
  /** Tallennuslistassa näkyvä paikka (esim. paikkakunnan nimi). */
  readonly place: string;
}

export class LeaveScene extends Phaser.Scene {
  private current!: LeaveSceneData;
  private slot: number | null = null;
  private lines: Phaser.GameObjects.Text[] = [];
  private leaveButton!: TextButton;

  constructor() {
    super(SCENES.leave);
  }

  create(data: LeaveSceneData): void {
    this.current = data;
    this.slot = leaveSaveSlot(slotOf(data.state), listSlots(browserStore()));
    addTitle(this, LEAVE_VIEW.titleY, TEXT.leave.title);
    this.lines = [0, 1].map((index) =>
      addLabel(this, {
        x: GAME_WIDTH / 2,
        y: LEAVE_VIEW.firstLineY + index * LEAVE_VIEW.lineGap,
        text: '',
        originX: 0.5,
      }),
    );
    this.leaveButton = this.addButton(0, '', () => this.leave());
    this.addButton(1, TEXT.leave.keepPlaying, () => this.keepPlaying());
    this.showSlot();
  }

  private addButton(index: number, label: string, onTap: () => void): TextButton {
    return new TextButton(this, {
      x: GAME_WIDTH / 2,
      y: LEAVE_VIEW.firstButtonY + index * LEAVE_VIEW.buttonGap,
      width: LEAVE_VIEW.buttonWidth,
      height: BUTTON.height,
      label,
      onTap,
    });
  }

  /** Kertoo, mihin peli tallennetaan, tai että vapaata paikkaa ei ole. */
  private showSlot(): void {
    const { leave } = TEXT;
    const texts =
      this.slot === null
        ? [leave.noFreeSlot, leave.noFreeSlotHint]
        : [leave.willSave(this.slot), leave.resumeHere];
    this.lines.forEach((line, index) => line.setText(texts[index] ?? ''));
    this.leaveButton.setLabel(this.slot === null ? leave.leaveWithoutSaving : leave.saveAndLeave);
  }

  private leave(): void {
    if (this.slot !== null && !this.save(this.slot)) {
      // Selain ei sallinut tallennusta: kerrotaan siitä, ja seuraava painallus poistuu tallentamatta.
      this.slot = null;
      this.showSlot();
      this.lines[0]?.setText(TEXT.saves.saveFailed);
      return;
    }
    this.scene.stop(SCENES.world);
    this.scene.start(SCENES.menu);
  }

  private save(slot: number): boolean {
    const { state, place } = this.current;
    const ok = saveToSlot(browserStore(), slot, state, { savedAt: Date.now(), place });
    if (ok) {
      rememberSlot(state, slot);
      playSound('save');
    }
    return ok;
  }

  private keepPlaying(): void {
    this.scene.stop();
    this.scene.wake(SCENES.world);
  }
}
