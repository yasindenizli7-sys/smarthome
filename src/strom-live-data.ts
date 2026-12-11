/**
 * Daten für die Karte „Strom live“, ohne DOM, damit sie testbar bleiben.
 * Zeiträume: Live (Leistung der letzten Minuten), 24 h (kWh je Stunde), Woche und Monat (kWh je Tag), Jahr (kWh je Monat).
 */
export type LiveRange = 'live' | 'day' | 'week' | 'month' | 'year';
export type Period = 'hour' | 'day' | 'month';
export const RANGES: [LiveRange, string][] = [['live', 'Live'], ['day', '24 h'], ['week', 'Woche'], ['month', 'Monat'], ['year', 'Jahr']];

/** Ein Leistungswert (W) zu einem Zeitpunkt (ms). */
export type Sample = { t: number; w: number };
/** Ein Balken: Beginn, Wert in kWh (undefined = keine Daten), läuft noch? */
export type Slot = { start: number; value?: number; partial: boolean };

const HOUR = 3600000;
export const hourStart = (t: number) => { const d = new Date(t); d.setMinutes(0, 0, 0); return d.getTime(); };
export const dayStart = (t: number) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
export const monthStart = (t: number) => { const d = new Date(t); d.setDate(1); d.setHours(0, 0, 0, 0); return d.getTime(); };

/** Die Balken eines Zeitraums, endend mit dem laufenden (Stunde, Tag oder Monat). Schritte über den Kalender, damit Zeitumstellungen nichts verschieben. */
export function windowOf(range: Exclude<LiveRange, 'live'>, now: number): { period: Period; starts: number[]; from: number } {
  const starts: number[] = [];
  if (range === 'day') {
    // Stunden über die echte Zeit, nicht über den Kalender: eine doppelte Stunde im Oktober bleibt zwei Balken
    const h = hourStart(now);
    for (let i = 0; i < 24; i++) starts.push(h - (23 - i) * HOUR);
    return { period: 'hour', starts, from: starts[0] };
  }
  if (range === 'year') {
    const m = new Date(monthStart(now));
    for (let i = 11; i >= 0; i--) { const d = new Date(m); d.setMonth(d.getMonth() - i); starts.push(d.getTime()); }
    return { period: 'month', starts, from: starts[0] };
  }
  const count = range === 'week' ? 7 : 30;
  const today = new Date(dayStart(now));
  for (let i = count - 1; i >= 0; i--) { const d = new Date(today); d.setDate(d.getDate() - i); starts.push(d.getTime()); }
  return { period: 'day', starts, from: starts[0] };
}

/** Wohin ein Statistik-Eintrag gehört. Tage und Monate nach ihrer Mitte einsortieren: HA schneidet sie in seiner Zeitzone, der Browser kann in einer anderen sein. */
export function slotKey(period: Period, start: number) {
  if (period === 'hour') return hourStart(start + 60000);
  if (period === 'day') return dayStart(start + 12 * HOUR);
  return monthStart(start + 15 * 24 * HOUR);
}

/** Statistik-Antwort (HA: start als ms oder ISO-Text, change in kWh) auf die Balken verteilen. */
export function bucket(rows: { start: number | string; change?: number | null }[] | undefined, period: Period, starts: number[], now: number): Slot[] {
  const sums = new Map<number, number>();
  for (const r of rows || []) {
    const c = Number(r.change);
    if (r.change === null || r.change === undefined || !Number.isFinite(c)) continue;
    const t = typeof r.start === 'number' ? r.start : Date.parse(r.start);
    if (!Number.isFinite(t)) continue;
    const k = slotKey(period, t);
    // Zählerwechsel oder Neustart können eine negative Änderung melden: nicht als Verbrauch zählen
    sums.set(k, (sums.get(k) || 0) + Math.max(0, c));
  }
  const last = starts.length - 1;
  return starts.map((start, i) => ({ start, value: sums.get(start), partial: i === last && now >= start }));
}

/**
 * Den laufenden Balken mit dem Tageszähler (Utility Meter, live) ergänzen, denn die Statistik kennt nur fertige Stunden.
 * Stunde: Tageszähler minus die fertigen Stunden von heute. Tag: der Tageszähler selbst.
 */
export function fillCurrent(slots: Slot[], period: Period, todayLive: number | undefined, now: number): Slot[] {
  if (todayLive === undefined || !slots.length) return slots;
  const out = slots.map(s => ({ ...s }));
  const cur = out[out.length - 1];
  if (period === 'day') { if (cur.start === dayStart(now)) cur.value = Math.max(cur.value ?? 0, todayLive); return out; }
  if (period === 'hour') {
    const today = dayStart(now);
    const done = out.slice(0, -1).filter(s => s.start >= today).reduce((a, s) => a + (s.value ?? 0), 0);
    const rest = todayLive - done;
    if (rest >= 0 && cur.start === hourStart(now)) cur.value = Math.max(cur.value ?? 0, rest);
    return out;
  }
  return out;
}

/** Verlauf aus history/history_during_period (minimal_response): {s, lu} in Sekunden, oder state / last_updated. */
export function samplesFrom(rows: { s?: string; state?: string; lu?: number; lc?: number; last_updated?: string; last_changed?: string }[] | undefined): Sample[] {
  const out: Sample[] = [];
  for (const r of rows || []) {
    const w = Number(r.s ?? r.state);
    if ((r.s ?? r.state) === '' || !Number.isFinite(w)) continue;
    const t = r.lu !== undefined ? r.lu * 1000 : r.lc !== undefined ? r.lc * 1000 : Date.parse(r.last_updated ?? r.last_changed ?? '');
    if (Number.isFinite(t)) out.push({ t, w });
  }
  return out.sort((a, b) => a.t - b.t);
}

/** Neuen Messwert anhängen, ältere als `keep` ms verwerfen. Gleicher Zeitpunkt ersetzt. */
export function pushSample(list: Sample[], s: Sample, keep: number): Sample[] {
  const last = list[list.length - 1];
  if (last && s.t < last.t) return list;
  if (last && last.t === s.t) list[list.length - 1] = s; else list.push(s);
  const cut = s.t - keep;
  let i = 0;
  // den letzten Wert vor dem Fenster behalten: er gilt bis zum nächsten
  while (i < list.length - 1 && list[i + 1].t <= cut) i++;
  if (i) list.splice(0, i);
  return list;
}

/**
 * Leistung als Treppe in `n` gleich lange Abschnitte zwischen from und to mitteln (zeitgewichtet),
 * damit die Linie bei sekündlichen Messwerten nicht flimmert und Spitzen trotzdem sichtbar bleiben.
 * Abschnitte vor dem ersten bekannten Wert sind undefined.
 */
export function resample(samples: Sample[], from: number, to: number, n: number): (number | undefined)[] {
  const out: (number | undefined)[] = new Array(n).fill(undefined);
  if (!samples.length || to <= from || n <= 0) return out;
  const step = (to - from) / n;
  let j = 0;
  for (let i = 0; i < n; i++) {
    const a = from + i * step, b = a + step;
    while (j < samples.length - 1 && samples[j + 1].t <= a) j++;
    if (samples[j].t > b) continue;
    let k = j, sum = 0, covered = 0;
    while (k < samples.length && samples[k].t < b) {
      const s0 = Math.max(a, samples[k].t);
      const s1 = Math.min(b, k + 1 < samples.length ? samples[k + 1].t : b);
      if (s1 > s0) { sum += samples[k].w * (s1 - s0); covered += s1 - s0; }
      k++;
    }
    if (covered > 0) out[i] = sum / covered;
  }
  return out;
}

/** Eine „schöne“ Obergrenze für die Achse (1; 1,5; 2; 2,5; 3; 4; 5; 6; 8 × 10^n), knapp über dem Wert, damit die Kurve die Höhe nutzt. */
export function niceMax(v: number) {
  if (!(v > 0)) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  // toPrecision: 3 × 0,1 soll 0,3 sein, nicht 0,30000000000000004
  for (const m of [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (v <= m * p * (1 + 1e-9)) return Number((m * p).toPrecision(12));
  return 10 * p;
}
