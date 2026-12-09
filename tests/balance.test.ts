import { afterAll, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/' });
afterAll(() => GlobalRegistrator.unregister());
const { judge } = await import('../src/extras');

test('Abgleich-Ampel bewertet Räume', () => {
  expect(judge(22, 22, 40)).toBe('ok');
  expect(judge(22, 22, 98)).toBe('limit');
  expect(judge(21.2, 22.5, 98)).toBe('cold');
  expect(judge(21.2, 22.5, 50)).toBe('heating');
  expect(judge(23.5, 22, 30)).toBe('warm');
  expect(judge(23.5, 22, 0)).toBe('over');
  expect(judge(30, 24)).toBe('over');
  expect(judge(undefined, 22, 10)).toBe('none');
});

test('Heizkurve rechnet wie das Viessmann-Display (Neigung 1,3 · Niveau 0 · Raum 23 °C)', async () => {
  const { flowTemp } = await import('../src/extras');
  expect([20, 10, 0, -10, -20].map(t => Math.round(flowTemp(t, 23, 1.3, 0)))).toEqual([28, 43, 55, 66, 78]);
});

test('Voreinstellung: eine Stufe auf oder ab, N ist das Ende', async () => {
  const { presetStep } = await import('../src/extras');
  expect(presetStep('5', 1)).toBe('6');
  expect(presetStep('7', 1)).toBe('N');
  expect(presetStep('N', 1)).toBeUndefined();
  expect(presetStep('1', -1)).toBeUndefined();
  expect(presetStep('6', -1)).toBe('5');
});

test('Heizpause der Therme: nachts kein „Zu warm“, keine Aufmerksamkeit', async () => {
  const { FlatwhiteBalanceCard } = await import('../src/extras');
  if (!customElements.get('flatwhite-balance-card')) customElements.define('flatwhite-balance-card', FlatwhiteBalanceCard);
  const card = document.createElement('flatwhite-balance-card') as InstanceType<typeof FlatwhiteBalanceCard>;
  document.body.append(card);
  card.setConfig({ schedule: 'binary_sensor.heizzeit', rooms: [{ name: 'Küche', climate: 'climate.kuche', valve: 'sensor.ventil' }] });
  const hass = (heizzeit: string) => ({
    states: {
      'binary_sensor.heizzeit': { entity_id: 'binary_sensor.heizzeit', state: heizzeit, attributes: {} },
      'climate.kuche': { entity_id: 'climate.kuche', state: 'auto', attributes: { current_temperature: 22.4, temperature: 19 } },
      'sensor.ventil': { entity_id: 'sensor.ventil', state: '30', attributes: {} },
    },
    callService: () => undefined,
  }) as any;
  const root = card.shadowRoot ?? card;
  card.hass = hass('on');
  expect(root.querySelector('.bal-verdict')?.textContent).toBe('Zu warm');
  expect(root.querySelector('.status')?.textContent).toContain('Aufmerksamkeit');
  card.hass = hass('off');
  expect(root.querySelector('.bal-verdict')?.textContent).toBe('Heizpause');
  expect(root.querySelector('.status')?.textContent).toBe('Heizpause der Therme · keine Bewertung');
  expect(root.querySelector('.bal-hint')?.textContent).toContain('Heizpause');
});
