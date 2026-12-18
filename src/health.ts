import { el, icon, moreInfo, setText, setAttr, setStyleProp } from './types';
import { ExtraCard } from './extras';
import { offline, batteries, updates, ago, backupAge, type Offline, type Missing, type Battery, type PendingUpdate } from './health-data';

/* Flatwhite DE: „Systemstatus“ – antwortet alles, sind Batterien schwach, warten Updates, wie alt ist das letzte Backup? */

export interface HealthConfig {
  title?: string;
  icon?: string;
  /** Entitäten, die erreichbar sein sollen. In der Home-Karte kommen alle Entitäten des Dashboards automatisch dazu. */
  entities?: string[];
  /** Nie als Problem zählen (z. B. Geräte, die absichtlich vom Strom getrennt sind). */
  exclude?: string[];
  /** Eigene Namen, z. B. für Batterien: `{ sensor.jackery_soc: Jackery }` */
  names?: Record<string, string>;
  /** Batterie gilt unter diesem Wert in % als schwach (Standard 20). */
  low?: number;
  /** Zeitstempel-Sensor des letzten erfolgreichen Backups */
  backup?: string;
  /** Zeitstempel-Sensor des nächsten geplanten Backups */
  next_backup?: string;
  /** Ab wie vielen Stunden das Backup als zu alt gilt (Standard 72). */
  backup_hours?: number;
}

type Level = 'ok' | 'warn' | 'bad';
type Tile = { btn: HTMLButtonElement; value: HTMLElement; sub: HTMLElement };
type Issue = { key: string; level: Level; icon: string; title: string; detail: string; entity?: string; path?: string };

/** Eine Seite von Home Assistant öffnen, wie es das Frontend selbst tut. */
function navigate(path: string) {
  history.pushState(null, '', path);
  window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
}
const pct = (v: number) => `${v} %`;

export class FlatwhiteHealthCard extends ExtraCard<HealthConfig> {
  private status?: HTMLElement;
  private tiles: Record<'reach' | 'battery' | 'updates' | 'backup', Tile> = {} as never;
  private issues?: HTMLElement;
  private batteryList?: HTMLElement;
  private batteryBlock?: HTMLElement;
  private signature = '';
  private timer?: ReturnType<typeof setInterval>;
  private firstOffline?: string;
  getCardSize() { return 5; }

  setConfig(config: HealthConfig) {
    this.config = { ...config, entities: [...new Set(config?.entities || [])] };
    this.signature = '';
    this.build();
    this.update();
  }
  connectedCallback() { if (!this.timer) this.timer = setInterval(() => this.update(), 60000); }
  disconnectedCallback() { if (this.timer) clearInterval(this.timer); this.timer = undefined; }

  private build() {
    const c = this.config, card = this.frame('health');
    const head = el('header');
    const glyph = el('div', 'badge'); glyph.append(icon(c.icon || 'mdi:shield-check-outline'));
    const titles = el('div', 'titles');
    titles.append(el('h2', 'title', c.title || 'Systemstatus'));
    this.status = el('p', 'status'); titles.append(this.status);
    head.append(glyph, titles);

    const grid = el('div', 'hl-tiles');
    const tile = (key: keyof typeof this.tiles, label: string, ic: string, open: () => void) => {
      const btn = el('button', 'hl-tile') as HTMLButtonElement; btn.type = 'button';
      const top = el('span', 'hl-label'); top.append(icon(ic), el('span', '', label));
      const value = el('strong', 'hl-value'); const sub = el('span', 'hl-sub');
      btn.append(top, value, sub);
      btn.addEventListener('click', open);
      grid.append(btn);
      this.tiles[key] = { btn, value, sub };
    };
    tile('reach', 'Erreichbar', 'mdi:lan-connect', () => { const first = this.firstOffline; if (first) moreInfo(this, first); else navigate('/config/entities'); });
    tile('battery', 'Batterien', 'mdi:battery-heart-variant', () => this.batteryBlock?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
    tile('updates', 'Updates', 'mdi:package-up', () => navigate('/config/updates'));
    tile('backup', 'Backup', 'mdi:cloud-check-outline', () => c.backup ? moreInfo(this, c.backup) : navigate('/config/backup'));

    this.issues = el('div', 'hl-issues');
    this.batteryBlock = el('section', 'hl-batteries');
    this.batteryBlock.append(el('h3', 'hl-heading', 'Batterien'));
    this.batteryList = el('div', 'hl-blist');
    this.batteryBlock.append(this.batteryList);
    card.append(head, grid, this.issues, this.batteryBlock);
  }

  update() {
    if (!this.card || !this.data) return;
    const c = this.config, now = Date.now();
    const opts = { low: c.low, exclude: c.exclude, names: c.names };
    const reach = offline(this.data, c.entities || [], opts);
    const bats = batteries(this.data, opts);
    const ups = updates(this.data, opts);
    const age = c.backup ? backupAge(this.e(c.backup), now) : undefined;
    const backupLimit = c.backup_hours ?? 72;

    /* Kacheln */
    const off = reach.offline.length;
    this.firstOffline = reach.offline[0]?.entity;
    this.setTile('reach', off ? 'bad' : 'ok', `${reach.checked - reach.offline.reduce((n, o) => n + o.count, 0)}/${reach.checked}`,
      off ? `${off} ${off === 1 ? 'Gerät antwortet' : 'Geräte antworten'} nicht` : 'alles antwortet');
    const weak = bats.filter(b => b.low);
    const lowest = bats.find(b => b.level !== undefined);
    this.setTile('battery', weak.length ? 'bad' : lowest && lowest.level! < 40 ? 'warn' : 'ok',
      weak.length ? `${weak.length} schwach` : lowest ? pct(lowest.level!) : bats.length ? 'OK' : '—',
      weak.length ? weak.map(b => b.name).join(', ') : lowest ? `niedrigste: ${lowest.name}` : bats.length ? 'alle voll genug' : 'keine gefunden');
    this.setTile('updates', ups.length ? 'warn' : 'ok', String(ups.length), ups.length ? ups.map(u => u.name).join(', ') : 'alles aktuell');
    const nextT = Date.parse(this.e(c.next_backup)?.state || '');
    if (!c.backup) this.setTile('backup', 'ok', '—', 'kein Sensor');
    else if (age === undefined) this.setTile('backup', 'bad', 'fehlt', 'noch kein Backup');
    else this.setTile('backup', age > backupLimit ? 'bad' : 'ok', ago(now - age * 3600000, now),
      Number.isFinite(nextT) && nextT > now ? `nächstes ${nextLabel(nextT, now)}` : age > backupLimit ? 'zu alt' : 'erfolgreich');
    this.tiles.backup.btn.hidden = !c.backup;

    /* Hinweise: nur, was Aufmerksamkeit braucht */
    const issues: Issue[] = [
      ...reach.offline.map((o: Offline): Issue => ({ key: `o:${o.key}`, level: 'bad', icon: 'mdi:lan-disconnect', title: o.name, detail: `antwortet nicht${o.since ? ` · ${ago(o.since, now)}` : ''}${o.count > 1 ? ` · ${o.count} Entitäten` : ''}`, entity: o.entity })),
      ...weak.map((b: Battery): Issue => ({ key: `b:${b.entity}`, level: 'bad', icon: 'mdi:battery-alert-variant-outline', title: b.name, detail: b.level === undefined ? 'Batterie schwach – bald tauschen' : `Batterie ${pct(b.level)} – bald tauschen`, entity: b.entity })),
      ...(age !== undefined && age > backupLimit ? [{ key: 'backup', level: 'bad' as Level, icon: 'mdi:cloud-alert-outline', title: 'Backup zu alt', detail: `letztes erfolgreiches ${ago(now - age * 3600000, now)}`, entity: c.backup }] : []),
      ...ups.map((u: PendingUpdate): Issue => ({ key: `u:${u.entity}`, level: 'warn', icon: 'mdi:package-up', title: u.name, detail: u.from && u.to ? `${u.from} → ${u.to}` : 'Update verfügbar', entity: u.entity })),
      ...reach.missing.map((m: Missing): Issue => ({ key: `m:${m.entity}`, level: 'warn', icon: 'mdi:help-circle-outline', title: m.entity, detail: 'im Dashboard eingetragen, in HA nicht gefunden' })),
    ];
    const sig = JSON.stringify([issues.map(i => [i.key, i.detail]), bats.map(b => [b.entity, b.name, b.level, b.low])]);
    if (sig !== this.signature) { this.signature = sig; this.drawIssues(issues); this.drawBatteries(bats); }

    const worst: Level = issues.some(i => i.level === 'bad') ? 'bad' : issues.length ? 'warn' : 'ok';
    this.card.dataset.state = worst;
    const glyph = this.card.querySelector('.badge ha-icon');
    if (glyph && !c.icon) glyph.setAttribute('icon', worst === 'ok' ? 'mdi:shield-check-outline' : 'mdi:shield-alert-outline');
    const parts: string[] = [];
    if (off) parts.push(`${off} ${off === 1 ? 'Gerät antwortet' : 'Geräte antworten'} nicht`);
    if (weak.length) parts.push(`${weak.length} ${weak.length === 1 ? 'Batterie' : 'Batterien'} schwach`);
    if (age !== undefined && age > backupLimit) parts.push('Backup zu alt');
    if (ups.length) parts.push(`${ups.length} ${ups.length === 1 ? 'Update wartet' : 'Updates warten'}`);
    if (reach.missing.length) parts.push(`${reach.missing.length} nicht gefunden`);
    setText(this.status!, parts.length ? parts.join(' · ') : `Alles in Ordnung · ${reach.checked} ${reach.checked === 1 ? 'Entität antwortet' : 'Entitäten antworten'}`);
  }

  private setTile(key: keyof typeof this.tiles, level: Level, value: string, sub: string) {
    const t = this.tiles[key];
    t.btn.dataset.s = level;
    setText(t.value, value);
    setText(t.sub, sub);
    setAttr(t.btn, 'aria-label', `${t.btn.querySelector('.hl-label')?.textContent}: ${value}, ${sub}`);
  }

  private drawIssues(list: Issue[]) {
    const box = this.issues!;
    box.replaceChildren();
    box.hidden = !list.length;
    for (const i of list) {
      const row = el('button', 'hl-issue') as HTMLButtonElement; row.type = 'button';
      row.dataset.s = i.level;
      const ic = el('span', 'hl-icon'); ic.append(icon(i.icon));
      const text = el('span', 'hl-text'); text.append(el('span', 'hl-title', i.title), el('span', 'hl-detail', i.detail));
      row.append(ic, text, icon('mdi:chevron-right'));
      row.addEventListener('click', () => i.entity ? moreInfo(this, i.entity) : i.path && navigate(i.path));
      row.disabled = !i.entity && !i.path;
      box.append(row);
    }
  }

  private drawBatteries(list: Battery[]) {
    this.batteryBlock!.hidden = !list.length;
    this.batteryList!.replaceChildren(...list.map(b => {
      const row = el('button', 'hl-bat') as HTMLButtonElement; row.type = 'button';
      row.dataset.s = b.low ? 'bad' : b.level !== undefined && b.level < 40 ? 'warn' : 'ok';
      const bar = el('span', 'hl-bar'); const fill = el('i'); bar.append(fill);
      setStyleProp(fill, '--p', `${b.level ?? (b.low ? 12 : 100)}%`);
      row.append(el('span', 'hl-bname', b.name), bar, el('span', 'hl-bval', b.level !== undefined ? pct(b.level) : b.low ? 'schwach' : 'OK'));
      setAttr(row, 'aria-label', `${b.name}: ${b.level !== undefined ? pct(b.level) : b.low ? 'Batterie schwach' : 'Batterie OK'}`);
      row.addEventListener('click', () => moreInfo(this, b.entity));
      return row;
    }));
  }
}

/** „heute 05:37“, „morgen 05:37“, sonst Datum. */
function nextLabel(t: number, now: number) {
  const d = new Date(t), today = new Date(now); today.setHours(0, 0, 0, 0);
  const time = d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
  if (t < today.getTime() + 86400000) return `heute ${time}`;
  if (t < today.getTime() + 2 * 86400000) return `morgen ${time}`;
  return `${d.toLocaleDateString('de-DE', { day: 'numeric', month: 'short' })} ${time}`;
}
