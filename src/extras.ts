import { el, icon, button, moreInfo, connected, emitError, setText, setAttr, setStyleProp, valveIssue, type Hass, type Entity } from './types';
import css from './extras.css' with { type: 'text' };
import { openLightSheet, refreshLightSheet, hasLightSheet } from './light-sheet';
import { glass } from './material';
import { recoveries, assess, live as liveState, lastAiringCost, reachable, SPAN, CAUSE, LONG, type RoomSeries, type Recovery, type Assessment, type Live } from './balance-data';
import { samplesFrom, pushSample, type Sample } from './strom-live-data';
import { HOUR, clock as hhmm } from './warmup-data';

/* Flatwhite DE: Karten für Warmwasser-Boiler, Haustür/Klingel und Geräte mit Strommessung. */

const num = (v: unknown) => v !== null && v !== undefined && v !== '' && Number.isFinite(Number(v)) ? Number(v) : undefined;
const valid = (s?: string) => !!s && s !== 'unknown' && s !== 'unavailable';
const deg = (v?: number) => v === undefined ? '—' : `${Math.round(v * 10) / 10}°`.replace('.', ',');
const watts = (v?: number) => v === undefined ? '—' : v >= 1000 ? `${(v / 1000).toFixed(2).replace('.', ',')} kW` : `${Math.round(v)} W`;
const kwh = (v?: number) => v === undefined ? '—' : `${v.toFixed(1).replace('.', ',')} kWh`;
const euro = (v: number) => v.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
const CONFIRM_MS = 4000;
/** Häufige englische Zustände und Auswahl-Optionen aus Integrationen auf Deutsch (unbekannte bleiben, wie sie sind). */
const WORDS: Record<string, string> = {
  on: 'An', off: 'Aus', idle: 'Bereit', running: 'Läuft', stopped: 'Gestoppt', suspended: 'Pausiert', paused: 'Pausiert',
  printing: 'Druckt', standby: 'Standby', sleeping: 'Ruht', ready: 'Bereit', error: 'Fehler', ok: 'OK', online: 'Online', offline: 'Offline',
  connected: 'Verbunden', disconnected: 'Getrennt', open: 'Offen', closed: 'Geschlossen', home: 'Zuhause', not_home: 'Unterwegs', away: 'Abwesend',
  charging: 'Lädt', discharging: 'Entlädt', full: 'Voll', low: 'Niedrig', high: 'Hoch', medium: 'Mittel', normal: 'Normal', auto: 'Automatisch',
  heating: 'Heizt', cooling: 'Kühlt', playing: 'Spielt', buffering: 'Lädt', unknown: 'Unbekannt',
  power: 'Leistung', switch: 'Schaltzustand', enabled: 'Aktiv', disabled: 'Inaktiv', active: 'Aktiv', inactive: 'Inaktiv',
};
const UNITS: Record<string, string> = { queries: 'Anfragen', query: 'Anfragen', requests: 'Anfragen', items: 'Einträge', devices: 'Geräte', clients: 'Geräte' };
/** Klartext für binäre Sensoren nach Geräteklasse: „Verbunden“ statt „An“. */
const BINARY: Record<string, [string, string]> = {
  connectivity: ['Verbunden', 'Getrennt'], running: ['Läuft', 'Ruht'], door: ['Offen', 'Zu'], window: ['Offen', 'Zu'], opening: ['Offen', 'Zu'], garage_door: ['Offen', 'Zu'],
  motion: ['Bewegung', 'Ruhig'], occupancy: ['Belegt', 'Frei'], presence: ['Da', 'Weg'], problem: ['Problem', 'OK'], moisture: ['Nass', 'Trocken'],
  battery: ['Niedrig', 'OK'], battery_charging: ['Lädt', 'Lädt nicht'], plug: ['Eingesteckt', 'Ausgesteckt'], update: ['Update da', 'Aktuell'], lock: ['Offen', 'Verriegelt'], smoke: ['Rauch!', 'OK'], safety: ['Unsicher', 'Sicher'],
};
export const binaryText = (deviceClass: unknown, on: boolean) => { const t = BINARY[String(deviceClass ?? '')]; return t ? t[on ? 0 : 1] : on ? 'An' : 'Aus'; };
export const german = (word: string) => WORDS[word.toLowerCase()] ?? word;
const unitDe = (unit: string) => UNITS[unit.toLowerCase()] ?? unit;

export abstract class ExtraCard<C> extends HTMLElement {
  protected root = this.attachShadow({ mode: 'open' });
  protected config!: C;
  protected data?: Hass;
  protected card?: HTMLElement;
  static get observedAttributes() { return ['appearance']; }
  attributeChangedCallback() { this.applyAppearance(); }
  set hass(value: Hass) { this.data = value; this.update(); }
  get hass() { return this.data as Hass; }
  getCardSize() { return 4; }
  protected e(id?: string): Entity | undefined { return id ? this.data?.states[id] : undefined; }
  protected n(id?: string) { return num(this.e(id)?.state); }
  protected applyAppearance() {
    if (!this.card) return;
    const dark = this.getAttribute('appearance') === 'dark';
    this.card.classList.toggle('dark', dark);
    this.card.classList.toggle('light', !dark);
  }
  protected frame(kind: string) {
    const style = el('style');
    style.textContent = css + glass;
    this.card = el('article', `extra ${kind} light`);
    this.root.replaceChildren(style, this.card);
    this.applyAppearance();
    return this.card;
  }
  protected call(domain: string, service: string, data: Record<string, unknown>) {
    if (!this.data || !connected(this.data)) return;
    Promise.resolve(this.data.callService(domain, service, data)).catch(() => emitError(this, 'Das Gerät hat nicht reagiert. Bitte nochmal versuchen.'));
  }
  protected press(id: string) {
    const domain = id.split('.')[0];
    if (domain === 'input_button' || domain === 'button') this.call(domain, 'press', { entity_id: id });
    else if (domain === 'script') this.call('script', 'turn_on', { entity_id: id });
    else this.call('homeassistant', 'toggle', { entity_id: id });
  }
  abstract update(): void;
}

/* ───────────────────────── Boiler ───────────────────────── */

export interface BoilerConfig {
  entity: string;
  name?: string;
  /** binary_sensor: heizt gerade */
  heating?: string;
  /** sensor: Leistung (W) */
  power?: string;
  /** sensor: Verbrauch diesen Monat (kWh) */
  energy?: string;
  /** input_number: Strompreis €/kWh */
  price?: string;
  boost?: string;
  stop?: string;
  auto?: string;
  comfort?: string;
  /** sensor: ab welcher Temperatur nachgeheizt wird */
  threshold?: string;
}

/** Heizt der Boiler gerade? Die Leistung der Steckdose (über 50 W) zählt zuerst, weil sie sofort kommt; die Cloud-Meldung des Boilers hängt etwas nach. */
export function boilerHeating(power: number | undefined, heatingState: string | undefined) {
  if (power !== undefined) return power > 50;
  return heatingState === 'on';
}

export class FlatwhiteBoilerCard extends ExtraCard<BoilerConfig> {
  private nodes: Record<string, HTMLElement> = {};
  setConfig(config: BoilerConfig) {
    if (!config?.entity) throw new Error('Bitte die Boiler-Entität (water_heater.*) angeben.');
    this.config = { ...config };
    this.build();
    this.update();
  }
  private build() {
    const c = this.config, card = this.frame('boiler');
    const head = el('header');
    const glyph = el('div', 'badge'); glyph.append(icon('mdi:water-boiler'));
    const titles = el('div', 'titles');
    const name = el('button', 'title', c.name || 'Warmwasser');
    name.addEventListener('click', () => moreInfo(this, c.entity));
    this.nodes.status = el('p', 'status');
    titles.append(name, this.nodes.status);
    this.nodes.chip = el('span', 'chip');
    head.append(glyph, titles, this.nodes.chip);

    const stage = el('div', 'stage');
    const gauge = el('div', 'gauge');
    this.nodes.gauge = gauge;
    const inner = el('div', 'gauge-inner');
    this.nodes.temp = el('div', 'gauge-value');
    this.nodes.target = el('div', 'gauge-label');
    inner.append(this.nodes.temp, this.nodes.target);
    gauge.append(inner);
    const side = el('div', 'side');
    if (c.comfort) {
      const step = el('div', 'stepper');
      const down = button('Komforttemperatur senken', 'mdi:minus', () => this.nudge(-1), 'round');
      const up = button('Komforttemperatur erhöhen', 'mdi:plus', () => this.nudge(1), 'round');
      const read = el('div', 'step-read');
      this.nodes.comfort = el('span', 'step-value');
      read.append(el('span', 'step-label', 'Komfort'), this.nodes.comfort);
      step.append(down, read, up);
      side.append(step);
    }
    this.nodes.heat = el('div', 'fact heat-state');
    this.nodes.idle = el('div', 'fact');
    this.nodes.month = el('div', 'fact');
    side.append(this.nodes.heat, this.nodes.idle, this.nodes.month);
    stage.append(gauge, side);

    const actions = el('div', 'actions');
    if (c.boost) { const b = el('button', 'primary wide'); b.type = 'button'; b.append(icon('mdi:fire'), el('span', '', 'Jetzt aufheizen')); b.addEventListener('click', () => this.press(c.boost!)); this.nodes.boost = b; actions.append(b); }
    if (c.stop) { const b = el('button', 'secondary wide'); b.type = 'button'; b.append(icon('mdi:stop-circle-outline'), el('span', '', 'Stopp')); b.addEventListener('click', () => this.press(c.stop!)); this.nodes.stop = b; actions.append(b); }
    if (c.auto) {
      const b = el('button', 'toggle-chip'); b.type = 'button';
      b.append(icon('mdi:leaf'), el('span', '', 'Sparautomatik'));
      b.addEventListener('click', () => this.call('input_boolean', 'toggle', { entity_id: c.auto }));
      this.nodes.auto = b; actions.append(b);
    }
    card.append(head, stage, actions);
  }
  private nudge(dir: 1 | -1) {
    const id = this.config.comfort!; const e = this.e(id); const v = num(e?.state); if (v === undefined) return;
    const step = num(e?.attributes.step) || 1, min = num(e?.attributes.min) ?? 40, max = num(e?.attributes.max) ?? 65;
    this.call('input_number', 'set_value', { entity_id: id, value: Math.min(max, Math.max(min, v + dir * step)) });
  }
  update() {
    if (!this.card || !this.data) return;
    const c = this.config, e = this.e(c.entity);
    const online = connected(this.data) && valid(e?.state);
    const cur = num(e?.attributes.current_temperature), target = num(e?.attributes.temperature);
    const power = this.n(c.power);
    const heating = boilerHeating(power, c.heating ? this.e(c.heating)?.state : undefined);
    const auto = c.auto ? this.e(c.auto)?.state === 'on' : undefined;
    this.card.classList.toggle('heating', heating);
    this.card.classList.toggle('offline', !online);
    setText(this.nodes.status, !online ? 'Nicht verfügbar' : heating ? `Heizt auf ${deg(target)}` : cur !== undefined && target !== undefined && cur >= target - 1 ? 'Warm & bereit' : `Hält ${deg(target)}`);
    setText(this.nodes.chip, heating && power !== undefined ? watts(power) : auto ? 'Sparmodus' : online ? 'Bereit' : '—');
    this.nodes.chip.classList.toggle('hot', heating);
    setText(this.nodes.temp, deg(cur));
    setText(this.nodes.target, target === undefined ? '' : `Ziel ${deg(target)}`);
    const p = cur === undefined ? 0 : Math.max(0, Math.min(1, (cur - 20) / 50));
    this.nodes.gauge.style.setProperty('--p', String(Math.round(p * 100)));
    if (this.nodes.comfort) setText(this.nodes.comfort, deg(this.n(c.comfort)));
    setText(this.nodes.heat, !online ? '' : heating ? `Heizt gerade${power !== undefined && power > 50 ? ` · ${watts(power)}` : ''}` : 'Heizt gerade nicht');
    this.nodes.heat.hidden = !online;
    this.nodes.heat.classList.toggle('on', heating);
    const thr = this.n(c.threshold);
    setText(this.nodes.idle, thr !== undefined ? `Nachheizen unter ${deg(thr)}` : '');
    this.nodes.idle.hidden = thr === undefined;
    const month = this.n(c.energy), price = this.n(c.price);
    setText(this.nodes.month, month === undefined ? '' : `Diesen Monat ${kwh(month)}${price !== undefined ? ` · ${euro(month * price)}` : ''}`);
    this.nodes.month.hidden = month === undefined;
    if (this.nodes.auto) { this.nodes.auto.classList.toggle('on', !!auto); setAttr(this.nodes.auto, 'aria-pressed', String(!!auto)); }
    for (const b of [this.nodes.boost, this.nodes.stop, this.nodes.auto]) if (b) (b as HTMLButtonElement).disabled = !connected(this.data);
    if (this.nodes.boost) (this.nodes.boost as HTMLButtonElement).classList.toggle('busy', heating);
  }
}

/* ───────────────────────── Haustür / Klingel ───────────────────────── */

/** Wann ein Standbild aufgenommen wurde: aus dem `timestamp`-Attribut (Unix-Sekunden, z. B. ring-mqtt), sonst jetzt. */
export function shotTime(e: Entity | undefined, now: number) {
  const t = Number(e?.attributes?.timestamp);
  return Number.isFinite(t) && t > 1e9 && t < 1e10 && t * 1000 <= now + 5000 ? Math.min(now, t * 1000) : now;
}

export interface DoorConfig {
  name: string;
  camera?: string;
  /** button/lock/script, das die Tür öffnet */
  open?: string;
  /** event.* oder binary_sensor der Klingel */
  ring?: string;
  /** event.* oder binary_sensor der Bewegung */
  motion?: string;
  /** Kamera (z. B. local_file) mit dem gespeicherten Foto vom letzten Klingeln */
  ring_photo?: string;
  /** Kamera mit dem gespeicherten Foto der letzten Bewegung */
  motion_photo?: string;
  /** Kamera nur für das Standbild (z. B. ring-mqtt „Snapshot“), wenn die Live-Kamera selbst keins liefert.
   *  Antippen öffnet weiter das Live-Bild von `camera`; ein `timestamp`-Attribut (Sekunden) gibt das Alter des Bilds an. */
  still?: string;
  /** Standbild alle n Sekunden erneuern, solange die Karte zu sehen ist (Standard 15, 0 = nur beim Öffnen) */
  refresh?: number;
}
export interface DoorsConfig {
  doors: DoorConfig[]; title?: string;
  /** Schmal, solange nichts los ist: eine Zeile je Tür ohne Bilder (holt dann auch keine Standbilder).
   *  Voll bei Klingeln (10 Min.), Bewegung (5 Min.), Live-Bild oder über den Knopf oben. */
  compact?: boolean;
}
/** Wie lange nach Klingeln bzw. Bewegung die schmale Eingang-Karte voll bleibt. */
const DOOR_BUSY_RING = 10 * 60000, DOOR_BUSY_MOTION = 5 * 60000;

type DoorRow = {
  config: DoorConfig; row: HTMLElement; shot?: HTMLButtonElement; img?: HTMLImageElement; tag?: HTMLElement; when: HTMLElement;
  open?: HTMLButtonElement; label?: HTMLElement; armed: number; timer?: ReturnType<typeof setTimeout>;
  /** Standbild: wann zuletzt geladen, Fehlversuche, nächster Versuch */
  still: { ok?: number; fails: number; next: number; busy: boolean };
  /** Letztes Bild aus einem selbst geöffneten Live-Bild (für Kameras ohne Standbilder, z. B. Ring ohne Abo); bleibt im Browser. */
  frame?: { t: number; url: string };
  shots: { camera: string; source?: string; img: HTMLImageElement; time: HTMLElement; box: HTMLElement }[];
};
/** Wie oft der Takt läuft; Standbilder je Tür nach `refresh`. */
const DOOR_TICK = 5000;
/** Live-Bild in der Karte endet von selbst: eine Ring-Live-Sitzung belegt die Kamera und den Akku einer Batterie-Klingel. */
const DOOR_LIVE_MS = 2 * 60000;
export const ageText = (ms: number) => ms < 60000 ? `${Math.max(1, Math.round(ms / 1000))} s` : ms < 3600000 ? `${Math.round(ms / 60000)} Min.`
  : ms < 48 * 3600000 ? `${Math.round(ms / 3600000)} Std.` : `${Math.round(ms / 86400000)} T.`;
/** Letztes Live-Bild je Kamera, nur im Browser dieses Geräts. */
const FRAME_KEY = (camera: string) => `flatwhite-door-frame:${camera}`;
function loadFrame(camera: string): { t: number; url: string } | undefined {
  try {
    const f = JSON.parse(localStorage.getItem(FRAME_KEY(camera)) || 'null');
    return f && typeof f.t === 'number' && typeof f.url === 'string' && f.url.startsWith('data:image/') ? f : undefined;
  } catch { return undefined; }
}
function saveFrame(camera: string, f: { t: number; url: string }) { try { localStorage.setItem(FRAME_KEY(camera), JSON.stringify(f)); } catch { /* voll oder gesperrt: dann eben nur bis zum Neuladen */ } }
/** Das <video> des Live-Bilds finden, auch durch die Shadow-DOMs der HA-Karten hindurch. */
export function findVideo(root: Element | ShadowRoot | null | undefined, depth = 0): HTMLVideoElement | undefined {
  if (!root || depth > 12) return undefined;
  for (const n of Array.from(root.querySelectorAll('*'))) {
    if (n.tagName === 'VIDEO') return n as HTMLVideoElement;
    const v = findVideo((n as HTMLElement).shadowRoot, depth + 1);
    if (v) return v;
  }
  return undefined;
}
/** Aktuelles Videobild als JPEG (höchstens 640 px breit); nichts bei noch schwarzem oder fehlendem Bild. */
export function grabFrame(v: HTMLVideoElement, max = 640): string | undefined {
  if (!v.videoWidth || !v.videoHeight || v.readyState < 2) return undefined;
  const k = Math.min(1, max / v.videoWidth);
  const c = document.createElement('canvas'); c.width = Math.round(v.videoWidth * k); c.height = Math.round(v.videoHeight * k);
  const ctx = c.getContext('2d');
  if (!ctx) return undefined;
  try {
    ctx.drawImage(v, 0, 0, c.width, c.height);
    const px = ctx.getImageData(0, 0, c.width, c.height).data;
    let sum = 0, n = 0;
    for (let i = 0; i < px.length; i += 4 * 97) { sum += px[i] + px[i + 1] + px[i + 2]; n += 3; }
    if (!n || sum / n < 4) return undefined;
    return c.toDataURL('image/jpeg', 0.72);
  } catch { return undefined; }
}

export class FlatwhiteDoorCard extends ExtraCard<DoorsConfig> {
  private rows: DoorRow[] = [];
  private photoTick = 0;
  private refresh?: ReturnType<typeof setInterval>;
  private seen = true;
  private io?: IntersectionObserver;
  private live?: { row: DoorRow; panel: HTMLElement; note: HTMLElement; until: number; card?: any; timer: ReturnType<typeof setTimeout> };
  /** Schmale Karte von Hand aufgeklappt */
  private expanded = false;
  private expandButton?: HTMLButtonElement;
  setConfig(config: DoorsConfig | DoorConfig[]) {
    const doors = Array.isArray(config) ? config : config?.doors;
    if (!doors?.length) throw new Error('Bitte mindestens eine Tür angeben.');
    this.config = Array.isArray(config) ? { doors } : { doors, title: config.title, compact: config.compact };
    this.build();
    this.update();
  }
  connectedCallback() {
    this.refresh ??= setInterval(() => this.tick(), DOOR_TICK);
    /* Standbilder nur holen, wenn die Karte zu sehen ist: jedes Bild weckt die Kamera */
    if (!this.io && typeof IntersectionObserver !== 'undefined') {
      this.io = new IntersectionObserver(entries => { for (const e of entries) this.seen = e.isIntersecting; if (this.seen) this.tick(); });
      this.io.observe(this);
    }
  }
  disconnectedCallback() {
    if (this.refresh) clearInterval(this.refresh); this.refresh = undefined;
    this.io?.disconnect(); this.io = undefined;
    for (const r of this.rows) if (r.timer) clearTimeout(r.timer);
    this.closeLive();
  }
  private build() {
    this.closeLive();
    const card = this.frame('doors');
    const head = el('header');
    const glyph = el('div', 'badge'); glyph.append(icon('mdi:doorbell-video'));
    const titles = el('div', 'titles');
    titles.append(el('h2', 'title', this.config.title || 'Eingang'), el('p', 'status', 'Klingel & Türöffner'));
    head.append(glyph, titles);
    this.expandButton = undefined;
    if (this.config.compact) {
      const b = el('button', 'round door-expand'); b.type = 'button';
      b.append(icon('mdi:image-multiple-outline'));
      b.addEventListener('click', () => { this.expanded = !this.expanded; this.quiet(); });
      head.append(b); this.expandButton = b;
    }
    const list = el('div', 'door-list');
    this.rows = [];
    for (const d of this.config.doors) {
      const row = el('div', 'door');
      const when = el('div', 'door-when');
      const entry: DoorRow = { config: d, row, when, armed: 0, shots: [], still: { fails: 0, next: 0, busy: false }, frame: d.camera ? loadFrame(d.camera) : undefined };
      if (d.camera) {
        const shot = el('button', 'snapshot'); shot.type = 'button'; shot.setAttribute('aria-label', `${d.name} live ansehen`);
        const img = el('img'); img.alt = '';
        const hint = el('span', 'shot-empty live-empty'); hint.append(icon('mdi:play-circle-outline'), el('span', '', 'Live ansehen'));
        const tag = el('span', 'live-tag'); tag.hidden = true;
        shot.append(img, hint, tag);
        shot.addEventListener('click', () => this.toggleLive(entry));
        row.append(shot);
        entry.shot = shot; entry.img = img; entry.tag = tag;
        if (entry.frame) { this.showFrame(entry); this.showAge(entry, Date.now()); }
      }
      const info = el('div', 'door-info');
      info.append(el('div', 'door-name', d.name), when);
      row.append(info);
      if (d.open) {
        const b = el('button', 'primary open'); b.type = 'button';
        const label = el('span', '', 'Tür öffnen');
        b.append(icon('mdi:door-open'), label);
        b.addEventListener('click', () => this.openDoor(entry));
        entry.open = b; entry.label = label;
        row.append(b);
      }
      list.append(row);
      const photos: [string, string, string | undefined][] = [];
      if (d.ring_photo) photos.push(['Klingeln', d.ring_photo, d.ring]);
      if (d.motion_photo) photos.push(['Bewegung', d.motion_photo, d.motion]);
      if (photos.length) {
        const strip = el('div', 'door-shots');
        for (const [name, camera, source] of photos) {
          const b = el('button', 'door-shot'); b.type = 'button'; b.setAttribute('aria-label', `${d.name}: Foto ${name}`);
          const shotImg = el('img'); shotImg.alt = ''; shotImg.loading = 'lazy';
          const cap = el('span', 'shot-cap'), time = el('span', 'shot-time');
          cap.append(el('span', 'shot-name', name), time);
          b.append(shotImg, empty(), cap);
          watchImage(shotImg, b);
          b.addEventListener('click', () => moreInfo(this, camera));
          strip.append(b);
          entry.shots.push({ camera, source, img: shotImg, time, box: b });
        }
        list.append(strip);
      }
      this.rows.push(entry);
    }
    card.append(head, list);
  }
  private tick() {
    this.photoTick++;
    const now = Date.now();
    const visible = this.seen && (typeof document === 'undefined' || document.visibilityState !== 'hidden');
    if (this.live) { this.liveNote(this.live, now); this.keepFrame(this.live.row, this.live.card); }
    const quiet = this.quiet();
    for (const r of this.rows) {
      if (visible && !quiet && r.shot && this.live?.row !== r && !r.still.busy && now >= r.still.next) this.fetchStill(r);
      this.showAge(r, now);
    }
    if (this.photoTick % 12 === 0) this.update();
  }
  /** Neues Standbild im Hintergrund laden und erst tauschen, wenn es da ist: kein Flackern, und bei einem Fehler bleibt das letzte. */
  private fetchStill(r: DoorRow) {
    const source = this.e(r.config.still ?? r.config.camera);
    const pic = source?.attributes.entity_picture as string | undefined;
    if (!pic || !r.shot) return;
    const every = Math.max(0, r.config.refresh ?? 15) * 1000;
    r.still.busy = true;
    const im = el('img'); im.alt = '';
    im.addEventListener('load', () => {
      const now = Date.now();
      r.still = { ok: shotTime(this.e(r.config.still ?? r.config.camera), now), fails: 0, next: every ? now + every : Infinity, busy: false };
      r.img?.replaceWith(im); r.img = im;
      r.shot!.classList.remove('missing', 'from-live');
      this.showAge(r, now);
    });
    im.addEventListener('error', () => {
      const now = Date.now(), fails = r.still.fails + 1;
      /* ohne je ein Bild (z. B. Ring ohne Abo liefert keine Standbilder): selten nachfragen, Live geht trotzdem */
      const wait = r.still.ok ? 60000 : fails >= 2 ? 5 * 60000 : 20000;
      r.still = { ok: r.still.ok, fails, next: now + wait, busy: false };
      if (!r.still.ok) this.showFrame(r);
      this.showAge(r, now);
    });
    im.src = `${pic}${pic.includes('?') ? '&' : '?'}t=${Date.now()}`;
  }
  /** Ohne Standbild der Kamera: das zuletzt selbst gesehene Live-Bild zeigen, sonst „Live ansehen“. */
  private showFrame(r: DoorRow) {
    if (!r.shot || !r.img) return;
    const f = r.still.ok === undefined ? r.frame : undefined;
    if (f && r.img.getAttribute('src') !== f.url) r.img.src = f.url;
    r.shot.classList.toggle('missing', r.still.ok === undefined && !f);
    r.shot.classList.toggle('from-live', !!f);
  }
  /** Bild aus dem offenen Live-Bild merken (alle paar Sekunden und beim Schließen). */
  private keepFrame(r: DoorRow, card: any) {
    if (!r.config.camera || !card) return;
    const v = findVideo(card.shadowRoot) ?? findVideo(card);
    const url = v && grabFrame(v);
    if (!url) return;
    r.frame = { t: Date.now(), url };
    saveFrame(r.config.camera, r.frame);
    this.showFrame(r);
  }
  private showAge(r: DoorRow, now: number) {
    if (!r.tag) return;
    const live = this.live?.row === r;
    const since = r.still.ok ?? r.frame?.t;
    const age = since === undefined ? undefined : now - since;
    r.tag.hidden = !live && age === undefined;
    r.tag.classList.toggle('stale', !live && age !== undefined && age > (r.config.still ? 180000 : 60000));
    setText(r.tag, live ? 'LIVE' : age === undefined ? '' : ageText(age));
    setAttr(r.tag, 'title', live ? 'Live-Bild' : age === undefined ? '' : r.still.ok === undefined ? `Letztes Live-Bild von vor ${ageText(age)}` : `Standbild von vor ${ageText(age)}`);
  }
  /** Live-Bild direkt in der Karte (Home-Assistant-Kamerastream), endet nach zwei Minuten von selbst. */
  private async toggleLive(r: DoorRow) {
    if (this.live?.row === r) { this.closeLive(); return; }
    this.closeLive();
    const camera = r.config.camera!;
    const panel = el('div', 'door-live');
    const box = el('div', 'door-live-box');
    const bar = el('div', 'door-live-bar');
    const more = el('button', 'door-live-btn'); more.type = 'button'; more.append(icon('mdi:arrow-expand'), el('span', '', 'Groß'));
    more.addEventListener('click', () => moreInfo(this, camera));
    const close = el('button', 'door-live-btn'); close.type = 'button'; close.append(icon('mdi:close'), el('span', '', 'Schließen'));
    close.addEventListener('click', () => this.closeLive());
    const note = el('span', 'door-live-note');
    bar.append(note, more, close);
    panel.append(box, bar);
    r.row.after(panel);
    const live = { row: r, panel, note, until: Date.now() + DOOR_LIVE_MS, timer: setTimeout(() => this.closeLive(), DOOR_LIVE_MS) } as NonNullable<typeof this.live>;
    this.liveNote(live, Date.now());
    this.live = live;
    this.quiet();
    r.shot?.classList.add('streaming');
    this.showAge(r, Date.now());
    let card: any;
    try {
      const helpers = await (window as any).loadCardHelpers?.();
      card = helpers?.createCardElement?.({ type: 'picture-entity', entity: camera, camera_view: 'live', show_name: false, show_state: false, fit_mode: 'cover', aspect_ratio: '16:9', tap_action: { action: 'more-info' } });
    } catch { card = undefined; }
    if (this.live !== live) return;
    if (!card) { this.closeLive(); moreInfo(this, camera); return; }
    if (this.data) card.hass = this.data;
    live.card = card;
    box.append(card);
  }
  /** Restzeit des Live-Bilds: „noch 2 Min.“ … „noch 15 s“ */
  private liveNote(l: NonNullable<typeof this.live>, now: number) {
    const rest = Math.max(0, l.until - now);
    setText(l.note, `Live · noch ${rest > 60000 ? `${Math.ceil(rest / 60000)} Min.` : `${Math.max(5, Math.ceil(rest / 5000) * 5)} s`}`);
  }
  private closeLive() {
    const l = this.live;
    if (!l) return;
    this.keepFrame(l.row, l.card);
    this.live = undefined;
    clearTimeout(l.timer);
    l.panel.remove();
    l.row.shot?.classList.remove('streaming');
    /* danach gleich ein frisches Standbild */
    l.row.still.next = 0;
    this.showAge(l.row, Date.now());
    this.quiet();
  }
  /** Ist gerade etwas los an einer Tür? */
  private busy(now = Date.now()) {
    if (this.live || this.rows.some(r => r.armed)) return true;
    const ago = (id?: string) => { const e = this.e(id); const t = e ? new Date(e.entity_id.startsWith('event.') ? e.state : e.last_changed || '').getTime() : NaN; return Number.isFinite(t) ? now - t : Infinity; };
    return this.rows.some(r => ago(r.config.ring) < DOOR_BUSY_RING || ago(r.config.motion) < DOOR_BUSY_MOTION);
  }
  /** Schmale Ansicht setzen (nur mit compact); gibt zurück, ob sie gerade schmal ist. */
  private quiet() {
    const busy = this.config?.compact ? this.busy() : true;
    const quiet = !!this.config?.compact && !busy && !this.expanded;
    this.card?.classList.toggle('quiet', quiet);
    if (this.expandButton) {
      this.expandButton.hidden = busy;
      this.expandButton.classList.toggle('on', this.expanded);
      this.expandButton.setAttribute('aria-label', this.expanded ? 'Kamerabilder ausblenden' : 'Kamerabilder zeigen');
      this.expandButton.setAttribute('aria-pressed', String(this.expanded));
    }
    return quiet;
  }
  private openDoor(r: DoorRow) {
    if (!r.open || !r.config.open) return;
    if (Date.now() - r.armed > CONFIRM_MS) {
      r.armed = Date.now(); r.open.classList.add('armed'); setText(r.label!, 'Nochmal tippen');
      if (r.timer) clearTimeout(r.timer);
      r.timer = setTimeout(() => { r.armed = 0; r.open!.classList.remove('armed'); setText(r.label!, 'Tür öffnen'); }, CONFIRM_MS);
      return;
    }
    r.armed = 0; if (r.timer) clearTimeout(r.timer);
    const id = r.config.open, domain = id.split('.')[0];
    if (domain === 'lock') this.call('lock', 'unlock', { entity_id: id }); else this.press(id);
    r.open.classList.remove('armed'); r.open.classList.add('done'); setText(r.label!, 'Geöffnet');
    r.timer = setTimeout(() => { r.open!.classList.remove('done'); setText(r.label!, 'Tür öffnen'); }, 3000);
  }
  update() {
    if (!this.card || !this.data) return;
    if (this.live?.card) this.live.card.hass = this.data;
    const now = Date.now();
    const quiet = this.quiet();
    for (const r of this.rows) {
      const cam = this.e(r.config.still ?? r.config.camera);
      /* erstes Standbild gleich, nicht erst beim nächsten Takt */
      if (!quiet && r.shot && r.still.ok === undefined && r.still.fails === 0 && !r.still.busy && cam?.attributes.entity_picture && this.live?.row !== r) this.fetchStill(r);
      const ring = this.e(r.config.ring);
      const at = ring ? new Date(ring.entity_id.startsWith('event.') ? ring.state : ring.last_changed || '') : undefined;
      const ago = at && !Number.isNaN(at.getTime()) ? now - at.getTime() : undefined;
      const recent = ago !== undefined && ago < 120000;
      r.row.classList.toggle('ringing', recent);
      /* beim Klingeln sofort ein frisches Bild */
      if (recent && r.still.ok !== undefined && at!.getTime() > r.still.ok && !r.still.busy) r.still.next = 0;
      setText(r.when, ago === undefined ? (cam ? 'Kamera bereit' : '') : recent ? 'Klingelt gerade!' : `Zuletzt geklingelt ${relative(at!)}`);
      if (r.open) r.open.disabled = !connected(this.data) || !valid(this.e(r.config.open)?.state);
      for (const p of r.shots) {
        const photo = this.e(p.camera), src = this.e(p.source);
        const t = src ? new Date(src.entity_id.startsWith('event.') ? src.state : src.last_changed || '') : undefined;
        const ok = t && !Number.isNaN(t.getTime());
        if (!quiet && photo?.attributes.entity_picture) {
          // Neu laden, sobald ein neues Ereignis kam (Foto wird dann neu gespeichert), sonst einmal pro Minute.
          const url = `${photo.attributes.entity_picture}&v=${ok ? t!.getTime() : 0}-${Math.floor(this.photoTick / 12)}`;
          if (p.img.getAttribute('src') !== url) p.img.src = url;
        }
        setText(p.time, p.box.classList.contains('missing') ? 'kein Foto' : ok ? relative(t!) : 'noch keins');
      }
    }
  }
}
/** Platzhalter für ein Bild, das (noch) nicht geladen werden kann. */
function empty() { const s = el('span', 'shot-empty'); s.append(icon('mdi:image-off-outline')); return s; }
/** Kaputtes Bild (z. B. Foto nie gespeichert, Kamera offline) nicht als Fehlersymbol zeigen, sondern als Platzhalter. */
function watchImage(img: HTMLImageElement, box: HTMLElement) {
  img.addEventListener('error', () => box.classList.add('missing'));
  img.addEventListener('load', () => box.classList.remove('missing'));
}
/** Uhrzeit „HH:MM[:SS]“ um `minutes` vor oder zurück, auf das Raster gerundet, über Mitternacht hinweg. */
export function timeStep(state: string | undefined, dir: 1 | -1, minutes: number) {
  const m = /^(\d\d):(\d\d)/.exec(state || ''); if (!m) return undefined;
  const now = Number(m[1]) * 60 + Number(m[2]);
  const snapped = dir > 0 ? Math.floor(now / minutes) * minutes + minutes : Math.ceil(now / minutes) * minutes - minutes;
  const t = ((snapped % 1440) + 1440) % 1440;
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}:00`;
}
/** Zeitpunkt in Vergangenheit oder Zukunft lesbar machen. */
function when(d: Date) {
  if (d.getTime() <= Date.now() + 60000) return relative(d);
  const mins = Math.round((d.getTime() - Date.now()) / 60000);
  if (mins < 60) return `in ${mins} Min.`;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const time = d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
  if (d.getTime() < today.getTime() + 86400000) return `heute ${time}`;
  if (d.getTime() < today.getTime() + 2 * 86400000) return `morgen ${time}`;
  return d.toLocaleDateString('de-DE', { day: 'numeric', month: 'short' }) + ` ${time}`;
}
function relative(d: Date) {
  const mins = Math.round((Date.now() - d.getTime()) / 60000);
  if (mins < 60) return `vor ${mins} Min.`;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const time = d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
  if (d >= today) return `heute ${time}`;
  if (d.getTime() >= today.getTime() - 86400000) return `gestern ${time}`;
  return d.toLocaleDateString('de-DE', { day: 'numeric', month: 'short' }) + ` ${time}`;
}

/* ───────────────────────── Geräte (Steckdosen mit Messung) ───────────────────────── */

export interface ApplianceConfig {
  name: string;
  icon?: string;
  power?: string;
  energy?: string;
  switch?: string;
  /** ab wie viel Watt das Gerät „läuft“ (Standard 5) */
  running?: number;
}
export interface AppliancesConfig { title?: string; devices: ApplianceConfig[]; price?: string; total?: string; /** Statistik-ID des Hauszählers (kWh): zeigt „Haus heute“ ab Mitternacht. */ today?: string; }

export class FlatwhiteAppliancesCard extends ExtraCard<AppliancesConfig> {
  private rows: { config: ApplianceConfig; row: HTMLElement; state: HTMLElement; value: HTMLElement; bar: HTMLElement; toggle?: HTMLButtonElement }[] = [];
  private totalNode?: HTMLElement;
  private houseRow?: { value: HTMLElement; state: HTMLElement };
  private todayKwh?: number;
  private todayAt = 0;
  private todayLoading = false;
  private todayTimer?: ReturnType<typeof setInterval>;
  connectedCallback() { this.todayTimer ??= setInterval(() => { this.todayAt = 0; this.update(); }, 300000); }
  disconnectedCallback() { if (this.todayTimer) clearInterval(this.todayTimer); this.todayTimer = undefined; }
  private async loadToday() {
    const id = this.config.today; const hass = this.data as any;
    if (!id || !hass?.callWS || this.todayLoading || Date.now() - this.todayAt < 300000) return;
    this.todayLoading = true;
    try {
      const start = new Date(); start.setHours(0, 0, 0, 0);
      const res = await hass.callWS({ type: 'recorder/statistics_during_period', start_time: start.toISOString(), end_time: new Date().toISOString(), statistic_ids: [id], period: 'hour', types: ['change'], units: { energy: 'kWh' } });
      const pts: any[] = res?.[id] || [];
      this.todayKwh = pts.reduce((s, p) => s + (Number.isFinite(Number(p.change)) ? Number(p.change) : 0), 0);
      this.todayAt = Date.now();
    } catch { this.todayAt = Date.now() - 240000; }
    finally { this.todayLoading = false; }
    this.update();
  }
  setConfig(config: AppliancesConfig) {
    if (!config?.devices?.length) throw new Error('Bitte mindestens ein Gerät angeben.');
    this.config = { ...config };
    this.build();
    this.update();
  }
  private build() {
    const card = this.frame('appliances');
    const head = el('header');
    const glyph = el('div', 'badge'); glyph.append(icon('mdi:power-plug-outline'));
    const titles = el('div', 'titles');
    this.totalNode = el('p', 'status');
    titles.append(el('h2', 'title', this.config.title || 'Geräte'), this.totalNode);
    head.append(glyph, titles);
    const list = el('div', 'app-list');
    this.rows = [];
    this.houseRow = undefined;
    if (this.config.today) {
      const row = el('div', 'app house');
      const ic = el('button', 'app-icon'); ic.type = 'button'; ic.append(icon('mdi:home-lightning-bolt-outline'));
      ic.setAttribute('aria-label', 'Hausverbrauch Details');
      ic.addEventListener('click', () => moreInfo(this, this.config.total || this.config.today || ''));
      const info = el('div', 'app-info'); const state = el('div', 'app-state');
      info.append(el('div', 'app-name', 'Haus heute'), state);
      const value = el('div', 'app-value');
      row.append(ic, info, value); list.append(row);
      this.houseRow = { value, state };
    }
    for (const d of this.config.devices) {
      const row = el('div', 'app');
      const ic = el('button', 'app-icon'); ic.type = 'button'; ic.append(icon(d.icon || 'mdi:power-plug'));
      ic.setAttribute('aria-label', `${d.name} Details`);
      ic.addEventListener('click', () => moreInfo(this, d.power || d.switch || ''));
      const info = el('div', 'app-info');
      const state = el('div', 'app-state');
      const bar = el('div', 'app-bar'); bar.append(el('span'));
      info.append(el('div', 'app-name', d.name), state, bar);
      const value = el('div', 'app-value');
      row.append(ic, info, value);
      let toggle: HTMLButtonElement | undefined;
      if (d.switch) { toggle = button(`${d.name} schalten`, 'mdi:power', () => this.call('homeassistant', 'toggle', { entity_id: d.switch }), 'round power'); row.append(toggle); }
      list.append(row);
      this.rows.push({ config: d, row, state, value, bar, toggle });
    }
    card.append(head, list);
  }
  update() {
    if (!this.card || !this.data) return;
    const price = this.n(this.config.price);
    const powers = this.rows.map(r => this.n(r.config.power) ?? 0);
    const max = Math.max(100, ...powers);
    let sum = 0, monthSum = 0;
    this.rows.forEach((r, i) => {
      const p = this.n(r.config.power), month = this.n(r.config.energy);
      const on = r.config.switch ? this.e(r.config.switch)?.state === 'on' : true;
      const running = (p ?? 0) >= (r.config.running ?? 5);
      sum += p ?? 0; monthSum += month ?? 0;
      r.row.classList.toggle('running', running);
      r.row.classList.toggle('off', !on);
      setText(r.state, !on ? 'Aus' : p === undefined ? 'Kein Messwert' : running ? 'Läuft' : 'Ruht');
      setText(r.value, `${watts(p)}${month !== undefined ? `\n${kwh(month)}${price !== undefined ? ` · ${euro(month * price)}` : ''}` : ''}`);
      (r.bar.firstElementChild as HTMLElement).style.width = `${Math.round(((powers[i]) / max) * 100)}%`;
      if (r.toggle) { r.toggle.classList.toggle('on', on); r.toggle.setAttribute('aria-pressed', String(on)); r.toggle.disabled = !connected(this.data); }
    });
    const total = this.n(this.config.total);
    if (this.houseRow) {
      void this.loadToday();
      const k = this.todayKwh;
      setText(this.houseRow.value, k === undefined ? '…' : `${kwh(k)}${price !== undefined ? `\n${euro(k * price)}` : ''}`);
      setText(this.houseRow.state, total !== undefined ? `Jetzt ${watts(total)} · seit 0 Uhr` : 'seit 0 Uhr');
    }
    if (this.totalNode) setText(this.totalNode, `Geräte ${watts(sum)}${total !== undefined && !this.houseRow ? ` · Haus ${watts(total)}` : ''}${monthSum ? ` · Monat ${kwh(monthSum)}` : ''}`);
  }
}

/* ───────────────────────── Steuerung (Schalter, Regler, Auswahl) ───────────────────────── */

export interface ControlItem {
  entity: string;
  name?: string;
  icon?: string;
  /** zweimal tippen zum Schalten (für Kühlschrank, WLAN …) */
  confirm?: boolean;
  /** nur anzeigen, nicht schalten */
  readonly?: boolean;
  /** Beschriftung der Taste bei button/script/scene */
  action?: string;
  /** kurze zweite Zeile: erklärt, was die Taste macht (button/script/scene) */
  subtitle?: string;
}
export interface ControlsConfig { title?: string; icon?: string; items: (ControlItem | string)[];
  /** Kacheln statt Liste (z. B. Schnellzugriff in der Übersicht): ganze Kachel schaltet, Auswahl öffnet die Liste des Telefons. */
  tiles?: boolean;
  /** Zugeklappt (z. B. Einstellungen): eine kleine Kachel mit Zusammenfassung; antippen öffnet die ganze Liste in einem Fenster. */
  fold?: boolean; }

type ControlRow = { item: ControlItem; row: HTMLElement; state: HTMLElement; /** Symbol-Knopf: zeigt bei Mediaplayern (z. B. Spielkonsole) das Cover */ pic?: HTMLElement; control?: HTMLButtonElement; value?: HTMLElement; down?: HTMLButtonElement; up?: HTMLButtonElement; select?: HTMLSelectElement; armed: number; timer?: ReturnType<typeof setTimeout> };
const TOGGLE = new Set(['switch', 'input_boolean', 'light', 'fan', 'automation', 'siren', 'lock']);
const NUMBER = new Set(['number', 'input_number']);
const SELECT = new Set(['select', 'input_select']);
const PRESS = new Set(['button', 'input_button', 'script', 'scene']);
const DEFAULT_ICON: Record<string, string> = { switch: 'mdi:toggle-switch-outline', input_boolean: 'mdi:toggle-switch-outline', light: 'mdi:lightbulb-outline', automation: 'mdi:robot-outline', number: 'mdi:tune-variant', input_number: 'mdi:tune-variant', select: 'mdi:format-list-bulleted', input_select: 'mdi:format-list-bulleted', lock: 'mdi:lock-outline', siren: 'mdi:alarm-light-outline', button: 'mdi:gesture-tap-button', input_button: 'mdi:gesture-tap-button', script: 'mdi:script-text-outline', scene: 'mdi:palette-outline', fan: 'mdi:fan', sensor: 'mdi:information-outline', binary_sensor: 'mdi:information-outline' };

export class FlatwhiteControlsCard extends ExtraCard<ControlsConfig> {
  private rows: ControlRow[] = [];
  private sheet?: HTMLDialogElement;
  private summary?: HTMLElement;
  setConfig(config: ControlsConfig) {
    if (!config?.items?.length) throw new Error('Bitte mindestens einen Eintrag angeben.');
    this.config = { ...config };
    this.build();
    this.update();
  }
  disconnectedCallback() { for (const r of this.rows) if (r.timer) clearTimeout(r.timer); this.closeFold(); }
  /** Zugeklappt: das Fenster mit der ganzen Liste öffnen bzw. schließen. */
  openFold() { const d = this.sheet; if (!d || d.open) return; if (typeof d.showModal === 'function') { try { d.showModal(); } catch { d.setAttribute('open', ''); } } else d.setAttribute('open', ''); this.card?.setAttribute('aria-expanded', 'true'); }
  closeFold() { const d = this.sheet; if (!d) return; if (d.open && typeof d.close === 'function') d.close(); d.removeAttribute('open'); this.card?.setAttribute('aria-expanded', 'false'); }
  private label(item: ControlItem) {
    if (item.name) return item.name;
    const e = this.e(item.entity);
    return String(e?.attributes.friendly_name || item.entity.split('.')[1].replace(/_/g, ' '));
  }
  private build() {
    const card = this.frame('controls');
    const head = el('header');
    const glyph = el('div', 'badge'); glyph.append(icon(this.config.icon || 'mdi:tune-variant'));
    const titles = el('div', 'titles');
    titles.append(el('h2', 'title', this.config.title || 'Steuerung'));
    head.append(glyph, titles);
    const fold = !!this.config.fold && !this.config.tiles;
    this.classList.toggle('folded', fold);
    this.sheet = undefined; this.summary = undefined;
    const tiles = !!this.config.tiles;
    if (tiles) card.lang = 'de'; /* für die Silbentrennung langer Namen */
    const list = el('div', tiles ? 'ctl-list tiles' : 'ctl-list');
    this.rows = [];
    for (const raw of this.config.items) {
      const item: ControlItem = typeof raw === 'string' ? { entity: raw } : raw;
      const domain = item.entity.split('.')[0];
      const row = el('div', 'ctl');
      const ic = el('button', 'app-icon'); ic.type = 'button'; ic.append(icon(item.icon || DEFAULT_ICON[domain] || 'mdi:circle-outline'));
      ic.setAttribute('aria-label', 'Details');
      /* Lichter mit Helligkeit oder Farben öffnen das Lichtfenster (Symbol und Name), alles andere das HA-Fenster. */
      const details = () => { const e = this.e(item.entity); if (hasLightSheet(e)) openLightSheet(ic, this.data, item.entity, this.label(item), { dark: this.getAttribute('appearance') === 'dark', onyx: this.getAttribute('data-finish') === 'onyx' }); else { this.closeFold(); moreInfo(this, item.entity); } };
      ic.addEventListener('click', details);
      const info = el('div', 'app-info');
      if (domain === 'light') { info.classList.add('opens'); info.addEventListener('click', details); }
      const name = el('div', 'app-name');
      const state = el('div', 'app-state');
      info.append(name, state);
      row.append(ic, info);
      const r: ControlRow = { item, row, state, armed: 0, ...(domain === 'media_player' ? { pic: ic } : {}) };
      if (TOGGLE.has(domain) && !item.readonly && !(domain === 'siren' && item.action)) {
        const b = el('button', 'switch'); b.type = 'button'; b.append(el('span', 'knob'));
        b.addEventListener('click', () => this.toggle(r));
        r.control = b; row.append(b);
      } else if ((NUMBER.has(domain) || domain === 'input_datetime') && !item.readonly) {
        const step = el('div', 'stepper small');
        r.down = button('Weniger', 'mdi:minus', () => this.nudge(r, -1), 'round');
        r.up = button('Mehr', 'mdi:plus', () => this.nudge(r, 1), 'round');
        r.value = el('span', 'step-value');
        step.append(r.down, r.value, r.up); row.append(step);
      } else if ((PRESS.has(domain) || (domain === 'siren' && item.action)) && !item.readonly) {
        const b = el('button', 'secondary ctl-press', item.action || 'Los'); b.type = 'button';
        b.addEventListener('click', () => this.toggle(r));
        r.control = b; row.append(b);
      } else if (SELECT.has(domain) && !item.readonly) {
        const s = el('select', 'ctl-select');
        s.addEventListener('change', () => this.call(domain, 'select_option', { entity_id: item.entity, option: s.value }));
        r.select = s; row.append(s);
      }
      if (tiles) {
        /* Kachel: die ganze Fläche schaltet bzw. löst aus; Regler bleiben eigene Knöpfe, die Auswahl liegt unsichtbar über der Kachel. */
        row.classList.add('tile');
        if (r.control) {
          row.setAttribute('role', 'button'); row.tabIndex = 0;
          ic.removeEventListener('click', details); info.removeEventListener('click', details); info.classList.remove('opens');
          const fire = (ev: Event) => { if (ev.target === r.control) return; this.toggle(r); };
          row.addEventListener('click', fire);
          row.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); this.toggle(r); } });
          r.control.tabIndex = -1;
        }
        if (r.select) { ic.removeEventListener('click', details); r.select.setAttribute('aria-label', this.label(item)); }
      }
      list.append(row);
      this.rows.push(r);
      (row as any)._name = name;
    }
    if (fold) this.buildFold(card, head, titles, list);
    else card.append(head, list);
  }
  /** Zugeklappt: Kachel (ganze Fläche öffnet) und Fenster mit Kopf, Schließen-Knopf und der Liste. */
  private buildFold(card: HTMLElement, head: HTMLElement, titles: HTMLElement, list: HTMLElement) {
    const title = this.config.title || 'Steuerung';
    card.classList.add('folded'); card.lang = 'de';
    card.tabIndex = 0; card.setAttribute('role', 'button'); card.setAttribute('aria-haspopup', 'dialog'); card.setAttribute('aria-expanded', 'false');
    this.summary = el('p', 'status fold-sum'); titles.append(this.summary);
    const chev = el('span', 'fold-chev'); chev.append(icon('mdi:chevron-right')); head.append(chev);
    const d = el('dialog', 'ctl-sheet') as HTMLDialogElement; d.setAttribute('aria-label', title);
    const sh = el('div', 'sheet-head');
    const b = el('div', 'badge'); b.append(icon(this.config.icon || 'mdi:tune-variant'));
    sh.append(b, el('h2', 'title', title), button('Schließen', 'mdi:close', () => this.closeFold(), 'round sheet-close'));
    d.append(sh, list);
    /* Daneben tippen schließt. (Vor dem HA-Fenster mit Details schließt es sich auch, siehe details.) */
    d.addEventListener('click', (ev) => { if (ev.target !== d) return; const r = d.getBoundingClientRect(), x = (ev as MouseEvent).clientX, y = (ev as MouseEvent).clientY; if (r.width && (x < r.left || x > r.right || y < r.top || y > r.bottom)) this.closeFold(); });
    d.addEventListener('close', () => this.card?.setAttribute('aria-expanded', 'false'));
    this.sheet = d;
    card.append(head, d);
    card.addEventListener('click', (ev) => { if (d.contains(ev.target as Node)) return; this.openFold(); });
    card.addEventListener('keydown', (ev) => { if (ev.target !== card || (ev.key !== 'Enter' && ev.key !== ' ')) return; ev.preventDefault(); this.openFold(); });
  }
  /** Zugeklappt: was in der Kachel steht – Schalter („3 von 5 an“), sonst die ersten Werte; Ausfälle zuerst. */
  private foldSummary() {
    if (!this.summary) return;
    let on = 0, n = 0, bad = 0; const vals: string[] = [];
    for (const r of this.rows) {
      const id = r.item.entity, domain = id.split('.')[0], e = this.e(id);
      if (!e || e.state === 'unavailable') { bad++; continue; }
      if (PRESS.has(domain) || (domain === 'siren' && r.item.action)) continue;
      if (TOGGLE.has(domain) && !r.item.readonly) { n++; if (['on', 'unlocked', 'open'].includes(e.state)) on++; continue; }
      const v = (r.value?.textContent || (r.select ? german(e.state) : r.state.textContent) || '').trim();
      if (v && v !== '—' && vals.length < 2) vals.push(`${this.label(r.item)} ${v}`);
    }
    const parts: string[] = [];
    if (bad) parts.push(`${bad} nicht erreichbar`);
    if (n) parts.push(on === n ? (n === 1 ? 'An' : `Alle ${n} an`) : !on ? (n === 1 ? 'Aus' : `Alle ${n} aus`) : `${on} von ${n} an`);
    parts.push(...vals.slice(0, n ? 1 : 2));
    setText(this.summary, parts.join(' · ') || `${this.rows.length} ${this.rows.length === 1 ? 'Eintrag' : 'Einträge'}`);
    this.card?.classList.toggle('warn', bad > 0);
  }
  private toggle(r: ControlRow) {
    const id = r.item.entity, domain = id.split('.')[0];
    if (r.item.confirm && Date.now() - r.armed > CONFIRM_MS) {
      r.armed = Date.now(); r.row.classList.add('armed'); setText(r.state, 'Nochmal tippen zum Schalten');
      if (r.timer) clearTimeout(r.timer);
      r.timer = setTimeout(() => { r.armed = 0; r.row.classList.remove('armed'); this.update(); }, CONFIRM_MS);
      return;
    }
    r.armed = 0; r.row.classList.remove('armed'); if (r.timer) clearTimeout(r.timer);
    if (PRESS.has(domain) || (domain === 'siren' && r.item.action)) {
      if (domain === 'scene' || domain === 'script' || domain === 'siren') this.call(domain, 'turn_on', { entity_id: id });
      else this.call(domain, 'press', { entity_id: id });
      r.row.classList.add('done'); setText(r.state, 'Ausgeführt ✓');
      r.timer = setTimeout(() => { r.row.classList.remove('done'); this.update(); }, 2500);
      return;
    }
    if (domain === 'lock') this.call('lock', this.e(id)?.state === 'locked' ? 'unlock' : 'lock', { entity_id: id });
    else this.call('homeassistant', 'toggle', { entity_id: id });
  }
  private nudge(r: ControlRow, dir: 1 | -1) {
    const e = this.e(r.item.entity);
    if (r.item.entity.startsWith('input_datetime.')) {
      /* Uhrzeit in 30-Minuten-Schritten, über Mitternacht hinweg */
      const next = timeStep(e?.state, dir, 30); if (!next) return;
      this.call('input_datetime', 'set_datetime', { entity_id: r.item.entity, time: next });
      return;
    }
    const v = num(e?.state); if (v === undefined) return;
    const step = num(e?.attributes.step) || 1, min = num(e?.attributes.min) ?? 0, max = num(e?.attributes.max) ?? 100;
    const next = Math.round(Math.min(max, Math.max(min, v + dir * step)) * 1000) / 1000;
    this.call(r.item.entity.split('.')[0], 'set_value', { entity_id: r.item.entity, value: next });
  }
  /** Messwert lesbar: Anzeigegenauigkeit aus HA, sonst 0–2 Nachkommastellen je nach Größe. */
  private reading(id: string, state: string, unit: string) {
    const e = this.e(id);
    /* Zeitstempel (Sensor) und Datum mit Uhrzeit (input_datetime, „2026-12-09 12:20:00“, Ortszeit) */
    if (e?.attributes.device_class === 'timestamp' || /^\d{4}-\d\d-\d\d[T ]\d\d:\d\d/.test(state)) {
      const d = new Date(state.replace(' ', 'T'));
      if (!Number.isNaN(d.getTime())) return when(d);
    }
    const v = Number(state); unit = unitDe(unit);
    if (state === '' || !Number.isFinite(v)) return `${german(state)}${unit ? ' ' + unit : ''}`;
    const set = (this.data as any)?.entities?.[id]?.display_precision;
    const digits = typeof set === 'number' ? set : Math.abs(v) >= 100 ? 0 : Math.abs(v) >= 10 ? 1 : 2;
    const text = v.toLocaleString('de-DE', { minimumFractionDigits: typeof set === 'number' ? set : 0, maximumFractionDigits: digits });
    return `${text}${unit ? ' ' + unit : ''}`;
  }
  update() {
    if (!this.card || !this.data) return;
    refreshLightSheet(this.root, this.data);
    const live = connected(this.data);
    for (const r of this.rows) {
      const e = this.e(r.item.entity), ok = valid(e?.state);
      setText((r.row as any)._name, this.label(r.item));
      const domain = r.item.entity.split('.')[0];
      const unit = String(e?.attributes.unit_of_measurement || '');
      const on = e?.state === 'on' || e?.state === 'unlocked' || e?.state === 'open';
      r.row.classList.toggle('on', ok && on);
      r.row.classList.toggle('unavailable', !ok);
      if (PRESS.has(domain) || (domain === 'siren' && r.item.action)) {
        const usable = !!e && e.state !== 'unavailable';
        const sub = r.item.subtitle || '';
        if (!r.row.classList.contains('done')) setText(r.state, !usable ? 'Nicht verfügbar' : domain === 'script' && e!.state === 'on' ? 'Läuft …' : this.config.tiles ? 'Antippen zum Starten' : sub ? sub : valid(e!.state) && e!.state !== 'scening' && domain !== 'script' && domain !== 'siren' ? `Zuletzt ${this.reading(r.item.entity, e!.state, '')}` : '');
        r.row.classList.toggle('unavailable', !usable);
        if (r.control) (r.control as HTMLButtonElement).disabled = !live || !usable;
        continue;
      }
      if (domain === 'media_player') {
        /* Spielkonsole oder Player: beim Spielen Titel und Cover (z. B. PS5 über PlayStation Network), sonst An/Aus. */
        const playing = ok && e!.state === 'playing';
        const title = playing ? String(e!.attributes.media_title || '').trim() : '';
        setText(r.state, !ok ? 'Nicht verfügbar' : title ? `Spielt · ${title}` : this.reading(r.item.entity, e!.state, ''));
        const pic = playing && typeof e!.attributes.entity_picture === 'string' ? e!.attributes.entity_picture : '';
        if (r.pic) { r.pic.style.backgroundImage = pic ? `url("${pic.replace(/"/g, '%22')}")` : ''; r.pic.classList.toggle('pic', !!pic); }
        r.row.classList.toggle('on', ok && !['off', 'standby'].includes(e!.state));
        continue;
      }
      if (!r.armed) setText(r.state, !ok ? 'Nicht verfügbar' : TOGGLE.has(domain) || domain === 'binary_sensor' ? (e!.state === 'locked' ? 'Verriegelt' : e!.state === 'unlocked' ? 'Entriegelt' : binaryText(domain === 'binary_sensor' ? e!.attributes.device_class : undefined, on)) : NUMBER.has(domain) ? '' : SELECT.has(domain) ? '' : this.reading(r.item.entity, e!.state, unit));
      if (r.control) { r.control.classList.toggle('on', on); r.control.setAttribute('aria-pressed', String(on)); r.control.disabled = !live || !ok; }
      if (r.value && domain === 'input_datetime' && e?.attributes.has_date) {
        /* Mit Datum (z. B. „zuletzt geklingelt“): Zeitpunkt anzeigen statt Plus/Minus in 30-Minuten-Schritten. */
        r.value.parentElement!.hidden = true;
        r.state.hidden = false;
      } else if (r.value && domain === 'input_datetime') {
        r.value.parentElement!.hidden = false;
        const t = /^(\d\d):(\d\d)/.exec(e?.state || '');
        setText(r.value, t ? `${t[1]}:${t[2]}` : '—');
        r.down!.disabled = r.up!.disabled = !live || !t;
        r.state.hidden = true;
      } else if (r.value) {
        const v = num(e?.state);
        setText(r.value, v === undefined ? '—' : `${String(Math.round(v * 100) / 100).replace('.', ',')}${unit ? ' ' + unit : ''}`);
        r.down!.disabled = r.up!.disabled = !live || !ok;
        r.state.hidden = true;
      }
      if (r.select) {
        const opts: string[] = Array.isArray(e?.attributes.options) ? e!.attributes.options : [];
        const key = opts.join('|');
        if (r.select.dataset.key !== key) { r.select.replaceChildren(...opts.map(o => { const op = el('option', '', german(o)); op.value = o; return op; })); r.select.dataset.key = key; }
        if (e && r.select.value !== e.state) r.select.value = e.state;
        r.select.disabled = !live || !ok;
        /* Als Kachel steht der gewählte Wert unter dem Namen. */
        if (this.config.tiles) { r.state.hidden = false; setText(r.state, ok ? german(e!.state) : 'Nicht verfügbar'); } else r.state.hidden = true;
      }
    }
    this.foldSummary();
  }
}

/* ───────────────────────── Eingebettete Home-Assistant-Karte ───────────────────────── */

export interface EmbedConfig { title?: string; icon?: string; card: Record<string, any>; }

export class FlatwhiteEmbedCard extends ExtraCard<EmbedConfig> {
  private inner?: any;
  private host?: HTMLElement;
  private token = 0;
  setConfig(config: EmbedConfig) {
    if (!config?.card?.type) throw new Error('Bitte unter „card:“ eine Karte mit „type:“ angeben.');
    this.config = { ...config };
    this.build();
  }
  private build() {
    const card = this.frame('embed');
    if (this.config.title) {
      const head = el('header');
      const glyph = el('div', 'badge'); glyph.append(icon(this.config.icon || 'mdi:view-dashboard-outline'));
      const titles = el('div', 'titles'); titles.append(el('h2', 'title', this.config.title));
      head.append(glyph, titles); card.append(head);
    }
    this.host = el('div', 'embed-host');
    card.append(this.host);
    void this.create(++this.token);
  }
  private async create(token: number) {
    const conf = this.config.card; const type = String(conf.type);
    let element: any;
    try {
      const helpers = await (window as any).loadCardHelpers?.();
      if (helpers?.createCardElement) element = helpers.createCardElement(conf);
      else {
        const tag = type.startsWith('custom:') ? type.slice(7) : `hui-${type}-card`;
        await Promise.race([customElements.whenDefined(tag), new Promise(r => setTimeout(r, 5000))]);
        element = document.createElement(tag); element.setConfig?.(conf);
      }
    } catch (err) {
      element = el('div', 'embed-error', `Karte „${type}“ konnte nicht geladen werden.`);
    }
    if (token !== this.token || !this.host) return;
    this.inner = element;
    if (this.data && element) element.hass = this.data;
    this.host.replaceChildren(element);
  }
  update() { if (this.inner && this.data) this.inner.hass = this.data; }
}

/* ───────────────────────── Spotify (Player + Playlisten + Songs über Spotcast) ───────────────────────── */

export interface SpotifyConfig { title?: string; device: string; script?: string; /** media_player der Spotify-Integration für den Player (Standard: media_player.spotify) */ player?: string; }
interface SpImg { url: string; }
interface SpPlaylist { name: string; uri?: string; id?: string; external_urls?: { spotify?: string }; images?: SpImg[]; }
interface SpTrack { name: string; uri: string; artists?: { name: string }[]; album?: { images?: SpImg[] }; }

const spId = (p: SpPlaylist) => p.id || (p.uri ? p.uri.split(':').pop() : (p.external_urls?.spotify || '').split('/').pop()?.split('?')[0]) || '';
const spUri = (p: SpPlaylist) => p.uri || (spId(p) ? 'spotify:playlist:' + spId(p) : '');
const img = (arr?: SpImg[], small = false) => !arr || !arr.length ? '' : (small ? arr[arr.length - 1] : arr[0]).url;
/** 0:42, 3:07, 1:02:15 */
export const clock = (sec?: number) => {
  if (sec === undefined || !Number.isFinite(sec) || sec < 0) return '–:––';
  const s = Math.floor(sec), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${r}` : `${m}:${r}`;
};
/** Wo der Song gerade steht: HA meldet die Position nur bei Änderungen, dazwischen läuft die Uhr weiter. */
export function playhead(e: Entity | undefined, now = Date.now()): number | undefined {
  const pos = num(e?.attributes.media_position);
  if (pos === undefined) return undefined;
  const dur = num(e?.attributes.media_duration);
  const at = Date.parse(String(e?.attributes.media_position_updated_at || ''));
  const p = e?.state === 'playing' && Number.isFinite(at) ? pos + Math.max(0, now - at) / 1000 : pos;
  return dur ? Math.min(p, dur) : p;
}
const REPEAT_NEXT: Record<string, string> = { off: 'all', all: 'one', one: 'off' };

type PlayerNodes = {
  root: HTMLElement; art: HTMLElement; title: HTMLElement; artist: HTMLElement; source: HTMLSelectElement; sourceWrap: HTMLElement;
  bar: HTMLElement; fill: HTMLElement; elapsed: HTMLElement; remaining: HTMLElement;
  shuffle: HTMLButtonElement; prev: HTMLButtonElement; play: HTMLButtonElement; next: HTMLButtonElement; repeat: HTMLButtonElement;
  volume: HTMLInputElement; mute: HTMLButtonElement;
};

/**
 * Kann ▶ etwas starten? Ohne aktives Spotify-Connect-Gerät meldet HA kein „Abspielen“ (supported_features ohne PLAY)
 * und keine Geräteliste – dann liefe der Befehl still ins Leere (HA: „does not support action media_play“).
 * Fehlt supported_features ganz, wird wie bisher gesendet.
 */
export function spotifyCanStart(e: Entity | undefined) {
  if (!e || !valid(e.state)) return false;
  if (e.state === 'playing' || e.state === 'paused') return true;
  const f = num(e.attributes.supported_features);
  if (f === undefined || (f & 16384) !== 0) return true;
  return Array.isArray(e.attributes.source_list) && e.attributes.source_list.length > 0;
}

/** Now Playing mit Cover, Zeitleiste, Zurück / Pause / Weiter, Zufall, Wiederholen, Lautstärke und Gerät. */
class SpotifyPlayer {
  n: PlayerNodes;
  private tick?: ReturnType<typeof setInterval>;
  private pendingPlay?: { want: boolean; until: number };
  private volumeHeld = 0;
  private lastArt = '';
  constructor(private card: FlatwhiteSpotifyCard, private id: string) {
    const root = el('section', 'sp-player idle');
    const art = el('div', 'sp-art'); art.append(icon('mdi:music-note'));
    const meta = el('div', 'sp-now');
    const title = el('div', 'sp-now-title');
    const artist = el('div', 'sp-now-artist');
    const sourceWrap = el('label', 'sp-source');
    sourceWrap.append(icon('mdi:speaker'));
    const source = el('select') as HTMLSelectElement;
    source.setAttribute('aria-label', 'Wiedergabe auf');
    source.addEventListener('change', () => this.svc('select_source', { source: source.value }));
    sourceWrap.append(source);
    meta.append(title, artist, sourceWrap);
    const top = el('div', 'sp-top'); top.append(art, meta);
    const time = el('div', 'sp-time');
    const bar = el('div', 'sp-progress'); bar.setAttribute('role', 'slider'); bar.setAttribute('aria-label', 'Songposition'); bar.tabIndex = 0;
    const fill = el('span'); bar.append(fill);
    bar.addEventListener('click', (ev) => this.seek(ev as MouseEvent));
    const elapsed = el('span', 'sp-t'), remaining = el('span', 'sp-t');
    const times = el('div', 'sp-times'); times.append(elapsed, remaining);
    time.append(bar, times);
    const ctl = el('div', 'sp-controls');
    const shuffle = button('Zufallswiedergabe', 'mdi:shuffle-variant', () => this.svc('shuffle_set', { shuffle: !this.e()?.attributes.shuffle }), 'sp-ctl sp-small');
    const prev = button('Vorheriger Song', 'mdi:skip-previous', () => this.svc('media_previous_track'), 'sp-ctl');
    const play = button('Abspielen', 'mdi:play', () => this.toggle(), 'sp-ctl sp-play');
    const next = button('Nächster Song', 'mdi:skip-next', () => this.svc('media_next_track'), 'sp-ctl');
    const repeat = button('Wiederholen', 'mdi:repeat', () => this.svc('repeat_set', { repeat: REPEAT_NEXT[String(this.e()?.attributes.repeat || 'off')] || 'off' }), 'sp-ctl sp-small');
    ctl.append(shuffle, prev, play, next, repeat);
    const vol = el('div', 'sp-volume');
    const mute = button('Stumm', 'mdi:volume-low', () => this.svc('volume_set', { volume_level: (num(this.e()?.attributes.volume_level) ?? 0) > 0 ? 0 : 0.4 }), 'sp-ctl sp-small');
    const volume = el('input') as HTMLInputElement;
    Object.assign(volume, { type: 'range', min: '0', max: '100', step: '1' });
    volume.setAttribute('aria-label', 'Lautstärke');
    volume.addEventListener('input', () => { this.volumeHeld = Date.now(); this.paintVolume(); });
    volume.addEventListener('change', () => { this.volumeHeld = Date.now(); this.svc('volume_set', { volume_level: Number(volume.value) / 100 }); });
    const loud = el('span', 'sp-vol-max'); loud.append(icon('mdi:volume-high'));
    vol.append(mute, volume, loud);
    root.append(top, time, ctl, vol);
    this.n = { root, art, title, artist, source, sourceWrap, bar, fill, elapsed, remaining, shuffle, prev, play, next, repeat, volume, mute };
  }
  private e() { return this.card.entity(this.id); }
  private svc(service: string, data: Record<string, unknown> = {}) { this.card.service('media_player', service, { entity_id: this.id, ...data }); }
  private toggle() {
    const e = this.e();
    const playing = e?.state === 'playing';
    if (!playing && !spotifyCanStart(e)) { this.render(); return; }
    this.pendingPlay = { want: !playing, until: Date.now() + 6000 };
    if (playing) this.svc('media_pause');
    else if (e && e.state !== 'paused' && this.n.source.value) { this.svc('select_source', { source: this.n.source.value }); setTimeout(() => this.svc('media_play'), 1200); }
    else this.svc('media_play');
    this.render();
  }
  private seek(ev: MouseEvent) {
    const dur = num(this.e()?.attributes.media_duration);
    if (!dur) return;
    const r = this.n.bar.getBoundingClientRect();
    const f = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width));
    this.svc('media_seek', { seek_position: Math.round(f * dur) });
  }
  private paintVolume() { this.n.volume.style.setProperty('--v', `${this.n.volume.value}%`); }
  start() { if (!this.tick) this.tick = setInterval(() => this.paintTime(), 1000); }
  stop() { if (this.tick) clearInterval(this.tick); this.tick = undefined; }
  private paintTime() {
    const e = this.e();
    const dur = num(e?.attributes.media_duration);
    const pos = playhead(e);
    setText(this.n.elapsed, pos === undefined ? '' : clock(pos));
    setText(this.n.remaining, dur === undefined ? '' : '−' + clock(Math.max(0, dur - (pos ?? 0))));
    this.n.fill.style.width = dur && pos !== undefined ? `${(pos / dur) * 100}%` : '0%';
    this.n.bar.setAttribute('aria-valuetext', pos === undefined ? 'unbekannt' : `${clock(pos)} von ${clock(dur)}`);
  }
  render() {
    const e = this.e();
    const a = e?.attributes || {};
    const online = !!e && valid(e.state);
    let playing = e?.state === 'playing';
    if (this.pendingPlay) { if (Date.now() > this.pendingPlay.until || this.pendingPlay.want === playing) this.pendingPlay = undefined; else playing = this.pendingPlay.want; }
    const hasTrack = online && !!a.media_title;
    this.n.root.classList.toggle('idle', !hasTrack);
    this.n.root.classList.toggle('playing', playing);
    setText(this.n.title, !e ? 'Spotify nicht gefunden' : hasTrack ? String(a.media_title) : 'Gerade läuft nichts');
    const startable = spotifyCanStart(e);
    setText(this.n.artist, hasTrack ? [a.media_artist, a.media_album_name].filter(Boolean).join(' · ') : online && !startable ? 'Kein Spotify-Gerät aktiv – wähle unten eine Playlist oder öffne Spotify kurz am Handy' : 'Tippe auf ▶ zum Weiterhören oder wähle unten eine Playlist');
    const pic = hasTrack ? String(a.entity_picture || '') : '';
    if (pic !== this.lastArt) {
      this.lastArt = pic;
      this.n.art.style.backgroundImage = pic ? `url("${pic}")` : '';
      this.n.art.classList.toggle('has-art', !!pic);
      this.n.root.style.setProperty('--sp-art', pic ? `url("${pic}")` : 'none');
    }
    // Geräte (Spotify Connect)
    const list = (Array.isArray(a.source_list) ? a.source_list : []) as string[];
    const cur = a.source ? String(a.source) : '';
    const opts = [...new Set([...(cur ? [cur] : []), ...list])];
    const sig = opts.join('\u0000');
    if (this.n.source.dataset.sig !== sig) {
      this.n.source.dataset.sig = sig;
      this.n.source.replaceChildren(...opts.map((o) => { const op = el('option', '', o) as HTMLOptionElement; op.value = o; return op; }));
    }
    if (cur) this.n.source.value = cur;
    this.n.sourceWrap.hidden = !opts.length;
    // Tasten
    const ic = this.n.play.querySelector('ha-icon');
    ic?.setAttribute('icon', playing ? 'mdi:pause' : 'mdi:play');
    this.n.play.setAttribute('aria-label', playing ? 'Pause' : 'Abspielen');
    this.n.play.title = this.n.play.getAttribute('aria-label')!;
    const live = hasTrack && online;
    for (const b of [this.n.prev, this.n.next, this.n.shuffle, this.n.repeat, this.n.mute]) b.disabled = !live;
    this.n.play.disabled = !online || (!playing && !startable);
    this.n.volume.disabled = !live;
    this.n.shuffle.classList.toggle('on', !!a.shuffle);
    this.n.shuffle.setAttribute('aria-pressed', String(!!a.shuffle));
    const rep = String(a.repeat || 'off');
    this.n.repeat.classList.toggle('on', rep !== 'off');
    this.n.repeat.querySelector('ha-icon')?.setAttribute('icon', rep === 'one' ? 'mdi:repeat-once' : 'mdi:repeat');
    this.n.repeat.setAttribute('aria-label', rep === 'one' ? 'Song wiederholen' : rep === 'all' ? 'Playlist wiederholen' : 'Wiederholen aus');
    const vl = num(a.volume_level);
    if (Date.now() - this.volumeHeld > 2500 && vl !== undefined) { this.n.volume.value = String(Math.round(vl * 100)); this.paintVolume(); }
    this.n.mute.querySelector('ha-icon')?.setAttribute('icon', vl === 0 ? 'mdi:volume-off' : 'mdi:volume-low');
    this.paintTime();
    if (playing) this.start(); else this.stop();
  }
}

export class FlatwhiteSpotifyCard extends ExtraCard<SpotifyConfig> {
  private playlists: SpPlaylist[] = [];
  private loaded = false;
  private view: 'grid' | 'tracks' = 'grid';
  private current?: SpPlaylist;
  private tracks: SpTrack[] = [];
  private body?: HTMLElement;
  private playingUri?: string;
  private showAll = false;

  private player?: SpotifyPlayer;
  setConfig(config: SpotifyConfig) {
    if (!config?.device) throw new Error('Bitte „device:“ (Spotcast-Media-Player) angeben.');
    this.config = { ...config };
    this.build();
  }
  /** für den Player */
  entity(id: string) { return this.e(id); }
  service(domain: string, service: string, data: Record<string, unknown>) { this.call(domain, service, data); }
  connectedCallback() { if (this.player && this.data) this.player.render(); }
  disconnectedCallback() { this.player?.stop(); }
  private build() {
    const card = this.frame('spotify');
    const head = el('header');
    const glyph = el('div', 'badge'); glyph.append(icon('mdi:spotify'));
    const titles = el('div', 'titles'); titles.append(el('h2', 'title', this.config.title || 'Musik'));
    head.append(glyph, titles);
    this.player = new SpotifyPlayer(this, this.config.player || 'media_player.spotify');
    this.body = el('div', 'sp-body');
    const lib = el('h3', 'sp-section', 'Deine Playlisten');
    card.append(head, this.player.n.root, lib, this.body);
    this.renderLoading();
  }
  private renderLoading() { if (this.body) this.body.replaceChildren(el('div', 'sp-hint', 'Lade Playlisten …')); }

  update() {
    if (!this.data) return;
    if (!this.loaded) { this.loaded = true; void this.loadPlaylists(); }
    this.player?.render();
    this.markPlaying();
  }
  private nowUri() {
    const p = this.e(this.config.player || 'media_player.spotify');
    const d = this.e(this.config.device);
    return (p?.attributes.media_content_id as string) || (d?.attributes.media_content_id as string) || undefined;
  }
  private markPlaying() {
    const u = this.nowUri();
    if (u === this.playingUri) return;
    this.playingUri = u;
    if (this.view === 'tracks') this.body?.querySelectorAll('.sp-track').forEach((r) => {
      r.classList.toggle('playing', (r as HTMLElement).dataset.uri === u);
    });
  }
  private async ws<T>(type: string, extra: Record<string, unknown> = {}): Promise<T | undefined> {
    try { return await (this.data?.callWS?.({ type, ...extra })) as T; }
    catch { emitError(this, 'Spotify konnte nicht geladen werden. Läuft Spotcast?'); return undefined; }
  }
  private async loadPlaylists() {
    const r = await this.ws<{ playlists: SpPlaylist[] }>('spotcast/playlists');
    this.playlists = r?.playlists?.filter((p, i, a) => a.findIndex((q) => spUri(q) === spUri(p)) === i) || [];
    if (this.view === 'grid') this.renderGrid();
  }
  private renderGrid() {
    if (!this.body) return;
    this.view = 'grid'; this.current = undefined;
    const grid = el('div', 'sp-grid');
    const liked = el('button', 'sp-tile sp-liked'); liked.type = 'button';
    const li = el('div', 'sp-cover sp-cover-liked'); li.append(icon('mdi:heart'));
    liked.append(li, el('div', 'sp-name', 'Lieblingssongs'));
    liked.addEventListener('click', () => this.playLiked());
    grid.append(liked);
    const LIMIT = 11;
    const shown = this.showAll ? this.playlists : this.playlists.slice(0, LIMIT);
    for (const p of shown) {
      const t = el('button', 'sp-tile'); t.type = 'button';
      const cover = el('div', 'sp-cover');
      const u = img(p.images); if (u) (cover.style.backgroundImage = `url("${u}")`);
      t.append(cover, el('div', 'sp-name', p.name));
      t.addEventListener('click', () => this.openPlaylist(p));
      grid.append(t);
    }
    const parts: HTMLElement[] = [grid];
    if (this.playlists.length > LIMIT) {
      const more = el('button', 'secondary sp-more', this.showAll ? 'Weniger zeigen' : `Alle ${this.playlists.length} Playlisten zeigen`); more.type = 'button';
      more.addEventListener('click', () => { this.showAll = !this.showAll; this.renderGrid(); });
      parts.push(more);
    }
    this.body.replaceChildren(...parts);
  }
  private openPlaylist(p: SpPlaylist) {
    this.current = p; this.view = 'tracks'; this.tracks = [];
    // Ersten Song / Playlist sofort starten (TV an + App + Wiedergabe)
    if (this.config.script) this.call('script', 'turn_on', { entity_id: this.config.script, variables: { spotify_uri: spUri(p) } });
    else this.call('spotcast', 'play_media', { spotify_uri: spUri(p), media_player: { entity_id: this.config.device } });
    this.renderTracks(true);
    void this.loadTracks(p);
  }
  private async loadTracks(p: SpPlaylist) {
    const r = await this.ws<{ tracks: SpTrack[] }>('spotcast/tracks', { playlist_id: spId(p) });
    if (this.current !== p) return;
    this.tracks = r?.tracks || [];
    this.renderTracks(false);
  }
  private renderTracks(loading: boolean) {
    if (!this.body || !this.current) return;
    const wrap = el('div', 'sp-tracks-wrap');
    const bar = el('div', 'sp-bar');
    const back = button('Zurück', 'mdi:chevron-left', () => this.renderGrid(), 'sp-back');
    const name = el('div', 'sp-pl-name', this.current.name);
    bar.append(back, name); wrap.append(bar);
    if (loading && !this.tracks.length) { wrap.append(el('div', 'sp-hint', 'Starte Wiedergabe … lade Songs …')); }
    else if (!this.tracks.length) { wrap.append(el('div', 'sp-hint', 'Keine Songs gefunden.')); }
    else {
      const list = el('div', 'sp-track-list');
      for (const t of this.tracks) {
        const row = el('button', 'sp-track'); row.type = 'button'; (row as any).dataset.uri = t.uri;
        const th = el('div', 'sp-thumb'); const tu = img(t.album?.images, true); if (tu) th.style.backgroundImage = `url("${tu}")`;
        const meta = el('div', 'sp-track-meta');
        meta.append(el('div', 'sp-track-title', t.name), el('div', 'sp-track-artist', (t.artists || []).map((a) => a.name).join(', ')));
        const eq = el('div', 'sp-eq'); eq.append(el('span'), el('span'), el('span'));
        row.append(th, meta, eq);
        row.addEventListener('click', () => this.playTrack(t));
        list.append(row);
      }
      wrap.append(list);
    }
    this.body.replaceChildren(wrap);
    this.playingUri = undefined; this.markPlaying();
  }
  private playTrack(t: SpTrack) {
    this.call('spotcast', 'play_media', { spotify_uri: t.uri, media_player: { entity_id: this.config.device } });
  }
  private playLiked() {
    if (this.config.script) this.call('script', 'turn_on', { entity_id: this.config.script, variables: {} });
    else this.call('spotcast', 'play_liked_songs', { media_player: { entity_id: this.config.device } });
  }
}

/* ───────────────────────── Heizungs-Abgleich (Ampel pro Raum) ───────────────────────── */

export interface BalanceRoom {
  name: string;
  icon?: string;
  /** climate: liefert Ist- und Zieltemperatur, Tippen öffnet die Details */
  climate?: string;
  /** sensor: Ventilöffnung in % */
  valve?: string;
  /** sensor: echte Raumtemperatur, falls das Thermostat falsch misst */
  temperature?: string;
  /** feste Zieltemperatur statt der des Thermostats */
  target?: number;
  /** Text statt Ventilbalken, z. B. für eine Fußbodenheizung: zeigt „an/aus" des climate */
  heater?: boolean;
  /** input_select mit der Voreinstellung am Ventil (1–7, N): macht den Tipp konkret („5 → 6“) */
  preset?: string;
}
/** Heizkurve der Therme als Notiz (input_number / input_datetime): Home Assistant steuert die Therme nicht, rechnet aber den Vorlauf mit. */
export interface BalanceCurve { slope?: string; level?: string; room?: string; changed?: string; }
export interface BalanceConfig {
  title?: string; icon?: string; outside?: string; rooms: BalanceRoom[]; curve?: BalanceCurve;
  /** Entität für die Heizzeit der Therme (z. B. binary_sensor): bei „off“ hat sie Heizpause, dann wird nicht bewertet. */
  schedule?: string;
  /** Verlauf der letzten 48 h auswerten (Lüften, Aufholen, ruhige Heizzeit). Standard: an. */
  history?: boolean;
  /** Ziele über dem Raum-Soll der Therme (curve.room) nur bis dahin werten. Standard: an. */
  cap?: boolean;
}

/** Vorlauf-Sollwert der Viessmann-Heizkennlinie (Formel aus der Vitotronic-Doku; trifft die Werte im Display). */
export function flowTemp(outside: number, room: number, slope: number, level: number) {
  const d = outside - room;
  return room + level - slope * d * (1.4347 + 0.021 * d + 247.9e-6 * d * d);
}

type Verdict = 'ok' | 'limit' | 'warm' | 'over' | 'cold' | 'heating' | 'recover' | 'airing' | 'pause' | 'none';
/** Nächste / vorige Voreinstellungsstufe (RA-N: 1–7, dann N = ganz offen). */
export function presetStep(cur: string | undefined, dir: 1 | -1) {
  const steps = ['1', '2', '3', '4', '5', '6', '7', 'N'];
  const i = cur === undefined ? -1 : steps.indexOf(cur.toUpperCase());
  return i < 0 ? undefined : steps[i + dir];
}
const VERDICT: Record<Verdict, string> = { ok: 'Passt', limit: 'Passt · am Limit', warm: 'Zu warm', over: 'Über Ziel', cold: 'Zu kalt', heating: 'Heizt', recover: 'Holt auf', airing: 'Fenster offen?', pause: 'Heizpause', none: '—' };
type BalanceRow = { room: BalanceRoom; row: HTMLElement; dot: HTMLElement; verdict: HTMLElement; now: HTMLElement; goal: HTMLElement; long: HTMLElement; fill?: HTMLElement; valve?: HTMLElement };
/** Was der Verlauf über einen Raum sagt. */
type BalanceFacts = { rec: Recovery[]; a: Assessment; l: Live; cost?: ReturnType<typeof lastAiringCost>; label: string };
/** Letzte echte Änderung eines Werts im Verlauf (ein Neustart mit gleichem Wert zählt nicht). */
function lastChange(rows: { s?: string; lu?: number; lc?: number }[] | undefined): number | undefined {
  let prev: string | undefined, at: number | undefined;
  for (const r of rows || []) {
    if (!valid(r.s)) continue;
    if (prev !== undefined && r.s !== prev) at = (r.lu ?? r.lc ?? 0) * 1000;
    prev = r.s;
  }
  return at;
}
/** „48 h“ oder „seit 14:30“ / „seit 17.12.“, je nachdem, ab wann bewertet wird. */
function sinceLabel(from: number, now: number) {
  if (now - from >= SPAN - 60000) return '48 h';
  const d = new Date(from), today = new Date(now);
  return d.toDateString() === today.toDateString() ? `seit ${hhmm(from)}` : `seit ${d.getDate()}.${d.getMonth() + 1}.`;
}
const BAL_RELOAD_MS = 15 * 60000;
const BAL_KEEP = SPAN + 6 * HOUR;
const comma1 = (v: number) => v.toLocaleString('de-DE', { maximumFractionDigits: 1 });
/** Verlauf mit Attribut (climate: current_temperature / temperature) aus history/history_during_period. */
function attrSamples(rows: { a?: Record<string, unknown>; lu?: number; lc?: number }[] | undefined, key: string): Sample[] {
  const out: Sample[] = [];
  let last: unknown;
  for (const r of rows || []) {
    if (r.a) last = r.a[key];
    const w = num(last), t = (r.lu ?? r.lc ?? NaN) * 1000;
    if (w !== undefined && Number.isFinite(t)) out.push({ t, w });
  }
  return out.sort((a, b) => a.t - b.t);
}
/** An/aus-Verlauf als 1/0. */
function onOffSamples(rows: { s?: string; lu?: number; lc?: number }[] | undefined): Sample[] {
  return (rows || []).filter(r => r.s === 'on' || r.s === 'off').map(r => ({ t: (r.lu ?? r.lc ?? 0) * 1000, w: r.s === 'on' ? 1 : 0 })).sort((a, b) => a.t - b.t);
}

export function judge(cur?: number, goal?: number, valve?: number): Verdict {
  if (cur === undefined || goal === undefined) return 'none';
  /* über Ziel ist nur ein Abgleich-Thema, wenn das Ventil trotzdem noch spürbar offen ist */
  if (cur >= goal + 0.8) return valve !== undefined && valve >= 20 ? 'warm' : 'over';
  if (cur >= goal - 0.3) return valve !== undefined && valve >= 95 ? 'limit' : 'ok';
  return valve !== undefined && valve >= 90 ? 'cold' : 'heating';
}

export class FlatwhiteBalanceCard extends ExtraCard<BalanceConfig> {
  private rows: BalanceRow[] = [];
  private statusNode?: HTMLElement;
  private chip?: HTMLElement;
  private hint?: HTMLElement;
  private curve?: { slope: HTMLElement; level: HTMLElement; room: HTMLElement; flow: HTMLElement; changed: HTMLElement };
  private presets: { room: BalanceRoom; value: HTMLElement }[] = [];
  private series: RoomSeries[] = [];
  private sched: Sample[] = [];
  /** wann zuletzt an der Voreinstellung gedreht wurde, je Raum */
  private presetAt: (number | undefined)[] = [];
  private facts: (BalanceFacts | undefined)[] = [];
  private factsAt = 0;
  private factsCap?: number;
  private loadedAt = 0;
  private loading = false;
  private timer?: ReturnType<typeof setInterval>;
  getCardSize() { return 2 + this.config.rooms.length; }
  connectedCallback() { this.timer ??= setInterval(() => { this.factsAt = 0; this.update(); }, 60000); }
  disconnectedCallback() { if (this.timer) clearInterval(this.timer); this.timer = undefined; }
  setConfig(config: BalanceConfig) {
    if (!config?.rooms?.length) throw new Error('Bitte mindestens einen Raum angeben.');
    this.config = { ...config };
    this.build();
    this.update();
  }
  private build() {
    const card = this.frame('balance');
    const head = el('header');
    const glyph = el('div', 'badge'); glyph.append(icon(this.config.icon || 'mdi:radiator'));
    const titles = el('div', 'titles');
    titles.append(el('h2', 'title', this.config.title || 'Heizungs-Abgleich'));
    this.statusNode = el('p', 'status');
    titles.append(this.statusNode);
    head.append(glyph, titles);
    if (this.config.outside) { this.chip = el('span', 'chip'); head.append(this.chip); }
    const list = el('div', 'bal-list');
    this.rows = this.config.rooms.map(room => {
      const row = el('button', 'bal'); row.type = 'button';
      if (room.climate) row.addEventListener('click', () => moreInfo(this, room.climate!));
      const ic = el('div', 'bal-icon'); ic.append(icon(room.icon || 'mdi:radiator'));
      const info = el('div', 'bal-info');
      const top = el('div', 'bal-top');
      const name = el('span', 'bal-name', room.name);
      const now = el('span', 'bal-now');
      top.append(name, now);
      const mid = el('div', 'bal-mid');
      const pill = el('span', 'bal-verdict');
      const dot = el('i', 'bal-dot');
      const verdict = el('span');
      pill.append(dot, verdict);
      const goal = el('span', 'bal-goal');
      mid.append(pill, goal);
      info.append(top, mid);
      const long = el('div', 'bal-long');
      const r: BalanceRow = { room, row, dot, verdict, now, goal, long };
      if (room.valve || room.heater) {
        const meter = el('div', 'bal-meter');
        const track = el('div', 'bal-track'); const fill = el('span'); track.append(fill);
        const valve = el('span', 'bal-valve');
        meter.append(track, valve);
        if (room.heater) track.hidden = true;
        info.append(meter);
        r.fill = fill; r.valve = valve;
      }
      info.append(long);
      row.append(ic, info);
      list.append(row);
      return r;
    });
    this.hint = el('p', 'bal-hint');
    card.append(head, list);
    const cv = this.config.curve;
    if (cv?.slope) {
      const box = el('div', 'bal-curve');
      const top = el('div', 'bal-curve-head'); const changed = el('span', 'bal-curve-when');
      top.append(el('span', 'bal-curve-title', 'Heizkurve an der Therme'), changed);
      const grid = el('div', 'bal-curve-grid');
      const cell = (label: string, entity?: string) => {
        const c = el(entity ? 'button' : 'div', 'bal-cv') as HTMLElement; const v = el('span', 'bal-cv-value');
        if (entity) { (c as HTMLButtonElement).type = 'button'; c.addEventListener('click', () => moreInfo(this, entity)); }
        c.append(el('span', 'bal-cv-label', label), v); grid.append(c); return v;
      };
      this.curve = { slope: cell('Neigung', cv.slope), level: cell('Niveau', cv.level), room: cell('Raum-Soll', cv.room), flow: cell('Vorlauf jetzt'), changed };
      if (!cv.level) this.curve.level.parentElement!.hidden = true;
      if (!cv.room) this.curve.room.parentElement!.hidden = true;
      box.append(top, grid); card.append(box);
    }
    this.presets = [];
    const withPreset = this.config.rooms.filter(r => r.preset);
    if (withPreset.length) {
      const box = el('div', 'bal-curve');
      const top = el('div', 'bal-curve-head');
      top.append(el('span', 'bal-curve-title', 'Voreinstellung an den Ventilen'), el('span', 'bal-curve-when', '1–7 · N = ganz offen'));
      const grid = el('div', 'bal-curve-grid');
      for (const room of withPreset) {
        const c = el('button', 'bal-cv'); c.type = 'button'; c.addEventListener('click', () => moreInfo(this, room.preset!));
        const v = el('span', 'bal-cv-value'); c.append(el('span', 'bal-cv-label', room.name), v); grid.append(c);
        this.presets.push({ room, value: v });
      }
      box.append(top, grid); card.append(box);
    }
    card.append(this.hint);
  }
  /** Verlauf der letzten 48 h (plus Vorlauf) laden: Temperatur und Ziel aus dem climate, Ventil, Heizzeit der Therme. */
  private async load() {
    if (this.loading || !this.data?.callWS) return;
    this.loading = true;
    this.loadedAt = Date.now();
    const rooms = this.config.rooms;
    const start_time = new Date(Date.now() - BAL_KEEP).toISOString();
    const climates = [...new Set(rooms.filter(r => !r.heater && r.climate).map(r => r.climate!))];
    const plain = [...new Set([...rooms.filter(r => !r.heater).flatMap(r => [r.valve, r.temperature, r.preset]), this.config.schedule].filter((x): x is string => !!x))];
    try {
      const [withAttr, simple] = await Promise.all([
        climates.length ? this.data.callWS({ type: 'history/history_during_period', start_time, entity_ids: climates, minimal_response: false, no_attributes: false, significant_changes_only: false }) : Promise.resolve({} as Record<string, any[]>),
        plain.length ? this.data.callWS({ type: 'history/history_during_period', start_time, entity_ids: plain, minimal_response: true, no_attributes: true, significant_changes_only: false }) : Promise.resolve({} as Record<string, any[]>),
      ]);
      this.series = rooms.map(r => {
        const rows = r.climate ? withAttr?.[r.climate] : undefined;
        return {
          temp: r.temperature ? samplesFrom(simple?.[r.temperature]) : attrSamples(rows, 'current_temperature'),
          goal: r.target !== undefined ? [{ t: Date.now() - BAL_KEEP, w: r.target }] : attrSamples(rows, 'temperature'),
          valve: r.valve ? samplesFrom(simple?.[r.valve]) : [],
        };
      });
      this.sched = this.config.schedule ? onOffSamples(simple?.[this.config.schedule]) : [];
      this.presetAt = rooms.map(r => r.preset ? lastChange(simple?.[r.preset]) : undefined);
    } catch { /* ohne Verlauf bleibt es bei der Momentaufnahme */ }
    this.loading = false;
    this.factsAt = 0;
    this.update();
  }

  /** Neue Werte zwischen zwei Ladevorgängen mitschreiben, damit die Auswertung aktuell bleibt. */
  private record(now: number) {
    if (!this.series.length) return;
    const add = (list: Sample[], v: number | undefined) => { if (v !== undefined && list[list.length - 1]?.w !== v) pushSample(list, { t: now, w: v }, BAL_KEEP); };
    this.config.rooms.forEach((r, i) => {
      const s = this.series[i]; if (!s || r.heater) return;
      const c = this.e(r.climate);
      add(s.temp, r.temperature ? this.n(r.temperature) : num(c?.attributes.current_temperature));
      if (r.target === undefined) add(s.goal, num(c?.attributes.temperature));
      if (r.valve) add(s.valve, this.n(r.valve));
    });
    const sc = this.config.schedule ? this.e(this.config.schedule)?.state : undefined;
    if (sc === 'on' || sc === 'off') add(this.sched, sc === 'on' ? 1 : 0);
  }

  private analyse(now: number, cap?: number) {
    this.factsAt = now; this.factsCap = cap;
    const sched = this.config.schedule && this.sched.length ? this.sched : undefined;
    /* bewertet wird erst ab der letzten Änderung am Abgleich: Heizkurve an der Therme oder Voreinstellung am Ventil */
    const ch = this.config.curve?.changed ? this.e(this.config.curve.changed)?.state : undefined;
    const curveAt = valid(ch) ? Date.parse(ch!.replace(' ', 'T')) : NaN;
    this.facts = this.config.rooms.map((r, i) => {
      const s = this.series[i];
      if (r.heater || !s?.temp.length || !s.goal.length) return undefined;
      const from = Math.max(now - SPAN, Number.isFinite(curveAt) ? curveAt : -Infinity, this.presetAt[i] ?? -Infinity);
      const rec = recoveries(s, sched, now - BAL_KEEP, now, cap);
      return { rec, a: assess(s, sched, now, cap, Math.min(SPAN, now - from), rec), l: liveState(s, rec, now, cap), cost: lastAiringCost(rec, now), label: sinceLabel(from, now) };
    });
  }

  update() {
    if (!this.card) return;
    const now = Date.now();
    if (this.config.history !== false && this.data?.callWS && now - this.loadedAt > BAL_RELOAD_MS) void this.load();
    this.record(now);
    const outside = this.config.outside ? this.e(this.config.outside) : undefined;
    const out = outside ? num(outside.entity_id.startsWith('weather.') ? outside.attributes.temperature : outside.state) : undefined;
    if (this.chip) setText(this.chip, out === undefined ? 'draußen —' : `draußen ${deg(out)}`);
    /* Raum-Soll der Therme: mehr liefert die Heizkurve nicht, darüber wird nicht gewertet */
    const cap = this.config.cap !== false && this.config.curve?.room ? this.n(this.config.curve.room) : undefined;
    if (this.series.length && (now - this.factsAt > 60000 || this.factsCap !== cap)) this.analyse(now, cap);
    type V = { name: string; v: Verdict; valve?: number; goal?: number; reach?: number; f?: BalanceFacts; eta?: number };
    const verdicts: V[] = [];
    const faults: string[] = [];
    /* Therme im Zeitprogramm aus: Räume kühlen ab, „zu warm“ oder „zu kalt“ sagt dann nichts über den Abgleich */
    const paused = !!this.config.schedule && this.e(this.config.schedule)?.state === 'off';
    this.rows.forEach((r, i) => {
      const c = this.e(r.room.climate);
      const f = this.facts[i];
      const cur = r.room.temperature ? this.n(r.room.temperature) : num(c?.attributes.current_temperature);
      const goal = r.room.target ?? num(c?.attributes.temperature);
      const reach = reachable(goal, cap);
      const valve = r.room.valve ? this.n(r.room.valve) : undefined;
      const heaterOn = !!c && valid(c.state) && c.state !== 'off';
      let v: Verdict;
      if (r.room.heater) v = cur === undefined ? 'none' : judge(cur, goal);
      else if (paused) v = 'pause';
      else if (f?.l.airing) v = 'airing';
      else if (f?.l.recovering && cur !== undefined && reach !== undefined && cur < reach - 0.3) v = 'recover';
      else {
        v = judge(cur, reach, valve);
        /* über dem erreichbaren, aber nicht über dem gewünschten Ziel: passt */
        if ((v === 'warm' || v === 'over') && cur !== undefined && goal !== undefined && cur < goal + 0.8) v = 'ok';
        /* fast offenes Ventil unter Ziel ist normales Nachregeln, wenn der Raum in ruhiger Heizzeit sein Ziel sonst hält */
        if (v === 'cold' && (f?.a.verdict === 'ok' || f?.a.verdict === 'limit')) v = 'heating';
      }
      const plateauShort = f?.a.plateau !== undefined && reach !== undefined && f.a.plateau < reach - 0.3 ? f.a.plateau : undefined;
      const eta = v === 'recover' && plateauShort === undefined ? f?.l.eta : undefined;
      if (!r.room.heater && !paused) verdicts.push({ name: r.room.name, v, valve, goal, reach, f, eta });
      r.row.dataset.v = v;
      setText(r.now, deg(cur));
      setText(r.goal, goal === undefined ? '' : `Ziel ${deg(goal)}`);
      setText(r.verdict, VERDICT[v]);
      /* zweite Zeile: was gerade los ist, sonst das Urteil über die ruhige Heizzeit */
      let long = '';
      if (!r.room.heater && f && !paused) {
        const capped = goal !== undefined && reach !== undefined && goal > reach + 0.2 ? ` · Therme bis ${deg(reach)}` : '';
        if (v === 'airing') long = 'Temperatur fällt schnell – Ventil bleibt zu, bis das Fenster wieder zu ist';
        else if (v === 'recover') {
          const rc = f.l.recovering!;
          const parts = [`${CAUSE[rc.cause][0].toUpperCase()}${CAUSE[rc.cause].slice(1)}${rc.low !== undefined && rc.sure ? ` (war ${deg(rc.low)})` : ''}`];
          if (f.l.rate !== undefined && f.l.rate > 0.05) parts.push(`+${comma1(f.l.rate)}°/h`);
          if (eta !== undefined) parts.push(`warm ~${hhmm(now + eta * 60000)}`);
          else if (plateauShort !== undefined) parts.push(`schafft wohl nur ~${deg(plateauShort)}`);
          long = parts.join(' · ') + capped;
        } else if (f.a.verdict !== 'unknown') {
          const detail = f.a.verdict === 'cold' && f.a.plateau !== undefined ? ` (höchstens ${deg(f.a.plateau)})` : f.a.valve !== undefined && (f.a.verdict === 'ok' || f.a.verdict === 'limit') ? ` · Ventil Ø ${Math.round(f.a.valve)} %` : '';
          long = `${f.label}: ${LONG[f.a.verdict]}${detail}${capped}`;
        } else long = `${f.label}: ${LONG.unknown}${capped}`;
      }
      setText(r.long, long);
      r.long.hidden = !long;
      if (r.valve) {
        if (r.room.heater) setText(r.valve, heaterOn ? 'Fußbodenheizung an' : 'Fußbodenheizung aus');
        else {
          const issue = valve === undefined ? valveIssue(this.e(r.room.valve)) : undefined;
          if (issue) faults.push(r.room.name);
          setText(r.valve, issue ? `⚠ ${issue}` : valve === undefined ? 'Ventil —' : `Ventil ${Math.round(valve)} %`);
          if (r.fill) r.fill.style.width = `${Math.max(0, Math.min(100, valve ?? 0))}%`;
        }
        r.valve.classList.toggle('on', r.room.heater ? heaterOn : false);
        r.valve.classList.toggle('fault', !r.room.heater && valve === undefined && !!valveIssue(this.e(r.room.valve)));
      }
    });
    const names = (l: { name: string }[]) => l.length < 2 ? l.map(x => x.name).join('') : `${l.slice(0, -1).map(x => x.name).join(', ')} und ${l[l.length - 1].name}`;
    const known = verdicts.filter(x => x.f && x.f.a.verdict !== 'unknown');
    /* Urteil über den Abgleich: aus der ruhigen Heizzeit, wenn es die gibt, sonst aus dem Moment */
    const longOf = (x: V) => x.f && x.f.a.verdict !== 'unknown' ? x.f.a.verdict : undefined;
    const cold = verdicts.filter(x => longOf(x) ? longOf(x) === 'cold' : x.v === 'cold');
    const warm = verdicts.filter(x => longOf(x) ? longOf(x) === 'warm' : x.v === 'warm');
    const limit = verdicts.filter(x => longOf(x) ? longOf(x) === 'limit' : x.v === 'limit');
    const slow = verdicts.filter(x => longOf(x) === 'slow');
    const airing = verdicts.filter(x => x.v === 'airing');
    const recover = verdicts.filter(x => x.v === 'recover');
    const heating = verdicts.filter(x => x.v === 'heating');
    const problems = cold.length + warm.length;
    const verb = (l: unknown[], one: string, many: string) => l.length === 1 ? one : many;
    let status: string;
    if (paused) status = 'Heizpause der Therme · keine Bewertung';
    else if (airing.length) status = `Fenster offen? ${names(airing)} ${verb(airing, 'kühlt', 'kühlen')} schnell ab`;
    else if (recover.length) {
      const causes = recover.map(x => x.f!.l.recovering!.cause);
      const cause = causes.includes('airing') ? 'airing' : causes.includes('raised') ? 'raised' : 'start';
      const etas = recover.map(x => x.eta).filter((m): m is number => m !== undefined);
      const all = etas.length === recover.length ? Math.max(...etas) : undefined;
      status = `${names(recover)} ${verb(recover, 'holt', 'holen')} ${CAUSE[cause]} auf${all !== undefined ? ` · warm ~${hhmm(now + all * 60000)}` : ''}`;
      if (problems === 0 && known.length && !recover.some(x => x.f?.a.plateau !== undefined && x.reach !== undefined && x.f.a.plateau < x.reach - 0.3)) status += ' · Abgleich passt';
    } else if (problems) status = `${problems} ${problems === 1 ? 'Raum braucht' : 'Räume brauchen'} Aufmerksamkeit`;
    else if (limit.length) status = `Alles warm · ${names(limit)} am Limit`;
    else if (heating.length) status = `${names(heating)} ${verb(heating, 'heizt', 'heizen')} noch${known.length ? ' · Abgleich passt' : ''}`;
    else status = 'Alle Räume warm genug';
    setText(this.statusNode!, status);
    this.card.dataset.state = paused ? 'pause' : cold.length ? 'cold' : warm.length ? 'warm' : airing.length || recover.length ? 'recover' : 'ok';

    /* Hinweis: erst was gerade los ist, dann was die Therme hergibt, dann der eigentliche Abgleich */
    const tips: string[] = [];
    const preset = (name: string) => { const r = this.config.rooms.find(x => x.name === name); const p = r?.preset ? this.e(r.preset)?.state : undefined; return valid(p) ? p : undefined; };
    const step = (l: { name: string }[], dir: 1 | -1) => l.map(x => { const p = preset(x.name), n = presetStep(p, dir); return p && n ? (l.length === 1 ? `${p} → ${n}` : `${x.name} ${p} → ${n}`) : x.name; }).join(', ');
    const atMax = cold.filter(x => preset(x.name)?.toUpperCase() === 'N');
    if (paused) tips.push('Die Therme hat gerade Heizpause, die Räume kühlen langsam ab. Bewertet wird wieder, sobald sie heizt.');
    else {
      if (airing.length) tips.push('Bei offenem Fenster schließt das Thermostat das Ventil, damit nicht zum Fenster hinaus geheizt wird. Danach holt der Raum auf – das zählt nicht gegen den Abgleich.');
      else if (recover.length) {
        const aired = recover.filter(x => x.f!.l.recovering!.cause === 'airing');
        if (aired.length) {
          const deep = aired.map(x => x.f!.cost).filter(c => c && c.low !== undefined);
          const lowest = deep.length ? Math.min(...deep.map(c => c!.low!)) : undefined;
          const since = deep.length ? Math.min(...deep.map(c => c!.since)) : undefined;
          tips.push(`Nach dem Lüften ${lowest !== undefined ? `(bis ${deg(lowest)}) ` : ''}sind Wände und Möbel mit ausgekühlt: Die Luft ist schnell warm, die Wände brauchen Stunden. Deshalb stehen die Ventile weit offen und es dauert länger als sonst${since !== undefined && now - since > 30 * 60000 ? ` – aufgeholt wird seit ${hhmm(since)}` : ''}. Das zählt nicht gegen den Abgleich.`);
          if (lowest !== undefined && aired.some(x => x.reach !== undefined && lowest <= x.reach - 4)) tips.push('Tipp: Stoßlüften (5–10 Min., Fenster ganz auf) kühlt die Wände kaum aus.');
        } else if (recover.some(x => x.f!.l.recovering!.cause === 'raised')) tips.push('Das Ziel wurde hochgestellt: Bis der Raum nachkommt, steht das Ventil weit offen. Das wird nicht gewertet.');
        else tips.push('Die Therme ist gerade aus der Nachtpause angelaufen; bis die Räume wieder warm sind, wird nicht gewertet.');
      }
      const over = verdicts.filter(x => x.goal !== undefined && x.reach !== undefined && x.goal > x.reach + 0.2);
      if (over.length && cap !== undefined) tips.push(`${names(over)} ${verb(over, 'will', 'wollen')} mehr als die ${deg(cap)} Raum-Soll der Therme – mehr gibt die Heizkurve kaum her, gewertet wird gegen ${deg(cap)}.`);
      /* aus dem Verlauf: mit ganz offenem Ventil kam der Raum zuletzt nicht weiter */
      const short = verdicts.filter(x => !cold.includes(x) && x.f?.a.plateau !== undefined && x.reach !== undefined && x.f.a.plateau < x.reach - 0.3);
      if (short.length) tips.push(`${short.map(x => `${x.name} kam zuletzt mit ganz offenem Ventil nur auf ${deg(x.f!.a.plateau)}`).join(', ')}: ${short.length === 1 ? `${deg(short[0].reach)} sind so kaum zu schaffen – Voreinstellung ${preset(short[0].name) && presetStep(preset(short[0].name), 1) ? `${preset(short[0].name)} → ${presetStep(preset(short[0].name), 1)}` : '+1'} gibt mehr Wasser.` : 'deren Ziele sind so kaum zu schaffen – Voreinstellung +1 gibt mehr Wasser.'}`);
      if (cold.length && atMax.length === cold.length) tips.push(`${names(cold)} ${verb(cold, 'steht', 'stehen')} schon auf N und ${verb(cold, 'bleibt', 'bleiben')} zu kalt: ${this.config.curve?.level ? 'Niveau an der Therme +1' : 'Heizkurve an der Therme etwas anheben'}.`);
      else if (cold.length) {
        const plat = cold.filter(x => x.f?.a.plateau !== undefined).map(x => `${x.name} höchstens ${deg(x.f!.a.plateau)}`);
        tips.push(`${names(cold)} ${verb(cold, 'bekommt', 'bekommen')} zu wenig Wasser${known.length ? ' – auch in ruhiger Heizzeit' : ''}${plat.length ? ` (${plat.join(', ')} bei offenem Ventil)` : ''}: Voreinstellung ${step(cold.filter(x => !atMax.includes(x)), 1)}${cold.some(x => preset(x.name)) ? '' : ' +1'} – oder die warmen Räume drosseln.`);
        if (this.config.curve?.level && !cold.some(x => preset(x.name))) tips.push('Steht sie schon auf N: Niveau an der Therme +1.');
      } else if (warm.length) tips.push(`${names(warm)} ${verb(warm, 'schießt', 'schießen')} übers Ziel: Voreinstellung ${warm.some(x => preset(x.name)) ? step(warm, -1) : '−1'}, dann bleibt mehr für die anderen.`);
      else if (limit.length) tips.push(`${names(limit)} ${verb(limit, 'schafft', 'schaffen')} das Ziel nur mit fast offenem Ventil – an kalten Tagen genau beobachten.`);
      else if (slow.length) tips.push(`${names(slow)} ${verb(slow, 'bleibt', 'bleiben')} in ruhiger Heizzeit unter dem Ziel, obwohl das Ventil nicht ganz offen ist: Misst das Thermostat am Heizkörper zu warm? Dann hilft ein Raumthermostat oder ein Offset.`);
      else if (known.length && !short.length) {
        const vs = known.filter(x => x.f!.a.valve !== undefined).map(x => `${x.name} ${Math.round(x.f!.a.valve!)} %`);
        const span = known.every(x => x.f!.label === '48 h') ? 'in den letzten 48 h' : 'seit der letzten Änderung am Abgleich';
        if (!airing.length && !recover.length) tips.push(`Abgleich sitzt: ${span[0].toUpperCase()}${span.slice(1)} hält jeder Raum in ruhiger Heizzeit (ohne Lüften und Aufheizen) sein Ziel${vs.length ? ` – Ventile im Schnitt ${vs.join(', ')}` : ''}.`);
        else tips.push(`Sonst sitzt der Abgleich: In ruhiger Heizzeit ${span} hält jeder Raum sein Ziel${vs.length ? ` (Ventile im Schnitt ${vs.join(', ')})` : ''}.`);
      } else if (verdicts.length && verdicts.every(x => x.valve !== undefined && x.valve < 5)) tips.push('Gerade kein Heizbedarf – alle Ventile zu. Bewerten, wenn morgens alle Räume gleichzeitig heizen.');
      else if (!airing.length && !recover.length) tips.push(this.series.length ? 'Noch zu wenig ruhige Heizzeit für ein Urteil – nach ein paar Stunden ohne Lüften steht hier, ob jeder Raum genug Wasser bekommt.' : 'Abgleich sitzt: jeder Raum erreicht sein Ziel, keiner hängt am Anschlag.');
      if (out !== undefined && out >= 8) tips.push('Aussagekräftig wird es erst unter ~5 °C draußen.');
    }
    let tip = tips.join(' ');
    if (faults.length) tip = `${names(faults.map(name => ({ name })))}: Thermostat meldet keine Ventilstellung. Am Heizkörper aufs Display schauen; steht dort ein F-Fehler oder „AD“, den Kopf kurz abnehmen, wieder aufsetzen und die Anlernfahrt abwarten (bzw. die Taste drücken). ${tip}`;
    setText(this.hint!, tip);
    if (this.curve) {
      const cv = this.config.curve!;
      const slope = this.n(cv.slope), level = cv.level ? this.n(cv.level) : 0, room = cv.room ? this.n(cv.room) : 20;
      const comma = (v: number, d = 0) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
      setText(this.curve.slope, slope === undefined ? '—' : comma(slope, 1));
      setText(this.curve.level, level === undefined ? '—' : `${level > 0 ? '+' : ''}${comma(level)} K`);
      setText(this.curve.room, room === undefined ? '—' : `${comma(room)}°`);
      const flow = out !== undefined && slope !== undefined && level !== undefined && room !== undefined ? flowTemp(out, room, slope, level) : undefined;
      setText(this.curve.flow, flow === undefined ? '—' : `≈ ${comma(flow)}°`);
      const ch = cv.changed ? this.e(cv.changed) : undefined;
      const d = ch && valid(ch.state) ? new Date(ch.state.replace(' ', 'T')) : undefined;
      setText(this.curve.changed, d && !Number.isNaN(d.getTime()) ? `zuletzt verstellt ${when(d)}` : '');
    }
    for (const p of this.presets) { const st = this.e(p.room.preset)?.state; setText(p.value, valid(st) ? (st!.toUpperCase() === 'N' ? 'N · offen' : `Stufe ${st}`) : '—'); }
  }
}

/* ───────────────────────── Strom-Skala ───────────────────────── */

export interface StromPart { name: string; statistic: string; today?: string; icon?: string; color?: string }
export interface StromConfig {
  title?: string; icon?: string;
  /** Gesamtverbrauch: Statistik des Netzbezugs (kWh) … */
  statistic: string;
  /** … und optional der Tageszähler, damit „heute“ live ist. */
  today?: string;
  /** Verbraucher mit eigener Messung; der Rest wird als „Rest der Wohnung“ gezeigt. */
  parts: StromPart[];
  rest_name?: string;
  /** Wie viele Tage die Tages-Skala zeigt (Standard 14). */
  days?: number;
  /** Sensor mit den heute erlaubten kWh (z. B. aus dem Jahresbudget). */
  budget_day?: string;
  /** Jahr: Prognose, bisheriger Verbrauch im Abrechnungsjahr und Budget (Entitäten). */
  forecast?: string; used?: string; budget?: string;
}
export interface StromDay { day: number; total: number; parts: number[]; rest: number; missing: boolean }
type YearState = 'ok' | 'tight' | 'over' | 'none';

const STROM_COLORS = ['#ff7a45', '#f2b233', '#4aa3ff', '#a77bea', '#30b864'];
const STROM_REFRESH_MS = 30 * 60000;
const dayStart = (t: number) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
const kwhShort = (v: number) => `${v.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} kWh`;
const kwhWhole = (v: number) => `${Math.round(v).toLocaleString('de-DE')} kWh`;

/** Ein Tag: gemessene Verbraucher, Rest = Gesamt minus Summe der Teile (nie negativ, Gesamt nie kleiner als die Teile). */
export function splitDay(total: number | undefined, parts: (number | undefined)[]) {
  const p = parts.map(v => Math.max(0, v ?? 0));
  const sum = p.reduce((s, v) => s + v, 0);
  const t = Math.max(total ?? 0, sum);
  return { total: t, parts: p, rest: Math.max(0, t - sum) };
}

/** Ampel fürs Jahr: unter 95 % des Budgets ok, bis 100 % knapp, darüber zu viel. */
export function budgetState(forecast?: number, budget?: number): YearState {
  if (forecast === undefined || !budget) return 'none';
  return forecast < budget * 0.95 ? 'ok' : forecast <= budget ? 'tight' : 'over';
}

/** Statistik-Werte eines Tages zusammenführen: für heute zählt der höhere von Statistik (hinkt bis zu 1 h) und Live-Tageszähler. */
export function pickDay(stat?: number, live?: number) {
  return stat === undefined ? live : live === undefined ? stat : Math.max(stat, live);
}

export class FlatwhiteStromCard extends ExtraCard<StromConfig> {
  private stats: Map<number, number>[] = [];
  private days: StromDay[] = [];
  private selected?: number;
  private fetchedAt = 0;
  private fetchedDay = 0;
  private fetching = false;
  private failed = false;
  private n$: Record<string, HTMLElement> = {};
  private segs: HTMLElement[] = [];
  private legend: { row: HTMLElement; val: HTMLElement; pct: HTMLElement }[] = [];
  private bars: { btn: HTMLButtonElement; stack: HTMLElement; lbl: HTMLElement }[] = [];
  getCardSize() { return 7; }
  setConfig(config: StromConfig) {
    if (!config?.statistic) throw new Error('Bitte den Gesamtzähler (statistic) angeben.');
    this.config = { days: 14, rest_name: 'Rest der Wohnung', ...config, parts: config.parts || [] };
    this.fetchedAt = 0;
    this.build();
    this.update();
  }
  private color(i: number) { return i < this.config.parts.length ? (this.config.parts[i].color || STROM_COLORS[i % STROM_COLORS.length]) : 'var(--rest)'; }
  private names() { return [...this.config.parts.map(p => p.name), this.config.rest_name || 'Rest']; }
  private build() {
    const card = this.frame('strom');
    const n = this.n$ = {} as Record<string, HTMLElement>;
    const head = el('header');
    const glyph = el('div', 'badge'); glyph.append(icon(this.config.icon || 'mdi:lightning-bolt'));
    const titles = el('div', 'titles');
    titles.append(el('h2', 'title', this.config.title || 'Strom'));
    n.status = el('p', 'status'); titles.append(n.status);
    n.chip = el('span', 'chip');
    head.append(glyph, titles, n.chip);

    const scale = el('div', 'st-scale');
    n.track = el('div', 'st-track');
    this.segs = this.names().map((_, i) => { const s = el('span', 'st-seg'); setStyleProp(s, '--c', this.color(i)); n.track.append(s); return s; });
    n.mark = el('i', 'st-mark');
    scale.append(n.track, n.mark);

    n.legend = el('div', 'st-legend');
    this.legend = this.names().map((name, i) => {
      const row = el('button', 'st-item') as HTMLButtonElement; row.type = 'button';
      const part = this.config.parts[i];
      const target = part ? (part.today || part.statistic) : (this.config.today || this.config.statistic);
      row.addEventListener('click', () => moreInfo(this, target));
      const dot = el('i', 'st-dot'); setStyleProp(dot, '--c', this.color(i));
      const val = el('span', 'st-val'); const pct = el('span', 'st-pct');
      row.append(dot, el('span', 'st-name', name), val, pct);
      n.legend.append(row);
      return { row, val, pct };
    });

    const wrap = el('div', 'st-days-wrap');
    n.daysHead = el('div', 'st-sub');
    n.days = el('div', 'st-days');
    n.line = el('i', 'st-line');
    wrap.append(n.days, n.line);

    const year = el('button', 'st-year') as HTMLButtonElement; year.type = 'button';
    year.addEventListener('click', () => { if (this.config.forecast) moreInfo(this, this.config.forecast); });
    n.year = year;
    const ytop = el('div', 'st-ytop');
    n.yname = el('span', 'st-yname', 'Jahr'); n.yval = el('span', 'st-yval');
    ytop.append(n.yname, n.yval);
    const ytrack = el('div', 'st-ytrack');
    n.yfore = el('span', 'st-yfore'); n.yused = el('span', 'st-yused'); n.ymark = el('i', 'st-ymark');
    ytrack.append(n.yfore, n.yused, n.ymark);
    n.ynote = el('p', 'st-ynote');
    year.append(ytop, ytrack, n.ynote);
    year.hidden = !this.config.forecast;

    card.append(head, scale, n.legend, n.daysHead, wrap, year);
    this.bars = [];
  }
  private async load() {
    const h = this.data;
    if (!h?.callWS || this.fetching) return;
    this.fetching = true;
    const count = this.config.days || 14;
    const start = new Date(dayStart(Date.now())); start.setDate(start.getDate() - (count - 1));
    const ids = [this.config.statistic, ...this.config.parts.map(p => p.statistic)];
    try {
      const res = await h.callWS({ type: 'recorder/statistics_during_period', start_time: new Date(start.getTime() - 12 * 3600000).toISOString(), end_time: new Date().toISOString(), statistic_ids: ids, period: 'day', types: ['change'], units: { energy: 'kWh' } });
      this.stats = ids.map(id => {
        const m = new Map<number, number>();
        for (const p of res?.[id] || []) {
          const c = Number(p.change);
          if (p.change === null || p.change === undefined || !Number.isFinite(c)) continue;
          // nach der Tagesmitte einsortieren: HA schneidet Tage in seiner Zeitzone, der Browser kann in einer anderen sein
          const d = dayStart((typeof p.start === 'number' ? p.start : Date.parse(p.start)) + 12 * 3600000);
          m.set(d, (m.get(d) || 0) + c);
        }
        return m;
      });
      this.failed = false;
    } catch { this.failed = true; }
    this.fetchedAt = Date.now();
    this.fetchedDay = dayStart(this.fetchedAt);
    this.fetching = false;
    this.update();
  }
  private compose(): StromDay[] {
    const count = this.config.days || 14;
    const today = dayStart(Date.now());
    const out: StromDay[] = [];
    for (let i = count - 1; i >= 0; i--) {
      const d = new Date(today); d.setDate(d.getDate() - i);
      const day = d.getTime();
      const live = (id?: string) => (i === 0 ? this.n(id) : undefined);
      const total = pickDay(this.stats[0]?.get(day), live(this.config.today));
      const parts = this.config.parts.map((p, k) => pickDay(this.stats[k + 1]?.get(day), live(p.today)));
      out.push({ day, ...splitDay(total, parts), missing: total === undefined && parts.every(v => v === undefined) });
    }
    return out;
  }
  private label(day: number) {
    const today = dayStart(Date.now());
    const y = new Date(today); y.setDate(y.getDate() - 1);
    if (day === today) return 'Heute';
    if (day === y.getTime()) return 'Gestern';
    return new Intl.DateTimeFormat('de-DE', { weekday: 'short', day: 'numeric', month: 'short' }).format(day).replace('.', '');
  }
  update() {
    const n = this.n$;
    if (!n.status) return;
    const now = Date.now();
    if (!this.fetching && (!this.fetchedAt || now - this.fetchedAt > STROM_REFRESH_MS || dayStart(now) !== this.fetchedDay)) void this.load();
    this.days = this.compose();
    const have = this.days.filter(d => !d.missing);
    const budgetDay = this.n(this.config.budget_day);
    const today = dayStart(now);
    if (this.selected === undefined || !this.days.some(d => d.day === this.selected)) this.selected = today;
    const sel = this.days.find(d => d.day === this.selected)!;
    const isToday = sel.day === today;

    // Kopf: gewählter Tag gegen das heutige Budget
    if (!have.length) setText(n.status, this.failed ? 'Die Strom-Statistik ist gerade nicht erreichbar.' : 'Zähler wird gelesen…');
    else setText(n.status, `${this.label(sel.day)}${isToday ? ' bisher' : ''}: ${kwhShort(sel.total)}${budgetDay !== undefined ? ` · erlaubt ${kwhShort(budgetDay)}` : ''}`);
    const diff = budgetDay !== undefined && !sel.missing ? sel.total - budgetDay : undefined;
    n.chip.hidden = diff === undefined;
    if (diff !== undefined) {
      setText(n.chip, diff > 0 ? `+${kwhShort(diff)}` : isToday ? `noch ${kwhShort(-diff)}` : 'im Budget');
      n.chip.classList.toggle('hot', diff > 0);
      n.chip.classList.toggle('ok', diff <= 0);
    }
    this.card?.setAttribute('data-state', diff === undefined ? 'none' : diff > 0 ? 'over' : 'ok');

    // Skala des gewählten Tages
    const values = [...sel.parts, sel.rest];
    const scaleMax = Math.max(sel.total, budgetDay ?? 0, 0.001);
    values.forEach((v, i) => { setStyleProp(this.segs[i], 'flex-basis', `${(v / scaleMax) * 100}%`); this.segs[i].hidden = v <= 0; setAttr(this.segs[i], 'title', `${this.names()[i]}: ${kwhShort(v)}`); });
    n.mark.hidden = budgetDay === undefined;
    if (budgetDay !== undefined) setStyleProp(n.mark, '--x', `${Math.min(100, (budgetDay / scaleMax) * 100)}%`);
    const order = values.map((v, i) => i).sort((a, b) => values[b] - values[a]);
    order.forEach((i, pos) => {
      const r = this.legend[i];
      r.row.style.order = String(pos);
      setText(r.val, kwhShort(values[i]));
      setText(r.pct, sel.total > 0 ? `${Math.round((values[i] / sel.total) * 100)} %` : '');
    });

    // Tages-Skala der letzten Tage
    const count = this.days.length;
    setStyleProp(n.days, '--n', String(count));
    if (this.bars.length !== count) {
      this.bars = this.days.map(() => {
        const btn = el('button', 'st-day') as HTMLButtonElement; btn.type = 'button';
        const col = el('div', 'st-col'); const stack = el('div', 'st-stack');
        this.names().forEach((_, i) => { const s = el('span'); setStyleProp(s, '--c', this.color(i)); stack.append(s); });
        col.append(stack);
        const lbl = el('span', 'st-lbl');
        btn.append(col, lbl);
        n.days.append(btn);
        return { btn, stack, lbl };
      });
      this.bars.forEach((b, k) => b.btn.addEventListener('click', () => { this.selected = this.days[k]?.day; this.update(); }));
    }
    const maxV = Math.max(budgetDay ?? 0, ...this.days.map(d => d.total), 0.001);
    const avg = have.length ? have.reduce((s, d) => s + d.total, 0) / have.length : 0;
    setText(n.daysHead, have.length ? `Letzte ${count} Tage · Ø ${kwhShort(avg)} pro Tag` : `Letzte ${count} Tage`);
    this.days.forEach((d, k) => {
      const b = this.bars[k];
      setStyleProp(b.stack, '--h', `${d.missing ? 0 : Math.max(2, (d.total / maxV) * 100)}%`);
      [...d.parts, d.rest].forEach((v, i) => setStyleProp(b.stack.children[i] as HTMLElement, '--v', String(v)));
      b.btn.classList.toggle('sel', d.day === this.selected);
      b.btn.classList.toggle('over', budgetDay !== undefined && d.total > budgetDay);
      b.btn.disabled = d.missing;
      setText(b.lbl, new Intl.DateTimeFormat('de-DE', { weekday: 'short' }).format(d.day).replace('.', '').slice(0, 2));
      const text = `${this.label(d.day)}: ${d.missing ? 'keine Messwerte' : kwhShort(d.total)}`;
      setAttr(b.btn, 'title', text); setAttr(b.btn, 'aria-label', text); setAttr(b.btn, 'aria-pressed', String(d.day === this.selected));
    });
    n.line.hidden = budgetDay === undefined;
    if (budgetDay !== undefined) setStyleProp(n.line, '--y', String(budgetDay / maxV));

    // Jahr
    if (this.config.forecast) {
      const f = this.n(this.config.forecast), u = this.n(this.config.used), b = this.n(this.config.budget);
      const st = budgetState(f, b);
      n.year.dataset.s = st;
      setText(n.yname, 'Jahr');
      setText(n.yval, f === undefined ? '—' : `Prognose ${kwhWhole(f)}${b ? ` / ${kwhWhole(b)}` : ''}`);
      const top = Math.max(f ?? 0, b ?? 0, u ?? 0, 0.001) * 1.04;
      setStyleProp(n.yfore, '--f', `${((f ?? 0) / top) * 100}%`);
      setStyleProp(n.yused, '--u', `${((u ?? 0) / top) * 100}%`);
      n.yused.hidden = u === undefined;
      n.ymark.hidden = !b;
      if (b) setStyleProp(n.ymark, '--b', `${(b / top) * 100}%`);
      const verdict = f === undefined || !b ? '' : f > b ? `≈ ${kwhWhole(f - b)} über dem Budget.` : `≈ ${kwhWhole(b - f)} Luft bis zum Budget.`;
      setText(n.ynote, u !== undefined
        ? `Bisher ${kwhWhole(u)} im Abrechnungsjahr. ${verdict}`
        : `Hochrechnung aus deinem Verbrauch der letzten Wochen (saisonbereinigt). ${verdict}`);
    }
  }
}
