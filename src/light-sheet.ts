/**
 * Lichtfenster: Helligkeit, Weißton (warm bis kalt) und Farben für ein Licht, im Flatwhite-Stil.
 * Öffnet sich beim Antippen des Lichtnamens (Raumlicht-Kachel, Steuerungs-Zeile). Was das Licht nicht
 * kann, fehlt: ohne color_temp kein Weißton, ohne Farbmodus keine Farben. „Alle Einstellungen“ führt
 * weiter in das Home-Assistant-Fenster.
 */
import css from './light-sheet.css' with { type: 'text' };
import { glass } from './material';
import { el, icon, button, moreInfo, connected, syncRange, setText, type Hass, type Entity } from './types';

export interface LightCaps { brightness: boolean; temp: boolean; color: boolean; minK: number; maxK: number; }
const COLOR_MODES = ['hs', 'rgb', 'rgbw', 'rgbww', 'xy'];

/** Was ein Licht kann, aus seinen supported_color_modes (Kelvin-Grenzen mit sinnvollen Vorgaben). */
export function lightCaps(e?: Entity): LightCaps {
  const modes: string[] = Array.isArray(e?.attributes.supported_color_modes) ? e!.attributes.supported_color_modes : [];
  const temp = modes.includes('color_temp');
  const color = modes.some(m => COLOR_MODES.includes(m));
  const brightness = temp || color || modes.includes('brightness') || modes.includes('white');
  const a = Math.round(Number(e?.attributes.min_color_temp_kelvin) || 2000), b = Math.round(Number(e?.attributes.max_color_temp_kelvin) || 6500);
  return { brightness, temp, color, minK: Math.min(a, b), maxK: Math.max(a, b) };
}

/** Ob das Lichtfenster mehr bietet als die Kachel (sonst bleibt es beim Home-Assistant-Fenster). */
export const hasLightSheet = (e?: Entity) => !!e && e.entity_id.startsWith('light.') && lightCaps(e).brightness;

export const SWATCHES = [
  { name: 'Rot', h: 0 }, { name: 'Orange', h: 28 }, { name: 'Gelb', h: 52 }, { name: 'Grün', h: 120 },
  { name: 'Türkis', h: 175 }, { name: 'Blau', h: 225 }, { name: 'Lila', h: 272 }, { name: 'Pink', h: 320 },
];

/** Drei Weißtöne, auf den Bereich des Lichts begrenzt; doppelte fallen weg. */
export function whitePresets(c: LightCaps) {
  return [{ name: 'Warm', k: 2700 }, { name: 'Neutral', k: 4000 }, { name: 'Kalt', k: 6000 }]
    .map(p => ({ ...p, k: Math.min(c.maxK, Math.max(c.minK, p.k)) }))
    .filter((p, i, all) => all.findIndex(q => q.k === p.k) === i);
}

export const hueDistance = (a: number, b: number) => { const d = (((a - b) % 360) + 360) % 360; return Math.min(d, 360 - d); };

/** Die Farbtaste, die zum jetzigen Licht passt: „Weiß“ bei fast ohne Sättigung, sonst die nächste Farbe bis 15°. */
export function activeSwatch(e?: Entity): string | undefined {
  if (e?.state !== 'on' || !COLOR_MODES.includes(String(e.attributes.color_mode))) return undefined;
  const hs = e.attributes.hs_color;
  if (!Array.isArray(hs) || hs.length < 2) return undefined;
  const [h, s] = hs.map(Number);
  if (!Number.isFinite(h) || !Number.isFinite(s)) return undefined;
  if (s < 15) return 'Weiß';
  let best: { name: string; d: number } | undefined;
  for (const sw of SWATCHES) { const d = hueDistance(h, sw.h); if (!best || d < best.d) best = { name: sw.name, d }; }
  return best && best.d <= 15 ? best.name : undefined;
}

/** Helligkeit in Prozent (1–100) aus dem Attribut 0–255. */
export const brightnessPct = (e?: Entity) => { const b = Number(e?.attributes.brightness); return Number.isFinite(b) && b > 0 ? Math.max(1, Math.round(b / 2.55)) : 0; };

const HOLD_MS = 2500;

export class FlatwhiteLightSheet extends HTMLElement {
  private root = this.attachShadow({ mode: 'open' });
  private dialog?: HTMLDialogElement;
  private entityId = '';
  private name = '';
  private opener?: HTMLElement;
  private data?: Hass;
  private caps?: LightCaps;
  private held = 0;
  private nodes: {
    title?: HTMLElement; state?: HTMLElement; power?: HTMLButtonElement; bri?: HTMLInputElement; briValue?: HTMLElement;
    temp?: HTMLInputElement; tempValue?: HTMLElement; presets: { k: number; b: HTMLButtonElement }[]; swatches: { name: string; b: HTMLButtonElement }[]; error?: HTMLElement;
  } = { presets: [], swatches: [] };

  get isOpen() { return !!this.dialog?.open; }
  set hass(h: Hass | undefined) { this.data = h; if (this.isOpen) this.update(); }

  show(opts: { opener: HTMLElement; hass?: Hass; entity: string; name: string; dark: boolean; onyx: boolean }) {
    this.opener = opts.opener; this.data = opts.hass; this.name = opts.name;
    const caps = lightCaps(opts.hass?.states[opts.entity]);
    if (opts.entity !== this.entityId || !this.dialog || JSON.stringify(caps) !== JSON.stringify(this.caps)) { this.entityId = opts.entity; this.caps = caps; this.build(); }
    if (this.nodes.title) setText(this.nodes.title, this.name);
    this.dialog!.setAttribute('aria-label', `${this.name}: Licht einstellen`);
    if (opts.onyx) this.setAttribute('data-finish', 'onyx'); else this.removeAttribute('data-finish');
    this.dialog!.classList.toggle('dark', opts.dark); this.dialog!.classList.toggle('light', !opts.dark);
    this.held = 0;
    if (this.nodes.error) this.nodes.error.hidden = true;
    this.update();
    if (!this.dialog!.open) { if (typeof this.dialog!.showModal === 'function') this.dialog!.showModal(); else this.dialog!.setAttribute('open', ''); this.dialog!.focus({ preventScroll: true }); }
  }

  close() { if (!this.dialog) return; if (typeof this.dialog.close === 'function') this.dialog.close(); else this.dialog.removeAttribute('open'); }

  private e() { return this.entityId ? this.data?.states[this.entityId] : undefined; }

  private build() {
    const caps = this.caps!;
    const style = el('style'); style.textContent = glass + css;
    const d = el('dialog', 'sheet light'); this.dialog = d;
    /* Beim Öffnen bekommt das Fenster selbst den Fokus, nicht der Schließen-Knopf (kein Fokus-Rahmen beim Antippen). */
    d.autofocus = true; d.tabIndex = -1;
    d.setAttribute('aria-label', `${this.name}: Licht einstellen`);
    /* Antippen neben das Fenster schließt es. */
    d.addEventListener('click', ev => { if (ev.target === d) this.close(); });
    const head = el('header', 'sheet-head');
    const badge = el('div', 'badge'); badge.append(icon('mdi:lightbulb-on-outline'));
    const titles = el('div', 'titles');
    this.nodes = { presets: [], swatches: [] };
    this.nodes.title = el('h2', 'title', this.name); this.nodes.state = el('p', 'state');
    titles.append(this.nodes.title, this.nodes.state);
    head.append(badge, titles, button('Schließen', 'mdi:close', () => this.close(), 'icon-button close'));
    const power = el('button', 'power-pill'); power.type = 'button'; this.nodes.power = power;
    power.addEventListener('click', () => { const on = this.e()?.state === 'on'; this.send(on ? 'turn_off' : 'turn_on', {}); });
    d.append(head, power);
    if (caps.brightness) {
      const g = el('section', 'group bri');
      const label = el('div', 'group-label'); this.nodes.briValue = el('span', 'value');
      label.append(el('span', '', 'Helligkeit'), this.nodes.briValue);
      const r = el('input'); r.type = 'range'; r.min = '1'; r.max = '100'; r.step = '1'; r.setAttribute('aria-label', 'Helligkeit');
      r.addEventListener('input', () => { this.held = Date.now(); syncRange(r); setText(this.nodes.briValue!, `${r.value} %`); });
      /* Erst beim Loslassen senden: Cloud-Lampen und Funk-Streifen vertragen keine Befehlsflut. */
      r.addEventListener('change', () => { this.held = Date.now(); this.send('turn_on', { brightness_pct: Number(r.value) }); });
      this.nodes.bri = r; g.append(label, r); d.append(g);
    }
    if (caps.temp) {
      const g = el('section', 'group temp');
      const label = el('div', 'group-label'); this.nodes.tempValue = el('span', 'value');
      label.append(el('span', '', 'Weißton'), this.nodes.tempValue);
      const r = el('input'); r.type = 'range'; r.min = String(caps.minK); r.max = String(caps.maxK); r.step = '50'; r.setAttribute('aria-label', 'Weißton von warm bis kalt');
      r.addEventListener('input', () => { this.held = Date.now(); setText(this.nodes.tempValue!, `${r.value} K`); });
      r.addEventListener('change', () => { this.held = Date.now(); this.send('turn_on', { color_temp_kelvin: Number(r.value) }); });
      const ends = el('div', 'ends'); ends.append(el('span', '', 'Warm'), el('span', '', 'Kalt'));
      const presets = el('div', 'presets');
      for (const p of whitePresets(caps)) {
        const b = el('button', 'chip', p.name); b.type = 'button'; b.setAttribute('aria-label', `Weißton ${p.name} (${p.k} K)`);
        b.addEventListener('click', () => { this.held = Date.now(); r.value = String(p.k); setText(this.nodes.tempValue!, `${p.k} K`); this.send('turn_on', { color_temp_kelvin: p.k }); });
        presets.append(b); this.nodes.presets.push({ k: p.k, b });
      }
      this.nodes.temp = r; g.append(label, r, ends, presets); d.append(g);
    }
    if (caps.color) {
      const g = el('section', 'group colors');
      const label = el('div', 'group-label'); label.append(el('span', '', 'Farbe'));
      const grid = el('div', 'swatches');
      const list = caps.temp ? SWATCHES : [{ name: 'Weiß', h: -1 }, ...SWATCHES];
      /* eine Reihe bis 8 Tasten, sonst zwei gleich lange */
      grid.style.setProperty('--n', String(list.length <= 8 ? list.length : Math.ceil(list.length / 2)));
      for (const sw of list) {
        const b = el('button', 'swatch'); b.type = 'button'; b.setAttribute('aria-label', `Farbe ${sw.name}`); b.title = sw.name;
        if (sw.h < 0) b.classList.add('white'); else b.style.setProperty('--c', `hsl(${sw.h} 100% 50%)`);
        b.addEventListener('click', () => this.send('turn_on', { hs_color: sw.h < 0 ? [0, 0] : [sw.h, 100] }));
        grid.append(b); this.nodes.swatches.push({ name: sw.name, b });
      }
      g.append(label, grid); d.append(g);
    }
    this.nodes.error = el('p', 'error', 'Die Lampe hat nicht reagiert. Bitte nochmal versuchen.'); this.nodes.error.hidden = true;
    const more = el('button', 'more', 'Alle Einstellungen'); more.type = 'button';
    more.addEventListener('click', () => { const id = this.entityId, from = this.opener || this; this.close(); moreInfo(from, id); });
    d.append(this.nodes.error, more);
    this.root.replaceChildren(style, d);
  }

  private send(service: 'turn_on' | 'turn_off', data: Record<string, unknown>) {
    if (!this.data || !connected(this.data) || !this.entityId) return;
    if (this.nodes.error) this.nodes.error.hidden = true;
    Promise.resolve(this.data.callService('light', service, { entity_id: this.entityId, ...data }))
      .catch(() => { if (this.nodes.error) this.nodes.error.hidden = false; });
  }

  update() {
    if (!this.dialog) return;
    const e = this.e(), on = e?.state === 'on', down = !e || e.state === 'unavailable' || e.state === 'unknown';
    const live = connected(this.data) && !down;
    const pct = brightnessPct(e), mode = String(e?.attributes.color_mode || ''), k = Math.round(Number(e?.attributes.color_temp_kelvin) || 0);
    const swatch = activeSwatch(e);
    const detail = down ? 'Nicht erreichbar' : !on ? 'Aus' : [`An`, pct ? `${pct} %` : '', mode === 'color_temp' && k ? `${k} K` : swatch || ''].filter(Boolean).join(' · ');
    setText(this.nodes.state!, detail);
    const p = this.nodes.power!;
    setText(p, on ? 'Ausschalten' : 'Einschalten'); p.classList.toggle('on', on); p.setAttribute('aria-pressed', String(on)); p.disabled = !live;
    const fresh = Date.now() - this.held > HOLD_MS;
    if (this.nodes.bri) {
      if (fresh && pct) { this.nodes.bri.value = String(pct); setText(this.nodes.briValue!, `${pct} %`); }
      else if (fresh) setText(this.nodes.briValue!, on ? '' : 'Aus');
      syncRange(this.nodes.bri); this.nodes.bri.disabled = !live;
    }
    if (this.nodes.temp) {
      const show = on && mode === 'color_temp' && k > 0;
      if (fresh && show) { this.nodes.temp.value = String(k); setText(this.nodes.tempValue!, `${k} K`); }
      else if (fresh) setText(this.nodes.tempValue!, on ? 'Farbe aktiv' : '');
      this.nodes.temp.disabled = !live;
      for (const pr of this.nodes.presets) { const act = show && Math.abs(k - pr.k) <= 150; pr.b.classList.toggle('active', act); pr.b.setAttribute('aria-pressed', String(act)); pr.b.disabled = !live; }
    }
    for (const sw of this.nodes.swatches) { const act = swatch === sw.name; sw.b.classList.toggle('active', act); sw.b.setAttribute('aria-pressed', String(act)); sw.b.disabled = !live; }
  }
}
/** Erst beim ersten Öffnen anmelden (im Fenster, in dem die Karte gerade läuft). */
const define = () => { if (!customElements.get('flatwhite-light-sheet')) customElements.define('flatwhite-light-sheet', FlatwhiteLightSheet); };

/** Das Lichtfenster der Karte, in deren Schatten-DOM `opener` liegt (eines je Karte), geöffnet für `entity`. */
export function openLightSheet(opener: HTMLElement, hass: Hass | undefined, entity: string, name: string, look: { dark: boolean; onyx: boolean }) {
  const root = opener.getRootNode() as ParentNode & Node;
  const home: ParentNode = root instanceof ShadowRoot ? root : document.body;
  define();
  let sheet = home.querySelector<FlatwhiteLightSheet>('flatwhite-light-sheet');
  if (!sheet) { sheet = document.createElement('flatwhite-light-sheet') as FlatwhiteLightSheet; home.append(sheet); }
  sheet.show({ opener, hass, entity, name, ...look });
  return sheet;
}

/** Neue Zustände an ein offenes Lichtfenster weitergeben (aus dem update() der Karte). */
export function refreshLightSheet(root: ParentNode, hass: Hass | undefined) {
  const sheet = root.querySelector<FlatwhiteLightSheet>('flatwhite-light-sheet');
  if (sheet?.isOpen) sheet.hass = hass;
}
