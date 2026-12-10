import { afterAll, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/' });
afterAll(() => GlobalRegistrator.unregister());
const { splitDay, budgetState, pickDay, FlatwhiteStromCard } = await import('../src/extras');

test('Strom-Skala teilt einen Tag in Verbraucher und Rest', () => {
  expect(splitDay(10, [2, 3, 1])).toEqual({ total: 10, parts: [2, 3, 1], rest: 4 });
  // Teile größer als Gesamt (Messungen laufen leicht auseinander): Gesamt = Summe, Rest 0
  expect(splitDay(5, [2, 4])).toEqual({ total: 6, parts: [2, 4], rest: 0 });
  // fehlende oder negative Werte zählen als 0
  expect(splitDay(undefined, [undefined, -1, 2])).toEqual({ total: 2, parts: [0, 0, 2], rest: 0 });
});

test('Jahres-Ampel', () => {
  expect(budgetState(3000, 3500)).toBe('ok');
  expect(budgetState(3400, 3500)).toBe('tight');
  expect(budgetState(3500, 3500)).toBe('tight');
  expect(budgetState(3600, 3500)).toBe('over');
  expect(budgetState(undefined, 3500)).toBe('none');
  expect(budgetState(3000, 0)).toBe('none');
});

test('heute: höherer Wert aus Statistik und Live-Zähler', () => {
  expect(pickDay(4, 5)).toBe(5);
  expect(pickDay(6, 0.1)).toBe(6);
  expect(pickDay(undefined, 3)).toBe(3);
  expect(pickDay(2, undefined)).toBe(2);
  expect(pickDay(undefined, undefined)).toBeUndefined();
});

test('Strom-Karte zeigt Tag, Skala, Tage und Jahr', async () => {
  if (!customElements.get('flatwhite-strom-card')) customElements.define('flatwhite-strom-card', FlatwhiteStromCard);
  const card = document.createElement('flatwhite-strom-card') as InstanceType<typeof FlatwhiteStromCard>;
  card.setConfig({
    statistic: 'sensor.netz', today: 'sensor.netz_heute', budget_day: 'sensor.budget',
    parts: [{ name: 'Fußbodenheizung', statistic: 'sensor.fbh', today: 'sensor.fbh_heute' }, { name: 'Boiler', statistic: 'sensor.boiler' }],
    forecast: 'sensor.prognose', budget: 'input_number.budget', days: 3,
  });
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const y = new Date(today); y.setDate(y.getDate() - 1);
  const st = (v: string) => ({ state: v, attributes: {} });
  card.hass = {
    states: { 'sensor.netz_heute': st('8'), 'sensor.fbh_heute': st('3'), 'sensor.budget': st('10'), 'sensor.prognose': st('5818'), 'input_number.budget': st('3500') },
    callService: async () => undefined,
    callWS: async () => ({ 'sensor.netz': [{ start: y.getTime(), change: 12 }], 'sensor.fbh': [{ start: y.getTime(), change: 5 }], 'sensor.boiler': [{ start: y.getTime(), change: 2 }, { start: today.getTime(), change: 1 }] }),
  } as any;
  await new Promise(r => setTimeout(r, 0));
  const root = card.shadowRoot!;
  expect(root.querySelector('.status')!.textContent).toBe('Heute bisher: 8,0 kWh · erlaubt 10,0 kWh');
  expect(root.querySelector('.chip')!.textContent).toBe('noch 2,0 kWh');
  const vals = [...root.querySelectorAll('.st-item')].map(r => `${r.querySelector('.st-name')!.textContent}=${r.querySelector('.st-val')!.textContent}`);
  expect(vals).toEqual(['Fußbodenheizung=3,0 kWh', 'Boiler=1,0 kWh', 'Rest der Wohnung=4,0 kWh']);
  expect(root.querySelectorAll('.st-day').length).toBe(3);
  expect(root.querySelector('.st-year')!.getAttribute('data-s')).toBe('over');
  expect(root.querySelector('.st-yval')!.textContent).toBe('Prognose 5.818 kWh / 3.500 kWh');
  // Gestern antippen: Skala zeigt gestern
  (root.querySelectorAll('.st-day')[1] as HTMLButtonElement).click();
  expect(root.querySelector('.status')!.textContent).toBe('Gestern: 12,0 kWh · erlaubt 10,0 kWh');
  expect(root.querySelector('.chip')!.textContent).toBe('+2,0 kWh');
  const rest = [...root.querySelectorAll('.st-item')].find(r => r.querySelector('.st-name')!.textContent === 'Rest der Wohnung')!;
  expect(rest.querySelector('.st-val')!.textContent).toBe('5,0 kWh');
});
