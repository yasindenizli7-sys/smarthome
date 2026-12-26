import { afterAll, afterEach, describe, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/flatwhite-home/home' });
afterAll(() => GlobalRegistrator.unregister());
afterEach(() => { document.body.replaceChildren(); history.replaceState(null, '', '/flatwhite-home/home'); });

const { FlatwhiteHomeCard, forgetRoomLink } = await import('../src/home');
if (!customElements.get('flatwhite-home-card')) customElements.define('flatwhite-home-card', FlatwhiteHomeCard);

const hass = (): any => ({ connection: { connected: true }, states: {}, entities: {}, devices: {}, areas: {}, callService: async () => {}, callWS: async () => ({}) });
const open = async () => {
  const card = document.createElement('flatwhite-home-card') as any;
  card.setConfig({ discover: false, rooms: [{ id: 'eingang', name: 'Eingang', icon: 'mdi:door' }] });
  document.body.append(card);
  card.hass = hass();
  await new Promise(r => setTimeout(r, 15));
  return card;
};

describe('Raum-Link aus einer Push-Nachricht', () => {
  test('öffnet den Raum einmal und nimmt ?raum= aus der Adresse', async () => {
    history.replaceState(null, '', '/flatwhite-home/home?raum=eingang&edit=1');
    const card = await open();
    expect(card.room).toBe('eingang');
    expect(location.pathname + location.search).toBe('/flatwhite-home/home?edit=1');
  });

  test('Neuladen danach bleibt auf der Übersicht', async () => {
    history.replaceState(null, '', '/flatwhite-home/home?raum=eingang');
    await open();
    document.body.replaceChildren();
    const again = await open();
    expect(again.room).toBe('home');
    expect(location.search).toBe('');
  });

  test('ein neuer Link wirkt trotzdem wieder', async () => {
    history.replaceState(null, '', '/flatwhite-home/home?raum=eingang');
    const card = await open();
    card.room = 'home';
    history.replaceState(null, '', '/flatwhite-home/home?raum=eingang');
    window.dispatchEvent(new Event('location-changed'));
    await new Promise(r => setTimeout(r, 15));
    expect(card.room).toBe('eingang');
    expect(location.search).toBe('');
  });

  test('Anker-Form #raum= wird auch entfernt', () => {
    history.replaceState(null, '', '/flatwhite-home/home#raum=eingang');
    expect(forgetRoomLink()).toBe(true);
    expect(location.hash).toBe('');
  });
});
