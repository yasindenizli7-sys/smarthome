/**
 * Rechenteil der Karte „Aufheizen“, ohne DOM, damit er testbar bleibt.
 * Ein Thermostat meldet die Raumtemperatur nur, wenn sie sich ändert: Zwischen zwei Meldungen gilt der letzte Wert.
 */
import type { Sample } from './strom-live-data';

export const HOUR = 3600000;
/** Zeitfenster der Verlaufskurve in Stunden; der Anstieg „in 1 h“ ist davon unabhängig. */
export const WINDOWS: [number, string][] = [[1, '1 h'], [3, '3 h'], [6, '6 h'], [12, '12 h'], [24, '24 h']];
/** Wie weit zurück der Verlauf geladen wird: ein Tag plus Puffer, für die 24-h-Kurve und den Rückblick. */
export const KEEP = 24 * HOUR + 30 * 60000;

/** Temperatur zu einem Zeitpunkt: der letzte Messwert davor, undefined ohne Messwert davor. */
export function valueAt(samples: Sample[], t: number): number | undefined {
  let v: number | undefined;
  for (const s of samples) { if (s.t <= t) v = s.w; else break; }
  return v;
}

/** Wie viel wärmer (positiv) oder kälter es jetzt ist als vor `ms`. */
export function riseIn(samples: Sample[], now: number, ms: number): number | undefined {
  const a = valueAt(samples, now - ms), b = valueAt(samples, now);
  return a === undefined || b === undefined ? undefined : Math.round((b - a) * 100) / 100;
}

/** Ein Thermostat meldet erst die nächste Änderung: der Anstieg begann kurz vor der ersten höheren Meldung, nicht schon, als der Tiefpunkt erreicht war. */
const LEAD = 10 * 60000;
function leftLow(samples: Sample[], i: number): number {
  const low = samples[i], next = samples.slice(i + 1).find(s => s.w > low.w);
  return next ? Math.max(low.t, next.t - LEAD) : low.t;
}

/**
 * Wo der laufende Anstieg begann: vom neuesten Wert rückwärts der tiefste Punkt, bis es davor wieder
 * spürbar (mehr als `tol`) wärmer war. So zählt ein Abkühlen in der Nacht nicht mit, wenn es danach schon einmal warm war.
 * Lag der Raum lange auf dem Tiefpunkt (Fenster über Nacht offen), zählt erst der Moment, in dem es wieder wärmer wurde.
 */
export function riseStart(samples: Sample[], now: number, maxAge = 12 * HOUR, tol = 0.3): Sample | undefined {
  let low = -1;
  for (let i = samples.length - 1; i >= 0; i--) {
    const s = samples[i];
    if (s.t > now) continue;
    if (low < 0 || s.w < samples[low].w) low = i;
    else if (s.w > samples[low].w + tol) break;
    if (s.t < now - maxAge) break;
  }
  if (low < 0) return undefined;
  return { t: Math.min(now, leftLow(samples.filter(s => s.t <= now), low)), w: samples[low].w };
}

/** Ein Ab- oder Aufschwung zwischen zwei Wendepunkten; `to` ist der erste Moment am Höchst- bzw. Tiefstwert. */
export interface Leg { from: Sample; to: Sample; up: boolean; open?: boolean }

/** Wendepunkte mit Hysterese: Zacken unter `tol` zählen nicht, sonst wäre jede Zehntelschwankung ein neues Aufheizen. */
export function legs(samples: Sample[], tol = 0.3): Leg[] {
  const out: Leg[] = [];
  if (samples.length < 2) return out;
  let lo = samples[0], hi = samples[0], pivot = samples[0], ext = samples[0], dir = 0;
  for (let i = 1; i < samples.length; i++) {
    const s = samples[i];
    if (dir === 0) {
      if (s.w < lo.w) lo = s;
      if (s.w > hi.w) hi = s;
      if (s.w - lo.w >= tol) { dir = 1; pivot = lo; ext = s; }
      else if (hi.w - s.w >= tol) { dir = -1; pivot = hi; ext = s; }
      continue;
    }
    if (dir === 1) {
      if (s.w > ext.w) ext = s;
      else if (ext.w - s.w >= tol) { out.push({ from: pivot, to: ext, up: true }); pivot = ext; ext = s; dir = -1; }
    } else {
      if (s.w < ext.w) ext = s;
      else if (s.w - ext.w >= tol) { out.push({ from: pivot, to: ext, up: false }); pivot = ext; ext = s; dir = 1; }
    }
  }
  if (dir !== 0) out.push({ from: pivot, to: ext, up: dir === 1, open: true });
  return out;
}

/** Das letzte abgeschlossene Aufheizen: von wann bis wann, von wie warm auf wie warm, im Schnitt wie schnell. */
export interface HeatUp { start: number; end: number; from: number; to: number; perHour: number }

/**
 * Das letzte Aufheizen um mindestens `min` Grad, das schon vorbei ist: danach kühlte es wieder ab oder die Temperatur
 * hält seit `settle`. Ein Anstieg, der gerade noch läuft, steht schon oben in der Zeile („seit … +x°“).
 * Unter 1,5 Grad ist es eher ein Nachregeln als ein Aufheizen.
 */
export function lastHeatUp(samples: Sample[], now: number, min = 1.5, settle = 45 * 60000): HeatUp | undefined {
  const list = legs(samples.filter(s => s.t <= now));
  for (let k = list.length - 1; k >= 0; k--) {
    const g = list[k];
    if (!g.up || g.to.w - g.from.w < min) continue;
    if (g.open && now - g.to.t < settle) continue;
    const i = samples.indexOf(g.from);
    const start = i >= 0 ? leftLow(samples, i) : g.from.t;
    const hours = (g.to.t - start) / HOUR;
    if (hours <= 0) continue;
    return { start, end: g.to.t, from: g.from.w, to: g.to.w, perHour: (g.to.w - g.from.w) / hours };
  }
  return undefined;
}

/** Ein Temperatursturz wie beim Lüften: Beginn (letzter Wert vor dem Sturz), tiefster Punkt und wie viel es fiel. */
export interface Airing { start: number; end: number; peak: number; low: number }

/**
 * Lüften erkennen: in höchstens `within` fällt es um mindestens `drop` Grad. So schnell kühlt ein Raum mit
 * geschlossenem Fenster nie ab (nachts eher 0,2–0,4 °C pro Stunde). Ein Thermostat am Heizkörper misst nach dem
 * Schließen des Ventils zwar auch etwas weniger, aber selten ein ganzes Grad in einer halben Stunde.
 * Überlappende Stürze werden ein Ereignis.
 */
export function airings(samples: Sample[], from: number, now: number, drop = 1, within = 30 * 60000): Airing[] {
  const out: Airing[] = [];
  let cur: Airing | undefined;
  for (let j = 0; j < samples.length; j++) {
    const s = samples[j];
    if (s.t > now) break;
    if (s.t < from) continue;
    // der höchste Wert in den `within` davor, auch der, der zu Beginn des Fensters noch galt
    let top: Sample | undefined;
    for (let k = j - 1; k >= 0; k--) {
      const p = samples[k];
      if (!top || p.w > top.w) top = p;
      if (p.t <= s.t - within) break;
    }
    if (!top || top.w - s.w < drop) continue;
    // Beginn: als der hohe Wert verlassen wurde, nicht schon, als er erreicht war
    const startT = Math.max(top.t, (samples[samples.indexOf(top) + 1]?.t ?? s.t) - LEAD);
    if (cur && startT <= cur.end + within) { if (s.w < cur.low) { cur.low = s.w; cur.end = s.t; } if (top.w > cur.peak) cur.peak = top.w; continue; }
    cur = { start: startT, end: s.t, peak: top.w, low: s.w };
    out.push(cur);
  }
  return out;
}

/** Wird gerade gelüftet? Der letzte Sturz ist frisch (höchstens `fresh` her) und es ist seitdem nicht wieder spürbar wärmer. */
export function airingNow(list: Airing[], cur: number | undefined, now: number, fresh = 30 * 60000): Airing | undefined {
  const a = list[list.length - 1];
  if (!a || cur === undefined || now - a.end > fresh || cur > a.low + 0.3) return undefined;
  return a;
}

/**
 * Tempo in °C pro Stunde: seit Beginn des Anstiegs, wenn der erst in der letzten Stunde (und vor mindestens 20 Minuten) war,
 * sonst über die letzte Stunde. Sonst würde ein Raum, der erst vor 30 Minuten angefangen hat, langsamer wirken, als er ist.
 */
export function ratePerHour(samples: Sample[], now: number): number | undefined {
  const cur = valueAt(samples, now);
  if (cur === undefined) return undefined;
  const start = riseStart(samples, now);
  if (start && start.w < cur && now - start.t < HOUR && now - start.t >= 20 * 60000) return (cur - start.w) / ((now - start.t) / HOUR);
  const r = riseIn(samples, now, HOUR);
  return r;
}

/** Minuten bis zum Ziel bei gleichem Tempo; undefined, wenn das Ziel erreicht ist, es nicht vorangeht oder es länger als 12 h dauern würde. */
export function etaMinutes(cur?: number, goal?: number, perHour?: number): number | undefined {
  if (cur === undefined || goal === undefined || perHour === undefined) return undefined;
  const gap = goal - cur;
  if (gap <= 0.15 || perHour < 0.1) return undefined;
  const m = gap / perHour * 60;
  return m > 12 * 60 ? undefined : Math.max(1, Math.round(m));
}

export type Trend = 'airing' | 'rising' | 'reached' | 'falling' | 'slow' | 'steady' | 'none';
export const TREND: Record<Trend, string> = { airing: 'Fenster offen?', rising: 'Heizt auf', reached: 'Ziel erreicht', falling: 'Kühlt ab', slow: 'Steigt kaum', steady: 'Hält', none: '—' };

/** Wie es dem Raum geht: wird gelüftet, am Ziel, steigt, fällt, kommt unter dem Ziel nicht voran oder hält die Temperatur. */
export function trendOf(cur?: number, goal?: number, rise?: number, airing = false): Trend {
  if (cur === undefined) return 'none';
  if (airing) return 'airing';
  if (goal !== undefined && cur >= goal - 0.2) return 'reached';
  if (rise !== undefined && rise >= 0.2) return 'rising';
  if (rise !== undefined && rise <= -0.2) return 'falling';
  if (goal !== undefined && cur < goal - 0.5) return 'slow';
  return 'steady';
}

const de1 = (v: number) => v.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
/** +0,8° / −0,3° / ±0,0° */
export function signed(v?: number) {
  if (v === undefined) return '—';
  const r = Math.round(v * 10) / 10;
  return `${r > 0 ? '+' : r < 0 ? '−' : '±'}${de1(Math.abs(r))}°`;
}
export const degree = (v?: number) => v === undefined ? '—' : `${de1(v)}°`;
/** 1,4°/h */
export const pace = (perHour: number) => `${de1(perHour)}°/h`;
/** 45 min, 1:20 h, 3 h (kurz, damit die Zeile auf dem Handy nicht umbricht) */
export function duration(min: number) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60), m = min % 60;
  return m ? `${h}:${String(m).padStart(2, '0')} h` : `${h} h`;
}
export const clock = (t: number) => { const d = new Date(t); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };

/**
 * Eine gemeinsame Skala für alle Räume: gleich viele Grad pro Höhe, damit gleich steile Linien gleich schnelles Aufheizen bedeuten.
 * Jeder Raum bekommt seinen eigenen unteren Rand; das Ziel zählt mit, wenn es nicht weit unter den Werten liegt (12 °C bei offenem Fenster nicht).
 * Mindestens 2 °C hoch, damit Zehntelsprünge nicht wie Berge aussehen.
 */
export function sharedScale(rows: { values: number[]; goal?: number }[], minSpan = 2) {
  const ranges = rows.map(r => {
    if (!r.values.length) return undefined;
    let lo = Math.min(...r.values), hi = Math.max(...r.values);
    if (r.goal !== undefined && r.goal >= lo - 1 && r.goal <= hi + 8) { lo = Math.min(lo, r.goal); hi = Math.max(hi, r.goal); }
    return { lo, hi };
  });
  const span = Math.max(minSpan, ...ranges.map(r => r ? r.hi - r.lo : 0));
  const pad = span * 0.12;
  return ranges.map(r => {
    if (!r) return undefined;
    // die Werte mittig, unten auf ein halbes Grad gerundet, damit die Achse glatte Zahlen zeigt
    const bottom = Math.floor((r.lo - pad - (span - (r.hi - r.lo)) / 2) * 2) / 2;
    // die Höhe auf halbe Grad aufgerundet, damit auch die obere Beschriftung glatt ist (24,5° statt 24,8°)
    return { bottom, top: bottom + Math.ceil((span + 2 * pad) * 2) / 2 + 0.5 };
  });
}
