import { afterAll, afterEach, describe, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/smart-home/0' });
afterAll(() => GlobalRegistrator.unregister());
afterEach(() => { document.body.replaceChildren(); localStorage.clear(); });

const { detectSetup, applySetup, saveSetup, findDoors, findBoiler, setupSignature } = await import('../src/setup');
const { FlatwhiteHomeCard } = await import('../src/home');
if (!customElements.get('flatwhite-home-card')) customElements.define('flatwhite-home-card', FlatwhiteHomeCard);

const st = (entity_id: string, state: string, attributes: Record<string, unknown> = {}) => ({ entity_id, state, attributes, last_changed: '', last_updated: '' });
/** Ein ausgedachtes Zuhause: Boiler, Ring-Klingel mit Kamera, Gegensprechanlage mit Türöffner, zwei Kalender, PS5, Android-TV. */
const home = (): any => {
  const states = [
    st('water_heater.boiler', 'eco', { friendly_name: 'Boiler' }), st('binary_sensor.boiler_is_heating', 'off', { friendly_name: 'Boiler heizt' }),
    st('binary_sensor.boiler_fault', 'off'),
    st('event.front_ding', '2026-12-20T10:00:00Z', { event_types: ['ding'], friendly_name: 'Haustür Klingeln' }),
    st('event.front_motion', '2026-12-20T10:00:00Z', { event_types: ['motion'] }),
    st('camera.front_snapshot', 'idle'), st('camera.front_live_view', 'idle'),
    st('event.intercom_ding', '2026-12-20T10:00:00Z', { event_types: ['ding'] }), st('button.intercom_open_door', 'unknown', { friendly_name: 'Tür öffnen' }),
    st('calendar.privat', 'off'), st('calendar.arbeit', 'off'), st('calendar.versteckt', 'off'),
    st('media_player.ps5', 'idle', { friendly_name: 'PS5' }),
    st('remote.wohnzimmer_tv', 'on'), st('media_player.wohnzimmer_tv', 'on'),
  ];
  const r = (device: string, platform = 'x', extra: Record<string, unknown> = {}) => ({ device_id: device, platform, ...extra });
  return {
    connection: { connected: true }, user: { is_admin: true }, areas: {}, floors: {},
    states: Object.fromEntries(states.map(s => [s.entity_id, s])),
    entities: {
      'water_heater.boiler': r('d_boiler'), 'binary_sensor.boiler_is_heating': r('d_boiler'), 'binary_sensor.boiler_fault': r('d_boiler'),
      'event.front_ding': r('d_front', 'ring'), 'event.front_motion': r('d_front', 'ring'), 'camera.front_snapshot': r('d_front', 'ring'), 'camera.front_live_view': r('d_front', 'ring'),
      'event.intercom_ding': r('d_intercom', 'ring'), 'button.intercom_open_door': r('d_intercom', 'ring'),
      'calendar.versteckt': r('d_cal', 'caldav', { hidden: true }),
      'media_player.ps5': r('d_ps5', 'playstation_network'),
      'remote.wohnzimmer_tv': r('d_tv', 'androidtv_remote'), 'media_player.wohnzimmer_tv': r('d_tv', 'androidtv_remote'),
    },
    devices: { d_front: { name: 'Haustür' }, d_intercom: { name: 'Gegensprechanlage', name_by_user: 'Vordereingang' }, d_tv: { name: 'Wohnzimmer TV' } },
    callService: async () => {},
    callWS: async () => ({}),
  };
};

describe('Einrichtungsassistent: erkennen', () => {
  test('findet Boiler mit „heizt“, aber nicht den Fehler-Sensor', () => {
    expect(findBoiler(home())).toEqual({ entity: 'water_heater.boiler', name: 'Warmwasser', heating: 'binary_sensor.boiler_is_heating' });
  });

  test('Klingeln je Gerät: Live-Kamera, Bewegung und Türöffner vom selben Gerät', () => {
    const d = findDoors(home())!;
    expect(d.doors).toEqual([
      { name: 'Haustür', ring: 'event.front_ding', camera: 'camera.front_live_view', motion: 'event.front_motion' },
      { name: 'Vordereingang', ring: 'event.intercom_ding', open: 'button.intercom_open_door' },
    ]);
  });

  test('schlägt nur vor, was die Konfiguration noch nicht hat; versteckte Kalender bleiben weg', () => {
    const all = detectSetup(home(), {});
    expect(all.map(p => p.key)).toEqual(['boiler', 'doors', 'agenda', 'games', 'remote', 'health']);
    const agenda = all.find(p => p.key === 'agenda')!.value as any;
    expect(agenda.calendars).toEqual([{ entity: 'calendar.arbeit' }, { entity: 'calendar.privat' }]);
    expect((all.find(p => p.key === 'remote')!.value as any)).toEqual({ name: 'Wohnzimmer TV', keys: 'remote.wohnzimmer_tv', player: 'media_player.wohnzimmer_tv' });
    const some = detectSetup(home(), { boiler: { entity: 'water_heater.anderer' }, health: {} });
    expect(some.map(p => p.key)).toEqual(['doors', 'agenda', 'games', 'remote']);
  });

  test('übernehmen überschreibt nichts Vorhandenes', () => {
    const list = detectSetup(home(), {});
    const next = applySetup({ type: 'custom:flatwhite-home-card', boiler: { entity: 'water_heater.mein' } }, list);
    expect(next.boiler).toEqual({ entity: 'water_heater.mein' });
    expect(next.games).toEqual([{ entity: 'media_player.ps5', name: 'PS5' }]);
  });
});

describe('Einrichtungsassistent: speichern', () => {
  test('in die eine Karte des Dashboards', async () => {
    const h = home(); const saved: any[] = [];
    const dash = { views: [{ cards: [{ type: 'custom:flatwhite-home-card', weather: 'weather.home' }] }] };
    h.callWS = async (req: any) => {
      if (req.type === 'lovelace/dashboards/list') return [{ url_path: 'smart-home', mode: 'storage' }];
      if (req.type === 'lovelace/config') return dash;
      if (req.type === 'lovelace/config/save') { saved.push(req); return null; }
    };
    const chosen = detectSetup(h, {}).filter(p => p.key === 'agenda' || p.key === 'games');
    const r = await saveSetup(h, chosen, { pathname: '/smart-home/0' });
    expect(r).toEqual({ ok: true });
    expect(saved[0].url_path).toBe('smart-home');
    const card = saved[0].config.views[0].cards[0];
    expect(card.weather).toBe('weather.home');
    expect(card.games).toEqual([{ entity: 'media_player.ps5', name: 'PS5' }]);
    expect(card.agenda.calendars.length).toBe(2);
  });

  test('YAML-Dashboard: Text zum Einfügen statt Speichern', async () => {
    const h = home(); let wrote = false;
    h.callWS = async (req: any) => { if (req.type === 'lovelace/dashboards/list') return [{ url_path: 'smart-home', mode: 'yaml' }]; if (req.type === 'lovelace/config/save') wrote = true; return {}; };
    const chosen = detectSetup(h, {}).filter(p => p.key === 'games');
    const r = await saveSetup(h, chosen, { pathname: '/smart-home/0' }) as any;
    expect(r.ok).toBe(false); expect(r.reason).toBe('yaml-mode'); expect(wrote).toBe(false);
    expect(JSON.parse(r.yaml)).toEqual({ games: [{ entity: 'media_player.ps5', name: 'PS5' }] });
  });
});

/** Schlank für die Übersicht: nur, was keine eigene Karte baut (Boiler, Klingel ohne Kamera, Kalender). */
const lean = (): any => {
  const h = home();
  for (const id of Object.keys(h.states)) if (/^(camera|media_player|remote)\./.test(id) || id === 'event.front_ding' || id === 'event.front_motion') delete h.states[id];
  return h;
};

describe('Einrichtungsassistent: Hinweis in der Übersicht', () => {
  const mount = async (hass: any, config: Record<string, unknown> = {}) => {
    const card = document.createElement('flatwhite-home-card') as any;
    card.setConfig(config); document.body.append(card); card.hass = hass;
    await new Promise(r => setTimeout(r, 15));
    return card.shadowRoot as ShadowRoot;
  };

  test('Admin sieht „Neu gefunden“; „Später“ blendet ihn aus, bis etwas Neues dazukommt', async () => {
    const h = lean();
    const root = await mount(h);
    const banner = root.querySelector<HTMLElement>('.setup-banner')!;
    expect(banner.hidden).toBe(false);
    expect(root.querySelector('.setup-detail')!.textContent).toBe('Warmwasser · Klingel und Tür · Termine · Systemstatus');
    banner.querySelector<HTMLButtonElement>('.setup-later')!.click();
    expect(banner.hidden).toBe(true);
    expect(localStorage.getItem('flatwhite-setup-later')).toBe(setupSignature(detectSetup(h, {})));
  });

  test('ohne Admin-Rechte kein Hinweis', async () => {
    const h = lean(); h.user = { is_admin: false };
    const root = await mount(h);
    expect(root.querySelector<HTMLElement>('.setup-banner')!.hidden).toBe(true);
  });

  test('Einrichten öffnet die Auswahl mit allen Vorschlägen angehakt', async () => {
    const root = await mount(lean(), { health: { room: 'system' } });
    root.querySelector<HTMLButtonElement>('.setup-go')!.click();
    const d = root.querySelector<HTMLDialogElement>('dialog.setup-sheet')!;
    expect(d).toBeTruthy();
    const rows = [...d.querySelectorAll('.setup-item')];
    expect(rows.map(r => r.querySelector('strong')!.textContent)).toEqual(['Warmwasser', 'Klingel und Tür', 'Termine']);
    expect(rows.every(r => (r.querySelector('input') as HTMLInputElement).checked)).toBe(true);
  });
});
