import { describe, expect, test } from 'bun:test';
import { daysAhead, isToday } from '../src/weather';

const at = (y: number, m: number, d: number, h = 12) => new Date(y, m - 1, d, h).toISOString();

describe('Wetter: Vorhersage-Tage', () => {
  test('kurz nach Mitternacht steht gestern noch vorn: wird übersprungen', () => {
    const now = new Date(2026, 11, 26, 0, 20);
    const daily = [{ datetime: at(2026, 12, 25) }, { datetime: at(2026, 12, 26) }, { datetime: at(2026, 12, 27) }];
    expect(daysAhead(daily, now).map(d => d.datetime)).toEqual([at(2026, 12, 26), at(2026, 12, 27)]);
  });
  test('„Heute“ nur für den heutigen Tag', () => {
    const now = new Date(2026, 11, 26, 3, 0);
    expect(isToday(at(2026, 12, 26), now)).toBe(true);
    expect(isToday(at(2026, 12, 27), now)).toBe(false);
    expect(isToday(undefined, now)).toBe(false);
  });
  test('nur alte Daten: lieber zeigen als leer lassen', () => {
    const now = new Date(2026, 11, 26, 3, 0);
    const daily = [{ datetime: at(2026, 12, 11) }, { datetime: at(2026, 12, 12) }];
    expect(daysAhead(daily, now)).toHaveLength(2);
  });
});
