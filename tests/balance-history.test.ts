import { afterAll, describe, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/' });
afterAll(() => GlobalRegistrator.unregister());
const { recoveries, assess, live, lastAiringCost, reachable } = await import('../src/balance-data');

const H = 3600000, M = 60000;
const NOW = new Date(2026, 11, 18, 12, 0).getTime();
type S = { t: number; w: number }[];
/** Verlauf aus Stützpunkten [Stunden vor jetzt, Wert], dazwischen linear, alle 10 Minuten ein Wert. */
function curve(points: [number, number][]): S {
  const out: S = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [h0, v0] = points[i], [h1, v1] = points[i + 1];
    for (let t = NOW - h0 * H; t < NOW - h1 * H; t += 10 * M) {
      const f = (t - (NOW - h0 * H)) / ((h0 - h1) * H);
      out.push({ t, w: Math.round((v0 + (v1 - v0) * f) * 10) / 10 });
    }
  }
  const [hl, vl] = points[points.length - 1];
  out.push({ t: NOW - hl * H, w: vl });
  return out;
}
const steps = (points: [number, number][]): S => points.map(([h, w]) => ({ t: NOW - h * H, w }));
/** Therme heizt 6–23 Uhr. */
const schedule: S = (() => {
  const out: S = [];
  for (let d = -3; d <= 0; d++) {
    const day = new Date(NOW); day.setDate(day.getDate() + d); day.setHours(6, 0, 0, 0);
    out.push({ t: day.getTime(), w: 1 }, { t: day.getTime() + 17 * H, w: 0 });
  }
  return out.filter(x => x.t <= NOW).sort((a, b) => a.t - b.t);
})();

describe('Heizungs-Abgleich: Verlauf', () => {
  test('Raum-Soll der Therme deckelt das Ziel', () => {
    expect(reachable(23.5, 23)).toBe(23);
    expect(reachable(21, 23)).toBe(21);
    expect(reachable(21)).toBe(21);
    expect(reachable(undefined, 23)).toBeUndefined();
  });

  test('Fenster über Nacht offen: holt auf, wird nicht als Abgleich-Fehler gewertet, Rückblick davor passt', () => {
    // vorgestern und gestern ruhig bei 21°, Ventil ~40 %; heute Nacht um 1 Uhr Fenster auf (−8 K), um 10 Uhr zu, Ziel 23
    const temp = curve([[60, 21], [11.2, 21.1], [11, 20.9], [10.5, 15], [9.5, 13], [2, 13], [0, 16]]);
    const goal = steps([[60, 21], [2, 23]]);
    const valve = steps([[60, 40], [2, 100]]);
    const s = { temp, goal, valve };
    const rec = recoveries(s, schedule, NOW - 54 * H, NOW, 23);
    const last = rec[rec.length - 1];
    expect(last.cause).toBe('airing');
    expect(last.sure).toBe(true);
    expect(last.done).toBe(false);
    expect(last.low).toBe(13);
    const l = live(s, rec, NOW, 23);
    expect(l.recovering).toBeDefined();
    expect(l.rate).toBeGreaterThan(1);
    expect(l.eta).toBeGreaterThan(60);
    const a = assess(s, schedule, NOW, 23, 48 * H, rec);
    expect(a.verdict).toBe('ok');
    expect(a.reached).toBeGreaterThan(0.95);
    expect(Math.round(a.valve!)).toBe(40); // die 100 % beim Aufholen zählen nicht
    const cost = lastAiringCost(rec, NOW)!;
    expect(cost.low).toBe(13);
    expect(cost.done).toBe(false);
  });

  test('schafft das Ziel auch in ruhiger Heizzeit nicht: zu wenig Wasser, mit Höchstwert', () => {
    const temp = curve([[60, 21.4], [0, 21.4]]);
    const goal = steps([[60, 22.5]]);
    const valve = steps([[60, 100]]);
    const a = assess({ temp, goal, valve }, schedule, NOW, 23);
    expect(a.verdict).toBe('cold');
    expect(a.plateau).toBe(21.4);
    expect(a.open).toBe(1);
  });

  test('Ziel über dem Raum-Soll: gewertet wird gegen das Raum-Soll', () => {
    const temp = curve([[60, 22.9], [0, 22.9]]);
    const goal = steps([[60, 24]]);
    const valve = steps([[60, 70]]);
    expect(assess({ temp, goal, valve }, schedule, NOW, 23).verdict).toBe('ok');
    expect(assess({ temp, goal, valve }, schedule, NOW).verdict).toBe('slow');
  });

  test('abkühlender Heizkörper nach dem Absenken ist kein Lüften', () => {
    // abends 23 Uhr: Ziel 21 → 19, das Thermostat am Heizkörper misst schnell weniger, bleibt aber über dem Ziel
    const temp = curve([[14, 21.4], [13.1, 21.4], [12.6, 20], [12, 19.6], [0, 19.6]]);
    const goal = steps([[20, 21], [13, 19]]);
    const valve = steps([[20, 40], [13, 0]]);
    const rec = recoveries({ temp, goal, valve }, schedule, NOW - 24 * H, NOW);
    expect(rec.filter(r => r.cause === 'airing').every(r => !r.sure)).toBe(true);
    expect(lastAiringCost(rec, NOW)).toBeUndefined();
  });

  test('Fenster-auf-Modus des Thermostats (Ziel 12 °C) gilt als Lüften', () => {
    const temp = curve([[3, 21], [0, 20.6]]);
    const goal = steps([[5, 21], [0.3, 12]]);
    const valve = steps([[5, 30], [0.3, 0]]);
    const s = { temp, goal, valve };
    const rec = recoveries(s, schedule, NOW - 6 * H, NOW);
    expect(live(s, rec, NOW).airing).toBe(true);
  });

  test('wenig ruhige Heizzeit: kein Urteil', () => {
    const temp = curve([[1, 20], [0, 20]]);
    const a = assess({ temp, goal: steps([[1, 21]]), valve: steps([[1, 50]]) }, schedule, NOW, 23);
    expect(a.verdict).toBe('unknown');
  });
});

describe('Heizungs-Abgleich: Karte mit Verlauf', () => {
  test('nach dem Lüften: „Holt auf“, Grund und Zielzeit, kein „Zu kalt“ trotz 100 % Ventil', async () => {
    const { FlatwhiteBalanceCard } = await import('../src/extras');
    if (!customElements.get('flatwhite-balance-card')) customElements.define('flatwhite-balance-card', FlatwhiteBalanceCard);
    const card = document.createElement('flatwhite-balance-card') as InstanceType<typeof FlatwhiteBalanceCard>;
    document.body.append(card);
    card.setConfig({
      rooms: [{ name: 'Wohnzimmer', climate: 'climate.wz', valve: 'sensor.wz_ventil', preset: 'input_select.wz' }],
      curve: { slope: 'input_number.neigung', room: 'input_number.raum_soll' },
    });
    // 10-Minuten-Verlauf der Vergangenheit relativ zu jetzt, im Format von history/history_during_period
    const now = Date.now();
    const at = (hAgo: number) => (now - hAgo * H) / 1000;
    const climateRows: any[] = [];
    for (let h = 54; h >= 0; h -= 1 / 6) {
      const night = h < 11 && h >= 2, cur = h >= 11 ? 21 : night ? 13 : 13 + (2 - h) * 1.6;
      const goal = h >= 2 ? 21 : 23.5;
      climateRows.push({ s: 'heat', a: { current_temperature: Math.round(cur * 10) / 10, temperature: night ? 12 : goal }, lu: at(h) });
    }
    const valveRows = [{ s: '40', lu: at(54) }, { s: '100', lu: at(2) }];
    const calls: any[] = [];
    let curT = 16.2;
    const hass = () => ({
      states: {
        'climate.wz': { entity_id: 'climate.wz', state: 'heat', attributes: { current_temperature: curT, temperature: 23.5 } },
        'sensor.wz_ventil': { entity_id: 'sensor.wz_ventil', state: '100', attributes: {} },
        'input_select.wz': { entity_id: 'input_select.wz', state: '5', attributes: {} },
        'input_number.neigung': { entity_id: 'input_number.neigung', state: '1.2', attributes: {} },
        'input_number.raum_soll': { entity_id: 'input_number.raum_soll', state: '23', attributes: {} },
      },
      callService: () => undefined,
      callWS: async (msg: any) => { calls.push(msg); return msg.no_attributes ? { 'sensor.wz_ventil': valveRows } : { 'climate.wz': climateRows }; },
    }) as any;
    card.hass = hass();
    await new Promise(r => setTimeout(r, 0));
    await new Promise(r => setTimeout(r, 0));
    const root = card.shadowRoot!;
    expect(calls.length).toBe(2);
    expect(root.querySelector('.bal-verdict')!.textContent).toBe('Holt auf');
    expect(root.querySelector('.bal-long')!.textContent).toMatch(/^Nach dem Lüften \(war 13°\) · \+1,6°\/h · warm ~\d\d:\d\d · Therme bis 23°$/);
    expect(root.querySelector('.status')!.textContent).toBe('Wohnzimmer holt nach dem Lüften auf · warm ~' + root.querySelector('.bal-long')!.textContent!.match(/warm ~(\d\d:\d\d)/)![1] + ' · Abgleich passt');
    const hint = root.querySelector('.bal-hint')!.textContent!;
    expect(hint).toContain('Wände und Möbel');
    expect(hint).toContain('Raum-Soll der Therme');
    expect(hint).toContain('Stoßlüften');
    expect(hint).not.toContain('zu wenig Wasser');
    expect(root.querySelector('.extra')!.getAttribute('data-state')).toBe('recover');
    card.remove();
  });
});
