import { describe, expect, it } from 'vitest';
import { DAY_CYCLE } from '../src/data/day-cycle';
import { DAY_LENGTH_MS, dayLight, isDark } from '../src/logic/day-cycle';

const { dayMs, duskMs, nightMs, maxDarkness } = DAY_CYCLE;

describe('vuorokausi', () => {
  it('vuorokausi kestää 12 minuuttia', () => {
    expect(DAY_LENGTH_MS).toBe(12 * 60_000);
  });

  it('päivällä ei ole pimeää', () => {
    expect(dayLight(0)).toMatchObject({ phase: 'day', darkness: 0 });
    expect(isDark(dayMs - 1)).toBe(false);
  });

  it('illalla pimeys kasvaa tasaisesti ja yöllä se on suurimmillaan', () => {
    const half = dayLight(dayMs + duskMs / 2);
    expect(half.phase).toBe('dusk');
    expect(half.darkness).toBeCloseTo(maxDarkness / 2);
    expect(dayLight(dayMs + duskMs + 1)).toMatchObject({ phase: 'night', darkness: maxDarkness });
    expect(isDark(dayMs + duskMs + nightMs / 2)).toBe(true);
  });

  it('aamulla valo palaa ja seuraava päivä alkaa', () => {
    const dawn = dayLight(dayMs + duskMs + nightMs + 1);
    expect(dawn.phase).toBe('dawn');
    expect(dayLight(DAY_LENGTH_MS)).toMatchObject({ phase: 'day', darkness: 0 });
  });

  it('kirkkaus on aina vähintään 55 %, jotta puhelimella näkee', () => {
    for (let t = 0; t < DAY_LENGTH_MS; t += 5_000) {
      expect(dayLight(t).darkness).toBeLessThanOrEqual(0.45);
    }
  });
});
