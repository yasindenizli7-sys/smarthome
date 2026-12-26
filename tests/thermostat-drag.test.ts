import { afterAll, afterEach, describe, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/' });
afterAll(() => GlobalRegistrator.unregister());
afterEach(() => { document.body.replaceChildren(); });

const { RoomThermostat, dialPoint, dialFraction } = await import('../src/thermostat');
const { ClimateControls } = await import('../src/climate');

const wait = (ms: number) => new Promise(r => setTimeout(r, ms));

/** Ein Heizkörper im Wochenplan, Ziel 20,5 °C. */
const setup = () => {
  const calls: any[] = [];
  const hass: any = {
    connection: { connected: true },
    states: {
      'climate.kueche': { entity_id: 'climate.kueche', state: 'auto', attributes: { hvac_modes: ['auto', 'heat'], temperature: 20.5, current_temperature: 21, min_temp: 5, max_temp: 30, target_temp_step: 0.5 }, last_changed: '', last_updated: '' },
    },
    callService: async (...args: any[]) => { calls.push(args); },
  };
  const controls = new ClimateControls(() => hass, () => {}, () => {});
  const t = new RoomThermostat([{ entity: 'climate.kueche', name: 'Küche', room: 'kuche' } as any], controls, { roomName: () => 'Küche', roomTemp: () => undefined, hidden: new Set() });
  document.body.append(t.element);
  t.data = hass;
  const ring = t.element.querySelector('.thermo-ring') as any;
  const grip = t.element.querySelector('.thermo-grip') as HTMLElement;
  // Regler 200 × 200 px: Bildschirm-Punkte = SVG-Punkte
  ring.getBoundingClientRect = () => ({ left: 0, top: 0, width: 200, height: 200, right: 200, bottom: 200, x: 0, y: 0 });
  return { calls, ring, grip, card: t.element.querySelector('.thermo') as HTMLElement };
};
const pe = (type: string, x: number, y: number, pointerType = 'touch') => new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 7, pointerType, clientX: x, clientY: y } as any);
/** Punkt auf dem Ring für eine Temperatur (5–30 °C). */
const on = (deg: number) => dialPoint(dialFraction(deg, 5, 30), 80);

describe('Raum-Regler: kein Verstellen aus Versehen', () => {
  test('Wisch mit dem Finger über den Ring (nicht am Knopf) verstellt nichts', async () => {
    const { calls, ring } = setup();
    const a = on(24), b = on(26);
    ring.dispatchEvent(pe('pointerdown', a.x, a.y));
    ring.dispatchEvent(pe('pointermove', b.x, b.y));
    ring.dispatchEvent(pe('pointerup', b.x, b.y));
    await wait(350);
    expect(calls).toEqual([]);
  });

  test('Tippen auf den Knopf ohne Bewegung sendet nichts', async () => {
    const { calls, grip } = setup();
    const k = on(20.5);
    grip.dispatchEvent(pe('pointerdown', k.x, k.y));
    grip.dispatchEvent(pe('pointermove', k.x + 2, k.y + 1));
    grip.dispatchEvent(pe('pointerup', k.x + 2, k.y + 1));
    await wait(350);
    expect(calls).toEqual([]);
  });

  test('abgebrochener Wisch am Knopf (Browser scrollt) sendet nichts', async () => {
    const { calls, grip, card } = setup();
    const k = on(20.5), z = on(24);
    grip.dispatchEvent(pe('pointerdown', k.x, k.y));
    grip.dispatchEvent(pe('pointermove', z.x, z.y));
    expect(card.querySelector('.thermo-target')!.textContent).toContain('24');
    grip.dispatchEvent(pe('pointercancel', z.x, z.y));
    await wait(350);
    expect(calls).toEqual([]);
    expect(card.classList.contains('dragging')).toBe(false);
    expect(card.querySelector('.thermo-target')!.textContent).toContain('20,5');
  });

  test('Ziehen am Knopf und Loslassen setzt das neue Ziel', async () => {
    const { calls, grip } = setup();
    const k = on(20.5), z = on(22);
    grip.dispatchEvent(pe('pointerdown', k.x, k.y));
    grip.dispatchEvent(pe('pointermove', z.x, z.y));
    grip.dispatchEvent(pe('pointerup', z.x, z.y));
    await wait(350);
    expect(calls).toEqual([['climate', 'set_temperature', { entity_id: 'climate.kueche', temperature: 22 }]]);
  });

  test('mit der Maus setzt ein Klick auf den Ring weiterhin das Ziel', async () => {
    const { calls, ring } = setup();
    const a = on(19);
    ring.dispatchEvent(pe('pointerdown', a.x, a.y, 'mouse'));
    ring.dispatchEvent(pe('pointerup', a.x, a.y, 'mouse'));
    await wait(350);
    expect(calls).toEqual([['climate', 'set_temperature', { entity_id: 'climate.kueche', temperature: 19 }]]);
  });

  test('Griff sitzt auf dem Knopf', () => {
    const { grip } = setup();
    const k = on(20.5);
    expect(parseFloat(grip.style.left)).toBeCloseTo(k.x / 2, 1);
    expect(parseFloat(grip.style.top)).toBeCloseTo(k.y / 2, 1);
  });
});
