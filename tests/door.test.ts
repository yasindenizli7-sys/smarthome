import { afterAll, describe, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/' });
afterAll(() => GlobalRegistrator.unregister());

const NOW = Date.now();
const ent = (entity_id: string, state: string, attributes: Record<string, unknown> = {}) =>
  ({ entity_id, state, attributes, last_changed: new Date(NOW - 5 * 60000).toISOString() });

describe('Eingang: Fotos vom letzten Klingeln', () => {
  test('ein Foto, das nicht geladen werden kann, wird Platzhalter statt Fehlersymbol', async () => {
    const { FlatwhiteDoorCard } = await import('../src/extras');
    if (!customElements.get('flatwhite-door-card')) customElements.define('flatwhite-door-card', FlatwhiteDoorCard);
    const card = document.createElement('flatwhite-door-card') as InstanceType<typeof FlatwhiteDoorCard>;
    document.body.append(card);
    card.setConfig({ doors: [{ name: 'Haustür', camera: 'camera.live', motion: 'event.motion', motion_photo: 'camera.motion_photo' }] });
    card.hass = {
      connection: { connected: true },
      states: {
        'camera.live': ent('camera.live', 'idle', { entity_picture: '/api/camera_proxy/camera.live?token=a' }),
        'camera.motion_photo': ent('camera.motion_photo', 'idle', { entity_picture: '/api/camera_proxy/camera.motion_photo?token=b' }),
        'event.motion': ent('event.motion', new Date(NOW - 3 * 60000).toISOString()),
      },
    } as any;
    const root = card.shadowRoot!;
    const shot = root.querySelector('.door-shot') as HTMLElement;
    expect(shot.querySelector('.shot-time')!.textContent).not.toBe('kein Foto');
    shot.querySelector('img')!.dispatchEvent(new Event('error'));
    expect(shot.classList.contains('missing')).toBe(true);
    card.hass = { ...(card as any).hass };
    expect(shot.querySelector('.shot-time')!.textContent).toBe('kein Foto');
    shot.querySelector('img')!.dispatchEvent(new Event('load'));
    expect(shot.classList.contains('missing')).toBe(false);
    const live = root.querySelector('.snapshot') as HTMLElement;
    live.querySelector('img')!.dispatchEvent(new Event('error'));
    expect(live.classList.contains('missing')).toBe(true);
    card.remove();
  });
});
