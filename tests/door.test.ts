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

describe('Eingang: letztes Live-Bild als Standbild', () => {
  test('Alter lesbar: Sekunden, Minuten, Stunden, Tage', async () => {
    const { ageText } = await import('../src/extras');
    expect(ageText(59000)).toBe('59 s');
    expect(ageText(5 * 60000)).toBe('5 Min.');
    expect(ageText(3 * 3600000)).toBe('3 Std.');
    expect(ageText(3 * 86400000)).toBe('3 T.');
  });

  test('Kamera ohne Standbilder: das gemerkte Live-Bild steht mit Alter da statt „Live ansehen“', async () => {
    const { FlatwhiteDoorCard } = await import('../src/extras');
    if (!customElements.get('flatwhite-door-card')) customElements.define('flatwhite-door-card', FlatwhiteDoorCard);
    const url = 'data:image/jpeg;base64,AAAA';
    localStorage.setItem('flatwhite-door-frame:camera.live', JSON.stringify({ t: Date.now() - 10 * 60000, url }));
    const cap = captureImages();
    try {
      const card = document.createElement('flatwhite-door-card') as InstanceType<typeof FlatwhiteDoorCard>;
      document.body.append(card);
      card.setConfig({ doors: [{ name: 'Wohnungstür', camera: 'camera.live' }] });
      card.hass = hass();
      const live = card.shadowRoot!.querySelector('.snapshot') as HTMLElement;
      expect(live.querySelector('img')!.getAttribute('src')).toBe(url);
      const fetch = cap.made.find(i => (i.getAttribute('src') || '').startsWith('/api/camera_proxy/camera.live'))!;
      fetch.dispatchEvent(new Event('error'));
      expect(live.classList.contains('missing')).toBe(false);
      expect(live.classList.contains('from-live')).toBe(true);
      const tag = live.querySelector('.live-tag') as HTMLElement;
      expect(tag.hidden).toBe(false);
      expect(tag.textContent).toBe('10 Min.');
      expect(tag.classList.contains('stale')).toBe(true);
      expect(tag.getAttribute('title')).toBe('Letztes Live-Bild von vor 10 Min.');
      card.remove();
    } finally { cap.restore(); localStorage.removeItem('flatwhite-door-frame:camera.live'); }
  });

  test('Bild aus dem offenen Live-Bild wird gemerkt (durch verschachtelte Shadow-DOMs)', async () => {
    const { FlatwhiteDoorCard, findVideo } = await import('../src/extras');
    if (!customElements.get('flatwhite-door-card')) customElements.define('flatwhite-door-card', FlatwhiteDoorCard);
    // HA-Karte nachbauen: picture-entity > hui-image > ha-camera-stream > video
    const host = document.createElement('div'), inner = document.createElement('div');
    host.attachShadow({ mode: 'open' }).append(inner);
    const video = document.createElement('video');
    inner.attachShadow({ mode: 'open' }).append(video);
    expect(findVideo(host.shadowRoot)).toBe(video);
    for (const [k, v] of Object.entries({ videoWidth: 1280, videoHeight: 720, readyState: 4 })) Object.defineProperty(video, k, { value: v });
    const proto = HTMLCanvasElement.prototype as any;
    const orig = { getContext: proto.getContext, toDataURL: proto.toDataURL };
    proto.getContext = () => ({ drawImage() {}, getImageData: (_x: number, _y: number, w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4).fill(90) }) });
    proto.toDataURL = function (this: HTMLCanvasElement) { return `data:image/jpeg;base64,${this.width}x${this.height}`; };
    try {
      const card = document.createElement('flatwhite-door-card') as InstanceType<typeof FlatwhiteDoorCard>;
      document.body.append(card);
      card.setConfig({ doors: [{ name: 'Wohnungstür', camera: 'camera.live' }] });
      card.hass = hass();
      const row = (card as any).rows[0];
      (card as any).keepFrame(row, host);
      expect(row.frame.url).toBe('data:image/jpeg;base64,640x360');
      expect(JSON.parse(localStorage.getItem('flatwhite-door-frame:camera.live')!).url).toBe(row.frame.url);
      expect(card.shadowRoot!.querySelector('.snapshot img')!.getAttribute('src')).toBe(row.frame.url);
      // schwarzes Bild (Stream noch nicht da) wird nicht gemerkt
      proto.getContext = () => ({ drawImage() {}, getImageData: (_x: number, _y: number, w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }) });
      row.frame = undefined;
      (card as any).keepFrame(row, host);
      expect(row.frame).toBeUndefined();
      card.remove();
    } finally { Object.assign(proto, orig); localStorage.removeItem('flatwhite-door-frame:camera.live'); }
  });
});

describe('Eingang: schmal, solange nichts los ist', () => {
  const states = (ringAgo: number, motionAgo: number): any => ({
    connection: { connected: true },
    states: {
      'camera.live': ent('camera.live', 'idle', { entity_picture: '/api/camera_proxy/camera.live?token=a' }),
      'camera.ring_photo': ent('camera.ring_photo', 'idle', { entity_picture: '/api/camera_proxy/camera.ring_photo?token=c' }),
      'event.ring': ent('event.ring', new Date(Date.now() - ringAgo).toISOString()),
      'event.motion': ent('event.motion', new Date(Date.now() - motionAgo).toISOString()),
      'button.open': ent('button.open', 'unknown'),
    },
  });
  const make = async () => {
    const { FlatwhiteDoorCard } = await import('../src/extras');
    if (!customElements.get('flatwhite-door-card')) customElements.define('flatwhite-door-card', FlatwhiteDoorCard);
    const card = document.createElement('flatwhite-door-card') as any;
    document.body.append(card);
    card.setConfig({ compact: true, doors: [{ name: 'Haupteingang', camera: 'camera.live', open: 'button.open', ring: 'event.ring', motion: 'event.motion', ring_photo: 'camera.ring_photo' }] });
    return card;
  };
  test('ruhig: schmal, ohne Bilder zu holen; Knopf klappt die Bilder auf', async () => {
    const imgs = captureImages();
    const card = await make();
    card.hass = states(3 * 3600000, 3600000);
    imgs.restore();
    const root = card.shadowRoot!, article = root.querySelector('article')!;
    expect(article.classList.contains('quiet')).toBe(true);
    expect(imgs.made.filter(i => i.getAttribute('src')).length).toBe(0);
    expect((root.querySelector('.door-shot img') as HTMLImageElement).getAttribute('src')).toBeNull();
    const expand = root.querySelector('.door-expand') as HTMLButtonElement;
    expect(expand.hidden).toBe(false);
    expect(expand.getAttribute('aria-label')).toBe('Kamerabilder zeigen');
    expand.click();
    expect(article.classList.contains('quiet')).toBe(false);
    expect(expand.getAttribute('aria-pressed')).toBe('true');
    card.remove();
  });
  test('Klingeln (10 Min.) oder Bewegung (5 Min.): voll, ohne Aufklapp-Knopf', async () => {
    const card = await make();
    card.hass = states(4 * 60000, 3600000);
    const root = card.shadowRoot!, article = root.querySelector('article')!;
    expect(article.classList.contains('quiet')).toBe(false);
    expect((root.querySelector('.door-expand') as HTMLButtonElement).hidden).toBe(true);
    card.hass = states(3 * 3600000, 2 * 60000);
    expect(article.classList.contains('quiet')).toBe(false);
    card.hass = states(3 * 3600000, 6 * 60000);
    expect(article.classList.contains('quiet')).toBe(true);
    card.remove();
  });
  test('ohne compact bleibt alles wie gehabt', async () => {
    const { FlatwhiteDoorCard } = await import('../src/extras');
    const card = document.createElement('flatwhite-door-card') as InstanceType<typeof FlatwhiteDoorCard>;
    document.body.append(card);
    card.setConfig({ doors: [{ name: 'Tür', camera: 'camera.live', ring: 'event.ring' }] });
    card.hass = states(3 * 3600000, 3600000);
    expect(card.shadowRoot!.querySelector('article')!.classList.contains('quiet')).toBe(false);
    expect(card.shadowRoot!.querySelector('.door-expand')).toBeNull();
    card.remove();
  });
});

describe('Eingang: eigene Standbild-Kamera (still)', () => {
  test('Standbild kommt von „still“, Alter aus dem timestamp, Antippen bleibt Live', async () => {
    const { FlatwhiteDoorCard, shotTime } = await import('../src/extras');
    if (!customElements.get('flatwhite-door-card')) customElements.define('flatwhite-door-card', FlatwhiteDoorCard);
    const cap = captureImages();
    try {
      const h = hass();
      h.states['camera.snap'] = ent('camera.snap', 'idle', { entity_picture: '/api/camera_proxy/camera.snap?token=s', timestamp: Math.round((Date.now() - 40000) / 1000) });
      const card = document.createElement('flatwhite-door-card') as InstanceType<typeof FlatwhiteDoorCard>;
      document.body.append(card);
      card.setConfig({ doors: [{ name: 'Wohnungstür', camera: 'camera.live', still: 'camera.snap' }] });
      card.hass = h;
      const live = card.shadowRoot!.querySelector('.snapshot') as HTMLElement;
      const src = (i: HTMLImageElement) => i.getAttribute('src') || '';
      expect(cap.made.some(i => src(i).startsWith('/api/camera_proxy/camera.live'))).toBe(false);
      const snap = cap.made.find(i => src(i).startsWith('/api/camera_proxy/camera.snap'))!;
      snap.dispatchEvent(new Event('load'));
      const tag = live.querySelector('.live-tag') as HTMLElement;
      expect(tag.textContent).toBe('40 s');
      expect(tag.classList.contains('stale')).toBe(false);
      expect(live.getAttribute('aria-label')).toBe('Wohnungstür live ansehen');
      card.remove();
    } finally { cap.restore(); }
    // ohne brauchbaren Zeitstempel: jetzt
    expect(shotTime(undefined, 5e12)).toBe(5e12);
    expect(shotTime({ attributes: { timestamp: 'x' } } as any, 5e12)).toBe(5e12);
    expect(shotTime({ attributes: { timestamp: 4e9 } } as any, 1e12)).toBe(1e12);
  });
});
