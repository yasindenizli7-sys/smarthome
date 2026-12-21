import { describe, expect, test } from 'bun:test';
import { cleanSummary, parseEvents, parseWhen, today, upcoming, nextEvent, nextText, dayLabel, dayDistance, timeText, timelineWindow, place, lanes, multiDay, addDays, dayOf } from '../src/agenda-data';

/* Läuft mit TZ=Europe/Dublin (bun run test): im Winter UTC+0, im Sommer UTC+1. */
const at = (s: string) => new Date(s).getTime();
const NOW = at('2026-12-11T09:00:00');
const RESPONSE = {
  'calendar.a': { events: [
    { start: '2026-12-14T14:00:00+00:00', end: '2027-01-08T15:00:00+00:00', summary: 'Urlaub' },
    { start: '2026-12-21T13:00:00+00:00', end: '2026-12-21T14:00:00+00:00', summary: 'Treffen', location: 'Café' },
    { start: '2026-12-27', end: '2026-12-28', summary: 'Geburtstag' },
  ] },
  'calendar.b': { events: [
    { start: '2026-12-11T10:00:00+00:00', end: '2026-12-11T11:30:00+00:00', summary: 'Zahnarzt' },
    { start: '2026-12-11', end: '2026-12-12', summary: 'Müll' },
    { start: '2026-12-11T08:00:00+00:00', end: '2026-12-11T08:30:00+00:00', summary: '  ' },
  ] },
};

describe('Termine', () => {
  test('liest ganztägige Tage als lokale Mitternacht und Zeitpunkte mit Zone', () => {
    expect(parseWhen('2026-12-27')).toEqual({ t: new Date(2026, 11, 27).getTime(), date: true });
    expect(parseWhen('2026-12-21T13:00:00+01:00')).toEqual({ t: Date.UTC(2026, 11, 21, 12), date: false });
    expect(parseWhen('')).toBeUndefined();
    expect(parseWhen('kaputt')).toBeUndefined();
  });

  test('sortiert alle Kalender zusammen, Ganztägiges zuerst', () => {
    const ev = parseEvents(RESPONSE, ['calendar.a', 'calendar.b']);
    expect(ev.map(e => e.summary)).toEqual(['Müll', 'Termin', 'Zahnarzt', 'Urlaub', 'Treffen', 'Geburtstag']);
    expect(ev.find(e => e.summary === 'Treffen')).toMatchObject({ cal: 0, location: 'Café', allDay: false });
    expect(ev.find(e => e.summary === 'Zahnarzt')!.cal).toBe(1);
    expect(parseEvents(undefined, ['calendar.a'])).toEqual([]);
  });

  test('heute zeigt auch Laufendes, die Liste jeden Termin an seinem ersten Tag', () => {
    const ev = parseEvents(RESPONSE, ['calendar.a', 'calendar.b']);
    expect(today(ev, NOW).map(e => e.summary)).toEqual(['Müll', 'Termin', 'Zahnarzt']);
    const later = at('2026-12-16T12:00:00');
    expect(today(ev, later).map(e => e.summary)).toEqual(['Urlaub']);
    const groups = upcoming(ev, NOW, 14);
    expect(groups.map(g => [new Date(g.day).getDate(), g.events.map(e => e.summary)])).toEqual([[14, ['Urlaub']], [21, ['Treffen']]]);
    expect(upcoming(ev, NOW, 30).at(-1)!.events[0].summary).toBe('Geburtstag');
  });

  test('der nächste Termin: was läuft, sonst was beginnt; ein laufender Urlaub zählt nicht', () => {
    const ev = parseEvents(RESPONSE, ['calendar.a', 'calendar.b']);
    expect(nextEvent(ev, NOW)!.summary).toBe('Zahnarzt');
    expect(nextText(nextEvent(ev, NOW), NOW)).toBe('10:00 · Zahnarzt');
    expect(nextText(nextEvent(ev, at('2026-12-11T10:15:00')), at('2026-12-11T10:15:00'))).toBe('Jetzt · Zahnarzt');
    const t = at('2026-12-15T09:00:00');
    expect(nextEvent(ev, t)!.summary).toBe('Treffen');
    expect(nextText(nextEvent(ev, t), t)).toBe('Mo 21.12. 13:00 · Treffen');
    expect(nextText(undefined, NOW)).toBe('');
  });

  test('Tagesnamen und Zeitangaben', () => {
    expect(dayLabel(NOW, NOW)).toBe('Heute');
    expect(dayLabel(addDays(dayOf(NOW), 1), NOW)).toBe('Morgen');
    expect(dayLabel(addDays(dayOf(NOW), 2), NOW)).toBe('Übermorgen');
    expect(dayLabel(addDays(dayOf(NOW), 3), NOW)).toBe('Mo 14.12.');
    expect(dayDistance(addDays(dayOf(NOW), 1), NOW)).toBe('');
    expect(dayDistance(addDays(dayOf(NOW), 10), NOW)).toBe('in 10 Tagen');
    const ev = parseEvents(RESPONSE, ['calendar.a', 'calendar.b']);
    const urlaub = ev.find(e => e.summary === 'Urlaub')!, geb = ev.find(e => e.summary === 'Geburtstag')!, arzt = ev.find(e => e.summary === 'Zahnarzt')!;
    expect(multiDay(urlaub)).toBe(true);
    expect(multiDay(geb)).toBe(false);
    expect(timeText(arzt, dayOf(NOW))).toBe('10:00–11:30');
    expect(timeText(geb, dayOf(geb.start))).toBe('ganztägig');
    expect(timeText(urlaub, dayOf(urlaub.start))).toBe('ab 14:00 · bis 8. Jan');
    expect(timeText(urlaub, at('2026-12-20T00:00:00'))).toBe('bis 8. Jan');
  });

  test('Zeitleiste: 7–22 Uhr, erweitert um frühe Termine; Lage und Spuren', () => {
    const day = dayOf(NOW);
    const ev = parseEvents(RESPONSE, ['calendar.a', 'calendar.b']);
    const w = timelineWindow(today(ev, NOW), day);
    expect([w.from, w.to]).toEqual([7, 22]);
    const early = parseEvents({ x: { events: [{ start: '2026-12-11T05:30:00+00:00', end: '2026-12-11T06:00:00+00:00', summary: 'Flug' }, { start: '2026-12-11T22:00:00+00:00', end: '2026-12-11T23:15:00+00:00', summary: 'Spät' }] } }, ['x']);
    expect([timelineWindow(early, day).from, timelineWindow(early, day).to]).toEqual([5, 24]);
    const arzt = ev.find(e => e.summary === 'Zahnarzt')!;
    const p = place(arzt, w);
    expect(p.left).toBeCloseTo(3 / 15 * 100, 5);
    expect(p.width).toBeCloseTo(1.5 / 15 * 100, 5);
    const overlap = parseEvents({ x: { events: [
      { start: '2026-12-11T10:00:00+00:00', end: '2026-12-11T11:00:00+00:00', summary: 'A' },
      { start: '2026-12-11T10:30:00+00:00', end: '2026-12-11T12:00:00+00:00', summary: 'B' },
      { start: '2026-12-11T11:00:00+00:00', end: '2026-12-11T11:30:00+00:00', summary: 'C' },
    ] } }, ['x']);
    expect(lanes(overlap)).toEqual([0, 1, 0]);
  });

  test('Tage weiterzählen klappt über die Zeitumstellung', () => {
    const spring = new Date(2027, 2, 27).getTime();
    expect(new Date(addDays(spring, 1)).getDate()).toBe(28);
    expect(new Date(addDays(spring, 2)).getDate()).toBe(29);
    expect(new Date(addDays(spring, 2)).getHours()).toBe(0);
  });
});

test('Kopier-Zusatz „(Clone)“ verschwindet aus dem Titel', () => {
  expect(cleanSummary('URLAUB (Clone)')).toBe('URLAUB');
  expect(cleanSummary('Berkün hat Geburtstag (clone) ')).toBe('Berkün hat Geburtstag');
  expect(cleanSummary('Zahnarzt (Kopie)')).toBe('Zahnarzt');
  expect(cleanSummary('Clone Wars (Film)')).toBe('Clone Wars (Film)');
  expect(cleanSummary('(Clone)')).toBe('Termin');
  expect(cleanSummary(undefined)).toBe('Termin');
});
