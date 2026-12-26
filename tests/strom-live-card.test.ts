import { afterAll, afterEach, describe, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/' });
afterAll(() => GlobalRegistrator.unregister());
afterEach(() => { document.body.replaceChildren(); localStorage.clear(); });

const { FlatwhiteStromLiveCard } = await import('../src/strom-live');
const { windowOf } = await import('../src/strom-live-data');
if (!customElements.get('flatwhite-strom-live-card')) customElements.define('flatwhite-strom-live-card', FlatwhiteStromLiveCard);

const tick = () => new Promise(r => setTimeout(r, 5));
const st = (entity_id: string, state: string, at = new Date().toISOString()) => ({ entity_id, state, attributes: {}, last_changed: at, last_updated: at });

/** Ein ausgedachter Haushalt: Hauszähler mit drei Phasen, Waschmaschine ohne Energiezähler. */
const house = (over: Record<string, string> = {}) => {
  const values: Record<string, string> = {
    'sensor.haus_leistung': '1220', 'sensor.haus_heute': '2.5', 'input_number.strompreis': '0.32',
    'sensor.l1': '600', 'sensor.l2': '300', 'sensor.l3': '-20', 'sensor.waschmaschine': '938', ...over,
  };
  const calls: any[] = [];
  const hass: any = {
    connection: { connected: true },
    states: Object.fromEntries(Object.entries(values).map(([id, v]) => [id, st(id, v)])),
    callWS: async (req: any) => { calls.push(req); return hass.answer?.(req) ?? {}; },
    answer: undefined as undefined | ((req: any) => unknown),
  };
  return { hass, calls };
};
const config = () => ({
  price: 'input_number.strompreis',
  devices: [
    { name: 'Haus', power: 'sensor.haus_leistung', today: 'sensor.haus_heute', energy: 'sensor.haus_energie', phases: [{ name: 'L1', power: 'sensor.l1' }, { name: 'L2', power: 'sensor.l2' }, { name: 'L3', power: 'sensor.l3' }] },
    { name: 'Waschmaschine', power: 'sensor.waschmaschine' },
  ],
});
const mount = async (hass: any, cfg: any = config()) => {
  const card = document.createElement('flatwhite-strom-live-card') as any;
  card.setConfig(cfg); document.body.append(card); card.hass = hass;
  await tick();
  return { card, root: card.shadowRoot as ShadowRoot, q: (s: string) => card.shadowRoot.querySelector(s) as HTMLElement, qa: (s: string) => [...card.shadowRoot.querySelectorAll(s)] as HTMLElement[] };
};
const text = (n: Element | null) => n?.textContent?.replace(/\u00a0/g, ' ') ?? '';

describe('Strom live: Karte', () => {
  test('ohne Gerät oder ohne Leistungssensor gibt es eine verständliche Fehlermeldung', () => {
    const card = document.createElement('flatwhite-strom-live-card') as any;
    expect(() => card.setConfig({ devices: [] })).toThrow(/mindestens ein Gerät/);
    expect(() => card.setConfig({ devices: [{ name: 'X' }] })).toThrow(/Leistungssensor/);
  });

  test('zeigt Leistung jetzt, Verbrauch und Kosten heute', async () => {
    const { hass } = house();
    const { q } = await mount(hass);
    expect(text(q('.lv-value')) + ' ' + text(q('.lv-unit'))).toBe('1,22 kW');
    expect(text(q('.lv-today-val'))).toBe('2,50 kWh');
    expect(text(q('.lv-today-cost'))).toBe('0,80 €');
    expect(text(q('.chip'))).toBe('Live');
    expect(q('.chip').classList.contains('on')).toBe(true);
  });

  test('Phasen: Werte und Balken relativ zur stärksten Phase, auch bei Einspeisung', async () => {
    const { hass } = house();
    const { qa } = await mount(hass);
    const rows = qa('.lv-phase');
    expect(rows.map(r => text(r.querySelector('.lv-pval')))).toEqual(['600 W', '300 W', '-20 W']);
    expect(rows.map(r => (r.querySelector('.lv-pbar') as HTMLElement).style.getPropertyValue('--w'))).toEqual(['100%', '50%', '3%']);
  });

  test('getrennt oder ohne Messwert: kein falsches „Live“', async () => {
    const { hass } = house({ 'sensor.haus_leistung': 'unavailable' });
    const { card, q } = await mount(hass);
    expect(text(q('.lv-value'))).toBe('—');
    expect(text(q('.chip'))).toBe('Keine Daten');
    card.hass = { ...hass, connection: { connected: false } };
    expect(text(q('.chip'))).toBe('Getrennt');
    expect(q('.chip').classList.contains('on')).toBe(false);
  });

  test('Gerät wechseln: merkt sich die Wahl; ohne Energiezähler nur „Live“', async () => {
    const { hass } = house();
    const first = await mount(hass);
    const chips = first.qa('.lv-device');
    expect(chips.map(c => text(c.querySelector('.lv-dval')))).toEqual(['1,22 kW', '938 W']);
    chips[1].click();
    expect(text(first.q('.status'))).toStartWith('Waschmaschine · ');
    expect(text(first.q('.lv-value')) + ' ' + text(first.q('.lv-unit'))).toBe('938 W');
    const tabs = first.qa('.lv-tab') as HTMLButtonElement[];
    expect(tabs.map(t => t.disabled)).toEqual([false, true, true, true, true]);
    expect(JSON.parse(localStorage.getItem('flatwhite-strom-live')!)).toEqual({ device: 'sensor.waschmaschine', range: 'live' });
    document.body.replaceChildren();
    const again = await mount(hass);
    expect(again.q('.lv-device.sel')?.querySelector('.lv-dname')?.textContent).toBe('Waschmaschine');
  });

  test('Live-Kurve holt den Verlauf der letzten Stunde nach', async () => {
    const { hass, calls } = house();
    const now = Date.now() / 1000;
    hass.answer = (req: any) => req.type === 'history/history_during_period' ? { 'sensor.haus_leistung': [{ s: '400', lu: now - 1800 }, { s: '2000', lu: now - 900 }] } : {};
    const { q } = await mount(hass);
    const req = calls.find(c => c.type === 'history/history_during_period');
    expect(req.entity_ids).toEqual(['sensor.haus_leistung']);
    expect(Date.now() - Date.parse(req.start_time)).toBeGreaterThan(59 * 60000);
    await tick();
    expect(text(q('.lv-foot'))).toStartWith('Spitze 2,00 kW · Ø ');
    expect(q('.lv-line').getAttribute('d')).toMatch(/^M\d+,/);
  });

  test('Woche: Balken aus der Statistik, Summe mit Kosten und Ø pro Tag', async () => {
    const { hass, calls } = house({ 'sensor.haus_heute': '1' });
    const w = windowOf('week', Date.now());
    hass.answer = (req: any) => req.type === 'recorder/statistics_during_period' ? { 'sensor.haus_energie': w.starts.map(start => ({ start, change: 2 })) } : {};
    const { q, qa } = await mount(hass);
    (qa('.lv-tab') as HTMLButtonElement[])[2].click();
    expect(text(q('.lv-foot'))).toBe('Lädt …');
    await tick();
    const req = calls.find(c => c.type === 'recorder/statistics_during_period');
    expect(req).toMatchObject({ statistic_ids: ['sensor.haus_energie'], period: 'day', types: ['change'] });
    expect(qa('.lv-bar').length).toBe(7);
    // 7 Tage à 2 kWh; der laufende Tag zählt mindestens den Tageszähler (1 kWh < 2 kWh)
    expect(text(q('.lv-foot'))).toBe('Summe 14,0 kWh · 4,48 € · Ø 2,00 kWh pro Tag');
    expect(qa('.lv-axis span').at(-1)?.textContent).toBe('Heute');
    qa('.lv-bar')[6].click();
    expect(text(q('.lv-readout'))).toBe('Heute bis jetzt · 2,00 kWh · 0,64 €');
  });

  test('Statistik nicht abrufbar: ehrliche Meldung statt leerer Balken ohne Hinweis', async () => {
    const { hass } = house();
    hass.answer = (req: any) => { if (req.type === 'recorder/statistics_during_period') throw new Error('kaputt'); return {}; };
    const { q, qa } = await mount(hass);
    (qa('.lv-tab') as HTMLButtonElement[])[1].click();
    await tick();
    expect(text(q('.lv-foot'))).toBe('Verlauf gerade nicht abrufbar.');
  });

  test('stoppt den Takt, wenn die Karte die Seite verlässt', async () => {
    const { hass } = house();
    const { card } = await mount(hass);
    expect(card.timer).toBeDefined();
    card.remove();
    expect(card.timer).toBeUndefined();
  });
});
