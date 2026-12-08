import { el, icon, button, moreInfo, connected, emitError, setText, setAttr, type Hass, type Entity } from './types';
import css from './extras.css' with { type: 'text' };
import glass from './glass.css' with { type: 'text' };

/* Flatwhite DE: Karten für Warmwasser-Boiler, Haustür/Klingel und Geräte mit Strommessung. */

const num = (v: unknown) => v !== null && v !== undefined && v !== '' && Number.isFinite(Number(v)) ? Number(v) : undefined;
const valid = (s?: string) => !!s && s !== 'unknown' && s !== 'unavailable';
const deg = (v?: number) => v === undefined ? '—' : `${Math.round(v * 10) / 10}°`.replace('.', ',');
const watts = (v?: number) => v === undefined ? '—' : v >= 1000 ? `${(v / 1000).toFixed(2).replace('.', ',')} kW` : `${Math.round(v)} W`;
const kwh = (v?: number) => v === undefined ? '—' : `${v.toFixed(1).replace('.', ',')} kWh`;
const euro = (v: number) => v.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
const CONFIRM_MS = 4000;

abstract class ExtraCard<C> extends HTMLElement {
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
    this.nodes.idle = el('div', 'fact');
    this.nodes.month = el('div', 'fact');
    side.append(this.nodes.idle, this.nodes.month);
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
    const heating = c.heating ? this.e(c.heating)?.state === 'on' : (this.n(c.power) ?? 0) > 50;
    const power = this.n(c.power);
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

export interface DoorConfig {
  name: string;
  camera?: string;
  /** button/lock/script, das die Tür öffnet */
  open?: string;
  /** event.* oder binary_sensor der Klingel */
  ring?: string;
}
export interface DoorsConfig { doors: DoorConfig[]; title?: string; }

export class FlatwhiteDoorCard extends ExtraCard<DoorsConfig> {
  private rows: { config: DoorConfig; row: HTMLElement; img?: HTMLImageElement; when: HTMLElement; open?: HTMLButtonElement; label?: HTMLElement; armed: number; timer?: ReturnType<typeof setTimeout> }[] = [];
  private imgTick = 0;
  private refresh?: ReturnType<typeof setInterval>;
  setConfig(config: DoorsConfig | DoorConfig[]) {
    const doors = Array.isArray(config) ? config : config?.doors;
    if (!doors?.length) throw new Error('Bitte mindestens eine Tür angeben.');
    this.config = { doors, title: Array.isArray(config) ? undefined : config.title };
    this.build();
    this.update();
  }
  connectedCallback() { this.refresh ??= setInterval(() => { this.imgTick++; this.update(); }, 10000); }
  disconnectedCallback() { if (this.refresh) clearInterval(this.refresh); this.refresh = undefined; for (const r of this.rows) if (r.timer) clearTimeout(r.timer); }
  private build() {
    const card = this.frame('doors');
    const head = el('header');
    const glyph = el('div', 'badge'); glyph.append(icon('mdi:doorbell-video'));
    const titles = el('div', 'titles');
    titles.append(el('h2', 'title', this.config.title || 'Eingang'), el('p', 'status', 'Klingel & Türöffner'));
    head.append(glyph, titles);
    const list = el('div', 'door-list');
    this.rows = [];
    for (const d of this.config.doors) {
      const row = el('div', 'door');
      let img: HTMLImageElement | undefined;
      if (d.camera) {
        const shot = el('button', 'snapshot'); shot.type = 'button'; shot.setAttribute('aria-label', `${d.name} live ansehen`);
        img = el('img'); img.alt = ''; shot.append(img, el('span', 'live-tag', 'LIVE'));
        shot.addEventListener('click', () => moreInfo(this, d.camera!));
        row.append(shot);
      }
      const info = el('div', 'door-info');
      const when = el('div', 'door-when');
      info.append(el('div', 'door-name', d.name), when);
      row.append(info);
      const entry: (typeof this.rows)[number] = { config: d, row, img, when, armed: 0 };
      if (d.open) {
        const b = el('button', 'primary open'); b.type = 'button';
        const label = el('span', '', 'Tür öffnen');
        b.append(icon('mdi:door-open'), label);
        b.addEventListener('click', () => this.openDoor(entry));
        entry.open = b; entry.label = label;
        row.append(b);
      }
      list.append(row);
      this.rows.push(entry);
    }
    card.append(head, list);
  }
  private openDoor(r: (typeof this.rows)[number]) {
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
    for (const r of this.rows) {
      const cam = this.e(r.config.camera);
      if (r.img && cam?.attributes.entity_picture) {
        const src = `${cam.attributes.entity_picture}&t=${this.imgTick}`;
        if (r.img.getAttribute('src') !== src) r.img.src = src;
      }
      const ring = this.e(r.config.ring);
      const at = ring ? new Date(ring.entity_id.startsWith('event.') ? ring.state : ring.last_changed || '') : undefined;
      const ago = at && !Number.isNaN(at.getTime()) ? Date.now() - at.getTime() : undefined;
      const recent = ago !== undefined && ago < 120000;
      r.row.classList.toggle('ringing', recent);
      setText(r.when, ago === undefined ? (cam ? 'Kamera bereit' : '') : recent ? 'Klingelt gerade!' : `Zuletzt geklingelt ${relative(at!)}`);
      if (r.open) r.open.disabled = !connected(this.data) || !valid(this.e(r.config.open)?.state);
    }
  }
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
