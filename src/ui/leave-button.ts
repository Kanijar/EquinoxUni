import type Phaser from 'phaser';
import { BUTTON } from '../config/game-config';
import { LEAVE_BUTTON } from '../config/leave-config';
import { TEXT } from '../i18n/text';
import { TextButton } from './text-button';

// POISTU-nappi kartan vasemmassa reunassa minikartan alla. Näkyy aina kartalla.
// Napista avautuu varmistusnäkymä (scenes/leave-scene.ts), joten vahinkopainallus ei lopeta peliä.

export function addLeaveButton(scene: Phaser.Scene, onTap: () => void): TextButton {
  const { x, y, width } = LEAVE_BUTTON;
  return new TextButton(scene, {
    x: x + width / 2,
    y: y + BUTTON.height / 2,
    width,
    height: BUTTON.height,
    label: TEXT.leave.button,
    onTap,
  });
}
