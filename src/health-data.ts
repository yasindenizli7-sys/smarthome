/**
 * Rechenteil der Karte „Systemstatus“, ohne DOM: welche Geräte nicht antworten, welche Batterien schwach sind,
 * welche Updates warten und wie alt das letzte Backup ist.
 */
import type { Hass, Entity } from './types';

/** Domains, deren Entitäten in einer Dashboard-Konfiguration vorkommen können. */
const DOMAINS = 'alarm_control_panel|automation|binary_sensor|button|calendar|camera|climate|cover|date|datetime|device_tracker|event|fan|humidifier|image|input_boolean|input_button|input_datetime|input_number|input_select|input_text|lawn_mower|light|lock|media_player|number|remote|scene|script|select|sensor|siren|switch|text|time|todo|update|vacuum|valve|water_heater|weather';
const ENTITY_ID = new RegExp(`\\b(?:${DOMAINS})\\.[a-z0-9_]+\\b`, 'g');

/**
 * Alle Entitäten, die das Dashboard benutzt: aus der ganzen Konfiguration herausgelesen. Was dort bewusst
 * ausgeschlossen ist (`exclude`, ausgeblendete Lichter), zählt nicht – das soll ja gerade nicht stören.
 */
export function referencedEntities(config: Record<string, unknown>): string[] {
  const { exclude, health, customise, ...rest } = config as Record<string, any>;
  const left = new Set<string>([...(Array.isArray(exclude) ? exclude : []), ...(customise?.hidden_entities || [])]);
  const found = JSON.stringify(rest).match(ENTITY_ID) || [];
  return [...new Set(found)].filter(id => !left.has(id)).sort();
}

/** Persönliche Geräte (Handys, Laptops, Kopfhörer) gehören nicht zum Zustand des Hauses. */
const PERSONAL_PLATFORMS = new Set(['mobile_app', 'icloud', 'icloud3', 'find_my', 'fmd']);
const PERSONAL = /(iphone|ipad|macbook|imac|airpods|apple watch|smartwatch|handy|smartphone)/i;

const deviceOf = (hass: Hass, id: string) => {
  const reg = hass.entities?.[id];
  return reg?.device_id ? hass.devices?.[reg.device_id] : undefined;
};
const friendly = (e: Entity | undefined, id: string) => String(e?.attributes?.friendly_name || id.split('.')[1].replace(/_/g, ' '));
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** „Zahnbürste Akku“ → „Zahnbürste“ */
const withoutBatteryWord = (name: string) => name.replace(/[\s_-]*(batteriestand|batterie|battery level|battery|akku|ladestand|soc)$/i, '').trim() || name;

export interface Offline { key: string; name: string; entity: string; since?: number; count: number }
export interface Missing { entity: string }
export interface Battery { entity: string; name: string; level?: number; low: boolean }
export interface PendingUpdate { entity: string; name: string; from?: string; to?: string }
export interface HealthOptions { low?: number; exclude?: string[]; names?: Record<string, string> }

/**
 * Was nicht antwortet: Entitäten im Zustand „unavailable“. Mehrere Entitäten desselben Geräts sind ein Gerät
 * (ein Gerät ohne Strom soll nicht zehnmal auftauchen). „unknown“ zählt nicht: ein nie gedrückter Knopf ist kein Fehler.
 */
export function offline(hass: Hass, ids: string[], opts: HealthOptions = {}): { offline: Offline[]; missing: Missing[]; checked: number } {
  const ex = new Set(opts.exclude || []);
  const groups = new Map<string, Offline>();
  const missing: Missing[] = [];
  let checked = 0;
  for (const id of ids) {
    if (ex.has(id)) continue;
    const e = hass.states[id];
    if (!e) { missing.push({ entity: id }); continue; }
    checked++;
    if (e.state !== 'unavailable') continue;
    const reg = hass.entities?.[id];
    const dev = deviceOf(hass, id);
    const key = reg?.device_id || id;
    const since = Date.parse(e.last_changed || '') || undefined;
    const name = opts.names?.[id] || dev?.name_by_user || dev?.name || friendly(e, id);
    const g = groups.get(key);
    if (g) { g.count++; if (since !== undefined && (g.since === undefined || since < g.since)) g.since = since; }
    else groups.set(key, { key, name, entity: id, since, count: 1 });
  }
  return { offline: [...groups.values()].sort((a, b) => (a.since ?? 0) - (b.since ?? 0) || a.name.localeCompare(b.name, 'de')), missing, checked };
}

/** Alle Batterien im Haus, die schwächste zuerst. Persönliche Geräte und in HA ausgeblendete Entitäten bleiben draußen. */
export function batteries(hass: Hass, opts: HealthOptions = {}): Battery[] {
  const low = opts.low ?? 20;
  const ex = new Set(opts.exclude || []);
  const out: Battery[] = [];
  for (const [id, e] of Object.entries(hass.states)) {
    if (e.attributes?.device_class !== 'battery' || ex.has(id)) continue;
    const domain = id.split('.')[0];
    if (domain !== 'sensor' && domain !== 'binary_sensor') continue;
    const reg = hass.entities?.[id];
    if (reg?.hidden || PERSONAL_PLATFORMS.has(reg?.platform)) continue;
    const dev = deviceOf(hass, id);
    const label = friendly(e, id);
    if (PERSONAL.test(`${label} ${dev?.model || ''} ${dev?.name || ''}`)) continue;
    const name = opts.names?.[id] || withoutBatteryWord(dev?.name_by_user || label);
    if (domain === 'binary_sensor') {
      if (e.state !== 'on' && e.state !== 'off') continue;
      out.push({ entity: id, name, low: e.state === 'on' });
      continue;
    }
    const level = Number(e.state);
    if (e.state === '' || !Number.isFinite(level)) continue;
    out.push({ entity: id, name, level: Math.round(level), low: level < low });
  }
  return out.sort((a, b) => Number(b.low) - Number(a.low) || (a.level ?? 101) - (b.level ?? 101) || a.name.localeCompare(b.name, 'de'));
}

/** Wartende Updates (update.* mit Zustand „on“). */
export function updates(hass: Hass, opts: HealthOptions = {}): PendingUpdate[] {
  const ex = new Set(opts.exclude || []);
  return Object.entries(hass.states)
    .filter(([id, e]) => id.startsWith('update.') && e.state === 'on' && !ex.has(id))
    .map(([id, e]) => ({
      entity: id,
      name: opts.names?.[id] || capital(String(e.attributes.title || friendly(e, id)).replace(/[\s_-]*(software-update|update|firmware)$/i, '').trim()),
      from: e.attributes.installed_version ? String(e.attributes.installed_version) : undefined,
      to: e.attributes.latest_version ? String(e.attributes.latest_version) : undefined,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, 'de'));
}

/** Wie lange etwas her ist, kurz: „gerade eben“, „vor 12 Min.“, „vor 3 h“, „vor 2 Tagen“. */
export function ago(t: number, now = Date.now()) {
  const min = Math.max(0, Math.round((now - t) / 60000));
  if (min < 2) return 'gerade eben';
  if (min < 60) return `vor ${min} Min.`;
  const h = Math.round(min / 60);
  if (h < 36) return `vor ${h} h`;
  const d = Math.round(h / 24);
  return `vor ${d} ${d === 1 ? 'Tag' : 'Tagen'}`;
}

/** Backup-Alter in Stunden ab einem Zeitstempel-Sensor; undefined ohne gültigen Zeitpunkt. */
export function backupAge(e: Entity | undefined, now = Date.now()): number | undefined {
  const t = Date.parse(e?.state || '');
  return Number.isFinite(t) ? (now - t) / 3600000 : undefined;
}

/**
 * Wie viele echte Probleme es gibt (nicht antwortende Geräte, schwache Batterien, zu altes Backup) – für den roten
 * Punkt in der Raumleiste. Wartende Updates zählen nicht: sie sind kein Fehler.
 */
export function problemCount(hass: Hass, ids: string[], opts: HealthOptions & { backup?: string; backup_hours?: number } = {}, now = Date.now()): number {
  const age = opts.backup ? backupAge(hass.states[opts.backup], now) : undefined;
  return offline(hass, ids, opts).offline.length + batteries(hass, opts).filter(b => b.low).length + (age !== undefined && age > (opts.backup_hours ?? 72) ? 1 : 0);
}
