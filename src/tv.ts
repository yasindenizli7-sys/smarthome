import { el, icon, connected, emitError, fillRanges, setChildren, setText, syncRange, throttle, type Hass, type Entity } from './types';
import css from './tv.css' with { type: 'text' };
import { glass } from './material';
import { photo as photoUrl, hasPhoto, knownRatio, reserveBox } from './photos';

/** Where the screen sits inside tv.webp, in % of the photo. Set `screen` to match your own photo. */
export const DEFAULT_SCREEN = { left: 0.833, top: 1.689, width: 98.333, height: 90.203 };

/**
 * TV card: the user's TV, with a daily illustration on its screen
 * (optional `daily` site serving latest.webp + history.json), power, volume, mute, source and play / pause.
 */
export interface TvConfig {
  type?: string;
  entity: string;
  name?: string;
  /** Site that publishes latest.webp and history.json. */
  daily?: string;
  /**
   * Untertitel unter dem Tagesbild. Ein Text benennt die Serie („Two of a
   * Kind“) und wird mit dem Tagestitel verbunden, wenn die Seite einen meldet;
   * `false` oder `""` blendet ihn aus. Fehlt er, gilt der Titel aus
   * history.json / latest.json (`caption`/`title`/`file`) – sonst kein Untertitel.
   */
  caption?: string | false;
  /** Screen area inside your tv.webp photo, in % of the photo. */
  screen?: { left: number; top: number; width: number; height: number };
}

const FAVOURITES: [string, string][] = [['Netflix', 'Netflix'], ['YouTube AdFree', 'YouTube'], ['YouTube', 'YouTube'], ['Prime Video', 'Prime'], ['Disney+', 'Disney+'], ['Apple TV', 'Apple TV'], ['NOW', 'NOW'], ['Fernsehen', 'Fernsehen']];
const SMALL = new Set(['a', 'an', 'and', 'of', 'the', 'in', 'on', 'at', 'to', 'for', 'with', 'by', 'or']);

/**
 * Der Untertitel unter dem Tagesbild. Ein eigener Untertitel benennt die Serie
 * und wird mit dem Tagestitel verbunden; `false`/`""` blendet ihn aus. Ohne
 * eigenen Untertitel gilt der der Quelle, sonst nur der Tagestitel, sonst
 * nichts – nie ein fest eingebauter Serienname.
 */
export function dailyCaption(configCaption: string | false | undefined, daily?: { caption?: unknown; file?: unknown }): string {
  if (configCaption === false || configCaption === '') return '';
  const file = typeof daily?.file === 'string' && daily.file ? dailyTitle(daily.file) : '';
  const base = typeof configCaption === 'string' && configCaption ? configCaption
    : typeof daily?.caption === 'string' && daily.caption.trim() ? daily.caption.trim() : '';
  return base && file ? `${base} · ${file}` : base || file;
}

/** Same title rule as the daily site: "125-blanket-burritos.webp" → "Blanket Burritos". */
export function dailyTitle(file: string) {
  return file.replace(/\.webp$/i, '').replace(/^\d+-/, '').split('-')
    .map((w, i) => (i > 0 && SMALL.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(' ');
}

export class FlatwhiteTvCard extends HTMLElement {
  private root = this.attachShadow({ mode: 'open' });
  private config: TvConfig = { entity: '' };
  private data?: Hass;
  private nodes: Record<string, HTMLElement> = {};
  private busy = false;
  private dailyDay = '';
  private dailyCaptionText = '';
  private setVolume = throttle((v) => void this.call('volume_set', { volume_level: v / 100 }));

  static get observedAttributes() { return ['appearance']; }
  attributeChangedCallback() { this.applyAppearance(); }

  setConfig(config: TvConfig) {
    if (!config.entity?.startsWith('media_player.')) throw new Error('Bitte den TV-Mediaplayer wählen.');
    this.config = { ...config };
    this.build();
    this.update();
  }
  set hass(value: Hass) { this.data = value; this.update(); }
  get hass() { return this.data as Hass; }
  connectedCallback() { this.build(); this.update(); }
  getCardSize() { return 6; }
  getGridOptions() { return { columns: 12, rows: 5, min_columns: 6, min_rows: 4 }; }

  private get tv(): Entity | undefined { return this.data?.states[this.config.entity]; }
  private get site() { return (this.config.daily || '').replace(/\/$/, ''); }

  private applyAppearance() {
    const card = this.nodes.card;
    if (!card) return;
    const dark = this.getAttribute('appearance') === 'dark';
    card.classList.toggle('dark', dark);
    card.classList.toggle('light', !dark);
  }

  private build() {
    if (this.nodes.card || !this.config.entity) return;
    const style = el('style');
    style.textContent = css + glass;
    const card = el('article', 'tv light');
    this.nodes.card = card;

    const head = el('header');
    const titles = el('div', 'titles');
    this.nodes.name = el('h2');
    this.nodes.status = el('p', 'status');
    titles.append(this.nodes.name, this.nodes.status);
    this.nodes.power = el('button', 'power');
    (this.nodes.power as HTMLButtonElement).type = 'button';
    this.nodes.power.append(icon('mdi:power'));
    this.nodes.power.addEventListener('click', () => void this.togglePower());
    head.append(titles, this.nodes.power);

    // The set: photo of the TV, with the daily illustration placed exactly over its screen.
    const set = el('div', 'set');
    // With tv.webp the illustration sits on the photo's screen; without it, on a drawn panel.
    const frame = el('div', 'frame drawn');
    const photo = el('img', 'photo');
    photo.alt = '';
    photo.hidden = true;
    const screen = el('div', 'screen');
    const url = photoUrl('tv.webp');
    const showPhoto = (on: boolean) => {
      const box = this.config.screen ?? DEFAULT_SCREEN;
      if (on && photo.getAttribute('src') !== url) photo.src = url;
      if (!on) photo.removeAttribute('src');
      photo.hidden = !on;
      frame.classList.toggle('drawn', !on);
      screen.style.left = on ? `${box.left}%` : '';
      screen.style.top = on ? `${box.top}%` : '';
      screen.style.width = on ? `${box.width}%` : '';
      screen.style.height = on ? `${box.height}%` : '';
    };
    // Seen before: lay the photo out at once in its remembered shape, so it can't change the card's height.
    const ratio = knownRatio(url);
    if (ratio) { reserveBox(photo, ratio); showPhoto(true); }
    void hasPhoto(url).then((ok) => { if (ok || ratio) showPhoto(ok); });
    const art = el('img', 'art');
    art.alt = '';
    art.decoding = 'async';
    art.addEventListener('error', () => { art.hidden = true; });
    art.addEventListener('load', () => { art.hidden = false; });
    this.nodes.art = art;
    screen.append(art);
    frame.append(photo, screen);
    set.append(frame);
    this.nodes.caption = el('a', 'caption');
    (this.nodes.caption as HTMLAnchorElement).href = this.site;
    (this.nodes.caption as HTMLAnchorElement).target = '_blank';
    (this.nodes.caption as HTMLAnchorElement).rel = 'noopener';
    set.append(this.nodes.caption);

    const controls = el('div', 'controls');
    this.nodes.mute = el('button', 'round');
    (this.nodes.mute as HTMLButtonElement).type = 'button';
    this.nodes.mute.addEventListener('click', () => void this.call('volume_mute', { is_volume_muted: !this.tv?.attributes.is_volume_muted }));
    const volume = el('input', 'volume');
    volume.type = 'range';
    volume.min = '0';
    volume.max = '100';
    volume.setAttribute('aria-label', 'Lautstärke');
    volume.addEventListener('input', () => {
      this.nodes.volumeLabel.textContent = `${volume.value}%`;
      syncRange(volume);
      this.setVolume(Number(volume.value));
    });
    volume.addEventListener('change', () => this.setVolume(Number(volume.value), true));
    this.nodes.volume = volume;
    this.nodes.volumeLabel = el('span', 'volume-label');
    this.nodes.play = el('button', 'round');
    (this.nodes.play as HTMLButtonElement).type = 'button';
    this.nodes.play.addEventListener('click', () => void this.call('media_play_pause'));
    controls.append(this.nodes.mute, volume, this.nodes.volumeLabel, this.nodes.play);

    const source = el('select', 'source');
    source.setAttribute('aria-label', 'Quelle');
    source.addEventListener('change', () => { if (source.value) void this.call('select_source', { source: source.value }); });
    this.nodes.source = source;

    this.nodes.apps = el('div', 'apps');

    this.nodes.error = el('p', 'error');
    this.nodes.error.setAttribute('role', 'alert');
    this.nodes.error.hidden = true;

    card.append(head, set, controls, this.nodes.apps, source, this.nodes.error);
    this.root.replaceChildren(style, card);
    this.applyAppearance();
    void this.loadDaily();
  }

  /** Today's picture and its caption. Rechecked when the day changes. */
  private async loadDaily() {
    const day = new Date().toISOString().slice(0, 10);
    if (day === this.dailyDay) return;
    this.dailyDay = day;
    if (!this.site) { this.dailyCaptionText = ''; this.nodes.caption.hidden = true; (this.nodes.art as HTMLImageElement).hidden = true; return; }
    (this.nodes.art as HTMLImageElement).src = `${this.site}/latest.webp?d=${day}`;
    const apply = () => {
      setText(this.nodes.caption, this.dailyCaptionText);
      this.nodes.caption.hidden = !this.dailyCaptionText;
    };
    this.dailyCaptionText = dailyCaption(this.config.caption);
    apply();
    const json = async (url: string): Promise<any> => {
      try {
        const res = await fetch(url, { cache: 'no-store' });
        return res.ok ? await res.json() : undefined;
      } catch { return undefined; }
    };
    const [history, latest] = await Promise.all([
      json(`${this.site}/history.json?d=${day}`),
      json(`${this.site}/latest.json?d=${day}`),
    ]);
    // Das Bild erscheint auch, wenn keine der Dateien antwortet; nur der Untertitel fehlt dann.
    let file: string | undefined;
    let remoteCaption: string | undefined;
    const fromDaily = (d: any) => {
      if (!d || typeof d !== 'object') return;
      if (remoteCaption === undefined && typeof (d.caption ?? d.title) === 'string') remoteCaption = (d.caption ?? d.title).trim() || undefined;
      if (file === undefined && typeof d.file === 'string' && (!d.date || d.date === day)) file = d.file;
    };
    if (Array.isArray(history)) {
      fromDaily(history.find((d: any) => d?.date === day) ?? history[history.length - 1]);
    } else {
      fromDaily(history);
      const days = Array.isArray(history?.days) ? history.days : [];
      fromDaily(days.find((d: any) => d?.date === day) ?? days[days.length - 1]);
    }
    fromDaily(latest);
    this.dailyCaptionText = dailyCaption(this.config.caption, { caption: remoteCaption, file });
    apply();
  }

  private async call(service: string, extra: Record<string, unknown> = {}) {
    if (this.busy || !this.data) return;
    this.busy = true;
    this.setError('');
    this.update();
    try {
      await this.data.callService('media_player', service, { entity_id: this.config.entity, ...extra });
    } catch (err) {
      const message = `Der Fernseher hat nicht reagiert: ${(err as Error)?.message || 'bitte nochmal versuchen'}`;
      this.setError(message);
      emitError(this, message);
    } finally {
      this.busy = false;
      this.update();
    }
  }

  private togglePower() {
    return this.call(this.tv?.state === 'off' || this.tv?.state === 'unavailable' ? 'turn_on' : 'turn_off');
  }

  private setError(message: string) {
    if (!this.nodes.error) return;
    setText(this.nodes.error, message);
    this.nodes.error.hidden = !message;
  }

  private update() {
    if (!this.nodes.card || !this.data) return;
    void this.loadDaily();
    const n = this.nodes;
    const tv = this.tv;
    const state = tv?.state ?? 'unavailable';
    const on = state !== 'off' && state !== 'unavailable' && state !== 'standby';
    const a = tv?.attributes ?? {};

    setText(n.name, this.config.name || 'TV');
    const what = a.media_title || appLabel(a.app_name) || a.source;
    setText(n.status, on ? ['An', what].filter(Boolean).join(' · ') : state === 'unavailable' ? 'Nicht verfügbar' : 'Aus');
    n.card.classList.toggle('on', on);
    n.power.classList.toggle('active', on);
    n.power.setAttribute('aria-label', on ? 'TV ausschalten' : 'TV einschalten');
    n.power.setAttribute('aria-pressed', String(on));
    (n.power as HTMLButtonElement).disabled = this.busy || !connected(this.data) || state === 'unavailable';

    const volume = Math.round(Number(a.volume_level ?? 0) * 100);
    const input = n.volume as HTMLInputElement;
    const dragging = this.root.activeElement === input || input.matches(':active');
    if (!dragging) input.value = String(volume);
    setText(n.volumeLabel, `${dragging ? input.value : volume}%`);
    input.disabled = !on || !connected(this.data);
    const muted = !!a.is_volume_muted;
    setChildren(n.mute, String(muted), () => [icon(muted ? 'mdi:volume-off' : 'mdi:volume-high')]);
    n.mute.setAttribute('aria-label', muted ? 'Ton an' : 'Stumm');
    (n.mute as HTMLButtonElement).disabled = !on || this.busy;
    const playing = state === 'playing';
    setChildren(n.play, String(playing), () => [icon(playing ? 'mdi:pause' : 'mdi:play')]);
    n.play.setAttribute('aria-label', playing ? 'Pause' : 'Abspielen');
    (n.play as HTMLButtonElement).disabled = !on || this.busy;

    const sources: string[] = a.source_list ?? [];
    const select = n.source as HTMLSelectElement;
    const signature = sources.join('|');
    if (select.dataset.sig !== signature) {
      select.dataset.sig = signature;
      const more = el('option', '', 'Weitere Quellen'); more.value = ''; more.disabled = true;
      select.replaceChildren(more, ...sources.map((s) => { const o = el('option', '', s); o.value = s; return o; }));
    }
    select.hidden = !sources.length;
    const favourites = FAVOURITES.filter(([s]) => sources.includes(s));
    const seen = new Set<string>();
    const apps = favourites.filter(([, label]) => (seen.has(label) ? false : (seen.add(label), true)));
    const appSig = apps.map(([s]) => s).join('|');
    if (n.apps.dataset.sig !== appSig) {
      n.apps.dataset.sig = appSig;
      n.apps.replaceChildren(...apps.map(([s, label]) => {
        const b = el('button', 'app', label);
        b.type = 'button';
        b.dataset.source = s;
        b.addEventListener('click', () => void this.call('select_source', { source: s }));
        return b;
      }));
    }
    for (const b of n.apps.querySelectorAll<HTMLButtonElement>('.app')) {
      b.classList.toggle('selected', b.dataset.source === a.source);
      b.disabled = !on || this.busy;
    }
    n.apps.hidden = !apps.length;
    fillRanges(this.root);
    // The app chips already show a favourite that's playing; the menu is for everything else (HDMI, tuner…).
    select.value = a.source && sources.includes(a.source) && !apps.some(([s]) => s === a.source) ? a.source : '';
    select.disabled = !on || this.busy;
  }
}

const APPS: Record<string, string> = {
  'com.netflix.ninja': 'Netflix', 'com.netflix.mediaclient': 'Netflix', 'com.google.android.youtube.tv': 'YouTube', 'com.google.android.youtube.tvkids': 'YouTube Kids',
  'com.disney.disneyplus': 'Disney+', 'com.amazon.amazonvideo.livingroom': 'Prime Video', 'com.spotify.tv.android': 'Spotify', 'com.apple.atve.androidtv.appletv': 'Apple TV',
  'de.zdf.android.zdfmediathek': 'ZDF', 'de.swr.avp.ard.tv': 'ARD', 'com.zattoo.player': 'Zattoo', 'tv.waipu.app.waipu': 'waipu.tv', 'com.plexapp.android': 'Plex',
  'org.jellyfin.androidtv': 'Jellyfin', 'com.google.android.tvlauncher': 'Startseite', 'com.google.android.apps.tv.launcherx': 'Startseite', 'com.dazn': 'DAZN', 'com.wbd.stream': 'Max',
  'com.iptvo.app': 'IPTV', 'com.smartdevice.tv.aircast': 'AirPlay', 'com.google.android.apps.mediashell': 'Cast', 'com.google.android.apps.tv.dreamx': 'Bildschirmschoner',
  'com.google.android.katniss': 'Sprachsuche', 'com.android.vending': 'Play Store', 'com.android.tv.settings': 'Einstellungen',
  // Systemdienste, die nichts über das Programm sagen: kein Name.
  'com.google.android.tv.remote.service': '',
  // Google-Cast-App-IDs (Chromecast)
  '2C6A6E3D': 'YouTube', 'CC32E753': 'Spotify', 'CAD366A1': 'Spotify',
};
/** Android-Paketnamen („com.iptvo.app“) lesbar machen: bekannte Apps beim Namen, sonst der sprechende Teil („Iptvo“). */
export function appLabel(name?: string) {
  if (!name) return '';
  if (Object.prototype.hasOwnProperty.call(APPS, name)) return APPS[name];
  if (!/^[a-z][\w]*(\.[\w]+)+$/i.test(name)) return name;
  const skip = new Set(['com', 'de', 'org', 'net', 'tv', 'app', 'android', 'google', 'apps', 'player', 'mobile', 'atv', 'androidtv', 'leanback']);
  const part = name.split('.').find(p => !skip.has(p.toLowerCase())) || name.split('.')[1] || name;
  return part.charAt(0).toUpperCase() + part.slice(1);
}
