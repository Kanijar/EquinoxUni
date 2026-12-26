import { describe, expect, it } from 'vitest';
import { getSprite } from '../src/data';
import { WALK_FRAMES } from '../src/data/walk-frames';
import {
  breathe,
  contentBottom,
  contentCenter,
  liftLegs,
  walkPose,
  walkSprites,
} from '../src/logic/walk-frames';

const LEGS = {
  id: 'legs',
  palette: { a: '#ff0000', b: '#0000ff' },
  rows: ['.aa.', '.aa.', 'b..b', 'b..b', 'b..b', '....'],
};

describe('kävelykuvat', () => {
  it('löytää hahmon alimman rivin ja keskikohdan', () => {
    expect(contentBottom(LEGS)).toBe(4);
    expect(contentCenter(LEGS)).toBe(2);
  });

  it('vasen jalka nousee 1 px ja oikea pysyy maassa', () => {
    const left = liftLegs(LEGS, 'left', 'x');
    expect(left.rows[4]).toBe('...b');
    expect(left.rows[2]).toBe('b..b');
    expect(liftLegs(LEGS, 'right', 'x').rows[4]).toBe('b...');
  });

  it('hengittäessä yläruumis painuu alas ja jalat pysyvät', () => {
    const breath = breathe(LEGS, 'x');
    expect(breath.rows[0]).toBe('....');
    expect(breath.rows[1]).toBe('.aa.');
    expect(breath.rows.slice(2)).toEqual(LEGS.rows.slice(2));
  });

  it('jokainen kuva on saman kokoinen kuin alkuperäinen', () => {
    const wolf = getSprite('wolf');
    for (const frame of walkSprites(wolf)) {
      expect(frame.def.rows).toHaveLength(wolf.rows.length);
      expect(frame.def.rows.every((row) => row.length === wolf.rows[0]?.length)).toBe(true);
      expect(frame.def.id.startsWith('wolf@')).toBe(true);
    }
  });

  it('kävellessä kuvat vaihtuvat perus, vasen, perus, oikea', () => {
    const step = WALK_FRAMES.stepMs;
    expect([0, 1, 2, 3].map((i) => walkPose(true, i * step))).toEqual([
      'base',
      'left',
      'base',
      'right',
    ]);
  });

  it('paikallaan hahmo hengittää', () => {
    expect(walkPose(false, 0)).toBe('base');
    expect(walkPose(false, WALK_FRAMES.idleMs)).toBe('breath');
  });
});
