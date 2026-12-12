import {expect, test} from 'bun:test';
import {timeStep} from '../src/extras';

test('timeStep moves by 30 minutes and wraps around midnight', () => {
  expect(timeStep('22:00:00', 1, 30)).toBe('22:30:00');
  expect(timeStep('04:00:00', -1, 30)).toBe('03:30:00');
  expect(timeStep('23:30:00', 1, 30)).toBe('00:00:00');
  expect(timeStep('00:00:00', -1, 30)).toBe('23:30:00');
});

test('timeStep snaps odd times to the grid', () => {
  expect(timeStep('05:10:00', 1, 30)).toBe('05:30:00');
  expect(timeStep('05:10:00', -1, 30)).toBe('05:00:00');
  expect(timeStep('unknown', 1, 30)).toBeUndefined();
});
