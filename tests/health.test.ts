import { afterAll, describe, expect, setSystemTime, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/' });
afterAll(() => GlobalRegistrator.unregister());
const { referencedEntities, offline, batteries, updates, ago, backupAge } = await import('../src/health-data');

const NOW = new Date(2026, 11, 18, 12, 0).getTime();
const ent = (entity_id: string, state: string, attributes: Record<string, unknown> = {}, minutesAgo = 5) =>
  ({ entity_id, state, attributes, last_changed: new Date(NOW - minutesAgo * 60000).toISOString() });

const hass = (): any => ({
  states: {
    'light.sofa': ent('light.sofa', 'on'),
    'switch.plug_a': ent('switch.plug_a', 'unavailable', {}, 120),
    'sensor.plug_a_power': ent('sensor.plug_a_power', 'unavailable', {}, 180),
    'button.restart': ent('button.restart', 'unknown'),
    'light.cloud': ent('light.cloud', 'unavailable'),
    'sensor.door_battery': ent('sensor.door_battery', '12', { device_class: 'battery', friendly_name: 'Haustür Batterie', unit_of_measurement: '%' }),
    'sensor.brush_battery': ent('sensor.brush_battery', '93', { device_class: 'battery', friendly_name: 'Zahnbürste Akku' }),
    'binary_sensor.trv_battery': ent('binary_sensor.trv_battery', 'off', { device_class: 'battery', friendly_name: 'Access Point Küche Batteriestand' }),
    'binary_sensor.window_battery': ent('binary_sensor.window_battery', 'on', { device_class: 'battery', friendly_name: 'Fenster Batteriestand' }),
    'sensor.phone_battery': ent('sensor.phone_battery', '8', { device_class: 'battery', friendly_name: 'iPhone von Alex Batterie' }),
    'sensor.hidden_battery': ent('sensor.hidden_battery', '5', { device_class: 'battery', friendly_name: 'Alt Batterie' }),
    'sensor.ring_battery': ent('sensor.ring_battery', 'unknown', { device_class: 'battery', friendly_name: 'Klingel Batterie' }),
    'update.core': ent('update.core', 'off', { title: 'Home Assistant Core' }),
    'update.server': ent('update.server', 'on', { friendly_name: 'proxmox Software-Update', installed_version: '9.3.1', latest_version: '9.3.2' }),
    'sensor.backup_last': ent('sensor.backup_last', new Date(NOW - 7 * 3600000).toISOString(), { device_class: 'timestamp' }),
  },
  entities: {
    'switch.plug_a': { entity_id: 'switch.plug_a', device_id: 'dev_plug' },
    'sensor.plug_a_power': { entity_id: 'sensor.plug_a_power', device_id: 'dev_plug' },
    'sensor.hidden_battery': { entity_id: 'sensor.hidden_battery', hidden: true },
    'sensor.phone_battery': { entity_id: 'sensor.phone_battery', platform: 'mobile_app' },
  },
  devices: { dev_plug: { id: 'dev_plug', name: 'Kühlschrank-Steckdose' } },
  connection: { connected: true },
  callService: async () => undefined,
});

describe('Systemstatus: Rechnung', () => {
  test('Entitäten aus der Dashboard-Konfiguration, ohne die bewusst ausgeschlossenen', () => {
    const ids = referencedEntities({
      lights: [{ entity: 'light.sofa' }], controls: [{ items: [{ entity: 'switch.plug_a' }, { entity: 'binary_sensor.window_battery' }] }],
      exclude: ['light.cloud'], customise: { hidden_entities: ['light.hidden'] }, cards: [{ card: { type: 'custom:philips-tv-remote', entity: 'media_player.tv' } }],
      daily: 'https://example.com', icon: 'mdi:lightbulb',
    });
    expect(ids).toEqual(['binary_sensor.window_battery', 'light.sofa', 'media_player.tv', 'switch.plug_a']);
  });
  test('Nicht erreichbar: ein Gerät einmal, „unknown“ zählt nicht, fehlende werden gemeldet', () => {
    const r = offline(hass(), ['light.sofa', 'switch.plug_a', 'sensor.plug_a_power', 'button.restart', 'light.gone']);
    expect(r.checked).toBe(4);
    expect(r.offline).toEqual([{ key: 'dev_plug', name: 'Kühlschrank-Steckdose', entity: 'switch.plug_a', since: NOW - 180 * 60000, count: 2 }]);
    expect(r.missing).toEqual([{ entity: 'light.gone' }]);
    expect(offline(hass(), ['switch.plug_a', 'sensor.plug_a_power'], { exclude: ['switch.plug_a', 'sensor.plug_a_power'] }).offline).toEqual([]);
  });
  test('Batterien: schwächste zuerst, ohne Handys, ausgeblendete und unbekannte', () => {
    const list = batteries(hass(), { names: { 'binary_sensor.trv_battery': 'Thermostat Küche' } });
    expect(list.map(b => [b.name, b.level, b.low])).toEqual([
      ['Haustür', 12, true], ['Fenster', undefined, true], ['Zahnbürste', 93, false], ['Thermostat Küche', undefined, false],
    ]);
    expect(batteries(hass(), { low: 10 }).filter(b => b.low).map(b => b.name)).toEqual(['Fenster']);
  });
  test('Updates mit Versionen, Name ohne „Software-Update“', () => {
    expect(updates(hass())).toEqual([{ entity: 'update.server', name: 'Proxmox', from: '9.3.1', to: '9.3.2' }]);
  });
  test('Zeitangaben', () => {
    expect(ago(NOW - 30000, NOW)).toBe('gerade eben');
    expect(ago(NOW - 12 * 60000, NOW)).toBe('vor 12 Min.');
    expect(ago(NOW - 7 * 3600000, NOW)).toBe('vor 7 h');
    expect(ago(NOW - 50 * 3600000, NOW)).toBe('vor 2 Tagen');
    expect(backupAge(hass().states['sensor.backup_last'], NOW)).toBeCloseTo(7, 5);
    expect(backupAge(ent('sensor.x', 'unknown'), NOW)).toBeUndefined();
  });
});

describe('Systemstatus: Karte', () => {
  test('zeigt Kacheln, Hinweise und Batterien; Klick öffnet die Details', async () => {
    /* Die Testdaten hängen an NOW; ohne feste Uhr wäre das Backup nach ein paar Tagen „zu alt“ und der Test fiele je nach Datum. */
    setSystemTime(new Date(NOW));
    const { FlatwhiteHealthCard } = await import('../src/health');
    if (!customElements.get('flatwhite-health-card')) customElements.define('flatwhite-health-card', FlatwhiteHealthCard);
    const card = document.createElement('flatwhite-health-card') as InstanceType<typeof FlatwhiteHealthCard>;
    document.body.append(card);
    card.setConfig({ entities: ['light.sofa', 'switch.plug_a', 'sensor.plug_a_power'], backup: 'sensor.backup_last' });
    card.hass = hass();
    const root = card.shadowRoot!;
    const tiles = [...root.querySelectorAll('.hl-tile')].map(t => [t.getAttribute('data-s'), t.querySelector('.hl-value')!.textContent]);
    expect(tiles).toEqual([['bad', '1/3'], ['bad', '2 schwach'], ['warn', '1'], ['ok', expect.stringMatching(/^vor \d+ h$/)]]);
    expect(root.querySelector('.extra')!.getAttribute('data-state')).toBe('bad');
    expect(root.querySelector('.status')!.textContent).toBe('1 Gerät antwortet nicht · 2 Batterien schwach · 1 Update wartet');
    const issues = [...root.querySelectorAll('.hl-issue .hl-title')].map(t => t.textContent);
    expect(issues).toEqual(['Kühlschrank-Steckdose', 'Haustür', 'Fenster', 'Proxmox']);
    let opened = '';
    card.addEventListener('hass-more-info', e => { opened = (e as CustomEvent).detail.entityId; });
    (root.querySelector('.hl-issue') as HTMLButtonElement).click();
    expect(opened).toBe('switch.plug_a');
    expect(root.querySelectorAll('.hl-bat').length).toBe(4);
    card.remove();
    setSystemTime();
  });
  test('alles gut: grüner Zustand und kurzer Satz', async () => {
    const { FlatwhiteHealthCard } = await import('../src/health');
    const card = document.createElement('flatwhite-health-card') as InstanceType<typeof FlatwhiteHealthCard>;
    document.body.append(card);
    card.setConfig({ entities: ['light.sofa'], exclude: ['update.server', 'sensor.door_battery', 'binary_sensor.window_battery'] });
    card.hass = hass();
    const root = card.shadowRoot!;
    expect(root.querySelector('.extra')!.getAttribute('data-state')).toBe('ok');
    expect(root.querySelector('.status')!.textContent).toBe('Alles in Ordnung · 1 Entität antwortet');
    expect((root.querySelector('.hl-issues') as HTMLElement).hidden).toBe(true);
    card.remove();
  });
});
