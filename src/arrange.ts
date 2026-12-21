/**
 * Anordnen: die Reihenfolge der Karten einer Seite.
 *
 * - Grundreihenfolge: die eigene (gespeichert je Benutzer), sonst die der Konfiguration.
 * - „Aktives nach oben“: was gerade läuft (Fernseher an, Musik spielt, Licht an, Boiler heizt,
 *   jemand klingelt …) rutscht nach oben, in der Reihenfolge seiner Dringlichkeit.
 * - Anordnen-Modus: Karten per Ziehen (Touch: kurz halten) oder mit den Pfeilen verschieben.
 *
 * Gespeichert wird im Home-Assistant-Benutzerprofil (frontend/set_user_data), damit iPhone und
 * Tablet dieselbe Anordnung haben; localStorage hält eine Kopie für den schnellen Start.
 */
import { dragReorder, moveItem } from './drag';
import { el, icon, button, type Hass } from './types';

export interface ArrangePrefs { v: 1; boost: boolean; order: Record<string, string[]>; }
export const ARRANGE_KEY = 'flatwhite-arrange';
const EMPTY: ArrangePrefs = { v: 1, boost: true, order: {} };

/** Eine gespeicherte Reihenfolge mit den Karten der Seite abgleichen: Weggefallenes raus, Neues an seinen Platz der Grundreihenfolge. */
export function mergeOrder(defaults: string[], saved?: string[]): string[] {
  if (!saved?.length) return [...defaults];
  const known = new Set(defaults);
  const out = saved.filter((k, i) => known.has(k) && saved.indexOf(k) === i);
  for (const k of defaults) {
    if (out.includes(k)) continue;
    // Hinter den nächsten Vorgänger aus der Grundreihenfolge, der schon steht; sonst nach vorn.
    const before = defaults.slice(0, defaults.indexOf(k)).reverse().find(p => out.includes(p));
    out.splice(before === undefined ? 0 : out.indexOf(before) + 1, 0, k);
  }
  return out;
}

/**
 * Die Reihenfolge, in der die Karten stehen: Grundreihenfolge (eigene oder vorgegebene), und mit `boost`
 * davor alles Aktive, sortiert nach Dringlichkeit (kleinere Zahl = weiter oben), bei Gleichstand wie vorher.
 */
export function arrangeOrder(defaults: string[], saved: string[] | undefined, active: Map<string, number>, boost: boolean): string[] {
  const base = mergeOrder(defaults, saved);
  if (!boost || !active.size) return base;
  const hot = base.filter(k => active.has(k)).sort((a, b) => active.get(a)! - active.get(b)! || base.indexOf(a) - base.indexOf(b));
  return [...hot, ...base.filter(k => !active.has(k))];
}

function parse(value: unknown): ArrangePrefs {
  const v = value as Partial<ArrangePrefs> | null | undefined;
  if (!v || typeof v !== 'object') return { ...EMPTY, order: {} };
  const order: Record<string, string[]> = {};
  if (v.order && typeof v.order === 'object') for (const [page, keys] of Object.entries(v.order)) if (Array.isArray(keys)) order[page] = keys.filter(k => typeof k === 'string');
  return { v: 1, boost: v.boost !== false, order };
}

/** Lädt und speichert die Anordnung: erst die lokale Kopie, dann das HA-Benutzerprofil. */
export class ArrangeStore {
  prefs: ArrangePrefs;
  private loaded = false;
  constructor(private onChange: () => void) {
    let local: unknown;
    try { local = JSON.parse(localStorage.getItem(ARRANGE_KEY) || 'null'); } catch { local = null; }
    this.prefs = parse(local);
  }
  /** Einmal je Karte das Benutzerprofil lesen; ändert es etwas, wird neu angeordnet. */
  async load(hass?: Hass) {
    if (this.loaded || !hass?.callWS) return;
    this.loaded = true;
    try {
      const res: { value?: unknown } = await hass.callWS({ type: 'frontend/get_user_data', key: ARRANGE_KEY });
      if (res?.value === undefined || res.value === null) return;
      const remote = parse(res.value);
      if (JSON.stringify(remote) === JSON.stringify(this.prefs)) return;
      this.prefs = remote;
      this.keepLocal();
      this.onChange();
    } catch { /* ohne Profil bleibt die lokale Kopie */ }
  }
  async save(hass: Hass | undefined, prefs: ArrangePrefs) {
    this.prefs = parse(prefs);
    this.keepLocal();
    this.onChange();
    try { await hass?.callWS?.({ type: 'frontend/set_user_data', key: ARRANGE_KEY, value: this.prefs }); } catch { /* lokal ist gespeichert */ }
  }
  private keepLocal() { try { localStorage.setItem(ARRANGE_KEY, JSON.stringify(this.prefs)); } catch { /* privat/voll */ } }
}

/** Die Schlüssel der Karten einer Seite in ihrer Grundreihenfolge (CSS-Reihenfolge, dann Dokument). */
export function defaultKeys(cards: HTMLElement[]): string[] {
  const base = (c: HTMLElement) => {
    if (c.dataset.baseOrder === undefined) c.dataset.baseOrder = String(parseInt(getComputedStyle(c).order, 10) || 0);
    return Number(c.dataset.baseOrder);
  };
  return cards.map((c, i) => ({ c, i, o: base(c) })).sort((a, b) => a.o - b.o || a.i - b.i).map(x => x.c.dataset.key!);
}

/**
 * Setzt die Reihenfolge per CSS `order` und lässt die Karten von ihrem alten an den neuen Platz gleiten
 * (FLIP). `anchor` hält die Karte, die man gerade ansieht, an ihrer Stelle, damit die Seite nicht springt.
 */
export function applyOrder(bento: HTMLElement, order: string[], opts: { animate: boolean; keep?: (dy: number) => void }) {
  const cards = [...bento.children].filter((c): c is HTMLElement => c instanceof HTMLElement && !!c.dataset.key);
  const changed = cards.some(c => c.style.order !== String(order.indexOf(c.dataset.key!)));
  if (!changed) return false;
  const before = new Map(cards.map(c => [c, c.getBoundingClientRect()]));
  const anchor = cards.filter(c => before.get(c)!.bottom > 60).sort((a, b) => before.get(a)!.top - before.get(b)!.top)[0];
  for (const c of cards) c.style.order = String(order.indexOf(c.dataset.key!));
  bento.dataset.ordered = '';
  if (anchor && opts.keep) {
    const dy = anchor.getBoundingClientRect().top - before.get(anchor)!.top;
    // Nur wenn man schon heruntergescrollt hat: oben darf die Seite sich ruhig neu sortieren.
    if (Math.abs(dy) > 1 && before.get(anchor)!.top < 0) opts.keep(dy);
  }
  if (opts.animate) {
    for (const c of cards) {
      const a = before.get(c)!, b = c.getBoundingClientRect();
      const dx = a.left - b.left, dy = a.top - b.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) continue;
      c.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2, .9, .25, 1)' });
    }
  }
  return true;
}

/**
 * Anordnen-Modus über den Karten einer Seite: je Karte ein Rahmen mit Namen, Griff und Pfeilen; ziehen
 * (Touch: halten) verschiebt. Oben eine Leiste mit „Aktives nach oben“, „Zurücksetzen“ und „Fertig“.
 * Gibt eine Funktion zurück, die alles wieder entfernt.
 */
export function arrangeChrome(main: HTMLElement, bento: HTMLElement, opts: {
  order: string[]; names: Record<string, string>; boost: boolean;
  onOrder: (order: string[]) => void; onBoost: (on: boolean) => void; onReset: () => void; onDone: () => void;
}): () => void {
  const layer = el('div', 'arrange-layer');
  const bar = el('div', 'arrange-bar');
  bar.setAttribute('role', 'toolbar');
  bar.setAttribute('aria-label', 'Anordnen');
  const title = el('div', 'arrange-title');
  title.append(icon('mdi:gesture-tap-hold'), el('span', '', 'Karten ziehen oder mit den Pfeilen verschieben'));
  const boost = el('button', 'arrange-chip arrange-boost');
  boost.type = 'button';
  const paintBoost = (on: boolean) => { boost.classList.toggle('on', on); boost.setAttribute('aria-pressed', String(on)); boost.replaceChildren(icon(on ? 'mdi:arrow-up-bold-circle' : 'mdi:arrow-up-bold-circle-outline'), el('span', '', 'Aktives nach oben')); };
  let boostOn = opts.boost;
  paintBoost(boostOn);
  boost.addEventListener('click', () => { boostOn = !boostOn; paintBoost(boostOn); opts.onBoost(boostOn); });
  const reset = button('Zurücksetzen', 'mdi:restore', () => opts.onReset(), 'arrange-chip arrange-reset');
  reset.append(el('span', '', 'Zurücksetzen'));
  const done = el('button', 'arrange-done', 'Fertig');
  done.type = 'button';
  done.addEventListener('click', () => opts.onDone());
  bar.append(title, boost, reset, done);
  main.insertBefore(bar, bento);
  bento.classList.add('arranging');
  bento.style.position = 'relative';
  bento.append(layer);

  const order = [...opts.order];
  const cards = () => order.map(k => bento.querySelector<HTMLElement>(`:scope > [data-key="${CSS.escape(k)}"]`)).filter((c): c is HTMLElement => !!c);
  const boxes: HTMLElement[] = [];
  let detach = () => {};
  const place = () => {
    const host = bento.getBoundingClientRect();
    for (const box of boxes) {
      const card = bento.querySelector<HTMLElement>(`:scope > [data-key="${CSS.escape(box.dataset.id!)}"]`);
      if (!card) continue;
      const r = card.getBoundingClientRect();
      box.style.left = `${r.left - host.left}px`; box.style.top = `${r.top - host.top}px`;
      box.style.width = `${r.width}px`; box.style.height = `${r.height}px`;
    }
  };
  const build = () => {
    detach();
    boxes.length = 0;
    const list = cards();
    list.forEach((card, at) => {
      const key = card.dataset.key!, name = opts.names[key] || card.dataset.name || key;
      const box = el('div', 'arrange-box');
      box.dataset.id = key;
      box.setAttribute('role', 'group');
      box.setAttribute('aria-label', name);
      const tag = el('div', 'arrange-tag');
      const grip = el('span', 'arrange-grip'); grip.setAttribute('aria-hidden', 'true'); grip.append(icon('mdi:drag'));
      const tools = el('div', 'arrange-tools'); tools.dataset.noDrag = '';
      const move = (to: number, label: string, glyph: string) => {
        const b = button(`${name} ${label}`, glyph, () => { const next = moveItem(order, at, to); order.splice(0, order.length, ...next); opts.onOrder([...order]); build(); });
        b.disabled = to < 0 || to >= list.length;
        return b;
      };
      tools.append(move(at - 1, 'nach oben', 'mdi:chevron-up'), move(at + 1, 'nach unten', 'mdi:chevron-down'));
      tag.append(grip, el('span', 'arrange-name', name), tools);
      box.append(tag);
      layer.append(box);
      boxes.push(box);
    });
    layer.replaceChildren(...boxes);
    place();
    // Die Karte selbst wandert mit ihrem Rahmen.
    const mirror = new MutationObserver(records => {
      for (const r of records) {
        const box = r.target as HTMLElement;
        const card = bento.querySelector<HTMLElement>(`:scope > [data-key="${CSS.escape(box.dataset.id!)}"]`);
        if (!card) continue;
        card.style.transform = box.style.transform;
        card.classList.toggle('arrange-lifted', box.classList.contains('dragging'));
      }
    });
    for (const b of boxes) mirror.observe(b, { attributes: true, attributeFilter: ['style', 'class'] });
    const off = boxes.length > 1 ? dragReorder(layer, boxes, ids => { order.splice(0, order.length, ...ids); for (const c of cards()) { c.style.transform = ''; c.classList.remove('arrange-lifted'); } opts.onOrder([...order]); build(); }) : () => {};
    detach = () => { off(); mirror.disconnect(); };
  };
  build();
  const ro = new ResizeObserver(() => place());
  ro.observe(bento);
  addEventListener('resize', place);
  return () => {
    detach(); ro.disconnect(); removeEventListener('resize', place);
    for (const c of cards()) { c.style.transform = ''; c.classList.remove('arrange-lifted'); }
    layer.remove(); bar.remove(); bento.classList.remove('arranging'); bento.style.position = '';
  };
}

/** Der Knopf in der Leiste links (bzw. oben auf dem Handy). */
export function arrangeButton(onClick: () => void) {
  return button('Anordnen', 'mdi:view-dashboard-edit-outline', onClick, 'arrange-button');
}

export const arrangeCss = `
.arrange-bar { position: sticky; top: 10px; z-index: 6; display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 0 0 18px; padding: 10px 10px 10px 16px; border-radius: 22px; border: 1px solid var(--rim-soft); background: var(--glass-strong); backdrop-filter: blur(24px) saturate(1.4); -webkit-backdrop-filter: blur(24px) saturate(1.4); box-shadow: inset 0 1px 0 var(--rim-low), 0 18px 40px -22px var(--drop); }
.arrange-title { flex: 1 1 220px; display: flex; align-items: center; gap: 10px; font-size: 13px; color: var(--muted); min-width: 0; }
.arrange-title ha-icon { color: var(--active); --mdc-icon-size: 20px; flex: none; }
.arrange-chip { display: inline-flex; align-items: center; gap: 6px; height: 38px; padding: 0 14px; border-radius: 999px; border: 1px solid var(--rim-low); background: var(--well); color: var(--fg); font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; }
.arrange-chip ha-icon { --mdc-icon-size: 18px; }
.arrange-boost.on { background: color-mix(in srgb, var(--active) 22%, transparent); border-color: color-mix(in srgb, var(--active) 55%, transparent); }
.arrange-boost.on ha-icon { color: var(--active); }
.arrange-done { height: 38px; padding: 0 20px; border-radius: 999px; border: 0; background: var(--active); color: var(--active-fg); font: inherit; font-size: 14px; font-weight: 700; cursor: pointer; box-shadow: 0 10px 24px -12px var(--glow); }
.arrange-button.on { background: var(--active); color: var(--active-fg); box-shadow: 0 8px 20px -10px var(--glow); }
.arrange-layer { position: absolute; inset: 0; z-index: 5; pointer-events: none; }
.arrange-box { position: absolute; pointer-events: auto; border-radius: 30px; border: 2px dashed color-mix(in srgb, var(--active) 70%, transparent); background: color-mix(in srgb, var(--glass-strong) 35%, transparent); cursor: grab; touch-action: pan-y; }
.arrange-box.dragging { cursor: grabbing; border-style: solid; z-index: 2; }
.arrange-box[data-drop=before] { box-shadow: -4px -4px 0 0 var(--active); }
.arrange-box[data-drop=after] { box-shadow: 4px 4px 0 0 var(--active); }
.arrange-tag { position: absolute; top: 12px; left: 12px; right: 12px; display: flex; align-items: center; gap: 8px; padding: 6px 6px 6px 10px; border-radius: 16px; background: var(--glass-strong); border: 1px solid var(--rim-soft); box-shadow: 0 10px 24px -16px var(--drop); }
.arrange-grip { display: grid; place-items: center; color: var(--active); }
.arrange-name { flex: 1; min-width: 0; font-size: 14px; font-weight: 650; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.arrange-tools { display: flex; gap: 6px; }
.arrange-tools button { width: 34px; height: 34px; border-radius: 12px; border: 1px solid var(--rim-low); background: var(--well); color: var(--fg); display: grid; place-items: center; cursor: pointer; }
.arrange-tools button:disabled { opacity: .35; cursor: default; }
.bento.arranging > :not(.arrange-layer) { transition: transform .12s; }
.bento.arranging > .arrange-lifted { transition: none; z-index: 4; position: relative; scale: 1.02; filter: drop-shadow(0 26px 40px rgba(0, 0, 0, .45)); }
@media (prefers-reduced-motion: reduce) { .bento.arranging > * { transition: none; } }
@media (max-width: 560px) { .arrange-bar { gap: 8px; padding: 8px; } .arrange-title { display: none; } .arrange-reset span { display: none; } .arrange-reset { padding: 0 11px; } .arrange-done { margin-left: auto; } }
`;
