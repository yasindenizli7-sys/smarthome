import { el, icon, moreInfo, connected, setText, setChildren, type Hass } from './types';
import { ExtraCard } from './extras';
import { parseEvents, today, upcoming, dayLabel, dayDistance, timeText, timelineWindow, place, lanes, longDay, clock, shortDate, multiDay, dayOf, addDays, type AgendaEvent } from './agenda-data';

/* Flatwhite DE: „Termine“ – heute als Zeitleiste mit Jetzt-Marke, danach die nächsten Tage. Liest Home-Assistant-Kalender (z. B. iCloud über CalDAV). */

export interface AgendaCalendar { entity: string; name?: string; color?: string }
export interface AgendaConfig {
  title?: string;
  icon?: string;
  calendars: AgendaCalendar[];
  /** Wie viele Tage voraus (Standard 14) */
  days?: number;
  /** Höchstens so viele Termine in der Liste (Standard 6) */
  limit?: number;
  /** Knapp (Übersicht kompakt): ohne Tagesblatt und Zeitleiste; was heute noch kommt, steht oben in der Liste. */
  compact?: boolean;
}

const REFRESH = 5 * 60000;
type Loaded = { at: number; events: AgendaEvent[]; failed?: boolean };
const store = new Map<string, Loaded>();
const asking = new Map<string, Promise<Loaded>>();

/** Termine laden – einmal für alle, die dieselben Kalender zeigen (Karte und Kopfzeile), höchstens alle fünf Minuten. */
export function loadAgenda(hass: Hass | undefined, entities: string[], days: number, force = false): Promise<Loaded> | undefined {
  if (!hass?.callWS || !entities.length) return undefined;
  const key = `${entities.join(',')}|${days}`;
  const have = store.get(key);
  if (!force && have && Date.now() - have.at < (have.failed ? 60000 : REFRESH)) return Promise.resolve(have);
  const pending = asking.get(key);
  if (pending) return pending;
  const start = dayOf(Date.now());
  const job = hass.callWS({
    type: 'call_service', domain: 'calendar', service: 'get_events',
    service_data: { start_date_time: new Date(start).toISOString(), end_date_time: new Date(addDays(start, days + 1)).toISOString() },
    target: { entity_id: entities }, return_response: true,
  }).then(res => ({ at: Date.now(), events: parseEvents(res?.response ?? res, entities) }))
    .catch(() => ({ at: Date.now(), events: have?.events || [], failed: true }))
    .then(loaded => { store.set(key, loaded); asking.delete(key); return loaded; });
  asking.set(key, job);
  return job;
}
/** Was schon geladen ist, ohne neu zu fragen. */
export function cachedAgenda(entities: string[], days: number) { return store.get(`${entities.join(',')}|${days}`); }

/** Anzeigename: der eigene, sonst der aus HA ohne vorangestelltes „iCloud“ und mit großem Anfang. */
export function calendarName(hass: Hass | undefined, c: AgendaCalendar) {
  if (c.name) return c.name;
  const raw = String(hass?.states[c.entity]?.attributes.friendly_name || c.entity.split('.')[1].replace(/_/g, ' '));
  const name = raw.replace(/^i\s?cloud\s+/i, '').trim() || raw;
  return name.charAt(0).toUpperCase() + name.slice(1);
}

export class FlatwhiteAgendaCard extends ExtraCard<AgendaConfig> {
  private n$: Record<string, HTMLElement> = {};
  private loaded?: Loaded;
  private timer?: ReturnType<typeof setInterval>;
  private sig = '';
  getCardSize() { return 6; }

  setConfig(config: AgendaConfig) {
    if (!config?.calendars?.length || config.calendars.some(c => !c?.entity?.startsWith('calendar.'))) throw new Error('Bitte mindestens einen Kalender angeben (calendars: - entity: calendar.…).');
    this.config = { ...config, calendars: config.calendars.map(c => ({ ...c })) };
    this.loaded = cachedAgenda(this.ids(), this.days());
    this.sig = '';
    this.build();
    this.update();
  }
  connectedCallback() {
    if (!this.timer) this.timer = setInterval(() => { this.sig = ''; this.update(); }, 60000);
  }
  disconnectedCallback() { if (this.timer) clearInterval(this.timer); this.timer = undefined; }
  private ids() { return this.config.calendars.map(c => c.entity); }
  private days() { return Math.max(1, Math.min(60, Math.round(this.config.days || 14))); }

  private build() {
    const c = this.config, card = this.frame('agenda');
    const head = el('header');
    const glyph = el('div', 'badge'); glyph.append(icon(c.icon || 'mdi:calendar-month-outline'));
    const titles = el('div', 'titles');
    const name = el('button', 'title', c.title || 'Termine');
    name.addEventListener('click', () => moreInfo(this, c.calendars[0].entity));
    this.n$.status = el('p', 'status');
    titles.append(name, this.n$.status);
    this.n$.chip = el('span', 'chip');
    head.append(glyph, titles, this.n$.chip);

    const todayBox = el('section', 'ag-today');
    const date = el('div', 'ag-date');
    this.n$.num = el('span', 'ag-num');
    const words = el('div', 'ag-words');
    this.n$.weekday = el('span', 'ag-weekday'); this.n$.month = el('span', 'ag-month');
    words.append(this.n$.weekday, this.n$.month);
    date.append(this.n$.num, words);
    const right = el('div', 'ag-day');
    this.n$.allday = el('div', 'ag-allday');
    this.n$.track = el('div', 'ag-track');
    this.n$.track.setAttribute('role', 'img');
    this.n$.hours = el('div', 'ag-hours');
    right.append(this.n$.allday, this.n$.track, this.n$.hours);
    todayBox.append(date, right);

    this.n$.list = el('div', 'ag-list');
    this.n$.legend = el('div', 'ag-legend');
    if (c.compact) card.classList.add('ag-compact');
    card.append(head, todayBox, this.n$.list, this.n$.legend);
  }

  private color(i: number) { return this.config.calendars[i]?.color || `var(--cal-${i % 6})`; }
  private open(e: AgendaEvent) { moreInfo(this, this.config.calendars[e.cal]?.entity || this.config.calendars[0].entity); }

  update() {
    if (!this.card || !this.config) return;
    const ids = this.ids(), days = this.days();
    const job = connected(this.data) ? loadAgenda(this.data, ids, days) : undefined;
    if (job) job.then(l => { if (l !== this.loaded) { this.loaded = l; this.sig = ''; this.update(); } });
    const now = Date.now();
    const events = this.loaded?.events;
    const sig = `${Math.floor(now / 60000)}|${this.loaded?.at}|${this.card.classList.contains('dark')}|${ids.map(id => this.data?.states[id]?.attributes.friendly_name).join()}`;
    if (sig === this.sig) return;
    this.sig = sig;

    const day = dayOf(now), d = longDay(now);
    setText(this.n$.num, String(d.date));
    setText(this.n$.weekday, d.weekday);
    setText(this.n$.month, d.month);
    const todays = events ? today(events, now) : [];
    const ahead = events ? upcoming(events, now, days) : [];
    /* Knapp: was heute noch kommt (ganztägig, mehrtägig oder noch nicht vorbei), als „Heute“ oben in der Liste. */
    const left = this.config.compact ? todays.filter(e => e.allDay || multiDay(e) || e.end > now) : [];
    const coming = left.length ? [{ day, events: left }, ...ahead] : ahead;
    const count = ahead.reduce((s, g) => s + g.events.length, 0);
    setText(this.n$.status, !events ? (this.loaded?.failed ? 'Kalender nicht erreichbar' : 'Lädt Termine …')
      : [todays.length ? `Heute ${todays.length} ${todays.length === 1 ? 'Termin' : 'Termine'}` : 'Heute frei', count ? `${count} ${count === 1 ? 'Termin' : 'Termine'} in ${days} Tagen` : ''].filter(Boolean).join(' · '));
    /* Der Chip zeigt nur, was gerade läuft (z. B. „Jetzt · Zahnarzt“ als „Läuft“). */
    const running = todays.find(e => !e.allDay && !multiDay(e) && e.start <= now && e.end > now);
    setText(this.n$.chip, running ? `Läuft bis ${clock(running.end)}` : '');
    this.n$.chip.hidden = !running;

    /* Ganztägiges und Mehrtägiges als Pillen über der Zeitleiste. */
    const pills = todays.filter(e => e.allDay || multiDay(e));
    setChildren(this.n$.allday, JSON.stringify(pills.map(e => [e.cal, e.summary, e.start, e.end])), () => pills.map(e => {
      const b = el('button', 'ag-pill');
      b.style.setProperty('--c', this.color(e.cal));
      b.append(el('span', 'ag-pill-dot'), el('span', 'ag-pill-text', e.summary), el('span', 'ag-pill-time', timeText(e, day)));
      b.addEventListener('click', () => this.open(e));
      return b;
    }));
    this.n$.allday.hidden = !pills.length;

    const timed = todays.filter(e => !e.allDay && !multiDay(e));
    const w = timelineWindow(todays, day);
    const lane = lanes(timed);
    const laneCount = Math.max(1, ...lane.map(l => l + 1));
    this.n$.track.style.setProperty('--lanes', String(Math.min(3, laneCount)));
    this.n$.track.setAttribute('aria-label', timed.length ? `Heute: ${timed.map(e => `${timeText(e, day)} ${e.summary}`).join(', ')}` : 'Heute keine Termine mit Uhrzeit');
    const ticks: HTMLElement[] = [];
    for (let h = w.from; h <= w.to; h++) {
      const t = el('i', h % 3 === 0 ? 'ag-tick major' : 'ag-tick');
      t.style.left = `${(h - w.from) / (w.to - w.from) * 100}%`;
      ticks.push(t);
    }
    const blocks = timed.map((e, i) => {
      const p = place(e, w);
      const b = el('button', 'ag-block');
      b.style.left = `${p.left}%`; b.style.width = `${p.width}%`;
      b.style.setProperty('--lane', String(Math.min(2, lane[i])));
      b.style.setProperty('--c', this.color(e.cal));
      b.classList.toggle('past', e.end <= now);
      b.classList.toggle('current', e.start <= now && e.end > now);
      b.title = `${timeText(e, day)} · ${e.summary}`;
      b.append(el('span', 'ag-block-text', e.summary));
      b.addEventListener('click', () => this.open(e));
      return b;
    });
    const nowMark = el('i', 'ag-now');
    const inside = now >= w.start && now <= w.end;
    nowMark.hidden = !inside;
    if (inside) { nowMark.style.left = `${(now - w.start) / (w.end - w.start) * 100}%`; nowMark.dataset.time = clock(now); }
    const empty = timed.length ? [] : [el('span', 'ag-free', events ? (pills.length ? 'Keine Termine mit Uhrzeit' : 'Heute frei') : '')];
    this.n$.track.replaceChildren(...ticks, ...blocks, ...empty, nowMark);
    const labels: HTMLElement[] = [];
    for (let h = Math.ceil(w.from / 3) * 3; h <= w.to; h += 3) {
      const l = el('span', '', `${String(h % 24).padStart(2, '0')}`);
      l.style.left = `${(h - w.from) / (w.to - w.from) * 100}%`;
      labels.push(l);
    }
    this.n$.hours.replaceChildren(...labels);

    /* Die nächsten Tage. */
    const limit = Math.max(1, this.config.limit || 6);
    let shown = 0;
    const groups: HTMLElement[] = [];
    for (const g of coming) {
      if (shown >= limit) break;
      const block = el('div', 'ag-group');
      const label = el('div', 'ag-group-head');
      label.append(el('span', 'ag-group-day', dayLabel(g.day, now)), el('span', 'ag-group-dist', dayDistance(g.day, now)));
      block.append(label);
      for (const e of g.events) {
        if (shown >= limit) break;
        shown++;
        const row = el('button', 'ag-row');
        row.style.setProperty('--c', this.color(e.cal));
        /* Schon vor heute begonnen (z. B. Urlaub): „läuft“ statt der Anfangszeit von damals. */
        const since = e.start < day;
        const when = el('span', e.allDay || since ? 'ag-when word' : 'ag-when', since ? 'läuft' : e.allDay ? 'ganztägig' : clock(e.start));
        const text = el('span', 'ag-text');
        text.append(el('span', 'ag-sum', e.summary), el('span', 'ag-meta', [multiDay(e) ? `bis ${shortDate(e.allDay ? e.end - 86400000 : e.end)}` : !e.allDay && e.end > e.start ? `bis ${clock(e.end)}` : '', e.location || '', this.config.calendars.length > 1 ? calendarName(this.data, this.config.calendars[e.cal]) : ''].filter(Boolean).join(' · ')));
        row.append(el('span', 'ag-bar'), when, text);
        row.addEventListener('click', () => this.open(e));
        block.append(row);
      }
      groups.push(block);
    }
    if (events && !coming.length) {
      const none = el('div', 'ag-empty');
      none.append(icon('mdi:calendar-check-outline'), el('span', '', `Keine weiteren Termine in den nächsten ${days} Tagen`));
      groups.push(none);
    }
    const total = coming.reduce((s, g) => s + g.events.length, 0);
    if (total > shown) groups.push(el('div', 'ag-more', `+ ${total - shown} ${total - shown === 1 ? 'weiterer Termin' : 'weitere Termine'}`));
    this.n$.list.replaceChildren(...groups);

    const used = new Set((events || []).map(e => e.cal));
    this.n$.legend.replaceChildren(...this.config.calendars.map((c, i) => {
      const item = el('span', 'ag-cal');
      item.classList.toggle('idle', !used.has(i));
      item.style.setProperty('--c', this.color(i));
      item.append(el('i'), el('span', '', calendarName(this.data, c)));
      return item;
    }));
  }
}
