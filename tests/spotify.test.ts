import { afterAll, afterEach, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/' });
afterAll(() => GlobalRegistrator.unregister());
afterEach(() => document.body.replaceChildren());
const { FlatwhiteSpotifyCard, clock, playhead } = await import('../src/extras');
if (!customElements.get('flatwhite-spotify-card')) customElements.define('flatwhite-spotify-card', FlatwhiteSpotifyCard);

test('Zeitanzeige', () => {
  expect(clock(0)).toBe('0:00');
  expect(clock(187.9)).toBe('3:07');
  expect(clock(3735)).toBe('1:02:15');
  expect(clock(undefined)).toBe('–:––');
});

test('Songposition läuft zwischen den HA-Meldungen weiter, aber nur beim Abspielen', () => {
  const at = '2026-12-09T10:00:00Z', now = Date.parse(at) + 5000;
  const e = (state: string) => ({ entity_id: 'media_player.spotify', state, attributes: { media_position: 60, media_duration: 62, media_position_updated_at: at } }) as any;
  expect(playhead(e('playing'), now)).toBe(62);
  expect(playhead(e('paused'), now)).toBe(60);
});

function mount(state: string, attributes: Record<string, unknown>) {
  const calls: { domain: string; service: string; data: any }[] = [];
  const card = new FlatwhiteSpotifyCard();
  card.setConfig({ device: 'media_player.chromecast' });
  document.body.append(card);
  card.hass = {
    states: { 'media_player.spotify': { entity_id: 'media_player.spotify', state, attributes: { friendly_name: 'Spotify', ...attributes } } },
    connection: { connected: true },
    callService: (domain: string, service: string, data: any) => { calls.push({ domain, service, data }); return Promise.resolve(); },
    callWS: () => Promise.resolve({ playlists: [] }),
  } as any;
  const q = (label: string) => card.shadowRoot!.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`)!;
  return { card, calls, q };
}

test('Player-Tasten schicken die passenden Befehle an media_player.spotify', () => {
  const { calls, q, card } = mount('playing', { media_title: 'Song', media_artist: 'Band', shuffle: false, repeat: 'off', volume_level: 0.5, source: 'Wohnzimmer', source_list: ['Wohnzimmer', 'iPhone'] });
  q('Nächster Song').click();
  q('Vorheriger Song').click();
  q('Pause').click();
  q('Zufallswiedergabe').click();
  q('Wiederholen aus').click();
  expect(calls.map(c => c.service)).toEqual(['media_next_track', 'media_previous_track', 'media_pause', 'shuffle_set', 'repeat_set']);
  expect(calls.every(c => c.domain === 'media_player' && c.data.entity_id === 'media_player.spotify')).toBe(true);
  expect(calls[3].data.shuffle).toBe(true);
  expect(calls[4].data.repeat).toBe('all');
  // Pause wird sofort angezeigt, auch bevor HA antwortet
  expect(q('Abspielen')).toBeTruthy();
  expect(card.shadowRoot!.querySelector('.sp-now-title')!.textContent).toBe('Song');
});

test('Ohne laufenden Song: nur Abspielen ist bedienbar', () => {
  const { q } = mount('idle', { source_list: ['Wohnzimmer'] });
  expect(q('Abspielen').disabled).toBe(false);
  expect(q('Nächster Song').disabled).toBe(true);
});
