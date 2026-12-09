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
