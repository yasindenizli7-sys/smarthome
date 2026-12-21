import { afterAll, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/' });
afterAll(() => GlobalRegistrator.unregister());
const { german, binaryText } = await import('../src/extras');
const { appLabel } = await import('../src/tv');

test('englische Zustände werden deutsch', () => {
  expect(german('idle')).toBe('Bereit');
  expect(german('running')).toBe('Läuft');
  expect(german('off')).toBe('Aus');
  expect(german('Etwas Eigenes')).toBe('Etwas Eigenes');
});

test('binäre Sensoren sprechen nach Geräteklasse', () => {
  expect(binaryText('connectivity', true)).toBe('Verbunden');
  expect(binaryText('door', false)).toBe('Zu');
  expect(binaryText(undefined, true)).toBe('An');
});

test('TV-Apps heißen wie die App, nicht wie das Paket', () => {
  expect(appLabel('com.netflix.ninja')).toBe('Netflix');
  expect(appLabel('com.iptvo.app')).toBe('IPTV');
  expect(appLabel('com.zeppelin.app')).toBe('Zeppelin');
  expect(appLabel('Live TV')).toBe('Live TV');
  expect(appLabel(undefined)).toBe('');
});
