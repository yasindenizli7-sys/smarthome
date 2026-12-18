import { afterAll, describe, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/' });
afterAll(() => GlobalRegistrator.unregister());

const NOW = Date.now();
const ent = (entity_id: string, state: string, attributes: Record<string, unknown> = {}) =>
  ({ entity_id, state, attributes, last_changed: new Date(NOW - 5 * 60000).toISOString() });
const hass = (): any => ({
  connection: { connected: true },
  states: {
    'camera.live': ent('camera.live', 'idle', { entity_picture: '/api/camera_proxy/camera.live?token=a' }),
    'camera.motion_photo': ent('camera.motion_photo', 'idle', { entity_picture: '/api/camera_proxy/camera.motion_photo?token=b' }),
    'event.motion': ent('event.motion', new Date(NOW - 3 * 60000).toISOString()),
  },
});

/** Bilder, die die Karte im Hintergrund anlegt (happy-dom lädt keine Bilder: load/error lösen wir selbst aus). */
function captureImages() {
  const made: HTMLImageElement[] = [];
  const orig = document.createElement.bind(document);
  (document as any).createElement = (tag: string, o?: any) => { const e = orig(tag, o); if (tag === 'img') made.push(e as HTMLImageElement); return e; };
  return { made, restore: () => { (document as any).createElement = orig; } };
}

describe('Eingang: Bilder', () => {
  test('Foto vom letzten Ereignis, das nicht geladen werden kann, wird Platzhalter statt Fehlersymbol', async () => {
    const { FlatwhiteDoorCard } = await import('../src/extras');
    if (!customElements.get('flatwhite-door-card')) customElements.define('flatwhite-door-card', FlatwhiteDoorCard);
    const card = document.createElement('flatwhite-door-card') as InstanceType<typeof FlatwhiteDoorCard>;
    document.body.append(card);
    card.setConfig({ doors: [{ name: 'Haustür', camera: 'camera.live', motion: 'event.motion', motion_photo: 'camera.motion_photo' }] });
    card.hass = hass();
    const root = card.shadowRoot!;
    const shot = root.querySelector('.door-shot') as HTMLElement;
    expect(shot.querySelector('.shot-time')!.textContent).not.toBe('kein Foto');
    shot.querySelector('img')!.dispatchEvent(new Event('error'));
    expect(shot.classList.contains('missing')).toBe(true);
    card.hass = hass();
    expect(shot.querySelector('.shot-time')!.textContent).toBe('kein Foto');
    shot.querySelector('img')!.dispatchEvent(new Event('load'));
    expect(shot.classList.contains('missing')).toBe(false);
    card.remove();
  });

  test('Standbild wird im Hintergrund geholt und erst bei Erfolg getauscht; ohne je ein Bild: „Live ansehen“', async () => {
    const { FlatwhiteDoorCard } = await import('../src/extras');
    if (!customElements.get('flatwhite-door-card')) customElements.define('flatwhite-door-card', FlatwhiteDoorCard);
    const cap = captureImages();
    try {
      const card = document.createElement('flatwhite-door-card') as InstanceType<typeof FlatwhiteDoorCard>;
      document.body.append(card);
      card.setConfig({ doors: [{ name: 'Wohnungstür', camera: 'camera.live' }] });
      card.hass = hass();
      const root = card.shadowRoot!;
      const live = root.querySelector('.snapshot') as HTMLElement;
      const fetches = () => cap.made.filter(i => (i.getAttribute('src') || '').startsWith('/api/camera_proxy/camera.live'));
      expect(fetches().length).toBe(1);
      expect(fetches()[0].getAttribute('src')).toMatch(/token=a&t=\d+$/);
      fetches()[0].dispatchEvent(new Event('error'));
      expect(live.classList.contains('missing')).toBe(true);
      expect(live.querySelector('.live-empty')!.textContent).toBe('Live ansehen');
      expect((live.querySelector('.live-tag') as HTMLElement).hidden).toBe(true);
      // ein späterer Versuch klappt: neues Bild ersetzt das alte, Alter steht im Tag
      (card as any).rows[0].still.next = 0;
      (card as any).tick();
      expect(fetches().length).toBe(2);
      const second = fetches()[1];
      second.dispatchEvent(new Event('load'));
      expect(live.classList.contains('missing')).toBe(false);
      expect(live.querySelector('img')).toBe(second);
      const tag = live.querySelector('.live-tag') as HTMLElement;
      expect(tag.hidden).toBe(false);
      expect(tag.textContent).toBe('1 s');
      // der nächste Versuch erst nach 15 s
      (card as any).tick();
      expect(fetches().length).toBe(2);
      card.remove();
    } finally { cap.restore(); }
  });

  test('Tippen ohne Kartenhelfer öffnet die Kamera-Details', async () => {
    const { FlatwhiteDoorCard } = await import('../src/extras');
    const card = document.createElement('flatwhite-door-card') as InstanceType<typeof FlatwhiteDoorCard>;
    document.body.append(card);
    card.setConfig({ doors: [{ name: 'Haustür', camera: 'camera.live' }] });
    card.hass = hass();
    let opened = '';
    card.addEventListener('hass-more-info', e => { opened = (e as CustomEvent).detail.entityId; });
    (card.shadowRoot!.querySelector('.snapshot') as HTMLButtonElement).click();
    await new Promise(r => setTimeout(r, 0));
    expect(opened).toBe('camera.live');
    expect(card.shadowRoot!.querySelector('.door-live')).toBeNull();
    card.remove();
  });
});
