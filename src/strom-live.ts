import { el, icon, moreInfo, connected, setText, setAttr, setStyleProp, setChildren, loadPrefs, savePrefs } from './types';
import { ExtraCard } from './extras';
import { RANGES, windowOf, bucket, fillCurrent, samplesFrom, pushSample, resample, niceMax, dayStart, type LiveRange, type Period, type Sample, type Slot } from './strom-live-data';

/* Flatwhite DE: „Strom live“ – Leistung in Echtzeit, Verbrauch heute und ein Verlauf mit Zeitraum, je Gerät umschaltbar (wie in der Shelly-App). */

export interface LiveDevice {
  name: string;
  icon?: string;
  /** sensor: Leistung jetzt (W) */
  power: string;
  /** Statistik-ID des Energiezählers (kWh, total_increasing) für den Verlauf */
  energy?: string;
  /** sensor: Verbrauch heute (kWh, Tageszähler), für den laufenden Tag in Echtzeit */
  today?: string;
  color?: string;
  /** Leistung je Phase, z. B. L1–L3 am Hauszähler */
  phases?: { name: string; power: string }[];
}
export interface StromLiveConfig {
  title?: string;
  icon?: string;
  /** input_number oder sensor: Strompreis €/kWh */
  price?: string;
  devices: LiveDevice[];
  /** Zeitraum beim Öffnen */
  range?: LiveRange;
  /** Länge der Live-Kurve in Minuten (Standard 60) */
  minutes?: number;
}

const num = (v: unknown) => v !== null && v !== undefined && v !== '' && Number.isFinite(Number(v)) ? Number(v) : undefined;
const valid = (s?: string) => !!s && s !== 'unknown' && s !== 'unavailable';
const COLORS = ['#ffb340', '#ff7a45', '#f2b233', '#4aa3ff', '#30b864', '#bf5af2'];
const de = (v: number, digits: number) => v.toLocaleString('de-DE', { minimumFractionDigits: digits, maximumFractionDigits: digits });
/** 938 W, 1,22 kW */
export const powerText = (w?: number) => w === undefined ? '—' : Math.abs(w) >= 1000 ? `${de(w / 1000, 2)} kW` : `${de(Math.round(w), 0)} W`;
/** 0,62 kWh; ab 100 ohne Nachkomma */
export const energyText = (v?: number) => v === undefined ? '—' : `${de(v, v >= 100 ? 0 : v >= 10 ? 1 : 2)} kWh`;
/** Achsenwerte ohne überflüssige Nullen: 3 kW, 1,5 kW, 500 W, 0,25 kWh. */
const trim = (v: number) => v.toLocaleString('de-DE', { maximumFractionDigits: 2 });
export const axisPower = (w: number) => w >= 1000 ? `${trim(w / 1000)} kW` : `${trim(Math.round(w))} W`;
export const axisEnergy = (v: number) => `${trim(v)} kWh`;
const euro = (v: number) => v.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const MON = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
const hh = (t: number) => String(new Date(t).getHours()).padStart(2, '0');
const clock = (t: number) => { const d = new Date(t); return `${hh(t)}:${String(d.getMinutes()).padStart(2, '0')}`; };
const LIVE_BUCKETS = 180;
const STALE: Record<Period, number> = { hour: 5 * 60000, day: 15 * 60000, month: 60 * 60000 };
const PREFS = 'flatwhite-strom-live';

type Cached = { at: number; day: number; period: Period; slots: Slot[]; failed?: boolean };

export class FlatwhiteStromLiveCard extends ExtraCard<StromLiveConfig> {
  private sel = 0;
  private range: LiveRange = 'live';
  private samples: Sample[][] = [];
  private seen: (string | undefined)[] = [];
  private historyAsked = new Set<number>();
  private cache = new Map<string, Cached>();
  private loading = new Set<string>();
  private picked?: number;
  private hover?: number;
  private timer?: ReturnType<typeof setInterval>;
  private drawnAt = 0;
  private n$: Record<string, HTMLElement> = {};
  private chips: { btn: HTMLButtonElement; val: HTMLElement }[] = [];
  private tabs: { range: LiveRange; btn: HTMLButtonElement }[] = [];
  private phases: { row: HTMLElement; val: HTMLElement; bar: HTMLElement }[] = [];
  private bars: { btn: HTMLButtonElement; fill: HTMLElement }[] = [];
  private svg?: SVGSVGElement;
  private area?: SVGPathElement;
  private line?: SVGPathElement;
  private liveValues: (number | undefined)[] = [];
  private liveMax = 1;
  getCardSize() { return 8; }

  setConfig(config: StromLiveConfig) {
    if (!config?.devices?.length || config.devices.some(d => !d?.power)) throw new Error('Bitte mindestens ein Gerät mit Leistungssensor (devices: - name, power) angeben.');
    this.config = { minutes: 60, ...config, devices: config.devices.map((d, i) => ({ ...d, color: d.color || COLORS[i % COLORS.length] })) };
    const prefs = loadPrefs(PREFS);
    const saved = this.config.devices.findIndex(d => d.power === prefs.device);
    this.sel = saved >= 0 ? saved : 0;
    this.range = (RANGES.some(([r]) => r === prefs.range) ? prefs.range : this.config.range || 'live') as LiveRange;
    this.samples = this.config.devices.map(() => []);
    this.seen = [];
    this.historyAsked.clear();
    this.cache.clear();
    this.build();
    this.update();
  }
  connectedCallback() {
    // Die Zeit läuft weiter, auch wenn der Zähler gerade nichts Neues meldet: die Live-Kurve rückt alle paar Sekunden nach.
    if (!this.timer) this.timer = setInterval(() => { this.drawnAt = 0; this.update(); }, 5000);
  }
  disconnectedCallback() { if (this.timer) clearInterval(this.timer); this.timer = undefined; }

  /** „gerade eben“, „vor 40 s“, „vor 3 min“: wie frisch der letzte Messwert ist. Ein Zähler meldet nur Änderungen, ruhige Werte werden also älter. */
  private ago(t: number) { const s = Math.max(0, Math.round((Date.now() - t) / 1000)); return s < 10 ? 'gerade eben gemessen' : s < 60 ? `vor ${s} s gemessen` : s < 3600 ? `vor ${Math.round(s / 60)} min gemessen` : 'länger keine Änderung'; }
  private get device() { return this.config.devices[this.sel]; }
  private price() { return this.n(this.config.price); }
  private keep() { return (this.config.minutes || 60) * 60000; }

  private build() {
    const c = this.config, card = this.frame('live');
    const n = this.n$ = {} as Record<string, HTMLElement>;
    const head = el('header');
    const glyph = el('div', 'badge'); glyph.append(icon(c.icon || 'mdi:flash'));
    const titles = el('div', 'titles');
    titles.append(el('h2', 'title', c.title || 'Strom live'));
    n.status = el('p', 'status'); titles.append(n.status);
    n.chip = el('span', 'chip lv-live');
    head.append(glyph, titles, n.chip);

    const devices = el('div', 'lv-devices');
    devices.setAttribute('role', 'group');
    devices.setAttribute('aria-label', 'Gerät');
    this.chips = c.devices.map((d, i) => {
      const btn = el('button', 'lv-device') as HTMLButtonElement; btn.type = 'button';
      setStyleProp(btn, '--c', d.color!);
      const dot = el('i', 'lv-dot');
      const name = el('span', 'lv-dname', d.name);
      const val = el('span', 'lv-dval');
      btn.append(dot, name, val);
      btn.addEventListener('click', () => this.pick(i));
      devices.append(btn);
      return { btn, val };
    });
    devices.hidden = c.devices.length < 2;

    const hero = el('div', 'lv-hero');
    const now = el('button', 'lv-now') as HTMLButtonElement; now.type = 'button';
    now.addEventListener('click', () => moreInfo(this, this.device.power));
    n.value = el('span', 'lv-value');
    n.unit = el('span', 'lv-unit');
    const big = el('span', 'lv-big'); big.append(n.value, n.unit);
    n.nowLabel = el('span', 'lv-label', 'Leistung jetzt');
    now.append(n.nowLabel, big);
    const today = el('button', 'lv-today') as HTMLButtonElement; today.type = 'button';
    today.addEventListener('click', () => moreInfo(this, this.device.today || this.device.energy || this.device.power));
    n.todayVal = el('span', 'lv-today-val');
    n.todayCost = el('span', 'lv-today-cost');
    today.append(el('span', 'lv-label', 'Heute'), n.todayVal, n.todayCost);
    hero.append(now, today);

    n.phases = el('div', 'lv-phases');

    const tabs = el('div', 'lv-tabs');
    tabs.setAttribute('role', 'group');
    tabs.setAttribute('aria-label', 'Zeitraum');
    this.tabs = RANGES.map(([range, label]) => {
      const btn = el('button', 'lv-tab', label) as HTMLButtonElement; btn.type = 'button';
      btn.addEventListener('click', () => this.setRange(range));
      tabs.append(btn);
      return { range, btn };
    });

    const chart = el('section', 'lv-chart');
    n.readout = el('div', 'lv-readout');
    n.readout.setAttribute('aria-live', 'polite');
    const plot = el('div', 'lv-plot');
    n.plot = plot;
    n.grid = el('div', 'lv-grid');
    n.gridTop = el('span', 'lv-gl top'); n.gridMid = el('span', 'lv-gl mid');
    n.grid.append(n.gridTop, n.gridMid, el('span', 'lv-gl base'));
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'lv-svg');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    const defs = document.createElementNS(ns, 'defs');
    const grad = document.createElementNS(ns, 'linearGradient');
    grad.setAttribute('id', 'lv-fade'); grad.setAttribute('x1', '0'); grad.setAttribute('y1', '0'); grad.setAttribute('x2', '0'); grad.setAttribute('y2', '1');
    for (const [o, a] of [['0', '.32'], ['1', '0']]) { const s = document.createElementNS(ns, 'stop'); s.setAttribute('offset', o); s.setAttribute('stop-color', 'currentColor'); s.setAttribute('stop-opacity', a); grad.append(s); }
    defs.append(grad);
    this.area = document.createElementNS(ns, 'path'); this.area.setAttribute('class', 'lv-area'); this.area.setAttribute('fill', 'url(#lv-fade)');
    this.line = document.createElementNS(ns, 'path'); this.line.setAttribute('class', 'lv-line');
    svg.append(defs, this.area, this.line);
    this.svg = svg;
    n.dot = el('i', 'lv-head');
    n.guide = el('i', 'lv-guide');
    n.bars = el('div', 'lv-bars');
    n.bars.addEventListener('pointerleave', () => { if (this.hover !== undefined) { this.hover = undefined; this.renderReadout(); this.markBars(); } });
    // Die Achsenwerte stehen rechts in einer eigenen Spalte, damit kein Balken sie verdeckt.
    n.inner = el('div', 'lv-inner');
    n.inner.append(svg, n.bars, n.guide, n.dot);
    plot.append(n.grid, n.inner);
    n.inner.addEventListener('pointermove', e => this.track(e));
    n.inner.addEventListener('pointerdown', e => this.track(e));
    plot.addEventListener('pointerleave', () => { if (this.range === 'live' && this.hover !== undefined) { this.hover = undefined; this.renderReadout(); this.placeGuide(); } });
    n.axis = el('div', 'lv-axis');
    n.foot = el('div', 'lv-foot');
    chart.append(n.readout, plot, n.axis);
    card.append(head, devices, hero, n.phases, tabs, chart, n.foot);
  }

  private pick(i: number) {
    if (i === this.sel) return;
    this.sel = i; this.picked = undefined; this.hover = undefined;
    this.save();
    this.update();
  }
  private setRange(r: LiveRange) {
    if (r === this.range) return;
    this.range = r; this.picked = undefined; this.hover = undefined;
    this.save();
    this.update();
  }
  private save() { savePrefs(PREFS, { device: this.device.power, range: this.range }); }

  /** Neue Messwerte aller Geräte mitschreiben, damit der Wechsel zwischen ihnen sofort eine Kurve zeigt. */
  private record() {
    const now = Date.now();
    this.config.devices.forEach((d, i) => {
      const e = this.e(d.power);
      const stamp = e?.last_updated || e?.last_changed;
      if (!e || stamp === this.seen[i]) return;
      this.seen[i] = stamp;
      const w = num(e.state);
      if (w === undefined) return;
      const t = Math.min(now, Date.parse(stamp || '') || now);
      pushSample(this.samples[i], { t, w }, this.keep() + 60000);
    });
  }

  private async loadHistory(i: number) {
    if (this.historyAsked.has(i) || !this.data?.callWS) return;
    this.historyAsked.add(i);
    const id = this.config.devices[i].power;
    try {
      const res = await this.data.callWS({ type: 'history/history_during_period', start_time: new Date(Date.now() - this.keep()).toISOString(), entity_ids: [id], minimal_response: true, no_attributes: true, significant_changes_only: false });
      const past = samplesFrom(res?.[id]);
      const live = this.samples[i];
      const first = live[0]?.t ?? Infinity;
      this.samples[i] = [...past.filter(s => s.t < first), ...live];
    } catch { /* ohne Verlauf beginnt die Kurve eben jetzt */ }
    this.drawnAt = 0;
    this.update();
  }

  private key(i: number, r: LiveRange) { return `${i}:${r}`; }
  private async loadStats(i: number, r: Exclude<LiveRange, 'live'>) {
    const d = this.config.devices[i];
    const key = this.key(i, r);
    if (!d.energy || !this.data?.callWS || this.loading.has(key)) return;
    this.loading.add(key);
    const now = Date.now();
    const w = windowOf(r, now);
    const pad = w.period === 'hour' ? 0 : w.period === 'day' ? 12 * 3600000 : 15 * 864e5;
    try {
      const res = await this.data.callWS({ type: 'recorder/statistics_during_period', start_time: new Date(w.from - pad).toISOString(), end_time: new Date(now).toISOString(), statistic_ids: [d.energy], period: w.period, types: ['change'], units: { energy: 'kWh' } });
      this.cache.set(key, { at: Date.now(), day: dayStart(now), period: w.period, slots: bucket(res?.[d.energy], w.period, w.starts, now) });
    } catch {
      this.cache.set(key, { at: Date.now(), day: dayStart(now), period: w.period, slots: w.starts.map(start => ({ start, partial: false })), failed: true });
    }
    this.loading.delete(key);
    this.update();
  }
  /** Die Balken für Gerät und Zeitraum, aus dem Speicher; lädt nach, wenn sie fehlen oder alt sind. */
  private slots(i: number, r: Exclude<LiveRange, 'live'>): { slots: Slot[]; period: Period; failed?: boolean } | undefined {
    const c = this.cache.get(this.key(i, r));
    const now = Date.now();
    const w = windowOf(r, now);
    if (!c || now - c.at > STALE[w.period] || c.day !== dayStart(now) || c.slots[c.slots.length - 1]?.start !== w.starts[w.starts.length - 1]) void this.loadStats(i, r);
    if (!c) return undefined;
    return { slots: fillCurrent(c.slots, c.period, this.n(this.config.devices[i].today), now), period: c.period, failed: c.failed };
  }
  /** Heute bis jetzt: Tageszähler, sonst die fertigen Stunden aus dem 24-h-Verlauf. */
  private todayKwh(i: number) {
    const live = this.n(this.config.devices[i].today);
    if (live !== undefined) return live;
    const c = this.slots(i, 'day');
    if (!c) return undefined;
    const today = dayStart(Date.now());
    const hours = c.slots.filter(s => s.start >= today && s.value !== undefined);
    return hours.length ? hours.reduce((a, s) => a + s.value!, 0) : undefined;
  }

  update() {
    if (!this.card || !this.data) return;
    const n = this.n$, c = this.config, d = this.device;
    const online = connected(this.data);
    this.record();
    if (!this.historyAsked.has(this.sel)) void this.loadHistory(this.sel);
    setStyleProp(this.card, '--c', d.color!);

    const e = this.e(d.power);
    const w = valid(e?.state) ? num(e!.state) : undefined;
    const lastAt = this.samples[this.sel][this.samples[this.sel].length - 1]?.t;
    setText(n.status, `${d.name} · ${lastAt === undefined ? 'wartet auf Messwerte' : this.ago(lastAt)}`);
    setText(n.chip, !online ? 'Getrennt' : w === undefined ? 'Keine Daten' : 'Live');
    n.chip.classList.toggle('on', online && w !== undefined);

    this.chips.forEach((ch, i) => {
      const on = i === this.sel;
      ch.btn.classList.toggle('sel', on);
      setAttr(ch.btn, 'aria-pressed', String(on));
      const v = num(this.e(c.devices[i].power)?.state);
      setText(ch.val, powerText(v));
    });

    if (w === undefined) { setText(n.value, '—'); setText(n.unit, ''); }
    else if (Math.abs(w) >= 1000) { setText(n.value, de(w / 1000, 2)); setText(n.unit, 'kW'); }
    else { setText(n.value, de(Math.round(w), 0)); setText(n.unit, 'W'); }
    const today = this.todayKwh(this.sel), price = this.price();
    setText(n.todayVal, energyText(today));
    setText(n.todayCost, today !== undefined && price !== undefined ? euro(today * price) : '');

    const ph = d.phases || [];
    setChildren(n.phases, `${this.sel}:${ph.map(p => p.power).join()}`, () => {
      this.phases = ph.map(p => {
        const row = el('button', 'lv-phase') as HTMLButtonElement; row.type = 'button';
        row.addEventListener('click', () => moreInfo(this, p.power));
        const top = el('span', 'lv-ptop');
        const val = el('span', 'lv-pval');
        top.append(el('span', 'lv-pname', p.name), val);
        const track = el('span', 'lv-ptrack'); const bar = el('i', 'lv-pbar'); track.append(bar);
        row.append(top, track);
        return { row, val, bar };
      });
      return this.phases.map(p => p.row);
    });
    n.phases.hidden = !ph.length;
    const pv = ph.map(p => num(this.e(p.power)?.state));
    const pmax = Math.max(1, ...pv.map(v => Math.abs(v ?? 0)));
    this.phases.forEach((p, i) => { setText(p.val, powerText(pv[i])); setStyleProp(p.bar, '--w', `${Math.round(Math.abs(pv[i] ?? 0) / pmax * 100)}%`); });

    for (const t of this.tabs) {
      const on = t.range === this.range;
      t.btn.classList.toggle('sel', on);
      setAttr(t.btn, 'aria-pressed', String(on));
      t.btn.disabled = t.range !== 'live' && !d.energy;
    }
    if (this.range !== 'live' && !d.energy) this.range = 'live';
    this.card.dataset.range = this.range;
    this.draw();
  }

  /** Die Grafik: Live-Kurve oder Balken. `tick`: nur weil Zeit vergangen ist. */
  private draw() {
    if (!this.card) return;
    const n = this.n$;
    const live = this.range === 'live';
    this.svg!.style.display = live ? '' : 'none';
    n.dot.hidden = !live;
    n.bars.hidden = live;
    if (live) {
      // höchstens jede Sekunde neu zeichnen: der Zähler meldet teils mehrmals pro Sekunde
      const now = Date.now();
      if (now - this.drawnAt < 1000) return;
      this.drawnAt = now;
      this.drawLive(now);
    } else {
      n.guide.hidden = true;
      this.drawBars();
    }
    this.renderReadout();
  }

  private drawLive(now: number) {
    const n = this.n$, keep = this.keep();
    const from = now - keep;
    const vals = this.liveValues = resample(this.samples[this.sel], from, now, LIVE_BUCKETS);
    const known = vals.filter((v): v is number => v !== undefined);
    const peak = known.length ? Math.max(...known) : 0;
    const max = this.liveMax = niceMax(Math.max(peak * 1.08, 50));
    const y = (v: number) => (100 - Math.max(0, Math.min(1, v / max)) * 100).toFixed(2);
    let line = '', area = '', open = -1;
    const close = (end: number) => { if (open >= 0) area += `L${end},100L${open},100Z`; open = -1; };
    vals.forEach((v, i) => {
      if (v === undefined) { close(i); return; }
      const x0 = i, x1 = i + 1, yy = y(v);
      if (open < 0) { line += `M${x0},${yy}`; area += `M${x0},100L${x0},${yy}`; open = x0; }
      else { line += `L${x0},${yy}`; area += `L${x0},${yy}`; }
      line += `L${x1},${yy}`; area += `L${x1},${yy}`;
    });
    close(vals.length);
    this.svg!.setAttribute('viewBox', `0 0 ${LIVE_BUCKETS} 100`);
    this.line!.setAttribute('d', line);
    this.area!.setAttribute('d', area);
    const last = [...vals].reverse().find(v => v !== undefined);
    n.dot.hidden = last === undefined;
    if (last !== undefined) setStyleProp(n.dot, '--y', `${y(last)}%`);
    setText(n.gridTop, axisPower(max)); setText(n.gridMid, axisPower(max / 2));
    const m = Math.round(keep / 60000);
    const labels = [`vor ${m} min`, `${Math.round(m * 2 / 3)}`, `${Math.round(m / 3)}`, 'jetzt'];
    setChildren(n.axis, `live:${m}`, () => labels.map(t => el('span', '', t)));
    n.axis.className = 'lv-axis spread';
    const avg = known.length ? known.reduce((a, b) => a + b, 0) / known.length : undefined;
    const kwh = avg !== undefined ? avg * (known.length / LIVE_BUCKETS) * keep / 3600000 / 1000 : undefined;
    setText(n.foot, known.length ? `Spitze ${powerText(peak)} · Ø ${powerText(avg)} · ${energyText(kwh)} in ${m} Minuten` : 'Sammle Messwerte …');
    this.placeGuide();
  }

  private drawBars() {
    const n = this.n$, r = this.range as Exclude<LiveRange, 'live'>;
    const data = this.slots(this.sel, r);
    const w = windowOf(r, Date.now());
    const slots = data?.slots || w.starts.map(start => ({ start, partial: false } as Slot));
    const vals = slots.map(s => s.value ?? 0);
    const max = niceMax(Math.max(...vals, 0.1) * 1.05);
    setText(n.gridTop, axisEnergy(max)); setText(n.gridMid, axisEnergy(max / 2));
    if (n.bars.children.length !== slots.length || n.bars.dataset.r !== r) {
      n.bars.dataset.r = r;
      this.bars = slots.map((_, i) => {
        const btn = el('button', 'lv-bar') as HTMLButtonElement; btn.type = 'button';
        const fill = el('i', 'lv-fill'); btn.append(fill);
        btn.addEventListener('click', () => { this.picked = this.picked === i ? undefined : i; this.renderReadout(); this.markBars(); });
        btn.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { this.hover = i; this.renderReadout(); this.markBars(); } });
        return { btn, fill };
      });
      n.bars.replaceChildren(...this.bars.map(b => b.btn));
    }
    setStyleProp(n.bars, '--n', String(slots.length));
    setStyleProp(n.axis, '--n', String(slots.length));
    slots.forEach((s, i) => {
      const b = this.bars[i];
      setStyleProp(b.fill, '--h', `${s.value === undefined ? 0 : Math.max(1.5, s.value / max * 100)}%`);
      b.btn.classList.toggle('partial', s.partial);
      b.btn.classList.toggle('empty', s.value === undefined);
      setAttr(b.btn, 'aria-label', `${this.slotName(s, data?.period || w.period)}: ${energyText(s.value)}`);
    });
    this.markBars();
    const labels = slots.map((s, i) => this.axisLabel(s.start, i, slots.length, r));
    setChildren(n.axis, `${r}:${labels.join('|')}`, () => labels.map(t => el('span', '', t)));
    n.axis.className = 'lv-axis cols';
    const have = slots.filter(s => s.value !== undefined);
    const sum = have.reduce((a, s) => a + s.value!, 0);
    const price = this.price();
    const per = r === 'day' ? 'Stunde' : r === 'year' ? 'Monat' : 'Tag';
    const done = have.filter(s => !s.partial);
    const avg = done.length ? done.reduce((a, s) => a + s.value!, 0) / done.length : undefined;
    setText(n.foot, !data ? 'Lädt …' : data.failed ? 'Verlauf gerade nicht abrufbar.' : !have.length ? 'Für diesen Zeitraum gibt es noch keine Messwerte.' :
      `Summe ${energyText(sum)}${price !== undefined ? ` · ${euro(sum * price)}` : ''}${avg !== undefined ? ` · Ø ${energyText(avg)} pro ${per}` : ''}`);
  }
  private markBars() {
    const at = this.hover ?? this.picked;
    this.bars.forEach((b, i) => { b.btn.classList.toggle('sel', at === i); setAttr(b.btn, 'aria-pressed', String(this.picked === i)); });
    this.n$.bars.classList.toggle('focus', at !== undefined);
  }
  private axisLabel(t: number, i: number, count: number, r: LiveRange) {
    const d = new Date(t), last = i === count - 1;
    if (r === 'day') return last ? 'jetzt' : i % 4 === 0 ? hh(t) : '';
    if (r === 'week') return last ? 'Heute' : WD[d.getDay()];
    if (r === 'month') return last ? 'Heute' : (count - 1 - i) % 7 === 0 ? `${d.getDate()}.` : '';
    return MON[d.getMonth()];
  }
  private slotName(s: Slot, p: Period) {
    const d = new Date(s.start);
    if (p === 'hour') return s.partial ? `Seit ${hh(s.start)}:00 Uhr` : `${hh(s.start)}–${hh(s.start + 3600000)} Uhr${dayStart(s.start) !== dayStart(Date.now()) ? ' (gestern)' : ''}`;
    if (p === 'day') return s.partial ? 'Heute bis jetzt' : `${WD[d.getDay()]}, ${d.getDate()}. ${MON[d.getMonth()]}`;
    return `${MON[d.getMonth()]} ${d.getFullYear()}${s.partial ? ' bis jetzt' : ''}`;
  }

  private renderReadout() {
    const n = this.n$;
    if (this.range === 'live') {
      const i = this.hover;
      const v = i === undefined ? undefined : this.liveValues[i];
      if (i !== undefined && v !== undefined) {
        const t = Date.now() - this.keep() + (i + 0.5) * this.keep() / LIVE_BUCKETS;
        setText(n.readout, `${clock(t)} Uhr · ${powerText(v)}`);
      } else setText(n.readout, `Letzte ${Math.round(this.keep() / 60000)} Minuten · Leistung`);
      return;
    }
    const r = this.range as Exclude<LiveRange, 'live'>;
    const at = this.hover ?? this.picked;
    const data = this.cache.has(this.key(this.sel, r)) ? this.slots(this.sel, r) : undefined;
    const s = at !== undefined ? data?.slots[at] : undefined;
    if (s && data) {
      const price = this.price();
      setText(n.readout, `${this.slotName(s, data.period)} · ${energyText(s.value)}${s.value !== undefined && price !== undefined ? ` · ${euro(s.value * price)}` : ''}`);
      return;
    }
    setText(n.readout, { day: 'Letzte 24 Stunden · kWh pro Stunde', week: 'Letzte 7 Tage · kWh pro Tag', month: 'Letzte 30 Tage · kWh pro Tag', year: 'Letzte 12 Monate · kWh pro Monat' }[r]);
  }

  /** Finger oder Maus über der Live-Kurve: Wert zu dieser Zeit. */
  private track(e: PointerEvent) {
    if (this.range !== 'live') return;
    const box = this.n$.inner.getBoundingClientRect();
    if (!box.width) return;
    const i = Math.max(0, Math.min(LIVE_BUCKETS - 1, Math.floor((e.clientX - box.left) / box.width * LIVE_BUCKETS)));
    if (i === this.hover) return;
    this.hover = i;
    this.renderReadout();
    this.placeGuide();
  }
  private placeGuide() {
    const g = this.n$.guide, i = this.hover;
    const v = i === undefined ? undefined : this.liveValues[i];
    g.hidden = this.range !== 'live' || v === undefined;
    if (i === undefined || v === undefined) return;
    setStyleProp(g, '--x', `${((i + 0.5) / LIVE_BUCKETS * 100).toFixed(2)}%`);
    setStyleProp(g, '--y', `${(100 - Math.min(1, v / this.liveMax) * 100).toFixed(2)}%`);
  }
}
