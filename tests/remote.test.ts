import { afterAll, afterEach, describe, expect, test } from 'bun:test';
import { GlobalRegistrator } from '@happy-dom/global-registrator';

GlobalRegistrator.register({ url: 'http://localhost/' });
afterAll(() => GlobalRegistrator.unregister());
afterEach(() => document.body.replaceChildren());
const { keyCommand, swipeKey, tvStatus, FlatwhiteRemoteCard, openRemoteSheet } = await import('../src/remote');
const { appLabel } = await import('../src/tv');
if (!customElements.get('flatwhite-remote-card')) customElements.define('flatwhite-remote-card', FlatwhiteRemoteCard);

const ent = (entity_id: string, state: string, attributes: Record<string, unknown> = {}) => ({ entity_id, state, attributes });
function fakeHass(states: Record<string, any>) {
  const calls: { domain: string; service: string; data: any }[] = [];
  const hass: any = {
    states, connection: { connected: true },
    entities: { 'remote.fernseher': { platform: 'philips_js' }, 'remote.chromecast_google_tv': { platform: 'androidtv_remote' } },
    callService: (domain: string, service: string, data: any) => { calls.push({ domain, service, data }); return Promise.resolve(); },
  };
  return { calls, hass };
}
const config = { keys: 'remote.chromecast_google_tv', volume: 'remote.fernseher', player: 'media_player.chromecast_google_tv', power: 'media_player.fernseher', ambilight: 'light.fernseher_ambilight',
  apps: [{ name: 'YouTube', app: 'com.google.android.youtube.tv' }, { name: 'IPTV', app: 'com.iptvo.app' }] };
const states = () => ({
  'media_player.fernseher': ent('media_player.fernseher', 'on'),
  'media_player.chromecast_google_tv': ent('media_player.chromecast_google_tv', 'on', { app_id: 'com.iptvo.app', app_name: 'com.iptvo.app' }),
  'light.fernseher_ambilight': ent('light.fernseher_ambilight', 'on'),
});

describe('Fernbedienung: Tasten', () => {
  test('Tastennamen je Gerät: Philips und Google TV', () => {
    const { hass } = fakeHass({});
    expect(keyCommand(hass, 'remote.fernseher', 'volup')).toBe('VolumeUp');
    expect(keyCommand(hass, 'remote.fernseher', 'ok')).toBe('Confirm');
    expect(keyCommand(hass, 'remote.chromecast_google_tv', 'up')).toBe('DPAD_UP');
    expect(keyCommand(hass, 'remote.unbekannt', 'back')).toBe('BACK');
  });
  test('Wischen: Richtung ab 28 px, sonst keine', () => {
    expect(swipeKey(40, 5)).toBe('right');
    expect(swipeKey(-40, 10)).toBe('left');
    expect(swipeKey(3, -50)).toBe('up');
    expect(swipeKey(0, 60)).toBe('down');
    expect(swipeKey(10, 10)).toBeNull();
  });
});

describe('Fernbedienung: Zustand', () => {
  test('an mit App und Titel, aus, nicht erreichbar', () => {
    expect(tvStatus(ent('mp.tv', 'on'), ent('mp.cc', 'on', { app_name: 'com.netflix.ninja', media_title: 'Dark' })).text).toBe('An · Netflix · Dark');
    expect(tvStatus(ent('mp.tv', 'off'), ent('mp.cc', 'on')).text).toBe('Aus');
    expect(tvStatus(ent('mp.tv', 'unavailable'), undefined).text).toBe('Nicht erreichbar');
    expect(tvStatus(undefined, undefined).down).toBe(true);
  });
  test('Systemdienste haben keinen Namen, bekannte Apps ihren', () => {
    expect(appLabel('com.google.android.tv.remote.service')).toBe('');
    expect(appLabel('com.iptvo.app')).toBe('IPTV');
    expect(appLabel('com.smartdevice.tv.aircast')).toBe('AirPlay');
    expect(appLabel('2C6A6E3D')).toBe('YouTube');
  });
});

describe('Fernbedienung: Karte und Fenster', () => {
  test('Karte zeigt die App, Apps starten per play_media, Lautstärke geht an den Fernseher', async () => {
    const { hass, calls } = fakeHass(states());
    const card = document.createElement('flatwhite-remote-card') as any;
    card.setConfig(config);
    document.body.append(card);
    card.hass = hass;
    const root = card.shadowRoot!;
    expect(root.querySelector('.tv-screen-app')!.textContent).toBe('IPTV');
    expect(root.querySelector('.status')!.textContent).toBe('An · IPTV');
    expect(root.querySelector('.tv-app.active')!.textContent).toContain('IPTV');
    (root.querySelector('.tv-app[data-app="com.google.android.youtube.tv"]') as HTMLButtonElement).click();
    expect(calls.at(-1)).toEqual({ domain: 'media_player', service: 'play_media', data: { entity_id: 'media_player.chromecast_google_tv', media_content_type: 'app', media_content_id: 'com.google.android.youtube.tv' } });
    // Tastatur-Klick (detail 0) auf „Lauter“
    const up = root.querySelector('[aria-label="Lauter"]') as HTMLButtonElement;
    up.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 0 }));
    expect(calls.at(-1)).toEqual({ domain: 'remote', service: 'send_command', data: { entity_id: 'remote.fernseher', command: 'VolumeUp' } });
    (root.querySelector('.tv-power') as HTMLButtonElement).click();
    expect(calls.at(-1)).toEqual({ domain: 'media_player', service: 'turn_off', data: { entity_id: 'media_player.fernseher' } });
  });

  test('das große Fenster: Steuerkreuz an Google TV, Ambilight umschalten', () => {
    const { hass, calls } = fakeHass(states());
    const host = document.createElement('div'); document.body.append(host);
    const opener = document.createElement('button'); host.append(opener);
    const sheet = openRemoteSheet(opener, hass, config, { dark: true, onyx: false }) as any;
    const root = sheet.shadowRoot!;
    expect(root.querySelector('.rs-state')!.textContent).toBe('An · IPTV');
    const ok = root.querySelector('.rs-ok') as HTMLButtonElement;
    ok.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 0 }));
    expect(calls.at(-1)!.data).toEqual({ entity_id: 'remote.chromecast_google_tv', command: 'DPAD_CENTER' });
    const ambi = [...root.querySelectorAll('.rs-chip')].find((b: any) => b.textContent.includes('Ambilight')) as HTMLButtonElement;
    expect(ambi.classList.contains('on')).toBe(true);
    ambi.click();
    expect(calls.at(-1)).toEqual({ domain: 'homeassistant', service: 'toggle', data: { entity_id: 'light.fernseher_ambilight' } });
  });
});
