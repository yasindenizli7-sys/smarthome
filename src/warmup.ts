import { el, icon, moreInfo, setText, setAttr, setStyleProp, loadPrefs, savePrefs } from './types';
import { ExtraCard } from './extras';
import { samplesFrom, pushSample, resample, type Sample } from './strom-live-data';
import { HOUR, KEEP, WINDOWS, valueAt, riseIn, riseStart, ratePerHour, etaMinutes, trendOf, TREND, signed, degree, duration, clock, pace, sharedScale, lastHeatUp, airings, airingNow, type Trend, type Airing } from './warmup-data';

/* Flatwhite DE: „Aufheizen“ – wie schnell jeder Raum warm wird: Anstieg der letzten Stunde, Verlauf, geschätzte Zeit bis zum Ziel,
   Lüften (schneller Temperatursturz) und ein Rückblick auf das letzte Aufheizen. */

export interface WarmupRoom {
  name: string;
  icon?: string;
  /** sensor: Raumtemperatur (für den Verlauf nötig) */
  temperature?: string;
  /** climate: liefert das Ziel; ohne eigenen Sensor auch die Ist-Temperatur (dann ohne Verlauf von vorher) */
  climate?: string;
  /** sensor: Ventilöffnung in % */
  valve?: string;
}
export interface WarmupConfig {
  title?: string;
  icon?: string;
  rooms: WarmupRoom[];
  /** Zeitfenster der Kurve beim ersten Öffnen: 1, 3, 6, 12 oder 24 Stunden (Standard 3) */
  hours?: number;
  /** Heizzeit der Therme (binary_sensor): bei „off“ steht im Kopf, dass sie Pause hat */
  schedule?: string;
  /** Raum-Soll der Therme (z. B. input_number): Ziele darüber erreicht kein Raum zuverlässig, die Zielzeit rechnet bis dahin */
  cap?: string;
}

const num = (v: unknown) => v !== null && v !== undefined && v !== '' && Number.isFinite(Number(v)) ? Number(v) : undefined;
const POINTS = 96;
const RELOAD_MS = 30 * 60000;
const PREFS = 'flatwhite-warmup';
const NS = 'http://www.w3.org/2000/svg';
const trimDeg = (v: number) => `${v.toLocaleString('de-DE', { maximumFractionDigits: 1 })}°`;

type Row = {
  room: WarmupRoom; btn: HTMLButtonElement; now: HTMLElement; trend: HTMLElement; rise: HTMLElement; goal: HTMLElement;
  plot: HTMLElement; line: SVGPathElement; area: SVGPathElement; head: HTMLElement; guide: HTMLElement; target: HTMLElement; targetLabel: HTMLElement;
  top: HTMLElement; bottom: HTMLElement; start: HTMLElement; foot: HTMLElement; airs: HTMLElement; recap: HTMLElement;
};
/** Tag vor der Uhrzeit, wenn es nicht heute war: „gestern 21:40“. */
const when = (t: number, now: number) => new Date(t).toDateString() === new Date(now).toDateString() ? clock(t) : `gestern ${clock(t)}`;

export class FlatwhiteWarmupCard extends ExtraCard<WarmupConfig> {
  private rows: Row[] = [];
  private samples: Sample[][] = [];
  private seen: (string | undefined)[] = [];
  private hours = 3;
  private loadedAt = 0;
  private loading = false;
  private failed = false;
  private hover?: { i: number; frac: number };
  private timer?: ReturnType<typeof setInterval>;
  private status?: HTMLElement;
  private tabs: { h: number; btn: HTMLButtonElement }[] = [];
  getCardSize() { return 3 + this.config.rooms.length * 2; }

  setConfig(config: WarmupConfig) {
    if (!config?.rooms?.length || config.rooms.some(r => !r?.temperature && !r?.climate)) throw new Error('Bitte Räume mit Temperatur-Sensor angeben (rooms: - name, temperature, climate).');
    this.config = { ...config };
    const saved = Number(loadPrefs(PREFS).hours);
    this.hours = WINDOWS.some(([h]) => h === saved) ? saved : WINDOWS.some(([h]) => h === config.hours) ? config.hours! : 3;
    this.samples = this.config.rooms.map(() => []);
    this.seen = [];
    this.loadedAt = 0;
    this.build();
    this.update();
  }
  connectedCallback() {
    // Die Zeit läuft weiter, auch wenn kein Thermostat etwas meldet: jede Minute neu zeichnen.
    if (!this.timer) this.timer = setInterval(() => this.update(), 60000);
  }
  disconnectedCallback() { if (this.timer) clearInterval(this.timer); this.timer = undefined; }

  private build() {
    const c = this.config, card = this.frame('warmup');
    const head = el('header');
    const glyph = el('div', 'badge'); glyph.append(icon(c.icon || 'mdi:thermometer-chevron-up'));
    const titles = el('div', 'titles');
    titles.append(el('h2', 'title', c.title || 'Aufheizen'));
    this.status = el('p', 'status'); titles.append(this.status);
    head.append(glyph, titles);

    const tabs = el('div', 'lv-tabs wu-tabs');
    tabs.setAttribute('role', 'group');
    tabs.setAttribute('aria-label', 'Zeitraum der Kurve');
    this.tabs = WINDOWS.map(([h, label]) => {
      const btn = el('button', 'lv-tab', label) as HTMLButtonElement; btn.type = 'button';
      btn.addEventListener('click', () => { if (this.hours === h) return; this.hours = h; savePrefs(PREFS, { hours: String(h) }); this.update(); });
      tabs.append(btn);
      return { h, btn };
    });

    const list = el('div', 'wu-list');
    this.rows = c.rooms.map((room, i) => {
      const btn = el('button', 'wu') as HTMLButtonElement; btn.type = 'button';
      btn.addEventListener('click', () => moreInfo(this, room.temperature || room.climate || ''));
      const ic = el('div', 'bal-icon'); ic.append(icon(room.icon || 'mdi:thermometer'));
      const info = el('div', 'wu-info');
      const top = el('div', 'bal-top');
      const now = el('span', 'bal-now');
      top.append(el('span', 'bal-name', room.name), now);
      const mid = el('div', 'wu-mid');
      const pill = el('span', 'bal-verdict'); const trend = el('span');
      pill.append(el('i', 'bal-dot'), trend);
      const rise = el('span', 'wu-rise');
      const goal = el('span', 'bal-goal');
      mid.append(pill, rise, goal);

      const chart = el('div', 'wu-chart');
      const plot = el('div', 'wu-plot');
      plot.setAttribute('aria-hidden', 'true');
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('class', 'wu-svg');
      svg.setAttribute('viewBox', `0 0 ${POINTS} 100`);
      svg.setAttribute('preserveAspectRatio', 'none');
      const defs = document.createElementNS(NS, 'defs');
      const grad = document.createElementNS(NS, 'linearGradient');
      grad.setAttribute('id', `wu-fade-${i}`); grad.setAttribute('x1', '0'); grad.setAttribute('y1', '0'); grad.setAttribute('x2', '0'); grad.setAttribute('y2', '1');
      for (const [o, a] of [['0', '.28'], ['1', '0']]) { const s = document.createElementNS(NS, 'stop'); s.setAttribute('offset', o); s.setAttribute('stop-color', 'currentColor'); s.setAttribute('stop-opacity', a); grad.append(s); }
      defs.append(grad);
      const area = document.createElementNS(NS, 'path'); area.setAttribute('class', 'wu-area'); area.setAttribute('fill', `url(#wu-fade-${i})`);
      const line = document.createElementNS(NS, 'path'); line.setAttribute('class', 'wu-line');
      svg.append(defs, area, line);
      const target = el('i', 'wu-target'); const targetLabel = el('span', 'wu-target-label'); target.append(targetLabel);
      const headDot = el('i', 'wu-head'); const guide = el('i', 'wu-guide');
      // Lüften: helle Bänder, wo die Temperatur gestürzt ist
      const airs = el('div', 'wu-airs');
      plot.append(airs, target, svg, guide, headDot);
      const scale = el('div', 'wu-scale'); const sTop = el('span'); const sBottom = el('span'); scale.append(sTop, sBottom);
      const axis = el('div', 'wu-axis'); const start = el('span'); axis.append(start, el('span', '', 'jetzt'));
      chart.append(plot, scale, axis);
      const track = (e: PointerEvent) => {
        const r = plot.getBoundingClientRect();
        if (!r.width) return;
        this.hover = { i, frac: Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) };
        this.update();
      };
      plot.addEventListener('pointermove', track);
      plot.addEventListener('pointerdown', track);
      plot.addEventListener('pointerleave', () => { if (this.hover?.i === i) { this.hover = undefined; this.update(); } });
      // Auf die Kurve tippen zeigt den Wert, öffnet aber nicht die Details
      plot.addEventListener('click', e => e.stopPropagation());

      const foot = el('p', 'wu-foot');
      const recap = el('p', 'wu-recap');
      info.append(top, mid, chart, foot, recap);
      btn.append(ic, info);
      list.append(btn);
      return { room, btn, now, trend, rise, goal, plot, line, area, head: headDot, guide, target, targetLabel, top: sTop, bottom: sBottom, start, foot, airs, recap };
    });
    const note = el('p', 'bal-hint wu-note', 'Anstieg = Temperatur jetzt minus vor einer Stunde. Die Zielzeit gilt bei gleichem Tempo; kurz vor dem Ziel wird es meist langsamer. Fällt es in einer halben Stunde um ein Grad oder mehr, war meist ein Fenster offen (helles Band in der Kurve).');
    card.append(head, tabs, list, note);
  }

  /** Neue Messwerte mitschreiben, damit die Kurve ohne neues Laden weiterläuft. */
  private record() {
    const now = Date.now();
    this.config.rooms.forEach((r, i) => {
      const e = this.e(r.temperature) ?? this.e(r.climate);
      const stamp = e?.last_updated || e?.last_changed;
      if (!e || stamp === this.seen[i]) return;
      this.seen[i] = stamp;
      const v = e.entity_id.startsWith('climate.') ? num(e.attributes.current_temperature) : num(e.state);
      if (v === undefined) return;
      pushSample(this.samples[i], { t: Math.min(now, Date.parse(stamp || '') || now), w: v }, KEEP);
    });
  }

  private async load() {
    if (this.loading || !this.data?.callWS) return;
    const ids = [...new Set(this.config.rooms.map(r => r.temperature).filter((x): x is string => !!x))];
    this.loadedAt = Date.now();
    if (!ids.length) return;
    this.loading = true;
    try {
      const res = await this.data.callWS({ type: 'history/history_during_period', start_time: new Date(Date.now() - KEEP).toISOString(), entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false });
      this.config.rooms.forEach((r, i) => {
        if (!r.temperature) return;
        const past = samplesFrom(res?.[r.temperature]);
        const last = past[past.length - 1]?.t ?? -Infinity;
        this.samples[i] = [...past, ...this.samples[i].filter(s => s.t > last)];
      });
      this.failed = false;
    } catch { this.failed = true; }
    this.loading = false;
    this.update();
  }

  update() {
    if (!this.card || !this.data) return;
    this.record();
    const now = Date.now();
    if (now - this.loadedAt > RELOAD_MS) void this.load();
    for (const t of this.tabs) { const on = t.h === this.hours; t.btn.classList.toggle('sel', on); setAttr(t.btn, 'aria-pressed', String(on)); }
    const from = now - this.hours * HOUR;

    const facts = this.rows.map((r, i) => {
      const s = this.samples[i];
      const c = this.e(r.room.climate);
      const cur = valueAt(s, now) ?? (r.room.temperature ? this.n(r.room.temperature) : num(c?.attributes.current_temperature));
      const want = num(c?.attributes.temperature);
      const cap = this.config.cap ? this.n(this.config.cap) : undefined;
      const goal = want !== undefined && cap !== undefined ? Math.min(want, cap) : want;
      const rise = riseIn(s, now, HOUR);
      const airs = airings(s, now - KEEP, now);
      const airing = airingNow(airs, cur, now);
      const trend: Trend = trendOf(cur, goal, rise, !!airing);
      const values = resample(s, from, now, POINTS);
      return { r, s, cur, goal, want, rise, trend, airs, airing, values, known: values.filter((v): v is number => v !== undefined) };
    });
    const scales = sharedScale(facts.map(f => ({ values: f.cur === undefined ? f.known : [...f.known, f.cur], goal: f.goal })));

    facts.forEach((f, i) => {
      const { r, s, cur, goal, want, rise, trend, airing } = f;
      const capped = want !== undefined && goal !== undefined && want > goal + 0.05;
      r.btn.dataset.t = trend;
      setText(r.now, degree(cur));
      setText(r.trend, TREND[trend]);
      setText(r.rise, rise === undefined ? (this.loadedAt && !this.loading ? 'noch kein Verlauf' : '') : `${signed(rise)} in 1 h`);
      setText(r.goal, want === undefined ? '' : `Ziel ${degree(want)}`);
      setAttr(r.btn, 'aria-label', `${r.room.name}: ${degree(cur)}, ${rise === undefined ? '' : `${signed(rise)} in der letzten Stunde, `}${want === undefined ? '' : `Ziel ${degree(want)}${capped ? `, die Therme liefert bis ${degree(goal)}` : ''}, `}${TREND[trend]}`);

      /* Kurve */
      const sc = scales[i];
      const y = (v: number) => sc ? 100 - (v - sc.bottom) / (sc.top - sc.bottom) * 100 : 50;
      let line = '', area = '', open = -1;
      f.values.forEach((v, k) => {
        if (v === undefined) { if (open >= 0) { area += `L${k - 0.5},100L${open},100Z`; open = -1; } return; }
        const x = k + 0.5, yy = y(v).toFixed(2);
        if (open < 0) { line += `M${x},${yy}`; area += `M${x},100L${x},${yy}`; open = x; }
        else { line += `L${x},${yy}`; area += `L${x},${yy}`; }
      });
      if (open >= 0) area += `L${POINTS - 0.5},100L${open},100Z`;
      r.line.setAttribute('d', line);
      r.area.setAttribute('d', area);
      const last = [...f.values].reverse().find(v => v !== undefined);
      r.head.hidden = last === undefined;
      if (last !== undefined) setStyleProp(r.head, '--y', `${y(last).toFixed(1)}%`);
      const showGoal = !!sc && goal !== undefined && goal >= sc.bottom && goal <= sc.top;
      r.target.hidden = !showGoal;
      if (showGoal) { setStyleProp(r.target, '--y', `${y(goal!).toFixed(1)}%`); setText(r.targetLabel, 'Ziel'); }
      setText(r.top, sc ? trimDeg(sc.top - 0.5) : '');
      setText(r.bottom, sc ? trimDeg(sc.bottom) : '');
      setText(r.start, clock(from));
      this.drawAirings(r.airs, f.airs, from, now);

      /* Zeile darunter: seit wann, bis wann – oder der Wert unter dem Finger */
      const h = this.hover?.i === i ? this.hover : undefined;
      r.guide.hidden = !h;
      if (h) {
        setStyleProp(r.guide, '--x', `${(h.frac * 100).toFixed(1)}%`);
        const t = from + h.frac * (now - from);
        const aired = f.airs.some(a => t >= a.start && t <= a.end + 10 * 60000);
        setText(r.foot, `${clock(t)} Uhr · ${degree(valueAt(s, t))}${aired ? ' · gelüftet' : ''}`);
        r.foot.classList.add('reading');
        return;
      }
      r.foot.classList.remove('reading');
      const back = lastHeatUp(s, now);
      setText(r.recap, back ? `Zuletzt aufgeheizt ${when(back.start, now)}–${clock(back.end)}: ${degree(back.from)} → ${degree(back.to)}, Ø ${pace(back.perHour)}` : '');
      r.recap.hidden = !back;
      const parts: string[] = [];
      if (airing && cur !== undefined) {
        parts.push(`${signed(cur - airing.peak)} seit ${clock(airing.start)}`);
        parts.push('Thermostat schließt dann das Ventil');
        setText(r.foot, parts.join(' · '));
        return;
      }
      const start = cur !== undefined ? riseStart(s, now) : undefined;
      if (start && cur !== undefined && cur - start.w >= 0.3 && now - start.t >= 10 * 60000) parts.push(`seit ${clock(start.t)} ${signed(cur - start.w)}`);
      const eta = trend === 'rising' ? etaMinutes(cur, goal, ratePerHour(s, now)) : undefined;
      if (eta !== undefined) parts.push(`${capped ? `${degree(goal)} (Therme-Soll)` : 'Ziel'} ~${clock(now + eta * 60000)} (in ${duration(eta)})`);
      else if (trend === 'rising' && goal !== undefined && cur !== undefined && goal - cur > 0.15) parts.push('Zielzeit noch offen');
      const valve = this.n(r.room.valve);
      if (valve !== undefined) parts.push(`Ventil ${Math.round(valve)} %`);
      setText(r.foot, parts.join(' · '));
    });

    const paused = !!this.config.schedule && this.e(this.config.schedule)?.state === 'off';
    const rising = facts.filter(f => f.trend === 'rising' && f.rise !== undefined).sort((a, b) => b.rise! - a.rise!);
    const airing = facts.filter(f => f.trend === 'airing');
    let status: string;
    if (airing.length) status = `${airing.map(f => f.r.room.name).join(' · ')}: Fenster offen? Die Temperatur fällt schnell`;
    else if (this.failed && facts.every(f => f.rise === undefined)) status = 'Verlauf nicht erreichbar · zeigt ab jetzt';
    else if (!this.loadedAt || (this.loading && facts.every(f => !f.s.length))) status = 'Lade Verlauf …';
    else if (rising.length) status = `${rising.map(f => `${f.r.room.name} ${signed(f.rise)}`).join(' · ')} in der letzten Stunde`;
    else if (facts.every(f => f.trend === 'reached')) status = 'Alle Räume sind am Ziel';
    else if (paused) status = 'Heizpause der Therme · die Räume kühlen langsam ab';
    else status = 'Gerade heizt kein Raum spürbar auf';
    setText(this.status!, status);
    this.card.dataset.state = airing.length ? 'airing' : rising.length ? 'rising' : paused ? 'pause' : 'calm';
  }

  /** Helle Bänder in der Kurve, wo gelüftet wurde; nur die im sichtbaren Zeitraum. */
  private drawAirings(box: HTMLElement, list: Airing[], from: number, now: number) {
    const span = now - from;
    const shown = list.filter(a => a.end >= from && a.start <= now);
    while (box.children.length > shown.length) box.lastElementChild!.remove();
    shown.forEach((a, k) => {
      let band = box.children[k] as HTMLElement | undefined;
      if (!band) { band = el('i', 'wu-air'); box.append(band); }
      const l = Math.max(0, (a.start - from) / span), rr = Math.min(1, (a.end - from) / span);
      setStyleProp(band, '--l', `${(l * 100).toFixed(2)}%`);
      setStyleProp(band, '--w', `${(Math.max(0.012, rr - l) * 100).toFixed(2)}%`);
    });
  }
}
