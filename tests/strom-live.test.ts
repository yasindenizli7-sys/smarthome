import { describe, expect, test } from 'bun:test';
import { bucket, fillCurrent, niceMax, pushSample, resample, samplesFrom, windowOf, dayStart, hourStart } from '../src/strom-live-data';
import { axisEnergy, axisPower, energyText, powerText } from '../src/strom-live';

const D = (y: number, m: number, d: number, h = 0, min = 0) => new Date(y, m - 1, d, h, min).getTime();

describe('Strom live: Zeiträume', () => {
  test('24 h: 24 Stunden bis zur laufenden', () => {
    const now = D(2026, 12, 11, 9, 40);
    const w = windowOf('day', now);
    expect(w.period).toBe('hour');
    expect(w.starts.length).toBe(24);
    expect(w.starts[23]).toBe(D(2026, 12, 11, 9));
    expect(w.starts[0]).toBe(D(2026, 12, 10, 10));
  });
  test('Woche, Monat, Jahr enden heute bzw. in diesem Monat', () => {
    const now = D(2026, 3, 2, 12);
    expect(windowOf('week', now).starts).toEqual([D(2026, 2, 24), D(2026, 2, 25), D(2026, 2, 26), D(2026, 2, 27), D(2026, 2, 28), D(2026, 3, 1), D(2026, 3, 2)]);
    const m = windowOf('month', now);
    expect(m.starts.length).toBe(30);
    expect(m.starts[29]).toBe(D(2026, 3, 2));
    const y = windowOf('year', now);
    expect(y.period).toBe('month');
    expect(y.starts[0]).toBe(D(2025, 4, 1));
    expect(y.starts[11]).toBe(D(2026, 3, 1));
  });
  test('Tage bleiben Tage, auch über die Zeitumstellung', () => {
    const w = windowOf('week', D(2026, 10, 27, 12));
    expect(w.starts.every(t => new Date(t).getHours() === 0)).toBe(true);
    expect(new Set(w.starts.map(t => new Date(t).getDate())).size).toBe(7);
  });
});

describe('Strom live: Statistik auf Balken', () => {
  test('ordnet Stunden und Tage zu, ISO-Text oder ms, negative Änderungen zählen nicht', () => {
    const now = D(2026, 12, 11, 9, 40);
    const w = windowOf('week', now);
    const rows = [
      { start: new Date(D(2026, 12, 10)).toISOString(), change: 7.4 },
      { start: D(2026, 12, 9), change: 12.1 },
      { start: D(2026, 12, 8), change: -3 },
      { start: D(2026, 12, 7), change: null },
    ];
    const s = bucket(rows, 'day', w.starts, now);
    expect(s.map(x => x.value)).toEqual([undefined, undefined, undefined, undefined, 12.1, 7.4, undefined].map((v, i) => i === 3 ? 0 : v));
    expect(s[6].partial).toBe(true);
    expect(s[5].partial).toBe(false);
  });
  test('der laufende Tag kommt aus dem Tageszähler', () => {
    const now = D(2026, 12, 11, 9, 40);
    const w = windowOf('week', now);
    const s = fillCurrent(bucket([{ start: D(2026, 12, 11), change: 4.1 }], 'day', w.starts, now), 'day', 5.3, now);
    expect(s[6].value).toBe(5.3);
  });
  test('die laufende Stunde ist Tageszähler minus fertige Stunden von heute', () => {
    const now = D(2026, 12, 11, 2, 30);
    const w = windowOf('day', now);
    const rows = [{ start: D(2026, 12, 10, 23), change: 0.9 }, { start: D(2026, 12, 11, 0), change: 0.5 }, { start: D(2026, 12, 11, 1), change: 0.4 }];
    const s = fillCurrent(bucket(rows, 'hour', w.starts, now), 'hour', 1.2, now);
    expect(s[23].start).toBe(hourStart(now));
    expect(s[23].value).toBeCloseTo(0.3, 6);
    expect(s[22].value).toBe(0.4);
  });
});

describe('Strom live: Live-Kurve', () => {
  test('liest den knappen Verlauf von HA', () => {
    expect(samplesFrom([{ s: '310.5', lu: 1000 }, { s: 'unavailable', lu: 1001 }, { state: '1200', last_updated: new Date(1002000).toISOString() }])).toEqual([{ t: 1000000, w: 310.5 }, { t: 1002000, w: 1200 }]);
  });
  test('behält nur das Fenster, aber den Wert davor', () => {
    const list = [{ t: 0, w: 1 }, { t: 10, w: 2 }, { t: 20, w: 3 }];
    pushSample(list, { t: 100, w: 4 }, 85);
    expect(list).toEqual([{ t: 10, w: 2 }, { t: 20, w: 3 }, { t: 100, w: 4 }]);
    pushSample(list, { t: 50, w: 9 }, 85); // älter als der letzte: ignorieren
    expect(list.length).toBe(3);
  });
  test('mittelt zeitgewichtet und hält den letzten Wert bis jetzt', () => {
    const v = resample([{ t: 0, w: 100 }, { t: 50, w: 300 }], 0, 200, 2);
    expect(v[0]).toBe(200);
    expect(v[1]).toBe(300);
    expect(resample([{ t: 150, w: 5 }], 0, 200, 2)).toEqual([undefined, 5]);
    expect(resample([], 0, 10, 3)).toEqual([undefined, undefined, undefined]);
  });
  test('schöne Achsen-Obergrenzen', () => {
    expect(niceMax(2.63 * 1.08)).toBe(3);
    expect(niceMax(940)).toBe(1000);
    expect(niceMax(0.27)).toBe(0.3);
    expect(niceMax(0)).toBe(1);
  });
});

describe('Strom live: Texte', () => {
  test('Leistung und Energie auf Deutsch', () => {
    expect(powerText(938.4)).toBe('938 W');
    expect(powerText(1223)).toBe('1,22 kW');
    expect(powerText(undefined)).toBe('—');
    expect(energyText(0.62)).toBe('0,62 kWh');
    expect(energyText(12.34)).toBe('12,3 kWh');
    expect(energyText(1097.9)).toBe('1.098 kWh');
    expect(axisPower(3000)).toBe('3 kW');
    expect(axisPower(1500)).toBe('1,5 kW');
    expect(axisPower(500)).toBe('500 W');
    expect(axisEnergy(0.75)).toBe('0,75 kWh');
    expect(dayStart(D(2026, 12, 11, 9))).toBe(D(2026, 12, 11));
  });
});
