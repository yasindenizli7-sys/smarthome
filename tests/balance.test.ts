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
