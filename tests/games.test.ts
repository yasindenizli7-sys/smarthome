import { afterAll, afterEach, describe, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/' });
afterAll(() => GlobalRegistrator.unregister());
afterEach(() => document.body.replaceChildren());

const { FlatwhiteControlsCard } = await import('../src/extras');
const { FlatwhiteHomeCard } = await import('../src/home');
if (!customElements.get('flatwhite-controls-card')) customElements.define('flatwhite-controls-card', FlatwhiteControlsCard);
if (!customElements.get('flatwhite-home-card')) customElements.define('flatwhite-home-card', FlatwhiteHomeCard);

const ent = (entity_id: string, state: string, attributes: Record<string, unknown> = {}) =>
  ({ entity_id, state, attributes, last_changed: new Date().toISOString(), last_updated: new Date().toISOString() });
const hass = (console: ReturnType<typeof ent>): any => ({
  connection: { connected: true },
  states: { [console.entity_id]: console },
  entities: {}, devices: {}, areas: {},
  callService: async () => {},
  callWS: async () => ({}),
});
const playing = ent('media_player.konsole', 'playing', { media_title: 'Weltraum-Rennen', entity_picture: '/api/media_player_proxy/media_player.konsole?token=x', device_class: 'receiver' });

describe('Spielkonsole in der Steuerung', () => {
  const setup = (state: ReturnType<typeof ent>) => {
    const card = document.createElement('flatwhite-controls-card') as any;
    card.setConfig({ title: 'Konsole', items: [{ entity: 'media_player.konsole', name: 'Konsole' }] });
    document.body.append(card);
    card.hass = hass(state);
    return card.shadowRoot as ShadowRoot;
  };

  test('beim Spielen: Spieltitel und Cover', () => {
    const root = setup(playing);
    expect(root.querySelector('.app-state')!.textContent).toBe('Spielt · Weltraum-Rennen');
    const pic = root.querySelector('.app-icon') as HTMLElement;
    expect(pic.classList.contains('pic')).toBe(true);
    expect(pic.style.backgroundImage).toContain('media_player_proxy');
    expect(root.querySelector('.ctl')!.classList.contains('on')).toBe(true);
  });

  test('aus: „Aus“ und kein Cover', () => {
    const root = setup(ent('media_player.konsole', 'off'));
    expect(root.querySelector('.app-state')!.textContent).toBe('Aus');
    expect((root.querySelector('.app-icon') as HTMLElement).classList.contains('pic')).toBe(false);
    expect(root.querySelector('.ctl')!.classList.contains('on')).toBe(false);
  });

  test('an, aber kein Spiel: „An“', () => {
    const root = setup(ent('media_player.konsole', 'on'));
    expect(root.querySelector('.app-state')!.textContent).toBe('An');
  });
});

describe('Spielkonsole in der Übersicht', () => {
  const setup = async (state: ReturnType<typeof ent>) => {
    const home = document.createElement('flatwhite-home-card') as any;
    home.setConfig({ games: [{ entity: 'media_player.konsole', name: 'PS5' }] });
    document.body.append(home);
    home.hass = hass(state);
    await new Promise(r => setTimeout(r, 15));
    return home.shadowRoot as ShadowRoot;
  };

  test('beim Spielen erscheint ein Hinweis mit Spiel, Konsole und Cover', async () => {
    const root = await setup(playing);
    const act = root.querySelector('.activity[data-key="game-media_player.konsole"]')!;
    expect(act).toBeTruthy();
    expect(act.querySelector('.activity-title')!.textContent).toBe('Weltraum-Rennen');
    expect(act.querySelector('.activity-detail')!.textContent).toBe('PS5');
    expect(act.querySelector('img')!.getAttribute('src')).toContain('media_player_proxy');
  });

  test('ohne Spiel kein Hinweis', async () => {
    const root = await setup(ent('media_player.konsole', 'on'));
    expect(root.querySelector('.activity[data-key="game-media_player.konsole"]')).toBeNull();
  });
});
