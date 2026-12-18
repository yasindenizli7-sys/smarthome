/**
 * Rechenteil der Karte „Aufheizen“, ohne DOM, damit er testbar bleibt.
 * Ein Thermostat meldet die Raumtemperatur nur, wenn sie sich ändert: Zwischen zwei Meldungen gilt der letzte Wert.
 */
import type { Sample } from './strom-live-data';

export const HOUR = 3600000;
/** Zeitfenster der Verlaufskurve in Stunden; der Anstieg „in 1 h“ ist davon unabhängig. */
export const WINDOWS: [number, string][] = [[1, '1 h'], [3, '3 h'], [6, '6 h'], [12, '12 h']];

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

/**
 * Wo der laufende Anstieg begann: vom neuesten Wert rückwärts der tiefste Punkt, bis es davor wieder
 * spürbar (mehr als `tol`) wärmer war. So zählt ein Abkühlen in der Nacht nicht mit, wenn es danach schon einmal warm war.
 */
export function riseStart(samples: Sample[], now: number, maxAge = 12 * HOUR, tol = 0.3): Sample | undefined {
  let low: Sample | undefined;
  for (let i = samples.length - 1; i >= 0; i--) {
    const s = samples[i];
    if (s.t > now) continue;
    if (!low || s.w < low.w) low = s;
    else if (s.w > low.w + tol) break;
    if (s.t < now - maxAge) break;
  }
  return low;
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

export type Trend = 'rising' | 'reached' | 'falling' | 'slow' | 'steady' | 'none';
export const TREND: Record<Trend, string> = { rising: 'Heizt auf', reached: 'Ziel erreicht', falling: 'Kühlt ab', slow: 'Steigt kaum', steady: 'Hält', none: '—' };

/** Wie es dem Raum geht: am Ziel, steigt, fällt, kommt unter dem Ziel nicht voran oder hält die Temperatur. */
export function trendOf(cur?: number, goal?: number, rise?: number): Trend {
  if (cur === undefined) return 'none';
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
    return { bottom, top: bottom + span + 2 * pad + 0.5 };
  });
}
