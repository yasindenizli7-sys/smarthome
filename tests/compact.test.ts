import { afterAll, afterEach, describe, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/' });
afterAll(() => GlobalRegistrator.unregister());
afterEach(() => document.body.replaceChildren());

const { FlatwhiteControlsCard, FlatwhiteBoilerCard } = await import('../src/extras');
const { FlatwhiteAgendaCard } = await import('../src/agenda');
const { FlatwhiteHomeCard } = await import('../src/home');
if (!customElements.get('flatwhite-controls-card')) customElements.define('flatwhite-controls-card', FlatwhiteControlsCard);
if (!customElements.get('flatwhite-boiler-card')) customElements.define('flatwhite-boiler-card', FlatwhiteBoilerCard);
if (!customElements.get('flatwhite-agenda-card')) customElements.define('flatwhite-agenda-card', FlatwhiteAgendaCard);
if (!customElements.get('flatwhite-home-card')) customElements.define('flatwhite-home-card', FlatwhiteHomeCard);

const ent = (entity_id: string, state: string, attributes: Record<string, unknown> = {}) =>
  ({ entity_id, state, attributes, last_changed: new Date().toISOString(), last_updated: new Date().toISOString() });
const hass = (list: ReturnType<typeof ent>[], calls: unknown[][] = [], ws: (req: any) => unknown = () => ({})): any => ({
  connection: { connected: true },
  states: Object.fromEntries(list.map(e => [e.entity_id, e])),
  entities: {}, devices: {}, areas: {},
  callService: async (...a: unknown[]) => { calls.push(a); },
  callWS: async (req: any) => ws(req),
});
const wait = (ms = 15) => new Promise(r => setTimeout(r, ms));

describe('Schnellzugriff als Kacheln', () => {
  const setup = (calls: unknown[][]) => {
    const card = document.createElement('flatwhite-controls-card') as any;
    card.setConfig({ title: 'Schnellzugriff', tiles: true, items: [
      { entity: 'input_boolean.eco', name: 'Eco-Modus' },
      { entity: 'script.duschen', name: 'Duschen', action: 'Los', subtitle: 'Warmwasser, Bad und Schlafzimmer warm' },
      { entity: 'input_select.dauer', name: 'Dauer' },
    ] });
    document.body.append(card);
    card.hass = hass([ent('input_boolean.eco', 'on'), ent('script.duschen', 'off'), ent('input_select.dauer', '15 Minuten', { options: ['15 Minuten', '30 Minuten'] })], calls);
    return card.shadowRoot as ShadowRoot;
  };

  test('die ganze Kachel schaltet bzw. startet', () => {
    const calls: unknown[][] = [];
    const root = setup(calls);
    const tiles = [...root.querySelectorAll<HTMLElement>('.ctl.tile')];
    expect(tiles.length).toBe(3);
    expect(root.querySelector('.ctl-list.tiles')).toBeTruthy();
    tiles[0].querySelector<HTMLElement>('.app-name')!.click();
    expect(calls.at(-1)?.slice(0, 2)).toEqual(['homeassistant', 'toggle']);
    tiles[1].click();
    expect(calls.at(-1)?.slice(0, 2)).toEqual(['script', 'turn_on']);
    expect(calls.length).toBe(2);
  });

  test('Zustand und gewählter Wert stehen unter dem Namen', () => {
    const root = setup([]);
    const states = [...root.querySelectorAll<HTMLElement>('.ctl.tile .app-state')];
    expect(states[0].textContent).toBe('An');
    expect(states[1].textContent).toBe('Antippen zum Starten');
    expect(states[2].hidden).toBe(false);
    expect(states[2].textContent).toBe('15 Minuten');
    expect(root.querySelector('.ctl.tile')!.classList.contains('on')).toBe(true);
  });
});

describe('Termine knapp', () => {
  test('ohne Tagesblatt; Urlaub seit gestern steht als „läuft“ unter Heute', async () => {
    const now = new Date();
    const day = (d: number) => { const t = new Date(now); t.setDate(t.getDate() + d); return t.toISOString().slice(0, 10); };
    const ws = () => ({ response: { 'calendar.privat': { events: [
      { summary: 'Urlaub', start: day(-1), end: day(10) },
      { summary: 'Geburtstag', start: day(1), end: day(2) },
    ] } } });
    const card = document.createElement('flatwhite-agenda-card') as any;
    card.setConfig({ title: 'Termine', compact: true, limit: 3, calendars: [{ entity: 'calendar.privat' }] });
    document.body.append(card);
    card.hass = hass([ent('calendar.privat', 'on', { friendly_name: 'Privat' })], [], ws);
    await wait(30);
    card.hass = hass([ent('calendar.privat', 'on', { friendly_name: 'Privat' })], [], ws);
    const root = card.shadowRoot as ShadowRoot;
    expect(root.querySelector('.ag-compact')).toBeTruthy();
    const heads = [...root.querySelectorAll('.ag-group-day')].map(x => x.textContent);
    expect(heads).toEqual(['Heute', 'Morgen']);
    const first = root.querySelector('.ag-row')!;
    expect(first.querySelector('.ag-when')!.textContent).toBe('läuft');
    expect(first.querySelector('.ag-sum')!.textContent).toBe('Urlaub');
    // Der Zähler „in 14 Tagen“ zählt nur die kommenden Tage, nicht das schon laufende von heute.
    expect(root.querySelector('.status')!.textContent).toContain('1 Termin in 14 Tagen');
  });
});

describe('Übersicht: Karten nur, solange sie aktiv sind', () => {
  const setup = async (heating: string) => {
    const home = document.createElement('flatwhite-home-card') as any;
    home.setConfig({ compact: true, overview_when_active: ['boiler'], boiler: { entity: 'water_heater.boiler', name: 'Warmwasser', heating: 'binary_sensor.boiler_heizt' } });
    document.body.append(home);
    home.hass = hass([ent('water_heater.boiler', 'eco', { temperature: 60, current_temperature: 50 }), ent('binary_sensor.boiler_heizt', heating)]);
    await wait();
    return home.shadowRoot as ShadowRoot;
  };

  test('Boiler heizt nicht: Karte ist in der Übersicht weg', async () => {
    const root = await setup('off');
    const card = root.querySelector<HTMLElement>('.bento > [data-key="boiler"]')!;
    expect(card).toBeTruthy();
    expect(card.classList.contains('idle-away')).toBe(true);
    expect(root.querySelector('.bento')!.classList.contains('compact')).toBe(true);
  });

  test('Boiler heizt: Karte ist da', async () => {
    const root = await setup('on');
    expect(root.querySelector<HTMLElement>('.bento > [data-key="boiler"]')!.classList.contains('idle-away')).toBe(false);
  });
});

describe('Einstellungen zugeklappt (fold)', () => {
  const setup = (calls: unknown[][] = []) => {
    const card = document.createElement('flatwhite-controls-card') as any;
    card.setConfig({ title: 'Klingel & Bewegung', fold: true, items: [
      { entity: 'input_boolean.push', name: 'Push bei Bewegung' },
      { entity: 'switch.bewegung', name: 'Bewegung' },
      { entity: 'siren.gong', name: 'Gong testen', action: 'Abspielen' },
      { entity: 'input_datetime.zuletzt', name: 'Zuletzt geklingelt' },
      { entity: 'number.lautstaerke', name: 'Klingelton' },
    ] });
    document.body.append(card);
    card.hass = hass([
      ent('input_boolean.push', 'on'), ent('switch.bewegung', 'off'), ent('siren.gong', 'off'),
      ent('input_datetime.zuletzt', '2026-12-24 12:53:00', { has_date: true, has_time: true }),
      ent('number.lautstaerke', '8', { min: 0, max: 11, step: 1 }),
    ], calls);
    return { card, root: card.shadowRoot as ShadowRoot };
  };

  test('Kachel fasst zusammen: Schalter zählen (Gong nicht), dazu der erste Wert', () => {
    const { card, root } = setup();
    expect(card.classList.contains('folded')).toBe(true);
    const sum = root.querySelector('.fold-sum')!.textContent!;
    expect(sum.startsWith('1 von 2 an · ')).toBe(true);
    expect(sum).toContain('Zuletzt geklingelt');
    // Die Liste liegt im (noch geschlossenen) Fenster, nicht in der Kachel.
    const dlg = root.querySelector<HTMLDialogElement>('dialog.ctl-sheet')!;
    expect(dlg.open).toBe(false);
    expect(dlg.querySelectorAll('.ctl').length).toBe(5);
  });

  test('antippen öffnet das Fenster, Schließen-Knopf schließt; Schalten im Fenster öffnet es nicht neu', () => {
    const calls: unknown[][] = [];
    const { root } = setup(calls);
    const article = root.querySelector<HTMLElement>('article.folded')!;
    const dlg = root.querySelector<HTMLDialogElement>('dialog.ctl-sheet')!;
    article.querySelector<HTMLElement>('header')!.click();
    expect(dlg.open).toBe(true);
    expect(article.getAttribute('aria-expanded')).toBe('true');
    dlg.querySelector<HTMLButtonElement>('.switch')!.click();
    expect(calls.at(-1)?.slice(0, 2)).toEqual(['homeassistant', 'toggle']);
    dlg.querySelector<HTMLButtonElement>('.sheet-close')!.click();
    expect(dlg.open).toBe(false);
  });

  test('Datum mit Uhrzeit: Zeitpunkt statt Plus/Minus', () => {
    const { root } = setup();
    const row = [...root.querySelectorAll<HTMLElement>('.ctl')].find(r => r.textContent!.includes('Zuletzt geklingelt'))!;
    expect(row.querySelector<HTMLElement>('.stepper')!.hidden).toBe(true);
    expect(row.querySelector<HTMLElement>('.app-state')!.hidden).toBe(false);
  });

  test('Details (HA-Fenster) schließen das eigene Fenster', () => {
    const { root } = setup();
    const dlg = root.querySelector<HTMLDialogElement>('dialog.ctl-sheet')!;
    root.querySelector<HTMLElement>('article.folded header')!.click();
    expect(dlg.open).toBe(true);
    dlg.querySelector<HTMLElement>('.app-icon')!.click();
    expect(dlg.open).toBe(false);
  });
});
