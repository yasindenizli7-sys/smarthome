/* Flatwhite DE: Termine aus Home-Assistant-Kalendern – reine Hilfsfunktionen (ohne DOM), damit sie testbar sind. */

export interface AgendaEvent {
  /** Index des Kalenders in der Konfiguration */
  cal: number;
  summary: string;
  start: number;
  end: number;
  allDay: boolean;
  location?: string;
  description?: string;
}

const DAY = 86400000;
const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const WD_LONG = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const MON = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
const MON_LONG = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

/** Beginn des Kalendertags (lokale Zeit). */
export const dayOf = (t: number) => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); };
/** Beginn des Kalendertags n Tage später; über Sommer-/Winterzeit hinweg richtig. */
export const addDays = (day: number, n: number) => { const d = new Date(day); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n).getTime(); };

/** „2026-12-27“ (ganztägig) ist Mitternacht in lokaler Zeit; Zeitpunkte mit Zone gelten, wie sie sind. */
export function parseWhen(v: unknown): { t: number; date: boolean } | undefined {
  if (typeof v !== 'string' || !v) return undefined;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  if (m) return { t: new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).getTime(), date: true };
  const t = Date.parse(v);
  return Number.isFinite(t) ? { t, date: false } : undefined;
}

/** Antwort von calendar.get_events ({ "calendar.x": { events: [...] } }) in eine sortierte Liste. */
export function parseEvents(response: unknown, entities: string[]): AgendaEvent[] {
  const out: AgendaEvent[] = [];
  const res = (response && typeof response === 'object' ? response : {}) as Record<string, { events?: unknown[] }>;
  entities.forEach((id, cal) => {
    for (const raw of res[id]?.events || []) {
      const e = raw as Record<string, unknown>;
      const s = parseWhen(e.start), f = parseWhen(e.end);
      if (!s) continue;
      const allDay = s.date;
      const end = f && f.t > s.t ? f.t : allDay ? addDays(s.t, 1) : s.t;
      out.push({
        cal, summary: cleanSummary(e.summary), start: s.t, end, allDay,
        location: typeof e.location === 'string' && e.location.trim() ? e.location.trim() : undefined,
        description: typeof e.description === 'string' && e.description.trim() ? e.description.trim() : undefined,
      });
    }
  });
  return out.sort((a, b) => a.start - b.start || Number(b.allDay) - Number(a.allDay) || a.end - b.end || a.summary.localeCompare(b.summary));
}

/** Dauert länger als einen Kalendertag (z. B. Urlaub). */
export const multiDay = (e: AgendaEvent) => e.allDay ? e.end - e.start > DAY + 3600000 : dayOf(e.start) !== dayOf(e.end - 1);
/** Berührt der Termin den Tag? */
export const onDay = (e: AgendaEvent, day: number) => e.start < addDays(day, 1) && e.end > day;

/** Heute: alles, was heute stattfindet – auch ein Urlaub, der schon läuft. */
export function today(events: AgendaEvent[], now: number) {
  const day = dayOf(now);
  return events.filter(e => onDay(e, day));
}

/** Die kommenden Tage (ab morgen) mit ihren Terminen; jeder Termin steht an seinem ersten Tag. */
export function upcoming(events: AgendaEvent[], now: number, days: number) {
  const from = addDays(dayOf(now), 1), to = addDays(dayOf(now), days + 1);
  const groups = new Map<number, AgendaEvent[]>();
  for (const e of events) {
    if (e.start < from || e.start >= to) continue;
    const d = dayOf(e.start);
    if (!groups.has(d)) groups.set(d, []);
    groups.get(d)!.push(e);
  }
  return [...groups.entries()].sort((a, b) => a[0] - b[0]).map(([day, list]) => ({ day, events: list }));
}

/** Der nächste Termin, der noch nicht vorbei ist: was gerade läuft, sonst was als Nächstes beginnt. Mehrtägiges (Urlaub) überspringt er, solange es läuft. */
export function nextEvent(events: AgendaEvent[], now: number) {
  const running = events.find(e => !e.allDay && !multiDay(e) && e.start <= now && e.end > now);
  if (running) return running;
  return events.find(e => e.start > now) || events.find(e => e.allDay && e.end > now && !multiDay(e));
}

/** Heute, Morgen, Übermorgen oder „Mo 14.12.“ */
export function dayLabel(day: number, now: number) {
  const diff = Math.round((dayOf(day) - dayOf(now)) / DAY);
  if (diff === 0) return 'Heute';
  if (diff === 1) return 'Morgen';
  if (diff === 2) return 'Übermorgen';
  const d = new Date(day);
  return `${WD[d.getDay()]} ${d.getDate()}.${d.getMonth() + 1}.`;
}
/** „in 3 Tagen“ für die Liste; leer für heute und morgen. */
export function dayDistance(day: number, now: number) {
  const diff = Math.round((dayOf(day) - dayOf(now)) / DAY);
  return diff >= 2 ? `in ${diff} Tagen` : '';
}
export const clock = (t: number) => { const d = new Date(t); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
export const shortDate = (t: number) => { const d = new Date(t); return `${d.getDate()}. ${MON[d.getMonth()]}`; };
export const longDay = (t: number) => { const d = new Date(t); return { weekday: WD_LONG[d.getDay()], month: MON_LONG[d.getMonth()], date: d.getDate() }; };

/** Uhrzeit oder Spanne: „14:00–15:30“, „ganztägig“, „bis 8. Jan“. */
export function timeText(e: AgendaEvent, day: number) {
  if (multiDay(e)) {
    const last = e.allDay ? e.end - DAY : e.end;
    if (e.start < day) return `bis ${shortDate(last)}`;
    return e.allDay ? `bis ${shortDate(last)}` : `ab ${clock(e.start)} · bis ${shortDate(last)}`;
  }
  if (e.allDay) return 'ganztägig';
  return e.end > e.start ? `${clock(e.start)}–${clock(e.end)}` : clock(e.start);
}

/** Kurzform für die Kopfzeile: „Jetzt · Zahnarzt“, „14:00 · Zahnarzt“, „Mo 14.12. 14:00 · Zahnarzt“. */
export function nextText(e: AgendaEvent | undefined, now: number) {
  if (!e) return '';
  if (!e.allDay && e.start <= now && e.end > now) return `Jetzt · ${e.summary}`;
  const day = dayLabel(e.start, now);
  const when = e.allDay ? (day === 'Heute' ? 'Heute' : day) : day === 'Heute' ? clock(e.start) : `${day} ${clock(e.start)}`;
  return `${when} · ${e.summary}`;
}

/** Sichtbarer Abschnitt der Tages-Zeitleiste: mindestens 7–22 Uhr, erweitert um frühe oder späte Termine. */
export function timelineWindow(events: AgendaEvent[], day: number, from = 7, to = 22) {
  let a = from, b = to;
  for (const e of events) {
    if (e.allDay || multiDay(e) || !onDay(e, day)) continue;
    const s = new Date(Math.max(e.start, day)), f = new Date(Math.min(e.end, addDays(day, 1)));
    a = Math.min(a, s.getHours());
    b = Math.max(b, f.getTime() >= addDays(day, 1) ? 24 : f.getHours() + (f.getMinutes() ? 1 : 0));
  }
  return { start: day + a * 3600000, end: day + b * 3600000, from: a, to: b };
}

/** Lage eines Termins in der Zeitleiste in Prozent (links, Breite), mindestens 1,2 % breit. */
export function place(e: AgendaEvent, w: { start: number; end: number }) {
  const span = w.end - w.start;
  const s = Math.max(e.start, w.start), f = Math.min(Math.max(e.end, e.start), w.end);
  const left = Math.min(100, Math.max(0, (s - w.start) / span * 100));
  const width = Math.max(1.2, Math.min(100 - left, (f - s) / span * 100));
  return { left, width };
}

/** Überlappende Termine bekommen eigene Spuren (0, 1, 2 …). */
export function lanes(events: AgendaEvent[]) {
  const ends: number[] = [];
  return events.map(e => {
    let lane = ends.findIndex(t => t <= e.start);
    if (lane < 0) { lane = ends.length; ends.push(e.end); } else ends[lane] = e.end;
    return lane;
  });
}
/** Titel ohne Kopier-Zusatz, den manche Kalender-Apps beim Duplizieren anhängen („… (Clone)“, „… (Kopie)“). */
export function cleanSummary(raw: unknown) {
  return String(raw || '').replace(/\s*\((?:clone|copy|kopie)\)\s*$/i, '').trim() || 'Termin';
}
