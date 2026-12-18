/**
 * Rechenteil des Heizungs-Abgleichs, ohne DOM, damit er testbar bleibt.
 *
 * Ein Abgleich lässt sich nur im eingeschwungenen Zustand beurteilen: Nach dem Lüften, nach dem Hochstellen des
 * Thermostats oder morgens beim Anlaufen der Therme steht jedes Ventil weit offen und der Raum ist trotzdem kalt –
 * das sagt nichts über die Wassermenge, die er bekommt. Solche Aufholphasen werden erkannt und ausgeklammert.
 * Außerdem liefert eine witterungsgeführte Therme nur so viel Wärme, wie ihr Raum-Soll vorgibt: Ein Ziel darüber
 * erreicht kein Raum zuverlässig, bewertet wird deshalb gegen das kleinere von beidem.
 */
import type { Sample } from './strom-live-data';
import { HOUR, valueAt, airings, airingNow, ratePerHour, etaMinutes, type Airing } from './warmup-data';

/** So weit zurück wird bewertet. */
export const SPAN = 48 * HOUR;
/** Raster der Auswertung. */
const STEP = 10 * 60000;
/** HmIP stellt bei erkanntem offenem Fenster das Ziel auf die Fenster-auf-Temperatur (Werkseinstellung 12 °C). */
export const WINDOW_MODE = 12.5;
/** Darunter ist ein Ziel Frost- oder Fensterschutz, kein Heizwunsch. */
const MIN_GOAL = 15;
/** Ab hier gilt ein Raum als am Ziel (Thermostate melden in 0,1-Schritten und regeln um ±0,3 K). */
const NEAR = 0.3;
/** Ventil so weit offen = mehr Wasser geht nicht. */
const OPEN = 90;

export interface RoomSeries { temp: Sample[]; goal: Sample[]; valve: Sample[] }

/** Ziel, das die Anlage liefern kann: höchstens das Raum-Soll der Therme. */
export function reachable(goal?: number, cap?: number) {
  return goal === undefined ? undefined : cap === undefined ? goal : Math.min(goal, cap);
}

export type Cause = 'airing' | 'raised' | 'start';
export const CAUSE: Record<Cause, string> = { airing: 'nach dem Lüften', raised: 'nach dem Hochstellen', start: 'nach der Nachtpause' };
/** Eine Aufholphase: von `start` bis der Raum wieder am Ziel ist (`end`), höchstens `until`. */
export interface Recovery { cause: Cause; start: number; /** ab hier konnte geheizt werden (Fenster zu, Therme an) */ ready: number; end: number; done: boolean; low?: number; /** sicher gelüftet (nicht nur Heizkörper abgekühlt) */ sure?: boolean }

/** Längste Aufholzeit, nach der wieder bewertet wird – sonst bliebe ein Raum, der sein Ziel nie schafft, für immer „am Aufholen“. */
function maxRecovery(cause: Cause, step = 0) {
  if (cause === 'airing') return 6 * HOUR;
  if (cause === 'start') return 2 * HOUR;
  return Math.min(6 * HOUR, 2 * HOUR + step * HOUR);
}

/**
 * Aufholphasen eines Raums: Lüften (schneller Temperatursturz oder Fenster-auf-Modus des Thermostats), Ziel um mindestens
 * 1 K hochgestellt, Therme nach der Nachtpause wieder an. Jede endet, sobald der Raum sein (erreichbares) Ziel wieder hat.
 */
export function recoveries(s: RoomSeries, schedule: Sample[] | undefined, from: number, now: number, cap?: number): Recovery[] {
  const starts: { t: number; ready: number; cause: Cause; step?: number; low?: number; sure?: boolean }[] = [];
  for (const a of airings(s.temp, from, now)) {
    // Ein Thermostat am Heizkörper misst nach dem Schließen des Ventils auch einen Sturz. Sicher gelüftet ist es erst,
    // wenn es dabei klar unter das Ziel fiel – vorher wie nachher, sonst zählt ein abends abgesenktes Ziel als Lüften.
    const g = Math.min(valueAt(s.goal, a.start) ?? Infinity, valueAt(s.goal, a.end) ?? Infinity);
    starts.push({ t: a.start, ready: a.end, cause: 'airing', low: a.low, sure: Number.isFinite(g) && a.low <= reachable(g, cap)! - 1 });
  }
  for (let i = 0; i < s.goal.length; i++) {
    const g = s.goal[i], prev = s.goal[i - 1];
    if (g.t < from || g.t > now) continue;
    if (g.w <= WINDOW_MODE && prev && prev.w > WINDOW_MODE) {
      // Fenster-auf-Modus: aufgeholt wird erst, wenn das Ziel wieder normal ist
      const back = s.goal.slice(i + 1).find(x => x.w > WINDOW_MODE);
      starts.push({ t: g.t, ready: back?.t ?? now, cause: 'airing', sure: true });
    } else if (prev && g.w - prev.w >= 1 && prev.w > WINDOW_MODE) starts.push({ t: g.t, ready: g.t, cause: 'raised', step: g.w - prev.w });
  }
  if (schedule) for (let i = 1; i < schedule.length; i++) {
    const p = schedule[i];
    if (p.w === 1 && schedule[i - 1].w !== 1 && p.t >= from && p.t <= now) starts.push({ t: p.t, ready: p.t, cause: 'start' });
  }
  starts.sort((a, b) => a.t - b.t);
  const out: Recovery[] = [];
  for (const st of starts) {
    // in der Heizpause kann nichts aufholen: die Uhr läuft erst, wenn die Therme wieder heizt
    if (schedule && valueAt(schedule, st.ready) === 0) { const on = schedule.find(x => x.t > st.ready && x.w === 1); st.ready = on ? on.t : now; }
    const limit = Math.min(now, st.ready + maxRecovery(st.cause, st.step));
    let end = limit, done = false;
    // erster Zeitpunkt nach dem Tiefpunkt, an dem der Raum sein Ziel wieder hat
    for (let t = Math.max(st.ready, st.t); t <= limit; t += STEP) {
      const g = reachable(valueAt(s.goal, t), cap), v = valueAt(s.temp, t);
      if (g !== undefined && v !== undefined && g > WINDOW_MODE && v >= g - NEAR) { end = t; done = true; break; }
    }
    if (!done && limit < now) done = true; // Zeit abgelaufen: ab hier wird wieder bewertet
    const last = out[out.length - 1];
    if (last && st.t <= last.end) {
      // überlappt: zu einer Phase verbinden, der gewichtigere Grund zählt (Lüften vor Hochstellen vor Nachtpause)
      if (end > last.end) { last.end = end; last.done = done; } else if (end === last.end) last.done = last.done && done;
      if (rank(st.cause) > rank(last.cause)) last.cause = st.cause;
      if (st.low !== undefined) last.low = Math.min(last.low ?? Infinity, st.low);
      last.sure = last.sure || st.sure;
      last.ready = Math.max(last.ready, st.ready);
      continue;
    }
    out.push({ cause: st.cause, start: st.t, ready: st.ready, end, done, low: st.low, sure: st.sure });
  }
  return out;
}
const rank = (c: Cause) => c === 'airing' ? 2 : c === 'raised' ? 1 : 0;

export type LongVerdict = 'ok' | 'limit' | 'cold' | 'slow' | 'warm' | 'unknown';
export const LONG: Record<LongVerdict, string> = { ok: 'Ziel gehalten', limit: 'nur mit offenem Ventil', cold: 'schafft das Ziel nicht', slow: 'bleibt unter Ziel', warm: 'zu warm', unknown: 'noch zu wenig ruhige Heizzeit' };

export interface Assessment {
  /** ruhige Heizzeit mit Heizbedarf, in Minuten */
  minutes: number;
  /** Anteil dieser Zeit am (erreichbaren) Ziel */
  reached: number;
  /** Anteil dieser Zeit mit fast offenem Ventil */
  open: number;
  /** mittlere Ventilöffnung in % */
  valve?: number;
  /** Anteil der Zeit über Ziel bei trotzdem offenem Ventil */
  warm: number;
  /** so warm wird der Raum höchstens, wenn das Ventil ganz offen ist und er trotzdem unter dem Ziel bleibt */
  plateau?: number;
  verdict: LongVerdict;
}

/**
 * Bewertung über die ruhige Heizzeit der letzten Stunden: Therme heizt, kein Lüften, kein frisch hochgestelltes Ziel,
 * kein Fenster-auf-Modus. Gezählt wird nur, wann der Raum Wärme will (höchstens knapp über dem Ziel).
 */
export function assess(s: RoomSeries, schedule: Sample[] | undefined, now: number, cap?: number, span = SPAN, rec?: Recovery[]): Assessment {
  const from = now - span;
  const phases = rec ?? recoveries(s, schedule, from - 6 * HOUR, now, cap);
  let n = 0, hit = 0, open = 0, valveSum = 0, valveN = 0, all = 0, warm = 0;
  const stuck: number[] = [];
  for (let t = from; t <= now; t += STEP) {
    if (schedule && valueAt(schedule, t) !== 1) continue;
    const goal = valueAt(s.goal, t), temp = valueAt(s.temp, t), valve = valueAt(s.valve, t);
    if (goal === undefined || temp === undefined || goal < MIN_GOAL) continue;
    if (phases.some(p => t >= p.start && t <= p.end)) continue;
    all++;
    if (temp >= goal + 0.8 && valve !== undefined && valve >= 20) warm++;
    const g = reachable(goal, cap)!;
    if (g - temp < -0.5) continue; // deutlich drüber: kein Heizbedarf, sagt nichts über die Wassermenge
    n++;
    const ok = temp >= g - NEAR;
    if (ok) hit++;
    if (valve !== undefined) { valveSum += valve; valveN++; if (valve >= OPEN) { open++; if (!ok) stuck.push(temp); } }
  }
  const minutes = n * STEP / 60000;
  const reached = n ? hit / n : 0, openShare = n ? open / n : 0, warmShare = all ? warm / all : 0;
  stuck.sort((a, b) => a - b);
  const plateau = stuck.length >= 6 ? stuck[Math.floor(stuck.length * 0.8)] : undefined;
  let verdict: LongVerdict;
  if (all * STEP < 2 * HOUR) verdict = 'unknown';
  else if (warmShare >= 0.3) verdict = 'warm';
  else if (n * STEP < 2 * HOUR) verdict = 'ok'; // ruhig, aber kaum Heizbedarf: kein Hinweis auf ein Problem
  else if (reached >= 0.75) verdict = openShare >= 0.5 ? 'limit' : 'ok';
  else verdict = openShare >= 0.5 ? 'cold' : 'slow';
  return { minutes, reached, open: openShare, valve: valveN ? valveSum / valveN : undefined, warm: warmShare, plateau, verdict };
}

/** Was gerade los ist: Lüften, Aufholen mit Grund und geschätzter Zeit, oder nichts Besonderes. */
export interface Live {
  airing?: Airing | true;
  recovering?: Recovery;
  /** °C pro Stunde zuletzt */
  rate?: number;
  /** Minuten bis zum erreichbaren Ziel bei gleichem Tempo */
  eta?: number;
}
export function live(s: RoomSeries, rec: Recovery[], now: number, cap?: number): Live {
  const cur = valueAt(s.temp, now), goal = valueAt(s.goal, now);
  if (goal !== undefined && goal <= WINDOW_MODE) return { airing: true };
  const air = airingNow(airings(s.temp, now - 2 * HOUR, now), cur, now);
  if (air) return { airing: air };
  const last = rec[rec.length - 1];
  const recovering = last && !last.done && now >= last.start && now <= last.end + STEP ? last : undefined;
  const rate = ratePerHour(s.temp, now);
  return { recovering, rate, eta: recovering ? etaMinutes(cur, reachable(goal, cap), rate) : undefined };
}

/** Wie lange das letzte Aufholen nach dem Lüften gedauert hat (für den Hinweis, was Lüften kostet). */
export function lastAiringCost(rec: Recovery[], now: number, within = 24 * HOUR): { hours: number; since: number; done: boolean; low?: number } | undefined {
  const r = [...rec].reverse().find(x => x.cause === 'airing' && x.sure && x.start >= now - within);
  return r ? { hours: Math.max(0, Math.min(r.end, now) - r.ready) / HOUR, since: r.ready, done: r.done, low: r.low } : undefined;
}
