import {el,icon,button,moreInfo,connected,setText,setAttr,valveIssue,type Hass,type Entity} from './types';
import {type Climate,type ClimateControls,degrees,heatingNow} from './climate';

/*
 * Der Raum-Regler: ein Drehring wie an einem guten Thermostat. 270° Bogen, Ziel als Knopf zum Ziehen,
 * die gemessene Temperatur als feiner Punkt auf der Skala, das Ziel groß in der Mitte. Darunter ± und
 * die Betriebsart. Eigenes Design, keine fremden Grafiken.
 */

const START = 135, SWEEP = 270;
const num = (v: unknown) => v !== null && v !== undefined && v !== '' && Number.isFinite(Number(v)) ? Number(v) : undefined;
const valid = (s?: string) => !!s && s !== 'unknown' && s !== 'unavailable';

/** Anteil 0…1 eines Werts auf der Skala min…max. */
export function dialFraction(v: number, min: number, max: number) { if (!(max > min)) return 0; return Math.min(1, Math.max(0, (v - min) / (max - min))); }
/** Punkt auf dem Bogen für einen Anteil (viewBox 0 0 200 200, Mitte 100/100). */
export function dialPoint(f: number, r: number, c = 100) { const a = (START + SWEEP * f) * Math.PI / 180; return {x: c + r * Math.cos(a), y: c + r * Math.sin(a)}; }
/** SVG-Pfad des Bogens von f0 bis f1; leer, wenn nichts zu zeichnen ist. */
export function arcPath(f0: number, f1: number, r: number, c = 100) {
  if (!(f1 - f0 > 0.0005)) return '';
  const p0 = dialPoint(f0, r, c), p1 = dialPoint(f1, r, c);
  return `M${p0.x.toFixed(2)} ${p0.y.toFixed(2)}A${r} ${r} 0 ${(f1 - f0) * SWEEP > 180 ? 1 : 0} 1 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
}
/** Anteil für einen Punkt relativ zur Mitte; die Lücke unten rastet am näheren Ende ein. */
export function fractionAt(dx: number, dy: number) {
  const a = ((Math.atan2(dy, dx) * 180 / Math.PI) - START + 720) % 360;
  if (a <= SWEEP) return a / SWEEP;
  return a - SWEEP < (360 - SWEEP) / 2 ? 1 : 0;
}
/** Auf die Schrittweite gerundet und in den Bereich gesetzt. */
export function snapTarget(v: number, min: number, max: number, step: number) { const s = step > 0 ? step : 0.5; return Math.round(Math.min(max, Math.max(min, Math.round(v / s) * s)) * 100) / 100; }

export interface ModeOption {mode: string; label: string}
/** Die Betriebsarten in Worten. Nur-Heizen mit Plan (Homematic IP: auto/heat) heißt „Wochenplan“ und „Manuell“; ein Gerät mit nur einer Art hat „An“ und „Aus“. */
export function modeOptions(e?: Entity): ModeOption[] {
  const modes: string[] = Array.isArray(e?.attributes.hvac_modes) ? e!.attributes.hvac_modes : [];
  const on = modes.filter(m => m !== 'off');
  const out: ModeOption[] = [];
  if (on.length === 1) out.push({mode: on[0], label: 'An'});
  else {
    const heatOnly = !on.some(m => m === 'cool' || m === 'heat_cool' || m === 'dry' || m === 'fan_only');
    const order = heatOnly ? ['auto', 'heat'] : ['heat', 'cool', 'heat_cool', 'auto', 'dry', 'fan_only'];
    const words: Record<string, string> = heatOnly ? {auto: 'Wochenplan', heat: 'Manuell'} : {heat: 'Heizen', cool: 'Kühlen', heat_cool: 'Auto', auto: 'Auto', dry: 'Trocknen', fan_only: 'Lüften'};
    for (const m of order) if (on.includes(m)) out.push({mode: m, label: words[m] || m});
    for (const m of on) if (!order.includes(m)) out.push({mode: m, label: m});
  }
  if (modes.includes('off')) out.push({mode: 'off', label: 'Aus'});
  return out;
}

/** Heizt das Gerät gerade? Eigener Heiz-Sensor, sonst hvac_action, sonst ein Ventil ab 5 %. */
export function isHeating(hass: Hass | undefined, c: Climate, valve?: number) {
  const e = hass?.states[c.entity];
  if (!valid(e?.state) || e!.state === 'off') return false;
  const own = heatingNow(hass, c);
  if (own !== undefined) return own;
  const action = e!.attributes.hvac_action as string | undefined;
  if (action) return action === 'heating';
  return valve !== undefined && valve >= 5;
}

/** Mittelwert der Ventile in %, wenn sie einen Wert melden. */
export function valvePercent(hass: Hass | undefined, c: Climate) {
  const ids = Array.isArray(c.valve) ? c.valve : c.valve ? [c.valve] : [];
  const vals = ids.map(id => num(hass?.states[id]?.state)).filter((v): v is number => v !== undefined);
  return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : undefined;
}
/** Störung am Ventil, wenn keins einen Wert meldet. */
export function valveFault(hass: Hass | undefined, c: Climate) {
  const ids = Array.isArray(c.valve) ? c.valve : c.valve ? [c.valve] : [];
  if (!ids.length || valvePercent(hass, c) !== undefined) return undefined;
  return ids.map(id => valveIssue(hass?.states[id])).find(Boolean);
}

/** Wie der eigene Fühler des Geräts heißt: `reading` aus der Config (z. B. „Boden“), sonst „Fühler“, wenn er vom Raum abweicht; '' wenn er der Raum ist. */
export function readingLabel(c: Climate, current: number | undefined, room: number | undefined) {
  if (c.reading) return c.reading;
  return current !== undefined && room !== undefined && Math.abs(room - current) >= 0.5 ? 'Fühler' : '';
}

/** Wie der Regler heißt: das Gerät, wenn es anders heißt als der Raum („Fußbodenheizung“), sonst Heizkörper oder Thermostat. */
export function thermostatTitle(c: Climate, roomName?: string) {
  const name = (c.name || '').trim();
  if (name && name.toLowerCase() !== (roomName || '').trim().toLowerCase()) return name;
  return c.valve ? 'Heizkörper' : 'Thermostat';
}

const SVG = 'http://www.w3.org/2000/svg';
function svg<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}) { const e = document.createElementNS(SVG, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v)); return e; }
let gradients = 0;

interface Hero {
  config: Climate; element: HTMLElement; dial: HTMLElement; ring: SVGSVGElement; ticks: SVGGElement; fill: SVGPathElement; now: SVGCircleElement; knob: SVGGElement; grip: HTMLElement;
  mode: HTMLElement; target: HTMLElement; nowText: HTMLElement; down: HTMLButtonElement; up: HTMLButtonElement;
  status: HTMLElement; modes: HTMLElement; boost: HTMLButtonElement; hint: HTMLElement; note: HTMLElement;
  goal?: {row: HTMLElement; value: HTMLElement; down: HTMLButtonElement; up: HTMLButtonElement; pending?: number; timer?: ReturnType<typeof setTimeout>};
  scale?: string; modeKey?: string; drag?: number; range: {min: number; max: number; step: number};
}

/** Ein oder mehrere Regler, ganz oben auf der Raumseite. */
export class RoomThermostat {
  readonly element = el('section', 'thermo-section');
  private heroes: Hero[] = [];
  private hass?: Hass;

  constructor(list: Climate[], private controls: ClimateControls, private opts: {
    roomName: (id: string) => string | undefined; roomTemp: (room: string) => number | undefined; hidden: Set<string>;
  }) {
    for (const config of list) this.heroes.push(this.build(config));
    this.element.classList.toggle('multi', list.length > 1);
  }

  private build(config: Climate): Hero {
    const {entity} = config;
    const card = el('article', 'thermo');
    card.lang = 'de';
    card.dataset.entity = entity;
    card.classList.toggle('left-out', this.opts.hidden.has(entity));

    // Ring
    const dial = el('div', 'thermo-dial');
    const id = `thermo-g${++gradients}`;
    const ring = svg('svg', {viewBox: '0 0 200 200', class: 'thermo-ring', 'aria-hidden': 'true'});
    const defs = svg('defs');
    const grad = svg('linearGradient', {id, x1: '0', y1: '1', x2: '1', y2: '0'});
    grad.append(svg('stop', {offset: '0', class: 'g0'}), svg('stop', {offset: '1', class: 'g1'}));
    defs.append(grad);
    const ticks = svg('g', {class: 'thermo-ticks'});
    const track = svg('path', {d: arcPath(0, 1, 80), class: 'thermo-track'});
    const fill = svg('path', {d: '', class: 'thermo-fill', stroke: `url(#${id})`});
    const now = svg('circle', {r: 3.4, class: 'thermo-now-dot', cx: -20, cy: -20});
    const knob = svg('g', {class: 'thermo-knob'});
    knob.append(svg('circle', {r: 11.5, class: 'knob-halo'}), svg('circle', {r: 8.5, class: 'knob-face'}));
    ring.append(defs, ticks, track, fill, now, knob);
    const center = el('div', 'thermo-center');
    const mode = el('span', 'thermo-mode');
    const target = el('span', 'thermo-target');
    target.setAttribute('aria-live', 'polite');
    const nowText = el('span', 'thermo-reading');
    center.append(mode, target, nowText);
    const down = button('Ziel senken', 'mdi:minus', () => this.controls.nudge(entity, 'temperature', -1), 'thermo-step down');
    const up = button('Ziel erhöhen', 'mdi:plus', () => this.controls.nudge(entity, 'temperature', 1), 'thermo-step up');
    // Griff über dem Knopf: nur hier lässt sich am Finger ziehen, der Rest des Reglers lässt die Seite scrollen.
    const grip = el('span', 'thermo-grip');
    grip.setAttribute('aria-hidden', 'true');
    dial.append(ring, grip, center, down, up);
    dial.tabIndex = 0;
    dial.setAttribute('role', 'slider');
    dial.setAttribute('aria-label', `${config.name} Zieltemperatur`);
    dial.addEventListener('keydown', e => {
      const dir = e.key === 'ArrowUp' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowDown' || e.key === 'ArrowLeft' ? -1 : 0;
      if (dir) { e.preventDefault(); this.controls.nudge(entity, 'temperature', dir as 1 | -1); }
    });

    // Seite
    const side = el('div', 'thermo-side');
    const head = el('div', 'thermo-head');
    const titles = el('div', 'thermo-titles');
    titles.append(el('h2', '', thermostatTitle(config, this.opts.roomName(config.room))));
    const status = el('div', 'thermo-status');
    titles.append(status);
    const info = button('Verlauf und Details', 'mdi:chart-line', () => moreInfo(this.element, entity), 'icon-button thermo-info');
    head.append(titles, info);
    const modes = el('div', 'thermo-modes');
    modes.setAttribute('role', 'group');
    modes.setAttribute('aria-label', `${config.name} Betriebsart`);
    const boost = el('button', 'thermo-boost');
    boost.type = 'button';
    boost.append(icon('mdi:rocket-launch-outline'), el('span', '', 'Boost'));
    boost.title = 'Boost: Ventil kurz ganz auf';
    boost.addEventListener('click', () => this.controls.preset(entity, 'boost'));
    const hint = el('div', 'thermo-hint');
    const note = el('div', 'thermo-note');
    const controlsRow = el('div', 'thermo-controls');
    controlsRow.append(modes, boost);
    side.append(head, controlsRow);
    let goal: Hero['goal'];
    if (config.goal) {
      const row = el('div', 'thermo-goal');
      const glyph = el('span', 'thermo-goal-icon'); glyph.append(icon('mdi:home-thermometer-outline'));
      const text = el('div', 'thermo-goal-text');
      text.append(el('div', 'thermo-goal-label', config.goal_label || 'Raumtemperatur'));
      if (config.goal_hint) text.append(el('div', 'thermo-goal-hint', config.goal_hint));
      const value = el('span', 'thermo-goal-value');
      const gd = button(`${config.goal_label || 'Raumtemperatur'} senken`, 'mdi:minus', () => this.stepGoal(hero, -1), 'thermo-goal-step');
      const gu = button(`${config.goal_label || 'Raumtemperatur'} erhöhen`, 'mdi:plus', () => this.stepGoal(hero, 1), 'thermo-goal-step');
      const stepper = el('div', 'thermo-goal-stepper'); stepper.append(gd, value, gu);
      row.append(glyph, text, stepper);
      side.append(row);
      goal = {row, value, down: gd, up: gu};
    }
    side.append(hint, note);
    card.append(dial, side);
    this.element.append(card);

    const hero: Hero = {config, element: card, dial, ring, ticks, fill, now, knob, grip, mode, target, nowText, down, up, status, modes, boost, hint, note, goal, range: {min: 5, max: 30, step: 0.5}};
    this.bindDrag(hero);
    return hero;
  }

  /** Wunsch-Raumtemperatur: sofort anzeigen, kurz gesammelt senden. */
  private stepGoal(h: Hero, dir: 1 | -1) {
    const g = h.goal, id = h.config.goal, e = id ? this.hass?.states[id] : undefined;
    if (!g || !id || !e || !connected(this.hass)) return;
    const a = e.attributes, step = Number(a.step) || 0.5, min = Number(a.min ?? 5), max = Number(a.max ?? 30);
    const base = g.pending ?? Number(e.state);
    if (!Number.isFinite(base)) return;
    const next = Math.min(max, Math.max(min, Math.round((base + dir * step) / step) * step));
    g.pending = next;
    this.renderGoal(h);
    if (g.timer) clearTimeout(g.timer);
    g.timer = setTimeout(() => { g.timer = undefined; void this.controls.number(id, next).finally(() => setTimeout(() => { g.pending = undefined; this.renderGoal(h); }, 1500)); }, 500);
  }

  private renderGoal(h: Hero) {
    const g = h.goal, e = h.config.goal ? this.hass?.states[h.config.goal] : undefined;
    if (!g) return;
    const v = g.pending ?? (e && Number.isFinite(Number(e.state)) ? Number(e.state) : undefined);
    setText(g.value, degrees(v));
    const ok = !!e && connected(this.hass) && e.state !== 'unavailable';
    g.down.disabled = !ok || (v !== undefined && v <= Number(e!.attributes.min ?? -Infinity));
    g.up.disabled = !ok || (v !== undefined && v >= Number(e!.attributes.max ?? Infinity));
  }

  /**
   * Ziehen am Ring: Vorschau beim Ziehen, gesendet nur beim Loslassen.
   * Mit dem Finger nur am Knopf (sonst würde ein Wisch beim Scrollen die Heizung verstellen),
   * mit der Maus überall auf dem Ring. Ein Tippen ohne Bewegung und ein abgebrochener Wisch
   * (pointercancel, z. B. weil der Browser doch scrollt) senden nichts.
   */
  private bindDrag(h: Hero) {
    const at = (e: PointerEvent) => {
      const r = h.ring.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width * 200 - 100, dy = (e.clientY - r.top) / r.height * 200 - 100;
      return {dx, dy, d: Math.hypot(dx, dy)};
    };
    const value = (dx: number, dy: number) => snapTarget(h.range.min + fractionAt(dx, dy) * (h.range.max - h.range.min), h.range.min, h.range.max, h.range.step);
    const shownTarget = () => { const t = this.controls.target(h.config.entity); return t && 'temperature' in t ? t.temperature : undefined; };
    let press: {id: number; x: number; y: number; from: number | undefined; moved: boolean; target: Element} | undefined;
    const begin = (e: PointerEvent, target: Element, jump: boolean) => {
      if (h.down.disabled && h.up.disabled) return;
      const from = shownTarget();
      if (from === undefined) return;
      e.preventDefault();
      try { target.setPointerCapture(e.pointerId); } catch { /* Zeiger schon weg */ }
      press = {id: e.pointerId, x: e.clientX, y: e.clientY, from, moved: jump, target};
      if (jump) { const p = at(e); h.drag = value(p.dx, p.dy); } else h.drag = from;
      h.element.classList.add('dragging');
      this.paint(h);
    };
    // Finger, Stift und Maus am Knopf
    h.grip.addEventListener('pointerdown', e => { e.stopPropagation(); begin(e, h.grip, false); });
    // Maus auf dem Ring: Klick setzt dorthin (wie bisher am Desktop)
    h.ring.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse') return;
      const p = at(e);
      if (p.d < 56 || p.d > 104) return;
      begin(e, h.ring, true);
    });
    const move = (e: PointerEvent) => {
      if (!press || e.pointerId !== press.id || h.drag === undefined) return;
      if (!press.moved && Math.hypot(e.clientX - press.x, e.clientY - press.y) < 6) return;
      press.moved = true;
      const p = at(e);
      const v = value(p.dx, p.dy);
      if (v !== h.drag) { h.drag = v; this.paint(h); }
    };
    const finish = (commit: boolean) => {
      const p = press, v = h.drag;
      press = undefined;
      if (v === undefined) return;
      h.drag = undefined;
      h.element.classList.remove('dragging');
      if (commit && p?.moved && v !== p.from) this.controls.set(h.config.entity, v);
      this.paint(h);
    };
    for (const t of [h.grip, h.ring] as Element[]) {
      t.addEventListener('pointermove', e => move(e as PointerEvent));
      t.addEventListener('pointerup', e => { if (press && (e as PointerEvent).pointerId === press.id) finish(true); });
      t.addEventListener('pointercancel', e => { if (press && (e as PointerEvent).pointerId === press.id) finish(false); });
      t.addEventListener('lostpointercapture', e => { if (press && (e as PointerEvent).pointerId === press.id && press.target === t) finish(false); });
    }
  }

  set data(hass: Hass) { this.hass = hass; for (const h of this.heroes) this.paint(h); }

  private paint(h: Hero) {
    const hass = this.hass;
    if (!hass) return;
    const e = hass.states[h.config.entity];
    const online = connected(hass) && valid(e?.state);
    const off = !online || e!.state === 'off';
    const min = num(e?.attributes.min_temp) ?? 7, max = num(e?.attributes.max_temp) ?? 30, step = num(e?.attributes.target_temp_step) || 0.5;
    h.range = {min, max, step};
    const scale = `${min}|${max}`;
    if (h.scale !== scale) { h.scale = scale; this.drawTicks(h, min, max); }

    const t = this.controls.target(h.config.entity);
    const single = t && 'temperature' in t ? t.temperature : undefined;
    const shown = h.drag ?? single;
    const current = num(e?.attributes.current_temperature);
    const valve = valvePercent(hass, h.config);
    const heating = isHeating(hass, h.config, valve);
    const options = modeOptions(e);
    const active = options.find(o => o.mode === e?.state);

    h.element.classList.toggle('off', off);
    h.element.classList.toggle('heating', heating);
    h.element.classList.toggle('unavailable', !online);

    // Ring
    const f = shown === undefined ? 0 : dialFraction(shown, min, max);
    setAttr(h.fill, 'd', off || shown === undefined ? '' : arcPath(0, Math.max(f, 0.004), 80));
    const kp = dialPoint(f, 80);
    setAttr(h.knob, 'transform', `translate(${kp.x.toFixed(2)} ${kp.y.toFixed(2)})`);
    h.knob.style.display = off || shown === undefined ? 'none' : '';
    h.grip.style.left = `${(kp.x / 2).toFixed(2)}%`; h.grip.style.top = `${(kp.y / 2).toFixed(2)}%`;
    h.grip.style.display = h.knob.style.display;
    if (current !== undefined) { const np = dialPoint(dialFraction(current, min, max), 80); setAttr(h.now, 'cx', np.x.toFixed(2)); setAttr(h.now, 'cy', np.y.toFixed(2)); }
    h.now.style.display = current === undefined ? 'none' : '';
    setText(h.mode, !online ? 'Nicht erreichbar' : off ? 'Ausgeschaltet' : h.drag !== undefined ? 'Neues Ziel' : 'Ziel');
    setText(h.target, off || shown === undefined ? (online ? 'Aus' : '—') : degrees(shown));
    setText(h.nowText, current === undefined ? '' : `${readingLabel(h.config, current, this.opts.roomTemp(h.config.room)) || 'Jetzt'} ${degrees(current)}`);
    h.dial.setAttribute('aria-valuemin', String(min));
    h.dial.setAttribute('aria-valuemax', String(max));
    if (shown !== undefined) { h.dial.setAttribute('aria-valuenow', String(shown)); h.dial.setAttribute('aria-valuetext', degrees(shown)); }
    h.down.disabled = h.up.disabled = off || single === undefined;
    if (single !== undefined) { h.down.disabled ||= single <= min; h.up.disabled ||= single >= max; }

    // Status: was es tut, mit Ventil; eine Störung statt des Werts.
    const fault = valveFault(hass, h.config);
    const reached = current !== undefined && single !== undefined && current >= single - 0.2;
    const doing = !online ? 'Nicht erreichbar' : off ? 'Ausgeschaltet' : heating ? 'Heizt gerade' : reached ? 'Temperatur erreicht' : 'Heizt gerade nicht';
    setText(h.status, [doing, online && !off ? (fault ? `⚠ ${fault}` : valve !== undefined ? `Ventil ${valve}\u00a0%` : '') : ''].filter(Boolean).join(' · '));
    h.status.classList.toggle('on', heating);
    h.status.classList.toggle('fault', !!fault);

    // Betriebsart
    const modeKey = options.map(o => o.mode + ':' + o.label).join(',');
    if (h.modeKey !== modeKey) {
      h.modeKey = modeKey;
      h.modes.replaceChildren(...options.map(o => { const b = el('button', 'thermo-mode-btn', o.label); b.type = 'button'; b.dataset.mode = o.mode; b.addEventListener('click', () => this.controls.setMode(h.config.entity, o.mode)); return b; }));
    }
    for (const b of h.modes.children as HTMLCollectionOf<HTMLButtonElement>) {
      const sel = online && b.dataset.mode === e?.state;
      b.classList.toggle('selected', sel);
      b.setAttribute('aria-pressed', String(sel));
      b.disabled = !online;
    }
    h.modes.hidden = options.length < 2;
    const presets: string[] = Array.isArray(e?.attributes.preset_modes) ? e!.attributes.preset_modes : [];
    const boosting = e?.attributes.preset_mode === 'boost';
    h.boost.hidden = !presets.includes('boost');
    h.boost.disabled = !online || off || boosting;
    h.boost.classList.toggle('selected', boosting);
    setText(h.boost.lastElementChild!, boosting ? 'Boost läuft' : 'Boost');

    setText(h.hint, online && e!.state === 'auto' && active?.label === 'Wochenplan' ? 'Eine Änderung gilt bis zum nächsten Schaltpunkt.' : '');
    h.hint.hidden = !h.hint.textContent;
    setText(h.note, fault ? `⚠ ${fault}: Das Ventil meldet keine Öffnung. Am Thermostat die Taste drücken, bis es neu anlernt.` : '');
    h.note.hidden = !fault;
    this.renderGoal(h);
  }

  /** Skala: feine Striche je Grad, kräftiger alle 5°, mit Zahl an den Enden. */
  private drawTicks(h: Hero, min: number, max: number) {
    const parts: SVGElement[] = [];
    for (let v = Math.ceil(min); v <= Math.floor(max); v++) {
      const f = dialFraction(v, min, max), major = v % 5 === 0;
      const a = dialPoint(f, major ? 92 : 93.5), b = dialPoint(f, 97.5);
      parts.push(svg('line', {x1: a.x.toFixed(2), y1: a.y.toFixed(2), x2: b.x.toFixed(2), y2: b.y.toFixed(2), class: major ? 'major' : ''}));
    }
    h.ticks.replaceChildren(...parts);
  }
}

/** Raumklima in der Übersicht: je Raum eine ruhige Kachel; antippen öffnet den Raum mit dem Regler. */
export class ClimateGlance {
  readonly element = el('section', 'klima-section');
  private tiles: {config: Climate; element: HTMLButtonElement; temp: HTMLElement; detail: HTMLElement; badge: HTMLElement}[] = [];
  private summary = el('span', 'klima-summary', 'Zum Regeln antippen');
  private roomTemp: (room: string) => number | undefined;
  private hass?: Hass;

  constructor(list: Climate[], private controls: ClimateControls, opts: {
    title: string; room: (id: string) => {name: string; icon?: string} | undefined; roomTemp: (room: string) => number | undefined; open: (room: string) => void; hidden: Set<string>;
  }) {
    this.roomTemp = opts.roomTemp;
    const heading = el('div', 'section-heading');
    heading.append(el('h2', '', opts.title), this.summary);
    const grid = el('div', 'klima-grid');
    this.element.append(heading, grid);
    for (const config of list) {
      const room = opts.room(config.room);
      const tile = el('button', 'klima-tile');
      tile.type = 'button';
      tile.dataset.entity = config.entity;
      tile.classList.toggle('left-out', opts.hidden.has(config.entity));
      const top = el('span', 'klima-top');
      const glyph = el('span', 'klima-icon');
      glyph.append(icon(room?.icon || config.icon || 'mdi:radiator'));
      const badge = el('span', 'klima-badge');
      top.append(glyph, badge);
      const name = el('span', 'klima-name', room?.name || config.name);
      const temp = el('span', 'klima-temp');
      const detail = el('span', 'klima-detail');
      tile.append(top, name, temp, detail);
      tile.setAttribute('aria-label', `${room?.name || config.name} öffnen`);
      tile.addEventListener('click', () => opts.open(config.room));
      grid.append(tile);
      this.tiles.push({config, element: tile, temp, detail, badge});
    }
  }

  set data(hass: Hass) {
    this.hass = hass;
    for (const t of this.tiles) {
      const e = hass.states[t.config.entity];
      const online = connected(hass) && valid(e?.state);
      const off = online && e!.state === 'off';
      const target = this.controls.target(t.config.entity);
      const single = target && 'temperature' in target ? target.temperature : undefined;
      const current = num(e?.attributes.current_temperature);
      const valve = valvePercent(hass, t.config);
      const heating = isHeating(hass, t.config, valve);
      const fault = valveFault(hass, t.config);
      t.element.classList.toggle('heating', heating);
      t.element.classList.toggle('off', !online || off);
      t.element.classList.toggle('fault', !!fault);
      const room = this.roomTemp(t.config.room) ?? current;
      const label = readingLabel(t.config, current, room);
      setText(t.temp, room === undefined ? '—' : degrees(room));
      const parts = [!online ? 'Nicht erreichbar' : off ? 'Aus' : '', label && current !== undefined ? `${label} ${degrees(current)}` : ''];
      if (online && !off) parts.push(single !== undefined ? `Ziel ${degrees(single)}` : '', fault ? `⚠ ${fault}` : valve !== undefined && !label ? `Ventil ${valve}\u00a0%` : '');
      setText(t.detail, parts.filter(Boolean).join(' · '));
      setText(t.badge, heating ? 'Heizt' : '');
      t.badge.hidden = !heating;
    }
  }
}
