import { afterAll, describe, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/' });
afterAll(() => GlobalRegistrator.unregister());
const { valueAt, riseIn, riseStart, ratePerHour, etaMinutes, trendOf, signed, duration, sharedScale, legs, lastHeatUp, airings, airingNow, pace, HOUR } = await import('../src/warmup-data');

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
    // 17,4 seit 07:50, die erste höhere Meldung um 08:10: geheizt wird seit etwa 08:00
    expect(start.t).toBe(at(120));
  });
  test('Lag der Raum stundenlang auf dem Tiefpunkt, zählt erst der Moment, als es wieder wärmer wurde', () => {
    const s = [{ t: at(0), w: 11.8 }, { t: at(180), w: 12.0 }, { t: at(190), w: 12.3 }];
    expect(riseStart(s, at(200))!.t).toBe(at(170));
  });
  test('Tempo seit kurzem Heizbeginn wird nicht auf die ganze Stunde verdünnt', () => {
    const s = morning().slice(0, 6); // bis 08:30: 17,4 → 18,0 seit etwa 08:00
    expect(ratePerHour(s, at(150))).toBeCloseTo(1.2, 5);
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
  test('Wendepunkte: Zehntelzacken zählen nicht', () => {
    const s = [17, 17.1, 17, 17.6, 18.4, 18.3, 18.4, 17.9, 17.5].map((w, k) => ({ t: at(k * 10), w }));
    const g = legs(s);
    expect(g.map(l => [l.up, l.from.w, l.to.w, !!l.open])).toEqual([[true, 17, 18.4, false], [false, 18.4, 17.5, true]]);
  });
  test('Rückblick: das letzte abgeschlossene Aufheizen mit Dauer und Schnitt', () => {
    // 06:00 16,2 · ab etwa 06:20 heizt es · 08:20 19,8 erreicht · danach hält es
    const s = [{ t: at(0), w: 16.2 }];
    for (let k = 1; k <= 12; k++) s.push({ t: at(20 + k * 10), w: Math.round((16.2 + k * 0.3) * 10) / 10 });
    s.push({ t: at(200), w: 19.7 }, { t: at(240), w: 19.8 });
    const back = lastHeatUp(s, at(320))!;
    expect(back.from).toBe(16.2);
    expect(back.to).toBe(19.8);
    expect(back.start).toBe(at(20));
    expect(back.end).toBe(at(140));
    expect(back.perHour).toBeCloseTo(1.8, 5);
    expect(pace(back.perHour)).toBe('1,8°/h');
    // läuft der Anstieg noch (letzte Meldung erst vor 10 Minuten), ist es kein Rückblick
    expect(lastHeatUp(s.slice(0, 10), at(110))).toBeUndefined();
    // unter einem Grad ist es kein Aufheizen
    expect(lastHeatUp([{ t: at(0), w: 20 }, { t: at(30), w: 20.6 }, { t: at(60), w: 20.2 }], at(200))).toBeUndefined();
  });
  test('Lüften: schneller Sturz wird erkannt, langsames Abkühlen in der Nacht nicht', () => {
    const night = [21, 20.8, 20.6, 20.4, 20.2, 20].map((w, k) => ({ t: at(k * 60), w }));
    expect(airings(night, at(0), at(400))).toEqual([]);
    const aired = [{ t: at(0), w: 21 }, { t: at(60), w: 21 }, { t: at(70), w: 20.6 }, { t: at(78), w: 20 }, { t: at(85), w: 19.4 }, { t: at(130), w: 19.6 }, { t: at(150), w: 20.2 }];
    const list = airings(aired, at(0), at(160));
    expect(list.length).toBe(1);
    expect(list[0]).toEqual({ start: at(60), end: at(85), peak: 21, low: 19.4 });
    // kurz danach, noch nicht wieder wärmer: es wird gelüftet
    expect(airingNow(list, 19.4, at(95))).toBe(list[0]);
    // wieder wärmer oder länger her: vorbei
    expect(airingNow(list, 20.2, at(150))).toBeUndefined();
    expect(airingNow(list, 19.4, at(200))).toBeUndefined();
    expect(trendOf(19.4, 21, -1.6, true)).toBe('airing');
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
    expect((root.querySelector('.wu-recap') as HTMLElement).hidden).toBe(true);
    expect(root.querySelectorAll('.wu-air').length).toBe(0);
    card.remove();
  });
  test('erkennt Lüften: Hinweis im Kopf, Band in der Kurve, keine Zielzeit', async () => {
    const { FlatwhiteWarmupCard } = await import('../src/warmup');
    if (!customElements.get('flatwhite-warmup-card')) customElements.define('flatwhite-warmup-card', FlatwhiteWarmupCard);
    const now = Date.now();
    const rows = [
      { s: '19.8', lu: (now - 5 * HOUR) / 1000 }, { s: '21.4', lu: (now - 3 * HOUR) / 1000 },
      { s: '20.8', lu: (now - 14 * 60000) / 1000 }, { s: '20.1', lu: (now - 8 * 60000) / 1000 }, { s: '19.6', lu: (now - 4 * 60000) / 1000 },
    ];
    const states: Record<string, unknown> = {
      'sensor.k_temp': { entity_id: 'sensor.k_temp', state: '19.6', attributes: {}, last_updated: new Date(now - 4 * 60000).toISOString() },
      'climate.k': { entity_id: 'climate.k', state: 'heat', attributes: { temperature: 21, current_temperature: 19.6 } },
    };
    const hass = { states, connection: { connected: true }, callService: () => Promise.resolve(), callWS: async () => ({ 'sensor.k_temp': rows }) };
    const card = document.createElement('flatwhite-warmup-card') as InstanceType<typeof FlatwhiteWarmupCard>;
    document.body.append(card);
    card.setConfig({ rooms: [{ name: 'Küche', temperature: 'sensor.k_temp', climate: 'climate.k' }] });
    card.hass = hass as never;
    await new Promise(r => setTimeout(r, 10));
    const root = card.shadowRoot!;
    expect(root.querySelector('.wu')!.getAttribute('data-t')).toBe('airing');
    expect(root.querySelector('.bal-verdict')!.textContent).toBe('Fenster offen?');
    expect(root.querySelector('.status')!.textContent).toContain('Küche: Fenster offen?');
    expect(root.querySelector('.wu-foot')!.textContent).toMatch(/^−1,8° seit \d\d:\d\d/);
    expect(root.querySelector('.wu-foot')!.textContent).not.toContain('Ziel ~');
    expect(root.querySelectorAll('.wu-air').length).toBe(1);
    // 19,8 → 21,4 ist ein abgeschlossenes Aufheizen von heute
    expect(root.querySelector('.wu-recap')!.textContent).toMatch(/^Zuletzt aufgeheizt (gestern )?\d\d:\d\d–\d\d:\d\d: 19,8° → 21,4°, Ø/);
    card.remove();
  });
});
