import { afterAll, describe, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/' });
afterAll(() => GlobalRegistrator.unregister());
const { mergeOrder, arrangeOrder, ArrangeStore, ARRANGE_KEY } = await import('../src/arrange');

describe('Anordnen: Reihenfolge', () => {
  const defaults = ['climate', 'lights', 'tv', 'media', 'controls:Schnellzugriff', 'boiler', 'doors', 'agenda', 'weather'];

  test('ohne eigene Anordnung gilt die Grundreihenfolge', () => {
    expect(mergeOrder(defaults)).toEqual(defaults);
    expect(arrangeOrder(defaults, undefined, new Map(), true)).toEqual(defaults);
  });

  test('eigene Anordnung: Weggefallenes raus, Neues hinter seinen Vorgänger', () => {
    const saved = ['weather', 'climate', 'alt', 'boiler', 'lights'];
    expect(mergeOrder(['climate', 'lights', 'tv', 'boiler', 'weather'], saved)).toEqual(['weather', 'climate', 'boiler', 'lights', 'tv']);
    // Ganz vorne Neues ohne Vorgänger kommt an den Anfang.
    expect(mergeOrder(['neu', 'a', 'b'], ['b', 'a'])).toEqual(['neu', 'b', 'a']);
    // Doppelte Einträge zählen einmal.
    expect(mergeOrder(['a', 'b'], ['b', 'b', 'a'])).toEqual(['b', 'a']);
  });

  test('Aktives rutscht nach oben, nach Dringlichkeit, sonst stabil', () => {
    const active = new Map([['lights', 3], ['tv', 1], ['doors', 0]]);
    expect(arrangeOrder(defaults, undefined, active, true)).toEqual(['doors', 'tv', 'lights', 'climate', 'media', 'controls:Schnellzugriff', 'boiler', 'agenda', 'weather']);
    const tie = new Map([['boiler', 4], ['media', 4]]);
    expect(arrangeOrder(defaults, undefined, tie, true).slice(0, 2)).toEqual(['media', 'boiler']);
  });

  test('„Aktives nach oben“ aus: nur die eigene Reihenfolge', () => {
    const mine = ['weather', ...defaults.filter(k => k !== 'weather')];
    expect(arrangeOrder(defaults, mine, new Map([['tv', 1]]), false)).toEqual(mine);
  });

  test('Aktives, das es auf der Seite nicht gibt, ändert nichts', () => {
    expect(arrangeOrder(['a', 'b'], undefined, new Map([['tv', 1]]), true)).toEqual(['a', 'b']);
  });
});

describe('Anordnen: Speichern', () => {
  test('liest die lokale Kopie, lädt das Benutzerprofil und speichert in beide', async () => {
    localStorage.setItem(ARRANGE_KEY, JSON.stringify({ v: 1, boost: false, order: { home: ['b', 'a'] } }));
    let changed = 0;
    const store = new ArrangeStore(() => changed++);
    expect(store.prefs.boost).toBe(false);
    expect(store.prefs.order.home).toEqual(['b', 'a']);
    const sent: any[] = [];
    const hass: any = { states: {}, callService: async () => {}, callWS: async (m: any) => { sent.push(m); return m.type === 'frontend/get_user_data' ? { value: { v: 1, boost: true, order: { home: ['a', 'b'], bad: ['x'] } } } : null; } };
    await store.load(hass);
    expect(changed).toBe(1);
    expect(store.prefs.boost).toBe(true);
    expect(store.prefs.order.bad).toEqual(['x']);
    await store.load(hass); // nur einmal je Karte
    expect(sent.filter(m => m.type === 'frontend/get_user_data').length).toBe(1);
    await store.save(hass, { v: 1, boost: true, order: { home: ['b'] } });
    expect(sent.at(-1)).toEqual({ type: 'frontend/set_user_data', key: ARRANGE_KEY, value: { v: 1, boost: true, order: { home: ['b'] } } });
    expect(JSON.parse(localStorage.getItem(ARRANGE_KEY)!).order.home).toEqual(['b']);
  });

  test('kaputte Daten werden zur leeren Anordnung', () => {
    localStorage.setItem(ARRANGE_KEY, '{kaputt');
    const store = new ArrangeStore(() => {});
    expect(store.prefs).toEqual({ v: 1, boost: true, order: {} });
  });
});
