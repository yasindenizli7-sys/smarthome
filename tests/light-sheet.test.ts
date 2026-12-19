import { afterAll, afterEach, describe, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/' });
afterAll(() => GlobalRegistrator.unregister());
afterEach(() => document.body.replaceChildren());
const { lightCaps, hasLightSheet, whitePresets, activeSwatch, brightnessPct, hueDistance, openLightSheet } = await import('../src/light-sheet');

const lamp = (attrs: Record<string, unknown> = {}, state = 'on') => ({
  entity_id: 'light.wohnzimmer', state,
  attributes: { supported_color_modes: ['color_temp', 'hs'], min_color_temp_kelvin: 2000, max_color_temp_kelvin: 6500, color_mode: 'color_temp', color_temp_kelvin: 2700, brightness: 128, ...attrs },
});
const strip = (attrs: Record<string, unknown> = {}) => ({ entity_id: 'light.streifen', state: 'on', attributes: { supported_color_modes: ['hs'], color_mode: 'hs', hs_color: [225, 100], brightness: 255, ...attrs } });

function fakeHass(states: Record<string, any>) {
  const calls: { domain: string; service: string; data: any }[] = [];
  return { calls, hass: { states, connection: { connected: true }, callService: (domain: string, service: string, data: any) => { calls.push({ domain, service, data }); return Promise.resolve(); } } as any };
}
function open(states: Record<string, any>, id: string) {
  const host = document.createElement('div'); document.body.append(host);
  const shadow = host.attachShadow({ mode: 'open' });
  const opener = document.createElement('button'); shadow.append(opener);
  const f = fakeHass(states);
  const sheet = openLightSheet(opener, f.hass, id, 'Wohnzimmerlampe', { dark: true, onyx: true });
  return { ...f, sheet, shadow, q: (sel: string) => sheet.shadowRoot!.querySelector(sel) as HTMLElement | null, all: (sel: string) => [...sheet.shadowRoot!.querySelectorAll(sel)] as HTMLElement[] };
}

describe('lightCaps', () => {
  test('Wohnzimmerlampe: Helligkeit, Weißton und Farbe', () => {
    expect(lightCaps(lamp() as any)).toEqual({ brightness: true, temp: true, color: true, minK: 2000, maxK: 6500 });
  });
  test('Streifen nur mit Farbe: kein Weißton', () => {
    const c = lightCaps(strip() as any);
    expect(c.temp).toBe(false); expect(c.color).toBe(true); expect(c.brightness).toBe(true);
  });
  test('nur an/aus: kein Lichtfenster', () => {
    const e = { entity_id: 'light.flur', state: 'on', attributes: { supported_color_modes: ['onoff'] } };
    expect(lightCaps(e as any).brightness).toBe(false);
    expect(hasLightSheet(e as any)).toBe(false);
    expect(hasLightSheet(lamp() as any)).toBe(true);
    expect(hasLightSheet({ ...lamp(), entity_id: 'switch.steckdose' } as any)).toBe(false);
    expect(hasLightSheet(undefined)).toBe(false);
  });
});

describe('Helfer', () => {
  test('Weißtöne bleiben im Bereich der Lampe', () => {
    expect(whitePresets({ brightness: true, temp: true, color: false, minK: 2700, maxK: 5000 }).map(p => p.k)).toEqual([2700, 4000, 5000]);
    expect(whitePresets({ brightness: true, temp: true, color: false, minK: 3000, maxK: 3000 }).map(p => p.k)).toEqual([3000]);
  });
  test('Farbton-Abstand über 0° hinweg', () => { expect(hueDistance(350, 10)).toBe(20); expect(hueDistance(10, 350)).toBe(20); });
  test('aktive Farbe', () => {
    expect(activeSwatch(strip() as any)).toBe('Blau');
    expect(activeSwatch(strip({ hs_color: [0, 0] }) as any)).toBe('Weiß');
    expect(activeSwatch(strip({ hs_color: [90, 100] }) as any)).toBeUndefined();
    expect(activeSwatch(lamp() as any)).toBeUndefined();
    expect(activeSwatch({ ...strip(), state: 'off' } as any)).toBeUndefined();
  });
  test('Helligkeit in Prozent', () => {
    expect(brightnessPct(lamp({ brightness: 255 }) as any)).toBe(100);
    expect(brightnessPct(lamp({ brightness: 3 }) as any)).toBe(1);
    expect(brightnessPct(lamp({ brightness: null }) as any)).toBe(0);
  });
});

describe('Lichtfenster', () => {
  test('zeigt Helligkeit, Weißton und Farben und schickt die passenden Befehle', () => {
    const { q, all, calls, sheet, shadow } = open({ 'light.wohnzimmer': lamp() }, 'light.wohnzimmer');
    expect(shadow.querySelector('flatwhite-light-sheet')).toBe(sheet);
    expect(sheet.getAttribute('data-finish')).toBe('onyx');
    expect(q('dialog')!.classList.contains('dark')).toBe(true);
    expect(q('.state')!.textContent).toBe('An · 50 % · 2700 K');
    expect(q('.power-pill')!.textContent).toBe('Ausschalten');
    expect((q('.bri input') as HTMLInputElement).value).toBe('50');
    expect((q('.temp input') as HTMLInputElement).value).toBe('2700');
    expect(all('.presets .chip').map(b => b.textContent)).toEqual(['Warm', 'Neutral', 'Kalt']);
    expect(all('.presets .chip.active').map(b => b.textContent)).toEqual(['Warm']);
    expect(all('.swatch').length).toBe(8);

    const bri = q('.bri input') as HTMLInputElement; bri.value = '80'; bri.dispatchEvent(new Event('change'));
    (all('.presets .chip')[2] as HTMLButtonElement).click();
    (all('.swatch').find(b => b.getAttribute('aria-label') === 'Farbe Blau') as HTMLButtonElement).click();
    (q('.power-pill') as HTMLButtonElement).click();
    expect(calls).toEqual([
      { domain: 'light', service: 'turn_on', data: { entity_id: 'light.wohnzimmer', brightness_pct: 80 } },
      { domain: 'light', service: 'turn_on', data: { entity_id: 'light.wohnzimmer', color_temp_kelvin: 6000 } },
      { domain: 'light', service: 'turn_on', data: { entity_id: 'light.wohnzimmer', hs_color: [225, 100] } },
      { domain: 'light', service: 'turn_off', data: { entity_id: 'light.wohnzimmer' } },
    ]);
  });
  test('Streifen ohne Weißton bekommt eine Weiß-Taste', () => {
    const { q, all, calls } = open({ 'light.streifen': strip() }, 'light.streifen');
    expect(q('.temp')).toBeNull();
    expect(all('.swatch').length).toBe(9);
    expect(all('.swatch.active').map(b => b.getAttribute('aria-label'))).toEqual(['Farbe Blau']);
    (all('.swatch')[0] as HTMLButtonElement).click();
    expect(calls[0].data).toEqual({ entity_id: 'light.streifen', hs_color: [0, 0] });
  });
  test('aus und nicht erreichbar', () => {
    let r = open({ 'light.wohnzimmer': lamp({}, 'off') }, 'light.wohnzimmer');
    expect(r.q('.state')!.textContent).toBe('Aus');
    expect(r.q('.power-pill')!.textContent).toBe('Einschalten');
    document.body.replaceChildren();
    r = open({ 'light.wohnzimmer': lamp({}, 'unavailable') }, 'light.wohnzimmer');
    expect(r.q('.state')!.textContent).toBe('Nicht erreichbar');
    expect((r.q('.power-pill') as HTMLButtonElement).disabled).toBe(true);
    expect((r.q('.bri input') as HTMLInputElement).disabled).toBe(true);
  });
  test('ein Fenster je Karte, neue Zustände kommen an', async () => {
    const { sheet, shadow } = open({ 'light.wohnzimmer': lamp() }, 'light.wohnzimmer');
    const { refreshLightSheet } = await import('../src/light-sheet');
    const opener = shadow.querySelector('button')!;
    const again = openLightSheet(opener, { states: { 'light.wohnzimmer': lamp() }, connection: { connected: true }, callService: () => Promise.resolve() } as any, 'light.wohnzimmer', 'Wohnzimmerlampe', { dark: false, onyx: false });
    expect(again).toBe(sheet);
    expect(shadow.querySelectorAll('flatwhite-light-sheet').length).toBe(1);
    expect(sheet.hasAttribute('data-finish')).toBe(false);
    refreshLightSheet(shadow, { states: { 'light.wohnzimmer': lamp({ brightness: 255, color_temp_kelvin: 4000 }) }, connection: { connected: true } } as any);
    expect(sheet.shadowRoot!.querySelector('.state')!.textContent).toBe('An · 100 % · 4000 K');
  });
});
