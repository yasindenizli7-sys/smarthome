/**
 * Fernseher mit Fernbedienung, im Flatwhite-Stil.
 *
 * Karte „Fernseher“: was läuft, An/Aus, Lautstärke, die eigenen Apps und ein großer Knopf
 * „Fernbedienung“. Antippen des Bildschirms oder des Knopfs öffnet die Fernbedienung groß:
 * Steuerkreuz (tippen oder wischen, halten wiederholt), Zurück, Home, Wiedergabe, Lautstärke
 * (z. B. über den Fernseher an die Soundbar), Apps, Ambilight und „Bild aus“.
 *
 * Die Tasten gehen als remote.send_command an das Gerät: Google TV / Android TV (androidtv_remote)
 * und Philips (philips_js) werden an ihren Tastennamen erkannt.
 */
import css from './remote.css' with { type: 'text' };
import { glass } from './material';
import { ExtraCard } from './extras';
import { appLabel } from './tv';
import { el, icon, button, connected, setText, type Hass, type Entity } from './types';

export interface RemoteApp { name: string; app: string; color?: string }
export interface RemoteConfig {
  /** remote.* für Steuerkreuz, Zurück, Home, Wiedergabe (z. B. Chromecast mit Google TV). */
  keys: string;
  /** remote.* für die Lautstärke (z. B. der Fernseher, der sie per HDMI-CEC an die Soundbar gibt); sonst `keys`. */
  volume?: string;
  /** media_player für Apps (play_media, Typ app) und „was läuft“. */
  player?: string;
  /** media_player, dessen Zustand „Fernseher an/aus“ ist; sonst `player`. */
  power?: string;
  /** light.* fürs Ambilight. */
  ambilight?: string;
  /** switch.* für den Bildschirm (aus = nur Ton). */
  screen?: string;
  apps?: RemoteApp[];
  name?: string;
}

export type Key = 'up' | 'down' | 'left' | 'right' | 'ok' | 'back' | 'home' | 'play' | 'rewind' | 'forward' | 'volup' | 'voldown' | 'mute';
const ANDROID: Record<Key, string> = {
  up: 'DPAD_UP', down: 'DPAD_DOWN', left: 'DPAD_LEFT', right: 'DPAD_RIGHT', ok: 'DPAD_CENTER', back: 'BACK', home: 'HOME',
  play: 'MEDIA_PLAY_PAUSE', rewind: 'MEDIA_REWIND', forward: 'MEDIA_FAST_FORWARD', volup: 'VOLUME_UP', voldown: 'VOLUME_DOWN', mute: 'VOLUME_MUTE',
};
const PHILIPS: Record<Key, string> = {
  up: 'CursorUp', down: 'CursorDown', left: 'CursorLeft', right: 'CursorRight', ok: 'Confirm', back: 'Back', home: 'Home',
  play: 'PlayPause', rewind: 'Rewind', forward: 'FastForward', volup: 'VolumeUp', voldown: 'VolumeDown', mute: 'Mute',
};
/** Der Tastenname für ein Fernbedienungs-Gerät: Philips an der Integration oder am Namen erkannt, sonst Android TV. */
export function keyCommand(hass: Hass | undefined, remote: string, key: Key): string {
  const platform = hass?.entities?.[remote]?.platform;
  return (platform === 'philips_js' ? PHILIPS : ANDROID)[key];
}

export const DEFAULT_APPS: RemoteApp[] = [
  { name: 'YouTube', app: 'com.google.android.youtube.tv', color: '#ff3b30' },
  { name: 'Netflix', app: 'com.netflix.ninja', color: '#e50914' },
  { name: 'Prime Video', app: 'com.amazon.amazonvideo.livingroom', color: '#1a98ff' },
  { name: 'Spotify', app: 'com.spotify.tv.android', color: '#1ed760' },
];

/** Richtung einer Wischbewegung (ab 28 px), sonst null. */
export function swipeKey(dx: number, dy: number, min = 28): Key | null {
  if (Math.hypot(dx, dy) < min) return null;
  return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
}

const offStates = new Set(['off', 'standby', 'unavailable', 'unknown']);
/** Was der Fernseher gerade zeigt: Zustand, App, Titel. */
export function tvStatus(power?: Entity, player?: Entity): { on: boolean; down: boolean; app: string; title: string; text: string } {
  const s = power?.state ?? player?.state;
  const down = (!power && !player) || s === 'unavailable';
  const on = !!s && !offStates.has(s);
  const app = on ? appLabel(player?.attributes.app_name || player?.attributes.app_id) : '';
  const title = on ? String(player?.attributes.media_title || '') : '';
  const text = down ? 'Nicht erreichbar' : !on ? 'Aus' : ['An', app, title].filter(Boolean).join(' · ');
  return { on, down, app, title, text };
}

/** Gedrückt halten wiederholt (erst nach 380 ms, dann alle 140 ms); ein Antippen sendet einmal. */
function holdRepeat(target: HTMLElement, send: () => void, opts: { swipe?: (k: Key) => void } = {}) {
  let timer = 0, repeat = 0, sx = 0, sy = 0, moved = false, repeating = false, active = false;
  const stop = () => { clearTimeout(timer); clearInterval(repeat); timer = repeat = 0; repeating = false; };
  target.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    active = true; moved = false; sx = e.clientX; sy = e.clientY;
    try { target.setPointerCapture(e.pointerId); } catch { /* alt */ }
    timer = window.setTimeout(() => { if (moved) return; repeating = true; send(); repeat = window.setInterval(send, 140); }, 380);
  });
  target.addEventListener('pointermove', e => { if (active && Math.hypot(e.clientX - sx, e.clientY - sy) > 12) { moved = true; if (!repeating) clearTimeout(timer); } });
  const end = (e: PointerEvent, fire: boolean) => {
    if (!active) return;
    active = false;
    const was = repeating; stop();
    if (!fire || was) return;
    const k = moved && opts.swipe ? swipeKey(e.clientX - sx, e.clientY - sy) : null;
    if (k) opts.swipe!(k); else if (!moved) send();
  };
  target.addEventListener('pointerup', e => end(e, true));
  target.addEventListener('pointercancel', e => end(e, false));
  // Tastatur (Enter/Leertaste): ein Klick ohne Zeiger.
  target.addEventListener('click', e => { if ((e as MouseEvent).detail === 0) send(); });
  target.addEventListener('contextmenu', e => e.preventDefault());
}

/** Gemeinsame Logik von Karte und Fenster: senden, Apps, Zustände. */
class RemoteActions {
  constructor(private host: () => { data?: Hass; config: RemoteConfig }, private onError: (msg: string) => void) {}
  private get data() { return this.host().data; }
  private get cfg() { return this.host().config; }
  key(k: Key) {
    const vol = k === 'volup' || k === 'voldown' || k === 'mute';
    const remote = vol ? this.cfg.volume || this.cfg.keys : this.cfg.keys;
    if (!remote) return;
    if (navigator.vibrate) try { navigator.vibrate(8); } catch { /* kein Vibrieren */ }
    this.send('remote', 'send_command', { entity_id: remote, command: keyCommand(this.data, remote, k) });
  }
  app(a: RemoteApp) {
    const player = this.cfg.player;
    if (!player) return;
    this.send('media_player', 'play_media', { entity_id: player, media_content_type: 'app', media_content_id: a.app });
  }
  power(on: boolean) {
    const id = this.cfg.power || this.cfg.player;
    if (!id) return;
    this.send(id.split('.')[0], on ? 'turn_on' : 'turn_off', { entity_id: id });
  }
  toggle(id?: string) { if (id) this.send('homeassistant', 'toggle', { entity_id: id }); }
  private send(domain: string, service: string, data: Record<string, unknown>) {
    const h = this.data;
    if (!h || !connected(h)) return;
    Promise.resolve(h.callService(domain, service, data)).catch(() => this.onError('Der Fernseher hat nicht reagiert. Bitte nochmal versuchen.'));
  }
  status() {
    const s = this.data?.states, c = this.cfg;
    return tvStatus(c.power ? s?.[c.power] : undefined, c.player ? s?.[c.player] : undefined);
  }
  apps() { return this.cfg.apps?.length ? this.cfg.apps : DEFAULT_APPS; }
  /** Die App, die gerade läuft (an Paket oder Name erkannt). */
  current(): string {
    const p = this.cfg.player ? this.data?.states[this.cfg.player] : undefined;
    const id = String(p?.attributes.app_id || p?.attributes.app_name || '');
    const hit = this.apps().find(a => a.app === id || appLabel(id) === a.name);
    return hit?.app || '';
  }
}

function appButton(a: RemoteApp, onClick: () => void) {
  const b = el('button', 'tv-app');
  b.type = 'button';
  b.dataset.app = a.app;
  b.style.setProperty('--app', a.color || 'var(--active)');
  b.append(el('span', 'tv-app-dot'), el('span', 'tv-app-name', a.name));
  b.setAttribute('aria-label', `${a.name} öffnen`);
  b.addEventListener('click', onClick);
  return b;
}

/* ───────────────────────── Karte ───────────────────────── */

export class FlatwhiteRemoteCard extends ExtraCard<RemoteConfig> {
  private nodes: Record<string, HTMLElement> = {};
  private actions = new RemoteActions(() => ({ data: this.data, config: this.config }), msg => this.showError(msg));
  setConfig(config: RemoteConfig) {
    if (!config?.keys?.startsWith('remote.')) throw new Error('Bitte die Fernbedienung (remote.*) angeben.');
    this.config = { ...config };
    this.build();
    this.update();
  }
  getCardSize() { return 5; }
  private build() {
    const card = this.frame('tvremote');
    const extra = el('style'); extra.textContent = css; this.root.prepend(extra);
    const head = el('header');
    const badge = el('div', 'badge'); badge.append(icon('mdi:television'));
    const titles = el('div', 'titles');
    this.nodes.status = el('p', 'status');
    titles.append(el('h2', 'title', this.config.name || 'Fernseher'), this.nodes.status);
    const power = button('Fernseher einschalten', 'mdi:power', () => this.actions.power(!this.actions.status().on), 'round tv-power');
    this.nodes.power = power;
    head.append(badge, titles, power);

    // Der „Bildschirm“: zeigt die laufende App; antippen öffnet die große Fernbedienung.
    const screen = el('button', 'tv-screen');
    screen.type = 'button';
    screen.setAttribute('aria-label', 'Fernbedienung öffnen');
    this.nodes.app = el('span', 'tv-screen-app');
    this.nodes.title = el('span', 'tv-screen-title');
    const hint = el('span', 'tv-screen-hint'); hint.setAttribute('aria-hidden', 'true'); hint.append(icon('mdi:arrow-expand'));
    screen.append(this.nodes.app, this.nodes.title, hint);
    screen.addEventListener('click', () => this.open());
    this.nodes.screen = screen;

    const row = el('div', 'tv-row');
    const vdown = button('Leiser', 'mdi:volume-minus', () => {}, 'round');
    const mute = button('Stumm', 'mdi:volume-off', () => {}, 'round');
    const vup = button('Lauter', 'mdi:volume-plus', () => {}, 'round');
    const play = button('Wiedergabe / Pause', 'mdi:play-pause', () => {}, 'round');
    for (const [b, k] of [[vdown, 'voldown'], [mute, 'mute'], [vup, 'volup'], [play, 'play']] as [HTMLElement, Key][]) {
      holdRepeat(b, () => this.actions.key(k));
    }
    const big = el('button', 'primary tv-open');
    big.type = 'button';
    big.append(icon('mdi:remote-tv'), el('span', '', 'Fernbedienung'));
    big.addEventListener('click', () => this.open());
    row.append(vdown, mute, vup, play, big);
    this.nodes.row = row;

    const apps = el('div', 'tv-apps');
    for (const a of this.actions.apps()) apps.append(appButton(a, () => this.actions.app(a)));
    this.nodes.apps = apps;

    this.nodes.error = el('p', 'tv-error'); this.nodes.error.hidden = true; this.nodes.error.setAttribute('role', 'alert');
    card.append(head, screen, row, apps, this.nodes.error);
  }
  private open() {
    openRemoteSheet(this.nodes.screen, this.data, this.config, { dark: this.getAttribute('appearance') === 'dark', onyx: this.getAttribute('data-finish') === 'onyx' });
  }
  private showError(msg: string) { if (!this.nodes.error) return; setText(this.nodes.error, msg); this.nodes.error.hidden = false; setTimeout(() => { this.nodes.error.hidden = true; }, 5000); }
  update() {
    if (!this.card || !this.data) return;
    const st = this.actions.status();
    setText(this.nodes.status, st.text);
    this.card.classList.toggle('on', st.on);
    const p = this.nodes.power as HTMLButtonElement;
    p.classList.toggle('on', st.on); p.setAttribute('aria-pressed', String(st.on));
    p.setAttribute('aria-label', st.on ? 'Fernseher ausschalten' : 'Fernseher einschalten');
    p.disabled = st.down || !connected(this.data);
    setText(this.nodes.app, st.on ? st.app || 'Fernseher an' : st.down ? 'Nicht erreichbar' : 'Aus');
    setText(this.nodes.title, st.on ? st.title : '');
    const cur = this.actions.current();
    const app = this.actions.apps().find(a => a.app === cur);
    this.nodes.screen.style.setProperty('--app', app?.color || 'var(--active)');
    for (const b of this.nodes.apps.querySelectorAll<HTMLButtonElement>('.tv-app')) { const act = st.on && b.dataset.app === cur; b.classList.toggle('active', act); b.setAttribute('aria-pressed', String(act)); }
    for (const b of this.nodes.row.querySelectorAll<HTMLButtonElement>('.round')) b.disabled = !st.on || !connected(this.data);
    refreshRemoteSheet(this.root, this.data);
  }
}

/* ───────────────────────── Fenster ───────────────────────── */

export class FlatwhiteRemoteSheet extends HTMLElement {
  private root = this.attachShadow({ mode: 'open' });
  private dialog?: HTMLDialogElement;
  private data?: Hass;
  private config: RemoteConfig = { keys: '' };
  private nodes: Record<string, HTMLElement> = {};
  private actions = new RemoteActions(() => ({ data: this.data, config: this.config }), msg => { setText(this.nodes.error, msg); this.nodes.error.hidden = false; });
  get isOpen() { return !!this.dialog?.open; }
  set hass(h: Hass | undefined) { this.data = h; if (this.isOpen) this.update(); }

  show(opts: { hass?: Hass; config: RemoteConfig; dark: boolean; onyx: boolean }) {
    this.data = opts.hass;
    if (!this.dialog || JSON.stringify(opts.config) !== JSON.stringify(this.config)) { this.config = { ...opts.config }; this.build(); }
    if (opts.onyx) this.setAttribute('data-finish', 'onyx'); else this.removeAttribute('data-finish');
    this.dialog!.classList.toggle('dark', opts.dark); this.dialog!.classList.toggle('light', !opts.dark);
    this.nodes.error.hidden = true;
    this.update();
    if (!this.dialog!.open) {
      if (typeof this.dialog!.showModal === 'function') this.dialog!.showModal(); else this.dialog!.setAttribute('open', '');
      this.dialog!.focus({ preventScroll: true });
    }
  }
  close() { if (!this.dialog) return; if (typeof this.dialog.close === 'function') this.dialog.close(); else this.dialog.removeAttribute('open'); }

  private build() {
    const style = el('style'); style.textContent = ':host { position: fixed; z-index: 10; }\n' + glass + css;
    const d = el('dialog', 'remote-sheet'); this.dialog = d;
    d.autofocus = true; d.tabIndex = -1;
    d.setAttribute('aria-label', 'Fernbedienung');
    d.addEventListener('click', ev => { if (ev.target === d) this.close(); });
    this.nodes = {};

    const head = el('header', 'rs-head');
    const badge = el('div', 'rs-badge'); badge.append(icon('mdi:remote-tv'));
    const titles = el('div', 'rs-titles');
    this.nodes.state = el('p', 'rs-state');
    titles.append(el('h2', 'rs-title', this.config.name || 'Fernseher'), this.nodes.state);
    const power = button('Fernseher einschalten', 'mdi:power', () => this.actions.power(!this.actions.status().on), 'rs-round rs-power');
    this.nodes.power = power;
    head.append(badge, titles, power, button('Schließen', 'mdi:close', () => this.close(), 'rs-round rs-close'));

    // Steuerkreuz: vier Richtungen um „OK“; auf der ganzen Fläche auch wischen.
    const pad = el('div', 'rs-pad');
    pad.setAttribute('role', 'group');
    pad.setAttribute('aria-label', 'Steuerkreuz: tippen oder wischen');
    const dir = (k: Key, glyph: string, label: string) => {
      const b = button(label, glyph, () => {}, `rs-dir rs-${k}`);
      holdRepeat(b, () => this.actions.key(k), { swipe: s => this.actions.key(s) });
      return b;
    };
    const ok = el('button', 'rs-ok', 'OK'); ok.type = 'button'; ok.setAttribute('aria-label', 'OK');
    holdRepeat(ok, () => this.actions.key('ok'), { swipe: s => this.actions.key(s) });
    pad.append(dir('up', 'mdi:chevron-up', 'Hoch'), dir('left', 'mdi:chevron-left', 'Links'), ok, dir('right', 'mdi:chevron-right', 'Rechts'), dir('down', 'mdi:chevron-down', 'Runter'));

    const nav = el('div', 'rs-nav');
    for (const [k, glyph, label] of [['back', 'mdi:arrow-u-left-top', 'Zurück'], ['home', 'mdi:home-outline', 'Home'], ['play', 'mdi:play-pause', 'Wiedergabe']] as [Key, string, string][]) {
      const b = el('button', 'rs-key'); b.type = 'button'; b.setAttribute('aria-label', label);
      b.append(icon(glyph), el('span', '', label));
      holdRepeat(b, () => this.actions.key(k));
      nav.append(b);
    }

    const vol = el('div', 'rs-vol');
    vol.setAttribute('role', 'group'); vol.setAttribute('aria-label', 'Lautstärke');
    const vb = (k: Key, glyph: string, label: string, cls = '') => { const b = button(label, glyph, () => {}, `rs-round ${cls}`); holdRepeat(b, () => this.actions.key(k)); return b; };
    const volLabel = el('div', 'rs-vol-label');
    volLabel.append(el('span', '', 'Lautstärke'), el('small', '', this.config.volume && this.config.volume !== this.config.keys ? 'Soundbar' : ''));
    vol.append(vb('voldown', 'mdi:minus', 'Leiser'), volLabel, vb('volup', 'mdi:plus', 'Lauter'), vb('mute', 'mdi:volume-off', 'Stumm', 'rs-mute'));
    const seek = el('div', 'rs-seek');
    seek.append(vb('rewind', 'mdi:rewind', 'Zurückspulen'), vb('forward', 'mdi:fast-forward', 'Vorspulen'));
    vol.append(seek);

    const apps = el('div', 'rs-apps');
    for (const a of this.actions.apps()) apps.append(appButton(a, () => this.actions.app(a)));
    this.nodes.apps = apps;

    const extras = el('div', 'rs-extras');
    if (this.config.ambilight) {
      const b = el('button', 'rs-chip'); b.type = 'button'; b.append(icon('mdi:television-ambient-light'), el('span', '', 'Ambilight'));
      b.addEventListener('click', () => this.actions.toggle(this.config.ambilight)); this.nodes.ambi = b; extras.append(b);
    }
    if (this.config.screen) {
      const b = el('button', 'rs-chip'); b.type = 'button'; b.append(icon('mdi:monitor-off'), el('span', '', 'Bild aus'));
      b.addEventListener('click', () => this.actions.toggle(this.config.screen)); this.nodes.screenChip = b; extras.append(b);
    }
    this.nodes.error = el('p', 'rs-error'); this.nodes.error.hidden = true; this.nodes.error.setAttribute('role', 'alert');
    d.append(head, pad, nav, vol, apps);
    if (extras.childElementCount) d.append(extras);
    d.append(this.nodes.error);
    this.root.replaceChildren(style, d);
  }

  update() {
    if (!this.dialog) return;
    const st = this.actions.status(), live = connected(this.data) && !st.down;
    setText(this.nodes.state, st.text);
    const p = this.nodes.power as HTMLButtonElement;
    p.classList.toggle('on', st.on); p.setAttribute('aria-pressed', String(st.on)); p.disabled = !live;
    p.setAttribute('aria-label', st.on ? 'Fernseher ausschalten' : 'Fernseher einschalten');
    this.dialog.classList.toggle('off', !st.on);
    const cur = this.actions.current();
    for (const b of this.nodes.apps.querySelectorAll<HTMLButtonElement>('.tv-app')) { const act = st.on && b.dataset.app === cur; b.classList.toggle('active', act); b.setAttribute('aria-pressed', String(act)); }
    const s = this.data?.states;
    if (this.nodes.ambi) { const on = s?.[this.config.ambilight!]?.state === 'on'; this.nodes.ambi.classList.toggle('on', on); this.nodes.ambi.setAttribute('aria-pressed', String(on)); }
    if (this.nodes.screenChip) { const off = s?.[this.config.screen!]?.state === 'off' && st.on; this.nodes.screenChip.classList.toggle('on', off); this.nodes.screenChip.setAttribute('aria-pressed', String(off)); }
  }
}

const define = () => { if (!customElements.get('flatwhite-remote-sheet')) customElements.define('flatwhite-remote-sheet', FlatwhiteRemoteSheet); };

/** Die große Fernbedienung im Schatten-DOM der Karte öffnen, in der `opener` liegt (bzw. im Dokument). */
export function openRemoteSheet(opener: HTMLElement, hass: Hass | undefined, config: RemoteConfig, look: { dark: boolean; onyx: boolean }) {
  // Hoch bis zum Schatten-DOM der Übersicht: dort gelten deren Farben (--glass-strong, --fg …).
  let root = opener.getRootNode() as Node;
  const host = root instanceof ShadowRoot ? root.host : undefined;
  const outer = host?.getRootNode();
  const home: ParentNode = outer instanceof ShadowRoot ? outer : root instanceof ShadowRoot ? root : document.body;
  define();
  let sheet = home.querySelector<FlatwhiteRemoteSheet>('flatwhite-remote-sheet');
  if (!sheet) { sheet = document.createElement('flatwhite-remote-sheet') as FlatwhiteRemoteSheet; home.append(sheet); }
  sheet.show({ hass, config, ...look });
  return sheet;
}

/** Neue Zustände an eine offene Fernbedienung geben. */
export function refreshRemoteSheet(root: ParentNode, hass: Hass | undefined) {
  const sheet = root.querySelector<FlatwhiteRemoteSheet>('flatwhite-remote-sheet');
  if (sheet?.isOpen) sheet.hass = hass;
}
