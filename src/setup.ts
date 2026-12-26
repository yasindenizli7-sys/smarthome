/**
 * Einrichtungsassistent: findet in Home Assistant, was die Karte ohne Konfiguration noch nicht zeigt
 * (Warmwasser, Klingel und Tür, Kalender, Spielkonsolen, Fernbedienung, Systemstatus), und schlägt es vor.
 * Übernommen wird es mit einem Tipp in die Konfiguration der Karte, ohne YAML. Was schon eingetragen ist,
 * wird nie überschrieben.
 */
import { findCards, replaceAt } from './customise';
import { dashboardPath } from './customise-mode';
import type { Hass } from './types';

export type SetupKey = 'boiler' | 'doors' | 'agenda' | 'games' | 'remote' | 'health';
export interface SetupProposal { key: SetupKey; title: string; detail: string; icon: string; value: unknown; }

const reg = (hass: Hass, id: string) => hass.entities?.[id] as { device_id?: string; platform?: string; area_id?: string; hidden?: boolean; hidden_by?: string; entity_category?: string } | undefined;
const visible = (hass: Hass, id: string) => { const r = reg(hass, id); return !!hass.states[id] && !r?.hidden && !r?.hidden_by && !r?.entity_category; };
const name = (hass: Hass, id: string) => String(hass.states[id]?.attributes.friendly_name || id.split('.')[1].replace(/_/g, ' '));
const deviceName = (hass: Hass, device?: string) => { const d = device ? hass.devices?.[device] : undefined; return d ? String(d.name_by_user || d.name || '') : ''; };
const ids = (hass: Hass, domain: string) => Object.keys(hass.states).filter(id => id.startsWith(domain + '.')).sort();
const sameDevice = (hass: Hass, a: string, b: string) => { const d = reg(hass, a)?.device_id; return !!d && d === reg(hass, b)?.device_id; };
const events = (hass: Hass, id: string): string[] => { const t = hass.states[id]?.attributes.event_types; return Array.isArray(t) ? t.map(String) : []; };

/** Warmwasser: der erste sichtbare water_heater, dazu „heizt gerade“ vom selben Gerät, wenn es das gibt. */
export function findBoiler(hass: Hass) {
  const entity = ids(hass, 'water_heater').find(id => visible(hass, id));
  if (!entity) return undefined;
  const heating = ids(hass, 'binary_sensor').find(id => sameDevice(hass, id, entity) && /heat|heiz/i.test(id + ' ' + name(hass, id)) && !/fault|error|fehler/i.test(id));
  return { entity, name: 'Warmwasser', ...(heating ? { heating } : {}) };
}

/** Klingeln: Geräte mit einem Klingel-Ereignis (z. B. Ring „ding“); dazu Kamera, Bewegung und Türöffner desselben Geräts. */
export function findDoors(hass: Hass) {
  const rings = ids(hass, 'event').filter(id => visible(hass, id) && (events(hass, id).includes('ding') || /doorbell|klingel|_ding\b/i.test(id)));
  const doors: Record<string, string>[] = [];
  const seen = new Set<string>();
  for (const ring of rings) {
    const dev = reg(hass, ring)?.device_id;
    if (dev && seen.has(dev)) continue;
    if (dev) seen.add(dev);
    const on = (domain: string, ok: (id: string) => boolean = () => true) => ids(hass, domain).filter(id => sameDevice(hass, id, ring) && ok(id));
    const cams = on('camera');
    const camera = cams.find(id => /live/i.test(id)) || cams[0];
    const motion = on('event', id => id !== ring && (events(hass, id).includes('motion') || /motion|bewegung/i.test(id)))[0];
    const open = on('button', id => /open|öffn|offn|unlock|door/i.test(id + ' ' + name(hass, id)))[0] || on('lock')[0];
    doors.push({ name: deviceName(hass, dev) || name(hass, ring).replace(/\s*(klingel\w*|ding|doorbell)\s*$/i, '') || 'Tür', ring, ...(camera ? { camera } : {}), ...(motion ? { motion } : {}), ...(open ? { open } : {}) });
  }
  return doors.length ? { title: 'Eingang', compact: true, doors } : undefined;
}

/** Termine: alle sichtbaren Kalender (höchstens sechs). */
export function findAgenda(hass: Hass) {
  const calendars = ids(hass, 'calendar').filter(id => visible(hass, id)).slice(0, 6).map(entity => ({ entity }));
  return calendars.length ? { room: 'home', title: 'Termine', days: 14, calendars } : undefined;
}

/** Spielkonsolen über PlayStation Network. */
export function findGames(hass: Hass) {
  const games = ids(hass, 'media_player').filter(id => visible(hass, id) && reg(hass, id)?.platform === 'playstation_network').map(entity => ({ entity, name: name(hass, entity) }));
  return games.length ? games : undefined;
}

/** Große Fernbedienung: ein Android-TV-Remote (z. B. Chromecast mit Google TV) und sein Mediaplayer. */
export function findRemote(hass: Hass) {
  const keys = ids(hass, 'remote').find(id => visible(hass, id) && reg(hass, id)?.platform === 'androidtv_remote');
  if (!keys) return undefined;
  const player = ids(hass, 'media_player').find(id => sameDevice(hass, id, keys));
  return { name: deviceName(hass, reg(hass, keys)?.device_id) || 'Fernseher', keys, ...(player ? { player } : {}) };
}

/** Was sich vorschlagen lässt: nur, was die Konfiguration noch nicht hat. */
export function detectSetup(hass: Hass | undefined, config: Record<string, any> = {}): SetupProposal[] {
  if (!hass?.states) return [];
  const out: SetupProposal[] = [];
  const add = (key: SetupKey, value: unknown, title: string, detail: string, icon: string) => { if (value !== undefined && config[key] === undefined) out.push({ key, title, detail, icon, value }); };
  const boiler = findBoiler(hass);
  add('boiler', boiler, 'Warmwasser', boiler ? `${name(hass, boiler.entity)}: Temperatur, Aufheizen, Sparen` : '', 'mdi:water-boiler');
  const doors = findDoors(hass);
  add('doors', doors, 'Klingel und Tür', doors ? `${doors.doors.map(d => d.name).join(', ')}: Bild, letzte Klingel${doors.doors.some(d => d.open) ? ', Tür öffnen' : ''}` : '', 'mdi:doorbell-video');
  const agenda = findAgenda(hass);
  add('agenda', agenda, 'Termine', agenda ? `${agenda.calendars.length} ${agenda.calendars.length === 1 ? 'Kalender' : 'Kalender'} in der Übersicht` : '', 'mdi:calendar-month-outline');
  const games = findGames(hass);
  add('games', games, 'Spielkonsole', games ? `${games.map(g => g.name).join(', ')}: Spiel und Cover beim Spielen` : '', 'mdi:sony-playstation');
  const remote = findRemote(hass);
  add('remote', remote, 'Fernbedienung', remote ? `${remote.name}: große Fernbedienung zum Antippen` : '', 'mdi:remote-tv');
  add('health', { room: 'home' }, 'Systemstatus', 'Erreichbarkeit, schwache Batterien, Updates und Backup', 'mdi:shield-check-outline');
  return out;
}

/** Die gewählten Vorschläge in die Kartenkonfiguration übernehmen (Vorhandenes bleibt, wie es ist). */
export function applySetup(card: Record<string, any>, chosen: SetupProposal[]): Record<string, any> {
  const next = { ...card };
  for (const p of chosen) if (next[p.key] === undefined) next[p.key] = p.value;
  return next;
}

/** Fingerabdruck der Vorschläge: „Später“ gilt, bis etwas Neues dazukommt. */
export const setupSignature = (list: SetupProposal[]) => list.map(p => p.key).sort().join(',');

export type SetupSave = { ok: true } | { ok: false; reason: 'yaml-mode' | 'not-found' | 'several' | 'error'; message?: string; yaml?: string };

/**
 * Speichert die Vorschläge in die eine Flatwhite-Karte dieses Dashboards. Geht das nicht (YAML-Dashboard,
 * keine oder mehrere Karten), kommt der Text zum Einfügen zurück. JSON ist gültiges YAML, also passt er
 * direkt in den Karten-Editor.
 */
export async function saveSetup(hass: Hass, chosen: SetupProposal[], { card = {}, pathname = location.pathname }: { card?: Record<string, any>; pathname?: string } = {}): Promise<SetupSave> {
  const snippet = (c: Record<string, any>) => JSON.stringify(Object.fromEntries(chosen.map(p => [p.key, c[p.key] ?? p.value])), null, 2);
  if (!hass.callWS) return { ok: false, reason: 'error', message: 'Nicht mit Home Assistant verbunden', yaml: snippet(card) };
  const url_path = dashboardPath(pathname);
  try {
    if (url_path !== null) {
      const boards: { url_path?: string; mode?: string }[] = await hass.callWS({ type: 'lovelace/dashboards/list' }) ?? [];
      if (boards.find(d => d.url_path === url_path)?.mode === 'yaml') return { ok: false, reason: 'yaml-mode', yaml: snippet(card) };
    }
    const fresh = await hass.callWS({ type: 'lovelace/config', url_path });
    const paths = findCards(fresh);
    if (paths.length !== 1) return { ok: false, reason: paths.length ? 'several' : 'not-found', yaml: snippet(card) };
    const found = paths[0].reduce((n: any, k) => n?.[k], fresh);
    const next = applySetup(found, chosen);
    try { await hass.callWS({ type: 'lovelace/config/save', url_path, config: replaceAt(fresh, paths[0], next) }); }
    catch (e) { const message = String((e as { message?: unknown })?.message ?? e); return { ok: false, reason: /yaml|not supported/i.test(message) ? 'yaml-mode' : 'error', message, yaml: snippet(found) }; }
    return { ok: true };
  } catch (e) {
    return { ok: false, reason: 'error', message: String((e as { message?: unknown })?.message ?? e), yaml: snippet(card) };
  }
}
