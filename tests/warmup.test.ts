import { afterAll, describe, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/' });
afterAll(() => GlobalRegistrator.unregister());
const { valueAt, riseIn, riseStart, ratePerHour, etaMinutes, trendOf, signed, duration, sharedScale, HOUR } = await import('../src/warmup-data');

const T0 = new Date(2026, 11, 18, 6, 0).getTime();
const at = (min: number) => T0 + min * 60000;
/** Nacht bei offenem Fenster auf 17,4 °C, ab 08:00 heizt es: alle 10 Minuten +0,2 °C. */
const morning = () => {
  const s = [{ t: at(0), w: 18.2 }, { t: at(60), w: 17.8 }, { t: at(110), w: 17.4 }];
  for (let k = 1; k <= 9; k++) s.push({ t: at(120 + k * 10), w: Math.round((17.4 + k * 0.2) * 10) / 10 });
  return s;
};

describe('Aufheizen: Rechnung', () => {
  test('Wert zu einem Zeitpunkt ist der letzte gemeldete davor', () => {
    const s = morning();
    expect(valueAt(s, at(-5))).toBeUndefined();
    expect(valueAt(s, at(115))).toBe(17.4);
    expect(valueAt(s, at(135))).toBe(17.6);
  });
  test('Anstieg in der letzten Stunde', () => {
    const s = morning();
    // 09:30: jetzt 19,2 (09:30), vor einer Stunde (08:30) 18,0
    expect(riseIn(s, at(210), HOUR)).toBeCloseTo(1.2, 5);
    expect(riseIn(s, at(30), HOUR)).toBeUndefined();
  });
  test('Beginn des Anstiegs ist der Tiefpunkt, ein früherer wärmerer Abend zählt nicht', () => {
    const s = morning();
    const start = riseStart(s, at(210))!;
    expect(start.w).toBe(17.4);
    expect(start.t).toBe(at(110));
  });
  test('Tempo seit kurzem Heizbeginn wird nicht auf die ganze Stunde verdünnt', () => {
    const s = morning().slice(0, 6); // bis 08:30: 17,4 → 18,0 in 40 min
    expect(ratePerHour(s, at(150))).toBeCloseTo(0.9, 5);
    // länger als eine Stunde geheizt: einfach die letzte Stunde
    expect(ratePerHour(morning(), at(210))).toBeCloseTo(1.2, 5);
  });
  test('Zielzeit bei gleichem Tempo, nur wenn es vorangeht', () => {
    expect(etaMinutes(19.2, 23.5, 1.2)).toBe(215);
    expect(etaMinutes(22.9, 23, 1)).toBeUndefined();
    expect(etaMinutes(19, 23, 0.05)).toBeUndefined();
    expect(etaMinutes(15, 23, 0.4)).toBeUndefined(); // über 12 Stunden
  });
  test('Zustand des Raums', () => {
    expect(trendOf(19.2, 23.5, 1.2)).toBe('rising');
    expect(trendOf(23.4, 23.5, 0.5)).toBe('reached');
    expect(trendOf(20, 18.5, -0.4)).toBe('reached');
    expect(trendOf(19, 21, -0.4)).toBe('falling');
    expect(trendOf(19, 21, 0.1)).toBe('slow');
    expect(trendOf(20.6, 21, 0)).toBe('steady');
    expect(trendOf(undefined, 21, 0)).toBe('none');
  });
  test('Texte', () => {
    expect(signed(1.2)).toBe('+1,2°');
    expect(signed(-0.34)).toBe('−0,3°');
    expect(signed(0.01)).toBe('±0,0°');
    expect(duration(45)).toBe('45 min');
    expect(duration(215)).toBe('3:35 h');
    expect(duration(64)).toBe('1:04 h');
    expect(duration(120)).toBe('2 h');
  });
  test('Gemeinsame Skala: gleiche Höhe je Grad, Ziel zählt mit, 12 °C Fensterschutz nicht', () => {
    const [a, b, c] = sharedScale([{ values: [17.7, 19.2], goal: 23.5 }, { values: [19.4, 19.6], goal: 19 }, { values: [18, 18.4], goal: 12 }]);
    expect(a!.top - a!.bottom).toBeCloseTo(b!.top - b!.bottom, 5);
    expect(a!.bottom).toBeLessThanOrEqual(17.7);
    expect(a!.top).toBeGreaterThanOrEqual(23.5);
    expect(c!.bottom).toBeGreaterThan(12);
    expect(sharedScale([{ values: [] }])[0]).toBeUndefined();
  });
});

describe('Aufheizen: Karte', () => {
  test('zeigt Anstieg, Ziel, Zielzeit und Ventil aus dem Verlauf', async () => {
    const { FlatwhiteWarmupCard } = await import('../src/warmup');
    if (!customElements.get('flatwhite-warmup-card')) customElements.define('flatwhite-warmup-card', FlatwhiteWarmupCard);
    const now = Date.now();
    const base = now - 3 * HOUR;
    const rows = [{ s: '17.4', lu: (base) / 1000 }];
    for (let k = 1; k <= 12; k++) rows.push({ s: (17.4 + k * 0.15).toFixed(1), lu: (base + HOUR + k * 10 * 60000) / 1000 });
    const asked: unknown[] = [];
    const states: Record<string, unknown> = {
      'sensor.wz_temp': { entity_id: 'sensor.wz_temp', state: rows[rows.length - 1].s, attributes: {}, last_updated: new Date(rows[rows.length - 1].lu * 1000).toISOString() },
      'climate.wz': { entity_id: 'climate.wz', state: 'heat', attributes: { temperature: 23.5, current_temperature: 19.2 } },
      'sensor.wz_ventil': { entity_id: 'sensor.wz_ventil', state: '100', attributes: {} },
    };
    const hass = { states, connection: { connected: true }, callService: () => Promise.resolve(), callWS: async (msg: unknown) => { asked.push(msg); return { 'sensor.wz_temp': rows }; } };
    const card = document.createElement('flatwhite-warmup-card') as InstanceType<typeof FlatwhiteWarmupCard>;
    document.body.append(card);
    card.setConfig({ rooms: [{ name: 'Wohnzimmer', temperature: 'sensor.wz_temp', climate: 'climate.wz', valve: 'sensor.wz_ventil' }] });
    card.hass = hass as never;
    await new Promise(r => setTimeout(r, 10));
    const root = card.shadowRoot!;
    const text = (sel: string) => root.querySelector(sel)?.textContent;
    expect(asked.length).toBe(1);
    expect((asked[0] as { type: string }).type).toBe('history/history_during_period');
    expect(text('.bal-now')).toBe('19,2°');
    expect(text('.wu-rise')).toBe('+0,9° in 1 h');
    expect(text('.bal-goal')).toBe('Ziel 23,5°');
    expect(root.querySelector('.wu')!.getAttribute('data-t')).toBe('rising');
    const foot = text('.wu-foot')!;
    expect(foot).toContain('+1,8°');
    expect(foot).toMatch(/Ziel ~\d\d:\d\d \(in 4:\d\d h\)/);
    expect(foot).toContain('Ventil 100 %');
    expect(text('.status')).toBe('Wohnzimmer +0,9° in der letzten Stunde');
    expect(root.querySelector('.wu-line')!.getAttribute('d')).toMatch(/^M/);
    card.remove();
  });
});
