/*! Flatwhite DE | MIT License | Copyright (c) 2026 Fabio Petriccione (Flatwhite, github.com/flatwhiteflow/flatwhite-ha) | Copyright (c) 2026 Flatwhite DE contributors | Full license text: LICENSE in the source repository */
function r(e,t="",i){let n=document.createElement(e);if(t)n.className=t;if(i!==void 0)n.textContent=i;return n}function N(e){let t=document.createElement("ha-icon");return t.setAttribute("icon",e),t}function X(e,t,i,n="icon-button"){let a=r("button",n);return a.type="button",a.setAttribute("aria-label",e),a.title=e,a.append(N(t)),a.addEventListener("click",i),a}function K(e,t){if(t)e.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}function Le(e){return!e||e==="unknown"||e==="unavailable"?"Nicht verfügbar":e.replace(/_/g," ").replace(/^./,(t)=>t.toUpperCase())}function P(e){return!!e&&e.connection?.connected!==!1}function Me(e){if(!e)return;let t=e.state;if(t!=="unknown"&&t!=="unavailable"&&t!==""&&t!==void 0&&Number.isFinite(Number(t)))return;return e.attributes?.icon==="mdi:alert"?"Ventil anlernen":"Ventil meldet sich nicht"}function pe(e,t){e.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}function Ue(e){try{return JSON.parse(localStorage.getItem(e)||"{}")}catch{return{}}}function We(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function st(e){let t=e;if(!t||t.tagName!=="INPUT"||t.type!=="range")return;let i=Number(t.min||0),n=Number(t.max||100);t.style.setProperty("--v",`${Math.max(0,Math.min(100,(Number(t.value)-i)/(n-i||1)*100))}%`)}function Rt(e){for(let t of e.querySelectorAll("input[type=range]"))st(t)}function ot(e,t=300){let i=0,n,a=0;return(s,o=!1)=>{if(a=s,n!==void 0)clearTimeout(n),n=void 0;let d=()=>{i=Date.now(),n=void 0,e(a)},l=t-(Date.now()-i);if(o||l<=0)d();else n=window.setTimeout(d,l)}}var di=new WeakMap;function y(e,t){if(e.textContent!==t)di.delete(e),e.textContent=t}function U(e,t,i){if(di.get(e)===t)return;e.replaceChildren(...i()),di.set(e,t)}function V(e,t,i){if(e.getAttribute(t)!==i)e.setAttribute(t,i)}function q(e,t,i){if(e.style.getPropertyValue(t)!==i)e.style.setProperty(t,i)}var wn=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
button { font: inherit; cursor: pointer; border: 0; color: inherit; }
button:disabled { cursor: default; opacity: .45; }
button:focus-visible { outline: 3px solid var(--focus, #7aa7ff); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }
[hidden] { display: none !important; }

.extra { height: 100%; display: flex; flex-direction: column; gap: 16px; padding: 22px; min-width: 0; --hot: #ff7a45; --cool: #4aa3ff; --ok: #30b864; }
.extra.dark { --hot: #ff9a6b; --cool: #7cbcff; --ok: #5ad48a; }
/* Im Dunkeln ist --raised durchscheinend: die Mitte der Anzeige braucht eine feste Fläche, sonst liegt „57°“ auf dem Farbring. */
.extra.dark .gauge::after { background: #2b2521; }

header { display: flex; align-items: center; gap: 13px; }
.badge { width: 42px; height: 42px; border-radius: 14px; display: grid; place-items: center; background: var(--well); flex: none; }
.badge ha-icon { --mdc-icon-size: 22px; }
.titles { flex: 1; min-width: 0; }
.title { display: block; margin: 0; padding: 0; background: none; text-align: left; font-size: 21px; font-weight: 650; letter-spacing: -.022em; }
.status { margin: 3px 0 0; font-size: 13px; font-weight: 550; color: var(--muted); white-space: pre-line; }
.chip { font-size: 12px; font-weight: 650; color: var(--muted); background: var(--well); border-radius: 999px; padding: 6px 11px; white-space: nowrap; font-variant-numeric: tabular-nums; }
.chip.hot { color: #fff; background: var(--hot); }

.primary, .secondary, .toggle-chip { display: inline-flex; align-items: center; justify-content: center; gap: 7px; border-radius: 999px; padding: 11px 16px; font-size: 14px; font-weight: 650; transition: transform .15s ease, background-color .2s ease, color .2s ease; }
.primary { background: var(--primary); color: var(--primary-fg); }
.secondary, .toggle-chip { background: var(--well); color: var(--fg); }
.primary:active:not(:disabled), .secondary:active:not(:disabled), .toggle-chip:active:not(:disabled) { transform: scale(.96); }
.round { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; background: var(--well); }
.round.on { background: var(--active); color: var(--active-fg); }

/* Boiler */
.boiler .badge ha-icon { color: var(--muted); }
.boiler.heating .badge { background: color-mix(in srgb, var(--hot) 22%, transparent); }
.boiler.heating .badge ha-icon { color: var(--hot); animation: pulse 1.6s ease-in-out infinite; }
.stage { display: flex; align-items: center; gap: 20px; flex: 1; }
.gauge { --p: 0; width: clamp(118px, 34cqi, 156px); aspect-ratio: 1; border-radius: 50%; flex: none; display: grid; place-items: center; position: relative;
  background: conic-gradient(from 225deg, var(--cool) 0%, var(--hot) calc(var(--p) * .75%), var(--track) calc(var(--p) * .75%), var(--track) 75%, transparent 75%);
  transition: background .8s ease; }
.gauge::after { content: ''; position: absolute; inset: 11px; border-radius: 50%; background: var(--raised); box-shadow: inset 0 1px 0 var(--rim-soft); }
.gauge-inner { position: relative; z-index: 1; text-align: center; }
.gauge-value { font-size: clamp(30px, 10cqi, 40px); font-weight: 700; letter-spacing: -.04em; font-variant-numeric: tabular-nums; }
.gauge-label { font-size: 12px; font-weight: 600; color: var(--muted); }
.side { display: flex; flex-direction: column; gap: 10px; min-width: 0; flex: 1; }
.stepper { display: flex; align-items: center; gap: 10px; background: var(--well); border-radius: 999px; padding: 5px; align-self: flex-start; }
.step-read { display: flex; flex-direction: column; align-items: center; min-width: 64px; line-height: 1.1; }
.step-label { font-size: 11px; font-weight: 600; color: var(--muted); }
.step-value { font-size: 17px; font-weight: 700; font-variant-numeric: tabular-nums; }
.fact { font-size: 13px; color: var(--muted); font-weight: 550; }
.fact.heat-state { display: flex; align-items: center; gap: 7px; font-weight: 650; }
.fact.heat-state::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: currentColor; opacity: .45; flex: none; }
.fact.heat-state.on { color: var(--hot); }
.fact.heat-state.on::before { background: var(--hot); opacity: 1; animation: pulse 1.6s ease-in-out infinite; }
.actions { display: flex; flex-wrap: wrap; gap: 8px; }
.actions .wide { flex: 1 1 130px; }
/* Schmale Karte: „Jetzt aufheizen“ über die ganze Breite, darunter Stopp und Sparautomatik nebeneinander. */
@container (max-width: 460px) {
  .actions { display: grid; grid-template-columns: 1fr 1fr; }
  .actions > .primary { grid-column: 1 / -1; }
  .actions > button { white-space: nowrap; justify-content: center; }
}
.primary.busy { background: var(--hot); color: #fff; }
.toggle-chip.on { background: color-mix(in srgb, var(--ok) 24%, transparent); color: var(--ok); }

/* Türen */
.door-list { display: flex; flex-direction: column; gap: 12px; }
.door { display: flex; align-items: center; gap: 14px; padding: 10px; border-radius: 22px; background: var(--well); transition: box-shadow .3s ease; }
.door.ringing { box-shadow: 0 0 0 2px var(--hot), 0 0 26px -6px var(--hot); animation: ring 1.2s ease-in-out infinite; }
.snapshot { position: relative; width: clamp(96px, 30cqi, 150px); aspect-ratio: 16 / 10; border-radius: 15px; overflow: hidden; padding: 0; background: #0006; flex: none; }
.snapshot img { width: 100%; height: 100%; object-fit: cover; display: block; }
.live-tag { position: absolute; left: 7px; top: 7px; font-size: 9.5px; font-weight: 800; letter-spacing: .08em; color: #fff; background: #ff3b30; border-radius: 6px; padding: 2px 5px; }
.door-info { flex: 1; min-width: 0; }
.door-name { font-size: 16px; font-weight: 650; }
.door-when { font-size: 12.5px; color: var(--muted); margin-top: 2px; }
.door-shots { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; margin-top: -4px; }
.door-shot { position: relative; padding: 0; border-radius: 18px; overflow: hidden; aspect-ratio: 16 / 10; background: #0006; text-align: left; color: #fff; }
.door-shot img { width: 100%; height: 100%; object-fit: cover; display: block; }
.shot-cap { position: absolute; inset: auto 0 0 0; display: flex; justify-content: space-between; align-items: baseline; gap: 6px; padding: 18px 10px 8px; font-size: 12px; background: linear-gradient(to top, #000a, #0000); }
.shot-name { font-weight: 700; }
.shot-time { opacity: .85; white-space: nowrap; }
.door.ringing .door-when { color: var(--hot); font-weight: 700; }
.open { flex: none; }
.open.armed { background: var(--hot); color: #fff; }
.open.done { background: var(--ok); color: #fff; }
@container (max-width: 470px) { .door { flex-wrap: wrap; } .open { width: 100%; } }

/* Geräte */
.app-list { display: flex; flex-direction: column; gap: 10px; }
.app { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 20px; background: var(--well); }
.app-icon { width: 40px; height: 40px; border-radius: 13px; display: grid; place-items: center; background: var(--raised); flex: none; }
.app.running .app-icon ha-icon { color: var(--active); }
.app.off { opacity: .6; }
.app.house { background: color-mix(in srgb, var(--active) 18%, var(--well)); }
.app.house .app-icon ha-icon { color: var(--active); }
.app.house .app-value { font-size: 16px; }
.app-info { flex: 1; min-width: 0; }
.app-name { font-size: 15px; font-weight: 650; }
.app-state { font-size: 12px; color: var(--muted); }
.app.running .app-state { color: var(--ok); font-weight: 650; }
.app-bar { height: 4px; border-radius: 4px; background: var(--track); margin-top: 6px; overflow: hidden; }
.app-bar span { display: block; height: 100%; width: 0; border-radius: inherit; background: var(--active); transition: width .6s ease; }
.app-value { text-align: right; font-size: 14px; font-weight: 700; font-variant-numeric: tabular-nums; white-space: pre-line; line-height: 1.35; }

@keyframes pulse { 50% { opacity: .55; } }
@keyframes ring { 50% { box-shadow: 0 0 0 2px var(--hot), 0 0 40px -4px var(--hot); } }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }

/* Steuerung */
.ctl-list { display: flex; flex-direction: column; gap: 8px; }
/* Breite Karte (volle Zeile): Zeilen nebeneinander statt einer langen Liste. */
@container (min-width: 760px) {
  .ctl-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); }
  /* Zeilen mit Plus/Minus brauchen mehr Platz für den Namen. */
  .ctl-list:has(.stepper) { grid-template-columns: repeat(auto-fill, minmax(400px, 1fr)); }
}
.ctl { display: flex; align-items: center; gap: 12px; padding: 8px 10px 8px 8px; border-radius: 20px; background: var(--well); transition: box-shadow .2s ease; }
.ctl .app-icon { width: 38px; height: 38px; }
.ctl.on .app-icon ha-icon { color: var(--active); }
.ctl.unavailable { opacity: .55; }
.ctl.armed { box-shadow: 0 0 0 2px var(--hot); }
.ctl.armed .app-state { color: var(--hot); font-weight: 650; }
.switch { position: relative; width: 50px; height: 30px; border-radius: 999px; background: var(--track); flex: none; padding: 0; transition: background-color .2s ease; }
.switch .knob { position: absolute; left: 3px; top: 3px; width: 24px; height: 24px; border-radius: 50%; background: var(--raised); box-shadow: 0 2px 6px -2px var(--drop); transition: transform .2s ease; }
.switch.on { background: var(--active); }
.switch.on .knob { transform: translateX(20px); }
.stepper.small { padding: 3px; gap: 6px; flex: none; }
.stepper.small .round { width: 30px; height: 30px; }
.stepper.small .step-value { min-width: 54px; text-align: center; font-size: 14px; }
.ctl-select { font: inherit; font-size: 13px; color: var(--fg); background: var(--raised); border: 0; border-radius: 12px; padding: 7px 10px; max-width: 45%; }
.ctl .app-name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

/* Eingebettete Karten */
.embed-host { min-width: 0; display: flex; justify-content: center; }
.embed-host > * { width: 100%; --ha-card-background: transparent; --card-background-color: transparent; --ha-card-box-shadow: none; --ha-card-border-width: 0; --primary-text-color: var(--fg); --secondary-text-color: var(--muted); --secondary-background-color: var(--well); }
.embed-error { color: var(--muted); font-size: 13px; padding: 12px; }

.ctl-press { padding: 9px 14px; font-size: 13px; flex: none; }
.ctl.done .app-state { color: var(--ok); font-weight: 650; }

/* Spotify-Karte */
.sp-body { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
.sp-hint { color: var(--muted); font-size: 14px; padding: 18px 4px; }
.sp-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 14px; }
.sp-tile { display: flex; flex-direction: column; gap: 7px; background: none; text-align: left; padding: 0; }
.sp-tile:active { transform: scale(.97); }
.sp-cover { width: 100%; aspect-ratio: 1; border-radius: 14px; background: var(--well) center/cover no-repeat; box-shadow: 0 6px 18px -8px rgba(0,0,0,.45); }
.sp-cover-liked { display: grid; place-items: center; background: linear-gradient(135deg, #4aa3ff, #a24bff); }
.sp-cover-liked ha-icon { --mdc-icon-size: 40px; color: #fff; }
.sp-name { font-size: 13px; font-weight: 600; line-height: 1.25; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.sp-bar { display: flex; align-items: center; gap: 10px; }
.sp-back { background: var(--well); color: var(--fg); }
.sp-pl-name { font-size: 17px; font-weight: 700; letter-spacing: -.02em; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.sp-track-list { display: flex; flex-direction: column; gap: 4px; max-height: 60vh; overflow-y: auto; margin: 0 -6px; padding: 0 6px; }
.sp-track { display: flex; align-items: center; gap: 12px; padding: 8px; border-radius: 14px; background: none; text-align: left; }
.sp-track:active { transform: scale(.98); }
.sp-track.playing { background: color-mix(in srgb, var(--ok) 20%, transparent); }
.sp-thumb { width: 44px; height: 44px; border-radius: 9px; background: var(--well) center/cover no-repeat; flex: none; }
.sp-track-meta { flex: 1; min-width: 0; }
.sp-track-title { font-size: 14px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.sp-track.playing .sp-track-title { color: var(--ok); }
.sp-track-artist { font-size: 12px; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.sp-eq { display: none; gap: 2px; align-items: flex-end; height: 16px; flex: none; }
.sp-track.playing .sp-eq { display: flex; }
.sp-eq span { width: 3px; height: 100%; background: var(--ok); border-radius: 2px; animation: sp-eq 1s ease-in-out infinite; }
.sp-eq span:nth-child(2) { animation-delay: .2s; } .sp-eq span:nth-child(3) { animation-delay: .4s; }
@keyframes sp-eq { 0%,100% { height: 35%; } 50% { height: 100%; } }

/* Heizungs-Abgleich */
.balance { --bad: #ff453a; --warm: #ff9f0a; }
.balance.dark { --bad: #ff6961; --warm: #ffb340; }
.balance .badge ha-icon { color: var(--ok); transition: color .3s ease; }
.balance[data-state="warm"] .badge ha-icon { color: var(--warm); }
.balance[data-state="cold"] .badge ha-icon { color: var(--bad); }
.balance[data-state="cold"] .badge { background: color-mix(in srgb, var(--bad) 18%, var(--well)); }
.bal-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; }
.bal { --c: var(--muted); display: flex; align-items: flex-start; gap: 12px; padding: 12px 14px 12px 12px; border-radius: 22px; background: var(--well); text-align: left; font: inherit; color: inherit; border: 0; cursor: pointer; transition: transform .15s ease, box-shadow .3s ease, background-color .3s ease; min-width: 0; }
.bal:active { transform: scale(.98); }
.bal[data-v="ok"] { --c: var(--ok); }
.bal[data-v="limit"] { --c: var(--warm); }
.bal[data-v="warm"] { --c: var(--warm); }
.bal[data-v="cold"] { --c: var(--bad); box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--bad) 55%, transparent); }
.bal[data-v="heating"] { --c: var(--cool); }
.bal[data-v="over"] { --c: color-mix(in srgb, var(--warm) 55%, var(--muted)); }
.bal[data-v="pause"] { --c: var(--muted); }
.bal-icon { width: 40px; height: 40px; border-radius: 14px; display: grid; place-items: center; flex: none; background: color-mix(in srgb, var(--c) 16%, var(--raised)); transition: background-color .3s ease; }
.bal-icon ha-icon { --mdc-icon-size: 21px; color: var(--c); transition: color .3s ease; }
.bal-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; }
.bal-top { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.bal-name { font-size: 15px; font-weight: 650; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.bal-now { font-size: 22px; font-weight: 700; letter-spacing: -.03em; font-variant-numeric: tabular-nums; line-height: 1; }
.bal-mid { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.bal-verdict { display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 650; color: var(--c); white-space: nowrap; }
.bal-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 3px color-mix(in srgb, var(--c) 22%, transparent); flex: none; }
.bal[data-v="cold"] .bal-dot, .bal[data-v="heating"] .bal-dot { animation: pulse 1.6s ease-in-out infinite; }
.bal-goal { font-size: 12px; font-weight: 550; color: var(--muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
.bal-meter { display: flex; align-items: center; gap: 9px; margin-top: 2px; }
.bal-track { flex: 1; height: 6px; border-radius: 6px; background: var(--track); overflow: hidden; }
.bal-track span { display: block; height: 100%; width: 0; border-radius: inherit; background: linear-gradient(90deg, color-mix(in srgb, var(--c) 55%, transparent), var(--c)); transition: width .6s ease; }
.bal-valve { font-size: 11.5px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
.bal-valve.on { color: var(--hot); }
.bal-valve.fault { color: var(--s-warn, #ff9f0a); white-space: normal; }
.bal-curve { display: flex; flex-direction: column; gap: 8px; }
.bal-curve-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; padding: 0 4px; font-size: 12px; font-weight: 650; color: var(--muted); }
.bal-curve-title { color: var(--fg); font-size: 13px; }
.bal-curve-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 8px; }
.bal-cv { display: flex; flex-direction: column; gap: 2px; padding: 10px 12px; border-radius: 16px; background: var(--well); text-align: left; font: inherit; color: inherit; border: 0; }
button.bal-cv { cursor: pointer; transition: transform .15s ease; }
button.bal-cv:active { transform: scale(.97); }
.bal-cv-label { font-size: 11px; font-weight: 600; color: var(--muted); }
.bal-cv-value { font-size: 18px; font-weight: 700; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.bal-hint { margin: 0; font-size: 13px; line-height: 1.45; font-weight: 550; color: var(--muted); padding: 11px 14px; border-radius: 16px; background: color-mix(in srgb, var(--well) 60%, transparent); }
.balance[data-state="cold"] .bal-hint { color: var(--fg); background: color-mix(in srgb, var(--bad) 12%, var(--well)); }
.balance[data-state="warm"] .bal-hint { color: var(--fg); background: color-mix(in srgb, var(--warm) 12%, var(--well)); }

/* Spotify-Player */
.spotify .badge ha-icon { color: #1db954; }
.sp-player { --sp-green: #1db954; position: relative; isolation: isolate; overflow: hidden; display: flex; flex-direction: column; gap: 14px; padding: 16px; border-radius: 26px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low, transparent); }
.sp-player::before { content: ''; position: absolute; inset: -40px; z-index: -1; background: var(--sp-art) center/cover no-repeat; filter: blur(42px) saturate(1.5); opacity: .55; transform: scale(1.1); transition: opacity .6s ease; }
.sp-player.idle::before { opacity: 0; }
.sp-top { display: flex; align-items: center; gap: 16px; min-width: 0; }
.sp-art { width: clamp(84px, 26cqi, 128px); aspect-ratio: 1; flex: none; border-radius: 18px; display: grid; place-items: center; background: linear-gradient(135deg, color-mix(in srgb, var(--sp-green) 70%, #0b3), #0e5a2c) center/cover no-repeat; box-shadow: 0 14px 30px -14px rgba(0,0,0,.55); transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.sp-art ha-icon { --mdc-icon-size: 40px; color: #fff; opacity: .9; }
.sp-art.has-art ha-icon { display: none; }
.sp-player:not(.playing) .sp-art.has-art { transform: scale(.94); }
.sp-now { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.sp-now-title { font-size: clamp(18px, 5.4cqi, 24px); font-weight: 700; letter-spacing: -.025em; line-height: 1.15; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.sp-now-artist { font-size: 14px; font-weight: 550; color: var(--muted); overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.sp-player.idle .sp-now-artist { font-size: 13px; }
.sp-source { display: inline-flex; align-items: center; gap: 6px; align-self: flex-start; margin-top: 6px; padding: 5px 10px 5px 9px; border-radius: 999px; background: color-mix(in srgb, var(--sp-green) 16%, var(--raised)); color: var(--sp-green); max-width: 100%; }
.sp-source[hidden] { display: none; }
.sp-source ha-icon { --mdc-icon-size: 16px; flex: none; }
.sp-source select { font: inherit; font-size: 12.5px; font-weight: 650; color: inherit; background: none; border: 0; padding: 0; min-width: 0; max-width: 100%; text-overflow: ellipsis; cursor: pointer; }
.sp-time { display: flex; flex-direction: column; gap: 5px; }
.sp-progress { height: 6px; border-radius: 6px; background: color-mix(in srgb, var(--fg) 14%, transparent); overflow: hidden; cursor: pointer; position: relative; }
.sp-progress::after { content: ''; position: absolute; inset: -8px 0; }
.sp-progress span { display: block; height: 100%; width: 0; border-radius: inherit; background: var(--fg); transition: width 1s linear; }
.sp-player.idle .sp-time { opacity: .4; }
.sp-times { display: flex; justify-content: space-between; font-size: 11.5px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; min-height: 14px; }
.sp-controls { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 0 4px; }
.sp-ctl { width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; background: none; color: var(--fg); transition: transform .15s ease, background-color .2s ease, color .2s ease, opacity .2s ease; }
.sp-ctl ha-icon { --mdc-icon-size: 30px; }
.sp-ctl:active:not(:disabled) { transform: scale(.88); }
.sp-ctl:disabled { opacity: .3; }
.sp-small { width: 40px; height: 40px; color: var(--muted); }
.sp-small ha-icon { --mdc-icon-size: 21px; }
.sp-small.on { color: var(--sp-green); background: color-mix(in srgb, var(--sp-green) 15%, transparent); }
.sp-play { width: 66px; height: 66px; background: #12161d; color: #fff; box-shadow: 0 10px 24px -10px rgba(0,0,0,.5); }
.dark .sp-play { background: #faf3ec; color: #17130f; }
.sp-play:disabled { opacity: .45; }
.sp-play ha-icon { --mdc-icon-size: 34px; }
.sp-player.playing .sp-play, .dark .sp-player.playing .sp-play { background: var(--sp-green); color: #fff; }
.sp-volume { display: flex; align-items: center; gap: 8px; }
.sp-volume .sp-small { width: 32px; height: 32px; }
.sp-vol-max { color: var(--muted); display: grid; place-items: center; }
.sp-vol-max ha-icon { --mdc-icon-size: 19px; }
.sp-volume input { --h: 24px; --fill: color-mix(in srgb, var(--fg) 78%, transparent); flex: 1; min-width: 0; }
.sp-volume input:disabled { opacity: .4; cursor: default; }
.sp-more { align-self: center; margin-top: 2px; }
.sp-section { margin: 4px 2px -4px; font-size: 13px; font-weight: 700; letter-spacing: .02em; text-transform: uppercase; color: var(--muted); }

/* Strom-Skala */
.strom { --rest: color-mix(in srgb, var(--muted) 55%, transparent); --s-warn: #ff9f0a; --s-bad: #ff453a; gap: 14px; }
.strom.dark { --s-warn: #ffb340; --s-bad: #ff6961; }
.strom .badge ha-icon { color: #f2b233; }
.strom[data-state="over"] .badge { background: color-mix(in srgb, var(--hot) 20%, var(--well)); }
.strom[data-state="over"] .badge ha-icon { color: var(--hot); }
.strom .chip.ok { color: var(--ok); background: color-mix(in srgb, var(--ok) 15%, var(--well)); }
.st-scale { position: relative; padding: 4px 0; }
.st-track { display: flex; gap: 2px; height: 24px; border-radius: 12px; overflow: hidden; background: var(--well); }
.st-seg { flex: 0 0 0; height: 100%; min-width: 0; background: var(--c); transition: flex-basis .45s ease; }
.st-mark { position: absolute; top: 0; bottom: 0; left: var(--x); width: 3px; margin-left: -1.5px; border-radius: 2px; background: var(--fg); box-shadow: 0 0 0 2px var(--raised); }
.st-legend { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 8px 22px; }
.st-item { display: flex; align-items: center; gap: 8px; min-width: 0; padding: 0; background: none; font-size: 13px; text-align: left; }
.st-dot { width: 10px; height: 10px; border-radius: 3px; flex: none; background: var(--c); }
.st-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 550; }
.st-val { font-weight: 650; font-variant-numeric: tabular-nums; white-space: nowrap; }
.st-pct { width: 42px; flex: none; white-space: nowrap; text-align: right; font-size: 12px; color: var(--muted); font-variant-numeric: tabular-nums; }
.st-sub { margin-top: 4px; font-size: 12px; font-weight: 650; color: var(--muted); letter-spacing: .01em; }
.st-days-wrap { position: relative; height: 126px; }
.st-days { display: grid; grid-template-columns: repeat(var(--n, 14), minmax(0, 1fr)); gap: 4px; height: 100%; }
.st-day { display: flex; flex-direction: column; gap: 4px; min-width: 0; padding: 0; background: none; border-radius: 8px; }
.st-col { flex: 1; display: flex; align-items: flex-end; min-height: 0; }
.st-stack { width: 100%; height: var(--h, 0%); display: flex; flex-direction: column-reverse; gap: 2px; border-radius: 6px; overflow: hidden; opacity: .5; transition: height .45s ease, opacity .2s ease; }
.st-stack span { flex: var(--v, 0) 1 0; min-height: 0; background: var(--c); }
.st-day.sel .st-stack { opacity: 1; }
@media (hover: hover) { .st-day:hover:not(:disabled) .st-stack { opacity: .85; } }
.st-day.over .st-lbl { color: var(--hot); }
.st-lbl { height: 13px; line-height: 13px; font-size: 10px; font-weight: 600; color: var(--muted); text-align: center; white-space: nowrap; overflow: hidden; }
.st-day.sel .st-lbl { color: var(--fg); font-weight: 700; }
.st-line { position: absolute; left: -2px; right: -2px; bottom: calc(17px + (100% - 17px) * var(--y, 0)); border-top: 1.5px dashed color-mix(in srgb, var(--fg) 50%, transparent); pointer-events: none; }
.st-year { --yc: var(--muted); display: flex; flex-direction: column; gap: 9px; width: 100%; padding: 14px 16px; border-radius: 20px; background: var(--well); text-align: left; }
.st-year[data-s="ok"] { --yc: var(--ok); }
.st-year[data-s="tight"] { --yc: var(--s-warn); }
.st-year[data-s="over"] { --yc: var(--s-bad); }
.st-ytop { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.st-yname { font-size: 14px; font-weight: 650; }
.st-yval { font-size: 13px; font-weight: 650; color: var(--yc); font-variant-numeric: tabular-nums; }
.st-ytrack { position: relative; height: 10px; border-radius: 5px; background: var(--raised); }
.st-yfore, .st-yused { position: absolute; top: 0; bottom: 0; left: 0; border-radius: 5px; transition: width .45s ease; }
.st-yfore { width: var(--f, 0%); background: color-mix(in srgb, var(--yc) 38%, transparent); }
.st-yused { width: var(--u, 0%); background: var(--yc); }
.st-ymark { position: absolute; top: -4px; bottom: -4px; left: var(--b, 0); width: 2px; margin-left: -1px; border-radius: 1px; background: var(--fg); }
.st-ynote { margin: 0; font-size: 12px; line-height: 1.4; color: var(--muted); }

/* Strom live: Leistung jetzt, Verbrauch heute, Verlauf mit Zeitraum, je Gerät */
.live { --c: #ffb340; gap: 14px; }
.live .badge ha-icon { color: var(--c); }
.lv-live { display: inline-flex; align-items: center; gap: 6px; }
.lv-live::before { content: ''; width: 7px; height: 7px; border-radius: 50%; background: currentColor; opacity: .5; }
.lv-live.on { color: var(--ok); background: color-mix(in srgb, var(--ok) 14%, var(--well)); }
.lv-live.on::before { opacity: 1; animation: pulse 1.6s ease-in-out infinite; }
/* Zwei mal zwei auf schmalen Karten, nebeneinander auf breiten */
.lv-devices { display: grid; grid-template-columns: repeat(auto-fit, minmax(128px, 1fr)); gap: 6px; }
.lv-device { min-width: 0; display: grid; grid-template-columns: auto 1fr; column-gap: 8px; align-items: center; padding: 8px 12px; border-radius: 15px; background: var(--well); text-align: left; transition: background-color .2s ease, box-shadow .2s ease; }
.lv-dot { grid-row: 1 / 3; width: 9px; height: 9px; border-radius: 50%; background: var(--c); }
.lv-dname { min-width: 0; font-size: 12px; font-weight: 600; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lv-dval { font-size: 14px; font-weight: 650; white-space: nowrap; font-variant-numeric: tabular-nums; }
.lv-device.sel { background: color-mix(in srgb, var(--c) 18%, var(--well)); box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--c) 75%, transparent); }
.lv-device.sel .lv-dname { color: var(--fg); }
.lv-hero { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; }
.lv-now, .lv-today { display: flex; flex-direction: column; gap: 3px; padding: 0; background: none; text-align: left; min-width: 0; }
.lv-today { align-items: flex-end; text-align: right; }
.lv-label { font-size: 12px; font-weight: 650; color: var(--muted); }
.lv-big { display: flex; align-items: baseline; gap: 6px; }
.lv-value { font-size: clamp(42px, 12cqi, 60px); font-weight: 700; letter-spacing: -.045em; line-height: 1; font-variant-numeric: tabular-nums; }
.lv-unit { font-size: 20px; font-weight: 650; color: var(--muted); }
.lv-today-val { font-size: 24px; font-weight: 700; letter-spacing: -.025em; line-height: 1.1; font-variant-numeric: tabular-nums; }
.lv-today-cost { font-size: 13px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; }
.lv-phases { display: grid; grid-template-columns: repeat(auto-fit, minmax(96px, 1fr)); gap: 8px; }
.lv-phase { display: flex; flex-direction: column; gap: 7px; padding: 9px 12px; border-radius: 14px; background: var(--well); text-align: left; }
.lv-ptop { display: flex; justify-content: space-between; gap: 6px; font-size: 12px; }
.lv-pname { font-weight: 650; color: var(--muted); }
.lv-pval { font-weight: 650; font-variant-numeric: tabular-nums; white-space: nowrap; }
.lv-ptrack { height: 4px; border-radius: 2px; background: var(--raised); overflow: hidden; }
.lv-pbar { display: block; height: 100%; width: var(--w, 0%); border-radius: 2px; background: var(--c); transition: width .4s ease; }
.lv-tabs { display: flex; gap: 4px; padding: 4px; border-radius: 999px; background: var(--well); }
.lv-tab { flex: 1; min-width: 0; padding: 8px 4px; border-radius: 999px; background: none; font-size: 13px; font-weight: 650; color: var(--muted); white-space: nowrap; transition: background-color .2s ease, color .2s ease; }
.lv-tab.sel { background: var(--raised); color: var(--fg); box-shadow: 0 1px 4px rgba(0, 0, 0, .14); }
@media (hover: hover) { .lv-tab:hover:not(.sel):not(:disabled), .lv-device:hover:not(.sel) { color: var(--fg); } }
.lv-chart { display: flex; flex-direction: column; gap: 10px; padding: 14px 14px 10px; border-radius: 20px; background: var(--well); }
.lv-readout { font-size: 13px; font-weight: 650; min-height: 17px; font-variant-numeric: tabular-nums; }
.lv-plot { --gut: 56px; position: relative; height: 170px; touch-action: pan-y; color: var(--c); }
.lv-inner { position: absolute; top: 0; bottom: 0; left: 0; right: var(--gut); }
.lv-grid { position: absolute; inset: 0; pointer-events: none; }
.lv-gl { position: absolute; left: 0; right: var(--gut); height: 0; border-top: 1px dashed color-mix(in srgb, var(--muted) 32%, transparent); padding-left: calc(100% + 6px); line-height: 0; white-space: nowrap; font-size: 10px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; }
.lv-gl.top { top: 0; }
.lv-gl.mid { top: 50%; }
.lv-gl.base { bottom: 0; border-top-style: solid; }
.lv-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.lv-line { fill: none; stroke: currentColor; stroke-width: 2px; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
.lv-head { position: absolute; right: -4.5px; top: var(--y, 100%); width: 9px; height: 9px; margin-top: -4.5px; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 2px var(--raised); animation: pulse 1.6s ease-in-out infinite; }
.lv-guide { position: absolute; top: 0; bottom: 0; left: var(--x, 0); width: 1px; background: color-mix(in srgb, var(--fg) 40%, transparent); pointer-events: none; }
.lv-guide::after { content: ''; position: absolute; left: -4px; top: var(--y, 100%); width: 9px; height: 9px; margin-top: -4.5px; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 2px var(--raised); }
.lv-bars { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(var(--n, 24), minmax(0, 1fr)); gap: 2px; }
.lv-bar { height: 100%; min-width: 0; padding: 0; background: none; display: flex; align-items: flex-end; border-radius: 4px; }
.lv-fill { display: block; width: 100%; height: var(--h, 0%); border-radius: 4px 4px 0 0; background: var(--c); transition: height .4s ease, opacity .2s ease; }
.lv-bar.partial .lv-fill { opacity: .55; }
.lv-bars.focus .lv-bar:not(.sel) .lv-fill { opacity: .32; }
.lv-bars.focus .lv-bar.sel .lv-fill { opacity: 1; }
.lv-axis { padding-right: 56px; font-size: 10px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; }
.lv-axis span { min-width: 0; white-space: nowrap; text-align: center; overflow: visible; display: flex; justify-content: center; }
.lv-axis.cols { display: grid; grid-template-columns: repeat(var(--n, 24), minmax(0, 1fr)); gap: 2px; }
.lv-axis.spread { display: flex; justify-content: space-between; }
.lv-foot { margin-top: -4px; font-size: 12px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; }
@media (prefers-reduced-motion: reduce) { .lv-head, .lv-live.on::before { animation: none; } }


/* ───────── Termine ───────── */
.agenda { --cal-0: #257de0; --cal-1: #f47230; --cal-2: #00b894; --cal-3: #ee7fac; --cal-4: #6a4ce2; --cal-5: #f2a600; --now: #ff3b30; gap: 14px; }
.agenda.dark { --cal-0: #338ced; --cal-1: #e76624; --cal-2: #00a888; --cal-3: #e24d8b; --cal-4: #9887ef; --cal-5: #d28e05; --now: #ff6961; }
.agenda .badge ha-icon { color: var(--cal-0); }
.ag-today { display: grid; grid-template-columns: auto 1fr; gap: 18px; align-items: stretch; padding: 14px 16px 12px; border-radius: 22px; background: var(--well); }
.ag-date { display: flex; align-items: center; gap: 11px; padding-right: 16px; border-right: 1px solid color-mix(in srgb, var(--muted) 22%, transparent); }
.ag-num { font-size: 46px; line-height: .9; font-weight: 300; letter-spacing: -.04em; font-variant-numeric: tabular-nums; }
.ag-words { display: flex; flex-direction: column; gap: 3px; }
.ag-weekday { font-size: 15px; font-weight: 650; }
.ag-month { font-size: 12px; font-weight: 600; color: var(--muted); }
.ag-day { display: flex; flex-direction: column; gap: 7px; min-width: 0; justify-content: center; }
.ag-allday { display: flex; flex-wrap: wrap; gap: 6px; }
.ag-pill { display: inline-flex; align-items: center; gap: 7px; max-width: 100%; padding: 5px 10px 5px 8px; border-radius: 999px; background: color-mix(in srgb, var(--c) 16%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--c) 34%, transparent); font-size: 12px; font-weight: 650; text-align: left; }
.ag-pill-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--c); flex: none; }
.ag-pill-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
.ag-pill-time { color: var(--muted); font-weight: 600; white-space: nowrap; }
.ag-track { --lanes: 1; position: relative; height: calc(10px + var(--lanes) * 24px); border-radius: 10px; background: color-mix(in srgb, var(--muted) 9%, transparent); overflow: hidden; }
.ag-tick { position: absolute; top: 0; bottom: 0; width: 1px; background: color-mix(in srgb, var(--muted) 12%, transparent); }
.ag-tick.major { background: color-mix(in srgb, var(--muted) 24%, transparent); }
.ag-block { position: absolute; top: calc(5px + var(--lane, 0) * 24px); height: 22px; min-width: 6px; padding: 0 8px; border-radius: 6px; background: color-mix(in srgb, var(--c) 30%, transparent); box-shadow: inset 3px 0 0 var(--c); font-size: 11.5px; font-weight: 650; text-align: left; overflow: hidden; display: flex; align-items: center; }
.ag-block.past { opacity: .45; }
.ag-block.current { background: color-mix(in srgb, var(--c) 44%, transparent); }
.ag-block-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ag-free { position: absolute; inset: 0; display: grid; place-items: center; font-size: 12px; font-weight: 650; color: var(--muted); letter-spacing: .02em; }
.ag-now { position: absolute; top: 0; bottom: 0; width: 2px; margin-left: -1px; background: var(--now); z-index: 1; }
.ag-now::before { content: ''; position: absolute; top: -1px; left: -3px; width: 8px; height: 8px; border-radius: 50%; background: var(--now); }
.ag-hours { position: relative; height: 12px; font-size: 10px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; }
.ag-hours span { position: absolute; transform: translateX(-50%); }
.ag-list { display: flex; flex-direction: column; gap: 12px; flex: 1; }
.ag-group { display: flex; flex-direction: column; gap: 4px; }
.ag-group-head { display: flex; align-items: baseline; gap: 8px; padding: 0 2px 2px; }
.ag-group-day { font-size: 12px; font-weight: 750; letter-spacing: .06em; text-transform: uppercase; }
.ag-group-dist { font-size: 12px; font-weight: 550; color: var(--muted); }
.ag-row { display: grid; grid-template-columns: 4px 72px 1fr; align-items: center; gap: 12px; width: 100%; padding: 9px 12px 9px 10px; border-radius: 16px; background: var(--well); text-align: left; transition: transform .15s ease, background-color .2s ease; }
.ag-row:active { transform: scale(.985); }
.ag-bar { align-self: stretch; border-radius: 3px; background: var(--c); min-height: 30px; }
.ag-when { font-size: 13px; font-weight: 650; font-variant-numeric: tabular-nums; }
.ag-when.word { font-size: 12px; color: var(--muted); }
.agenda .chip { color: var(--now); }
.ag-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.ag-sum { font-size: 14px; font-weight: 650; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ag-meta { font-size: 12px; font-weight: 550; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ag-meta:empty { display: none; }
.ag-empty { display: flex; align-items: center; gap: 10px; padding: 16px; border-radius: 16px; background: var(--well); color: var(--muted); font-size: 13px; font-weight: 600; }
.ag-empty ha-icon { --mdc-icon-size: 20px; color: var(--ok); }
.ag-more { font-size: 12px; font-weight: 650; color: var(--muted); padding: 0 4px; }
.ag-legend { display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 12px; font-weight: 600; color: var(--muted); }
.ag-cal { display: inline-flex; align-items: center; gap: 6px; }
.ag-cal i { width: 8px; height: 8px; border-radius: 3px; background: var(--c); }
.ag-cal.idle { opacity: .55; }
@container (max-width: 420px) {
  .ag-today { grid-template-columns: 1fr; gap: 12px; }
  .ag-date { border-right: 0; padding-right: 0; }
  .ag-row { grid-template-columns: 4px 60px 1fr; gap: 10px; }
}
`;var kn=`/*
 * Flatwhite Liquid Glass: the shared material, appended after every card's own CSS.
 * Glass is a lens over the backdrop: blur + saturation, a faint body tint,
 * and a specular rim that is brightest where the light comes from (top-left).
 */

.light, .glass.light, .signature.light {
  --fg: #12161d;
  --muted: #434b58;
  --glass: rgba(255, 255, 255, .46);
  --glass-strong: rgba(255, 255, 255, .7);
  --well: rgba(255, 255, 255, .42);
  --well-hover: rgba(255, 255, 255, .62);
  --raised: rgba(255, 255, 255, .86);
  --rim: rgba(255, 255, 255, .95);
  --rim-soft: rgba(255, 255, 255, .5);
  --rim-low: rgba(255, 255, 255, .2);
  --drop: rgba(70, 20, 10, .32);
  --contact: rgba(60, 20, 10, .16);
  --thick: rgba(255, 255, 255, .16);
  --spec: rgba(255, 255, 255, .42);
  --sheen: rgba(255, 255, 255, .18);
  --bevel-hi: rgba(255, 255, 255, .95);
  --bevel-lo: rgba(40, 30, 20, .1);
  --reflect: rgba(255, 255, 255, .22);
  --border: rgba(255, 255, 255, .55);
  --panel: var(--glass);
  --track: rgba(20, 26, 36, .1);
  --slider: #ffffff;
  --active: #ffb648;
  --active-fg: #2b1a02;
  --glow: rgba(255, 170, 60, .55);
  --primary: #12161d;
  --primary-fg: #ffffff;
  --focus: #0a6cdf;
  --ok: #1f7a3d;
  --warn: #a3321f;
  --water: #2f7fe0;
  --map: rgba(255, 255, 255, .3);
  --face: var(--glass);
  --line: var(--rim-low);
  --success: #1f7a3d;
  --warning: #8a5d05;
  --danger: #a3321f;
  --wheel: #23272d;
  --shadow: rgba(0, 0, 0, .18);
}

.dark, .glass.dark, .signature.dark {
  --fg: #faf3ec;
  --muted: rgba(240, 226, 212, .72);
  --glass: rgba(40, 29, 23, .5);
  --glass-strong: rgba(66, 50, 41, .66);
  --well: rgba(255, 238, 220, .09);
  --well-hover: rgba(255, 238, 220, .16);
  --raised: rgba(255, 236, 216, .2);
  --rim: rgba(255, 255, 255, .42);
  --rim-soft: rgba(255, 255, 255, .2);
  --rim-low: rgba(255, 255, 255, .09);
  --drop: rgba(0, 0, 0, .55);
  --contact: rgba(0, 0, 0, .4);
  --thick: rgba(255, 255, 255, .05);
  --spec: rgba(255, 255, 255, .13);
  --sheen: rgba(255, 255, 255, .05);
  --bevel-hi: rgba(255, 255, 255, .38);
  --bevel-lo: rgba(0, 0, 0, .35);
  --reflect: rgba(255, 255, 255, .1);
  --border: rgba(255, 255, 255, .14);
  --panel: var(--glass);
  --track: rgba(255, 236, 216, .13);
  --slider: rgba(255, 255, 255, .92);
  --active: #ffbf5e;
  --active-fg: #2b1a02;
  --glow: rgba(255, 176, 70, .45);
  --primary: #faf3ec;
  --primary-fg: #24170f;
  --focus: #7cb6ff;
  --ok: #7fd39a;
  --warn: #ffab98;
  --water: #7ab6ff;
  --map: rgba(255, 255, 255, .06);
  --face: var(--glass);
  --line: var(--rim-low);
  --success: #7fd39a;
  --warning: #f1c56f;
  --danger: #ffab98;
  --wheel: #0f1216;
  --shadow: rgba(0, 0, 0, .45);
}

/* The panel material: a slab of glass lit by one light (see light.ts).
 * Layers, back to front: tinted lens (blur + saturation) → edge thickness glow → specular
 * hotspot where the light falls (::after) → rim brightest on the side facing the light (::before).
 * Shadows fall away from the light: a tight contact shadow and a wide, soft ambient one. */
.extra, .tv, .vacuum, .dishwasher, .printer, .network, .energy, .tesla, .weather, .camera, ha-card.coffee {
  position: relative;
  isolation: isolate;
  color: var(--fg);
  background: var(--glass);
  -webkit-backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  border: 0;
  border-radius: 34px;
  box-shadow:
    inset 0 0 0 1px var(--rim-low),
    inset calc(var(--sx, 0) * 2.5px) calc(var(--sy, 1) * 2.5px) 2px -1px var(--bevel-hi),
    inset calc(var(--sx, 0) * -3px) calc(var(--sy, 1) * -3px) 6px -2px var(--bevel-lo),
    inset 0 0 26px var(--thick),
    calc(var(--sx, 0) * 4px) calc(var(--sy, 1) * 4px + 3px) 8px -2px var(--contact),
    calc(var(--sx, 0) * 16px) calc(var(--sy, 1) * 16px + 12px) 26px -10px var(--contact),
    calc(var(--sx, 0) * 34px) calc(var(--sy, 1) * 34px + 30px) 70px -20px var(--drop);
}
.extra::before, .tv::before, .vacuum::before, .dishwasher::before, .printer::before, .network::before, .energy::before, .tesla::before, .weather::before, .camera::before, ha-card.coffee::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.6px;
  background: conic-gradient(from calc(var(--ang, 315deg) - 90deg),
    var(--rim-low) 0deg, var(--rim) 62deg, var(--rim) 118deg, var(--rim-low) 175deg,
    transparent 215deg, var(--rim-low) 290deg, var(--rim-soft) 330deg, var(--rim-low) 360deg);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  z-index: 3;
}
.extra::after, .tv::after, .vacuum::after, .dishwasher::after, .printer::after, .network::after, .energy::after, .tesla::after, .weather::after, .camera::after, ha-card.coffee::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 0;
  background:
    radial-gradient(440px circle at var(--px, 20%) var(--py, -30%), var(--spec) 0%, transparent 60%),
    linear-gradient(180deg, var(--sheen) 0%, transparent 34%);
  mix-blend-mode: normal;
}
.extra > *, .tv > *, .vacuum > *, .dishwasher > *, .printer > *, .network > *, .energy > *, .tesla > *, .weather > *, .camera > *, ha-card.coffee > * { position: relative; z-index: 1; }
.tv > .error, .vacuum > .error, .dishwasher > .error, .printer > .error, .tesla > .error { position: relative; }

/* Product photos stand on a faint glossy floor. They never move. */
.car img, .dishwasher .product {
  -webkit-box-reflect: below 2px linear-gradient(transparent 80%, var(--reflect));
}

/* Wells, chips and segmented groups: glass on glass, lighter and flatter. */
.chip, .program, .app, .modes, .options, .source, .secondary, .segmented {
  box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 1px 0 var(--rim-low);
}
.chip, .program, .app, .source, .secondary { background: var(--well); }
.program, .app, .chip { border-radius: 999px; }
@media (hover: hover) { .program:hover:not(:disabled), .app:hover:not(:disabled), .secondary:hover:not(:disabled) { background: var(--well-hover); } }
.program.selected, .app.selected {
  background: var(--active); color: var(--active-fg);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .55), 0 6px 18px -8px var(--glow);
}
.modes, .options { background: var(--well); border-radius: 999px; }
.options { border-radius: 24px; }
.mode, .option { border-radius: 999px; }
.mode.selected, .option.selected { background: var(--raised); color: var(--fg); box-shadow: inset 0 1px 0 var(--rim-soft), 0 4px 12px -6px var(--drop); }
.source { border-radius: 999px; }

/* Round glass buttons. */
.round, .power, .icon-button {
  border: 0;
  background: var(--well);
  color: var(--fg);
  box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
}
@media (hover: hover) { .round:hover:not(:disabled), .power:hover:not(:disabled), .icon-button:hover:not(:disabled) { background: var(--well-hover); } }
.power.active, .power.on {
  background: var(--active); color: var(--active-fg);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .6), 0 8px 22px -8px var(--glow);
}

/* Capsule buttons. */
.primary, .secondary { border-radius: 999px; }
.primary { box-shadow: inset 0 1px 0 rgba(255, 255, 255, .22), 0 10px 22px -12px var(--drop); }

/* Pill sliders: a thick capsule that fills, no thumb. --v is kept in sync by fillRanges(). */
input[type=range] {
  -webkit-appearance: none;
  appearance: none;
  height: var(--h, 30px);
  border-radius: 999px;
  margin: 0;
  cursor: pointer;
  background: linear-gradient(90deg, var(--fill, var(--slider)) 0 var(--v, 0%), var(--track) var(--v, 0%) 100%);
  box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 1px 2px rgba(0, 0, 0, .06);
  accent-color: var(--fg);
}
input[type=range]::-webkit-slider-runnable-track { height: var(--h, 30px); background: transparent; border: 0; }
input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 2px; height: var(--h, 30px); background: transparent; border: 0; box-shadow: none; }
input[type=range]::-moz-range-track { height: var(--h, 30px); background: transparent; border: 0; }
input[type=range]::-moz-range-thumb { width: 0; height: 0; border: 0; background: transparent; }

h2 { letter-spacing: -.022em; }
::selection { background: var(--active); color: var(--active-fg); }

@media (prefers-reduced-motion: no-preference) {
  .round, .power, .icon-button, .chip, .program, .app, .option, .mode, .primary, .secondary {
    transition: background-color .25s cubic-bezier(.2, .8, .2, 1), color .25s, box-shadow .35s cubic-bezier(.2, .8, .2, 1), transform .2s;
  }
  button:active:not(:disabled) { transform: scale(.96); }
}

/* Accessibility settings (System Settings → Accessibility → Display).
 * Reduce transparency: the glass turns frosted-solid, so text never sits on a busy backdrop.
 * Increase contrast: near-solid panels, darker secondary text and a defined edge. */
@media (prefers-reduced-transparency: reduce) {
  .light, .glass.light, .signature.light { --glass: rgba(246, 242, 237, .97); --glass-strong: rgba(250, 247, 243, .98); --well: rgba(20, 26, 36, .05); }
  .dark, .glass.dark, .signature.dark { --glass: rgba(41, 30, 24, .97); --glass-strong: rgba(48, 36, 29, .98); --well: rgba(255, 255, 255, .06); }
  .tv, .vacuum, .dishwasher, .printer, .network, .energy, .tesla, .weather, .camera, ha-card.coffee { -webkit-backdrop-filter: none; backdrop-filter: none; }
}
@media (prefers-contrast: more) {
  .light, .glass.light, .signature.light { --glass: rgba(255, 255, 255, .95); --glass-strong: #fff; --muted: #2a313b; --rim-low: rgba(18, 22, 29, .38); }
  .dark, .glass.dark, .signature.dark { --glass: rgba(30, 22, 18, .96); --glass-strong: rgba(38, 28, 23, .98); --muted: #ece2d8; --rim-low: rgba(255, 255, 255, .5); }
}
`;var _n=`/*
 * Onyx: the luxury finish. Smoked black glass, champagne-gold hairlines, ice-blue live telemetry,
 * thin instrument numerals and engraved small-caps labels. An original design; no third-party artwork.
 * Every rule starts with \`.ONYX\`, which material.ts turns into :host([data-finish="onyx"]).
 * Classic Flatwhite is untouched when the finish is off.
 */

/* ───────── Tokens ───────── */
.ONYX .dark, .ONYX .light {
  --fg: #f3efe7;
  --muted: rgba(222, 214, 200, .6);
  --glass: rgba(15, 17, 21, .66);
  --glass-strong: rgba(22, 24, 29, .82);
  --well: rgba(255, 255, 255, .045);
  --well-hover: rgba(255, 255, 255, .085);
  --raised: rgba(255, 255, 255, .1);
  --rim: rgba(236, 207, 152, .62);
  --rim-soft: rgba(255, 255, 255, .12);
  --rim-low: rgba(255, 255, 255, .065);
  --drop: rgba(0, 0, 0, .74);
  --contact: rgba(0, 0, 0, .55);
  --thick: rgba(255, 255, 255, .015);
  --spec: rgba(236, 207, 152, .06);
  --sheen: rgba(255, 255, 255, .025);
  --bevel-hi: rgba(255, 255, 255, .14);
  --bevel-lo: rgba(0, 0, 0, .55);
  --reflect: rgba(255, 255, 255, .05);
  --border: rgba(255, 255, 255, .08);
  --track: rgba(255, 255, 255, .075);
  --slider: #efe2c4;
  --active: #e7c88b;
  --active-fg: #17120a;
  --glow: rgba(231, 200, 139, .36);
  --primary: #eddcb6;
  --primary-fg: #15110a;
  --focus: #7fd8ff;
  --ok: #72e2b4;
  --warn: #ff9e8a;
  --water: #6fcbff;
  --map: rgba(255, 255, 255, .04);
  --success: #72e2b4;
  --warning: #f2c76b;
  --danger: #ff8a7a;
  --wheel: #07080a;
  --shadow: rgba(0, 0, 0, .6);
  /* Onyx-only */
  --gold: #e7c88b;
  --gold-hi: #f8e6bd;
  --gold-low: rgba(231, 200, 139, .3);
  --ion: #66d9ff;
  --ion-low: rgba(102, 217, 255, .16);
  --engrave: rgba(231, 200, 139, .72);
  --hair: linear-gradient(145deg, rgba(240, 214, 162, .58), rgba(240, 214, 162, .1) 26%, rgba(255, 255, 255, .03) 55%, rgba(102, 217, 255, .2) 100%);
  --tick: rgba(231, 200, 139, .42);
  --hot: #ff9a6b;
  --cool: #7cc8ff;
  color-scheme: dark;
}

/* ───────── Material: every panel ───────── */
.ONYX .extra, .ONYX .tv, .ONYX .vacuum, .ONYX .dishwasher, .ONYX .printer, .ONYX .network, .ONYX .energy, .ONYX .tesla, .ONYX .weather, .ONYX .camera, .ONYX ha-card.coffee,
.ONYX .rail, .ONYX .dock, .ONYX .media-card, .ONYX .rooms-card, .ONYX .light-tile, .ONYX .glance, .ONYX .empty-room, .ONYX .weather-compact, .ONYX .thermo, .ONYX .klima-tile {
  background: linear-gradient(180deg, rgba(27, 29, 35, .72) 0%, rgba(13, 14, 18, .8) 100%);
  -webkit-backdrop-filter: blur(30px) saturate(135%);
  backdrop-filter: blur(30px) saturate(135%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .06),
    inset 0 -1px 0 rgba(0, 0, 0, .5),
    0 1px 1px rgba(0, 0, 0, .5),
    0 18px 36px -18px rgba(0, 0, 0, .8),
    0 40px 80px -40px rgba(0, 0, 0, .9);
}
/* The rim becomes a hairline: champagne where the light falls, a breath of ice at the far corner. */
.ONYX .extra::before, .ONYX .tv::before, .ONYX .vacuum::before, .ONYX .dishwasher::before, .ONYX .printer::before, .ONYX .network::before, .ONYX .energy::before, .ONYX .tesla::before, .ONYX .weather::before, .ONYX .camera::before, .ONYX ha-card.coffee::before,
.ONYX .rail::before, .ONYX .dock::before, .ONYX .media-card::before, .ONYX .rooms-card::before, .ONYX .light-tile::before, .ONYX .glance::before, .ONYX .empty-room::before, .ONYX .weather-compact::before, .ONYX .thermo::before, .ONYX .klima-tile::before {
  padding: 1px;
  background: var(--hair);
}
/* Registration marks in the corners of the big panels, like an instrument bezel. */
.ONYX .extra::after, .ONYX .tv::after, .ONYX .vacuum::after, .ONYX .dishwasher::after, .ONYX .printer::after, .ONYX .network::after, .ONYX .energy::after, .ONYX .tesla::after, .ONYX .weather::after, .ONYX .camera::after, .ONYX ha-card.coffee::after,
.ONYX .media-card::after, .ONYX .rooms-card::after, .ONYX .thermo::after {
  background:
    linear-gradient(var(--tick), var(--tick)) left 16px top 16px / 11px 1px no-repeat,
    linear-gradient(var(--tick), var(--tick)) left 16px top 16px / 1px 11px no-repeat,
    linear-gradient(var(--tick), var(--tick)) right 16px top 16px / 11px 1px no-repeat,
    linear-gradient(var(--tick), var(--tick)) right 16px top 16px / 1px 11px no-repeat,
    linear-gradient(var(--tick), var(--tick)) left 16px bottom 16px / 11px 1px no-repeat,
    linear-gradient(var(--tick), var(--tick)) left 16px bottom 16px / 1px 11px no-repeat,
    linear-gradient(var(--tick), var(--tick)) right 16px bottom 16px / 11px 1px no-repeat,
    linear-gradient(var(--tick), var(--tick)) right 16px bottom 16px / 1px 11px no-repeat,
    radial-gradient(520px circle at var(--px, 18%) var(--py, -40%), rgba(236, 207, 152, .07) 0%, transparent 60%),
    linear-gradient(180deg, rgba(255, 255, 255, .03) 0%, transparent 30%);
  opacity: .9;
}
.ONYX .rail::after, .ONYX .dock::after, .ONYX .light-tile::after, .ONYX .glance::after, .ONYX .empty-room::after, .ONYX .weather-compact::after, .ONYX .klima-tile::after {
  background: radial-gradient(300px circle at var(--px, 20%) var(--py, -40%), rgba(236, 207, 152, .06) 0%, transparent 60%), linear-gradient(180deg, rgba(255, 255, 255, .03) 0%, transparent 34%);
}

/* ───────── Type: thin instrument numerals, engraved labels ───────── */
.ONYX .title, .ONYX h2 { font-weight: 560; letter-spacing: -.012em; }
.ONYX .status { color: var(--muted); }
.ONYX .chip { background: rgba(255, 255, 255, .04); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .08); color: var(--muted); letter-spacing: .02em; }
.ONYX .chip.hot { background: linear-gradient(180deg, #ffb48c, #ff8a5b); color: #1a0d06; box-shadow: 0 0 18px -4px rgba(255, 138, 91, .6); }
.ONYX .badge { background: radial-gradient(120% 120% at 30% 20%, rgba(231, 200, 139, .16), rgba(255, 255, 255, .03) 60%); box-shadow: inset 0 0 0 1px rgba(231, 200, 139, .22), inset 0 1px 0 rgba(255, 255, 255, .06); }
.ONYX .badge ha-icon { color: var(--gold); }
.ONYX .lv-value, .ONYX .gauge-value, .ONYX .temp, .ONYX .kwh, .ONYX .climate-target-value, .ONYX .clock, .ONYX .lv-today-val, .ONYX .pct, .ONYX .level, .ONYX .range {
  font-weight: 250;
  letter-spacing: -.045em;
}
.ONYX .lv-value, .ONYX .temp, .ONYX .clock {
  background: linear-gradient(180deg, #ffffff 10%, #e6d3a6 120%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.ONYX .lv-label, .ONYX .step-label, .ONYX .climate-target-label, .ONYX .gauge-label, .ONYX .st-sub {
  text-transform: uppercase; letter-spacing: .16em; font-size: 10.5px; font-weight: 600; color: var(--engrave);
}

/* ───────── Controls ───────── */
.ONYX .round, .ONYX .power, .ONYX .icon-button, .ONYX .climate-step, .ONYX .theme-button, .ONYX .room-toggle, .ONYX .activity-control {
  background: rgba(255, 255, 255, .04);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .09), inset 0 1px 0 rgba(255, 255, 255, .05);
}
@media (hover: hover) {
  .ONYX .round:hover:not(:disabled), .ONYX .icon-button:hover:not(:disabled), .ONYX .climate-step:hover:not(:disabled), .ONYX .theme-button:hover, .ONYX .room-toggle:hover:not(:disabled) {
    background: rgba(231, 200, 139, .1); box-shadow: inset 0 0 0 1px rgba(231, 200, 139, .4), 0 0 18px -6px var(--glow);
  }
}
.ONYX .primary {
  background: linear-gradient(180deg, #f6e5bf 0%, #d9b46e 100%); color: #17120a;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .55), inset 0 -1px 0 rgba(120, 80, 20, .35), 0 10px 26px -12px rgba(231, 200, 139, .7);
}
.ONYX .primary.busy { background: linear-gradient(180deg, #ffb48c, #ff8a5b); color: #1a0d06; }
.ONYX .secondary, .ONYX .toggle-chip { background: rgba(255, 255, 255, .04); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .1); }
.ONYX .toggle-chip.on { background: rgba(114, 226, 180, .12); color: var(--ok); box-shadow: inset 0 0 0 1px rgba(114, 226, 180, .45), 0 0 20px -8px rgba(114, 226, 180, .6); }
.ONYX .power.active, .ONYX .power.on, .ONYX .round.on, .ONYX .program.selected, .ONYX .app.selected, .ONYX .climate-mode.selected, .ONYX .room-toggle.on {
  background: linear-gradient(180deg, #f6e5bf, #d9b46e); color: #17120a;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .6), 0 0 0 1px rgba(231, 200, 139, .5), 0 8px 24px -8px rgba(231, 200, 139, .7);
}
.ONYX .mode.selected, .ONYX .option.selected, .ONYX .lv-tab.sel { background: rgba(231, 200, 139, .14); color: var(--gold-hi); box-shadow: inset 0 0 0 1px rgba(231, 200, 139, .45); }
.ONYX .modes, .ONYX .options, .ONYX .segmented, .ONYX .lv-tabs, .ONYX .climate-modes { background: rgba(0, 0, 0, .28); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .06), inset 0 2px 6px rgba(0, 0, 0, .35); }
.ONYX input[type=range] { box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .07), inset 0 2px 5px rgba(0, 0, 0, .4); }
.ONYX ::selection { background: rgba(231, 200, 139, .4); color: #fff; }

/* ───────── Live telemetry in ice blue ───────── */
.ONYX .lv-live.on { color: var(--ion); background: var(--ion-low); box-shadow: inset 0 0 0 1px rgba(102, 217, 255, .35), 0 0 16px -6px rgba(102, 217, 255, .7); }
.ONYX .lv-chart, .ONYX .st-year, .ONYX .lv-phase, .ONYX .lv-device {
  background: linear-gradient(180deg, rgba(255, 255, 255, .035), rgba(255, 255, 255, .015));
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .06);
}
.ONYX .lv-device.sel { background: linear-gradient(180deg, color-mix(in srgb, var(--c) 16%, transparent), color-mix(in srgb, var(--c) 5%, transparent)); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--c) 60%, transparent), 0 0 24px -10px var(--c); }
.ONYX .lv-chart { background-image: linear-gradient(rgba(255, 255, 255, .025) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, .025) 1px, transparent 1px), linear-gradient(180deg, rgba(255, 255, 255, .035), rgba(255, 255, 255, .01)); background-size: 24px 24px, 24px 24px, auto; }
.ONYX .lv-line { filter: drop-shadow(0 0 6px color-mix(in srgb, currentColor 70%, transparent)); }
.ONYX .lv-fill { box-shadow: 0 0 14px -4px color-mix(in srgb, var(--c) 70%, transparent); }
.ONYX .fact.heat-state.on, .ONYX .climate-heat.on { color: #ffb48c; text-shadow: 0 0 12px rgba(255, 138, 91, .55); }

/* Tagesbalken: auf Schwarz macht halbe Deckkraft die Farben braun – lieber kräftig und nur leicht gedimmt. */
.ONYX .st-stack { opacity: .78; }
.ONYX .st-day.sel .st-stack { opacity: 1; filter: drop-shadow(0 0 12px rgba(231, 200, 139, .22)); }
.ONYX .st-track { background: rgba(0, 0, 0, .3); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .06); }

/* ───────── Termine ───────── */
.ONYX .agenda { --now: var(--ion); }
.ONYX .ag-today { background: linear-gradient(180deg, rgba(255, 255, 255, .04), rgba(255, 255, 255, .012)); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .07); }
.ONYX .ag-date { border-right-color: rgba(231, 200, 139, .2); }
.ONYX .ag-num { font-weight: 200; font-size: 52px; background: linear-gradient(180deg, #ffffff 10%, #e6d3a6 120%); -webkit-background-clip: text; background-clip: text; color: transparent; }
.ONYX .ag-weekday { letter-spacing: .01em; }
.ONYX .ag-month, .ONYX .ag-group-day { text-transform: uppercase; letter-spacing: .18em; font-size: 10.5px; color: var(--engrave); }
.ONYX .ag-group-day { color: var(--gold); }
.ONYX .ag-track { background: rgba(0, 0, 0, .3); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .06), inset 0 2px 6px rgba(0, 0, 0, .35); }
.ONYX .ag-now { box-shadow: 0 0 10px 1px rgba(102, 217, 255, .7); }
.ONYX .ag-now::before { box-shadow: 0 0 10px rgba(102, 217, 255, .9); }
.ONYX .ag-block { box-shadow: inset 3px 0 0 var(--c), 0 0 18px -8px var(--c); }
.ONYX .ag-row { background: linear-gradient(180deg, rgba(255, 255, 255, .04), rgba(255, 255, 255, .015)); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .06); }
.ONYX .ag-bar { box-shadow: 0 0 12px -2px var(--c); }
.ONYX .ag-empty { background: rgba(255, 255, 255, .025); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .06); }

/* ───────── Gauges ───────── */
.ONYX .extra.dark .gauge::after, .ONYX .gauge::after { background: radial-gradient(100% 100% at 50% 0%, #1b1d22, #0b0c0f); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .06), inset 0 0 0 1px rgba(231, 200, 139, .12), 0 0 30px -10px rgba(0, 0, 0, .8); }
.ONYX .gauge { filter: drop-shadow(0 0 12px rgba(231, 200, 139, .18)); }

/* ───────── Motion: panels rise in when a page opens (applied to the home grid below) ───────── */
@media (prefers-reduced-motion: no-preference) {
  @keyframes onyx-rise { from { opacity: 0; transform: translateY(14px) scale(.985); filter: blur(4px); } to { opacity: 1; transform: none; filter: none; } }
}

/* ═════════ Home shell (only inside the home card) ═════════ */

/* Backdrop: graphite night with a champagne bloom, a breath of ice and a fine engineering grid. */
.ONYX .bd-onyx-layer {
  background:
    radial-gradient(60% 48% at 10% -4%, rgba(231, 200, 139, .15) 0%, transparent 66%),
    radial-gradient(52% 52% at 104% 104%, rgba(102, 217, 255, .09) 0%, transparent 70%),
    radial-gradient(38% 30% at 72% 24%, rgba(255, 255, 255, .025) 0%, transparent 70%),
    linear-gradient(180deg, #0b0c10 0%, #050608 100%);
}
.ONYX .bd-onyx-layer::before {
  content: ''; position: absolute; inset: 0;
  background-image: linear-gradient(rgba(255, 255, 255, .03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, .03) 1px, transparent 1px);
  background-size: 64px 64px;
  -webkit-mask-image: radial-gradient(90% 70% at 50% 20%, #000 0%, transparent 80%); mask-image: radial-gradient(90% 70% at 50% 20%, #000 0%, transparent 80%);
}
.ONYX .bd-onyx-layer::after {
  content: ''; position: absolute; inset: -20%;
  background: radial-gradient(30% 26% at 30% 30%, rgba(231, 200, 139, .07), transparent 70%), radial-gradient(26% 24% at 70% 70%, rgba(102, 217, 255, .05), transparent 70%);
}
@media (prefers-reduced-motion: no-preference) {
  @keyframes onyx-drift { 0% { transform: translate3d(-3%, -2%, 0) rotate(0deg); } 50% { transform: translate3d(3%, 2%, 0) rotate(8deg); } 100% { transform: translate3d(-3%, -2%, 0) rotate(0deg); } }
  .ONYX .bd-onyx-layer::after { animation: onyx-drift 48s ease-in-out infinite; }
}
.ONYX .home.bd-onyx .scrim { background: linear-gradient(180deg, rgba(0, 0, 0, .25), transparent 30%); }
.ONYX .swatch-onyx { background: radial-gradient(70% 70% at 30% 25%, rgba(231, 200, 139, .55), transparent 60%), linear-gradient(160deg, #1d1f24, #050608); box-shadow: inset 0 0 0 1px rgba(231, 200, 139, .55), 0 2px 8px rgba(0, 0, 0, .5); }
.ONYX .swatch.selected { box-shadow: inset 0 0 0 1px rgba(231, 200, 139, .6), 0 0 0 2.5px #0b0c10, 0 0 0 4px var(--gold), 0 0 16px -2px var(--glow); }

/* Header: engraved date, a light greeting and a thin champagne clock. */
.ONYX .date { text-transform: uppercase; letter-spacing: .24em; font-size: 11.5px; font-weight: 600; color: var(--engrave); margin-bottom: 10px; }
.ONYX h1 { font-weight: 300; font-size: 46px; letter-spacing: -.035em; background: linear-gradient(180deg, #fff 30%, #d9c79f 140%); -webkit-background-clip: text; background-clip: text; color: transparent; }
.ONYX .clock { font-size: 88px; font-weight: 200; letter-spacing: -.055em; line-height: .86; }
@container (max-width: 1060px) { .ONYX .clock { font-size: 64px; } }
@container (max-width: 680px) { .ONYX h1 { font-size: 34px; line-height: 1.08; } }
.ONYX .weather-compact ha-icon { color: var(--gold); filter: drop-shadow(0 0 8px rgba(231, 200, 139, .45)); }
.ONYX .weather-temperature { font-weight: 300; font-size: 26px; }

/* Section headings: small caps with a hairline running out to the right. */
.ONYX .section-heading { align-items: center; }
.ONYX .section-heading h2 { display: flex; align-items: center; gap: 14px; flex: 1; font-size: 11.5px; font-weight: 650; text-transform: uppercase; letter-spacing: .26em; color: var(--engrave); }
.ONYX .section-heading h2::after { content: ''; flex: 1; height: 1px; background: linear-gradient(90deg, rgba(231, 200, 139, .45), rgba(231, 200, 139, 0)); }
.ONYX .section-heading > span { font-size: 12px; letter-spacing: .06em; }

/* Lights and climate: lit tiles glow champagne; heating ones glow ember. */
.ONYX .light-tile { border-radius: 26px; }
.ONYX .light-tile.on {
  background: linear-gradient(160deg, rgba(231, 200, 139, .2) 0%, rgba(231, 200, 139, .05) 55%, transparent 100%), linear-gradient(180deg, rgba(30, 30, 33, .82), rgba(14, 14, 17, .88));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .07), 0 0 0 1px rgba(231, 200, 139, .22), 0 24px 60px -26px rgba(231, 200, 139, .45), 0 30px 60px -30px rgba(0, 0, 0, .9);
}
.ONYX .light-tile.on::after { background: radial-gradient(150px circle at 41px 41px, rgba(231, 200, 139, .32), transparent 70%), linear-gradient(180deg, rgba(255, 255, 255, .03), transparent 34%); }
.ONYX .light-tile.on .power-toggle { background: linear-gradient(180deg, #f6e5bf, #d9b46e); color: #17120a; box-shadow: inset 0 1px 0 rgba(255, 255, 255, .6), 0 0 0 1px rgba(231, 200, 139, .45), 0 0 28px -4px rgba(231, 200, 139, .7); }
.ONYX .power-toggle { background: rgba(255, 255, 255, .04); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .09); }
.ONYX .climate-tile.on.heating {
  background: linear-gradient(160deg, rgba(255, 138, 91, .2) 0%, rgba(255, 138, 91, .05) 55%, transparent 100%), linear-gradient(180deg, rgba(30, 28, 28, .82), rgba(15, 13, 13, .88));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .07), 0 0 0 1px rgba(255, 138, 91, .25), 0 24px 60px -26px rgba(255, 138, 91, .45), 0 30px 60px -30px rgba(0, 0, 0, .9);
}
.ONYX .climate-tile.on.heating::after { background: radial-gradient(150px circle at 41px 41px, rgba(255, 138, 91, .32), transparent 70%); }
.ONYX .climate-tile.on.heating .power-toggle { background: linear-gradient(180deg, #ffc3a2, #ff8a5b); color: #1a0d06; box-shadow: inset 0 1px 0 rgba(255, 255, 255, .55), 0 0 28px -4px rgba(255, 138, 91, .7); }
.ONYX .climate-tile.on.mode-heat { --active: #e7c88b; --active-fg: #17120a; --glow: rgba(231, 200, 139, .4); }
.ONYX .climate-target-value { font-size: 34px; }
.ONYX .device-name { font-weight: 560; }

/* Rooms: quiet wells with the room's colour as an engraved ring, not a sticker. */
.ONYX .room-icon { color: var(--room); background: rgba(255, 255, 255, .03); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--room) 50%, transparent), 0 0 18px -8px var(--room); }
.ONYX .room-row.lit .room-icon, .ONYX .room-row.busy .room-icon { background: color-mix(in srgb, var(--room) 16%, transparent); }
.ONYX .room-row:not(.lit):not(.busy) .room-icon { filter: saturate(.6); opacity: .85; }
.ONYX .room-row + .room-row { border-top-color: rgba(255, 255, 255, .05); }
.ONYX .room-lights { background: linear-gradient(180deg, #f6e5bf, #d9b46e); color: #17120a; }

/* Live strip and dock. */
.ONYX .activity { background: linear-gradient(180deg, rgba(27, 29, 35, .8), rgba(13, 14, 18, .86)); box-shadow: inset 0 0 0 1px rgba(231, 200, 139, .2), 0 14px 30px -14px rgba(0, 0, 0, .8); }
.ONYX .activity-icon { box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .25), 0 0 20px -6px var(--tone); }
.ONYX .dock { background: rgba(12, 13, 16, .82); }
.ONYX .dock > .dock-pill { background: linear-gradient(180deg, rgba(231, 200, 139, .2), rgba(231, 200, 139, .07)); box-shadow: inset 0 0 0 1px rgba(231, 200, 139, .5), 0 0 22px -6px rgba(231, 200, 139, .55); }
.ONYX .nav-item { font-weight: 550; letter-spacing: .01em; color: rgba(243, 239, 231, .78); }
.ONYX .nav-item.active { color: var(--gold-hi); }
.ONYX .rail { background: rgba(12, 13, 16, .8); }
.ONYX .rail-divider { background: rgba(231, 200, 139, .25); }

/* Telemetry strip under the greeting (see home.ts). */
.ONYX .tm { background: linear-gradient(180deg, rgba(255, 255, 255, .045), rgba(255, 255, 255, .015)); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .07), inset 0 1px 0 rgba(255, 255, 255, .04); }
.ONYX .tm.live { box-shadow: inset 0 0 0 1px rgba(102, 217, 255, .3), 0 0 22px -10px rgba(102, 217, 255, .8); }
.ONYX .tm.live .tm-v { color: var(--ion); }
.ONYX .tm-k { color: var(--engrave); }
.ONYX .tm ha-icon { color: var(--gold); }
.ONYX .tm.live ha-icon, .ONYX .tm.live::before { color: var(--ion); }
.ONYX .tm.live::before { box-shadow: 0 0 8px var(--ion); }
.ONYX .tm-v { font-weight: 500; letter-spacing: .01em; }
@media (hover: hover) { .ONYX button.tm:hover { box-shadow: inset 0 0 0 1px rgba(231, 200, 139, .4), 0 0 20px -8px var(--glow); } }

@media (prefers-reduced-motion: no-preference) {
  .ONYX .bento > * { animation: onyx-rise .8s cubic-bezier(.16, 1, .3, 1) backwards; }
  .ONYX .bento > :nth-child(2) { animation-delay: .04s; } .ONYX .bento > :nth-child(3) { animation-delay: .08s; }
  .ONYX .bento > :nth-child(4) { animation-delay: .12s; } .ONYX .bento > :nth-child(5) { animation-delay: .16s; }
  .ONYX .bento > :nth-child(6) { animation-delay: .2s; } .ONYX .bento > :nth-child(n+7) { animation-delay: .24s; }
  .ONYX .page-header { animation: onyx-rise 1s cubic-bezier(.16, 1, .3, 1) backwards; }
}
`;var Nr=':host([data-finish="onyx"])',ee=kn+_n.replaceAll(".ONYX",Nr);var ne=(e)=>e!==null&&e!==void 0&&e!==""&&Number.isFinite(Number(e))?Number(e):void 0,Te=(e)=>!!e&&e!=="unknown"&&e!=="unavailable",Ce=(e)=>e===void 0?"—":`${Math.round(e*10)/10}°`.replace(".",","),qe=(e)=>e===void 0?"—":e>=1000?`${(e/1000).toFixed(2).replace(".",",")} kW`:`${Math.round(e)} W`,Bt=(e)=>e===void 0?"—":`${e.toFixed(1).replace(".",",")} kWh`,ci=(e)=>e.toLocaleString("de-DE",{style:"currency",currency:"EUR"}),Pt=4000,zr={on:"An",off:"Aus",idle:"Bereit",running:"Läuft",stopped:"Gestoppt",suspended:"Pausiert",paused:"Pausiert",printing:"Druckt",standby:"Standby",sleeping:"Ruht",ready:"Bereit",error:"Fehler",ok:"OK",online:"Online",offline:"Offline",connected:"Verbunden",disconnected:"Getrennt",open:"Offen",closed:"Geschlossen",home:"Zuhause",not_home:"Unterwegs",away:"Abwesend",charging:"Lädt",discharging:"Entlädt",full:"Voll",low:"Niedrig",high:"Hoch",medium:"Mittel",normal:"Normal",auto:"Automatisch",heating:"Heizt",cooling:"Kühlt",playing:"Spielt",buffering:"Lädt",unknown:"Unbekannt",power:"Leistung",switch:"Schaltzustand",enabled:"Aktiv",disabled:"Inaktiv",active:"Aktiv",inactive:"Inaktiv"},Hr={queries:"Anfragen",query:"Anfragen",requests:"Anfragen",items:"Einträge",devices:"Geräte",clients:"Geräte"},Dr={connectivity:["Verbunden","Getrennt"],running:["Läuft","Ruht"],door:["Offen","Zu"],window:["Offen","Zu"],opening:["Offen","Zu"],garage_door:["Offen","Zu"],motion:["Bewegung","Ruhig"],occupancy:["Belegt","Frei"],presence:["Da","Weg"],problem:["Problem","OK"],moisture:["Nass","Trocken"],battery:["Niedrig","OK"],battery_charging:["Lädt","Lädt nicht"],plug:["Eingesteckt","Ausgesteckt"],update:["Update da","Aktuell"],lock:["Offen","Verriegelt"],smoke:["Rauch!","OK"],safety:["Unsicher","Sicher"]},Rr=(e,t)=>{let i=Dr[String(e??"")];return i?i[t?0:1]:t?"An":"Aus"},Sn=(e)=>zr[e.toLowerCase()]??e,Or=(e)=>Hr[e.toLowerCase()]??e;class fe extends HTMLElement{root=this.attachShadow({mode:"open"});config;data;card;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}set hass(e){this.data=e,this.update()}get hass(){return this.data}getCardSize(){return 4}e(e){return e?this.data?.states[e]:void 0}n(e){return ne(this.e(e)?.state)}applyAppearance(){if(!this.card)return;let e=this.getAttribute("appearance")==="dark";this.card.classList.toggle("dark",e),this.card.classList.toggle("light",!e)}frame(e){let t=r("style");return t.textContent=wn+ee,this.card=r("article",`extra ${e} light`),this.root.replaceChildren(t,this.card),this.applyAppearance(),this.card}call(e,t,i){if(!this.data||!P(this.data))return;Promise.resolve(this.data.callService(e,t,i)).catch(()=>pe(this,"Das Gerät hat nicht reagiert. Bitte nochmal versuchen."))}press(e){let t=e.split(".")[0];if(t==="input_button"||t==="button")this.call(t,"press",{entity_id:e});else if(t==="script")this.call("script","turn_on",{entity_id:e});else this.call("homeassistant","toggle",{entity_id:e})}}function gi(e,t){if(e!==void 0)return e>50;return t==="on"}class lt extends fe{nodes={};setConfig(e){if(!e?.entity)throw Error("Bitte die Boiler-Entität (water_heater.*) angeben.");this.config={...e},this.build(),this.update()}build(){let e=this.config,t=this.frame("boiler"),i=r("header"),n=r("div","badge");n.append(N("mdi:water-boiler"));let a=r("div","titles"),s=r("button","title",e.name||"Warmwasser");s.addEventListener("click",()=>K(this,e.entity)),this.nodes.status=r("p","status"),a.append(s,this.nodes.status),this.nodes.chip=r("span","chip"),i.append(n,a,this.nodes.chip);let o=r("div","stage"),d=r("div","gauge");this.nodes.gauge=d;let l=r("div","gauge-inner");this.nodes.temp=r("div","gauge-value"),this.nodes.target=r("div","gauge-label"),l.append(this.nodes.temp,this.nodes.target),d.append(l);let c=r("div","side");if(e.comfort){let u=r("div","stepper"),p=X("Komforttemperatur senken","mdi:minus",()=>this.nudge(-1),"round"),f=X("Komforttemperatur erhöhen","mdi:plus",()=>this.nudge(1),"round"),h=r("div","step-read");this.nodes.comfort=r("span","step-value"),h.append(r("span","step-label","Komfort"),this.nodes.comfort),u.append(p,h,f),c.append(u)}this.nodes.heat=r("div","fact heat-state"),this.nodes.idle=r("div","fact"),this.nodes.month=r("div","fact"),c.append(this.nodes.heat,this.nodes.idle,this.nodes.month),o.append(d,c);let g=r("div","actions");if(e.boost){let u=r("button","primary wide");u.type="button",u.append(N("mdi:fire"),r("span","","Jetzt aufheizen")),u.addEventListener("click",()=>this.press(e.boost)),this.nodes.boost=u,g.append(u)}if(e.stop){let u=r("button","secondary wide");u.type="button",u.append(N("mdi:stop-circle-outline"),r("span","","Stopp")),u.addEventListener("click",()=>this.press(e.stop)),this.nodes.stop=u,g.append(u)}if(e.auto){let u=r("button","toggle-chip");u.type="button",u.append(N("mdi:leaf"),r("span","","Sparautomatik")),u.addEventListener("click",()=>this.call("input_boolean","toggle",{entity_id:e.auto})),this.nodes.auto=u,g.append(u)}t.append(i,o,g)}nudge(e){let t=this.config.comfort,i=this.e(t),n=ne(i?.state);if(n===void 0)return;let a=ne(i?.attributes.step)||1,s=ne(i?.attributes.min)??40,o=ne(i?.attributes.max)??65;this.call("input_number","set_value",{entity_id:t,value:Math.min(o,Math.max(s,n+e*a))})}update(){if(!this.card||!this.data)return;let e=this.config,t=this.e(e.entity),i=P(this.data)&&Te(t?.state),n=ne(t?.attributes.current_temperature),a=ne(t?.attributes.temperature),s=this.n(e.power),o=gi(s,e.heating?this.e(e.heating)?.state:void 0),d=e.auto?this.e(e.auto)?.state==="on":void 0;this.card.classList.toggle("heating",o),this.card.classList.toggle("offline",!i),y(this.nodes.status,!i?"Nicht verfügbar":o?`Heizt auf ${Ce(a)}`:n!==void 0&&a!==void 0&&n>=a-1?"Warm & bereit":`Hält ${Ce(a)}`),y(this.nodes.chip,o&&s!==void 0?qe(s):d?"Sparmodus":i?"Bereit":"—"),this.nodes.chip.classList.toggle("hot",o),y(this.nodes.temp,Ce(n)),y(this.nodes.target,a===void 0?"":`Ziel ${Ce(a)}`);let l=n===void 0?0:Math.max(0,Math.min(1,(n-20)/50));if(this.nodes.gauge.style.setProperty("--p",String(Math.round(l*100))),this.nodes.comfort)y(this.nodes.comfort,Ce(this.n(e.comfort)));y(this.nodes.heat,!i?"":o?`Heizt gerade${s!==void 0&&s>50?` · ${qe(s)}`:""}`:"Heizt gerade nicht"),this.nodes.heat.hidden=!i,this.nodes.heat.classList.toggle("on",o);let c=this.n(e.threshold);y(this.nodes.idle,c!==void 0?`Nachheizen unter ${Ce(c)}`:""),this.nodes.idle.hidden=c===void 0;let g=this.n(e.energy),u=this.n(e.price);if(y(this.nodes.month,g===void 0?"":`Diesen Monat ${Bt(g)}${u!==void 0?` · ${ci(g*u)}`:""}`),this.nodes.month.hidden=g===void 0,this.nodes.auto)this.nodes.auto.classList.toggle("on",!!d),V(this.nodes.auto,"aria-pressed",String(!!d));for(let p of[this.nodes.boost,this.nodes.stop,this.nodes.auto])if(p)p.disabled=!P(this.data);if(this.nodes.boost)this.nodes.boost.classList.toggle("busy",o)}}class ct extends fe{rows=[];imgTick=0;refresh;setConfig(e){let t=Array.isArray(e)?e:e?.doors;if(!t?.length)throw Error("Bitte mindestens eine Tür angeben.");this.config={doors:t,title:Array.isArray(e)?void 0:e.title},this.build(),this.update()}connectedCallback(){this.refresh??=setInterval(()=>{this.imgTick++,this.update()},1e4)}disconnectedCallback(){if(this.refresh)clearInterval(this.refresh);this.refresh=void 0;for(let e of this.rows)if(e.timer)clearTimeout(e.timer)}build(){let e=this.frame("doors"),t=r("header"),i=r("div","badge");i.append(N("mdi:doorbell-video"));let n=r("div","titles");n.append(r("h2","title",this.config.title||"Eingang"),r("p","status","Klingel & Türöffner")),t.append(i,n);let a=r("div","door-list");this.rows=[];for(let s of this.config.doors){let o=r("div","door"),d;if(s.camera){let p=r("button","snapshot");p.type="button",p.setAttribute("aria-label",`${s.name} live ansehen`),d=r("img"),d.alt="",p.append(d,r("span","live-tag","LIVE")),p.addEventListener("click",()=>K(this,s.camera)),o.append(p)}let l=r("div","door-info"),c=r("div","door-when");l.append(r("div","door-name",s.name),c),o.append(l);let g={config:s,row:o,img:d,when:c,armed:0,shots:[]};if(s.open){let p=r("button","primary open");p.type="button";let f=r("span","","Tür öffnen");p.append(N("mdi:door-open"),f),p.addEventListener("click",()=>this.openDoor(g)),g.open=p,g.label=f,o.append(p)}a.append(o);let u=[];if(s.ring_photo)u.push(["Klingeln",s.ring_photo,s.ring]);if(s.motion_photo)u.push(["Bewegung",s.motion_photo,s.motion]);if(u.length){let p=r("div","door-shots");for(let[f,h,m]of u){let b=r("button","door-shot");b.type="button",b.setAttribute("aria-label",`${s.name}: Foto ${f}`);let x=r("img");x.alt="",x.loading="lazy";let v=r("span","shot-cap"),w=r("span","shot-time");v.append(r("span","shot-name",f),w),b.append(x,v),b.addEventListener("click",()=>K(this,h)),p.append(b),g.shots.push({camera:h,source:m,img:x,time:w})}a.append(p)}this.rows.push(g)}e.append(t,a)}openDoor(e){if(!e.open||!e.config.open)return;if(Date.now()-e.armed>Pt){if(e.armed=Date.now(),e.open.classList.add("armed"),y(e.label,"Nochmal tippen"),e.timer)clearTimeout(e.timer);e.timer=setTimeout(()=>{e.armed=0,e.open.classList.remove("armed"),y(e.label,"Tür öffnen")},Pt);return}if(e.armed=0,e.timer)clearTimeout(e.timer);let t=e.config.open;if(t.split(".")[0]==="lock")this.call("lock","unlock",{entity_id:t});else this.press(t);e.open.classList.remove("armed"),e.open.classList.add("done"),y(e.label,"Geöffnet"),e.timer=setTimeout(()=>{e.open.classList.remove("done"),y(e.label,"Tür öffnen")},3000)}update(){if(!this.card||!this.data)return;for(let e of this.rows){let t=this.e(e.config.camera);if(e.img&&t?.attributes.entity_picture){let o=`${t.attributes.entity_picture}&t=${this.imgTick}`;if(e.img.getAttribute("src")!==o)e.img.src=o}let i=this.e(e.config.ring),n=i?new Date(i.entity_id.startsWith("event.")?i.state:i.last_changed||""):void 0,a=n&&!Number.isNaN(n.getTime())?Date.now()-n.getTime():void 0,s=a!==void 0&&a<120000;if(e.row.classList.toggle("ringing",s),y(e.when,a===void 0?t?"Kamera bereit":"":s?"Klingelt gerade!":`Zuletzt geklingelt ${pi(n)}`),e.open)e.open.disabled=!P(this.data)||!Te(this.e(e.config.open)?.state);for(let o of e.shots){let d=this.e(o.camera),l=this.e(o.source),c=l?new Date(l.entity_id.startsWith("event.")?l.state:l.last_changed||""):void 0,g=c&&!Number.isNaN(c.getTime());if(d?.attributes.entity_picture){let u=`${d.attributes.entity_picture}&v=${g?c.getTime():0}-${Math.floor(this.imgTick/6)}`;if(o.img.getAttribute("src")!==u)o.img.src=u}y(o.time,g?pi(c):"noch keins")}}}}function Fr(e,t,i){let n=/^(\d\d):(\d\d)/.exec(e||"");if(!n)return;let a=Number(n[1])*60+Number(n[2]),o=((t>0?Math.floor(a/i)*i+i:Math.ceil(a/i)*i-i)%1440+1440)%1440;return`${String(Math.floor(o/60)).padStart(2,"0")}:${String(o%60).padStart(2,"0")}:00`}function Nn(e){if(e.getTime()<=Date.now()+60000)return pi(e);let t=Math.round((e.getTime()-Date.now())/60000);if(t<60)return`in ${t} Min.`;let i=new Date;i.setHours(0,0,0,0);let n=e.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"});if(e.getTime()<i.getTime()+86400000)return`heute ${n}`;if(e.getTime()<i.getTime()+172800000)return`morgen ${n}`;return e.toLocaleDateString("de-DE",{day:"numeric",month:"short"})+` ${n}`}function pi(e){let t=Math.round((Date.now()-e.getTime())/60000);if(t<60)return`vor ${t} Min.`;let i=new Date;i.setHours(0,0,0,0);let n=e.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"});if(e>=i)return`heute ${n}`;if(e.getTime()>=i.getTime()-86400000)return`gestern ${n}`;return e.toLocaleDateString("de-DE",{day:"numeric",month:"short"})+` ${n}`}class pt extends fe{rows=[];totalNode;houseRow;todayKwh;todayAt=0;todayLoading=!1;todayTimer;connectedCallback(){this.todayTimer??=setInterval(()=>{this.todayAt=0,this.update()},300000)}disconnectedCallback(){if(this.todayTimer)clearInterval(this.todayTimer);this.todayTimer=void 0}async loadToday(){let e=this.config.today,t=this.data;if(!e||!t?.callWS||this.todayLoading||Date.now()-this.todayAt<300000)return;this.todayLoading=!0;try{let i=new Date;i.setHours(0,0,0,0);let a=(await t.callWS({type:"recorder/statistics_during_period",start_time:i.toISOString(),end_time:new Date().toISOString(),statistic_ids:[e],period:"hour",types:["change"],units:{energy:"kWh"}}))?.[e]||[];this.todayKwh=a.reduce((s,o)=>s+(Number.isFinite(Number(o.change))?Number(o.change):0),0),this.todayAt=Date.now()}catch{this.todayAt=Date.now()-240000}finally{this.todayLoading=!1}this.update()}setConfig(e){if(!e?.devices?.length)throw Error("Bitte mindestens ein Gerät angeben.");this.config={...e},this.build(),this.update()}build(){let e=this.frame("appliances"),t=r("header"),i=r("div","badge");i.append(N("mdi:power-plug-outline"));let n=r("div","titles");this.totalNode=r("p","status"),n.append(r("h2","title",this.config.title||"Geräte"),this.totalNode),t.append(i,n);let a=r("div","app-list");if(this.rows=[],this.houseRow=void 0,this.config.today){let s=r("div","app house"),o=r("button","app-icon");o.type="button",o.append(N("mdi:home-lightning-bolt-outline")),o.setAttribute("aria-label","Hausverbrauch Details"),o.addEventListener("click",()=>K(this,this.config.total||this.config.today||""));let d=r("div","app-info"),l=r("div","app-state");d.append(r("div","app-name","Haus heute"),l);let c=r("div","app-value");s.append(o,d,c),a.append(s),this.houseRow={value:c,state:l}}for(let s of this.config.devices){let o=r("div","app"),d=r("button","app-icon");d.type="button",d.append(N(s.icon||"mdi:power-plug")),d.setAttribute("aria-label",`${s.name} Details`),d.addEventListener("click",()=>K(this,s.power||s.switch||""));let l=r("div","app-info"),c=r("div","app-state"),g=r("div","app-bar");g.append(r("span")),l.append(r("div","app-name",s.name),c,g);let u=r("div","app-value");o.append(d,l,u);let p;if(s.switch)p=X(`${s.name} schalten`,"mdi:power",()=>this.call("homeassistant","toggle",{entity_id:s.switch}),"round power"),o.append(p);a.append(o),this.rows.push({config:s,row:o,state:c,value:u,bar:g,toggle:p})}e.append(t,a)}update(){if(!this.card||!this.data)return;let e=this.n(this.config.price),t=this.rows.map((o)=>this.n(o.config.power)??0),i=Math.max(100,...t),n=0,a=0;this.rows.forEach((o,d)=>{let l=this.n(o.config.power),c=this.n(o.config.energy),g=o.config.switch?this.e(o.config.switch)?.state==="on":!0,u=(l??0)>=(o.config.running??5);if(n+=l??0,a+=c??0,o.row.classList.toggle("running",u),o.row.classList.toggle("off",!g),y(o.state,!g?"Aus":l===void 0?"Kein Messwert":u?"Läuft":"Ruht"),y(o.value,`${qe(l)}${c!==void 0?`
${Bt(c)}${e!==void 0?` · ${ci(c*e)}`:""}`:""}`),o.bar.firstElementChild.style.width=`${Math.round(t[d]/i*100)}%`,o.toggle)o.toggle.classList.toggle("on",g),o.toggle.setAttribute("aria-pressed",String(g)),o.toggle.disabled=!P(this.data)});let s=this.n(this.config.total);if(this.houseRow){this.loadToday();let o=this.todayKwh;y(this.houseRow.value,o===void 0?"…":`${Bt(o)}${e!==void 0?`
${ci(o*e)}`:""}`),y(this.houseRow.state,s!==void 0?`Jetzt ${qe(s)} · seit 0 Uhr`:"seit 0 Uhr")}if(this.totalNode)y(this.totalNode,`Geräte ${qe(n)}${s!==void 0&&!this.houseRow?` · Haus ${qe(s)}`:""}${a?` · Monat ${Bt(a)}`:""}`)}}var En=new Set(["switch","input_boolean","light","fan","automation","siren","lock"]),Ln=new Set(["number","input_number"]),Mn=new Set(["select","input_select"]),li=new Set(["button","input_button","script","scene"]),Br={switch:"mdi:toggle-switch-outline",input_boolean:"mdi:toggle-switch-outline",light:"mdi:lightbulb-outline",automation:"mdi:robot-outline",number:"mdi:tune-variant",input_number:"mdi:tune-variant",select:"mdi:format-list-bulleted",input_select:"mdi:format-list-bulleted",lock:"mdi:lock-outline",siren:"mdi:alarm-light-outline",button:"mdi:gesture-tap-button",input_button:"mdi:gesture-tap-button",script:"mdi:script-text-outline",scene:"mdi:palette-outline",fan:"mdi:fan",sensor:"mdi:information-outline",binary_sensor:"mdi:information-outline"};class ht extends fe{rows=[];setConfig(e){if(!e?.items?.length)throw Error("Bitte mindestens einen Eintrag angeben.");this.config={...e},this.build(),this.update()}disconnectedCallback(){for(let e of this.rows)if(e.timer)clearTimeout(e.timer)}label(e){if(e.name)return e.name;let t=this.e(e.entity);return String(t?.attributes.friendly_name||e.entity.split(".")[1].replace(/_/g," "))}build(){let e=this.frame("controls"),t=r("header"),i=r("div","badge");i.append(N(this.config.icon||"mdi:tune-variant"));let n=r("div","titles");n.append(r("h2","title",this.config.title||"Steuerung")),t.append(i,n);let a=r("div","ctl-list");this.rows=[];for(let s of this.config.items){let o=typeof s==="string"?{entity:s}:s,d=o.entity.split(".")[0],l=r("div","ctl"),c=r("button","app-icon");c.type="button",c.append(N(o.icon||Br[d]||"mdi:circle-outline")),c.setAttribute("aria-label","Details"),c.addEventListener("click",()=>K(this,o.entity));let g=r("div","app-info"),u=r("div","app-name"),p=r("div","app-state");g.append(u,p),l.append(c,g);let f={item:o,row:l,state:p,armed:0};if(En.has(d)&&!o.readonly&&!(d==="siren"&&o.action)){let h=r("button","switch");h.type="button",h.append(r("span","knob")),h.addEventListener("click",()=>this.toggle(f)),f.control=h,l.append(h)}else if((Ln.has(d)||d==="input_datetime")&&!o.readonly){let h=r("div","stepper small");f.down=X("Weniger","mdi:minus",()=>this.nudge(f,-1),"round"),f.up=X("Mehr","mdi:plus",()=>this.nudge(f,1),"round"),f.value=r("span","step-value"),h.append(f.down,f.value,f.up),l.append(h)}else if((li.has(d)||d==="siren"&&o.action)&&!o.readonly){let h=r("button","secondary ctl-press",o.action||"Los");h.type="button",h.addEventListener("click",()=>this.toggle(f)),f.control=h,l.append(h)}else if(Mn.has(d)&&!o.readonly){let h=r("select","ctl-select");h.addEventListener("change",()=>this.call(d,"select_option",{entity_id:o.entity,option:h.value})),f.select=h,l.append(h)}a.append(l),this.rows.push(f),l._name=u}e.append(t,a)}toggle(e){let t=e.item.entity,i=t.split(".")[0];if(e.item.confirm&&Date.now()-e.armed>Pt){if(e.armed=Date.now(),e.row.classList.add("armed"),y(e.state,"Nochmal tippen zum Schalten"),e.timer)clearTimeout(e.timer);e.timer=setTimeout(()=>{e.armed=0,e.row.classList.remove("armed"),this.update()},Pt);return}if(e.armed=0,e.row.classList.remove("armed"),e.timer)clearTimeout(e.timer);if(li.has(i)||i==="siren"&&e.item.action){if(i==="scene"||i==="script"||i==="siren")this.call(i,"turn_on",{entity_id:t});else this.call(i,"press",{entity_id:t});e.row.classList.add("done"),y(e.state,"Ausgeführt ✓"),e.timer=setTimeout(()=>{e.row.classList.remove("done"),this.update()},2500);return}if(i==="lock")this.call("lock",this.e(t)?.state==="locked"?"unlock":"lock",{entity_id:t});else this.call("homeassistant","toggle",{entity_id:t})}nudge(e,t){let i=this.e(e.item.entity);if(e.item.entity.startsWith("input_datetime.")){let l=Fr(i?.state,t,30);if(!l)return;this.call("input_datetime","set_datetime",{entity_id:e.item.entity,time:l});return}let n=ne(i?.state);if(n===void 0)return;let a=ne(i?.attributes.step)||1,s=ne(i?.attributes.min)??0,o=ne(i?.attributes.max)??100,d=Math.round(Math.min(o,Math.max(s,n+t*a))*1000)/1000;this.call(e.item.entity.split(".")[0],"set_value",{entity_id:e.item.entity,value:d})}reading(e,t,i){if(this.e(e)?.attributes.device_class==="timestamp"||/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d/.test(t)){let l=new Date(t.replace(" ","T"));if(!Number.isNaN(l.getTime()))return Nn(l)}let a=Number(t);if(i=Or(i),t===""||!Number.isFinite(a))return`${Sn(t)}${i?" "+i:""}`;let s=this.data?.entities?.[e]?.display_precision,o=typeof s==="number"?s:Math.abs(a)>=100?0:Math.abs(a)>=10?1:2;return`${a.toLocaleString("de-DE",{minimumFractionDigits:typeof s==="number"?s:0,maximumFractionDigits:o})}${i?" "+i:""}`}update(){if(!this.card||!this.data)return;let e=P(this.data);for(let t of this.rows){let i=this.e(t.item.entity),n=Te(i?.state);y(t.row._name,this.label(t.item));let a=t.item.entity.split(".")[0],s=String(i?.attributes.unit_of_measurement||""),o=i?.state==="on"||i?.state==="unlocked"||i?.state==="open";if(t.row.classList.toggle("on",n&&o),t.row.classList.toggle("unavailable",!n),li.has(a)||a==="siren"&&t.item.action){let d=!!i&&i.state!=="unavailable",l=t.item.subtitle||"";if(!t.row.classList.contains("done"))y(t.state,!d?"Nicht verfügbar":a==="script"&&i.state==="on"?"Läuft …":l?l:Te(i.state)&&i.state!=="scening"&&a!=="script"&&a!=="siren"?`Zuletzt ${this.reading(t.item.entity,i.state,"")}`:"");if(t.row.classList.toggle("unavailable",!d),t.control)t.control.disabled=!e||!d;continue}if(!t.armed)y(t.state,!n?"Nicht verfügbar":En.has(a)||a==="binary_sensor"?i.state==="locked"?"Verriegelt":i.state==="unlocked"?"Entriegelt":Rr(a==="binary_sensor"?i.attributes.device_class:void 0,o):Ln.has(a)?"":Mn.has(a)?"":this.reading(t.item.entity,i.state,s));if(t.control)t.control.classList.toggle("on",o),t.control.setAttribute("aria-pressed",String(o)),t.control.disabled=!e||!n;if(t.value&&a==="input_datetime"){let d=/^(\d\d):(\d\d)/.exec(i?.state||"");y(t.value,d?`${d[1]}:${d[2]}`:"—"),t.down.disabled=t.up.disabled=!e||!d,t.state.hidden=!0}else if(t.value){let d=ne(i?.state);y(t.value,d===void 0?"—":`${String(Math.round(d*100)/100).replace(".",",")}${s?" "+s:""}`),t.down.disabled=t.up.disabled=!e||!n,t.state.hidden=!0}if(t.select){let d=Array.isArray(i?.attributes.options)?i.attributes.options:[],l=d.join("|");if(t.select.dataset.key!==l)t.select.replaceChildren(...d.map((c)=>{let g=r("option","",Sn(c));return g.value=c,g})),t.select.dataset.key=l;if(i&&t.select.value!==i.state)t.select.value=i.state;t.select.disabled=!e||!n,t.state.hidden=!0}}}}class gt extends fe{inner;host;token=0;setConfig(e){if(!e?.card?.type)throw Error("Bitte unter „card:“ eine Karte mit „type:“ angeben.");this.config={...e},this.build()}build(){let e=this.frame("embed");if(this.config.title){let t=r("header"),i=r("div","badge");i.append(N(this.config.icon||"mdi:view-dashboard-outline"));let n=r("div","titles");n.append(r("h2","title",this.config.title)),t.append(i,n),e.append(t)}this.host=r("div","embed-host"),e.append(this.host),this.create(++this.token)}async create(e){let t=this.config.card,i=String(t.type),n;try{let a=await window.loadCardHelpers?.();if(a?.createCardElement)n=a.createCardElement(t);else{let s=i.startsWith("custom:")?i.slice(7):`hui-${i}-card`;await Promise.race([customElements.whenDefined(s),new Promise((o)=>setTimeout(o,5000))]),n=document.createElement(s),n.setConfig?.(t)}}catch(a){n=r("div","embed-error",`Karte „${i}“ konnte nicht geladen werden.`)}if(e!==this.token||!this.host)return;if(this.inner=n,this.data&&n)n.hass=this.data;this.host.replaceChildren(n)}update(){if(this.inner&&this.data)this.inner.hass=this.data}}var hi=(e)=>e.id||(e.uri?e.uri.split(":").pop():(e.external_urls?.spotify||"").split("/").pop()?.split("?")[0])||"",Ot=(e)=>e.uri||(hi(e)?"spotify:playlist:"+hi(e):""),Cn=(e,t=!1)=>!e||!e.length?"":(t?e[e.length-1]:e[0]).url,Ft=(e)=>{if(e===void 0||!Number.isFinite(e)||e<0)return"–:––";let t=Math.floor(e),i=Math.floor(t/3600),n=Math.floor(t%3600/60),a=String(t%60).padStart(2,"0");return i?`${i}:${String(n).padStart(2,"0")}:${a}`:`${n}:${a}`};function Pr(e,t=Date.now()){let i=ne(e?.attributes.media_position);if(i===void 0)return;let n=ne(e?.attributes.media_duration),a=Date.parse(String(e?.attributes.media_position_updated_at||"")),s=e?.state==="playing"&&Number.isFinite(a)?i+Math.max(0,t-a)/1000:i;return n?Math.min(s,n):s}var Ir={off:"all",all:"one",one:"off"};class zn{card;id;n;tick;pendingPlay;volumeHeld=0;lastArt="";constructor(e,t){this.card=e;this.id=t;let i=r("section","sp-player idle"),n=r("div","sp-art");n.append(N("mdi:music-note"));let a=r("div","sp-now"),s=r("div","sp-now-title"),o=r("div","sp-now-artist"),d=r("label","sp-source");d.append(N("mdi:speaker"));let l=r("select");l.setAttribute("aria-label","Wiedergabe auf"),l.addEventListener("change",()=>this.svc("select_source",{source:l.value})),d.append(l),a.append(s,o,d);let c=r("div","sp-top");c.append(n,a);let g=r("div","sp-time"),u=r("div","sp-progress");u.setAttribute("role","slider"),u.setAttribute("aria-label","Songposition"),u.tabIndex=0;let p=r("span");u.append(p),u.addEventListener("click",(T)=>this.seek(T));let f=r("span","sp-t"),h=r("span","sp-t"),m=r("div","sp-times");m.append(f,h),g.append(u,m);let b=r("div","sp-controls"),x=X("Zufallswiedergabe","mdi:shuffle-variant",()=>this.svc("shuffle_set",{shuffle:!this.e()?.attributes.shuffle}),"sp-ctl sp-small"),v=X("Vorheriger Song","mdi:skip-previous",()=>this.svc("media_previous_track"),"sp-ctl"),w=X("Abspielen","mdi:play",()=>this.toggle(),"sp-ctl sp-play"),k=X("Nächster Song","mdi:skip-next",()=>this.svc("media_next_track"),"sp-ctl"),E=X("Wiederholen","mdi:repeat",()=>this.svc("repeat_set",{repeat:Ir[String(this.e()?.attributes.repeat||"off")]||"off"}),"sp-ctl sp-small");b.append(x,v,w,k,E);let L=r("div","sp-volume"),H=X("Stumm","mdi:volume-low",()=>this.svc("volume_set",{volume_level:(ne(this.e()?.attributes.volume_level)??0)>0?0:0.4}),"sp-ctl sp-small"),D=r("input");Object.assign(D,{type:"range",min:"0",max:"100",step:"1"}),D.setAttribute("aria-label","Lautstärke"),D.addEventListener("input",()=>{this.volumeHeld=Date.now(),this.paintVolume()}),D.addEventListener("change",()=>{this.volumeHeld=Date.now(),this.svc("volume_set",{volume_level:Number(D.value)/100})});let z=r("span","sp-vol-max");z.append(N("mdi:volume-high")),L.append(H,D,z),i.append(c,g,b,L),this.n={root:i,art:n,title:s,artist:o,source:l,sourceWrap:d,bar:u,fill:p,elapsed:f,remaining:h,shuffle:x,prev:v,play:w,next:k,repeat:E,volume:D,mute:H}}e(){return this.card.entity(this.id)}svc(e,t={}){this.card.service("media_player",e,{entity_id:this.id,...t})}toggle(){let e=this.e(),t=e?.state==="playing";if(this.pendingPlay={want:!t,until:Date.now()+6000},t)this.svc("media_pause");else if(e&&e.state!=="paused"&&this.n.source.value)this.svc("select_source",{source:this.n.source.value}),setTimeout(()=>this.svc("media_play"),1200);else this.svc("media_play");this.render()}seek(e){let t=ne(this.e()?.attributes.media_duration);if(!t)return;let i=this.n.bar.getBoundingClientRect(),n=Math.max(0,Math.min(1,(e.clientX-i.left)/i.width));this.svc("media_seek",{seek_position:Math.round(n*t)})}paintVolume(){this.n.volume.style.setProperty("--v",`${this.n.volume.value}%`)}start(){if(!this.tick)this.tick=setInterval(()=>this.paintTime(),1000)}stop(){if(this.tick)clearInterval(this.tick);this.tick=void 0}paintTime(){let e=this.e(),t=ne(e?.attributes.media_duration),i=Pr(e);y(this.n.elapsed,i===void 0?"":Ft(i)),y(this.n.remaining,t===void 0?"":"−"+Ft(Math.max(0,t-(i??0)))),this.n.fill.style.width=t&&i!==void 0?`${i/t*100}%`:"0%",this.n.bar.setAttribute("aria-valuetext",i===void 0?"unbekannt":`${Ft(i)} von ${Ft(t)}`)}render(){let e=this.e(),t=e?.attributes||{},i=!!e&&Te(e.state),n=e?.state==="playing";if(this.pendingPlay)if(Date.now()>this.pendingPlay.until||this.pendingPlay.want===n)this.pendingPlay=void 0;else n=this.pendingPlay.want;let a=i&&!!t.media_title;this.n.root.classList.toggle("idle",!a),this.n.root.classList.toggle("playing",n),y(this.n.title,!e?"Spotify nicht gefunden":a?String(t.media_title):"Gerade läuft nichts"),y(this.n.artist,a?[t.media_artist,t.media_album_name].filter(Boolean).join(" · "):"Tippe auf ▶ zum Weiterhören oder wähle unten eine Playlist");let s=a?String(t.entity_picture||""):"";if(s!==this.lastArt)this.lastArt=s,this.n.art.style.backgroundImage=s?`url("${s}")`:"",this.n.art.classList.toggle("has-art",!!s),this.n.root.style.setProperty("--sp-art",s?`url("${s}")`:"none");let o=Array.isArray(t.source_list)?t.source_list:[],d=t.source?String(t.source):"",l=[...new Set([...d?[d]:[],...o])],c=l.join("\x00");if(this.n.source.dataset.sig!==c)this.n.source.dataset.sig=c,this.n.source.replaceChildren(...l.map((h)=>{let m=r("option","",h);return m.value=h,m}));if(d)this.n.source.value=d;this.n.sourceWrap.hidden=!l.length,this.n.play.querySelector("ha-icon")?.setAttribute("icon",n?"mdi:pause":"mdi:play"),this.n.play.setAttribute("aria-label",n?"Pause":"Abspielen"),this.n.play.title=this.n.play.getAttribute("aria-label");let u=a&&i;for(let h of[this.n.prev,this.n.next,this.n.shuffle,this.n.repeat,this.n.mute])h.disabled=!u;this.n.play.disabled=!i,this.n.volume.disabled=!u,this.n.shuffle.classList.toggle("on",!!t.shuffle),this.n.shuffle.setAttribute("aria-pressed",String(!!t.shuffle));let p=String(t.repeat||"off");this.n.repeat.classList.toggle("on",p!=="off"),this.n.repeat.querySelector("ha-icon")?.setAttribute("icon",p==="one"?"mdi:repeat-once":"mdi:repeat"),this.n.repeat.setAttribute("aria-label",p==="one"?"Song wiederholen":p==="all"?"Playlist wiederholen":"Wiederholen aus");let f=ne(t.volume_level);if(Date.now()-this.volumeHeld>2500&&f!==void 0)this.n.volume.value=String(Math.round(f*100)),this.paintVolume();if(this.n.mute.querySelector("ha-icon")?.setAttribute("icon",f===0?"mdi:volume-off":"mdi:volume-low"),this.paintTime(),n)this.start();else this.stop()}}class ui extends fe{playlists=[];loaded=!1;view="grid";current;tracks=[];body;playingUri;showAll=!1;player;setConfig(e){if(!e?.device)throw Error("Bitte „device:“ (Spotcast-Media-Player) angeben.");this.config={...e},this.build()}entity(e){return this.e(e)}service(e,t,i){this.call(e,t,i)}connectedCallback(){if(this.player&&this.data)this.player.render()}disconnectedCallback(){this.player?.stop()}build(){let e=this.frame("spotify"),t=r("header"),i=r("div","badge");i.append(N("mdi:spotify"));let n=r("div","titles");n.append(r("h2","title",this.config.title||"Musik")),t.append(i,n),this.player=new zn(this,this.config.player||"media_player.spotify"),this.body=r("div","sp-body");let a=r("h3","sp-section","Deine Playlisten");e.append(t,this.player.n.root,a,this.body),this.renderLoading()}renderLoading(){if(this.body)this.body.replaceChildren(r("div","sp-hint","Lade Playlisten …"))}update(){if(!this.data)return;if(!this.loaded)this.loaded=!0,this.loadPlaylists();this.player?.render(),this.markPlaying()}nowUri(){let e=this.e(this.config.player||"media_player.spotify"),t=this.e(this.config.device);return e?.attributes.media_content_id||t?.attributes.media_content_id||void 0}markPlaying(){let e=this.nowUri();if(e===this.playingUri)return;if(this.playingUri=e,this.view==="tracks")this.body?.querySelectorAll(".sp-track").forEach((t)=>{t.classList.toggle("playing",t.dataset.uri===e)})}async ws(e,t={}){try{return await this.data?.callWS?.({type:e,...t})}catch{pe(this,"Spotify konnte nicht geladen werden. Läuft Spotcast?");return}}async loadPlaylists(){let e=await this.ws("spotcast/playlists");if(this.playlists=e?.playlists?.filter((t,i,n)=>n.findIndex((a)=>Ot(a)===Ot(t))===i)||[],this.view==="grid")this.renderGrid()}renderGrid(){if(!this.body)return;this.view="grid",this.current=void 0;let e=r("div","sp-grid"),t=r("button","sp-tile sp-liked");t.type="button";let i=r("div","sp-cover sp-cover-liked");i.append(N("mdi:heart")),t.append(i,r("div","sp-name","Lieblingssongs")),t.addEventListener("click",()=>this.playLiked()),e.append(t);let n=11,a=this.showAll?this.playlists:this.playlists.slice(0,n);for(let o of a){let d=r("button","sp-tile");d.type="button";let l=r("div","sp-cover"),c=Cn(o.images);if(c)l.style.backgroundImage=`url("${c}")`;d.append(l,r("div","sp-name",o.name)),d.addEventListener("click",()=>this.openPlaylist(o)),e.append(d)}let s=[e];if(this.playlists.length>n){let o=r("button","secondary sp-more",this.showAll?"Weniger zeigen":`Alle ${this.playlists.length} Playlisten zeigen`);o.type="button",o.addEventListener("click",()=>{this.showAll=!this.showAll,this.renderGrid()}),s.push(o)}this.body.replaceChildren(...s)}openPlaylist(e){if(this.current=e,this.view="tracks",this.tracks=[],this.config.script)this.call("script","turn_on",{entity_id:this.config.script,variables:{spotify_uri:Ot(e)}});else this.call("spotcast","play_media",{spotify_uri:Ot(e),media_player:{entity_id:this.config.device}});this.renderTracks(!0),this.loadTracks(e)}async loadTracks(e){let t=await this.ws("spotcast/tracks",{playlist_id:hi(e)});if(this.current!==e)return;this.tracks=t?.tracks||[],this.renderTracks(!1)}renderTracks(e){if(!this.body||!this.current)return;let t=r("div","sp-tracks-wrap"),i=r("div","sp-bar"),n=X("Zurück","mdi:chevron-left",()=>this.renderGrid(),"sp-back"),a=r("div","sp-pl-name",this.current.name);if(i.append(n,a),t.append(i),e&&!this.tracks.length)t.append(r("div","sp-hint","Starte Wiedergabe … lade Songs …"));else if(!this.tracks.length)t.append(r("div","sp-hint","Keine Songs gefunden."));else{let s=r("div","sp-track-list");for(let o of this.tracks){let d=r("button","sp-track");d.type="button",d.dataset.uri=o.uri;let l=r("div","sp-thumb"),c=Cn(o.album?.images,!0);if(c)l.style.backgroundImage=`url("${c}")`;let g=r("div","sp-track-meta");g.append(r("div","sp-track-title",o.name),r("div","sp-track-artist",(o.artists||[]).map((p)=>p.name).join(", ")));let u=r("div","sp-eq");u.append(r("span"),r("span"),r("span")),d.append(l,g,u),d.addEventListener("click",()=>this.playTrack(o)),s.append(d)}t.append(s)}this.body.replaceChildren(t),this.playingUri=void 0,this.markPlaying()}playTrack(e){this.call("spotcast","play_media",{spotify_uri:e.uri,media_player:{entity_id:this.config.device}})}playLiked(){if(this.config.script)this.call("script","turn_on",{entity_id:this.config.script,variables:{}});else this.call("spotcast","play_liked_songs",{media_player:{entity_id:this.config.device}})}}function Wr(e,t,i,n){let a=e-t;return t+n-i*a*(1.4347+0.021*a+0.0002479*a*a)}function Yr(e,t){let i=["1","2","3","4","5","6","7","N"],n=e===void 0?-1:i.indexOf(e.toUpperCase());return n<0?void 0:i[n+t]}var Xr={ok:"Passt",limit:"Passt · am Limit",warm:"Zu warm",over:"Über Ziel",cold:"Zu kalt",heating:"Heizt",pause:"Heizpause",none:"—"};function Tn(e,t,i){if(e===void 0||t===void 0)return"none";if(e>=t+0.8)return i!==void 0&&i>=20?"warm":"over";if(e>=t-0.3)return i!==void 0&&i>=95?"limit":"ok";return i!==void 0&&i>=90?"cold":"heating"}class ut extends fe{rows=[];statusNode;chip;hint;curve;presets=[];getCardSize(){return 2+this.config.rooms.length}setConfig(e){if(!e?.rooms?.length)throw Error("Bitte mindestens einen Raum angeben.");this.config={...e},this.build(),this.update()}build(){let e=this.frame("balance"),t=r("header"),i=r("div","badge");i.append(N(this.config.icon||"mdi:radiator"));let n=r("div","titles");if(n.append(r("h2","title",this.config.title||"Heizungs-Abgleich")),this.statusNode=r("p","status"),n.append(this.statusNode),t.append(i,n),this.config.outside)this.chip=r("span","chip"),t.append(this.chip);let a=r("div","bal-list");this.rows=this.config.rooms.map((d)=>{let l=r("button","bal");if(l.type="button",d.climate)l.addEventListener("click",()=>K(this,d.climate));let c=r("div","bal-icon");c.append(N(d.icon||"mdi:radiator"));let g=r("div","bal-info"),u=r("div","bal-top"),p=r("span","bal-name",d.name),f=r("span","bal-now");u.append(p,f);let h=r("div","bal-mid"),m=r("span","bal-verdict"),b=r("i","bal-dot"),x=r("span");m.append(b,x);let v=r("span","bal-goal");h.append(m,v),g.append(u,h);let w={room:d,row:l,dot:b,verdict:x,now:f,goal:v};if(d.valve||d.heater){let k=r("div","bal-meter"),E=r("div","bal-track"),L=r("span");E.append(L);let H=r("span","bal-valve");if(k.append(E,H),d.heater)E.hidden=!0;g.append(k),w.fill=L,w.valve=H}return l.append(c,g),a.append(l),w}),this.hint=r("p","bal-hint"),e.append(t,a);let s=this.config.curve;if(s?.slope){let d=r("div","bal-curve"),l=r("div","bal-curve-head"),c=r("span","bal-curve-when");l.append(r("span","bal-curve-title","Heizkurve an der Therme"),c);let g=r("div","bal-curve-grid"),u=(p,f)=>{let h=r(f?"button":"div","bal-cv"),m=r("span","bal-cv-value");if(f)h.type="button",h.addEventListener("click",()=>K(this,f));return h.append(r("span","bal-cv-label",p),m),g.append(h),m};if(this.curve={slope:u("Neigung",s.slope),level:u("Niveau",s.level),room:u("Raum-Soll",s.room),flow:u("Vorlauf jetzt"),changed:c},!s.level)this.curve.level.parentElement.hidden=!0;if(!s.room)this.curve.room.parentElement.hidden=!0;d.append(l,g),e.append(d)}this.presets=[];let o=this.config.rooms.filter((d)=>d.preset);if(o.length){let d=r("div","bal-curve"),l=r("div","bal-curve-head");l.append(r("span","bal-curve-title","Voreinstellung an den Ventilen"),r("span","bal-curve-when","1–7 · N = ganz offen"));let c=r("div","bal-curve-grid");for(let g of o){let u=r("button","bal-cv");u.type="button",u.addEventListener("click",()=>K(this,g.preset));let p=r("span","bal-cv-value");u.append(r("span","bal-cv-label",g.name),p),c.append(u),this.presets.push({room:g,value:p})}d.append(l,c),e.append(d)}e.append(this.hint)}update(){if(!this.card)return;let e=this.config.outside?this.e(this.config.outside):void 0,t=e?ne(e.entity_id.startsWith("weather.")?e.attributes.temperature:e.state):void 0;if(this.chip)y(this.chip,t===void 0?"draußen —":`draußen ${Ce(t)}`);let i=[],n=[],a=!!this.config.schedule&&this.e(this.config.schedule)?.state==="off";for(let h of this.rows){let m=this.e(h.room.climate),b=h.room.temperature?this.n(h.room.temperature):ne(m?.attributes.current_temperature),x=h.room.target??ne(m?.attributes.temperature),v=h.room.valve?this.n(h.room.valve):void 0,w=!!m&&Te(m.state)&&m.state!=="off",k=h.room.heater?b===void 0?"none":Tn(b,x):a?"pause":Tn(b,x,v);if(!h.room.heater&&!a)i.push({name:h.room.name,v:k,valve:v});if(h.row.dataset.v=k,y(h.now,Ce(b)),y(h.goal,x===void 0?"":`Ziel ${Ce(x)}`),y(h.verdict,Xr[k]),h.valve){if(h.room.heater)y(h.valve,w?"Fußbodenheizung an":"Fußbodenheizung aus");else{let E=v===void 0?Me(this.e(h.room.valve)):void 0;if(E)n.push(h.room.name);if(y(h.valve,E?`⚠ ${E}`:v===void 0?"Ventil —":`Ventil ${Math.round(v)} %`),h.fill)h.fill.style.width=`${Math.max(0,Math.min(100,v??0))}%`}h.valve.classList.toggle("on",h.room.heater?w:!1),h.valve.classList.toggle("fault",!h.room.heater&&v===void 0&&!!Me(this.e(h.room.valve)))}}let s=i.filter((h)=>h.v==="cold"),o=i.filter((h)=>h.v==="warm"),d=i.filter((h)=>h.v==="limit"),l=(h)=>h.map((m)=>m.name).join(", "),c=s.length+o.length;if(a)y(this.statusNode,"Heizpause der Therme · keine Bewertung");else y(this.statusNode,c===0?d.length?`Alles warm · ${l(d)} am Limit`:"Alle Räume warm genug":`${c} ${c===1?"Raum braucht":"Räume brauchen"} Aufmerksamkeit`);this.card.dataset.state=a?"pause":s.length?"cold":o.length?"warm":"ok";let g,u=(h)=>{let m=this.config.rooms.find((x)=>x.name===h),b=m?.preset?this.e(m.preset)?.state:void 0;return Te(b)?b:void 0},p=(h,m)=>h.map((b)=>{let x=u(b.name),v=Yr(x,m);return x&&v?h.length===1?`${x} → ${v}`:`${b.name} ${x} → ${v}`:b.name}).join(", "),f=s.filter((h)=>u(h.name)?.toUpperCase()==="N");if(a)g="Die Therme hat gerade Heizpause, die Räume kühlen langsam ab. Bewertet wird wieder, sobald sie heizt.";else if(s.length&&f.length===s.length)g=`${l(s)} ${s.length===1?"steht":"stehen"} schon auf N und ${s.length===1?"bleibt":"bleiben"} zu kalt: ${this.config.curve?.level?"Niveau an der Therme +1":"Heizkurve an der Therme etwas anheben"}.`;else if(s.length)g=`${l(s)} ${s.length===1?"bekommt":"bekommen"} zu wenig Wasser: Voreinstellung ${p(s.filter((h)=>!f.includes(h)),1)}${s.some((h)=>u(h.name))?"":" +1"} – oder die warmen Räume drosseln.`;else if(o.length)g=`${l(o)} ${o.length===1?"schießt":"schießen"} übers Ziel: Voreinstellung ${o.some((h)=>u(h.name))?p(o,-1):"−1"}, dann bleibt mehr für die anderen.`;else if(d.length)g=`${l(d)} schafft das Ziel nur mit fast offenem Ventil – an kalten Tagen genau beobachten.`;else if(i.length&&i.every((h)=>h.valve!==void 0&&h.valve<5))g="Gerade kein Heizbedarf – alle Ventile zu. Bewerten, wenn morgens alle Räume gleichzeitig heizen.";else g="Abgleich sitzt: jeder Raum erreicht sein Ziel, keiner hängt am Anschlag.";if(s.length&&f.length<s.length&&this.config.curve?.level&&!s.some((h)=>u(h.name)))g+=" Steht sie schon auf N: Niveau an der Therme +1.";if(!a&&t!==void 0&&t>=8)g+=" Aussagekräftig wird es erst unter ~5 °C draußen.";if(n.length)g=`${l(n.map((h)=>({name:h})))}: Thermostat meldet keine Ventilstellung. Am Heizkörper aufs Display schauen; steht dort ein F-Fehler oder „AD“, den Kopf kurz abnehmen, wieder aufsetzen und die Anlernfahrt abwarten (bzw. die Taste drücken). ${g}`;if(y(this.hint,g),this.curve){let h=this.config.curve,m=this.n(h.slope),b=h.level?this.n(h.level):0,x=h.room?this.n(h.room):20,v=(L,H=0)=>L.toLocaleString("de-DE",{minimumFractionDigits:H,maximumFractionDigits:H});y(this.curve.slope,m===void 0?"—":v(m,1)),y(this.curve.level,b===void 0?"—":`${b>0?"+":""}${v(b)} K`),y(this.curve.room,x===void 0?"—":`${v(x)}°`);let w=t!==void 0&&m!==void 0&&b!==void 0&&x!==void 0?Wr(t,x,m,b):void 0;y(this.curve.flow,w===void 0?"—":`≈ ${v(w)}°`);let k=h.changed?this.e(h.changed):void 0,E=k&&Te(k.state)?new Date(k.state.replace(" ","T")):void 0;y(this.curve.changed,E&&!Number.isNaN(E.getTime())?`zuletzt verstellt ${Nn(E)}`:"")}for(let h of this.presets){let m=this.e(h.room.preset)?.state;y(h.value,Te(m)?m.toUpperCase()==="N"?"N · offen":`Stufe ${m}`:"—")}}}var $n=["#ff7a45","#f2b233","#4aa3ff","#a77bea","#30b864"],Kr=1800000,Ye=(e)=>{let t=new Date(e);return t.setHours(0,0,0,0),t.getTime()},Fe=(e)=>`${e.toLocaleString("de-DE",{minimumFractionDigits:1,maximumFractionDigits:1})} kWh`,dt=(e)=>`${Math.round(e).toLocaleString("de-DE")} kWh`;function jr(e,t){let i=t.map((s)=>Math.max(0,s??0)),n=i.reduce((s,o)=>s+o,0),a=Math.max(e??0,n);return{total:a,parts:i,rest:Math.max(0,a-n)}}function Vr(e,t){if(e===void 0||!t)return"none";return e<t*0.95?"ok":e<=t?"tight":"over"}function An(e,t){return e===void 0?t:t===void 0?e:Math.max(e,t)}class mt extends fe{stats=[];days=[];selected;fetchedAt=0;fetchedDay=0;fetching=!1;failed=!1;n$={};segs=[];legend=[];bars=[];getCardSize(){return 7}setConfig(e){if(!e?.statistic)throw Error("Bitte den Gesamtzähler (statistic) angeben.");this.config={days:14,rest_name:"Rest der Wohnung",...e,parts:e.parts||[]},this.fetchedAt=0,this.build(),this.update()}color(e){return e<this.config.parts.length?this.config.parts[e].color||$n[e%$n.length]:"var(--rest)"}names(){return[...this.config.parts.map((e)=>e.name),this.config.rest_name||"Rest"]}build(){let e=this.frame("strom"),t=this.n$={},i=r("header"),n=r("div","badge");n.append(N(this.config.icon||"mdi:lightning-bolt"));let a=r("div","titles");a.append(r("h2","title",this.config.title||"Strom")),t.status=r("p","status"),a.append(t.status),t.chip=r("span","chip"),i.append(n,a,t.chip);let s=r("div","st-scale");t.track=r("div","st-track"),this.segs=this.names().map((g,u)=>{let p=r("span","st-seg");return q(p,"--c",this.color(u)),t.track.append(p),p}),t.mark=r("i","st-mark"),s.append(t.track,t.mark),t.legend=r("div","st-legend"),this.legend=this.names().map((g,u)=>{let p=r("button","st-item");p.type="button";let f=this.config.parts[u],h=f?f.today||f.statistic:this.config.today||this.config.statistic;p.addEventListener("click",()=>K(this,h));let m=r("i","st-dot");q(m,"--c",this.color(u));let b=r("span","st-val"),x=r("span","st-pct");return p.append(m,r("span","st-name",g),b,x),t.legend.append(p),{row:p,val:b,pct:x}});let o=r("div","st-days-wrap");t.daysHead=r("div","st-sub"),t.days=r("div","st-days"),t.line=r("i","st-line"),o.append(t.days,t.line);let d=r("button","st-year");d.type="button",d.addEventListener("click",()=>{if(this.config.forecast)K(this,this.config.forecast)}),t.year=d;let l=r("div","st-ytop");t.yname=r("span","st-yname","Jahr"),t.yval=r("span","st-yval"),l.append(t.yname,t.yval);let c=r("div","st-ytrack");t.yfore=r("span","st-yfore"),t.yused=r("span","st-yused"),t.ymark=r("i","st-ymark"),c.append(t.yfore,t.yused,t.ymark),t.ynote=r("p","st-ynote"),d.append(l,c,t.ynote),d.hidden=!this.config.forecast,e.append(i,s,t.legend,t.daysHead,o,d),this.bars=[]}async load(){let e=this.data;if(!e?.callWS||this.fetching)return;this.fetching=!0;let t=this.config.days||14,i=new Date(Ye(Date.now()));i.setDate(i.getDate()-(t-1));let n=[this.config.statistic,...this.config.parts.map((a)=>a.statistic)];try{let a=await e.callWS({type:"recorder/statistics_during_period",start_time:new Date(i.getTime()-43200000).toISOString(),end_time:new Date().toISOString(),statistic_ids:n,period:"day",types:["change"],units:{energy:"kWh"}});this.stats=n.map((s)=>{let o=new Map;for(let d of a?.[s]||[]){let l=Number(d.change);if(d.change===null||d.change===void 0||!Number.isFinite(l))continue;let c=Ye((typeof d.start==="number"?d.start:Date.parse(d.start))+43200000);o.set(c,(o.get(c)||0)+l)}return o}),this.failed=!1}catch{this.failed=!0}this.fetchedAt=Date.now(),this.fetchedDay=Ye(this.fetchedAt),this.fetching=!1,this.update()}compose(){let e=this.config.days||14,t=Ye(Date.now()),i=[];for(let n=e-1;n>=0;n--){let a=new Date(t);a.setDate(a.getDate()-n);let s=a.getTime(),o=(c)=>n===0?this.n(c):void 0,d=An(this.stats[0]?.get(s),o(this.config.today)),l=this.config.parts.map((c,g)=>An(this.stats[g+1]?.get(s),o(c.today)));i.push({day:s,...jr(d,l),missing:d===void 0&&l.every((c)=>c===void 0)})}return i}label(e){let t=Ye(Date.now()),i=new Date(t);if(i.setDate(i.getDate()-1),e===t)return"Heute";if(e===i.getTime())return"Gestern";return new Intl.DateTimeFormat("de-DE",{weekday:"short",day:"numeric",month:"short"}).format(e).replace(".","")}update(){let e=this.n$;if(!e.status)return;let t=Date.now();if(!this.fetching&&(!this.fetchedAt||t-this.fetchedAt>Kr||Ye(t)!==this.fetchedDay))this.load();this.days=this.compose();let i=this.days.filter((h)=>!h.missing),n=this.n(this.config.budget_day),a=Ye(t);if(this.selected===void 0||!this.days.some((h)=>h.day===this.selected))this.selected=a;let s=this.days.find((h)=>h.day===this.selected),o=s.day===a;if(!i.length)y(e.status,this.failed?"Die Strom-Statistik ist gerade nicht erreichbar.":"Zähler wird gelesen…");else y(e.status,`${this.label(s.day)}${o?" bisher":""}: ${Fe(s.total)}${n!==void 0?` · erlaubt ${Fe(n)}`:""}`);let d=n!==void 0&&!s.missing?s.total-n:void 0;if(e.chip.hidden=d===void 0,d!==void 0)y(e.chip,d>0?`+${Fe(d)}`:o?`noch ${Fe(-d)}`:"im Budget"),e.chip.classList.toggle("hot",d>0),e.chip.classList.toggle("ok",d<=0);this.card?.setAttribute("data-state",d===void 0?"none":d>0?"over":"ok");let l=[...s.parts,s.rest],c=Math.max(s.total,n??0,0.001);if(l.forEach((h,m)=>{q(this.segs[m],"flex-basis",`${h/c*100}%`),this.segs[m].hidden=h<=0,V(this.segs[m],"title",`${this.names()[m]}: ${Fe(h)}`)}),e.mark.hidden=n===void 0,n!==void 0)q(e.mark,"--x",`${Math.min(100,n/c*100)}%`);l.map((h,m)=>m).sort((h,m)=>l[m]-l[h]).forEach((h,m)=>{let b=this.legend[h];b.row.style.order=String(m),y(b.val,Fe(l[h])),y(b.pct,s.total>0?`${Math.round(l[h]/s.total*100)} %`:"")});let u=this.days.length;if(q(e.days,"--n",String(u)),this.bars.length!==u)this.bars=this.days.map(()=>{let h=r("button","st-day");h.type="button";let m=r("div","st-col"),b=r("div","st-stack");this.names().forEach((v,w)=>{let k=r("span");q(k,"--c",this.color(w)),b.append(k)}),m.append(b);let x=r("span","st-lbl");return h.append(m,x),e.days.append(h),{btn:h,stack:b,lbl:x}}),this.bars.forEach((h,m)=>h.btn.addEventListener("click",()=>{this.selected=this.days[m]?.day,this.update()}));let p=Math.max(n??0,...this.days.map((h)=>h.total),0.001),f=i.length?i.reduce((h,m)=>h+m.total,0)/i.length:0;if(y(e.daysHead,i.length?`Letzte ${u} Tage · Ø ${Fe(f)} pro Tag`:`Letzte ${u} Tage`),this.days.forEach((h,m)=>{let b=this.bars[m];q(b.stack,"--h",`${h.missing?0:Math.max(2,h.total/p*100)}%`),[...h.parts,h.rest].forEach((v,w)=>q(b.stack.children[w],"--v",String(v))),b.btn.classList.toggle("sel",h.day===this.selected),b.btn.classList.toggle("over",n!==void 0&&h.total>n),b.btn.disabled=h.missing,y(b.lbl,new Intl.DateTimeFormat("de-DE",{weekday:"short"}).format(h.day).replace(".","").slice(0,2));let x=`${this.label(h.day)}: ${h.missing?"keine Messwerte":Fe(h.total)}`;V(b.btn,"title",x),V(b.btn,"aria-label",x),V(b.btn,"aria-pressed",String(h.day===this.selected))}),e.line.hidden=n===void 0,n!==void 0)q(e.line,"--y",String(n/p));if(this.config.forecast){let h=this.n(this.config.forecast),m=this.n(this.config.used),b=this.n(this.config.budget),x=Vr(h,b);e.year.dataset.s=x,y(e.yname,"Jahr"),y(e.yval,h===void 0?"—":`Prognose ${dt(h)}${b?` / ${dt(b)}`:""}`);let v=Math.max(h??0,b??0,m??0,0.001)*1.04;if(q(e.yfore,"--f",`${(h??0)/v*100}%`),q(e.yused,"--u",`${(m??0)/v*100}%`),e.yused.hidden=m===void 0,e.ymark.hidden=!b,b)q(e.ymark,"--b",`${b/v*100}%`);let w=h===void 0||!b?"":h>b?`≈ ${dt(h-b)} über dem Budget.`:`≈ ${dt(b-h)} Luft bis zum Budget.`;y(e.ynote,m!==void 0?`Bisher ${dt(m)} im Abrechnungsjahr. ${w}`:`Hochrechnung aus deinem Verbrauch der letzten Wochen (saisonbereinigt). ${w}`)}}}var Dn="/local/flatwhite-home/photos";function Rn(e){if(e)Dn=e.replace(/\/$/,"")}function ae(e){return`${Dn}/${e}`}var Hn=new Map,On="flatwhite-photo-ratios";function Fn(){try{return JSON.parse(localStorage.getItem(On)||"{}")||{}}catch{return{}}}function Gr(e,t){let i=Fn();if(!Number.isFinite(t)||t<=0||i[e]===t)return;i[e]=t;try{localStorage.setItem(On,JSON.stringify(i))}catch{}}function Xe(e){let t=Hn.get(e);if(!t)t=new Promise((i)=>{let n=new Image;n.onload=()=>{if(n.naturalWidth&&n.naturalHeight)Gr(e,n.naturalWidth/n.naturalHeight);i(!0)},n.onerror=()=>i(!1),n.src=e}),Hn.set(e,t);return t}function mi(e){let t=Fn()[e];return t>0?t:void 0}function fi(e,t){e.style.aspectRatio=String(t),e.addEventListener("load",()=>{if(e.style.removeProperty("aspect-ratio"),!e.getAttribute("style"))e.removeAttribute("style")},{once:!0})}function ge(e,t,i){if(e.dataset.photo===t)return;e.dataset.photo=t;let n=mi(t);if(e.hidden=!n,i)i.hidden=!!n;if(n)fi(e,n),e.src=t;Xe(t).then((a)=>{if(e.dataset.photo!==t)return;if(e.hidden=!a,i)i.hidden=a;if(!a)e.style.removeProperty("aspect-ratio"),e.removeAttribute("src");else if(e.getAttribute("src")!==t)e.src=t})}function Bn(e,t,i){let n=JSON.stringify(t);if(e.dataset.photo===n)return;if(e.dataset.photo=n,e.hidden=!0,i)i.hidden=!1;e.removeAttribute("src"),e.style.removeProperty("aspect-ratio"),(async()=>{for(let a of t){let s=await Xe(a);if(e.dataset.photo!==n)return;if(s){ge(e,a,i);return}}})()}function Pn(e,t){let i=e?.entities?.[t]?.device_id;return i?e?.devices?.[i]:void 0}var bi=(e)=>String(e||"").toLowerCase().replace(/[™®]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),In=(e)=>bi(e).split("-")[0];function vi(e,t){let i=Pn(e,t),n=In(i?.manufacturer),a=bi(i?.model);return n&&a?`${n}-${a}.webp`:void 0}var Ur=new Set(["samsung","lg","sony","philips","hisense","tcl","panasonic","vizio"]);function Wn(e,t){let i=Pn(t,e.entity),n=In(i?.manufacturer),a=bi(i?.model),s=`${e.entity} ${e.name}`.toLowerCase(),o=t?.states[e.entity]?.attributes.device_class,d=vi(t,e.entity),l=d?[d]:[],c={files:[...l,"tv.webp"],glyph:"mdi:television"},g=(u)=>({files:[...l,...u?[u]:[],"speaker.webp"],glyph:"mdi:speaker"});if(o==="tv")return c;if(a.includes("homepod")||!a&&s.includes("homepod"))return g("homepod-mini.webp");if(n==="sonos"||!n&&s.includes("sonos"))return g("sonos-one.webp");if(o==="speaker"||o==="receiver"||/(?:sound-?bar|speaker)/.test(a))return g();if(!o&&Ur.has(n))return c;return/(^|[^a-z])tv([^a-z]|$)/.test(s)?c:g()}var It={micra:"Linea Micra",mini:"Linea Mini","mini-r":"Linea Mini R"};var xi={cream:"Creme",black:"Schwarz",white:"Weiß",red:"Rot",blue:"Blau (2026)",satin:"Satin-Metall (Micra)",grey:"Grau (Mini)",brushed:"Edelstahl gebürstet",stainless:"Edelstahl","light-blue":"Hellblau",yellow:"Gelb"},yi={micra:["cream","black","white","red","blue","satin","brushed"],mini:["stainless","black","white","red","light-blue","yellow"],"mini-r":["cream","black","white","red","blue","grey","brushed"]};function Yn(e,t){if(e==="micra"||e==="mini"||e==="mini-r")return e;let i=t?.toLowerCase().replace(/[_-]+/g," ").trim()??"";if(/mini\s*r\b/.test(i))return"mini-r";return i.includes("mini")?"mini":"micra"}function qr(e,t){return yi[e].includes(t)}function Zr(e){return e==="mini"?"stainless":"cream"}function wi(e,t){return t&&qr(e,t)?t:Zr(e)}var Xn={steamPower:["switch","steam_boiler",["steam_boiler_enable","steam_boiler"]],steamLevel:["select","steam_level",["steam_temp_select","steam_level"]],coffeeTarget:["number","coffee_target_temperature",["coffee_temp","coffee_target_temperature"]],coffeeReady:["sensor","coffee_boiler_ready_time",["coffee_boiler_ready_time"]],steamReady:["sensor","steam_boiler_ready_time",["steam_boiler_ready_time"]],brewing:["binary_sensor","brewing_active",["brew_active","brewing_active"]],brewStart:["sensor","brewing_start_time",["brewing_start_time"]],water:["binary_sensor","water_tank_empty",["water_tank","water_tank_empty"]],shots:["sensor","total_coffees_made",["drink_stats_coffee","total_coffees_made"]]};function Kn(e,t,i){let n=e.split(".").slice(1).join("."),a={};for(let s of Object.keys(Xn)){let[o,d,l]=Xn[s],c=t?i.filter((f)=>f.device_id===t&&!f.disabled_by&&f.entity_id.startsWith(o+".")&&l.some((h)=>f.unique_id?.endsWith("_"+h))):[],g=n?`${o}.${n}_${d}`:"",u=i.find((f)=>f.entity_id===g),p=!u||!u.disabled_by&&(!t||u.device_id===t);a[s]=c.length===1?c[0].entity_id:c.length>1||!p?"":g}return a}function ft(e){if(!e||e==="unavailable"||e==="unknown")return;let t=Date.parse(e);return Number.isFinite(t)?t:void 0}function $e(e){return!!e&&e!=="unavailable"&&e!=="unknown"}function ki(e,t){let i=Math.max(0,Math.ceil((e-t)/1000));return i>=60?`${Math.ceil(i/60)} Min.`:`${i} Sek.`}function _i(e,t,i){if(e==="off")return"Aus";if(e!=="on")return"Nicht verfügbar";if(t===void 0)return"An";return t>i?`Bereit in ${ki(t,i)}`:"Bereit"}function jn(e,t){if(e===void 0||e>t)return;let i=Math.floor((t-e)/1000);return`${Math.floor(i/60).toString().padStart(2,"0")}:${(i%60).toString().padStart(2,"0")}`}function Si(e){return e==="Bereit"||e==="An"||e.startsWith("Bereit in")?"ready":"inactive"}function Vn(e){return e==="off"?"OK":e==="on"?"Nachfüllen":"Nicht verfügbar"}var Gn=':host{display:block;height:100%;min-height:328px;container-type:inline-size;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:var(--primary-text-color)}*{box-sizing:border-box}button,select{font:inherit}ha-card{height:100%;min-height:328px;border-radius:28px;display:grid;grid-template-rows:auto minmax(100px,1fr) auto auto;gap:14px;padding:22px;border:1px solid transparent;box-shadow:none;overflow:hidden}.signature.light{--fg:#29241f;--muted:#686057;--face:#f8f8ee;--well:#e8e4da;--line:#ded8ce;--success:#35834e;--warning:#9c6f0d;--danger:#9b342a}.signature.dark{--fg:#f5eadb;--muted:#c6b6a7;--face:#302621;--well:#514036;--line:#675344;--success:#80b88c;--warning:#e1ba69;--danger:#ffb4a5}.glass.light{--fg:#202a36;--muted:#546170;--face:#ffffffa8;--well:#ffffff7a;--line:#ffffffb3;--success:#287941;--warning:#966810;--danger:#a02f30}.glass.dark{--fg:#f6f8fb;--muted:#c0c9d7;--face:#253247a8;--well:#ffffff12;--line:#ffffff26;--success:#8bcb9a;--warning:#e6c16d;--danger:#ffb5ad}ha-card{background:var(--face);color:var(--fg);border-color:var(--line)}.glass{backdrop-filter:blur(24px)}header{display:flex;align-items:center;gap:10px}.heading{flex:1;min-width:0}h2{margin:0;font-size:25px;line-height:1.1;overflow-wrap:anywhere}.wordmark{display:block;width:148px;height:27px;background:var(--fg);mask:left center/contain no-repeat}.maker{display:block;width:80px;height:14px;margin-top:5px;background:var(--muted);mask:left center/contain no-repeat}.icon-button{border:1px solid var(--line);background:var(--well);color:var(--fg);height:38px;width:38px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;cursor:pointer}.settings{border-color:transparent;background:transparent;width:30px}.power.on{background:var(--fg);color:var(--face)}ha-icon{--mdc-icon-size:19px}button:disabled{opacity:.4;cursor:default}button:focus-visible,select:focus-visible{outline:3px solid var(--fg);outline-offset:3px}.body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:center;min-height:0}.read{min-width:0}.status{font-size:18px;font-weight:650;letter-spacing:-.025em;line-height:1.2}.detail{color:var(--muted);font-size:12px;margin-top:4px;line-height:1.3}.detail:empty{display:none}.reading{display:flex;align-items:baseline;margin-top:20px;font-variant-numeric:tabular-nums;white-space:nowrap}.value{font-size:48px;line-height:1;letter-spacing:-.04em;font-weight:500}.unit{font-size:25px;letter-spacing:-.025em}.caption{font-size:12px;color:var(--muted);margin-top:7px}.photo{width:100%;height:100%;max-height:190px;min-height:0;object-fit:contain}.controls{display:grid;gap:9px}.control-row{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px}.segmented{display:flex;border-radius:24px;background:var(--well);border:1px solid var(--line);padding:3px}.segment{height:33px;min-width:38px;padding:0 10px;background:transparent;color:var(--fg);border:0;border-radius:20px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}.segment.selected{background:var(--fg);color:var(--face)}.segment+.segment{margin-left:2px}footer{display:flex;justify-content:space-between;gap:12px}.indicator{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--muted)}.dot{height:6px;width:6px;border-radius:50%;background:var(--muted)}.dot[data-state=ready]{background:var(--success)}.dot[data-state=waiting]{background:var(--warning)}.error{font-size:12px;color:var(--danger);margin:0}dialog{color:var(--primary-text-color,#253042);background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#d4dae2);border-radius:24px;padding:24px;width:min(360px,calc(100vw - 32px));box-shadow:0 16px 60px #0003}dialog::backdrop{background:#10182766;backdrop-filter:blur(8px)}.sheet-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h3{font-size:18px;margin:0}.sheet-header .icon-button{color:inherit;border-color:var(--divider-color,#ddd);background:transparent}label{display:grid;gap:7px;margin-top:16px;font-size:13px;font-weight:600}select{width:100%;padding:11px 12px;border-radius:12px;border:1px solid var(--divider-color,#c7ced8);background:var(--secondary-background-color,#f4f6f9);color:inherit;font-weight:400}.sheet-note{font-size:12px;line-height:1.5;color:var(--secondary-text-color,#606b78);margin-bottom:0}@container(min-width:500px){.controls{grid-template-columns:1fr 1fr;gap:26px}.value{font-size:58px}.status{font-size:22px}.photo{max-height:200px}}@container(max-width:320px){ha-card{padding:16px;gap:12px}.wordmark{width:128px;height:24px}.settings{width:24px}.value{font-size:38px}.status{font-size:16px}.segment{min-width:30px;padding:0 7px}.photo{max-height:155px}.maker{display:none}}@media(prefers-reduced-motion:no-preference){button{transition:background .18s,color .18s,opacity .18s}.dot{transition:background .2s}}\n\n/* Text fallbacks when no wordmark/logo files are supplied. */\nh2:not(.wordmark){font-size:24px;font-weight:650;letter-spacing:-.025em}\n.maker:not(.logo){width:auto;height:auto;background:none;mask:none;-webkit-mask:none;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}\n.photo[hidden]{display:none}\n\n/* Polish: a bigger machine fills the card\'s middle, and no label under 12px. */\n.photo{max-height:250px}\n.indicator{font-size:12px}\n.maker:not(.logo){font-size:12px}\n';var Ei={coffee:"Kaffee",steam:"Dampf",water:"Wasser"};class bt extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;registry=[];registryLoaded=!1;loadingRegistry=!1;preferences={};pending=!1;error="";timer;nodes={};levels=[];modelSelect;finishSelect;styleSelect;sheet;setConfig(e){if(!e.entity?.startsWith("switch."))throw Error("Bitte den Ein/Aus-Schalter der La Marzocco auswählen.");let t=this.config.entity!==e.entity;if(this.config={...e},t)this.preferences=Ue("flatwhite-coffee:"+e.entity),this.registryLoaded=!1,this.registry=[];this.ensureDOM(),this.update()}set hass(e){this.data=e,this.ensureDOM(),this.loadRegistry(),this.update()}get hass(){return this.data}connectedCallback(){this.ensureDOM(),this.update()}disconnectedCallback(){if(this.timer)clearInterval(this.timer);this.timer=void 0}getCardSize(){return 7}getGridOptions(){return{columns:12,rows:6,min_columns:6,min_rows:5}}static getStubConfig(e){return{entity:Object.keys(e.states).find((t)=>t.startsWith("switch.")&&/lmlm|coffee_machine/.test(t))||"switch.coffee_machine",model:"auto",finish:"cream",style:"signature"}}async loadRegistry(){if(this.registryLoaded||this.loadingRegistry||!this.data?.callWS)return;this.loadingRegistry=!0;try{this.registry=await this.data.callWS({type:"config/entity_registry/list"}),this.registryLoaded=!0}catch{this.registryLoaded=!0}finally{this.loadingRegistry=!1,this.update()}}get deviceId(){return this.registry.find((e)=>e.entity_id===this.config.entity)?.device_id||this.data?.entities?.[this.config.entity]?.device_id}get model(){return Yn(this.preferences.model||this.config.model||"auto",this.data?.devices?.[this.deviceId||""]?.model)}get finish(){return wi(this.model,this.preferences.finish||this.config.finish)}get cardStyle(){return this.preferences.style||this.config.style||"signature"}get bindings(){return Kn(this.config.entity,this.deviceId,this.registry)}entity(e){return this.data?.states[e]}get key(){return"flatwhite-coffee:"+this.config.entity}ensureDOM(){if(this.nodes.card)return;let e=r("style");e.textContent=Gn+ee,this.root.append(e);let t=r("ha-card","coffee");this.nodes.card=t,this.root.append(t);let i=r("header"),n=r("div","heading"),a=r("h2");this.nodes.title=a,n.append(a);let s=r("span","maker");s.setAttribute("role","img"),s.setAttribute("aria-label","La Marzocco"),s.textContent="La Marzocco",Xe(ae("la-marzocco.svg")).then((x)=>{if(!x)return;s.textContent="",s.classList.add("logo"),s.style.maskImage=`url("${ae("la-marzocco.svg")}")`}),n.append(s),i.append(n);let o=X("Aussehen der Maschine","mdi:dots-horizontal",()=>this.openSettings(),"icon-button settings");i.append(o),this.nodes.power=X("Maschine einschalten","mdi:power",()=>void this.power(),"icon-button power"),i.append(this.nodes.power),t.append(i);let d=r("div","body"),l=r("div","read");this.nodes.status=r("div","status"),this.nodes.status.setAttribute("role","status"),this.nodes.detail=r("div","detail");let c=r("div","reading");this.nodes.value=r("span","value","—"),this.nodes.unit=r("span","unit"),c.append(this.nodes.value,this.nodes.unit),this.nodes.caption=r("div","caption","Kaffee-Soll"),l.append(this.nodes.status,this.nodes.detail,c,this.nodes.caption),this.nodes.photo=r("img","photo"),d.append(l,this.nodes.photo),t.append(d);let g=r("div","controls"),u=r("div","control-row");this.nodes.tempLabel=r("span","","Temperatur");let p=r("div","segmented");this.nodes.lower=X("Kaffee-Soll senken","mdi:minus",()=>void this.temperature(-1),"segment"),this.nodes.raise=X("Kaffee-Soll erhöhen","mdi:plus",()=>void this.temperature(1),"segment"),p.append(this.nodes.lower,this.nodes.raise),u.append(this.nodes.tempLabel,p);let f=r("div","control-row");f.append(r("span","","Dampf")),this.nodes.steam=r("div","segmented steam"),this.nodes.steam.setAttribute("role","group"),this.nodes.steam.setAttribute("aria-label","Dampfkessel"),f.append(this.nodes.steam),g.append(u,f),t.append(g);let h=r("footer");for(let x of["coffee","steam","water"]){let v=r("span","indicator"),w=r("span","dot");w.setAttribute("aria-hidden","true");let k=r("span","",Ei[x]);v.append(w,k),h.append(v),this.nodes[x+"Dot"]=w,this.nodes[x+"Indicator"]=v}t.append(h),this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),t.append(this.nodes.error);let m=r("dialog");this.sheet=m,m.setAttribute("aria-label","Aussehen der Maschine");let b=r("div","sheet-header");b.append(r("h3","","Aussehen der Maschine"),X("Einstellungen schließen","mdi:close",()=>m.close())),m.append(b);for(let[x,v]of[["model","Maschine"],["finish","Farbe"],["style","Stil"]]){let w=r("label");w.append(r("span","",v));let k=r("select");if(k.setAttribute("aria-label",v),w.append(k),m.append(w),x==="model")this.modelSelect=k;if(x==="finish")this.finishSelect=k;if(x==="style")this.styleSelect=k;k.addEventListener("change",()=>{if(this.preferences[x]=k.value,x==="model")this.preferences.finish=wi(this.model,this.preferences.finish||this.config.finish);We(this.key,this.preferences),this.update(),this.syncSettings()})}m.append(r("p","sheet-note","Das Aussehen wird in diesem Browser gespeichert. Die Ein/Aus-Entität stellst du im Karten-Editor ein.")),m.addEventListener("click",(x)=>{if(x.target===m){let v=m.getBoundingClientRect(),w=x;if(w.clientX<v.left||w.clientX>v.right||w.clientY<v.top||w.clientY>v.bottom)m.close()}}),this.root.append(m)}openSettings(){this.syncSettings(),this.sheet?.showModal()}syncSettings(){let e=(t,i,n)=>{if(!t)return;t.replaceChildren(...Object.entries(i).map(([a,s])=>{let o=r("option","",s);return o.value=a,o})),t.value=n};e(this.modelSelect,{auto:"Automatisch (Home Assistant)",...It},this.preferences.model||this.config.model||"auto"),e(this.finishSelect,Object.fromEntries(yi[this.model].map((t)=>[t,xi[t]])),this.finish),e(this.styleSelect,{signature:"La Marzocco · Creme / Braun",glass:"Liquid Glass"},this.cardStyle)}update(){if(!this.nodes.card||!this.config.entity)return;let e=this.data,t=this.bindings,i=this.entity(this.config.entity),n=i?.state==="on",a=P(e)&&$e(i?.state),s=this.entity(t.coffeeTarget),o=this.entity(t.steamPower),d=this.entity(t.steamLevel),l=this.entity(t.water),c=Date.now(),g=ft(this.entity(t.coffeeReady)?.state),u=n&&this.entity(t.brewing)?.state==="on",p=l?.state==="on",f=ft(this.entity(t.brewStart)?.state),m=`coffee ${(this.getAttribute("appearance")?this.getAttribute("appearance")==="dark":e?.themes?.darkMode??matchMedia("(prefers-color-scheme:dark)").matches)?"dark":"light"} ${this.cardStyle==="glass"?"glass":"signature"}`;if(this.nodes.card.className!==m)this.nodes.card.className=m;let b=this.config.title||It[this.model],x=ae(`wordmark-${this.model}.svg`),v=this.nodes.title;if(v.dataset.shows!==`${this.model}|${b}`){if(v.dataset.shows=`${this.model}|${b}`,y(v,b),v.style.maskImage="none",v.classList.remove("wordmark"),!this.config.title){let C=this.model;Xe(x).then((_)=>{if(!_||this.model!==C||this.config.title)return;y(v,""),v.style.maskImage=`url("${x}")`,v.classList.add("wordmark"),v.setAttribute("aria-label",b)})}}let w=this.nodes.photo;ge(w,ae(`coffee-${this.model}-${this.finish}.webp`)),w.alt=`La Marzocco ${It[this.model]} in ${xi[this.finish]}`,y(this.nodes.status,!a?"Nicht verfügbar":p?"Wasser nachfüllen":!n?"Standby":u?"Bezug läuft":g===void 0?"Eingeschaltet":g>c?"Heizt auf":"Bereit zum Bezug"),y(this.nodes.detail,!a?"Verbindung zu Home Assistant prüfen":p?"Wassertank füllen, dann geht es weiter":n&&g&&g>c?`Kaffee bereit in ${ki(g,c)}`:n&&g&&!u?"Kaffeekessel bereit":"");let k=$e(s?.state)?Number(s?.state):NaN,E=u&&!p?jn(f,c):void 0;y(this.nodes.value,E||(u&&!p?"—":Number.isFinite(k)?String(k):"—")),y(this.nodes.unit,u&&!p?"":Number.isFinite(k)?s?.attributes.unit_of_measurement||e?.config?.unit_system?.temperature||"°C":""),y(this.nodes.caption,u&&!p?"Bezugszeit":"Kaffee-Soll"),y(this.nodes.tempLabel,u&&Number.isFinite(k)?`Temperatur · ${k}${s?.attributes.unit_of_measurement||"°C"}`:"Temperatur");let L=(C,_)=>{C.disabled=_};L(this.nodes.power,!a||this.pending),this.nodes.power.setAttribute("aria-label",n?"Maschine ausschalten":"Maschine einschalten"),this.nodes.power.title=n?"Maschine ausschalten":"Maschine einschalten",this.nodes.power.setAttribute("aria-pressed",String(n)),this.nodes.power.classList.toggle("on",n),L(this.nodes.lower,!a||!Number.isFinite(k)||this.pending),L(this.nodes.raise,!a||!Number.isFinite(k)||this.pending);let H=d?["off","1","2","3"]:["off","on"];if(this.levels.map((C)=>C.dataset.value).join()!==H.join())this.levels=H.map((C)=>{let _=r("button","segment",C==="off"?"Aus":C==="on"?"An":C);return _.type="button",_.dataset.value=C,_.setAttribute("aria-label",C==="off"?"Dampf aus":C==="on"?"Dampf an":`Dampfstufe ${C}`),_.addEventListener("click",()=>void this.setSteam(C)),_}),this.nodes.steam.replaceChildren(...this.levels);for(let C of this.levels){let _=o?.state==="on"?d?d.state:"on":"off";C.setAttribute("aria-pressed",String(C.dataset.value===_)),C.classList.toggle("selected",C.dataset.value===_),C.disabled=!a||!$e(o?.state)||!!d&&!$e(d.state)||this.pending}let D=a?_i(i?.state,g,c):"Nicht verfügbar",z=a?_i(!n?"off":o?.state,ft(this.entity(t.steamReady)?.state),c):"Nicht verfügbar",T=a?Vn(l?.state):"Nicht verfügbar";for(let[C,_,R]of[["coffee",D,Si(D)],["steam",z,Si(z)],["water",T,T==="OK"?"ready":T==="Nachfüllen"?"waiting":"inactive"]])this.nodes[C+"Dot"].dataset.state=R,this.nodes[C+"Indicator"].title=`${Ei[C]}: ${_}`,this.nodes[C+"Indicator"].setAttribute("aria-label",`${Ei[C]}: ${_}`);y(this.nodes.error,this.error),this.nodes.error.hidden=!this.error;let M=ft(this.entity(t.steamReady)?.state),B=a&&n&&(u||g!==void 0&&g>c||M!==void 0&&M>c);if(B&&!this.timer&&this.isConnected)this.timer=setInterval(()=>this.update(),1000);if(!B&&this.timer)clearInterval(this.timer),this.timer=void 0}async perform(e){if(this.pending)return;this.pending=!0,this.error="",this.update();try{await e()}catch{this.error="Die Maschine hat nicht reagiert. Bitte nochmal versuchen."}finally{this.pending=!1,this.update()}}async power(){if(!P(this.data)||!$e(this.entity(this.config.entity)?.state))return;await this.perform(()=>this.data.callService("switch",this.entity(this.config.entity)?.state==="on"?"turn_off":"turn_on",{entity_id:this.config.entity}))}async temperature(e){let t=this.bindings,i=this.entity(t.coffeeTarget);if(!P(this.data)||!$e(i?.state))return;let n=Number(i.state);if(!Number.isFinite(n))return;let a=Number(i.attributes.min??85),s=Number(i.attributes.max??104),o=Number(i.attributes.step??0.5),d=Math.min(s,Math.max(a,Math.round((n+e*o)*100)/100));if(d===n)return;await this.perform(()=>this.data.callService("number","set_value",{entity_id:t.coffeeTarget,value:d}))}async setSteam(e){let t=this.bindings,i=this.entity(t.steamPower),n=this.entity(t.steamLevel);if(!P(this.data)||!$e(i?.state)||n&&!$e(n.state))return;await this.perform(async()=>{if(e==="off"||e==="on")return this.data.callService("switch",e==="off"?"turn_off":"turn_on",{entity_id:t.steamPower});if(!n||!["1","2","3"].includes(e)||Array.isArray(n.attributes.options)&&!n.attributes.options.includes(e))throw Error("Diese Dampfstufe gibt es nicht");await this.data.callService("switch","turn_on",{entity_id:t.steamPower}),await this.data.callService("select","select_option",{entity_id:t.steamLevel,option:e})})}}var Li=[["live","Live"],["day","24 h"],["week","Woche"],["month","Monat"],["year","Jahr"]];var Mi=(e)=>{let t=new Date(e);return t.setMinutes(0,0,0),t.getTime()},ke=(e)=>{let t=new Date(e);return t.setHours(0,0,0,0),t.getTime()},Un=(e)=>{let t=new Date(e);return t.setDate(1),t.setHours(0,0,0,0),t.getTime()};function Wt(e,t){let i=[];if(e==="day"){let s=Mi(t);for(let o=0;o<24;o++)i.push(s-(23-o)*3600000);return{period:"hour",starts:i,from:i[0]}}if(e==="year"){let s=new Date(Un(t));for(let o=11;o>=0;o--){let d=new Date(s);d.setMonth(d.getMonth()-o),i.push(d.getTime())}return{period:"month",starts:i,from:i[0]}}let n=e==="week"?7:30,a=new Date(ke(t));for(let s=n-1;s>=0;s--){let o=new Date(a);o.setDate(o.getDate()-s),i.push(o.getTime())}return{period:"day",starts:i,from:i[0]}}function Qr(e,t){if(e==="hour")return Mi(t+60000);if(e==="day")return ke(t+43200000);return Un(t+1296000000)}function qn(e,t,i,n){let a=new Map;for(let o of e||[]){let d=Number(o.change);if(o.change===null||o.change===void 0||!Number.isFinite(d))continue;let l=typeof o.start==="number"?o.start:Date.parse(o.start);if(!Number.isFinite(l))continue;let c=Qr(t,l);a.set(c,(a.get(c)||0)+Math.max(0,d))}let s=i.length-1;return i.map((o,d)=>({start:o,value:a.get(o),partial:d===s&&n>=o}))}function Zn(e,t,i,n){if(i===void 0||!e.length)return e;let a=e.map((o)=>({...o})),s=a[a.length-1];if(t==="day"){if(s.start===ke(n))s.value=Math.max(s.value??0,i);return a}if(t==="hour"){let o=ke(n),d=a.slice(0,-1).filter((c)=>c.start>=o).reduce((c,g)=>c+(g.value??0),0),l=i-d;if(l>=0&&s.start===Mi(n))s.value=Math.max(s.value??0,l);return a}return a}function Jn(e){let t=[];for(let i of e||[]){let n=Number(i.s??i.state);if((i.s??i.state)===""||!Number.isFinite(n))continue;let a=i.lu!==void 0?i.lu*1000:i.lc!==void 0?i.lc*1000:Date.parse(i.last_updated??i.last_changed??"");if(Number.isFinite(a))t.push({t:a,w:n})}return t.sort((i,n)=>i.t-n.t)}function Qn(e,t,i){let n=e[e.length-1];if(n&&t.t<n.t)return e;if(n&&n.t===t.t)e[e.length-1]=t;else e.push(t);let a=t.t-i,s=0;while(s<e.length-1&&e[s+1].t<=a)s++;if(s)e.splice(0,s);return e}function ea(e,t,i,n){let a=Array(n).fill(void 0);if(!e.length||i<=t||n<=0)return a;let s=(i-t)/n,o=0;for(let d=0;d<n;d++){let l=t+d*s,c=l+s;while(o<e.length-1&&e[o+1].t<=l)o++;if(e[o].t>c)continue;let g=o,u=0,p=0;while(g<e.length&&e[g].t<c){let f=Math.max(l,e[g].t),h=Math.min(c,g+1<e.length?e[g+1].t:c);if(h>f)u+=e[g].w*(h-f),p+=h-f;g++}if(p>0)a[d]=u/p}return a}function Ci(e){if(!(e>0))return 1;let t=Math.pow(10,Math.floor(Math.log10(e)));for(let i of[1,1.5,2,2.5,3,4,5,6,8,10])if(e<=i*t*1.000000001)return Number((i*t).toPrecision(12));return 10*t}var Yt=(e)=>e!==null&&e!==void 0&&e!==""&&Number.isFinite(Number(e))?Number(e):void 0,es=(e)=>!!e&&e!=="unknown"&&e!=="unavailable",ta=["#ffb340","#ff7a45","#f2b233","#4aa3ff","#30b864","#bf5af2"],xt=(e,t)=>e.toLocaleString("de-DE",{minimumFractionDigits:t,maximumFractionDigits:t}),je=(e)=>e===void 0?"—":Math.abs(e)>=1000?`${xt(e/1000,2)} kW`:`${xt(Math.round(e),0)} W`,Ae=(e)=>e===void 0?"—":`${xt(e,e>=100?0:e>=10?1:2)} kWh`,Ai=(e)=>e.toLocaleString("de-DE",{maximumFractionDigits:2}),ia=(e)=>e>=1000?`${Ai(e/1000)} kW`:`${Ai(Math.round(e))} W`,na=(e)=>`${Ai(e)} kWh`,Ti=(e)=>e.toLocaleString("de-DE",{style:"currency",currency:"EUR"}),aa=["So","Mo","Di","Mi","Do","Fr","Sa"],$i=["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],vt=(e)=>String(new Date(e).getHours()).padStart(2,"0"),ts=(e)=>{let t=new Date(e);return`${vt(e)}:${String(t.getMinutes()).padStart(2,"0")}`},Ke=180,is={hour:300000,day:900000,month:3600000},ra="flatwhite-strom-live";class yt extends fe{sel=0;range="live";samples=[];seen=[];historyAsked=new Set;cache=new Map;loading=new Set;picked;hover;timer;drawnAt=0;n$={};chips=[];tabs=[];phases=[];bars=[];svg;area;line;liveValues=[];liveMax=1;getCardSize(){return 8}setConfig(e){if(!e?.devices?.length||e.devices.some((n)=>!n?.power))throw Error("Bitte mindestens ein Gerät mit Leistungssensor (devices: - name, power) angeben.");this.config={minutes:60,...e,devices:e.devices.map((n,a)=>({...n,color:n.color||ta[a%ta.length]}))};let t=Ue(ra),i=this.config.devices.findIndex((n)=>n.power===t.device);this.sel=i>=0?i:0,this.range=Li.some(([n])=>n===t.range)?t.range:this.config.range||"live",this.samples=this.config.devices.map(()=>[]),this.seen=[],this.historyAsked.clear(),this.cache.clear(),this.build(),this.update()}connectedCallback(){if(!this.timer)this.timer=setInterval(()=>{this.drawnAt=0,this.update()},5000)}disconnectedCallback(){if(this.timer)clearInterval(this.timer);this.timer=void 0}ago(e){let t=Math.max(0,Math.round((Date.now()-e)/1000));return t<10?"gerade eben gemessen":t<60?`vor ${t} s gemessen`:t<3600?`vor ${Math.round(t/60)} min gemessen`:"länger keine Änderung"}get device(){return this.config.devices[this.sel]}price(){return this.n(this.config.price)}keep(){return(this.config.minutes||60)*60000}build(){let e=this.config,t=this.frame("live"),i=this.n$={},n=r("header"),a=r("div","badge");a.append(N(e.icon||"mdi:flash"));let s=r("div","titles");s.append(r("h2","title",e.title||"Strom live")),i.status=r("p","status"),s.append(i.status),i.chip=r("span","chip lv-live"),n.append(a,s,i.chip);let o=r("div","lv-devices");o.setAttribute("role","group"),o.setAttribute("aria-label","Gerät"),this.chips=e.devices.map((v,w)=>{let k=r("button","lv-device");k.type="button",q(k,"--c",v.color);let E=r("i","lv-dot"),L=r("span","lv-dname",v.name),H=r("span","lv-dval");return k.append(E,L,H),k.addEventListener("click",()=>this.pick(w)),o.append(k),{btn:k,val:H}}),o.hidden=e.devices.length<2;let d=r("div","lv-hero"),l=r("button","lv-now");l.type="button",l.addEventListener("click",()=>K(this,this.device.power)),i.value=r("span","lv-value"),i.unit=r("span","lv-unit");let c=r("span","lv-big");c.append(i.value,i.unit),i.nowLabel=r("span","lv-label","Leistung jetzt"),l.append(i.nowLabel,c);let g=r("button","lv-today");g.type="button",g.addEventListener("click",()=>K(this,this.device.today||this.device.energy||this.device.power)),i.todayVal=r("span","lv-today-val"),i.todayCost=r("span","lv-today-cost"),g.append(r("span","lv-label","Heute"),i.todayVal,i.todayCost),d.append(l,g),i.phases=r("div","lv-phases");let u=r("div","lv-tabs");u.setAttribute("role","group"),u.setAttribute("aria-label","Zeitraum"),this.tabs=Li.map(([v,w])=>{let k=r("button","lv-tab",w);return k.type="button",k.addEventListener("click",()=>this.setRange(v)),u.append(k),{range:v,btn:k}});let p=r("section","lv-chart");i.readout=r("div","lv-readout"),i.readout.setAttribute("aria-live","polite");let f=r("div","lv-plot");i.plot=f,i.grid=r("div","lv-grid"),i.gridTop=r("span","lv-gl top"),i.gridMid=r("span","lv-gl mid"),i.grid.append(i.gridTop,i.gridMid,r("span","lv-gl base"));let h="http://www.w3.org/2000/svg",m=document.createElementNS(h,"svg");m.setAttribute("class","lv-svg"),m.setAttribute("preserveAspectRatio","none"),m.setAttribute("aria-hidden","true");let b=document.createElementNS(h,"defs"),x=document.createElementNS(h,"linearGradient");x.setAttribute("id","lv-fade"),x.setAttribute("x1","0"),x.setAttribute("y1","0"),x.setAttribute("x2","0"),x.setAttribute("y2","1");for(let[v,w]of[["0",".32"],["1","0"]]){let k=document.createElementNS(h,"stop");k.setAttribute("offset",v),k.setAttribute("stop-color","currentColor"),k.setAttribute("stop-opacity",w),x.append(k)}b.append(x),this.area=document.createElementNS(h,"path"),this.area.setAttribute("class","lv-area"),this.area.setAttribute("fill","url(#lv-fade)"),this.line=document.createElementNS(h,"path"),this.line.setAttribute("class","lv-line"),m.append(b,this.area,this.line),this.svg=m,i.dot=r("i","lv-head"),i.guide=r("i","lv-guide"),i.bars=r("div","lv-bars"),i.bars.addEventListener("pointerleave",()=>{if(this.hover!==void 0)this.hover=void 0,this.renderReadout(),this.markBars()}),i.inner=r("div","lv-inner"),i.inner.append(m,i.bars,i.guide,i.dot),f.append(i.grid,i.inner),i.inner.addEventListener("pointermove",(v)=>this.track(v)),i.inner.addEventListener("pointerdown",(v)=>this.track(v)),f.addEventListener("pointerleave",()=>{if(this.range==="live"&&this.hover!==void 0)this.hover=void 0,this.renderReadout(),this.placeGuide()}),i.axis=r("div","lv-axis"),i.foot=r("div","lv-foot"),p.append(i.readout,f,i.axis),t.append(n,o,d,i.phases,u,p,i.foot)}pick(e){if(e===this.sel)return;this.sel=e,this.picked=void 0,this.hover=void 0,this.save(),this.update()}setRange(e){if(e===this.range)return;this.range=e,this.picked=void 0,this.hover=void 0,this.save(),this.update()}save(){We(ra,{device:this.device.power,range:this.range})}record(){let e=Date.now();this.config.devices.forEach((t,i)=>{let n=this.e(t.power),a=n?.last_updated||n?.last_changed;if(!n||a===this.seen[i])return;this.seen[i]=a;let s=Yt(n.state);if(s===void 0)return;let o=Math.min(e,Date.parse(a||"")||e);Qn(this.samples[i],{t:o,w:s},this.keep()+60000)})}async loadHistory(e){if(this.historyAsked.has(e)||!this.data?.callWS)return;this.historyAsked.add(e);let t=this.config.devices[e].power;try{let i=await this.data.callWS({type:"history/history_during_period",start_time:new Date(Date.now()-this.keep()).toISOString(),entity_ids:[t],minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),n=Jn(i?.[t]),a=this.samples[e],s=a[0]?.t??1/0;this.samples[e]=[...n.filter((o)=>o.t<s),...a]}catch{}this.drawnAt=0,this.update()}key(e,t){return`${e}:${t}`}async loadStats(e,t){let i=this.config.devices[e],n=this.key(e,t);if(!i.energy||!this.data?.callWS||this.loading.has(n))return;this.loading.add(n);let a=Date.now(),s=Wt(t,a),o=s.period==="hour"?0:s.period==="day"?43200000:1296000000;try{let d=await this.data.callWS({type:"recorder/statistics_during_period",start_time:new Date(s.from-o).toISOString(),end_time:new Date(a).toISOString(),statistic_ids:[i.energy],period:s.period,types:["change"],units:{energy:"kWh"}});this.cache.set(n,{at:Date.now(),day:ke(a),period:s.period,slots:qn(d?.[i.energy],s.period,s.starts,a)})}catch{this.cache.set(n,{at:Date.now(),day:ke(a),period:s.period,slots:s.starts.map((d)=>({start:d,partial:!1})),failed:!0})}this.loading.delete(n),this.update()}slots(e,t){let i=this.cache.get(this.key(e,t)),n=Date.now(),a=Wt(t,n);if(!i||n-i.at>is[a.period]||i.day!==ke(n)||i.slots[i.slots.length-1]?.start!==a.starts[a.starts.length-1])this.loadStats(e,t);if(!i)return;return{slots:Zn(i.slots,i.period,this.n(this.config.devices[e].today),n),period:i.period,failed:i.failed}}todayKwh(e){let t=this.n(this.config.devices[e].today);if(t!==void 0)return t;let i=this.slots(e,"day");if(!i)return;let n=ke(Date.now()),a=i.slots.filter((s)=>s.start>=n&&s.value!==void 0);return a.length?a.reduce((s,o)=>s+o.value,0):void 0}update(){if(!this.card||!this.data)return;let e=this.n$,t=this.config,i=this.device,n=P(this.data);if(this.record(),!this.historyAsked.has(this.sel))this.loadHistory(this.sel);q(this.card,"--c",i.color);let a=this.e(i.power),s=es(a?.state)?Yt(a.state):void 0,o=this.samples[this.sel][this.samples[this.sel].length-1]?.t;if(y(e.status,`${i.name} · ${o===void 0?"wartet auf Messwerte":this.ago(o)}`),y(e.chip,!n?"Getrennt":s===void 0?"Keine Daten":"Live"),e.chip.classList.toggle("on",n&&s!==void 0),this.chips.forEach((p,f)=>{let h=f===this.sel;p.btn.classList.toggle("sel",h),V(p.btn,"aria-pressed",String(h));let m=Yt(this.e(t.devices[f].power)?.state);y(p.val,je(m))}),s===void 0)y(e.value,"—"),y(e.unit,"");else if(Math.abs(s)>=1000)y(e.value,xt(s/1000,2)),y(e.unit,"kW");else y(e.value,xt(Math.round(s),0)),y(e.unit,"W");let d=this.todayKwh(this.sel),l=this.price();y(e.todayVal,Ae(d)),y(e.todayCost,d!==void 0&&l!==void 0?Ti(d*l):"");let c=i.phases||[];U(e.phases,`${this.sel}:${c.map((p)=>p.power).join()}`,()=>(this.phases=c.map((p)=>{let f=r("button","lv-phase");f.type="button",f.addEventListener("click",()=>K(this,p.power));let h=r("span","lv-ptop"),m=r("span","lv-pval");h.append(r("span","lv-pname",p.name),m);let b=r("span","lv-ptrack"),x=r("i","lv-pbar");return b.append(x),f.append(h,b),{row:f,val:m,bar:x}}),this.phases.map((p)=>p.row))),e.phases.hidden=!c.length;let g=c.map((p)=>Yt(this.e(p.power)?.state)),u=Math.max(1,...g.map((p)=>Math.abs(p??0)));this.phases.forEach((p,f)=>{y(p.val,je(g[f])),q(p.bar,"--w",`${Math.round(Math.abs(g[f]??0)/u*100)}%`)});for(let p of this.tabs){let f=p.range===this.range;p.btn.classList.toggle("sel",f),V(p.btn,"aria-pressed",String(f)),p.btn.disabled=p.range!=="live"&&!i.energy}if(this.range!=="live"&&!i.energy)this.range="live";this.card.dataset.range=this.range,this.draw()}draw(){if(!this.card)return;let e=this.n$,t=this.range==="live";if(this.svg.style.display=t?"":"none",e.dot.hidden=!t,e.bars.hidden=t,t){let i=Date.now();if(i-this.drawnAt<1000)return;this.drawnAt=i,this.drawLive(i)}else e.guide.hidden=!0,this.drawBars();this.renderReadout()}drawLive(e){let t=this.n$,i=this.keep(),n=e-i,a=this.liveValues=ea(this.samples[this.sel],n,e,Ke),s=a.filter((v)=>v!==void 0),o=s.length?Math.max(...s):0,d=this.liveMax=Ci(Math.max(o*1.08,50)),l=(v)=>(100-Math.max(0,Math.min(1,v/d))*100).toFixed(2),c="",g="",u=-1,p=(v)=>{if(u>=0)g+=`L${v},100L${u},100Z`;u=-1};a.forEach((v,w)=>{if(v===void 0){p(w);return}let k=w,E=w+1,L=l(v);if(u<0)c+=`M${k},${L}`,g+=`M${k},100L${k},${L}`,u=k;else c+=`L${k},${L}`,g+=`L${k},${L}`;c+=`L${E},${L}`,g+=`L${E},${L}`}),p(a.length),this.svg.setAttribute("viewBox",`0 0 ${Ke} 100`),this.line.setAttribute("d",c),this.area.setAttribute("d",g);let f=[...a].reverse().find((v)=>v!==void 0);if(t.dot.hidden=f===void 0,f!==void 0)q(t.dot,"--y",`${l(f)}%`);y(t.gridTop,ia(d)),y(t.gridMid,ia(d/2));let h=Math.round(i/60000),m=[`vor ${h} min`,`${Math.round(h*2/3)}`,`${Math.round(h/3)}`,"jetzt"];U(t.axis,`live:${h}`,()=>m.map((v)=>r("span","",v))),t.axis.className="lv-axis spread";let b=s.length?s.reduce((v,w)=>v+w,0)/s.length:void 0,x=b!==void 0?b*(s.length/Ke)*i/3600000/1000:void 0;y(t.foot,s.length?`Spitze ${je(o)} · Ø ${je(b)} · ${Ae(x)} in ${h} Minuten`:"Sammle Messwerte …"),this.placeGuide()}drawBars(){let e=this.n$,t=this.range,i=this.slots(this.sel,t),n=Wt(t,Date.now()),a=i?.slots||n.starts.map((h)=>({start:h,partial:!1})),s=a.map((h)=>h.value??0),o=Ci(Math.max(...s,0.1)*1.05);if(y(e.gridTop,na(o)),y(e.gridMid,na(o/2)),e.bars.children.length!==a.length||e.bars.dataset.r!==t)e.bars.dataset.r=t,this.bars=a.map((h,m)=>{let b=r("button","lv-bar");b.type="button";let x=r("i","lv-fill");return b.append(x),b.addEventListener("click",()=>{this.picked=this.picked===m?void 0:m,this.renderReadout(),this.markBars()}),b.addEventListener("pointerenter",(v)=>{if(v.pointerType==="mouse")this.hover=m,this.renderReadout(),this.markBars()}),{btn:b,fill:x}}),e.bars.replaceChildren(...this.bars.map((h)=>h.btn));q(e.bars,"--n",String(a.length)),q(e.axis,"--n",String(a.length)),a.forEach((h,m)=>{let b=this.bars[m];q(b.fill,"--h",`${h.value===void 0?0:Math.max(1.5,h.value/o*100)}%`),b.btn.classList.toggle("partial",h.partial),b.btn.classList.toggle("empty",h.value===void 0),V(b.btn,"aria-label",`${this.slotName(h,i?.period||n.period)}: ${Ae(h.value)}`)}),this.markBars();let d=a.map((h,m)=>this.axisLabel(h.start,m,a.length,t));U(e.axis,`${t}:${d.join("|")}`,()=>d.map((h)=>r("span","",h))),e.axis.className="lv-axis cols";let l=a.filter((h)=>h.value!==void 0),c=l.reduce((h,m)=>h+m.value,0),g=this.price(),u=t==="day"?"Stunde":t==="year"?"Monat":"Tag",p=l.filter((h)=>!h.partial),f=p.length?p.reduce((h,m)=>h+m.value,0)/p.length:void 0;y(e.foot,!i?"Lädt …":i.failed?"Verlauf gerade nicht abrufbar.":!l.length?"Für diesen Zeitraum gibt es noch keine Messwerte.":`Summe ${Ae(c)}${g!==void 0?` · ${Ti(c*g)}`:""}${f!==void 0?` · Ø ${Ae(f)} pro ${u}`:""}`)}markBars(){let e=this.hover??this.picked;this.bars.forEach((t,i)=>{t.btn.classList.toggle("sel",e===i),V(t.btn,"aria-pressed",String(this.picked===i))}),this.n$.bars.classList.toggle("focus",e!==void 0)}axisLabel(e,t,i,n){let a=new Date(e),s=t===i-1;if(n==="day")return s?"jetzt":t%4===0?vt(e):"";if(n==="week")return s?"Heute":aa[a.getDay()];if(n==="month")return s?"Heute":(i-1-t)%7===0?`${a.getDate()}.`:"";return $i[a.getMonth()]}slotName(e,t){let i=new Date(e.start);if(t==="hour")return e.partial?`Seit ${vt(e.start)}:00 Uhr`:`${vt(e.start)}–${vt(e.start+3600000)} Uhr${ke(e.start)!==ke(Date.now())?" (gestern)":""}`;if(t==="day")return e.partial?"Heute bis jetzt":`${aa[i.getDay()]}, ${i.getDate()}. ${$i[i.getMonth()]}`;return`${$i[i.getMonth()]} ${i.getFullYear()}${e.partial?" bis jetzt":""}`}renderReadout(){let e=this.n$;if(this.range==="live"){let s=this.hover,o=s===void 0?void 0:this.liveValues[s];if(s!==void 0&&o!==void 0){let d=Date.now()-this.keep()+(s+0.5)*this.keep()/Ke;y(e.readout,`${ts(d)} Uhr · ${je(o)}`)}else y(e.readout,`Letzte ${Math.round(this.keep()/60000)} Minuten · Leistung`);return}let t=this.range,i=this.hover??this.picked,n=this.cache.has(this.key(this.sel,t))?this.slots(this.sel,t):void 0,a=i!==void 0?n?.slots[i]:void 0;if(a&&n){let s=this.price();y(e.readout,`${this.slotName(a,n.period)} · ${Ae(a.value)}${a.value!==void 0&&s!==void 0?` · ${Ti(a.value*s)}`:""}`);return}y(e.readout,{day:"Letzte 24 Stunden · kWh pro Stunde",week:"Letzte 7 Tage · kWh pro Tag",month:"Letzte 30 Tage · kWh pro Tag",year:"Letzte 12 Monate · kWh pro Monat"}[t])}track(e){if(this.range!=="live")return;let t=this.n$.inner.getBoundingClientRect();if(!t.width)return;let i=Math.max(0,Math.min(Ke-1,Math.floor((e.clientX-t.left)/t.width*Ke)));if(i===this.hover)return;this.hover=i,this.renderReadout(),this.placeGuide()}placeGuide(){let e=this.n$.guide,t=this.hover,i=t===void 0?void 0:this.liveValues[t];if(e.hidden=this.range!=="live"||i===void 0,t===void 0||i===void 0)return;q(e,"--x",`${((t+0.5)/Ke*100).toFixed(2)}%`),q(e,"--y",`${(100-Math.min(1,i/this.liveMax)*100).toFixed(2)}%`)}}var ns=["So","Mo","Di","Mi","Do","Fr","Sa"],as=["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"],rs=["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],ss=["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],be=(e)=>{let t=new Date(e);return new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime()},Be=(e,t)=>{let i=new Date(e);return new Date(i.getFullYear(),i.getMonth(),i.getDate()+t).getTime()};function sa(e){if(typeof e!=="string"||!e)return;let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(t)return{t:new Date(Number(t[1]),Number(t[2])-1,Number(t[3])).getTime(),date:!0};let i=Date.parse(e);return Number.isFinite(i)?{t:i,date:!1}:void 0}function oa(e,t){let i=[],n=e&&typeof e==="object"?e:{};return t.forEach((a,s)=>{for(let o of n[a]?.events||[]){let d=o,l=sa(d.start),c=sa(d.end);if(!l)continue;let g=l.date,u=c&&c.t>l.t?c.t:g?Be(l.t,1):l.t;i.push({cal:s,summary:String(d.summary||"Termin").trim()||"Termin",start:l.t,end:u,allDay:g,location:typeof d.location==="string"&&d.location.trim()?d.location.trim():void 0,description:typeof d.description==="string"&&d.description.trim()?d.description.trim():void 0})}}),i.sort((a,s)=>a.start-s.start||Number(s.allDay)-Number(a.allDay)||a.end-s.end||a.summary.localeCompare(s.summary))}var Ne=(e)=>e.allDay?e.end-e.start>90000000:be(e.start)!==be(e.end-1),da=(e,t)=>e.start<Be(t,1)&&e.end>t;function Xt(e,t){let i=be(t);return e.filter((n)=>da(n,i))}function la(e,t,i){let n=Be(be(t),1),a=Be(be(t),i+1),s=new Map;for(let o of e){if(o.start<n||o.start>=a)continue;let d=be(o.start);if(!s.has(d))s.set(d,[]);s.get(d).push(o)}return[...s.entries()].sort((o,d)=>o[0]-d[0]).map(([o,d])=>({day:o,events:d}))}function ca(e,t){let i=e.find((n)=>!n.allDay&&!Ne(n)&&n.start<=t&&n.end>t);if(i)return i;return e.find((n)=>n.start>t)||e.find((n)=>n.allDay&&n.end>t&&!Ne(n))}function Ni(e,t){let i=Math.round((be(e)-be(t))/86400000);if(i===0)return"Heute";if(i===1)return"Morgen";if(i===2)return"Übermorgen";let n=new Date(e);return`${ns[n.getDay()]} ${n.getDate()}.${n.getMonth()+1}.`}function pa(e,t){let i=Math.round((be(e)-be(t))/86400000);return i>=2?`in ${i} Tagen`:""}var _e=(e)=>{let t=new Date(e);return`${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`},wt=(e)=>{let t=new Date(e);return`${t.getDate()}. ${rs[t.getMonth()]}`},ha=(e)=>{let t=new Date(e);return{weekday:as[t.getDay()],month:ss[t.getMonth()],date:t.getDate()}};function Kt(e,t){if(Ne(e)){let i=e.allDay?e.end-86400000:e.end;if(e.start<t)return`bis ${wt(i)}`;return e.allDay?`bis ${wt(i)}`:`ab ${_e(e.start)} · bis ${wt(i)}`}if(e.allDay)return"ganztägig";return e.end>e.start?`${_e(e.start)}–${_e(e.end)}`:_e(e.start)}function ga(e,t){if(!e)return"";if(!e.allDay&&e.start<=t&&e.end>t)return`Jetzt · ${e.summary}`;let i=Ni(e.start,t);return`${e.allDay?i==="Heute"?"Heute":i:i==="Heute"?_e(e.start):`${i} ${_e(e.start)}`} · ${e.summary}`}function ua(e,t,i=7,n=22){let a=i,s=n;for(let o of e){if(o.allDay||Ne(o)||!da(o,t))continue;let d=new Date(Math.max(o.start,t)),l=new Date(Math.min(o.end,Be(t,1)));a=Math.min(a,d.getHours()),s=Math.max(s,l.getTime()>=Be(t,1)?24:l.getHours()+(l.getMinutes()?1:0))}return{start:t+a*3600000,end:t+s*3600000,from:a,to:s}}function ma(e,t){let i=t.end-t.start,n=Math.max(e.start,t.start),a=Math.min(Math.max(e.end,e.start),t.end),s=Math.min(100,Math.max(0,(n-t.start)/i*100)),o=Math.max(1.2,Math.min(100-s,(a-n)/i*100));return{left:s,width:o}}function fa(e){let t=[];return e.map((i)=>{let n=t.findIndex((a)=>a<=i.start);if(n<0)n=t.length,t.push(i.end);else t[n]=i.end;return n})}var os=300000,Hi=new Map,zi=new Map;function Di(e,t,i,n=!1){if(!e?.callWS||!t.length)return;let a=`${t.join(",")}|${i}`,s=Hi.get(a);if(!n&&s&&Date.now()-s.at<(s.failed?60000:os))return Promise.resolve(s);let o=zi.get(a);if(o)return o;let d=be(Date.now()),l=e.callWS({type:"call_service",domain:"calendar",service:"get_events",service_data:{start_date_time:new Date(d).toISOString(),end_date_time:new Date(Be(d,i+1)).toISOString()},target:{entity_id:t},return_response:!0}).then((c)=>({at:Date.now(),events:oa(c?.response??c,t)})).catch(()=>({at:Date.now(),events:s?.events||[],failed:!0})).then((c)=>(Hi.set(a,c),zi.delete(a),c));return zi.set(a,l),l}function Ri(e,t){return Hi.get(`${e.join(",")}|${t}`)}function ba(e,t){if(t.name)return t.name;let i=String(e?.states[t.entity]?.attributes.friendly_name||t.entity.split(".")[1].replace(/_/g," ")),n=i.replace(/^i\s?cloud\s+/i,"").trim()||i;return n.charAt(0).toUpperCase()+n.slice(1)}class kt extends fe{n$={};loaded;timer;sig="";getCardSize(){return 6}setConfig(e){if(!e?.calendars?.length||e.calendars.some((t)=>!t?.entity?.startsWith("calendar.")))throw Error("Bitte mindestens einen Kalender angeben (calendars: - entity: calendar.…).");this.config={...e,calendars:e.calendars.map((t)=>({...t}))},this.loaded=Ri(this.ids(),this.days()),this.sig="",this.build(),this.update()}connectedCallback(){if(!this.timer)this.timer=setInterval(()=>{this.sig="",this.update()},60000)}disconnectedCallback(){if(this.timer)clearInterval(this.timer);this.timer=void 0}ids(){return this.config.calendars.map((e)=>e.entity)}days(){return Math.max(1,Math.min(60,Math.round(this.config.days||14)))}build(){let e=this.config,t=this.frame("agenda"),i=r("header"),n=r("div","badge");n.append(N(e.icon||"mdi:calendar-month-outline"));let a=r("div","titles"),s=r("button","title",e.title||"Termine");s.addEventListener("click",()=>K(this,e.calendars[0].entity)),this.n$.status=r("p","status"),a.append(s,this.n$.status),this.n$.chip=r("span","chip"),i.append(n,a,this.n$.chip);let o=r("section","ag-today"),d=r("div","ag-date");this.n$.num=r("span","ag-num");let l=r("div","ag-words");this.n$.weekday=r("span","ag-weekday"),this.n$.month=r("span","ag-month"),l.append(this.n$.weekday,this.n$.month),d.append(this.n$.num,l);let c=r("div","ag-day");this.n$.allday=r("div","ag-allday"),this.n$.track=r("div","ag-track"),this.n$.track.setAttribute("role","img"),this.n$.hours=r("div","ag-hours"),c.append(this.n$.allday,this.n$.track,this.n$.hours),o.append(d,c),this.n$.list=r("div","ag-list"),this.n$.legend=r("div","ag-legend"),t.append(i,o,this.n$.list,this.n$.legend)}color(e){return this.config.calendars[e]?.color||`var(--cal-${e%6})`}open(e){K(this,this.config.calendars[e.cal]?.entity||this.config.calendars[0].entity)}update(){if(!this.card||!this.config)return;let e=this.ids(),t=this.days(),i=P(this.data)?Di(this.data,e,t):void 0;if(i)i.then((M)=>{if(M!==this.loaded)this.loaded=M,this.sig="",this.update()});let n=Date.now(),a=this.loaded?.events,s=`${Math.floor(n/60000)}|${this.loaded?.at}|${this.card.classList.contains("dark")}|${e.map((M)=>this.data?.states[M]?.attributes.friendly_name).join()}`;if(s===this.sig)return;this.sig=s;let o=be(n),d=ha(n);y(this.n$.num,String(d.date)),y(this.n$.weekday,d.weekday),y(this.n$.month,d.month);let l=a?Xt(a,n):[],c=a?la(a,n,t):[],g=c.reduce((M,B)=>M+B.events.length,0);y(this.n$.status,!a?this.loaded?.failed?"Kalender nicht erreichbar":"Lädt Termine …":[l.length?`Heute ${l.length} ${l.length===1?"Termin":"Termine"}`:"Heute frei",g?`${g} ${g===1?"Termin":"Termine"} in ${t} Tagen`:""].filter(Boolean).join(" · "));let u=l.find((M)=>!M.allDay&&!Ne(M)&&M.start<=n&&M.end>n);y(this.n$.chip,u?`Läuft bis ${_e(u.end)}`:""),this.n$.chip.hidden=!u;let p=l.filter((M)=>M.allDay||Ne(M));U(this.n$.allday,JSON.stringify(p.map((M)=>[M.cal,M.summary,M.start,M.end])),()=>p.map((M)=>{let B=r("button","ag-pill");return B.style.setProperty("--c",this.color(M.cal)),B.append(r("span","ag-pill-dot"),r("span","ag-pill-text",M.summary),r("span","ag-pill-time",Kt(M,o))),B.addEventListener("click",()=>this.open(M)),B})),this.n$.allday.hidden=!p.length;let f=l.filter((M)=>!M.allDay&&!Ne(M)),h=ua(l,o),m=fa(f),b=Math.max(1,...m.map((M)=>M+1));this.n$.track.style.setProperty("--lanes",String(Math.min(3,b))),this.n$.track.setAttribute("aria-label",f.length?`Heute: ${f.map((M)=>`${Kt(M,o)} ${M.summary}`).join(", ")}`:"Heute keine Termine mit Uhrzeit");let x=[];for(let M=h.from;M<=h.to;M++){let B=r("i",M%3===0?"ag-tick major":"ag-tick");B.style.left=`${(M-h.from)/(h.to-h.from)*100}%`,x.push(B)}let v=f.map((M,B)=>{let C=ma(M,h),_=r("button","ag-block");return _.style.left=`${C.left}%`,_.style.width=`${C.width}%`,_.style.setProperty("--lane",String(Math.min(2,m[B]))),_.style.setProperty("--c",this.color(M.cal)),_.classList.toggle("past",M.end<=n),_.classList.toggle("current",M.start<=n&&M.end>n),_.title=`${Kt(M,o)} · ${M.summary}`,_.append(r("span","ag-block-text",M.summary)),_.addEventListener("click",()=>this.open(M)),_}),w=r("i","ag-now"),k=n>=h.start&&n<=h.end;if(w.hidden=!k,k)w.style.left=`${(n-h.start)/(h.end-h.start)*100}%`,w.dataset.time=_e(n);let E=f.length?[]:[r("span","ag-free",a?p.length?"Keine Termine mit Uhrzeit":"Heute frei":"")];this.n$.track.replaceChildren(...x,...v,...E,w);let L=[];for(let M=Math.ceil(h.from/3)*3;M<=h.to;M+=3){let B=r("span","",`${String(M%24).padStart(2,"0")}`);B.style.left=`${(M-h.from)/(h.to-h.from)*100}%`,L.push(B)}this.n$.hours.replaceChildren(...L);let H=Math.max(1,this.config.limit||6),D=0,z=[];for(let M of c){if(D>=H)break;let B=r("div","ag-group"),C=r("div","ag-group-head");C.append(r("span","ag-group-day",Ni(M.day,n)),r("span","ag-group-dist",pa(M.day,n))),B.append(C);for(let _ of M.events){if(D>=H)break;D++;let R=r("button","ag-row");R.style.setProperty("--c",this.color(_.cal));let A=r("span",_.allDay?"ag-when word":"ag-when",_.allDay?"ganztägig":_e(_.start)),O=r("span","ag-text");O.append(r("span","ag-sum",_.summary),r("span","ag-meta",[Ne(_)?`bis ${wt(_.allDay?_.end-86400000:_.end)}`:!_.allDay&&_.end>_.start?`bis ${_e(_.end)}`:"",_.location||"",this.config.calendars.length>1?ba(this.data,this.config.calendars[_.cal]):""].filter(Boolean).join(" · "))),R.append(r("span","ag-bar"),A,O),R.addEventListener("click",()=>this.open(_)),B.append(R)}z.push(B)}if(a&&!c.length){let M=r("div","ag-empty");M.append(N("mdi:calendar-check-outline"),r("span","",`Keine weiteren Termine in den nächsten ${t} Tagen`)),z.push(M)}if(g>D)z.push(r("div","ag-more",`+ ${g-D} ${g-D===1?"weiterer Termin":"weitere Termine"}`));this.n$.list.replaceChildren(...z);let T=new Set((a||[]).map((M)=>M.cal));this.n$.legend.replaceChildren(...this.config.calendars.map((M,B)=>{let C=r("span","ag-cal");return C.classList.toggle("idle",!T.has(B)),C.style.setProperty("--c",this.color(B)),C.append(r("i"),r("span","",ba(this.data,M))),C}))}}var ze=["weather","rooms","media","coffee","tv","lights","network","climate","dishwasher","tesla","vacuum","printer","camera","energy"],xa=["coffee","tv","dishwasher","tesla","vacuum","printer","network","energy","camera"];function ya(e,t){let i=t?.rooms,n=new Map(e.map((c)=>[c.id,c])),a=(i?.order??[]).filter((c,g,u)=>n.has(c)&&u.indexOf(c)===g),s=new Set(a),d=[...a.map((c)=>n.get(c)),...e.filter((c)=>!s.has(c.id))].map((c)=>({...c,name:i?.names?.[c.id]??c.name,icon:i?.icons?.[c.id]??c.icon})),l=new Set(i?.hidden??[]);return{all:d,visible:d.filter((c)=>!l.has(c.id))}}function Pi(e){let t=(e?.overview?.order??[]).filter((n,a,s)=>ze.includes(n)&&s.indexOf(n)===a),i=[...t,...ze.filter((n)=>!t.includes(n))];return Object.fromEntries(i.map((n,a)=>[n,a]))}function wa(e){let t=Pi(e);return ze.every((i,n)=>t[i]===n)}function ka(e){return new Set((e?.overview?.hidden??[]).filter((t)=>ze.includes(t)))}function Vt(e,t){let i=new Set(t?.hidden_entities??[]);return i.size?e.filter((n)=>!i.has(n.entity)):e}var jt=(e)=>!!e&&typeof e==="object"&&!Array.isArray(e);function Fi(e){if(Array.isArray(e))return e;if(!jt(e))return e;let t={};for(let[i,n]of Object.entries(e)){let a=Fi(n);if(!(Array.isArray(a)?a.length===0:jt(a)&&Object.keys(a).length===0))t[i]=a}return t}function va(e,t,i){let n={...e??{}};if(i)n[t]=i;else delete n[t];return n}function Oi(e,t,i){let n=e??[];return i?n.includes(t)?n:[...n,t]:n.filter((a)=>a!==t)}function Ii(e,t){let i=structuredClone(e.customise??{}),n={...e.placement??{}},a={...e};for(let s of t)if(s.kind==="roomOrder")i.rooms={...i.rooms,order:[...s.order]};else if(s.kind==="overviewOrder")i.overview={...i.overview,order:[...s.order]};else if(s.kind==="roomName")i.rooms={...i.rooms,names:va(i.rooms?.names,s.id,s.name)};else if(s.kind==="roomIcon")i.rooms={...i.rooms,icons:va(i.rooms?.icons,s.id,s.icon)};else if(s.kind==="hide")if(s.list==="rooms")i.rooms={...i.rooms,hidden:Oi(i.rooms?.hidden,s.id,s.hidden)};else if(s.list==="overview")i.overview={...i.overview,hidden:Oi(i.overview?.hidden,s.id,s.hidden)};else i.hidden_entities=Oi(i.hidden_entities,s.id,s.hidden);else if(s.kind==="lightsGrouping")if(s.grouping==="room")a.lights_grouping="room";else delete a.lights_grouping;else if(s.room)n[s.card]=s.room;else delete n[s.card];if(a.customise=Fi(i),a.placement=Fi(n),!Object.keys(a.customise).length)delete a.customise;if(!Object.keys(a.placement).length)delete a.placement;return a}function _a(e,t="custom:flatwhite-home-card"){let i=[],n=(a,s)=>{if(Array.isArray(a))return a.forEach((o,d)=>n(o,[...s,d]));if(!jt(a))return;if(a.type===t)return void i.push(s);for(let[o,d]of Object.entries(a))n(d,[...s,o])};return n(e,[]),i}function Wi(e,t,i){if(!t.length)return i;let[n,...a]=t,s=Array.isArray(e)?[...e]:{...e};return s[n]=Wi(e[n],a,i),s}var ds=/^(true|false|yes|no|on|off|null|~|y|n)$/i;function Bi(e){return e!==""&&!ds.test(e)&&!/^[\s\-?:,\[\]{}#&*!|>'"%@`]/.test(e)&&!/(: |:$| #)/.test(e)&&!/\s$/.test(e)&&!/^[-+]?(\d|\.\d)/.test(e)?e:JSON.stringify(e)}function Sa(e,t){if(Array.isArray(e))return e.map((i)=>`${t}- ${Bi(String(i))}`);return Object.entries(e).flatMap(([i,n])=>jt(n)||Array.isArray(n)?[`${t}${i}:`,...Sa(n,t+"  ")]:[`${t}${i}: ${Bi(String(n))}`])}function Ea(e,t=[]){let i=[];if(e.lights_grouping!==void 0)i.push(`lights_grouping: ${Bi(String(e.lights_grouping))}`);else if(t.some((n)=>n.kind==="lightsGrouping"))i.push("lights_grouping: null");for(let n of["customise","placement"])if(e[n]!==void 0)i.push(`${n}:`,...Sa(e[n],"  "));return i.join(`
`)+(i.length?`
`:"")}function Gt(e,t,i){let n=[...e];return n.splice(i,0,...n.splice(t,1)),n}function ls(e,t,i,n,a=!1){let s=-1,o=1/0;if(e.forEach((l,c)=>{if(c===t)return;let g=Math.max(l.left-i,0,i-l.right),u=Math.max(l.top-n,0,n-l.bottom);if(g*g+u*u<o)o=g*g+u*u,s=c}),s<0)return null;let d=e[s];if(a)n=Math.min(Math.max(n,d.top),d.bottom);return{target:s,after:n>d.bottom||n>=d.top&&i>=(d.left+d.right)/2}}function cs(e,t,i){let n=t+(i?1:0);return n>e?n-1:n}var ps=6,hs=300,gs=8,us=48,ms=14;function fs(e,t,i){if(e!=="touch")return t>=ps?"drag":"wait";return i?"drag":t>=gs?"scroll":"wait"}function Yi(e,t,i,{handle:n}={}){let a=[],s;for(let d of t){let l=n?d.querySelector(n):d;if(!l)continue;l.style.touchAction="pan-x pan-y",l.style.userSelect=l.style.webkitUserSelect="none",l.style.setProperty("-webkit-touch-callout","none");let c=(g)=>{if(g.button!==0||!g.isPrimary||s)return;if(g.composedPath().some((u)=>u instanceof Element&&u.hasAttribute("data-no-drag")))return;s=o(d,g)};l.addEventListener("pointerdown",c),a.push(()=>l.removeEventListener("pointerdown",c))}function o(d,l){let c=t.indexOf(d),{scrollLeft:g,scrollTop:u}=e,p=t.map((A)=>A.getBoundingClientRect()),f=p.every((A)=>Math.abs(A.top-p[0].top)<1),{clientX:h,clientY:m}=l,b=!1,x=!1,v=0,w=c,k,E=l.pointerType==="touch",L=()=>{let A=h-l.clientX+e.scrollLeft-g,O=f?0:m-l.clientY+e.scrollTop-u;d.style.transform=`translate(${A}px, ${O}px)`;let W=ls(t.map((Z)=>Z.getBoundingClientRect()),c,h,m,f);w=W?cs(c,W.target,W.after):c;let Y=W&&w!==c?t[W.target]:void 0;if(k&&k!==Y)delete k.dataset.drop;if(Y&&W)Y.dataset.drop=W.after?"after":"before";k=Y},H=()=>{if(v=requestAnimationFrame(H),e.scrollWidth<=e.clientWidth)return;let A=e.getBoundingClientRect(),O=Math.min(us,A.width/4),W=h<A.left+O?h-(A.left+O):h>A.right-O?h-(A.right-O):0;if(!W)return;let Y=e.scrollLeft;if(e.scrollLeft+=Math.sign(W)*Math.ceil(Math.min(1,Math.abs(W)/O)*ms),e.scrollLeft!==Y)L()},D=()=>{b=!0;try{d.setPointerCapture(l.pointerId)}catch{}d.classList.add("dragging"),e.classList.add("drag-active"),v=requestAnimationFrame(H)},z=()=>fs(l.pointerType,Math.hypot(h-l.clientX,m-l.clientY),x),T=E?setTimeout(()=>{if(x=!0,z()==="drag")D(),navigator.vibrate?.(10)},hs):0,M=(A)=>{if(A.pointerId!==l.pointerId)return;if(h=A.clientX,m=A.clientY,!b){let O=z();if(O==="scroll"){R(!1);return}if(O==="wait")return;D()}A.preventDefault(),L()},B=(A)=>{if(b)A.preventDefault()},C=(A)=>A.preventDefault();if(E)d.addEventListener("touchmove",B,{passive:!1}),d.addEventListener("contextmenu",C);let _=(A)=>{if(A.pointerId===l.pointerId)R(A.type==="pointerup")},R=(A)=>{if(removeEventListener("pointermove",M),removeEventListener("pointerup",_),removeEventListener("pointercancel",_),cancelAnimationFrame(v),clearTimeout(T),d.removeEventListener("touchmove",B),setTimeout(()=>d.removeEventListener("contextmenu",C),300),s=void 0,!b)return;if(d.classList.remove("dragging"),e.classList.remove("drag-active"),d.style.transform="",k)delete k.dataset.drop;let O=(W)=>{W.preventDefault(),W.stopPropagation()};if(d.addEventListener("click",O,{capture:!0,once:!0}),setTimeout(()=>d.removeEventListener("click",O,{capture:!0}),300),A&&w!==c)i(Gt(t.map((W)=>W.dataset.id??""),c,w))};return addEventListener("pointermove",M),addEventListener("pointerup",_),addEventListener("pointercancel",_),()=>R(!1)}return()=>{s?.();for(let d of a)d()}}class Ut{edits=[];saving=!1;error;fallback;roomSheet;confirmingDiscard=!1;add(e){this.edits.push(e),this.error=void 0,this.confirmingDiscard=!1}preview(e){return Ii(e,this.edits)}}function Ca(e){let t=e.split("/").filter(Boolean)[0]??"lovelace";return t==="lovelace"?null:decodeURIComponent(t)}var qt=(e)=>`flatwhite-customise:${Ca(e)??"lovelace"}`,bs=new Set(["roomOrder","overviewOrder","roomName","roomIcon","hide","place","lightsGrouping"]);function Ta(e,t,i){try{if(i.length)e?.setItem(t,JSON.stringify(i));else e?.removeItem(t)}catch{}}function $a(e,t){try{let i=JSON.parse(e?.getItem(t)??"[]");return Array.isArray(i)&&i.every((n)=>!!n&&typeof n==="object"&&bs.has(n.kind))?i:[]}catch{return[]}}function Aa(e,t){try{e?.removeItem(t)}catch{}}function Zt(){try{return sessionStorage}catch{return}}var vs=(e,t)=>t.reduce((i,n)=>i?.[n],e),La=(e)=>e?.message?String(e.message):String(e),xs=/yaml|not supported/i;async function Na(e,t,{card:i={},pathname:n=location.pathname}={}){if(!e.callWS)return{ok:!1,reason:"error",message:"Nicht mit Home Assistant verbunden"};let a=Ca(n);try{let s=!1;if(a!==null)s=(await e.callWS({type:"lovelace/dashboards/list"})??[]).find((p)=>p.url_path===a)?.mode==="yaml";let o=await e.callWS({type:"lovelace/config",url_path:a}),d=_a(o),l=d.length===1?vs(o,d[0]):void 0,c=Ii(l??i,t),g=Ea(c,t);if(s)return{ok:!1,reason:"yaml-mode",yaml:g};if(!d.length)return{ok:!1,reason:"not-found",yaml:g};if(d.length>1)return{ok:!1,reason:"several",yaml:g};try{await e.callWS({type:"lovelace/config/save",url_path:a,config:Wi(o,d[0],c)})}catch(u){let p=La(u);return xs.test(p)?{ok:!1,reason:"yaml-mode",yaml:g}:{ok:!1,reason:"error",message:p}}return{ok:!0}}catch(s){return{ok:!1,reason:"error",message:La(s)}}}var Ve="data-edit-chrome";function za(e,t,i){if(e.dataset.customising="",e.querySelector(".rail")?.setAttribute(Ve,""),ws(e),ks(e),t.prepend(Ra(i)),As(e,i),Ls(t,i),i.session.roomSheet)e.append(Da(e,i,i.session.roomSheet,!1));if(i.session.fallback)e.append(Ns(i.session.fallback,i.dismissFallback))}var ys="main > .page-header, main > .activities, main > .service-error, .bento > *, .dock > .nav-item";function ws(e){for(let t of e.querySelectorAll(ys))t.inert=!0}function ks(e){let t=(i)=>{if(i.composedPath().some((n)=>n instanceof Element&&n.hasAttribute(Ve)))return;i.preventDefault(),i.stopPropagation()};for(let i of["click","pointerdown","input","change"])e.addEventListener(i,t,!0)}function Ki(e,t,i){let n=t.length===i.length&&t.every((a,s)=>a===i[s]);return{kind:e,order:n?[]:t}}function _s(e,t){let i=new Set(t),n=0;return e.map((a)=>i.has(a)?t[n++]:a)}function Ha(e,t,i){let n=(a)=>a!=="none"&&i.includes(a)?a:"none";return{value:n(e??t),found:n(t)}}function Ss(e,t,i){return t===i?{kind:"place",card:e}:{kind:"place",card:e,room:t}}var Es={weather:"Wetter",rooms:"Räume",media:"Musik & TV",coffee:"Kaffee",tv:"TV",lights:"Lichter",climate:"Heizung",dishwasher:"Spülmaschine",tesla:"Auto",vacuum:"Saugroboter",printer:"3D-Drucker",network:"Netzwerk",energy:"Energie",camera:"Kamera"};function Ls(e,t){let i=e.querySelector(".bento");if(!i)return;let n=r("div","edit-layer");n.setAttribute(Ve,"");let a=[],s=[...i.querySelectorAll(":scope > [data-card]")].sort((u,p)=>Number(u.style.order)-Number(p.style.order)),o=s.map((u)=>u.dataset.card),d=new Set(t.overviewHidden),l=(u,p)=>t.edit([Ki("overviewOrder",_s(t.overviewOrder,u),ze)],p),c=s.map((u,p)=>{let f=o[p],h=Es[f],m=d.has(f),b=`.card-edit[data-id="${f}"]`,x=r("div","card-edit");x.dataset.id=f,x.classList.toggle("hidden-card",m),x.setAttribute("role","group"),x.setAttribute("aria-label",m?`${h} (in der Übersicht ausgeblendet)`:h),x.title="Ziehen zum Sortieren";let v=r("div","card-edit-bar"),w=r("span","card-grip");w.setAttribute("aria-hidden","true"),w.append(N("mdi:drag"));let k=(H,D,z)=>{let T=D==="earlier"?H>0:H<o.length-1,M=X(`${h} nach ${D==="earlier"?"vorn":"hinten"} schieben`,z,()=>l(Gt(o,p,H),`${b} .card-move.${T?D:D==="earlier"?"later":"earlier"}`),`card-tool card-move ${D}`);return M.disabled=H<0||H>=o.length,M},E=X(`${m?"Zeigen":"Ausblenden"} ${h} on the overview`,m?"mdi:eye-off-outline":"mdi:eye-outline",()=>t.edit([{kind:"hide",list:"overview",id:f,hidden:!m}],`${b} .card-eye`),"card-tool card-eye"),L=r("div","card-tools");if(L.dataset.noDrag="",L.append(k(p-1,"earlier","mdi:chevron-left"),k(p+1,"later","mdi:chevron-right"),E),v.append(w,r("span","card-edit-name",h),L),x.append(v),f==="lights")x.append(Ms(t,`${b} .lights-grouping`));if(xa.includes(f))x.append(Cs(f,h,t,`${b} select`));return a.push([u,x]),x});if(n.append(...c),c.length>1)Yi(n,c,(u)=>l(u));let g=new Set(t.hiddenEntities);for(let u of i.querySelectorAll(".light-tile[data-entity], .speaker[data-entity]")){let p=u.dataset.entity,f=u.dataset.name||p,h=g.has(p),m=r("div",u.classList.contains("light-tile")?"entity-edit on-tile":"entity-edit"),b=X(`${h?"Zeigen":"Ausblenden"} ${f}`,h?"mdi:eye-off-outline":"mdi:eye-outline",()=>t.edit([{kind:"hide",list:"entities",id:p,hidden:!h}],`.entity-eye[data-id="${CSS.escape(p)}"]`),"card-tool entity-eye");b.dataset.id=p,b.classList.toggle("left-out",h),m.append(b),n.append(m),a.push([u,m])}if(!a.length)return;e.append(n),Ts(n,e,a)}function Ms(e,t){let i=r("label","card-room card-grouping");i.dataset.noDrag="";let n=r("input","lights-grouping");return n.type="checkbox",n.checked=e.lightsGrouping==="room",n.addEventListener("change",()=>e.edit([{kind:"lightsGrouping",...n.checked?{grouping:"room"}:{}}],t)),i.append(n,r("span","","Lichter nach Raum gruppieren")),i}function Cs(e,t,i,n){let{value:a,found:s}=i.placement(e),o=new Set(i.hiddenRooms),d=r("label","card-room");d.dataset.noDrag="";let l=r("select");l.setAttribute("aria-label",`${t} im Raum zeigen`);for(let c of i.rooms)l.append(new Option(o.has(c.id)?`${c.name} (ausgeblendet)`:c.name,c.id));return l.append(new Option("Nur Übersicht","none")),l.value=a,l.addEventListener("change",()=>i.edit([Ss(e,l.value,s)],n)),d.append(r("span","","Im Raum zeigen"),l),d}function Ts(e,t,i){let a=new ResizeObserver(()=>{if(!e.isConnected){a.disconnect();return}let s=e.getBoundingClientRect();for(let[o,d]of i){let l=o.getBoundingClientRect();d.style.display=l.width&&l.height?"":"none",Object.assign(d.style,{left:`${l.left-s.left}px`,top:`${l.top-s.top}px`,width:`${l.width}px`,height:`${l.height}px`})}});for(let s of t.children)a.observe(s);for(let[s]of i)a.observe(s)}function $s(e,t,i){let n=[],a=i.name.trim(),s=i.icon.trim();if(a!==e.name)n.push(!a||a===t?.name?{kind:"roomName",id:e.id}:{kind:"roomName",id:e.id,name:a});if(s!==e.icon)n.push(!s||s===t?.icon?{kind:"roomIcon",id:e.id}:{kind:"roomIcon",id:e.id,icon:s});if(i.hidden!==e.hidden)n.push({kind:"hide",list:"rooms",id:e.id,hidden:i.hidden});return n}var Xi=(e)=>`.room-edit[data-id="${CSS.escape(e)}"]`;function As(e,t){let i=e.querySelector(".dock");if(!i)return;i.setAttribute(Ve,""),i.classList.add("editing");let n=new Set(t.hiddenRooms),a=r("span","room-edit fixed","Übersicht");a.title="Übersicht steht immer zuerst",i.append(a);let s=t.rooms.map((o)=>{let d=n.has(o.id),l=r("div","room-edit");l.dataset.id=o.id,l.classList.toggle("hidden-room",d),l.setAttribute("role","group"),l.setAttribute("aria-label",o.name);let c=r("button","room-edit-open");if(c.type="button",c.setAttribute("aria-label",`${o.name} bearbeiten${d?" (ausgeblendet)":""}`),c.title="Bearbeiten, oder halten und ziehen zum Sortieren",o.icon)c.append(N(o.icon));c.append(r("span","",o.name)),c.addEventListener("click",()=>{let u={id:o.id,name:o.name,icon:o.icon,hidden:d};t.session.roomSheet=u,e.append(Da(e,t,u,!0))});let g=X(`${d?"Zeigen":"Ausblenden"} ${o.name}`,d?"mdi:eye-off-outline":"mdi:eye-outline",()=>t.edit([{kind:"hide",list:"rooms",id:o.id,hidden:!d}],`${Xi(o.id)} .room-eye`),"room-eye");return g.dataset.noDrag="",l.append(c,g),l});i.append(...s),Yi(i,s,(o)=>t.edit([Ki("roomOrder",o,t.areaRooms.map((d)=>d.id))]))}function Da(e,t,i,n){let a=t.rooms.find((T)=>T.id===i.id),s=t.areaRooms.find((T)=>T.id===i.id),o={id:i.id,name:a?.name??i.name,icon:a?.icon??"",hidden:t.hiddenRooms.includes(i.id)},d=r("div","customise-scrim");d.setAttribute(Ve,"");let l=r("form","customise-sheet room-sheet");l.setAttribute("role","dialog"),l.setAttribute("aria-modal","true"),l.setAttribute("aria-labelledby","room-sheet-title"),l.noValidate=!0;let c=r("h2","",o.name);c.id="room-sheet-title";let g=r("label","customise-field"),u=r("input");if(u.type="text",u.value=i.name,u.placeholder=s?.name??"",u.autocomplete="off",u.addEventListener("input",()=>{i.name=u.value}),g.append(r("span","","Name"),u),s?.name)g.append(r("small","",`Leer lassen für „${s.name}“.`));let p=r("label","customise-field"),f;if(customElements.get("ha-icon-picker")){let T=document.createElement("ha-icon-picker");T.hass=t.hass,T.value=i.icon,T.placeholder=s?.icon??"",T.addEventListener("value-changed",(M)=>{i.icon=String(M.detail?.value??"")}),p.append(r("span","","Symbol"),T)}else f=r("input"),f.type="text",f.value=i.icon,f.placeholder=s?.icon||"mdi:sofa",f.pattern="[a-z0-9\\-]+:[a-z0-9\\-]+",f.autocomplete="off",f.spellcheck=!1,f.addEventListener("input",()=>{i.icon=f.value,f.setCustomValidity("")}),p.append(r("span","","Symbol"),f,r("small","","Ein Material-Design-Symbol, z. B. mdi:sofa. Leer lassen für das Symbol des Bereichs."));let h=r("label","customise-check"),m=r("input");m.type="checkbox",m.checked=!i.hidden,m.addEventListener("change",()=>{i.hidden=!m.checked}),h.append(m,r("span","","In der Raumleiste zeigen"));let b=t.rooms.map((T)=>T.id),x=b.indexOf(i.id),v=r("div","customise-field room-position");v.setAttribute("role","group"),v.setAttribute("aria-label","Position in der Raumleiste");let w=(T,M)=>{let B=M==="earlier"?T>0:T<b.length-1,C=He(M==="earlier"?"Nach vorn":"Nach hinten",`customise-action room-move ${M}`,()=>t.edit([Ki("roomOrder",Gt(b,x,T),t.areaRooms.map((_)=>_.id))],`.room-sheet .room-move.${B?M:M==="earlier"?"later":"earlier"}`));return C.disabled=x<0||T<0||T>=b.length,C},k=r("div","room-position-actions");k.append(w(x-1,"earlier"),w(x+1,"later")),v.append(r("span","",`Position: ${x+1} von ${b.length}`),k);let E=()=>e.querySelector(`${Xi(i.id)} .room-edit-open`)?.focus(),L=()=>{t.session.roomSheet=void 0,d.remove(),E()},H=()=>{if(f&&!f.checkValidity()){f.setCustomValidity("Symbolname wie mdi:sofa"),f.reportValidity();return}let T=$s(o,s,i);if(t.session.roomSheet=void 0,!T.length){L();return}t.edit(T,`${Xi(i.id)} .room-edit-open`)},D=He("Fertig","customise-action primary",()=>{});D.type="submit";let z=r("div","customise-sheet-actions");if(z.append(He("Abbrechen","customise-action",L),D),l.append(c,g,p,h,v,z),l.addEventListener("submit",(T)=>{T.preventDefault(),H()}),d.append(l),d.addEventListener("click",(T)=>{if(T.target===d)L()}),d.addEventListener("keydown",(T)=>{if(T.key!=="Escape"||T.defaultPrevented||T.composedPath().some((M)=>M instanceof Element&&M.localName==="ha-icon-picker"))return;T.stopPropagation(),L()}),n)requestAnimationFrame(()=>u.focus());return d}function He(e,t,i){let n=r("button",t,e);return n.type="button",n.addEventListener("click",i),n}function Ra(e){let{session:t,cancel:i,done:n}=e,a=r("div","customise-bar");a.setAttribute(Ve,""),a.setAttribute("role","toolbar"),a.setAttribute("aria-label","Anpassen");let s=(c)=>{let g=Ra(e);a.replaceWith(g),g.querySelector(c)?.focus()};if(t.confirmingDiscard){let c=r("span","customise-status confirm","Änderungen verwerfen?");c.setAttribute("role","status");let g=He("Weiter bearbeiten","customise-action keep",()=>{t.confirmingDiscard=!1,s(".customise-action.cancel")}),u=He("Verwerfen","customise-action danger",()=>{t.confirmingDiscard=!1,i()});return a.append(r("span","customise-title","Anpassen"),c,g,u),a}let o=r("span","customise-status",t.error?`Speichern fehlgeschlagen: ${t.error}`:"");o.setAttribute("role","status"),o.classList.toggle("error",!!t.error);let d=He("Abbrechen","customise-action cancel",()=>{if(!t.edits.length){i();return}t.confirmingDiscard=!0,s(".customise-action.keep")}),l=He(t.saving?"Speichert…":"Fertig","customise-action primary",n);return d.disabled=l.disabled=t.saving,a.append(r("span","customise-title","Anpassen"),o,d,l),a}var Ma={"yaml-mode":["Dieses Dashboard wird in YAML gepflegt","Home Assistant kann es von hier aus nicht speichern. Füge das stattdessen ins YAML der Flatwhite-Karte ein."],"not-found":["Karte nicht gefunden","In der gespeicherten Konfiguration des Dashboards gibt es keine Flatwhite-Karte zum Ändern. Füge das stattdessen ins YAML der Karte ein."],several:["Mehr als eine Flatwhite-Karte","Dieses Dashboard hat mehrere Flatwhite-Karten, daher ist unklar, welche geändert werden soll. Füge das ins YAML der richtigen Karte ein."]};function Ns(e,t){let[i,n]=Ma[e.reason]??Ma["not-found"],a=r("div","customise-scrim");a.setAttribute(Ve,"");let s=r("div","customise-sheet");s.setAttribute("role","dialog"),s.setAttribute("aria-modal","true"),s.setAttribute("aria-labelledby","customise-sheet-title");let o=r("h2","",i);o.id="customise-sheet-title";let d=r("pre","customise-yaml");d.textContent=e.yaml??"";let l=He("Kopieren","customise-action primary",()=>{let g=()=>{zs(d),l.textContent="Markiert: kopieren"},u=navigator.clipboard?.writeText(d.textContent??"");if(u)u.then(()=>{l.textContent="Kopiert"},g);else g()}),c=r("div","customise-sheet-actions");return c.append(He("Schließen","customise-action",t),l),s.append(o,r("p","",n),d,c),a.append(s),a.addEventListener("click",(g)=>{if(g.target===a)t()}),a.addEventListener("keydown",(g)=>{if(g.key==="Escape")t()}),requestAnimationFrame(()=>l.focus()),a}function zs(e){let t=document.createRange();t.selectNodeContents(e);let i=getSelection();i?.removeAllRanges(),i?.addRange(t)}var Hs=0;function Ds(){let e=navigator.userAgentData?.brands;return(e?e.some((i)=>/Chromium/.test(i.brand)):/\bChrome\/\d/.test(navigator.userAgent))&&!matchMedia("(prefers-reduced-transparency: reduce)").matches}function Rs(e,t,i,n){let a=document.createElement("canvas");a.width=e,a.height=t;let s=a.getContext("2d"),o=s.createImageData(e,t),d=e/2,l=t/2,c=Math.min(i,d,l);for(let g=0;g<t;g++)for(let u=0;u<e;u++){let p=u+0.5-d,f=g+0.5-l,h=Math.abs(p)-(d-c),m=Math.abs(f)-(l-c),b=Math.max(h,0),x=Math.max(m,0),v=Math.hypot(b,x),w=c-v-Math.min(Math.max(h,m),0),k,E;if(v>0)k=b/v,E=x/v;else if(h>m)k=1,E=0;else k=0,E=1;k*=Math.sign(p)||1,E*=Math.sign(f)||1;let L=Math.max(0,1-w/n),H=L*L*(3-2*L),D=(g*e+u)*4;o.data[D]=128-k*H*127,o.data[D+1]=128-E*H*127,o.data[D+2]=128,o.data[D+3]=255}return s.putImageData(o,0,0),a.toDataURL("image/png")}function ji(e,t,i={}){if(!Ds()||/[?&]nolens/.test(location.search))return()=>{};let{bezel:n=16,scale:a=34,blur:s=10,saturate:o=1.7}=i,d=`fw-lens-${++Hs}`,l=document.createElementNS("http://www.w3.org/2000/svg","svg");l.setAttribute("width","0"),l.setAttribute("height","0"),l.setAttribute("aria-hidden","true"),l.style.cssText="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";let c=document.createElementNS("http://www.w3.org/2000/svg","filter");c.id=d,c.setAttribute("filterUnits","userSpaceOnUse"),c.setAttribute("primitiveUnits","userSpaceOnUse"),c.setAttribute("color-interpolation-filters","sRGB"),c.setAttribute("x","0"),c.setAttribute("y","0");let g=document.createElementNS("http://www.w3.org/2000/svg","feGaussianBlur");g.setAttribute("in","SourceGraphic"),g.setAttribute("stdDeviation",String(s)),g.setAttribute("result","frost");let u=document.createElementNS("http://www.w3.org/2000/svg","feImage");u.setAttribute("x","0"),u.setAttribute("y","0"),u.setAttribute("preserveAspectRatio","none"),u.setAttribute("result","map");let p=document.createElementNS("http://www.w3.org/2000/svg","feDisplacementMap");p.setAttribute("in","frost"),p.setAttribute("in2","map"),p.setAttribute("scale",String(a)),p.setAttribute("xChannelSelector","R"),p.setAttribute("yChannelSelector","G"),p.setAttribute("result","bent");let f=document.createElementNS("http://www.w3.org/2000/svg","feColorMatrix");f.setAttribute("in","bent"),f.setAttribute("type","saturate"),f.setAttribute("values",String(o)),c.append(g,u,p,f),l.append(c),t.append(l);let h="",m=()=>{let x=Math.round(e.offsetWidth),v=Math.round(e.offsetHeight);if(!x||!v||`${x}x${v}`===h)return;h=`${x}x${v}`;let w=parseFloat(getComputedStyle(e).borderTopLeftRadius)||0;for(let k of[c,u])k.setAttribute("width",String(x)),k.setAttribute("height",String(v));u.setAttribute("href",Rs(x,v,w,n)),e.style.setProperty("backdrop-filter",`url(#${d})`),e.style.setProperty("-webkit-backdrop-filter",`url(#${d})`),e.classList.add("lensed")},b=new ResizeObserver(()=>requestAnimationFrame(m));return b.observe(e),m(),()=>{b.disconnect(),l.remove(),e.classList.remove("lensed"),e.style.removeProperty("backdrop-filter"),e.style.removeProperty("-webkit-backdrop-filter")}}function Ze(e,t){let i=e?.states??{},n=e?.entities??{},a=t.entity||(t.prefix?[`camera.${t.prefix}_hd_stream`,`camera.${t.prefix}_sd_stream`].find((p)=>!!i[p])||`camera.${t.prefix}_hd_stream`:""),s=n[a]?.device_id,o=s?Object.keys(i).filter((p)=>n[p]?.device_id===s):[],d=s?e?.devices?.[s]:void 0,l=/^camera\.(.+)_(?:hd|sd)_stream$/.exec(a),c=o.filter((p)=>p.startsWith("switch.")&&p.endsWith("_privacy")),g=t.prefix;if(!g&&c.length===1)g=c[0].slice(7,-8);if(!g&&l&&i[`switch.${l[1]}_privacy`]&&(!s||n[`switch.${l[1]}_privacy`]?.device_id===s))g=l[1];let u=t.events??o.filter((p)=>p.startsWith("binary_sensor.")&&/motion|person|people|human|pet|animal|vehicle/.test(`${p} ${i[p]?.attributes.device_class??""}`));return{...t,entity:a,prefix:g,name:t.name||d?.name_by_user||d?.name||void 0,events:u.length?u:void 0}}function Vi(e,t,i){let n=t.entity?e?.entities?.[t.entity]:void 0;return t.room??i??n?.area_id??e?.devices?.[n?.device_id]?.area_id??""}function Oa(e,t=[]){let i=e.entities??{},n=Object.keys(e.states),a=new Set(n.filter((c)=>c.startsWith("vacuum.")||c.endsWith("_print_status")&&i[c]?.platform==="bambu_lab").map((c)=>i[c]?.device_id).filter(Boolean)),s=new Set(t),o=(c)=>!s.has(c)&&!i[c]?.hidden_by&&!i[c]?.disabled_by&&!i[c]?.hidden&&!i[c]?.entity_category,d=n.filter((c)=>c.startsWith("camera.")&&o(c)&&!a.has(i[c]?.device_id));d.sort((c,g)=>Number(i[g]?.platform==="tapo_control")-Number(i[c]?.platform==="tapo_control")||Number(/_hd_stream$/.test(g))-Number(/_hd_stream$/.test(c)));let l=new Set;return d.filter((c)=>{let g=i[c]?.device_id||c;if(l.has(g))return!1;return l.add(g),!0}).map((c)=>Ze(e,{entity:c}))}var Gi=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
button, select { font: inherit; }
button { cursor: pointer; }
button:disabled, select:disabled { cursor: default; opacity: .45; }
button:focus-visible, select:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }
[hidden] { display: none !important; }

.camera {
  height: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas: "head" "view" "controls" "error";
  align-content: start;
  gap: 16px;
  padding: 22px;
  min-width: 0;
}

header { grid-area: head; display: flex; align-items: center; gap: 14px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.status { margin: 4px 0 0; font-size: 13px; font-weight: 600; color: var(--muted); }
.camera.alert .status { color: var(--warning); }

.privacy {
  display: inline-flex; align-items: center; gap: 6px; border: 0; border-radius: 999px; padding: 8px 13px;
  font-size: 12.5px; font-weight: 650; color: var(--fg); background: var(--well);
}
.privacy.on { background: var(--active); color: var(--active-fg); }

/* The picture: always 16:9 so the card doesn't jump while the stream connects. */
.view {
  grid-area: view; position: relative; aspect-ratio: 16 / 9; border-radius: 20px; overflow: hidden;
  background: #0b0d10; box-shadow: inset 0 0 0 1px var(--border);
}
.screen, .screen > * { position: absolute; inset: 0; width: 100%; height: 100%; }
.snapshot { object-fit: cover; display: block; }
.veil {
  position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; gap: 10px;
  color: #d9dee7; font-size: 14px; font-weight: 600; text-align: center; padding: 16px;
  background: radial-gradient(120% 90% at 50% 40%, #232a35, #0b0d10);
}
.veil ha-icon { --mdc-icon-size: 34px; opacity: .8; }

.controls { grid-area: controls; display: flex; align-items: center; gap: 18px; }
.side { flex: 1; min-width: 0; display: grid; gap: 12px; align-content: start; }

/* A round pad: four directions around a hub. */
.pad {
  position: relative; flex: none; width: 132px; height: 132px; border-radius: 50%;
  background: var(--well); box-shadow: inset 0 0 0 1px var(--border);
}
.move {
  position: absolute; width: 44px; height: 44px; border: 0; border-radius: 50%; display: grid; place-items: center;
  color: var(--fg); background: transparent;
}
.move ha-icon { --mdc-icon-size: 26px; }
.move:hover:not(:disabled), .move.busy { background: var(--raised); }
.move-up { top: 4px; left: 44px; } .move-down { bottom: 4px; left: 44px; }
.move-left { left: 4px; top: 44px; } .move-right { right: 4px; top: 44px; }
.hub {
  position: absolute; inset: 44px; border-radius: 50%; display: grid; place-items: center;
  background: var(--raised); color: var(--muted);
}

.field { display: grid; gap: 6px; font-size: 12px; font-weight: 600; color: var(--muted); }
select {
  width: 100%; padding: 10px 12px; border-radius: 12px; border: 0; color: var(--fg); background: var(--well);
  box-shadow: inset 0 0 0 1px var(--border); font-size: 13.5px;
}
.detect { display: grid; gap: 6px; }
.detect-label { font-size: 12px; font-weight: 600; color: var(--muted); }
.segmented { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; background: var(--well); border-radius: 14px; padding: 4px; }
.segment {
  border: 0; border-radius: 10px; padding: 8px 4px; font-size: 12.5px; font-weight: 600; color: var(--muted);
  background: transparent; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.segment.selected { background: var(--raised); color: var(--fg); }
.segment.selected:disabled { opacity: 1; }

.error { grid-area: error; margin: 0; font-size: 13px; color: var(--warn); }

/* Wide: the picture on the left, the controls beside it. */
@container (min-width: 720px) {
  .camera { grid-template-columns: minmax(0, 1fr) 260px; grid-template-areas: "head head" "view controls" "error error"; }
  .controls { flex-direction: column; align-items: stretch; justify-content: center; gap: 20px; }
  .side { flex: none; }
  .pad { align-self: center; }
}
/* Phone width: the pad and "Go to" share a row, and Detect gets the full width below so its labels fit. */
@container (max-width: 560px) {
  .controls { flex-wrap: wrap; row-gap: 14px; }
  .side { display: contents; }
  .field { flex: 1; min-width: 0; align-self: center; }
  .detect { flex: 1 1 100%; }
}
@container (max-width: 360px) {
  .camera { padding: 16px; gap: 12px; }
  .pad { width: 112px; height: 112px; }
  .move { width: 38px; height: 38px; }
  .move-up, .move-down { left: 37px; } .move-left, .move-right { top: 37px; }
  .hub { inset: 38px; }
}
@media (prefers-reduced-motion: no-preference) {
  .privacy, .segment, .move { transition: background-color .18s ease, color .18s ease; }
}

.camera-group { min-width: 0; }
.camera-tablist { display: flex; gap: 6px; padding: 0 16px 10px; overflow-x: auto; }
.camera-tab { flex: 0 0 auto; border: 0; border-radius: 999px; padding: 10px 16px; background: var(--well); color: var(--muted); font-weight: 600; }
.camera-tab[aria-selected="true"] { background: var(--raised); color: var(--fg); }
.camera-panels { min-width: 0; }
.camera-tabs .camera-panels { touch-action: pan-y; }
.camera-grid .camera-panels { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: 16px; }
`;var Fs=[["people","Personen"],["pets","Tiere"],["both","Beide"],["off","Aus"]],Bs=[["up","Nach oben","mdi:chevron-up"],["left","Nach links","mdi:chevron-left"],["right","Nach rechts","mdi:chevron-right"],["down","Nach unten","mdi:chevron-down"]],Ps=1e4;function Is(e,t){let i=(n)=>!!n&&n!=="off"&&n!=="unknown"&&n!=="unavailable";return i(e)&&i(t)?"both":i(e)?"people":i(t)?"pets":"off"}function Ws(e,t){let i=Array.isArray(e?.attributes.options)?e.attributes.options:[],n=e?.state;if(n&&n!=="off"&&i.includes(n))return n;if(t&&t!=="off"&&i.includes(t))return t;return i.includes("normal")?"normal":i.find((a)=>a!=="off")??"normal"}var Fa="flatwhite-camera-sensitivity";function Ba(){try{return JSON.parse(localStorage.getItem(Fa)||"{}")||{}}catch{return{}}}function Ys(e,t){try{localStorage.setItem(Fa,JSON.stringify({...Ba(),[e]:t}))}catch{}}var Xs={person:"Person",pet:"Tier",vehicle:"Fahrzeug",motion:"Bewegung"};function Ui(e,t){let i=(t?.events??[]).filter((d)=>e.states[d]?.state==="on"),n=(d)=>{let l=e.states[d],c=`${d} ${l?.attributes.device_class??""}`.toLowerCase();return/person|people|human/.test(c)?"person":/pet|dog|cat|animal/.test(c)?"pet":/vehicle|car/.test(c)?"vehicle":"motion"},a=["person","pet","vehicle","motion"],s=[...new Set(i.map(n))].sort((d,l)=>a.indexOf(d)-a.indexOf(l));if(s.length>1)s=s.filter((d)=>d!=="motion");if(!s.length)return"";let o=s.map((d)=>Xs[d]??d);return o.length===1?o[0]:`${o.slice(0,-1).join(", ")} und ${o[o.length-1]}`}class _t extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};input={};childrenCards=[];tabs=[];selected=0;enabled=!0;set streamEnabled(e){this.enabled=e,this.update()}get activeConfig(){return this.childrenCards[this.selected]?.activeConfig??this.config}selectEntity(e){if(!this.childrenCards.length)return this.config.entity===e;let t=this.childrenCards.findIndex((i)=>i.activeConfig.entity===e);if(t<0)return!1;return this.selectCamera(t),!0}data;nodes={};detectButtons=[];moveButtons=[];stream;snapshot;snapTimer;visible=!1;io;busy="";static get observedAttributes(){return["appearance","data-finish"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.cameras?.length&&!e.prefix&&!e.entity?.startsWith("camera."))throw Error("Bitte eine Kamera-Entität angeben.");this.input={...e},this.config=Ze(this.data,e),this.childrenCards=[],this.tabs=[],this.selected=0,this.nodes={},this.detectButtons=[],this.moveButtons=[],this.dropStream(),this.build(),this.update()}set hass(e){this.data=e,this.config=Ze(e,this.input),this.update()}get hass(){return this.data}connectedCallback(){if(this.build(),this.update(),document.addEventListener("visibilitychange",this.onVisibility),typeof IntersectionObserver<"u")this.io??=new IntersectionObserver((e)=>{this.visible=e.some((t)=>t.isIntersecting),this.update()}),this.io.observe(this);else this.visible=!0}disconnectedCallback(){this.visible=!1,this.io?.disconnect(),document.removeEventListener("visibilitychange",this.onVisibility),this.dropStream()}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}static getStubConfig(e){return{entity:Object.keys(e.states).find((i)=>i.startsWith("camera."))||"camera.front_door"}}onVisibility=()=>this.update();eid(e,t){return this.config.prefix?`${e}.${this.config.prefix}_${t}`:""}e(e,t){let i=this.eid(e,t);return i?this.data?.states[i]:void 0}applyAppearance(){let e=this.nodes.card,t=this.getAttribute("data-finish");for(let n of this.childrenCards)if(n.setAttribute("appearance",this.getAttribute("appearance")||"light"),t)n.setAttribute("data-finish",t);else n.removeAttribute("data-finish");if(!e)return;let i=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",i),e.classList.toggle("light",!i)}build(){if(this.nodes.card)return;if(this.config.cameras?.length){this.buildGroup();return}if(!this.config.entity)return;let e=r("style");e.textContent=Gi+ee;let t=r("article","camera light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2"),this.nodes.status=r("p","status"),n.append(this.nodes.name,this.nodes.status),this.nodes.privacy=r("button","privacy"),this.nodes.privacy.type="button",this.nodes.privacy.append(N("mdi:eye-off-outline"),r("span","privacy-label")),this.nodes.privacy.addEventListener("click",()=>{let h=this.e("switch","privacy")?.state==="on";this.call("privacy","switch",h?"turn_off":"turn_on",{entity_id:this.eid("switch","privacy")})}),i.append(n,this.nodes.privacy);let a=r("div","view");a.addEventListener("click",(h)=>{if(h.target===a||h.target.classList.contains("snapshot"))K(this,this.config.entity)}),this.nodes.view=a,this.nodes.screen=r("div","screen");let s=r("div","veil");s.append(N("mdi:eye-off-outline"),r("span","veil-text")),this.nodes.veil=s,this.nodes.veilText=s.querySelector(".veil-text"),a.append(this.nodes.screen,s);let o=r("div","controls"),d=r("div","pad");d.setAttribute("role","group"),d.setAttribute("aria-label","Schwenken & Neigen");for(let[h,m,b]of Bs){let x=r("button",`move move-${h}`);x.type="button",x.setAttribute("aria-label",m),x.title=m,x.dataset.dir=h,x.append(N(b)),x.addEventListener("click",()=>void this.call(`move-${h}`,"button","press",{entity_id:this.eid("button",`move_${h}`)})),this.moveButtons.push(x),d.append(x)}let l=r("span","hub");l.append(N("mdi:cctv")),d.append(l),this.nodes.pad=d;let c=r("div","side"),g=r("label","field");g.append(r("span","","Gehe zu"));let u=r("select");u.addEventListener("change",()=>{let h=u.value;if(!h)return;u.value="",this.call("preset","select","select_option",{entity_id:this.eid("select","move_to_preset"),option:h})}),g.append(u),this.nodes.presetField=g,this.nodes.preset=u;let p=r("div","detect");p.append(r("span","detect-label","Erkennung"));let f=r("div","segmented");f.setAttribute("role","radiogroup"),f.setAttribute("aria-label","Erkennung");for(let[h,m]of Fs){let b=r("button","segment",m);b.type="button",b.setAttribute("role","radio"),b.addEventListener("click",()=>void this.setDetect(h)),this.detectButtons.push({value:h,button:b}),f.append(b)}p.append(f),this.nodes.detect=p,c.append(g,p),o.append(d,c),this.nodes.controls=o,this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(i,a,o,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}buildGroup(){let e=r("style");e.textContent=Gi+ee;let t=r("section",`camera-group ${this.config.layout==="grid"?"camera-grid":"camera-tabs"}`);this.nodes.card=t;let i=r("div","camera-tablist");i.setAttribute("role","tablist"),i.setAttribute("aria-label","Kameras");let n=r("div","camera-panels");if(this.config.cameras.forEach((s,o)=>{let d=document.createElement(this.localName);if(d.streamEnabled=this.config.layout==="grid"||o===this.selected,d.setConfig(s),d.id=`camera-panel-${o}`,this.childrenCards.push(d),this.config.layout!=="grid"){d.setAttribute("role","tabpanel"),d.setAttribute("aria-labelledby",`camera-tab-${o}`);let l=r("button","camera-tab",s.name||`Kamera ${o+1}`);l.type="button",l.id=`camera-tab-${o}`,l.setAttribute("role","tab"),l.setAttribute("aria-controls",d.id),l.addEventListener("click",()=>this.selectCamera(o)),l.addEventListener("keydown",(c)=>{let g=c.key==="ArrowRight"?(o+1)%this.childrenCards.length:c.key==="ArrowLeft"?(o-1+this.childrenCards.length)%this.childrenCards.length:c.key==="Home"?0:c.key==="End"?this.childrenCards.length-1:void 0;if(g!==void 0)c.preventDefault(),this.selectCamera(g),this.tabs[g].focus()}),this.tabs.push(l),i.append(l)}n.append(d)}),this.config.layout!=="grid")t.append(i);t.append(n),this.root.replaceChildren(e,t);let a;n.addEventListener("touchstart",(s)=>{if(a=void 0,this.config.layout==="grid"||s.touches.length!==1||s.composedPath().some((o)=>o instanceof HTMLElement&&o.matches("button,input,select,a")))return;a={x:s.touches[0].clientX,y:s.touches[0].clientY}},{passive:!0}),n.addEventListener("touchcancel",()=>{a=void 0},{passive:!0}),n.addEventListener("touchmove",(s)=>{if(s.touches.length!==1)a=void 0},{passive:!0}),n.addEventListener("touchend",(s)=>{let o=a;if(a=void 0,!o||s.touches.length||!s.changedTouches.length)return;let d=s.changedTouches[0].clientX-o.x,l=s.changedTouches[0].clientY-o.y;if(Math.abs(d)>=50&&Math.abs(d)>Math.abs(l)*1.5)this.selectCamera((this.selected+(d<0?1:-1)+this.childrenCards.length)%this.childrenCards.length)},{passive:!0}),this.selectCamera(0),this.applyAppearance()}selectCamera(e){if(this.selected=e,this.config.layout!=="grid")this.childrenCards.forEach((t,i)=>{if(i!==e)t.streamEnabled=!1});this.childrenCards.forEach((t,i)=>{let n=this.config.layout==="grid"||i===e;if(t.streamEnabled=this.enabled&&n,t.hidden=!n,this.tabs[i])this.tabs[i].setAttribute("aria-selected",String(n)),this.tabs[i].tabIndex=n?0:-1}),this.dispatchEvent(new CustomEvent("flatwhite-camera-selected",{detail:{entity:this.childrenCards[e]?.activeConfig.entity},bubbles:!0,composed:!0}))}async setDetect(e){let t=this.e("select","person_detection"),i=this.e("select","pet_detection"),n=this.e("select","motion_detection"),a=Ba(),s=(d,l)=>d?[{entity_id:d.entity_id,option:l?Ws(d,a[d.entity_id]):"off",state:d.state}]:[],o=[...s(t,e==="people"||e==="both"),...s(i,e==="pets"||e==="both"),...s(n,e!=="off")].filter((d)=>d.option!==d.state);if(!o.length)return;for(let d of o)if(d.option==="off"&&d.state&&d.state!=="off"&&d.state!=="unknown"&&d.state!=="unavailable")Ys(d.entity_id,d.state);await this.call("detect","","",{},()=>Promise.all(o.map((d)=>this.data.callService("select","select_option",{entity_id:d.entity_id,option:d.option}))))}async call(e,t,i,n,a){if(this.busy||!this.data)return;this.busy=e,this.setError(""),this.update();try{await(a?a():this.data.callService(t,i,n))}catch(s){let o=`Die Kamera hat nicht reagiert: ${s?.message||"bitte nochmal versuchen"}`;this.setError(o),pe(this,o)}finally{this.busy="",this.update()}}setError(e){if(!this.nodes.error)return;y(this.nodes.error,e),this.nodes.error.hidden=!e}showStream(e){if(customElements.get("ha-camera-stream")){if(this.dropSnapshot(),!this.stream)this.stream=document.createElement("ha-camera-stream"),this.stream.className="stream",this.stream.muted=!0,this.stream.controls=!1,this.stream.allowExoPlayer=!1,this.nodes.screen.replaceChildren(this.stream);if(this.stream.hass!==this.data)this.stream.hass=this.data;if(this.stream.stateObj!==e)this.stream.stateObj=e;return}if(!this.snapshot)this.snapshot=r("img","snapshot"),this.snapshot.alt=this.config.name||"Kamera",this.nodes.screen.replaceChildren(this.snapshot),this.snapTimer=setInterval(()=>this.refreshSnapshot(!0),Ps);this.refreshSnapshot(!1)}refreshSnapshot(e){let t=this.data?.states[this.config.entity];if(!this.snapshot||!t)return;let i=t.attributes.access_token,n=`/api/camera_proxy/${t.entity_id}?token=${encodeURIComponent(i??"")}`;if(!e&&this.snapshot.dataset.base===n)return;this.snapshot.dataset.base=n,this.snapshot.src=`${n}&t=${Date.now()}`}dropSnapshot(){if(this.snapTimer)clearInterval(this.snapTimer);this.snapTimer=void 0,this.snapshot?.remove(),this.snapshot=void 0}dropStream(){this.dropSnapshot(),this.stream?.remove(),this.stream=void 0}update(){if(!this.nodes.card||!this.data)return;if(this.childrenCards.length){this.childrenCards.forEach((h,m)=>{if(h.streamEnabled=this.enabled&&(this.config.layout==="grid"||m===this.selected),h.hass=this.data,this.tabs[m])y(this.tabs[m],h.activeConfig.name||this.data.states[h.activeConfig.entity]?.attributes.friendly_name||`Kamera ${m+1}`)});return}this.dataset.cameraEntity=this.config.entity;let e=this.nodes,t=this.data.states[this.config.entity],i=P(this.data)&&!!t&&t.state!=="unavailable",n=this.e("switch","privacy"),a=n?.state==="on",s=Ui(this.data,this.config);y(e.name,this.config.name||String(t?.attributes.friendly_name||"Kamera")),y(e.status,!t?"Kamera nicht gefunden":!i?"Offline":a?"Privatmodus an":s?`${s} erkannt`:"Live"),e.card.classList.toggle("alert",!!s&&!a),e.privacy.hidden=!n,e.privacy.classList.toggle("on",a),y(e.privacy.querySelector(".privacy-label"),a?"Privat":"Privat"),e.privacy.setAttribute("aria-pressed",String(a)),e.privacy.setAttribute("aria-label",a?"Privatmodus ist an. Ausschalten":"Privatmodus einschalten"),e.privacy.disabled=!P(this.data)||!t||t.state==="unavailable"||!!this.busy&&this.busy!=="privacy";let o=i&&!a&&this.enabled&&this.isConnected&&this.visible&&document.visibilityState!=="hidden";if(o&&t)this.showStream(t);else this.dropStream();e.veil.hidden=o||i&&!a&&!this.visible,y(e.veilText,!t?"Kamera nicht gefunden":!i?"Die Kamera ist offline":a?"Privatmodus ist an":"");let d=a?"mdi:eye-off-outline":"mdi:cctv-off";U(e.veil,d,()=>[N(d),e.veilText]);let l=0;for(let h of this.moveButtons){let m=!!this.e("button",`move_${h.dataset.dir}`);if(h.hidden=!m,m)l++;h.disabled=!i||a||!!this.busy&&this.busy!==`move-${h.dataset.dir}`,h.classList.toggle("busy",this.busy===`move-${h.dataset.dir}`)}e.pad.hidden=!l;let c=this.e("select","move_to_preset"),g=Array.isArray(c?.attributes.options)?c.attributes.options:[];e.presetField.hidden=!g.length,U(e.preset,g.join("\x00"),()=>{let h=r("option","","Gespeicherte Position…");return h.value="",[h,...g.map((m)=>{let b=r("option","",m);return b.value=m,b})]}),e.preset.disabled=!i||a||!!this.busy;let u=this.e("select","person_detection"),p=this.e("select","pet_detection");e.detect.hidden=!u||!p;let f=Is(u?.state,p?.state);for(let{value:h,button:m}of this.detectButtons)m.classList.toggle("selected",h===f),m.setAttribute("aria-checked",String(h===f)),m.disabled=!i||!!this.busy&&this.busy!=="detect";e.controls.hidden=e.pad.hidden&&e.presetField.hidden&&e.detect.hidden}}var ve=(...e)=>[...new Set(e.filter((t)=>typeof t==="string"&&!!t))],Ks=()=>({grid:[],export:[],solar:[],discharge:[],charge:[],devices:[],live:{grid:[],solar:[],battery:[],home:[],levels:[]}});function Pa(e){let t=Ks(),i,n,a=(s)=>{let o=s.power_config,d=o?[...ve(o.stat_rate).map((l)=>({entity:l,factor:1})),...ve(o.stat_rate_inverted).map((l)=>({entity:l,factor:-1})),...ve(o.stat_rate_from,o.stat_rate_to_home,o.stat_rate_to_grid).map((l)=>({entity:l,factor:1})),...ve(o.stat_rate_to,o.stat_rate_from_grid,o.stat_rate_from_solar).map((l)=>({entity:l,factor:-1}))]:[];return{entity:s.stat_rate,terms:d.length?d:void 0}};for(let s of e?.energy_sources||[])if(s.type==="grid"){let o=s.flow_from||[s],d=s.flow_to||[s];t.grid.push(...o.flatMap((l)=>ve(l.stat_energy_from))),t.export.push(...d.flatMap((l)=>ve(l.stat_energy_to))),i??=o.find((l)=>l.stat_cost)?.stat_cost,n??=s.stat_rate||s.power_config?.stat_rate||o.find((l)=>l.stat_rate)?.stat_rate,t.live.grid.push(a(s))}else if(s.type==="solar")t.solar.push(...ve(s.stat_energy_from)),t.live.solar.push(a(s));else if(s.type==="battery")t.discharge.push(...ve(s.stat_energy_from,s.stat_energy_to_home,s.stat_energy_to_grid)),t.charge.push(...ve(s.stat_energy_to,s.stat_energy_from_grid,s.stat_energy_from_solar)),t.live.battery.push(a(s)),t.live.levels.push(...ve(s.stat_soc));else if(s.type==="home")t.live.home.push(a(s));for(let s of["grid","export","solar","discharge","charge"])t[s]=ve(...t[s]);if(t.devices=(e?.device_consumption||[]).filter((s)=>s.stat_consumption).map((s)=>({statistic:s.stat_consumption,name:s.name||s.stat_consumption,power:s.stat_rate})),!t.grid.length)return;return{statistic:t.grid[0],cost:i,power:t.live.grid.length===1?n:void 0,sources:t}}function Se(e,t){if(!t||e.connection?.connected===!1)return;let i=e.states[t];if(!i||!i.state.trim())return;let n=Number(i.state),a=i.attributes.unit_of_measurement;return Number.isFinite(n)&&(a==="W"||a==="kW")?n*(a==="kW"?1000:1):void 0}function Jt(e,t,i){if(!t.length)return i;let n=0;for(let a of t){let s=Se(e,a.entity);if(s===void 0&&a.terms){let o=a.terms.map((d)=>({value:Se(e,d.entity),factor:d.factor}));if(o.every((d)=>d.value!==void 0))s=o.reduce((d,l)=>d+l.value*l.factor,0)}if(s===void 0)return;n+=s}return n}function qi(e,t){let{sources:i,flow:n}=t,a=t.power?Se(e,t.power):Jt(e,i?.live.grid||[],void 0),s=n?.solar?Se(e,n.solar):Jt(e,i?.live.solar||[],i?.solar.length?void 0:0),o=n?.battery?Se(e,n.battery):Jt(e,i?.live.battery||[],i?.discharge.length||i?.charge.length||i?.live.levels.length||n?.battery_level?void 0:0),d=o!==void 0&&n?.battery_invert?-o:o,l=Jt(e,i?.live.home||[],void 0),c=a!==void 0&&s!==void 0&&d!==void 0?a+s+d:void 0,g=l??(c!==void 0&&c>=-1?Math.max(0,c):void 0),u=n?.battery_level?[n.battery_level]:i?.live.levels||[],p=u.length===1&&e.connection?.connected!==!1?e.states[u[0]]:void 0,f=p&&p.state.trim()&&p.attributes.unit_of_measurement==="%"?Number(p.state):NaN;return{grid:a,solar:s,battery:d,home:g,charger:Se(e,n?.charger),level:Number.isFinite(f)&&f>=0&&f<=100?f:void 0}}function xe(e,t="en"){if(e===void 0)return"Nicht verfügbar";let i=Math.abs(e);return i>=1000?`${(i/1000).toLocaleString(t,{maximumFractionDigits:1})} kW`:`${Math.round(i)} W`}function Ia(e,t){let i=qi(e,t),n=e.locale?.language,a=[];if(i.solar!==void 0&&i.solar>10)a.push({key:"solar",title:`Solar ${xe(i.solar,n)}`,detail:"Erzeugt gerade",tone:"amber",icon:"mdi:solar-power"});if(i.battery!==void 0&&i.battery<-10)a.push({key:"battery",title:"Akku lädt",detail:i.level!==void 0?`${Math.round(i.level)}% · ${xe(i.battery,n)}`:xe(i.battery,n),tone:"green",icon:"mdi:battery-charging"});if(i.grid!==void 0&&i.grid<-10)a.push({key:"export",title:"Speist ins Netz ein",detail:xe(i.grid,n),tone:"green",icon:"mdi:transmission-tower-export"});if(i.charger!==void 0&&i.charger>10)a.push({key:"charger",title:`Auto lädt ${xe(i.charger,n)}`,detail:"Wallbox",tone:"green",icon:"mdi:ev-station"});return a}function Qt(e){return ve(...e.grid,...e.export,...e.solar,...e.discharge,...e.charge,...e.devices.map((t)=>t.statistic))}function Wa(e,t,i,n){let a=new Map(Qt(e).map((f)=>[f,new Map((t[f]||[]).filter((h)=>h.start>=i&&h.start<n&&Number.isFinite(h.change)&&h.change>=0).map((h)=>[h.start,h.change]))])),s=(f)=>!f.length?0:f.every((h)=>a.get(h).size)?f.reduce((h,m)=>h+[...a.get(m).values()].reduce((b,x)=>b+x,0),0):void 0,o=ve(...e.grid,...e.export,...e.solar,...e.discharge,...e.charge),d=[...a.get(o[0])?.keys()||[]],l=!1;for(let f of e.solar){let h=a.get(f);if(!h.size)continue;let m=Math.min(...h.keys()),b=d.filter((x)=>x<m&&!h.has(x));for(let x of b)h.set(x,0);l||=b.length>0}let c=d.length>0&&o.every((f)=>a.get(f).size===d.length&&d.every((h)=>a.get(f).has(h))),g=0,u=0,p=(f,h)=>f.reduce((m,b)=>m+(a.get(b)?.get(h)||0),0);if(c)for(let f of d){let h=p(e.grid,f),m=p(e.solar,f),b=p(e.discharge,f),x=p(e.charge,f),v=p(e.export,f),w=Math.max(0,h+m+b-x-v),k=Math.max(0,Math.min(x,h-w));h-=k,x-=k;let E=Math.min(m,x);m-=E,x-=E;let L=Math.min(m,v);m-=L,v-=L,b-=Math.min(b,v),h-=Math.min(h,x);let H=Math.min(w,m),D=Math.min(b,w-H);u+=Math.min(h,Math.max(0,w-H-D)),g+=w}return{grid:s(e.grid),export:s(e.export),solar:s(e.solar),discharge:s(e.discharge),charge:s(e.charge),home:c?g:void 0,sufficiency:c&&g>0?Math.max(0,Math.min(100,100*(1-u/g))):void 0,devices:e.devices.map((f)=>({...f,value:s([f.statistic])})),aligned:c,assumedSolarZero:l}}function St(e){return e?.device||e?.prefix||e?.entities?.level||e?.entities?.range||""}function Ya(e,t,i,n=[]){let a=new Set(n);if(t)return a.has(t)?[]:[t];let s=[];for(let o of i?.devices||[]){if(a.has(o.statistic))continue;let d=e.entities?.[o.statistic],l=e.entities?.[o.power||""],c=d?.device_id?d:l||d,g=c?.device_id,u=e.devices?.[g],p=[o.name,o.statistic,o.power,e.states[o.statistic]?.attributes.friendly_name,e.states[o.power||""]?.attributes.friendly_name,u?.name_by_user,u?.name,u?.manufacturer,u?.model,c?.platform].join(" ");if(!(/(?:^|[^a-z])ev(?:[^a-z]|$)|electric.vehicle|wallbox|ladestation|ladebox|go[-_ ]?e(?:\W|_|$)|goecharger|ev[_-]?(charger|station)|\bocpp\b|easee|zaptec/i.test(p)||String(e.states[o.power||""]?.attributes.icon||"").startsWith("mdi:ev-")))continue;if(o.power){if(!a.has(o.power))s.push(o.power);continue}if(!g)continue;let h=Object.keys(e.states).filter((m)=>!a.has(m)&&e.entities?.[m]?.device_id===g&&e.states[m].attributes.device_class==="power"&&["W","kW"].includes(e.states[m].attributes.unit_of_measurement));if(h.length===1)s.push(h[0])}return[...new Set(s)]}function js(e,t){if(t.plugged){let n=e.states[t.plugged]?.state;return n==="on"?!0:n==="off"?!1:void 0}if(t.make==="stellantis")return;let i=e.states[t.charging||""]?.state.toLowerCase();return["charging","starting","complete","stopped"].includes(i||"")?!0:i==="disconnected"?!1:void 0}function Je(e,t){if(!t)return;let i=t.chargerContext,n=St(t),a=t.charger;if(a){if(i?.cars.some((o)=>o.key!==n&&o.charger===a))return}else{if(!i)return;let o=i.cars.map((g)=>({...g,plugged:js(e,g)}));if(o.some((g)=>g.plugged===void 0))return;let d=o.filter((g)=>g.plugged);if(d.length!==1||d[0].key!==n)return;let l=new Set(o.map((g)=>g.charger).filter(Boolean)),c=[...new Set(i.candidates)].filter((g)=>!l.has(g));if(c.length!==1)return;a=c[0]}let s=Se(e,a);if(s===void 0||s<0)return;return{entity:a,power:s,active:s>100}}var Zi=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
button { font: inherit; cursor: pointer; }
button:disabled { cursor: default; opacity: .45; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 20px; }

.tesla.dark {
  --fg: #f3f6fc; --muted: #b0bdd0; --panel: #263951a8; --raised: #3c4c63b3; --well: #ffffff10;
  --border: #ffffff15; --active: #d8b674; --active-fg: #302717; --focus: #b7d3ff;
  --ok: #8bcb9a; --warn: #ffb5a3; --track: #ffffff1c; --wheel: #0f1216; --rim: #6d7680; --shadow: #00000066;
}

.tesla {
  height: 100%;
  min-height: 356px;
  display: grid;
  grid-template-rows: auto minmax(110px, 1fr) auto auto auto auto;
  gap: 14px;
  padding: 22px;
  color: var(--fg);
  background: var(--panel);
  backdrop-filter: blur(24px);
  border: 1px solid var(--border);
  padding-top: calc(22px + var(--car-selector-space, 0px));
  border-radius: 28px;
  min-width: 0;
}

header { display: flex; align-items: flex-start; gap: 12px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.status { margin: 4px 0 0; font-size: 13px; color: var(--muted); }
.chip {
  font-size: 12px; font-weight: 600; color: var(--muted);
  background: var(--well); border-radius: 999px; padding: 6px 11px; white-space: nowrap;
}

.stage { display: grid; place-items: center; min-height: 0; }
.car { position: relative; width: min(100%, 440px); transition: filter .4s ease, opacity .4s ease; }
.car img { display: block; width: 100%; height: auto; filter: drop-shadow(0 14px 10px rgba(0, 0, 0, .22)); }
.car.asleep { opacity: .86; filter: saturate(.8); }
.charging-badge {
  position: absolute; left: 6%; top: 8%;
  display: none; align-items: center; gap: 4px;
  font-size: 12px; font-weight: 650; color: #fff;
  background: var(--ok); border-radius: 999px; padding: 5px 10px 5px 7px;
}
.charging-badge ha-icon { --mdc-icon-size: 15px; }
.car.charging .charging-badge { display: inline-flex; }
@media (prefers-reduced-motion: no-preference) {
  .car.charging .charging-badge ha-icon { animation: pulse 1.6s ease-in-out infinite; }
}
@keyframes pulse { 50% { opacity: .35; } }

.battery { display: flex; align-items: center; gap: 22px; }
.gauge { position: relative; width: 128px; height: 128px; flex: none; --g: var(--fg); }
.gauge.charging { --g: #30d158; }
.gauge.low { --g: #ff453a; }
.gauge svg { width: 100%; height: 100%; overflow: visible; }
.g-track, .g-fill { fill: none; stroke-width: 9; stroke-linecap: round; transform: rotate(135deg); transform-origin: 60px 60px; }
.g-track { stroke: var(--track); stroke-dasharray: 270 360; }
.g-fill { stroke: var(--g); stroke-dasharray: 0 360; filter: drop-shadow(0 0 6px color-mix(in srgb, var(--g) 45%, transparent)); transition: stroke-dasharray .9s cubic-bezier(.16, 1, .3, 1), stroke .4s ease; }
.g-limit { stroke: var(--muted); stroke-width: 2.5; stroke-linecap: round; transform-origin: 60px 60px; }
.g-centre { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; gap: 2px; padding-top: 6px; }
.level { font-size: 36px; font-weight: 300; letter-spacing: -.04em; line-height: 1; font-variant-numeric: tabular-nums; }
.level::after { content: '%'; font-size: 13px; font-weight: 600; letter-spacing: 0; vertical-align: super; margin-left: 2px; color: var(--muted); }
.g-icon { color: var(--g); }
.g-icon ha-icon { --mdc-icon-size: 20px; }
.readout { display: grid; gap: 2px; min-width: 0; }
.r-label { font-size: 15px; font-weight: 600; color: var(--muted); }
.range { font-size: 40px; font-weight: 700; letter-spacing: -.035em; line-height: 1.05; font-variant-numeric: tabular-nums; }
.charge { margin: 4px 0 0; font-size: 14px; color: var(--muted); }
.wallbox { margin: 4px 0 0; font-size: 12px; color: var(--muted); }
.charge:empty { display: none; }
.facts { display: flex; gap: 12px; font-size: 13px; color: var(--muted); margin-top: 2px; }
.facts:empty, .fact[hidden] { display: none; }
.divider { border: 0; height: 1px; margin: 2px 0; background: var(--rim-low); }

.actions { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px; }
.actions[data-count="4"] { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.action { -webkit-appearance: none; appearance: none; display: grid; justify-items: center; gap: 6px; border: 0; background: none; padding: 0; color: var(--fg); }
.action .ring {
  width: 52px; height: 52px; display: grid; place-items: center; border-radius: 50%;
  background: var(--well); box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
  transition: background-color .25s ease, color .25s ease, box-shadow .35s ease;
}
.action .ring ha-icon { --mdc-icon-size: 22px; }
@media (hover: hover) { .action:hover:not(:disabled) .ring { background: var(--well-hover); } }
.action .label { font-size: 11.5px; font-weight: 600; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
.action.active .ring { background: var(--active); color: var(--active-fg); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .55), 0 8px 20px -8px var(--glow); }
.action.active .label { color: var(--fg); }
.action.armed .ring { background: #ff453a; color: #fff; box-shadow: 0 8px 20px -8px #ff453a; }
.action.armed .label { color: #ff453a; }
.action.busy { opacity: .6; }

.error { margin: 0; font-size: 13px; color: var(--warn); }

@container (max-width: 440px) {
  .actions { grid-template-columns: repeat(3, minmax(0, 1fr)); row-gap: 14px; }
  .gauge { width: 112px; height: 112px; }
  .level { font-size: 34px; }
  .range { font-size: 32px; }
  .battery { gap: 16px; }
}

/* Values served from history while the car sleeps. */
.tesla.stale .gauge, .tesla.stale .range { opacity: .6; }

/* Without a car photo: a large glyph on the stage. */
/* A photo with its own background (a Stellantis car's picture): a rounded frame, no cut-out shadow. */
.car.photo img { border-radius: 18px; filter: none; box-shadow: 0 10px 24px -14px rgba(0, 0, 0, .45); }
.car-fallback { display: grid; place-items: center; height: 150px; color: var(--muted); }
.car-fallback ha-icon { --mdc-icon-size: 96px; opacity: .55; }
.car-fallback[hidden], .car img[hidden] { display: none; }

:host([hidden]), [hidden] { display: none !important; }
.fleet { position: relative; height: 100%; min-width: 0; }
.car-panels { height: 100%; }
.car-tabs { position: absolute; z-index: 3; top: 20px; left: 22px; right: 22px; display: flex; gap: 4px; padding: 3px; overflow-x: auto; scrollbar-width: thin; border-radius: 20px; background: rgba(128,128,128,.12); }
.car-tab { flex: 1 0 auto; max-width: 100%; min-height: 36px; border: 0; border-radius: 18px; padding: 7px 12px; background: transparent; color: inherit; font: inherit; font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer; }
.car-tab[aria-selected="true"] { background: rgba(255,255,255,.9); color: #14171c; box-shadow: 0 1px 3px rgba(0,0,0,.12); }
:host([appearance="dark"]) .car-tabs { color: #f5f5f7; }
:host([appearance="dark"]) .car-tab[aria-selected="true"] { background: rgba(255,255,255,.16); color: #f5f5f7; }
.car-tab:focus-visible { outline: 3px solid #0a84ff; outline-offset: -3px; }
`;var Gs={level:["sensor","battery_level"],range:["sensor","battery_range"],limit:["number","charge_limit"],charging:["sensor","charging"],power:["sensor","charger_power"],full:["sensor","time_to_full_charge"],status:["binary_sensor","status"],lock:["lock","lock"],sentry:["switch","sentry_mode"],location:["device_tracker","location"],climate:["climate","climate"],port:["cover","charge_port_door"],frunk:["cover","frunk"],flash:["button","flash_lights"],wake:["button","wake"],cabin:["sensor","inside_temperature"],outside:["sensor","outside_temperature"]},Xa={level:["sensor","battery"],range:["sensor","autonomy"],limit_on:["binary_sensor","battery_charging_limit"],charging:["binary_sensor","battery_charging"],plugged:["binary_sensor","battery_plugged"],power:["sensor","battery_charging_rate"],full:["sensor","battery_charging_end"],moving:["binary_sensor","moving"],engine:["binary_sensor","engine"],doors:["binary_sensor","doors"],precond:["binary_sensor","preconditioning"],location:["device_tracker","vehicle"],outside:["sensor","temperature"],lock_btn:["button","doors_lock"],unlock_btn:["button","doors_unlock"],precond_start:["button","preconditioning_start"],precond_stop:["button","preconditioning_stop"],charge_start:["button","charge_start"],charge_stop:["button","charge_stop"],limit_on_btn:["button","charge_limit_on"],limit_off_btn:["button","charge_limit_off"]},Ji=80;function Et(e){return e?.make==="stellantis"?"stellantis":"tesla"}function Qe(e){if(!e)return{};if(Et(e)==="stellantis")return{...e.entities};let t={};if(e.prefix)for(let[i,[n,a]]of Object.entries(Gs))t[i]=`${n}.${e.prefix}_${a}`;return{...t,...e.entities}}function Pe(e){let t=Qe(e);return!!(t.level||t.range)}function Ka(e,t,i,n){if(e==="tesla"){let s=(t("charging")??"").toLowerCase();return s==="charging"||s==="starting"?"charging":s==="complete"?"complete":s==="stopped"?"stopped":s==="disconnected"||s==="no_power"?"disconnected":""}if(t("charging")==="on")return"charging";let a=t("plugged");if(a==="off")return"disconnected";if(a!=="on")return"";return i!==void 0&&i>=(n??100)-1?"complete":"stopped"}function ja(e,t,i=Date.now()){let n=Qe(t),a=["charging","level","power"].map((s)=>{let o=e.states[n[s]??""];if(!o||!Ee(o.state))return NaN;let d=Date.parse(o.last_reported??"");return Number.isFinite(d)?d:Date.parse(o.last_updated??"")}).filter((s)=>Number.isFinite(s)&&s<=i);return a.length?i-Math.max(...a):void 0}var Qi=3600000;function Us(e,t){return(ja(e,t)??0)>=Qi}function qs(e){let t=Math.floor(e/Qi),i=Math.floor(t/24);return t<24?`vor ${t} Std.`:`vor ${i} ${i===1?"Tag":"Tagen"}`}function en(e,t){let i=Qe(t),n=Et(t),a=(l)=>{let c=i[l];return c?e.states[c]?.state:void 0},s=Number.parseFloat(a("level")??""),o=Number.isFinite(s)?s:void 0,d=n==="stellantis"?a("limit_on")==="on"?Ji:void 0:Number.parseFloat(a("limit")??"")||void 0;return{charging:Ka(n,a,o,d)==="charging"&&!Us(e,t)||!!Je(e,t)?.active,level:o,name:t?.name||(n==="tesla"?"Tesla":"Auto")}}var Zs=4000,Js=90000;class et extends HTMLElement{root=this.attachShadow({mode:"open"});config={prefix:""};data;nodes={};actionButtons={};armed="";armedTimer;ageTimer;busy="";pending;static get observedAttributes(){return["appearance","data-finish"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!Pe(e))throw Error("Bitte das Präfix der Tesla-Entitäten angeben, z. B. my_model_3 (oder die Entitäten des Autos).");if(this.config={...e},!(!!e.vehicles?.length&&e.vehicles.length>1)&&this.fleet)this.root.replaceChildren(),this.fleet=void 0,this.vehicleCards.clear(),this.vehicleTabs.clear(),this.nodes={},this.actionButtons={};this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){if(this.build(),this.update(),!this.ageTimer)this.ageTimer=setInterval(()=>this.update(),60000)}disconnectedCallback(){if(this.ageTimer)clearInterval(this.ageTimer);if(this.ageTimer=void 0,this.armedTimer)clearTimeout(this.armedTimer);if(this.pending)clearTimeout(this.pending.timer);this.pending=void 0}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}static getStubConfig(e){return{prefix:(Object.keys(e.states).find((i)=>i.startsWith("sensor.")&&i.endsWith("_battery_range"))||"sensor.tesla_battery_range").slice(7,-14),name:"Model 3"}}vehicleCards=new Map;vehicleTabs=new Map;selectedVehicle="";fleet;requestedVehicle="";vehicleSequence=0;get activeConfig(){return this.vehicleCards.get(this.selectedVehicle)?.activeConfig||this.config}vehicleKey(e){return e.device||e.prefix||e.entities?.level||e.entities?.range||""}buildVehicles(){let e=this.config.vehicles.filter((s)=>Pe(s)),t=this.vehicleKey(this.config);if(!this.fleet){this.root.replaceChildren(),this.nodes={},this.actionButtons={};let s=r("style");s.textContent=Zi,this.fleet=r("div","fleet");let o=r("div","car-tabs");o.setAttribute("role","tablist"),o.setAttribute("aria-label","Autos");let d=r("div","car-panels");this.fleet.append(o,d),this.root.append(s,this.fleet);let l;this.fleet.addEventListener("touchstart",(c)=>{if(l=void 0,c.touches.length!==1||c.composedPath().some((g)=>g instanceof HTMLElement&&g.matches("button,input,select,a")))return;l={x:c.touches[0].clientX,y:c.touches[0].clientY}},{passive:!0}),this.fleet.addEventListener("touchmove",(c)=>{if(c.touches.length!==1)l=void 0},{passive:!0}),this.fleet.addEventListener("touchcancel",()=>{l=void 0},{passive:!0}),this.fleet.addEventListener("touchend",(c)=>{let g=l;if(l=void 0,!g||c.touches.length||!c.changedTouches.length)return;let u=c.changedTouches[0].clientX-g.x,p=c.changedTouches[0].clientY-g.y;if(Math.abs(u)>=60&&Math.abs(u)>Math.abs(p)*1.5)this.stepVehicle(u<0?1:-1)},{passive:!0})}let i=this.fleet.querySelector(".car-tabs"),n=this.fleet.querySelector(".car-panels"),a=new Set(e.map((s)=>this.vehicleKey(s)));for(let[s,o]of this.vehicleCards)if(!a.has(s))o.remove(),this.vehicleCards.delete(s),this.vehicleTabs.get(s)?.remove(),this.vehicleTabs.delete(s);if(e.forEach((s,o)=>{let d=this.vehicleKey(s),l=this.vehicleCards.get(d),c=this.vehicleTabs.get(d);if(!l)l=new et,l.setAttribute("role","tabpanel"),l.style.setProperty("--car-selector-space","56px"),l.id=`car-panel-${this.vehicleSequence++}`,this.vehicleCards.set(d,l),n.append(l);if(l.setConfig({...s,vehicles:void 0,chargerContext:this.config.chargerContext}),this.data)l.hass=this.data;if(l.getAttribute("appearance")!==(this.getAttribute("appearance")||"light"))l.setAttribute("appearance",this.getAttribute("appearance")||"light");if(!c)c=r("button","car-tab"),c.type="button",c.setAttribute("role","tab"),c.id=`car-tab-${l.id}`,c.addEventListener("click",()=>this.selectVehicle(d)),c.addEventListener("keydown",(g)=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(g.key))return;g.preventDefault();let u=[...this.vehicleCards.keys()],p=g.key==="Home"?u[0]:g.key==="End"?u.at(-1):u[(u.indexOf(d)+(g.key==="ArrowRight"?1:-1)+u.length)%u.length];this.selectVehicle(p),this.vehicleTabs.get(p)?.focus({preventScroll:!0})}),this.vehicleTabs.set(d,c),i.append(c);y(c,s.name||s.prefix||`Auto ${o+1}`),c.title=c.textContent||"",c.setAttribute("aria-controls",l.id),l.setAttribute("aria-labelledby",c.id)}),this.requestedVehicle!==t||!a.has(this.selectedVehicle))this.selectedVehicle=a.has(t)?t:[...a][0]||"";this.requestedVehicle=t,this.showVehicle()}stepVehicle(e){let t=[...this.vehicleCards.keys()],n=t.indexOf(this.selectedVehicle)+e;if(n>=0&&n<t.length)this.selectVehicle(t[n])}selectVehicle(e){if(e===this.selectedVehicle||!this.vehicleCards.has(e))return;this.selectedVehicle=e,this.showVehicle(),this.dispatchEvent(new CustomEvent("flatwhite-car-selected",{detail:{device:this.activeConfig.device,key:e},bubbles:!0,composed:!0}))}showVehicle(){for(let[i,n]of this.vehicleCards){let a=i===this.selectedVehicle;n.hidden=!a;let s=this.vehicleTabs.get(i);s.setAttribute("aria-selected",String(a)),s.tabIndex=a?0:-1}let e=this.vehicleTabs.get(this.selectedVehicle),t=e?.parentElement;if(e&&t){if(e.offsetLeft<t.scrollLeft)t.scrollLeft=e.offsetLeft;else if(e.offsetLeft+e.offsetWidth>t.scrollLeft+t.clientWidth)t.scrollLeft=e.offsetLeft+e.offsetWidth-t.clientWidth}}ids={};get make(){return Et(this.config)}eid(e){return this.ids[e]??""}e(e){let t=this.ids[e];if(!t)return;let i=this.data?.states[t];if(i&&Ee(i.state))return i;let n=this.lastKnown[t];if(!n)return i;return this.staleSince=Math.min(this.staleSince,n.t),{...i??{entity_id:t,attributes:{}},state:n.s}}lastKnown={};staleSince=1/0;historyAsked=!1;async loadHistory(){if(this.historyAsked||!this.data?.callWS)return;this.historyAsked=!0;let e=["level","range","limit","limit_on","lock","doors","charging","plugged","sentry","location"].map((t)=>this.ids[t]).filter((t)=>!!t);try{let t=await this.data.callWS({type:"history/history_during_period",start_time:new Date(Date.now()-1814400000).toISOString(),entity_ids:e,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});for(let i of e){let n=t?.[i]??[];for(let a=n.length-1;a>=0;a--){let s=n[a].s??n[a].state;if(!Ee(s))continue;let o=n[a].lu??n[a].lc;this.lastKnown[i]={s,t:o?o*1000:Date.parse(n[a].last_updated??"")||Date.now()};break}}this.update()}catch{}}num(e){let t=Number.parseFloat(this.e(e)?.state??"");return Number.isFinite(t)?t:void 0}applyAppearance(){for(let n of this.vehicleCards.values())if(n.getAttribute("appearance")!==(this.getAttribute("appearance")||"light"))n.setAttribute("appearance",this.getAttribute("appearance")||"light");let e=this.getAttribute("data-finish");for(let n of this.vehicleCards.values())if(e){if(n.getAttribute("data-finish")!==e)n.setAttribute("data-finish",e)}else if(n.hasAttribute("data-finish"))n.removeAttribute("data-finish");let t=this.nodes.card;if(!t)return;let i=this.getAttribute("appearance")==="dark";t.classList.toggle("dark",i),t.classList.toggle("light",!i)}build(){if(this.config.vehicles&&this.config.vehicles.length>1){this.buildVehicles();return}if(this.ids=Qe(this.config),this.nodes.card||!Pe(this.config))return;let e=r("style");e.textContent=Zi+ee;let t=r("article","tesla light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2"),this.nodes.status=r("p","status"),n.append(this.nodes.name,this.nodes.status),this.nodes.where=r("span","chip"),i.append(n,this.nodes.where);let a=r("div","stage");this.nodes.car=r("div","car");let s=r("img");ge(s,ae("car.webp"),this.nodes.carFallback=r("span","car-fallback")),this.nodes.carFallback.append(N("mdi:car-electric-outline")),s.alt="",s.decoding="async";let o=r("span","charging-badge");o.append(N("mdi:lightning-bolt"),r("span","","Lädt")),this.nodes.car.append(s,this.nodes.carFallback,o),a.append(this.nodes.car);let d=r("section","battery"),l=r("div","gauge");l.setAttribute("role","meter"),l.setAttribute("aria-label","Akku"),l.setAttribute("aria-valuemin","0"),l.setAttribute("aria-valuemax","100"),this.nodes.bar=l,l.innerHTML=`<svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="g-track" cx="60" cy="60" r="50" pathLength="360" />
      <circle class="g-fill" cx="60" cy="60" r="50" pathLength="360" />
      <line class="g-limit" x1="60" y1="4" x2="60" y2="18" />
    </svg>`;let c=r("div","g-centre");this.nodes.level=r("span","level"),this.nodes.gaugeIcon=r("span","g-icon"),c.append(this.nodes.level,this.nodes.gaugeIcon),l.append(c),this.nodes.fill=l.querySelector(".g-fill"),this.nodes.limit=l.querySelector(".g-limit");let g=r("div","readout");this.nodes.range=r("span","range"),this.nodes.charge=r("p","charge"),this.nodes.wallbox=r("p","wallbox"),this.nodes.wallbox.hidden=!0;let u=r("div","facts");this.nodes.cabin=r("span","fact"),this.nodes.outside=r("span","fact"),u.append(this.nodes.cabin,this.nodes.outside),g.append(r("span","r-label","Reichweite"),this.nodes.range,this.nodes.charge,this.nodes.wallbox,u),d.append(l,g);let p=r("div","actions");this.nodes.actions=p,this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(i,a,d,r("hr","divider"),p,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}actions(){let e=(c,g,u,p={})=>()=>this.data.callService(c,g,{entity_id:u,...p}),t=(c)=>e("button","press",this.eid(c));if(this.make==="stellantis"){let c=this.e("doors")?.state,g=c==="off",u=this.e("precond")?.state==="on",p=this.e("charging")?.state==="on"||!!Je(this.data,this.config)?.active,f=this.e("limit_on")?.state==="on";return[{id:"lock",needs:g?"unlock_btn":"lock_btn",label:!Ee(c)?"Schloss":g?"Verriegelt":"Entriegelt",glyph:!Ee(c)?"mdi:lock-question":g?"mdi:lock":"mdi:lock-open-variant",active:g,run:t(g?"unlock_btn":"lock_btn"),confirm:g?"Nochmal tippen: entriegeln":void 0,watch:this.eid("doors")},{id:"climate",needs:u?"precond_stop":"precond_start",label:u?"Klima an":"Klima",glyph:"mdi:fan",active:u,run:t(u?"precond_stop":"precond_start"),watch:this.eid("precond")},{id:"charge",needs:p?"charge_stop":"charge_start",label:p?"Lädt":"Laden",glyph:"mdi:ev-station",active:p,run:t(p?"charge_stop":"charge_start"),confirm:p?"Nochmal tippen: Laden beenden":void 0,watch:this.eid("charging")},{id:"limit",needs:f?"limit_off_btn":"limit_on_btn",label:`Limit ${Ji}%`,glyph:"mdi:battery-charging-80",active:f,run:t(f?"limit_off_btn":"limit_on_btn"),watch:this.eid("limit_on")}].filter((m)=>this.ids[m.needs])}let i=this.e("lock")?.state,n=i==="locked",a=Ee(i),s=this.e("climate")?.state,o=Ee(s)&&s!=="off",d=this.e("sentry")?.state==="on",l=this.e("port")?.state==="open";return[{id:"lock",label:!a?"Schloss":n?"Verriegelt":"Entriegelt",glyph:!a?"mdi:lock-question":n?"mdi:lock":"mdi:lock-open-variant",active:n,run:e("lock",n?"unlock":"lock",this.eid("lock")),confirm:n?"Nochmal tippen: entriegeln":void 0},{id:"climate",label:o?"Klima an":"Klima",glyph:"mdi:fan",active:o,run:e("climate",o?"turn_off":"turn_on",this.eid("climate"))},{id:"sentry",label:"Wächter",glyph:"mdi:shield-car",active:d,run:e("switch",d?"turn_off":"turn_on",this.eid("sentry"))},{id:"port",label:l?"Klappe offen":"Ladeklappe",glyph:"mdi:ev-plug-type2",active:l,run:e("cover",l?"close_cover":"open_cover",this.eid("port"))},{id:"frunk",label:"Frunk",glyph:"mdi:car-select",run:e("cover","open_cover",this.eid("frunk")),confirm:"Nochmal tippen: Frunk öffnen"},this.data?.states[this.eid("status")]?.state==="on"?{id:"utility",label:"Lichthupe",glyph:"mdi:car-light-high",run:t("flash")}:{id:"utility",label:"Aufwecken",glyph:"mdi:power-sleep",run:t("wake")}]}async press(e){if(this.busy||this.pending)return;if(e.confirm&&this.armed!==e.id){if(this.armed=e.id,this.armedTimer)clearTimeout(this.armedTimer);this.armedTimer=setTimeout(()=>{this.armed="",this.update()},Zs),this.update();return}this.armed="",this.busy=e.id,this.setError(""),this.update();let t=e.watch?this.data?.states[e.watch]?.state:void 0;try{if(await e.run(),e.watch){let i=e.watch;this.pending={id:e.id,entity:i,state:t,timer:setTimeout(()=>{this.pending=void 0,this.setError(`Noch keine Antwort vom Auto. „${e.label}“ kommt vielleicht noch an.`),this.update()},Js)}}}catch(i){let n=`„${e.label}“ hat nicht geklappt: ${i?.message||"das Auto schläft vielleicht"}`;this.setError(n),pe(this,n)}finally{this.busy="",this.update()}}setError(e){if(!this.nodes.error)return;y(this.nodes.error,e),this.nodes.error.hidden=!e}renderActions(){if(this.pending&&this.data?.states[this.pending.entity]?.state!==this.pending.state)clearTimeout(this.pending.timer),this.pending=void 0;let e=this.actions(),t=this.nodes.actions;t.dataset.count=String(e.length);for(let[i,n]of Object.entries(this.actionButtons))if(!e.some((a)=>a.id===i))n.remove(),delete this.actionButtons[i];for(let i of e){let n=this.actionButtons[i.id];if(!n){n=r("button","action"),n.type="button";let d=r("span","ring");d.append(N(i.glyph)),n.append(d,r("span","label")),t.append(n),this.actionButtons[i.id]=n}n.onclick=()=>void this.press(i);let a=this.armed===i.id;n.classList.toggle("active",!!i.active),n.classList.toggle("armed",a),n.querySelector("ha-icon")?.setAttribute("icon",i.glyph);let s=this.pending?.id===i.id,o=s?"Sende…":a&&i.confirm?"Bestätigen":i.label;y(n.querySelector(".label"),o),n.setAttribute("aria-label",s?`${i.label}: warte auf das Auto`:a&&i.confirm?i.confirm:i.label),n.setAttribute("aria-pressed",String(!!i.active)),n.disabled=!P(this.data)||!!this.busy&&this.busy!==i.id||!!this.pending&&!s,n.classList.toggle("busy",this.busy===i.id||s)}}update(){if(this.fleet){for(let M of this.vehicleCards.values()){if(M.getAttribute("appearance")!==(this.getAttribute("appearance")||"light"))M.setAttribute("appearance",this.getAttribute("appearance")||"light");if(this.data)M.hass=this.data}return}if(!this.nodes.card||!this.data)return;let e=this.nodes,t=this.make==="stellantis";if(!Ee(this.data.states[this.eid("level")]?.state))this.loadHistory();this.staleSince=1/0;let i=this.num("level"),n=t?this.e("limit_on")?.state==="on"?Ji:void 0:this.num("limit"),a=this.e("range"),s=this.num("range"),o=a?.attributes.unit_of_measurement||"km",d=Ka(this.make,(M)=>this.e(M)?.state,i,n),l=ja(this.data,this.config),c=(l??0)>=Qi,g=Je(this.data,this.config),u=d==="charging"&&!c||!!g?.active,p=this.e("status")?.state,f=t?!0:p==="on",h=t?this.e("doors")?.state:this.e("lock")?.state,m=t?h==="off":h==="locked",b=this.e("sentry")?.state==="on",x=this.e("location"),v=x?.state;y(e.name,this.config.name||(t?"Auto":"Tesla"));let w=t?[this.e("moving")?.state==="on"?"Fährt":this.e("engine")?.state==="on"?"Motor an":Ee(this.e("moving")?.state)?"Geparkt":"Meldet nichts"]:[f?"Wach":p==="off"||this.staleSince<1/0?"Schläft":"Meldet nichts"];if(w.push(!Ee(h)?"Schloss unbekannt":m?"Verriegelt":"Entriegelt"),b)w.push("Wächter an");if(this.staleSince<1/0){let M=new Date(this.staleSince),B=M.toDateString()===new Date().toDateString();w.push(`Stand ${new Intl.DateTimeFormat(this.data.locale?.language||void 0,B?{hour:"2-digit",minute:"2-digit"}:{weekday:"short",hour:"2-digit",minute:"2-digit"}).format(M)}`)}if(c)w.push(`Letztes Update ${qs(l)}`);y(e.status,w.join(" · ")),e.card.classList.toggle("stale",this.staleSince<1/0||c),y(e.where,v==="home"?"Zuhause":v==="not_home"?"Unterwegs":v?v.replace(/_/g," "):""),e.where.hidden=!v||v==="unknown"||v==="unavailable";let k=t?x?.attributes.entity_picture:void 0,E=typeof k==="string"&&!!k;e.car.classList.toggle("photo",E);let L=e.car.querySelector("img");if(L&&(E||!t))ge(L,E?k:ae("car.webp"),e.carFallback);else if(L)L.dataset.photo="",L.hidden=!0,L.removeAttribute("src"),L.style.removeProperty("aspect-ratio"),e.carFallback.hidden=!1;e.car.classList.toggle("charging",u),e.car.classList.toggle("asleep",!f);let H=Math.max(0,Math.min(100,i??0));y(e.level,i!==void 0?String(Math.round(i)):"–"),y(e.range,s!==void 0?`${Math.round(s)} ${o}`:"–"),e.fill.style.strokeDasharray=`${H/100*270} 360`,e.bar.classList.toggle("low",i!==void 0&&i<=20),e.bar.classList.toggle("charging",u);let D=u?"mdi:lightning-bolt":i!==void 0&&i<=20?"mdi:battery-alert-variant-outline":"mdi:battery-high";if(U(e.gaugeIcon,D,()=>[N(D)]),e.limit.style.display=n===void 0?"none":"",n!==void 0)e.limit.style.transform=`rotate(${-135+Math.max(0,Math.min(100,n))/100*270}deg)`;if(e.bar.setAttribute("aria-valuenow",String(Math.round(i??0))),e.bar.setAttribute("aria-valuetext",i!==void 0?`${Math.round(i)}%${n!==void 0?`, Limit ${Math.round(n)}%`:""}`:"Unbekannt"),y(e.charge,c&&d==="charging"?"Zuletzt gemeldet: lädt":this.chargeLine(d,n)),e.wallbox.hidden!==!g)e.wallbox.hidden=!g;y(e.wallbox,g?`${g.active?"Lädt":"Wallbox"} · ${xe(g.power,this.data.locale?.language)}${g.active?" (Wallbox)":""}`:"");let z=this.num("cabin"),T=this.num("outside");y(e.cabin,z!==void 0?`Innen ${Math.round(z)}°`:""),y(e.outside,T!==void 0?`Außen ${Math.round(T)}°`:""),e.cabin.hidden=z===void 0,e.outside.hidden=T===void 0,this.renderActions()}chargeLine(e,t){let i=t!==void 0?` · Limit ${Math.round(t)}%`:"";if(e==="charging"){let n=this.e("power"),a=Number.parseFloat(n?.state??""),s=this.data?.locale?.language||void 0,o=Number.isFinite(a)&&a>0?`${new Intl.NumberFormat(s,{maximumFractionDigits:a<10?1:0}).format(a)} ${n?.attributes.unit_of_measurement||"kW"}`:"",d=this.e("full")?.state,l=d&&!Number.isNaN(Date.parse(d))?Date.parse(d)>Date.now()?Qs(new Date(d),s):"":d&&/^\d{1,2}:\d{2}/.test(d)?d.slice(0,5):"";return["Lädt",o,l?`voll um ${l}`:""].filter(Boolean).join(" · ")}if(e==="complete")return`Geladen${i}`;if(e==="stopped")return`Eingesteckt, lädt nicht${i}`;if(e==="disconnected")return`Nicht eingesteckt${i}`;return i?`Ladelimit ${Math.round(t)}%`:""}}function Qs(e,t,i=new Date){let n=e.toDateString()===i.toDateString();return new Intl.DateTimeFormat(t,n?{hour:"2-digit",minute:"2-digit"}:{weekday:"short",hour:"2-digit",minute:"2-digit"}).format(e)}function Ee(e){return!!e&&e!=="unknown"&&e!=="unavailable"}var Va=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
button { font: inherit; cursor: pointer; }
button:disabled { cursor: default; opacity: .45; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }

.vacuum.dark {
  --fg: #f3f6fc; --muted: #b0bdd0; --panel: #263951a8; --raised: #3c4c63b3; --well: #ffffff10;
  --border: #ffffff15; --active: #d8b674; --active-fg: #302717; --focus: #b7d3ff;
  --primary: #f3f6fc; --primary-fg: #192536; --warn: #ffb5a3; --map: #ffffff0d;
}

.vacuum {
  height: 100%;
  min-height: 356px;
  display: grid;
  grid-template-rows: auto minmax(280px, 1fr) auto auto auto auto auto;
  gap: 12px;
  padding: 22px;
  color: var(--fg);
  background: var(--panel);
  backdrop-filter: blur(24px);
  border: 1px solid var(--border);
  border-radius: 28px;
  min-width: 0;
}

header { display: flex; align-items: center; gap: 12px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
h3 { margin: 0; font-size: 14px; font-weight: 650; }
.status { margin: 4px 0 0; font-size: 13px; color: var(--muted); }
/* What the robot reports, as a warm chip under the status. */
.issue { display: inline-flex; align-items: center; gap: 6px; margin-top: 8px; padding: 5px 11px 5px 8px; border-radius: 999px; font-size: 12px; font-weight: 600; color: var(--warn); background: color-mix(in srgb, var(--warn) 12%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--warn) 22%, transparent); }
.issue ha-icon { --mdc-icon-size: 16px; }
.issue[hidden] { display: none; }
.chip {
  font-size: 12px; font-weight: 600; color: var(--muted);
  background: var(--well); border-radius: 999px; padding: 6px 11px; white-space: nowrap;
}
.product { height: 84px; margin: -8px 0; width: auto; display: block; filter: drop-shadow(0 6px 8px rgba(0, 0, 0, .18)); }
.product[hidden] { display: none; }

.map {
  position: relative; min-height: 300px; height: 100%; max-height: 420px; border-radius: 22px; overflow: hidden;
  background: var(--map); display: grid; place-items: center; cursor: pointer;
  box-shadow: inset 0 0 0 1px var(--rim-low);
}
.map img { position: absolute; display: block; max-width: none; }
.pins { position: absolute; inset: 0; pointer-events: none; }
.pin {
  -webkit-appearance: none; appearance: none; position: absolute; transform: translate(-50%, -50%); pointer-events: auto;
  border: 0; background: none; padding: 0; width: 40px; height: 40px; display: grid; place-items: center; cursor: pointer;
}
.pin-dot {
  width: 16px; height: 16px; border-radius: 50%; display: grid; place-items: center; color: transparent;
  background: rgba(255, 255, 255, .35); box-shadow: 0 0 0 1.5px rgba(255, 255, 255, .9), 0 2px 6px rgba(0, 0, 0, .25);
  -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
  transition: transform .35s cubic-bezier(.3, 1.4, .5, 1), background-color .2s ease;
}
.pin-dot svg { width: 11px; height: 11px; display: block; }
@media (hover: hover) { .pin:hover .pin-dot { transform: scale(1.15); } }
.pin.selected .pin-dot { background: var(--active); color: var(--active-fg); transform: scale(1.45); box-shadow: 0 0 0 2px #fff, 0 0 0 6px color-mix(in srgb, var(--active) 35%, transparent), 0 4px 12px var(--glow); }
.pin-label {
  position: absolute; bottom: calc(100% - 4px); left: 50%; transform: translateX(-50%); white-space: nowrap;
  font-size: 11.5px; font-weight: 700; color: var(--active-fg); background: var(--active); padding: 3px 8px; border-radius: 999px;
  box-shadow: 0 4px 10px -4px var(--glow); opacity: 0; pointer-events: none; transition: opacity .2s ease;
}
.pin.selected .pin-label, .pin:focus-visible .pin-label { opacity: 1; }
@media (hover: hover) { .pin:hover .pin-label { opacity: 1; } }
@media (hover: hover) { .pin:not(.selected):hover .pin-label { color: var(--fg); background: var(--raised); } }
.pin:disabled { cursor: default; opacity: .5; }
.clear { -webkit-appearance: none; appearance: none; border: 0; background: var(--well); color: var(--fg); font-size: 12px; font-weight: 650; padding: 5px 11px; border-radius: 999px; cursor: pointer; }
.map img[hidden] { display: none; }
.map-empty { display: grid; justify-items: center; gap: 6px; color: var(--muted); font-size: 13px; }
.map-empty[hidden] { display: none; }
.map-empty ha-icon { --mdc-icon-size: 26px; }
.progress {
  position: absolute; left: 10px; bottom: 10px; font-size: 12px; font-weight: 600;
  background: var(--raised); border-radius: 999px; padding: 5px 10px;
}
.progress[hidden] { display: none; }

.rooms-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 26px; }
.hint { font-size: 13px; font-weight: 600; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rooms { display: flex; flex-wrap: wrap; gap: 7px; }
.room {
  display: inline-flex; align-items: center; gap: 6px;
  border: 1px solid transparent; border-radius: 999px; padding: 7px 12px 7px 9px;
  font-size: 12.5px; font-weight: 600; color: var(--fg); background: var(--well);
  transition: background-color .2s ease, color .2s ease;
}
.room.selected { background: var(--active); color: var(--active-fg); }
.room.here { border-color: var(--active); }
.room ha-icon { --mdc-icon-size: 16px; }

.modes { display: flex; gap: 6px; background: var(--well); border-radius: 14px; padding: 4px; }
.mode {
  flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 5px;
  border: 0; border-radius: 10px; padding: 7px 6px; font-size: 12px; font-weight: 600;
  color: var(--muted); background: transparent; white-space: nowrap; min-width: 0;
}
.mode span { overflow: hidden; text-overflow: ellipsis; }
.mode.selected { background: var(--raised); color: var(--fg); }
.mode[hidden] { display: none; }

.actions { display: grid; grid-template-columns: 2fr 1fr; gap: 8px; }
.primary, .secondary {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  border: 0; border-radius: 16px; padding: 12px; font-weight: 650; font-size: 14px;
}
.primary { background: var(--primary); color: var(--primary-fg); }
.secondary { background: var(--well); color: var(--fg); }

.error { margin: 0; font-size: 13px; color: var(--warn); }

@container (max-width: 420px) {
  .mode span { display: none; }
}

/* Intensity: suction, water, route. */
.settings { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 6px; }
.setting {
  -webkit-appearance: none; appearance: none; border: 0; cursor: pointer; text-align: left; min-width: 0;
  display: grid; gap: 2px; padding: 9px 12px 10px; border-radius: 18px; color: var(--fg);
  background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low);
  transition: background-color .2s ease, transform .2s;
}
@media (hover: hover) { .setting:hover:not(:disabled) { background: var(--well-hover); } }
.setting:active:not(:disabled) { transform: scale(.97); }
.setting-top { display: flex; align-items: center; gap: 5px; font-size: 11.5px; font-weight: 600; color: var(--muted); }
.setting-top ha-icon { --mdc-icon-size: 14px; }
.setting-value { font-size: 14px; font-weight: 650; letter-spacing: -.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.bars { display: flex; gap: 3px; margin-top: 4px; }
.bars i { flex: 1; height: 4px; border-radius: 999px; background: var(--track); transition: background-color .25s ease; }
.bars i.on { background: var(--active); box-shadow: 0 0 6px -1px var(--glow); }
.settings[hidden], .setting[hidden] { display: none; }
`;var Ga=[{key:"suction_level",label:"Saugkraft",glyph:"mdi:fan",names:{quiet:"Ruhig",standard:"Standard",strong:"Stark",turbo:"Turbo"}},{key:"mop_pad_humidity",label:"Wasser",glyph:"mdi:water-outline",names:{slightly_dry:"Leicht feucht",moist:"Feucht",wet:"Nass"}},{key:"cleaning_route",label:"Route",glyph:"mdi:vector-polyline",names:{quick:"Schnell",standard:"Standard",intensive:"Intensiv",deep:"Gründlich"}}],Ua=[{value:"sweeping",label:"Saugen",glyph:"mdi:broom"},{value:"mopping",label:"Wischen",glyph:"mdi:water"},{value:"sweeping_and_mopping",label:"Beide",glyph:"mdi:broom"},{value:"mopping_after_sweeping",label:"Dann wischen",glyph:"mdi:water-plus"}],to={docked:"In der Station",cleaning:"Putzt",paused:"Pausiert",returning:"Fährt zurück",idle:"Ruht",error:"Braucht Hilfe",unavailable:"Nicht verfügbar"};function io(e){let t=e;if(typeof e==="string")try{t=JSON.parse(e.replace(/'/g,'"').replace(/\bTrue\b/g,"true").replace(/\bFalse\b/g,"false").replace(/\bNone\b/g,"null"))}catch{return[]}if(!t||typeof t!=="object")return[];return(Array.isArray(t)?t:Object.values(t)[0]??[]).filter((n)=>n&&typeof n.id==="number"&&typeof n.name==="string").map((n)=>({id:n.id,name:n.name,icon:n.icon}))}class Lt extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};roomChips=new Map;modeButtons=new Map;selected=new Set;busy=!1;mapSrc="";static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.entity?.startsWith("vacuum."))throw Error("Bitte eine Saugroboter-Entität (vacuum.*) auswählen.");this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}static getStubConfig(e){return{entity:Object.keys(e.states).find((t)=>t.startsWith("vacuum."))||"vacuum.robot"}}get object(){return this.config.entity.split(".")[1]??""}e(e,t=""){return this.data?.states[t?`${e}.${this.object}_${t}`:this.config.entity]}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.entity)return;let e=r("style");e.textContent=Va+ee;let t=r("article","vacuum light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2"),this.nodes.status=r("p","status"),this.nodes.issue=r("span","issue"),this.nodes.issue.setAttribute("role","status"),this.nodes.issue.hidden=!0,n.append(this.nodes.name,this.nodes.status,this.nodes.issue),this.nodes.battery=r("span","chip");let a=r("img","product");a.alt="",ge(a,ae("vacuum.webp")),i.append(n,this.nodes.battery,a);let s=r("div","map"),o=r("img");o.alt="Reinigungskarte",o.decoding="async",this.nodes.map=o,this.nodes.mapEmpty=r("div","map-empty"),this.nodes.mapEmpty.append(N("mdi:map-outline"),r("span","","Noch keine Karte da")),this.nodes.progress=r("div","progress"),this.nodes.rooms=r("div","pins"),this.nodes.rooms.setAttribute("role","group"),this.nodes.rooms.setAttribute("aria-label","Räume zum Putzen"),s.append(o,this.nodes.rooms,this.nodes.mapEmpty,this.nodes.progress),this.nodes.mapBox=s,o.addEventListener("load",()=>this.layoutMap()),s.addEventListener("click",(u)=>{if(u.target.closest(".pin"))return;this.pickAt(u)}),this.resize=new ResizeObserver(()=>this.layoutMap()),this.resize.observe(s);let d=r("div","rooms-head");this.nodes.roomsHint=r("span","hint"),this.nodes.clear=r("button","clear","Abwählen"),this.nodes.clear.type="button",this.nodes.clear.addEventListener("click",()=>{this.selected.clear(),this.update()}),d.append(this.nodes.roomsHint,this.nodes.clear);let l=r("div","modes");l.setAttribute("role","radiogroup"),l.setAttribute("aria-label","Reinigungsmodus");for(let u of Ua){let p=r("button","mode");p.type="button",p.setAttribute("role","radio"),p.append(N(u.glyph),r("span","",u.label)),p.addEventListener("click",()=>void this.setMode(u.value)),l.append(p),this.modeButtons.set(u.value,p)}this.nodes.modes=l;let c=r("div","settings");for(let u of Ga){let p=r("button","setting");p.type="button";let f=r("span","setting-top");f.append(N(u.glyph),r("span","setting-label",u.label));let h=r("span","bars");h.setAttribute("aria-hidden","true"),p.append(f,r("span","setting-value"),h),p.addEventListener("click",()=>void this.stepSetting(u.key)),c.append(p),this.settingButtons.set(u.key,p)}this.nodes.settings=c;let g=r("div","actions");this.nodes.primary=r("button","primary"),this.nodes.primary.type="button",this.nodes.primary.addEventListener("click",()=>void this.primary()),this.nodes.dock=r("button","secondary"),this.nodes.dock.type="button",this.nodes.dock.append(N("mdi:home-import-outline"),r("span","","Zur Station")),this.nodes.dock.addEventListener("click",()=>void this.call("vacuum","return_to_base",{entity_id:this.config.entity})),g.append(this.nodes.primary,this.nodes.dock),this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(i,s,d,l,c,g,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,i){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{if(await this.data.callService(e,t,i),e==="dreame_vacuum")this.selected.clear()}catch(n){let a=`Der Saugroboter hat nicht reagiert: ${n?.message||"bitte nochmal versuchen"}`;this.setError(a),pe(this,a)}finally{this.busy=!1,this.update()}}primary(){let e=this.e("vacuum")?.state;if(e==="cleaning")return this.call("vacuum","pause",{entity_id:this.config.entity});if(e==="paused")return this.call("vacuum","start",{entity_id:this.config.entity});if(this.selected.size)return this.call("dreame_vacuum","vacuum_clean_segment",{entity_id:this.config.entity,segments:[...this.selected]});return this.call("vacuum","start",{entity_id:this.config.entity})}settingButtons=new Map;stepSetting(e){let t=this.e("select",e),i=(t?.attributes.options??[]).filter((a)=>a!=="unavailable");if(!t||!i.length)return;let n=i[(i.indexOf(t.state)+1)%i.length];return this.call("select","select_option",{entity_id:`select.${this.object}_${e}`,option:n})}setMode(e){return this.call("select","select_option",{entity_id:`select.${this.object}_cleaning_mode`,option:e})}setError(e){if(!this.nodes.error)return;y(this.nodes.error,e),this.nodes.error.hidden=!e}resize;mapRooms=[];calib;readMapRooms(e){let t=this.data?.states[`camera.${this.object}_map`],i=t?.attributes.rooms;this.calib=no(t?.attributes.calibration_points);let n=new Map(e.map((a)=>[a.id,a]));this.mapRooms=i?Object.values(i).filter((a)=>Number.isFinite(a.x)).map((a)=>({id:a.room_id,name:n.get(a.room_id)?.name??a.name??`Raum ${a.room_id}`,icon:n.get(a.room_id)?.icon??a.icon??"mdi:floor-plan",x:a.x,y:a.y,x0:Math.min(a.x0,a.x1),x1:Math.max(a.x0,a.x1),y0:Math.min(a.y0,a.y1),y1:Math.max(a.y0,a.y1)})):[]}layoutMap(){let e=this.nodes.mapBox,t=this.nodes.map;if(!e||!t.naturalWidth)return;let{clientWidth:i,clientHeight:n}=e,a=0,s=0,{naturalWidth:o,naturalHeight:d}=t;if(this.calib&&this.mapRooms.length){let u=this.mapRooms.flatMap((m)=>[this.calib.toImage(m.x0,m.y0),this.calib.toImage(m.x1,m.y1)]),p=u.map((m)=>m.x),f=u.map((m)=>m.y),h=18;a=Math.max(0,Math.min(...p)-18),s=Math.max(0,Math.min(...f)-18),o=Math.min(t.naturalWidth,Math.max(...p)+18)-a,d=Math.min(t.naturalHeight,Math.max(...f)+18)-s}let l=Math.min(i/o,n/d),c=(i-o*l)/2-a*l,g=(n-d*l)/2-s*l;Object.assign(t.style,{width:`${t.naturalWidth*l}px`,height:`${t.naturalHeight*l}px`,left:`${c}px`,top:`${g}px`}),this.mapScale={k:l,ox:c,oy:g};for(let u of this.mapRooms){let p=this.roomChips.get(u.id);if(!p||!this.calib)continue;let f=this.calib.toImage(u.x,u.y);p.style.left=`${c+f.x*l}px`,p.style.top=`${g+f.y*l}px`}}mapScale;pickAt(e){if(!this.calib||!this.mapScale||this.nodes.card.classList.contains("locked"))return;let t=this.nodes.mapBox.getBoundingClientRect(),i=(e.clientX-t.left-this.mapScale.ox)/this.mapScale.k,n=(e.clientY-t.top-this.mapScale.oy)/this.mapScale.k,a=this.calib.toVacuum(i,n),s=this.mapRooms.filter((o)=>a.x>=o.x0&&a.x<=o.x1&&a.y>=o.y0&&a.y<=o.y1).sort((o,d)=>(o.x1-o.x0)*(o.y1-o.y0)-(d.x1-d.x0)*(d.y1-d.y0))[0];if(!s)return;this.toggleRoom(s.id)}toggleRoom(e){if(this.selected.has(e))this.selected.delete(e);else this.selected.add(e);this.update()}renderRooms(e,t,i){this.readMapRooms(e);let n=this.mapRooms.length&&this.calib?this.mapRooms:[],a=new Set(n.map((s)=>s.id));for(let[s,o]of this.roomChips)if(!a.has(s))o.remove(),this.roomChips.delete(s);for(let s of[...this.selected])if(!e.some((o)=>o.id===s))this.selected.delete(s);for(let s of n){let o=this.roomChips.get(s.id);if(!o){o=r("button","pin"),o.type="button";let l=r("span","pin-dot");l.innerHTML='<svg viewBox="3 3 18 18" aria-hidden="true"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" fill="currentColor"/></svg>',o.append(l,r("span","pin-label",s.name)),o.addEventListener("click",()=>this.toggleRoom(s.id)),this.nodes.rooms.append(o),this.roomChips.set(s.id,o)}let d=this.selected.has(s.id);o.classList.toggle("selected",d),o.classList.toggle("here",!!t&&t===s.name),o.setAttribute("aria-pressed",String(d)),o.setAttribute("aria-label",`${s.name}${d?", ausgewählt":""}`),o.disabled=i}this.nodes.card.classList.toggle("locked",i),this.layoutMap()}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=this.e("vacuum"),i=t?.state??"unavailable",n=Number.parseFloat(this.e("sensor","battery_level")?.state??t?.attributes.battery_level??""),a=this.e("binary_sensor","charging_state")?.state==="on",s=this.e("sensor","current_room")?.state??"",o=i==="cleaning"||i==="returning",d=i==="paused";y(e.name,this.config.name||"Saugroboter");let l=i==="cleaning"&&s&&s!=="unknown"?` · ${s}`:"";y(e.status,(to[i]??Le(i))+l),y(e.battery,Number.isFinite(n)?`${Math.round(n)}%${a?" ⚡":""}`:""),e.battery.hidden=!Number.isFinite(n);let c=this.data.states[`camera.${this.object}_map`],g=c?.attributes.entity_picture??"",u=!g?"":g.startsWith("data:")?g:`${g}${g.includes("?")?"&":"?"}t=${encodeURIComponent(c.state)}`;if(u!==this.mapSrc)this.mapSrc=u,e.map.src=u||"";e.map.hidden=!u,e.mapEmpty.hidden=!!u;let p=this.e("sensor","cleaned_area")?.state,f=this.e("sensor","cleaning_time")?.state,h=o||d?[p&&p!=="unknown"?`${p} m²`:"",f&&f!=="unknown"?`${f} min`:""].filter(Boolean):[];y(e.progress,h.join(" · ")),e.progress.hidden=!h.length;let m=io(t?.attributes.rooms);this.renderRooms(m,s,o||this.busy);let b=m.filter((T)=>this.selected.has(T.id)).map((T)=>T.name);y(e.roomsHint,b.length?b.join(", "):this.mapRooms.length?"Räume auf der Karte antippen, um nur diese zu putzen":""),e.clear.hidden=!b.length;let x=this.e("select","cleaning_mode")?.state??"",v=this.e("select","cleaning_mode")?.attributes.options??Ua.map((T)=>T.value);for(let[T,M]of this.modeButtons)M.hidden=!v.includes(T),M.classList.toggle("selected",x===T),M.setAttribute("aria-checked",String(x===T)),M.disabled=o||this.busy||!P(this.data);let w=x!=="mopping",k=x!=="sweeping";for(let T of Ga){let M=this.settingButtons.get(T.key),B=this.e("select",T.key),C=(B?.attributes.options??[]).filter((Y)=>Y!=="unavailable"),_=C.indexOf(B?.state??""),R=T.key==="suction_level"?w:T.key==="mop_pad_humidity"?k:!0;M.hidden=!B||!C.length||!R;let A=_>=0?T.names[C[_]]??C[_].replace(/_/g," "):"–";y(M.querySelector(".setting-value"),A);let O=M.querySelector(".bars");if(O.childElementCount!==C.length)O.replaceChildren(...C.map(()=>r("i")));[...O.children].forEach((Y,Z)=>Y.classList.toggle("on",Z<=_));let W=C.length?C[(_+1)%C.length]:"";M.setAttribute("aria-label",`${T.label}: ${A}. Wechseln zu ${T.names[W]??W.replace(/_/g," ")}`),M.disabled=this.busy||!P(this.data)||B?.state==="unavailable"}e.settings.hidden=[...this.settingButtons.values()].every((T)=>T.hidden);let E=e.primary,L=i==="cleaning"?"Pause":d?"Weiter":this.selected.size?`${this.selected.size} ${this.selected.size>1?"Räume":"Raum"} putzen`:"Alles putzen",H=i==="cleaning"?"mdi:pause":"mdi:play";U(E,`${H} ${L}`,()=>[N(H),r("span","",L)]),E.disabled=this.busy||!P(this.data)||i==="unavailable"||i==="returning",e.dock.disabled=this.busy||!P(this.data)||i==="docked"||i==="returning";let D=this.e("sensor","error")?.state.trim(),z=D&&!/^(?:no[ _-]?errors?|none|ok|0|unknown|unavailable)$/i.test(D)?Le(D):"";U(e.issue,z,()=>z?[N(ro(z)),r("span","",z)]:[]),e.issue.hidden=!z}}function no(e){if(!Array.isArray(e)||e.length<3)return;let[t,i,n]=e,a=i.vacuum.x-t.vacuum.x,s=n.vacuum.y-t.vacuum.y;if(!a||!s)return;let o=(i.map.x-t.map.x)/a,d=(i.map.y-t.map.y)/a,l=(n.map.x-t.map.x)/s,c=(n.map.y-t.map.y)/s,g=o*c-l*d;return{toImage:(u,p)=>({x:t.map.x+o*(u-t.vacuum.x)+l*(p-t.vacuum.y),y:t.map.y+d*(u-t.vacuum.x)+c*(p-t.vacuum.y)}),toVacuum:(u,p)=>{let f=u-t.map.x,h=p-t.map.y;return{x:t.vacuum.x+(c*f-l*h)/g,y:t.vacuum.y+(-d*f+o*h)/g}}}}var ao=[[/\b(?:water|tank)\b/,"mdi:water-off-outline"],[/\b(?:dust|dustbin|bin|bag)\b/,"mdi:delete-empty-outline"],[/\b(?:mop|pad)\b/,"mdi:spray-bottle"],[/\bbrush\b/,"mdi:broom"],[/\bfilter\b/,"mdi:air-filter"],[/\b(?:stuck|wheel|trapped|lifted)\b/,"mdi:robot-vacuum-alert"],[/\b(?:charg(?:e|er|ing)|battery|dock|docking|station)\b/,"mdi:battery-alert-variant-outline"]];function ro(e){let t=e.toLowerCase().replace(/_/g," ");return ao.find(([i])=>i.test(t))?.[1]??"mdi:alert-circle-outline"}var qa=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
button, select { font: inherit; cursor: pointer; }
button:disabled, select:disabled, input:disabled { cursor: default; opacity: .45; }
button:focus-visible, select:focus-visible, input:focus-visible, a:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }

.tv.dark {
  --fg: #f3f6fc; --muted: #b0bdd0; --panel: #263951a8; --raised: #3c4c63b3; --well: #ffffff10;
  --border: #ffffff15; --active: #d8b674; --active-fg: #302717; --focus: #b7d3ff; --warn: #ffb5a3;
}

.tv {
  height: 100%;
  display: grid;
  grid-template-rows: auto 1fr;
  gap: 12px;
  padding: 22px;
  color: var(--fg);
  background: var(--panel);
  backdrop-filter: blur(24px);
  border: 1px solid var(--border);
  border-radius: 28px;
  min-width: 0;
}

header { display: flex; align-items: center; gap: 12px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.status { margin: 4px 0 0; font-size: 13px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.power {
  width: 42px; height: 42px; border-radius: 50%; border: 0;
  display: grid; place-items: center; background: var(--well); color: var(--fg);
  transition: background-color .2s ease, color .2s ease;
}
.power.active { background: var(--active); color: var(--active-fg); }

.set { display: grid; justify-items: center; align-content: center; gap: 8px; min-height: 0; }
.frame { position: relative; width: min(100%, 440px); }
.photo { display: block; width: 100%; height: auto; filter: drop-shadow(0 14px 12px rgba(0, 0, 0, .22)); }
.screen { position: absolute; overflow: hidden; border-radius: 2px; background: #050506; }
.art {
  width: 100%; height: 100%; object-fit: cover; display: block;
  opacity: .35; filter: saturate(.6) brightness(.7);
  transition: opacity .5s ease, filter .5s ease;
}
.art[hidden] { display: none; }
.tv.on .art { opacity: 1; filter: none; }
.caption {
  font-size: 12px; font-weight: 600; color: var(--muted); text-decoration: none;
  max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
@media (hover: hover) { .caption:hover { color: var(--fg); } }

.controls { display: flex; align-items: center; gap: 10px; }
.round {
  width: 38px; height: 38px; flex: none; border-radius: 50%; border: 0;
  display: grid; place-items: center; background: var(--well); color: var(--fg);
}
.volume { flex: 1; min-width: 0; --h: 10px; }
.volume-label { width: 38px; font-size: 12px; font-weight: 600; color: var(--muted); text-align: right; font-variant-numeric: tabular-nums; }

.source {
  width: 100%; border: 0; border-radius: 14px; padding: 10px 12px;
  background: var(--well); color: var(--fg); font-size: 13px; font-weight: 600;
}
.source[hidden] { display: none; }

.error { margin: 0; font-size: 13px; color: var(--warn); }
.error[hidden] { display: none; }

.apps { display: flex; flex-wrap: wrap; gap: 7px; }
.app {
  border: 0; border-radius: 999px; padding: 8px 13px;
  font-size: 12.5px; font-weight: 600; color: var(--fg); background: var(--well);
  transition: background-color .2s ease, color .2s ease;
}
.app.selected { background: var(--active); color: var(--active-fg); }
.apps[hidden] { display: none; }

/* No TV photo: a drawn panel on a slim stand. */
.frame.drawn { aspect-ratio: 16 / 9.4; padding: 1.2%; border-radius: 10px; background: linear-gradient(160deg, #2a2d33, #0d0e10); box-shadow: 0 18px 26px -16px rgba(0, 0, 0, .45), inset 0 0 0 1px rgba(255, 255, 255, .08); margin-bottom: 14px; }
.frame.drawn::after { content: ''; position: absolute; left: 38%; right: 38%; bottom: -12px; height: 8px; border-radius: 0 0 6px 6px; background: linear-gradient(#3a3d44, #1c1e22); }
.frame.drawn .screen { inset: 1.2%; border-radius: 4px; }
.photo[hidden] { display: none; }
`;var oo={left:0.833,top:1.689,width:98.333,height:90.203},lo=[["Netflix","Netflix"],["YouTube AdFree","YouTube"],["YouTube","YouTube"],["Prime Video","Prime"],["Disney+","Disney+"],["Apple TV","Apple TV"],["NOW","NOW"],["Fernsehen","Fernsehen"]],co=new Set(["a","an","and","of","the","in","on","at","to","for","with","by","or"]);function po(e){return e.replace(/\.webp$/i,"").replace(/^\d+-/,"").split("-").map((t,i)=>i>0&&co.has(t)?t:t.charAt(0).toUpperCase()+t.slice(1)).join(" ")}class Mt extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};busy=!1;dailyDay="";setVolume=ot((e)=>void this.call("volume_set",{volume_level:e/100}));static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.entity?.startsWith("media_player."))throw Error("Bitte den TV-Mediaplayer wählen.");this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}get tv(){return this.data?.states[this.config.entity]}get site(){return(this.config.daily||"").replace(/\/$/,"")}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.entity)return;let e=r("style");e.textContent=qa+ee;let t=r("article","tv light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2"),this.nodes.status=r("p","status"),n.append(this.nodes.name,this.nodes.status),this.nodes.power=r("button","power"),this.nodes.power.type="button",this.nodes.power.append(N("mdi:power")),this.nodes.power.addEventListener("click",()=>void this.togglePower()),i.append(n,this.nodes.power);let a=r("div","set"),s=r("div","frame drawn"),o=r("img","photo");o.alt="",o.hidden=!0;let d=r("div","screen"),l=ae("tv.webp"),c=(m)=>{let b=this.config.screen??oo;if(m&&o.getAttribute("src")!==l)o.src=l;if(!m)o.removeAttribute("src");o.hidden=!m,s.classList.toggle("drawn",!m),d.style.left=m?`${b.left}%`:"",d.style.top=m?`${b.top}%`:"",d.style.width=m?`${b.width}%`:"",d.style.height=m?`${b.height}%`:""},g=mi(l);if(g)fi(o,g),c(!0);Xe(l).then((m)=>{if(m||g)c(m)});let u=r("img","art");u.alt="",u.decoding="async",u.addEventListener("error",()=>{u.hidden=!0}),u.addEventListener("load",()=>{u.hidden=!1}),this.nodes.art=u,d.append(u),s.append(o,d),a.append(s),this.nodes.caption=r("a","caption"),this.nodes.caption.href=this.site,this.nodes.caption.target="_blank",this.nodes.caption.rel="noopener",a.append(this.nodes.caption);let p=r("div","controls");this.nodes.mute=r("button","round"),this.nodes.mute.type="button",this.nodes.mute.addEventListener("click",()=>void this.call("volume_mute",{is_volume_muted:!this.tv?.attributes.is_volume_muted}));let f=r("input","volume");f.type="range",f.min="0",f.max="100",f.setAttribute("aria-label","Lautstärke"),f.addEventListener("input",()=>{this.nodes.volumeLabel.textContent=`${f.value}%`,st(f),this.setVolume(Number(f.value))}),f.addEventListener("change",()=>this.setVolume(Number(f.value),!0)),this.nodes.volume=f,this.nodes.volumeLabel=r("span","volume-label"),this.nodes.play=r("button","round"),this.nodes.play.type="button",this.nodes.play.addEventListener("click",()=>void this.call("media_play_pause")),p.append(this.nodes.mute,f,this.nodes.volumeLabel,this.nodes.play);let h=r("select","source");h.setAttribute("aria-label","Quelle"),h.addEventListener("change",()=>{if(h.value)this.call("select_source",{source:h.value})}),this.nodes.source=h,this.nodes.apps=r("div","apps"),this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(i,a,p,this.nodes.apps,h,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance(),this.loadDaily()}async loadDaily(){let e=new Date().toISOString().slice(0,10);if(e===this.dailyDay)return;if(!this.site){this.nodes.caption.hidden=!0,this.nodes.art.hidden=!0,this.dailyDay=e;return}this.dailyDay=e,this.nodes.art.src=`${this.site}/latest.webp?d=${e}`,this.nodes.caption.textContent="Two of a Kind";try{let i=await(await fetch(`${this.site}/history.json?d=${e}`,{cache:"no-store"})).json(),n=i[i.length-1];if(n?.file)this.nodes.caption.textContent=`Two of a Kind · ${po(n.file)}`}catch{}}async call(e,t={}){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService("media_player",e,{entity_id:this.config.entity,...t})}catch(i){let n=`Der Fernseher hat nicht reagiert: ${i?.message||"bitte nochmal versuchen"}`;this.setError(n),pe(this,n)}finally{this.busy=!1,this.update()}}togglePower(){return this.call(this.tv?.state==="off"||this.tv?.state==="unavailable"?"turn_on":"turn_off")}setError(e){if(!this.nodes.error)return;y(this.nodes.error,e),this.nodes.error.hidden=!e}update(){if(!this.nodes.card||!this.data)return;this.loadDaily();let e=this.nodes,t=this.tv,i=t?.state??"unavailable",n=i!=="off"&&i!=="unavailable"&&i!=="standby",a=t?.attributes??{};y(e.name,this.config.name||"TV");let s=a.media_title||ho(a.app_name)||a.source;y(e.status,n?["An",s].filter(Boolean).join(" · "):i==="unavailable"?"Nicht verfügbar":"Aus"),e.card.classList.toggle("on",n),e.power.classList.toggle("active",n),e.power.setAttribute("aria-label",n?"TV ausschalten":"TV einschalten"),e.power.setAttribute("aria-pressed",String(n)),e.power.disabled=this.busy||!P(this.data)||i==="unavailable";let o=Math.round(Number(a.volume_level??0)*100),d=e.volume,l=this.root.activeElement===d||d.matches(":active");if(!l)d.value=String(o);y(e.volumeLabel,`${l?d.value:o}%`),d.disabled=!n||!P(this.data);let c=!!a.is_volume_muted;U(e.mute,String(c),()=>[N(c?"mdi:volume-off":"mdi:volume-high")]),e.mute.setAttribute("aria-label",c?"Ton an":"Stumm"),e.mute.disabled=!n||this.busy;let g=i==="playing";U(e.play,String(g),()=>[N(g?"mdi:pause":"mdi:play")]),e.play.setAttribute("aria-label",g?"Pause":"Abspielen"),e.play.disabled=!n||this.busy;let u=a.source_list??[],p=e.source,f=u.join("|");if(p.dataset.sig!==f){p.dataset.sig=f;let v=r("option","","Weitere Quellen");v.value="",v.disabled=!0,p.replaceChildren(v,...u.map((w)=>{let k=r("option","",w);return k.value=w,k}))}p.hidden=!u.length;let h=lo.filter(([v])=>u.includes(v)),m=new Set,b=h.filter(([,v])=>m.has(v)?!1:(m.add(v),!0)),x=b.map(([v])=>v).join("|");if(e.apps.dataset.sig!==x)e.apps.dataset.sig=x,e.apps.replaceChildren(...b.map(([v,w])=>{let k=r("button","app",w);return k.type="button",k.dataset.source=v,k.addEventListener("click",()=>void this.call("select_source",{source:v})),k}));for(let v of e.apps.querySelectorAll(".app"))v.classList.toggle("selected",v.dataset.source===a.source),v.disabled=!n||this.busy;e.apps.hidden=!b.length,Rt(this.root),p.value=a.source&&u.includes(a.source)&&!b.some(([v])=>v===a.source)?a.source:"",p.disabled=!n||this.busy}}var Za={"com.netflix.ninja":"Netflix","com.netflix.mediaclient":"Netflix","com.google.android.youtube.tv":"YouTube","com.google.android.youtube.tvkids":"YouTube Kids","com.disney.disneyplus":"Disney+","com.amazon.amazonvideo.livingroom":"Prime Video","com.spotify.tv.android":"Spotify","com.apple.atve.androidtv.appletv":"Apple TV","de.zdf.android.zdfmediathek":"ZDF","de.swr.avp.ard.tv":"ARD","com.zattoo.player":"Zattoo","tv.waipu.app.waipu":"waipu.tv","com.plexapp.android":"Plex","org.jellyfin.androidtv":"Jellyfin","com.google.android.tvlauncher":"Startseite","com.google.android.apps.tv.launcherx":"Startseite","com.dazn":"DAZN","com.wbd.stream":"Max"};function ho(e){if(!e)return"";if(Za[e])return Za[e];if(!/^[a-z][\w]*(\.[\w]+)+$/i.test(e))return e;let t=new Set(["com","de","org","net","tv","app","android","google","apps","player","mobile","atv","androidtv","leanback"]),i=e.split(".").find((n)=>!t.has(n.toLowerCase()))||e.split(".")[1]||e;return i.charAt(0).toUpperCase()+i.slice(1)}var Ja=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
button { font: inherit; cursor: pointer; }
button:disabled { cursor: default; opacity: .45; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }
[hidden] { display: none !important; }

.dishwasher.dark {
  --fg: #f3f6fc; --muted: #b0bdd0; --panel: #263951a8; --raised: #3c4c63b3; --well: #ffffff10;
  --border: #ffffff15; --active: #d8b674; --active-fg: #302717; --focus: #b7d3ff;
  --primary: #f3f6fc; --primary-fg: #192536; --warn: #ffb5a3; --track: #ffffff14; --water: #8dbcf0;
}

.dishwasher {
  height: 100%;
  display: grid;
  grid-template-rows: auto minmax(96px, 1fr) auto auto auto auto;
  gap: 14px;
  padding: 22px;
  color: var(--fg);
  background: var(--panel);
  backdrop-filter: blur(24px);
  border: 1px solid var(--border);
  border-radius: 28px;
  min-width: 0;
}

header { display: flex; align-items: center; gap: 14px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.status { margin: 4px 0 0; font-size: 13px; font-weight: 600; color: var(--fg); }
.detail { margin: 2px 0 0; font-size: 12.5px; color: var(--muted); }
.supply-warning { margin: 4px 0 0; font-size: 14px; font-weight: 600; color: var(--warning); }
.chip {
  font-size: 12px; font-weight: 600; color: var(--muted); align-self: flex-start;
  background: var(--well); border-radius: 999px; padding: 6px 11px; white-space: nowrap;
}
.chip.warn { color: var(--warn); }
.stage { display: grid; place-items: center; min-height: 0; }
.product { height: clamp(150px, 46cqi, 230px); width: auto; display: block; filter: drop-shadow(0 16px 14px rgba(0, 0, 0, .22)); }

.ring {
  --p: 0;
  width: 64px; height: 64px; flex: none; border-radius: 50%; position: relative;
  display: grid; place-items: center;
  background: conic-gradient(var(--water) calc(var(--p) * 1%), var(--track) 0);
  transition: background .6s ease;
}
.ring::after { content: ''; position: absolute; inset: 6px; border-radius: 50%; background: var(--raised); }
.ring-icon, .ring-percent { position: relative; z-index: 1; }
.ring-icon ha-icon { --mdc-icon-size: 26px; color: var(--muted); }
.ring-percent { display: none; font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums; }
.ring.show-percent .ring-icon { display: none; }
.ring.show-percent .ring-percent { display: block; }
.dishwasher[data-state="finished"] .ring-icon ha-icon { color: var(--water); }

.programs { display: flex; flex-wrap: wrap; gap: 7px; }
.program {
  border: 0; border-radius: 999px; padding: 8px 13px;
  font-size: 12.5px; font-weight: 600; color: var(--fg); background: var(--well);
  transition: background-color .2s ease, color .2s ease;
}
.program.selected { background: var(--active); color: var(--active-fg); }
.program.selected:disabled { opacity: 1; }

.options { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; background: var(--well); border-radius: 14px; padding: 4px; }
.option {
  display: inline-flex; align-items: center; justify-content: center; gap: 5px; min-width: 0;
  border: 0; border-radius: 10px; padding: 8px 6px; font-size: 12px; font-weight: 600;
  color: var(--muted); background: transparent; white-space: nowrap;
}
.option span { overflow: hidden; text-overflow: ellipsis; }
.option.selected { background: var(--raised); color: var(--fg); }

.actions { display: grid; grid-template-columns: 2fr 1fr; gap: 8px; }
.primary, .secondary {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  border: 0; border-radius: 16px; padding: 12px; font-weight: 650; font-size: 14px;
}
.primary { background: var(--primary); color: var(--primary-fg); }
.secondary { background: var(--well); color: var(--fg); }
.secondary.confirm { background: var(--warn); color: var(--primary-fg); }

.error { margin: 0; font-size: 13px; color: var(--warn); }

@container (max-width: 440px) {
  .options { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

.product-fallback { color: var(--muted); opacity: .5; }
.product-fallback ha-icon { --mdc-icon-size: 88px; }
.product[hidden], .product-fallback[hidden] { display: none; }
`;var uo={intensiv_70:"Intensiv 70°",auto_2:"Auto",eco_50:"Eco 50°",pre_rinse:"Vorspülen",quick_65:"Kurz 65°",quick_45:"Kurz 45°",machine_care:"Maschinenpflege",glas_40:"Glas 40°",night_wash:"Leise"},mo=[["extra_dry","Extra trocken","mdi:weather-sunny"],["vario_speed","Speed+","mdi:fast-forward"],["intensive_zone","Intensivzone","mdi:arrow-collapse-down"],["hygiene","Hygiene+","mdi:shield-check-outline"]],Qa={inactive:"Aus",ready:"Bereit",delayedstart:"Startet später",run:"Spült",pause:"Pausiert",actionrequired:"Braucht Hilfe",finished:"Fertig",error:"Fehler",aborting:"Bricht ab"},tn=4000;function er(e){let t=e.replace(/^.*_program_/,"");return uo[t]??t.replace(/_/g," ").replace(/^./,(i)=>i.toUpperCase())}class Ct extends HTMLElement{root=this.attachShadow({mode:"open"});config={prefix:""};data;nodes={};optionButtons=[];busy=!1;confirmStop=0;confirmTimer;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.prefix)throw Error('Bitte das Präfix der Spülmaschinen-Entitäten angeben, z. B. "dishwasher".');this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}disconnectedCallback(){if(this.confirmTimer)clearTimeout(this.confirmTimer)}getCardSize(){return 5}getGridOptions(){return{columns:12,rows:4,min_columns:6,min_rows:3}}eid(e,t){return`${e}.${this.config.prefix}_${t}`}e(e,t){return this.data?.states[this.eid(e,t)]}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.prefix)return;let e=r("style");e.textContent=Ja+ee;let t=r("article","dishwasher light");this.nodes.card=t;let i=r("header"),n=r("div","ring");n.setAttribute("role","img"),this.nodes.ring=n;let a=r("span","ring-icon");a.append(N("mdi:dishwasher")),this.nodes.percent=r("span","ring-percent"),n.append(a,this.nodes.percent);let s=r("div","titles");this.nodes.name=r("h2"),this.nodes.status=r("p","status"),this.nodes.detail=r("p","detail"),this.nodes.salt=r("p","supply-warning"),this.nodes.rinseAid=r("p","supply-warning"),this.nodes.salt.hidden=this.nodes.rinseAid.hidden=!0,s.append(this.nodes.name,this.nodes.status,this.nodes.detail,this.nodes.salt,this.nodes.rinseAid),this.nodes.door=r("span","chip");let o=r("img","product"),d=r("span","product-fallback");d.append(N("mdi:dishwasher")),ge(o,ae("dishwasher.webp"),d),o.alt="",i.append(n,s,this.nodes.door);let l=r("div","stage");l.append(o,d),this.nodes.programs=r("div","programs"),this.nodes.programs.setAttribute("role","radiogroup"),this.nodes.programs.setAttribute("aria-label","Programm");let c=r("div","options");for(let[u,p,f]of mo){let h=r("button","option");h.type="button",h.append(N(f),r("span","",p)),h.addEventListener("click",()=>{let m=this.e("switch",u)?.state==="on";this.call("switch",m?"turn_off":"turn_on",{entity_id:this.eid("switch",u)})}),this.optionButtons.push({key:u,button:h}),c.append(h)}this.nodes.options=c;let g=r("div","actions");this.nodes.start=r("button","primary"),this.nodes.start.type="button",this.nodes.start.addEventListener("click",()=>void this.start()),this.nodes.stop=r("button","secondary"),this.nodes.stop.type="button",this.nodes.stop.addEventListener("click",()=>void this.stop()),g.append(this.nodes.start,this.nodes.stop),this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(i,l,this.nodes.programs,c,g,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,i){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService(e,t,i)}catch(n){let a=`Die Spülmaschine hat nicht reagiert: ${n?.message||"bitte nochmal versuchen"}`;this.setError(a),pe(this,a)}finally{this.busy=!1,this.update()}}selected(){return this.e("select","selected_program")?.state??""}start(){let e=this.selected();if(!e||e==="unknown"){this.setError("Bitte zuerst ein Programm wählen.");return}return this.call("select","select_option",{entity_id:this.eid("select","active_program"),option:e})}stop(){if(Date.now()-this.confirmStop>tn){if(this.confirmStop=Date.now(),this.confirmTimer)clearTimeout(this.confirmTimer);this.confirmTimer=setTimeout(()=>{this.confirmStop=0,this.update()},tn),this.update();return}return this.confirmStop=0,this.call("button","press",{entity_id:this.eid("button","stop_program")})}setError(e){if(!this.nodes.error)return;y(this.nodes.error,e),this.nodes.error.hidden=!e}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=P(this.data),i=this.e("sensor","operation_state")?.state??"unavailable",n=i==="run"||i==="pause"||i==="delayedstart"||i==="aborting",a=Number(this.e("sensor","program_progress")?.state),s=Number.isFinite(a)?Math.max(0,Math.min(100,a)):n?0:i==="finished"?100:NaN,o=new Date(this.e("sensor","program_finish_time")?.state??""),d=this.e("sensor","door")?.state,l=this.e("binary_sensor","remote_start")?.state==="on",c=this.e("select","active_program")?.state;y(e.name,this.config.name||"Spülmaschine"),e.card.dataset.state=i,y(e.status,[Qa[i]??(i==="unavailable"?"Nicht verfügbar":i),n&&c&&c!=="unknown"?er(c):""].filter(Boolean).join(" · "));let g="";if(n&&!Number.isNaN(o.getTime())){let E=Math.max(0,Math.round((o.getTime()-Date.now())/60000)),L=new Intl.DateTimeFormat(this.data.locale?.language||navigator.language,{hour:"2-digit",minute:"2-digit"}).format(o);g=`noch ${E>=60?`${Math.floor(E/60)} h ${E%60} min`:`${E} min`} · fertig um ${L}`}else if(i==="finished")g="Bereit zum Ausräumen";else if(!n&&!l&&i!=="unavailable")g="Fernstart an der Spülmaschine einschalten, dann lässt sie sich hier starten";y(e.detail,g),e.detail.hidden=!g;for(let[E,L,H]of[[e.salt,["salt_nearly_empty","salt_lack","program_blocked_salt_lack"],"Salz"],[e.rinseAid,["rinse_aid_nearly_empty","rinse_aid_lack"],"Klarspüler"]]){let z=L.some((T)=>["present","confirmed"].includes(this.e("sensor",T)?.state??""))?`${H} nachfüllen`:"";y(E,z),E.hidden=!z}let u=Number.isNaN(s)?0:s;e.ring.style.setProperty("--p",String(u)),e.ring.classList.toggle("show-percent",n&&!Number.isNaN(s)),e.ring.hidden=!n&&i!=="finished",y(e.percent,`${Math.round(u)}%`),e.ring.setAttribute("aria-label",n?`${Math.round(u)}% geschafft`:Qa[i]??i),y(e.door,d==="open"?"Tür offen":d==="locked"?"Verriegelt":d==="closed"?"Tür zu":""),e.door.hidden=!e.door.textContent,e.door.classList.toggle("warn",d==="open");let p=this.e("select","selected_program"),f=p?.attributes.options??[],h=f.join("|");if(e.programs.dataset.sig!==h)e.programs.dataset.sig=h,e.programs.replaceChildren(...f.map((E)=>{let L=r("button","program",er(E));return L.type="button",L.dataset.option=E,L.setAttribute("role","radio"),L.addEventListener("click",()=>void this.call("select","select_option",{entity_id:this.eid("select","selected_program"),option:E})),L}));let m=n&&c&&c!=="unknown"?c:p?.state;for(let E of e.programs.querySelectorAll(".program")){let L=E.dataset.option===m;E.classList.toggle("selected",L),E.setAttribute("aria-checked",String(L)),E.disabled=n||this.busy||!t}e.programs.hidden=!f.length;for(let{key:E,button:L}of this.optionButtons){let H=this.e("switch",E);L.hidden=!H;let D=H?.state==="on";L.classList.toggle("selected",D),L.setAttribute("aria-pressed",String(D)),L.disabled=n||this.busy||!t||!H||H.state==="unavailable"}let b=e.start,x=n?i==="pause"?"Pausiert":"Läuft":"Start";U(b,x,()=>[N(n?"mdi:progress-clock":"mdi:play"),r("span","",x)]),b.disabled=n||this.busy||!t||!l||d==="open"||i==="unavailable";let v=Date.now()-this.confirmStop<tn,w=e.stop,k=v?"Nochmal tippen":"Stopp";U(w,k,()=>[N("mdi:stop"),r("span","",k)]),w.classList.toggle("confirm",v),w.disabled=!n||this.busy||!t}}var tr=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}
* { box-sizing: border-box; }
button { font: inherit; color: inherit; cursor: pointer; }
button:disabled { cursor: default; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }
[hidden] { display: none !important; }

.printer {
  height: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto minmax(0, 1fr) auto auto;
  gap: 16px;
  padding: 22px;
  color: var(--fg);
  border-radius: 28px;
  min-width: 0;
}

header { display: flex; align-items: flex-start; gap: 14px; }
.product[hidden] { display: none; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.status { margin: 4px 0 0; font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.detail { margin: 2px 0 0; font-size: 12.5px; color: var(--muted); }
.chip { font-size: 12px; font-weight: 600; color: var(--muted); background: var(--well); border-radius: 999px; padding: 6px 11px; white-space: nowrap; }
.chip.warn { color: var(--warn); }

/* Body: stage over the details; side by side once the card is wide (the overview strip). */
.body { display: grid; gap: 16px; min-height: 0; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto auto; align-content: start; }
.side { display: grid; gap: 14px; align-content: start; min-width: 0; }

.stage {
  -webkit-appearance: none; appearance: none; border: 0; padding: 0;
  position: relative; display: block; height: clamp(170px, 46cqi, 250px); overflow: hidden;
  border-radius: 20px; background: transparent;
}
.stage:disabled { cursor: default; }
.view { position: absolute; inset: 0; width: 100%; height: 100%; }
.view { object-fit: contain; padding: 10px; filter: drop-shadow(0 12px 16px rgba(0, 0, 0, .22)); }
.stage.camera { background: #0d0d0f; box-shadow: inset 0 0 0 1px var(--rim-low); }
.stage.camera .view { object-fit: cover; padding: 0; filter: none; }
.product { height: 84px; margin: -8px 0; width: auto; display: block; flex: none; object-fit: contain; filter: drop-shadow(0 16px 14px rgba(0, 0, 0, .22)); }
.badge {
  position: absolute; top: 10px; left: 10px; font-size: 11.5px; font-weight: 700; letter-spacing: .02em;
  padding: 4px 9px; border-radius: 999px; color: #fff; background: rgba(0, 0, 0, .45);
  -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
}
.stage.camera .badge::before { content: ''; display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: #ff453a; margin-right: 6px; vertical-align: 1px; }

.progress { display: grid; gap: 8px; }
.meta { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.pct { font-size: 30px; font-weight: 300; letter-spacing: -.04em; line-height: 1; font-variant-numeric: tabular-nums; }
.layers { font-size: 12.5px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; }
.bar { height: 10px; border-radius: 999px; background: var(--track); overflow: hidden; }
.fill { height: 100%; border-radius: 999px; background: var(--active); box-shadow: 0 0 12px -2px var(--glow); transition: width .6s cubic-bezier(.16, 1, .3, 1); }
.printer[data-state="finish"] .fill { background: #30d158; box-shadow: none; }

.temps { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.temp { display: grid; gap: 4px; padding: 10px 12px; border-radius: 16px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.temp-label { display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; color: var(--muted); }
.temp-label ha-icon { --mdc-icon-size: 15px; }
.temp-reading { display: flex; align-items: baseline; gap: 6px; font-variant-numeric: tabular-nums; }
.temp-value { font-size: 18px; font-weight: 650; letter-spacing: -.02em; }
.temp-target { font-size: 12.5px; font-weight: 600; color: var(--muted); }
.temp.heating .temp-value { color: #f08c00; }

.ams { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
.slot { display: grid; justify-items: start; gap: 6px; padding: 10px; border-radius: 16px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); min-width: 0; }
.swatch {
  width: 24px; height: 24px; border-radius: 50%;
  background: var(--c, transparent);
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .18), inset 0 2px 3px rgba(255, 255, 255, .5), 0 3px 6px -2px rgba(0, 0, 0, .3);
}
.slot.empty .swatch { box-shadow: none; border: 1.5px dashed var(--muted); opacity: .6; }
.slot-name { font-size: 12.5px; font-weight: 650; max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.slot-meta { font-size: 12px; font-weight: 600; color: var(--muted); }
.slot.empty .slot-name { color: var(--muted); }
.slot.active { box-shadow: inset 0 0 0 2px var(--active); }

.actions { display: flex; gap: 18px; }
.action { display: grid; justify-items: center; gap: 6px; }
.round {
  -webkit-appearance: none; appearance: none; border: 0;
  width: 52px; height: 52px; display: grid; place-items: center; border-radius: 50%;
  background: var(--well); color: var(--fg); box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
  transition: background-color .25s ease, color .25s ease, box-shadow .35s ease;
}
.round ha-icon { --mdc-icon-size: 22px; }
.round:disabled { opacity: .45; }
@media (hover: hover) { .round:hover:not(:disabled) { background: var(--well-hover); } }
.round.lit { background: var(--active); color: var(--active-fg); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .55), 0 8px 20px -8px var(--glow); }
.round.confirm { background: #ff453a; color: #fff; }
.action-label { font-size: 12px; font-weight: 600; color: var(--muted); }

.error { margin: 0; font-size: 13px; color: var(--warn); }

/* Wide (the overview strip): stage on the left, details on the right, actions under them. */
@container (min-width: 760px) {
  .printer { grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: auto auto auto; }
  .printer > header { grid-column: 1; }
  .printer > .actions { grid-column: 2; grid-row: 1; align-self: start; gap: 14px; }
  .printer > .body, .printer > .error { grid-column: 1 / -1; }
  .round { width: 44px; height: 44px; }
  .body { grid-template-columns: minmax(220px, 300px) minmax(0, 1fr); grid-template-rows: none; align-items: stretch; }
  .side { grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); grid-template-rows: auto auto; column-gap: 20px; align-content: center; }
  .progress { grid-column: 1 / -1; }
  .stage { height: 200px; }
}
@container (max-width: 380px) {
  .ams { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

`;var bo={running:"Druckt",pause:"Pausiert",finish:"Fertig",failed:"Fehlgeschlagen",idle:"Ruht",prepare:"Bereitet vor",slicing:"Slicen",init:"Startet",offline:"Offline",unknown:"Unbekannt"},vo=new Set(["running","pause","prepare","slicing","init"]),nn=4000,xo=1e4;function an(e){return e.replace(/_/g," ").replace(/^./,(t)=>t.toUpperCase())}function yo(e){return e&&/^#[0-9a-f]{6}/i.test(e)&&!/^#[0-9a-f]{6}00$/i.test(e)?e.slice(0,7):""}class Tt extends HTMLElement{root=this.attachShadow({mode:"open"});config={prefix:""};data;nodes={};busy=!1;confirmStop=0;confirmTimer;cameraTimer;showModel=!1;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.prefix)throw Error('Bitte das Präfix der Drucker-Entitäten angeben, z. B. "p1s_01p00a3b0800406".');this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update(),this.cameraTimer=setInterval(()=>this.refreshCamera(),xo)}disconnectedCallback(){if(this.confirmTimer)clearTimeout(this.confirmTimer);if(this.cameraTimer)clearInterval(this.cameraTimer)}getCardSize(){return 5}getGridOptions(){return{columns:12,rows:4,min_columns:6,min_rows:3}}eid(e,t){return`${e}.${this.config.prefix}_${t}`}e(e,t){return this.data?.states[this.eid(e,t)]}st(e){return this.e("sensor",e)?.state}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.prefix)return;let e=r("style");e.textContent=tr+ee;let t=r("article","printer light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2"),this.nodes.status=r("p","status"),this.nodes.detail=r("p","detail"),n.append(this.nodes.name,this.nodes.status,this.nodes.detail),this.nodes.chip=r("span","chip");let a=r("img","product");a.alt="",ge(a,ae("printer.webp")),i.append(n,this.nodes.chip,a);let s=r("button","stage");s.type="button",s.addEventListener("click",()=>{this.showModel=!this.showModel,this.update()}),this.nodes.stage=s,this.nodes.view=r("img","view"),this.nodes.view.alt="",this.nodes.badge=r("span","badge"),s.append(this.nodes.view,this.nodes.badge);let o=r("div","progress"),d=r("div","bar");this.nodes.fill=r("div","fill"),d.append(this.nodes.fill);let l=r("div","meta");this.nodes.pct=r("span","pct"),this.nodes.layers=r("span","layers"),l.append(this.nodes.pct,this.nodes.layers),o.append(l,d),this.nodes.progress=o;let c=r("div","temps");for(let[h,m,b]of[["nozzle","Düse","mdi:printer-3d-nozzle-heat-outline"],["bed","Druckbett","mdi:radiator"]]){let x=r("div","temp"),v=r("span","temp-label");v.append(N(b),r("span","",m)),this.nodes[`${h}Value`]=r("span","temp-value"),this.nodes[`${h}Target`]=r("span","temp-target");let w=r("span","temp-reading");w.append(this.nodes[`${h}Value`],this.nodes[`${h}Target`]),x.append(v,w),c.append(x)}this.nodes.ams=r("div","ams"),this.nodes.ams.setAttribute("aria-label","Filament");let g=r("div","actions"),u=(h,m,b,x)=>{let v=r("button",`round ${h}`);v.type="button",v.setAttribute("aria-label",b),v.title=b,v.append(N(m)),v.addEventListener("click",x);let w=r("div","action");return w.append(v,r("span","action-label",b)),g.append(w),v};this.nodes.light=u("light-btn","mdi:lightbulb-outline","Licht",()=>{let h=this.e("light","chamber_light")?.state==="on";this.call("light",h?"turn_off":"turn_on",{entity_id:this.eid("light","chamber_light")})}),this.nodes.camera=u("camera-btn","mdi:cctv","Kamera",()=>K(this,this.eid("camera","camera"))),this.nodes.pause=u("pause-btn","mdi:pause","Pause",()=>{let h=this.st("print_status")==="pause";this.call("button","press",{entity_id:this.eid("button",h?"resume_printing":"pause_printing")})}),this.nodes.stop=u("stop-btn","mdi:stop","Stopp",()=>void this.stop()),this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0;let p=r("div","body"),f=r("div","side");f.append(o,c,this.nodes.ams),p.append(s,f),t.append(i,p,g,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,i){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService(e,t,i)}catch(n){let a=`Der Drucker hat nicht reagiert: ${n?.message||"bitte nochmal versuchen"}`;this.setError(a),pe(this,a)}finally{this.busy=!1,this.update()}}stop(){if(Date.now()-this.confirmStop>nn){if(this.confirmStop=Date.now(),this.confirmTimer)clearTimeout(this.confirmTimer);this.confirmTimer=setTimeout(()=>{this.confirmStop=0,this.update()},nn),this.update();return}return this.confirmStop=0,this.call("button","press",{entity_id:this.eid("button","stop_printing")})}setError(e){if(!this.nodes.error)return;y(this.nodes.error,e),this.nodes.error.hidden=!e}refreshCamera(){let e=this.nodes.view;if(!e||e.dataset.kind!=="camera"||document.hidden)return;let t=this.e("camera","camera")?.attributes.entity_picture;if(t)e.src=`${t}${t.includes("?")?"&":"?"}t=${Date.now()}`}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=P(this.data),i=this.st("print_status")??"unavailable",n=this.e("binary_sensor","online")?.state!=="off"&&i!=="offline"&&i!=="unavailable",a=vo.has(i),s=this.st("current_stage")??"idle",o=this.st("task_name"),d=!!o&&!["unknown","unavailable",""].includes(o),l=Math.max(0,Math.min(100,Number(this.st("print_progress"))||0)),c=Number(this.st("current_layer")),g=Number(this.st("total_layer_count")),u=new Date(this.st("end_time")??""),p=Number(this.st("remaining_time")),f=this.data.locale?.language||navigator.language;e.card.dataset.state=i,y(e.name,this.config.name||this.st("printer_name")||"Drucker");let h=bo[i]??an(i);y(e.status,[n?h:"Offline",d&&i!=="idle"?o:""].filter(Boolean).join(" · "));let m="";if(a&&i!=="pause"){let O=Number.isFinite(p)?Math.round(p*60):NaN,W=!Number.isNaN(u.getTime())?new Intl.DateTimeFormat(f,{hour:"2-digit",minute:"2-digit"}).format(u):"";if(i==="running"&&Number.isFinite(O)&&O>0)m=`noch ${O>=60?`${Math.floor(O/60)} h ${O%60} min`:`${O} min`}${W?` · fertig um ${W}`:""}`;else if(s!=="idle")m=an(s)}else if(i==="pause")m=s.startsWith("paused_")?an(s.replace(/^paused_/,"")):"Pausiert";else if(i==="finish"&&!Number.isNaN(u.getTime()))m=`Fertig um ${new Intl.DateTimeFormat(f,{hour:"2-digit",minute:"2-digit"}).format(u)}`;else if(i==="finish")m="Bereit für den nächsten Druck";else if(n)m="Bereit zum Drucken";y(e.detail,m),e.detail.hidden=!m;let b=this.e("binary_sensor","hms_errors")?.state==="on"||this.e("binary_sensor","print_error")?.state==="on";y(e.chip,b?"Braucht Hilfe":n?"":"Offline"),e.chip.hidden=!e.chip.textContent,e.chip.classList.toggle("warn",b);let x=this.e("camera","camera"),v=this.e("image","cover_image"),w=a&&!!x&&x.state!=="unavailable"&&!this.showModel,k=d?v?.attributes.entity_picture:void 0,E=w?x?.attributes.entity_picture:k,L=e.view,H=w?"camera":"model";if(E){if(L.dataset.kind!==H||H==="model"&&L.dataset.src!==E)L.dataset.kind=H,L.dataset.src=E,L.src=H==="camera"?`${E}${E.includes("?")?"&":"?"}t=${Date.now()}`:E}else L.removeAttribute("src"),delete L.dataset.kind,delete L.dataset.src;L.hidden=!E,e.stage.classList.toggle("camera",w),e.stage.hidden=!E,y(e.badge,w?"Live":E&&a?"Modell":""),e.badge.hidden=!e.badge.textContent,e.stage.setAttribute("aria-label",w?"Kamera. Antippen zeigt das Modell":"Modellvorschau"),e.stage.disabled=!a;let D=a||i==="finish";e.progress.hidden=!D,e.fill.style.width=`${i==="finish"?100:l}%`,y(e.pct,`${Math.round(i==="finish"?100:l)}%`),y(e.layers,Number.isFinite(c)&&Number.isFinite(g)&&g>0?`Schicht ${c} von ${g}`:"");for(let O of["nozzle","bed"]){let W=Number(this.st(`${O}_temperature`)),Y=Number(this.st(`${O}_target_temperature`));y(e[`${O}Value`],Number.isFinite(W)?`${Math.round(W)}°`:"–"),y(e[`${O}Target`],Number.isFinite(Y)&&Y>0?`→ ${Math.round(Y)}°`:""),e[`${O}Value`].parentElement.parentElement.classList.toggle("heating",Number.isFinite(Y)&&Y>0)}let z=[1,2,3,4].map((O)=>this.e("sensor",`ams_1_tray_${O}`)).filter(Boolean),T=this.e("sensor","externalspool_external_spool"),M=z.length?z:T?[T]:[],B=M.map((O)=>`${O.state}|${O.attributes.color}|${O.attributes.active}|${O.attributes.remain}`).join(";");if(e.ams.dataset.sig!==B)e.ams.dataset.sig=B,e.ams.replaceChildren(...M.map((O,W)=>{let Y=O.attributes,Z=Y.empty===!0||O.state==="Empty",j=r("div",`slot${Z?" empty":""}${Y.active?" active":""}`),Q=r("span","swatch"),de=yo(Y.color);if(de)Q.style.setProperty("--c",de);let me=Z?"Leer":String(Y.name||O.state).replace(/^Bambu\s+/,""),le=Number(Y.remain);return j.append(Q,r("span","slot-name",me),r("span","slot-meta",Z?`Slot ${Y.slot??W+1}`:le>=0?`${le}%`:String(Y.type||""))),j.title=Z?`Slot ${Y.slot??W+1}: leer`:`${Y.name||O.state}${le>=0?`, noch ${le}%`:""}`,j}));e.ams.hidden=!M.length;let C=this.e("light","chamber_light");e.light.parentElement.hidden=!C,e.light.classList.toggle("lit",C?.state==="on"),e.light.setAttribute("aria-pressed",String(C?.state==="on")),e.light.disabled=!t||this.busy||!C||C.state==="unavailable",e.camera.parentElement.hidden=!x;let _=!!this.e("button","pause_printing")||!!this.e("button","resume_printing");e.pause.parentElement.hidden=!_||!a;let R=i==="pause";U(e.pause,String(R),()=>[N(R?"mdi:play":"mdi:pause")]),y(e.pause.parentElement.querySelector(".action-label"),R?"Weiter":"Pause"),e.pause.disabled=!t||this.busy;let A=Date.now()-this.confirmStop<nn;e.stop.parentElement.hidden=!this.e("button","stop_printing")||!a,e.stop.classList.toggle("confirm",A),y(e.stop.parentElement.querySelector(".action-label"),A?"Nochmal tippen":"Stopp"),e.stop.disabled=!t||this.busy}}function ir(e,t){let i=Number(t);if(t===void 0||t===""||!Number.isFinite(i))return"–";if(e==="ping")return i>=60000?"–":String(Math.round(i));return i>=100?String(Math.round(i)):i.toFixed(1)}var nr=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}
* { box-sizing: border-box; }
button { font: inherit; color: inherit; cursor: pointer; -webkit-appearance: none; appearance: none; border: 0; background: none; padding: 0; text-align: left; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }
[hidden] { display: none !important; }

.network { height: 100%; display: grid; grid-template-rows: auto auto 1fr; align-content: start; gap: 12px; padding: 22px; color: var(--fg); border-radius: 28px; min-width: 0; }

header { display: flex; align-items: flex-start; gap: 14px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.status { display: inline-flex; align-items: center; gap: 7px; margin-top: 4px; font-size: 13px; font-weight: 600; border-radius: 8px; }
.glyph { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: var(--well); color: var(--muted); box-shadow: inset 0 0 0 1px var(--rim-low); }
.glyph ha-icon { --mdc-icon-size: 22px; }

.dot { width: 8px; height: 8px; border-radius: 50%; flex: none; background: var(--muted); opacity: .5; }
.network[data-internet="up"] .status .dot { background: #30d158; opacity: 1; box-shadow: 0 0 0 3px rgba(48, 209, 88, .18); }
.network[data-internet="down"] .status .dot { background: #ff453a; opacity: 1; box-shadow: 0 0 0 3px rgba(255, 69, 58, .2); }
.network[data-internet="down"] .status { color: #ff453a; }

.speeds { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.reading { display: grid; gap: 2px; padding: 8px 12px; border-radius: 16px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); min-width: 0; }
.reading-label { display: flex; align-items: center; gap: 5px; font-size: 12px; font-weight: 600; color: var(--muted); }
.reading-label ha-icon { --mdc-icon-size: 15px; }
.reading-line { display: flex; align-items: baseline; gap: 4px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.reading-value { font-size: 20px; font-weight: 600; letter-spacing: -.03em; }
.reading-unit { font-size: 12px; font-weight: 600; color: var(--muted); }
.caption-row { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin: 6px 2px 0; }
.caption { font-size: 12px; font-weight: 600; color: var(--muted); }
.link { font-size: 12px; font-weight: 650; color: var(--fg); padding: 2px 4px; border-radius: 6px; }
.link:disabled { color: var(--muted); cursor: default; }
@media (hover: hover) { .link:hover:not(:disabled) { text-decoration: underline; } }

.dns { display: flex; align-items: center; gap: 10px; padding: 8px 10px 8px 8px; border-radius: 16px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.dns-icon { width: 34px; height: 34px; flex: none; border-radius: 50%; display: grid; place-items: center; background: rgba(48, 209, 88, .16); color: #1f9d48; }
.dns.off .dns-icon { background: var(--well); color: var(--muted); }
.dns-text { display: grid; flex: 1; min-width: 0; }
.dns-title { font-size: 14px; font-weight: 650; }
.dns-sub { font-size: 12px; font-weight: 500; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pill { flex: none; font-size: 12px; font-weight: 650; padding: 7px 11px; border-radius: 999px; background: var(--raised, rgba(255,255,255,.7)); box-shadow: inset 0 0 0 1px var(--rim-low); white-space: nowrap; }
.pill:disabled { opacity: .5; }
.toggle { flex: none; width: 44px; height: 26px; border-radius: 999px; padding: 3px; background: var(--track); transition: background-color .25s ease; }
.toggle .knob { display: block; width: 20px; height: 20px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, .3); transition: transform .25s cubic-bezier(.2, .8, .2, 1); }
.toggle.on { background: #30d158; }
.toggle.on .knob { transform: translateX(18px); }
.toggle:disabled { opacity: .5; }

.section-head { display: flex; justify-content: space-between; align-items: baseline; font-size: 13px; font-weight: 650; margin: 0 2px 6px; }
.muted { color: var(--muted); font-weight: 600; font-size: 12px; }
.devices { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
.device { display: flex; align-items: center; gap: 10px; padding: 6px 10px; min-width: 0; border-radius: 14px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.device-icon { width: 30px; height: 30px; flex: none; border-radius: 50%; display: grid; place-items: center; background: var(--well); color: var(--muted); }
.device.on .device-icon { color: var(--fg); }
.device-text { display: grid; min-width: 0; flex: 1; }
.device-name { font-size: 14px; font-weight: 650; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.device-sub { font-size: 12px; font-weight: 500; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.device.on .dot { background: #30d158; opacity: 1; }
.device.warn .device-sub { color: var(--warn); }

/* Wide (a full-width strip): speed on the left, devices on the right. */
@container (min-width: 760px) {
  .network { grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); grid-template-rows: auto auto 1fr; column-gap: 28px; }
  header { grid-column: 1 / -1; }
  .speed { align-self: start; }
  .dns { grid-column: 1; grid-row: 3; align-self: start; }
  .tailscale { grid-column: 2; grid-row: 2 / span 2; }
}
@container (max-width: 360px) { .devices { grid-template-columns: minmax(0, 1fr); } }
`;var ko=300000,_o=14;function So(e){let t=Math.round(e/60000);if(t<60)return`vor ${t} min`;let i=Math.round(t/60);if(i<48)return`vor ${i} Std.`;return`vor ${Math.round(i/24)} Tagen`}class $t extends HTMLElement{root=this.attachShadow({mode:"open"});config={};data;nodes={};rows=[];tick;testing=0;busy=!1;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){this.config={...e},this.nodes={},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update(),this.tick=setInterval(()=>this.update(),60000)}disconnectedCallback(){if(this.tick)clearInterval(this.tick)}getCardSize(){return 4}getGridOptions(){return{columns:6,rows:4,min_columns:4,min_rows:3}}s(e){return e?this.data?.states[e]:void 0}pingBase(){return this.config.ping?.replace(/^binary_sensor\./,"")??""}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card)return;let e=r("style");e.textContent=nr+ee;let t=r("article","network light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2");let a=r("button","status");a.type="button",a.addEventListener("click",()=>K(this,this.config.ping??"")),this.nodes.dot=r("span","dot"),this.nodes.statusText=r("span"),a.append(this.nodes.dot,this.nodes.statusText),this.nodes.status=a,n.append(this.nodes.name,a);let s=r("span","glyph");s.append(N("mdi:router-wireless")),i.append(n,s);let o=r("section","speed"),d=r("div","speeds");for(let[m,b,x,v]of[["download","Download","mdi:arrow-down","Mb/s"],["upload","Upload","mdi:arrow-up","Mb/s"],["ping","Ping","mdi:timer-outline","ms"]]){let w=r("button","reading");w.type="button",w.addEventListener("click",()=>K(this,`sensor.${this.config.speedtest}_${m}`));let k=r("span","reading-label");k.append(N(x),r("span","",b)),this.nodes[`${m}Value`]=r("span","reading-value");let E=r("span","reading-line");E.append(this.nodes[`${m}Value`],r("span","reading-unit",v)),w.append(k,E),d.append(w)}let l=r("div","caption-row");this.nodes.speedWhen=r("span","caption"),this.nodes.run=r("button","link"),this.nodes.run.type="button",this.nodes.run.textContent="Test starten",this.nodes.run.addEventListener("click",()=>void this.runTest()),l.append(this.nodes.speedWhen,this.nodes.run),o.append(d,l),this.nodes.speed=o;let c=r("section","dns"),g=r("span","dns-icon");g.append(N("mdi:shield-check-outline"));let u=r("div","dns-text");this.nodes.dnsTitle=r("span","dns-title"),this.nodes.dnsSub=r("span","dns-sub"),u.append(this.nodes.dnsTitle,this.nodes.dnsSub),this.nodes.pause=r("button","pill"),this.nodes.pause.type="button",this.nodes.pause.textContent="5 min pausieren",this.nodes.pause.addEventListener("click",()=>void this.call("button","press",{entity_id:`button.${this.config.dns}_disable_ad_blocking_for_5_minutes`})),this.nodes.toggle=r("button","toggle"),this.nodes.toggle.type="button",this.nodes.toggle.setAttribute("role","switch"),this.nodes.toggle.setAttribute("aria-label","Werbeblocker"),this.nodes.toggle.append(r("span","knob")),this.nodes.toggle.addEventListener("click",()=>{let m=this.s(`switch.${this.config.dns}_enable_ad_blocking`)?.state==="on";this.call("switch",m?"turn_off":"turn_on",{entity_id:`switch.${this.config.dns}_enable_ad_blocking`})}),c.append(g,u,this.nodes.pause,this.nodes.toggle),this.nodes.dns=c;let p=r("section","tailscale"),f=r("div","section-head");f.append(r("span","","Tailscale")),this.nodes.tsSummary=r("span","muted"),f.append(this.nodes.tsSummary);let h=r("ul","devices");this.rows=(this.config.devices??[]).map((m)=>{let b=r("li","device"),x=r("span","device-icon");x.append(N(m.icon||"mdi:devices"));let v=r("span","device-text"),w=r("span","device-sub");v.append(r("span","device-name",m.name||m.prefix),w);let k=r("span","dot");return b.append(x,v,k),h.append(b),{device:m,row:b,sub:w,dot:k}}),p.append(f,h),this.nodes.tailscale=p,t.append(i,o,c,p),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,i){if(this.busy||!this.data)return;this.busy=!0,this.update();try{await this.data.callService(e,t,i)}catch{}finally{this.busy=!1,this.update()}}async runTest(){if(!this.data||this.testing)return;this.testing=Date.now(),this.update();try{await this.data.callService("homeassistant","update_entity",{entity_id:`sensor.${this.config.speedtest}_download`})}catch{}setTimeout(()=>{this.testing=0,this.update()},60000)}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=this.data.locale?.language||navigator.language;y(e.name,this.config.name||"Netzwerk");let i=this.s(this.config.ping),n=this.pingBase(),a=Number(this.s(`sensor.${n}_round_trip_time_average`)?.state),s=Number(this.s(`sensor.${n}_packet_loss`)?.state),o=i?.state==="on",d=!!i&&!["unavailable","unknown"].includes(i.state);e.status.hidden=!i,e.card.dataset.internet=d?o?"up":"down":"unknown",y(e.statusText,!d?"Prüfe…":o?["Online",Number.isFinite(a)?`${Math.round(a)} ms`:"",Number.isFinite(s)&&s>0?`${Math.round(s)}% Verlust`:""].filter(Boolean).join(" · "):"Internet weg");let l=this.config.speedtest,c=this.s(l?`sensor.${l}_download`:void 0);e.speed.hidden=!c;let g=0;for(let m of["download","upload","ping"]){let b=this.s(`sensor.${l}_${m}`);y(e[`${m}Value`],ir(m,b?.state));let x=new Date(b?.last_changed??"").getTime();if(Number.isFinite(x))g=Math.max(g,x)}if(this.testing&&g>this.testing)this.testing=0;y(e.run,this.testing?"Teste…":"Test starten"),e.run.disabled=!!this.testing,y(e.speedWhen,g?`Speedtest · ${new Intl.DateTimeFormat(t,{hour:"2-digit",minute:"2-digit"}).format(new Date(g))}`:"Speedtest · wartet auf den ersten Lauf");let u=this.config.dns,p=this.s(u?`switch.${u}_enable_ad_blocking`:void 0);if(e.dns.hidden=!p,p){let m=p.state==="on",b=Number(this.s(`sensor.${u}_total_queries`)?.state),x=Number(this.s(`sensor.${u}_blocked_queries`)?.state),v=new Intl.NumberFormat(t);y(e.dnsTitle,m?"Werbeblocker an":p.state==="off"?"Werbeblocker pausiert":"Werbeblocker"),y(e.dnsSub,Number.isFinite(x)&&Number.isFinite(b)&&b>0?`${v.format(x)} blockiert in 24 h · ${Math.round(x/b*100)}%`:"Technitium"),e.dns.classList.toggle("off",!m),e.toggle.classList.toggle("on",m),e.toggle.setAttribute("aria-checked",String(m)),e.toggle.disabled=this.busy||p.state==="unavailable",e.pause.hidden=!m||!this.s(`button.${u}_disable_ad_blocking_for_5_minutes`),e.pause.disabled=this.busy}let f=0,h=0;for(let m of this.rows){let b=this.s(`sensor.${m.device.prefix}_last_seen`);if(m.row.hidden=!b,!b)continue;h++;let x=new Date(b.state).getTime(),v=!Number.isFinite(x),w=!v&&Date.now()-x<ko;if(w)f++;let k=new Date(this.s(`sensor.${m.device.prefix}_expires`)?.state??"").getTime(),E=this.s(`binary_sensor.${m.device.prefix}_key_expiry_disabled`)?.state==="on",L=Number.isFinite(k)?Math.ceil((k-Date.now())/86400000):NaN,H=this.s(`binary_sensor.${m.device.prefix}_client`)?.state==="on",D=v?"Nicht verfügbar":w?m.device.role||"Online":`Zuletzt gesehen ${So(Date.now()-x)}`,z=!1;if(!E&&Number.isFinite(L)&&L<=0)D="Schlüssel abgelaufen",z=!0;else if(!E&&Number.isFinite(L)&&L<=_o)D+=` · Schlüssel läuft in ${L} ${L===1?"Tag":"Tagen"} ab`,z=!0;else if(H&&w)D="Update verfügbar";y(m.sub,D),m.row.classList.toggle("on",w),m.row.classList.toggle("warn",z),m.dot.title=w?"Online":"Offline"}e.tailscale.hidden=!h,y(e.tsSummary,h?`${f} von ${h} online`:"")}}var Eo=[["heat","Heizen","mdi:fire"],["cool","Kühlen","mdi:snowflake"],["auto","Auto","mdi:thermostat-auto"]],tt=(e)=>!!e&&e!=="unknown"&&e!=="unavailable",re=(e)=>e!==null&&e!==void 0&&e!==""&&Number.isFinite(Number(e))?Number(e):void 0;function sr(e,t){let i=Array.isArray(e?.attributes.hvac_modes)?e.attributes.hvac_modes:[];if(t==="auto")return i.includes("auto")?"auto":i.includes("heat_cool")?"heat_cool":void 0;return i.includes(t)?t:void 0}function Lo(e){return e==="heat_cool"?"auto":e}function oe(e){return e===void 0?"—":`${Math.round(e*10)/10}°`.replace(".",",")}function ar(e,t,i){let n=re(e?.attributes.target_temp_step),a=n&&n>0?n:0.5,s=re(e?.attributes.min_temp)??7,o=re(e?.attributes.max_temp)??35;return Math.min(o,Math.max(s,Math.round((t+i*a)/a)*a))}function it(e,t){if(!t.heating)return;let i=e?.states[t.heating]?.state;if(!tt(i))return;if(i==="on"||i==="heating")return!0;if(i==="off"||i==="idle")return!1;let n=re(i);return n===void 0?void 0:n>20}function rn(e,t){if(!tt(e?.state))return"Nicht verfügbar";if(e.state==="off")return"Aus";let i=e.attributes.hvac_action??(t===void 0?void 0:t?"heating":"idle"),n=re(e.attributes.temperature),a=i==="heating"?"Heizt":i==="cooling"?"Kühlt":i==="idle"?"Ruht":i==="drying"?"Trocknet":i==="fan"?"Lüfter":{heat:"Heizen",cool:"Kühlen",auto:"Auto",heat_cool:"Auto",dry:"Trocknen",fan_only:"Lüfter"}[e.state]||e.state;return n!==void 0&&i!=="idle"?`${a} auf ${oe(n)}`:a}function Mo(e){let t=re(e?.attributes.temperature),i=re(e?.attributes.target_temp_low),n=re(e?.attributes.target_temp_high);if(i!==void 0&&n!==void 0&&(e?.state==="heat_cool"||t===void 0))return{target_temp_low:i,target_temp_high:n};if(t!==void 0)return{temperature:t}}function rr(e,t){if(!e)return!1;return"temperature"in t?"temperature"in e&&e.temperature===t.temperature:("target_temp_low"in e)&&e.target_temp_low===t.target_temp_low&&e.target_temp_high===t.target_temp_high}class sn{hass;refresh;error;edits=new Map;lastMode=new Map;constructor(e,t,i){this.hass=e;this.refresh=t;this.error=i}target(e){let t=this.hass()?.states[e],i=Mo(t),n=this.edits.get(e);if(n&&n.mode===t?.state&&Date.now()<n.until){if(n.timer!==void 0||!rr(i,n.value))return n.value;this.edits.delete(e)}return i}nudge(e,t,i){let n=this.hass()?.states[e];if(!n||!P(this.hass())||!tt(n.state)||n.state==="off")return;let a=this.target(e),s;if(a&&"temperature"in a&&t==="temperature")s={temperature:ar(n,a.temperature,i)};else if(a&&"target_temp_low"in a&&t!=="temperature"){let o=ar(n,a[t],i);s=t==="target_temp_low"?{...a,target_temp_low:Math.min(o,a.target_temp_high)}:{...a,target_temp_high:Math.max(o,a.target_temp_low)}}else return;this.schedule(e,n,a,s)}set(e,t){let i=this.hass()?.states[e];if(!i||!P(this.hass())||!tt(i.state)||i.state==="off")return;let n=this.target(e);if(!n||!("temperature"in n))return;let a=re(i.attributes.target_temp_step),s=a&&a>0?a:0.5,o=re(i.attributes.min_temp)??7,d=re(i.attributes.max_temp)??35,l={temperature:Math.round(Math.min(d,Math.max(o,Math.round(t/s)*s))*100)/100};this.schedule(e,i,n,l,250)}schedule(e,t,i,n,a=700){if(rr(i,n))return;this.cancel(e);let s={mode:t.state,value:n,until:Date.now()+5000};this.edits.set(e,s),s.timer=setTimeout(()=>{if(s.timer=void 0,s.until=Date.now()+5000,this.hass()?.states[e]?.state!==s.mode){this.edits.delete(e);return}this.call(e,"set_temperature",s.value,s)},a),this.refresh()}powerAction(e){if(!e||!tt(e.state))return;let t=e.attributes.hvac_modes||[],i=re(e.attributes.supported_features);if(e.state==="off"){if(i===void 0||i&256)return{service:"turn_on"};let n=this.lastMode.get(e.entity_id),a=n&&t.includes(n)?n:t.find((s)=>s!=="off");if(a)return{service:"set_hvac_mode",data:{hvac_mode:a}}}else{if(this.lastMode.set(e.entity_id,e.state),i===void 0||i&128)return{service:"turn_off"};if(t.includes("off"))return{service:"set_hvac_mode",data:{hvac_mode:"off"}}}}power(e){let t=this.powerAction(this.hass()?.states[e]);if(t)this.cancel(e),this.call(e,t.service,t.data)}mode(e,t){let i=sr(this.hass()?.states[e],t);if(i)this.cancel(e),this.call(e,"set_hvac_mode",{hvac_mode:i})}setMode(e,t){if(!(this.hass()?.states[e]?.attributes.hvac_modes||[]).includes(t)||this.hass()?.states[e]?.state===t)return;this.cancel(e),this.call(e,"set_hvac_mode",{hvac_mode:t})}preset(e,t){if(!(this.hass()?.states[e]?.attributes.preset_modes||[]).includes(t))return;this.call(e,"set_preset_mode",{preset_mode:t})}async number(e,t){let i=this.hass();if(!i||!P(i))return;try{await i.callService(e.split(".")[0],"set_value",{entity_id:e,value:t})}catch{this.error("Der Wert ließ sich nicht setzen. Bitte nochmal versuchen.")}this.refresh()}cancel(e){clearTimeout(this.edits.get(e)?.timer),this.edits.delete(e)}async call(e,t,i={},n){let a=this.hass();if(!a||!P(a)){if(n&&this.edits.get(e)===n)this.cancel(e);return}try{await a.callService("climate",t,{entity_id:e,...i})}catch{if(n&&this.edits.get(e)===n)this.cancel(e);this.error("Das Thermostat hat nicht reagiert. Bitte nochmal versuchen.")}this.refresh()}}class on{controls;element=r("section","climate-section");tiles=[];constructor(e,t,i){this.controls=t;let n=r("div","section-heading");n.append(r("h2","",i.title));let a=r("div","lights-grid climate-grid");this.element.append(n,a);for(let s of e){let{entity:o,name:d}=s,l=r("article","light-tile climate-tile");l.dataset.entity=o,l.dataset.name=d,l.classList.toggle("left-out",i.hidden.has(o));let c=r("div","tile-top"),g=X(`${d} einschalten`,s.icon||"mdi:radiator",()=>t.power(o),"power-toggle"),u=r("div","device-state");c.append(g,u);let p=r("button","device-name",d);p.addEventListener("click",()=>K(this.element,o));let f=i.roomName(s.room),h=r("div","climate-now"),m=r("span","climate-now-text"),b=r("span","climate-heat");b.hidden=!0,h.append(m,b);let x=r("div","climate-modes");x.setAttribute("role","group"),x.setAttribute("aria-label",`${d} Modus`);let v=Eo.map(([k,E,L])=>{let H=X(E,L,()=>t.mode(o,k),"climate-mode");return x.append(H),{mode:k,button:H}}),w=[this.stepper(s,"temperature","temperature"),this.stepper(s,"target_temp_low","Heizziel","Heizen auf"),this.stepper(s,"target_temp_high","Kühlziel","Kühlen auf")];if(l.append(c,p),f&&f.trim().toLowerCase()!==(s.name||"").trim().toLowerCase())l.append(r("div","climate-room",f));l.append(h,x,...w.map((k)=>k.element)),a.append(l),this.tiles.push({config:s,element:l,toggle:g,state:u,now:h,nowText:m,heat:b,modes:v,targets:w})}}stepper(e,t,i,n){let a=r("div","climate-target"),s=X(`${e.name} ${i} senken`,"mdi:minus",()=>this.controls.nudge(e.entity,t,-1),"climate-step"),o=X(`${e.name} ${i} erhöhen`,"mdi:plus",()=>this.controls.nudge(e.entity,t,1),"climate-step"),d=r("div","climate-target-readout");if(n)d.append(r("span","climate-target-label",n));let l=r("span","climate-target-value");return l.setAttribute("aria-live","polite"),d.append(l),a.append(s,d,o),{field:t,element:a,value:l,down:s,up:o}}set data(e){for(let t of this.tiles){let i=e.states[t.config.entity],n=P(e)&&tt(i?.state),a=n&&i?.state!=="off",s=Lo(i?.state);t.element.classList.toggle("on",a);for(let c of["heat","cool","auto"])t.element.classList.toggle(`mode-${c}`,a&&s===c);let o=a?it(e,t.config):void 0;t.element.classList.toggle("heating",o===!0),y(t.state,rn(i,o));let d=re(i?.attributes.current_temperature);y(t.nowText,d===void 0?"":`${oe(d)} jetzt`+Co(e,t.config)),y(t.heat,o===void 0?"":o?"heizt gerade":"heizt nicht"),t.heat.hidden=o===void 0,t.heat.classList.toggle("on",o===!0),t.now.hidden=d===void 0&&o===void 0,t.toggle.disabled=!n||!this.controls.powerAction(i),t.toggle.setAttribute("aria-pressed",String(a)),t.toggle.setAttribute("aria-label",`${t.config.name} ${a?"aus":"ein"}schalten`),t.toggle.title=t.toggle.getAttribute("aria-label");for(let c of t.modes){c.button.hidden=!sr(i,c.mode);let g=a&&s===c.mode;c.button.classList.toggle("selected",g),c.button.setAttribute("aria-pressed",String(g)),c.button.disabled=!n}t.modes[0].button.parentElement.hidden=t.modes.every((c)=>c.button.hidden);let l=this.controls.target(t.config.entity);for(let c of t.targets){let g=l?.[c.field];y(c.value,oe(g)),c.element.hidden=g===void 0,c.down.disabled=c.up.disabled=!a||g===void 0}}}}function At(e,t,i,n){let a=i?.[t],s=a?re(e?.states[a]?.state):void 0;if(s!==void 0)return s;for(let o of n||[])if(o.room===t){let d=re(e?.states[o.entity]?.attributes.current_temperature);if(d!==void 0)return d}return}function Co(e,t){let i=Array.isArray(t.valve)?t.valve:t.valve?[t.valve]:[],n=i.map((o)=>re(e.states[o]?.state)).filter((o)=>o!==void 0),a="";if(n.length)a+=` · Ventil ${Math.round(n.reduce((o,d)=>o+d,0)/n.length)} %`;else{let o=i.map((d)=>Me(e.states[d])).find(Boolean);if(o)a+=` · ⚠ ${o}`}let s=t.humidity?re(e.states[t.humidity]?.state):re(e.states[t.entity]?.attributes.current_humidity);if(s!==void 0)a+=` · ${Math.round(s)} % Luftf.`;return a}var or=`:host { display: block; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
* { box-sizing: border-box; }
button, input, select { font: inherit; color: inherit; }
button { cursor: pointer; }
button:disabled, input:disabled { cursor: default; opacity: .42; }
ha-icon { --mdc-icon-size: 22px; }
button:focus-visible, input:focus-visible, select:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
[hidden] { display: none !important; }

/* ---------- Page and backdrop ---------- */
.home {
  position: relative;
  isolation: isolate;
  min-height: calc(100dvh - 56px);
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 28px;
  padding: 28px 32px 28px 22px;
  color: var(--fg);
  --ha-card-border-width: 0;
}
.backdrop { position: absolute; inset: 0; z-index: -1; background: #8d8a86; }
.backdrop-view { position: sticky; top: 0; height: min(100dvh, 100%); overflow: hidden; }
.backdrop-view > * { position: absolute; inset: 0; opacity: 0; }
.home.bd-sky .bd-sky-layer, .home.bd-stone .bd-stone-layer, .home.bd-coffee .bd-coffee-layer, .home.bd-onyx .bd-onyx-layer { opacity: 1; }
.bd-onyx-layer { background: linear-gradient(180deg, #0b0c10, #050608); }
.swatch-onyx { background: radial-gradient(70% 70% at 30% 25%, rgba(231, 200, 139, .6), transparent 60%), linear-gradient(160deg, #1d1f24, #050608); }
.bd-sky-layer {
  background:
    radial-gradient(58% 64% at 12% 14%, var(--c1) 0%, transparent 70%),
    radial-gradient(52% 60% at 88% 10%, var(--c2) 0%, transparent 70%),
    radial-gradient(64% 70% at 84% 92%, var(--c3) 0%, transparent 72%),
    radial-gradient(56% 60% at 8% 96%, var(--c4) 0%, transparent 70%),
    var(--c0);
}
.bd-stone-layer { background: radial-gradient(90% 70% at 30% 0%, #f4f1ec 0%, transparent 60%), radial-gradient(80% 80% at 100% 100%, #a39d94 0%, transparent 70%), linear-gradient(160deg, #dcd7cf, #b9b3aa); }
.dark .bd-stone-layer { background: radial-gradient(90% 70% at 30% 0%, #4d443d 0%, transparent 60%), radial-gradient(80% 80% at 100% 100%, #110d0b 0%, transparent 70%), linear-gradient(160deg, #2e2824, #191512); }
/* Coffee: latte by day, espresso with a crema glow by night. */
.bd-coffee-layer { background: radial-gradient(75% 60% at 18% 0%, #fbf1e4 0%, transparent 62%), radial-gradient(60% 55% at 92% 100%, #b98a62 0%, transparent 70%), linear-gradient(165deg, #e6d3bc, #c9a585); }
.dark .bd-coffee-layer { background: radial-gradient(70% 55% at 20% 0%, rgba(201, 142, 84, .42) 0%, transparent 62%), radial-gradient(65% 60% at 95% 100%, #4a2a1b 0%, transparent 70%), radial-gradient(50% 45% at 70% 35%, rgba(120, 70, 40, .35) 0%, transparent 70%), linear-gradient(165deg, #2d1e16, #130c08); }
.scrim { opacity: 1 !important; background: linear-gradient(180deg, rgba(250, 248, 244, .34) 0%, rgba(250, 248, 244, .08) 34%, rgba(250, 248, 244, 0) 100%); }
.dark .scrim { background: linear-gradient(180deg, rgba(14, 9, 6, .5) 0%, rgba(14, 9, 6, .28) 40%, rgba(14, 9, 6, .38) 100%); }

/* ---------- Shared glass for shell elements (same recipe as glass.css) ---------- */
.rail, .dock, .media-card, .rooms-card, .light-tile, .glance, .empty-room, .weather-compact, .thermo, .klima-tile {
  position: relative;
  isolation: isolate;
  background: var(--glass);
  -webkit-backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  border: 0;
  box-shadow:
    inset 0 0 0 1px var(--rim-low),
    inset calc(var(--sx, 0) * 2.5px) calc(var(--sy, 1) * 2.5px) 2px -1px var(--bevel-hi),
    inset calc(var(--sx, 0) * -3px) calc(var(--sy, 1) * -3px) 6px -2px var(--bevel-lo),
    inset 0 0 26px var(--thick),
    calc(var(--sx, 0) * 4px) calc(var(--sy, 1) * 4px + 3px) 8px -2px var(--contact),
    calc(var(--sx, 0) * 16px) calc(var(--sy, 1) * 16px + 12px) 26px -10px var(--contact),
    calc(var(--sx, 0) * 34px) calc(var(--sy, 1) * 34px + 30px) 70px -20px var(--drop);
}
.rail::before, .dock::before, .media-card::before, .rooms-card::before, .light-tile::before, .glance::before, .empty-room::before, .weather-compact::before, .thermo::before, .klima-tile::before {
  content: ''; position: absolute; inset: 0; border-radius: inherit; padding: 1.6px; pointer-events: none; z-index: 3;
  background: conic-gradient(from calc(var(--ang, 315deg) - 90deg),
    var(--rim-low) 0deg, var(--rim) 62deg, var(--rim) 118deg, var(--rim-low) 175deg,
    transparent 215deg, var(--rim-low) 290deg, var(--rim-soft) 330deg, var(--rim-low) 360deg);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude;
}
.rail::after, .dock::after, .media-card::after, .rooms-card::after, .light-tile::after, .glance::after, .empty-room::after, .weather-compact::after, .thermo::after, .klima-tile::after {
  content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 0;
  background: radial-gradient(360px circle at var(--px, 20%) var(--py, -30%), var(--spec) 0%, transparent 60%), linear-gradient(180deg, var(--sheen) 0%, transparent 34%);
  mix-blend-mode: normal;
}
.rail > *, .dock > *, .media-card > *, .rooms-card > *, .light-tile > *, .glance > *, .empty-room > *, .weather-compact > *, .thermo > *, .klima-tile > * { position: relative; z-index: 1; }

/* Depth: panels are slabs that lean toward the pointer and sink when pressed. */
.tiltable { transform: translateZ(0) scale(var(--press, 1)); }
.tiltable.pressed { --press: .978; }
.dock, .rail { box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 0 22px var(--thick), calc(var(--sx, 0) * 4px) calc(var(--sy, 1) * 4px + 3px) 8px -2px var(--contact), calc(var(--sx, 0) * 30px) calc(var(--sy, 1) * 30px + 26px) 60px -16px var(--drop); }

/* ---------- Rail (appearance + backdrop) ---------- */
.rail { position: sticky; top: 24px; align-self: start; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 9px; border-radius: 999px; }
.rail-divider { width: 22px; height: 1px; background: var(--rim-low); margin: 2px 0; }
.theme-button {
  width: 44px; height: 44px; border-radius: 50%; border: 0; display: grid; place-items: center;
  background: var(--well); box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
}
@media (hover: hover) { .theme-button:hover { background: var(--well-hover); } }
.swatch {
  width: 34px; height: 34px; border-radius: 50%; border: 0; padding: 0; background-size: cover; background-position: center;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .45), 0 2px 6px rgba(0, 0, 0, .18);
}
.swatch.selected { box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .5), 0 0 0 2.5px var(--glass-strong), 0 0 0 4.5px var(--fg); }
.swatch-sky { background: radial-gradient(70% 70% at 20% 20%, #9be7ff, transparent 70%), radial-gradient(70% 70% at 90% 90%, #ff8fb1, transparent 70%), #7b5cff; }
.swatch-stone { background: linear-gradient(160deg, #e7e3dc, #a8a299); }
.dark .swatch-stone { background: linear-gradient(160deg, #5a514a, #1f1a16); }
.swatch-coffee { background: radial-gradient(70% 70% at 30% 20%, #fbf1e4, transparent 70%), linear-gradient(160deg, #d8bfa2, #a87d58); }
.dark .swatch-coffee { background: radial-gradient(70% 70% at 30% 20%, rgba(214, 156, 96, .8), transparent 70%), linear-gradient(160deg, #4a2f20, #160d09); }

/* ---------- Main and header ---------- */
main { min-width: 0; width: 100%; max-width: 1480px; display: flex; flex-direction: column; container-type: inline-size; }
.page-header { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin: 4px 4px 26px; }
.date { font-size: 15px; font-weight: 600; color: var(--muted); margin-bottom: 6px; }
h1 { font-size: 40px; font-weight: 700; letter-spacing: -.035em; line-height: 1.05; margin: 0; text-wrap: balance; }
.summary { color: var(--muted); font-size: 15px; margin-top: 8px; }
/* Messwert-Leiste unter der Begrüßung: kurze Instrumente, antippen öffnet den Sensor. */
.telemetry { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
.tm { display: inline-flex; align-items: center; gap: 8px; min-width: 0; padding: 8px 14px 8px 11px; border-radius: 999px; background: var(--well, rgba(127, 127, 127, .12)); box-shadow: inset 0 0 0 1px var(--rim-soft, transparent); color: var(--fg); font: inherit; text-align: left; border: 0; transition: transform .15s ease, box-shadow .3s ease; }
button.tm { cursor: pointer; }
button.tm:active { transform: scale(.97); }
.tm ha-icon { --mdc-icon-size: 16px; color: var(--muted); flex: none; }
.tm-k { font-size: 10.5px; font-weight: 650; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); white-space: nowrap; }
.tm-v { font-size: 14.5px; font-weight: 650; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tm.wide .tm-v { max-width: 300px; }
.tm.live ha-icon { color: #ffb340; }
.tm.live::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor; color: #30b864; margin-right: -2px; animation: tm-pulse 2s ease-in-out infinite; flex: none; }
@keyframes tm-pulse { 50% { opacity: .35; } }
@media (prefers-reduced-motion: reduce) { .tm.live::before { animation: none; } }

.header-right { display: flex; align-items: flex-end; gap: 14px; }
.clock { font-size: 64px; line-height: .9; font-weight: 300; letter-spacing: -.045em; font-variant-numeric: tabular-nums; margin-right: 4px; }
.weather-compact {
  display: grid; grid-template-columns: auto auto; align-items: center; gap: 0 8px; text-align: left;
  padding: 10px 16px 10px 12px; border-radius: 22px; color: var(--fg);
}
@media (hover: hover) { .weather-compact:hover:not(:disabled) { background: var(--glass-strong); } }
.weather-compact ha-icon { --mdc-icon-size: 26px; color: var(--active); filter: drop-shadow(0 2px 6px var(--glow)); }
.weather-temperature { font-size: 22px; font-weight: 600; letter-spacing: -.03em; white-space: nowrap; font-variant-numeric: tabular-nums; }
.weather-description { grid-column: 1 / -1; color: var(--muted); font-size: 12px; margin-top: 2px; white-space: nowrap; }

/* ---------- Bento ---------- */
.bento { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 20px; align-items: stretch; }
.bento > * { grid-column: span 4; min-width: 0; }
/* With a saved order (or while customising), later cards fill gaps the reordering leaves. */
.bento[data-ordered] { grid-auto-flow: dense; }
.bento > .lights-section, .bento > .glances, .bento > .empty-room { grid-column: 1 / -1; }
flatwhite-coffee-card, .media-card { min-height: 380px; }
/* Overview composition: weather wide beside the rooms; listening, coffee and TV; lights; dishwasher, car, vacuum. */
.bento > flatwhite-weather-card { order: 1; grid-column: span 8; }
.bento > flatwhite-weather-card.full { grid-column: 1 / -1; }
.bento > .rooms-card { order: 2; }
.bento > .media-card { order: 3; } .bento > flatwhite-coffee-card { order: 4; } .bento > flatwhite-tv-card { order: 5; }
.bento > .lights-section { order: 6; }
.bento > flatwhite-dishwasher-card { order: 7; } .bento > flatwhite-tesla-card { order: 8; } .bento > flatwhite-vacuum-card { order: 9; }
.bento > flatwhite-camera-card { order: 10; grid-column: 1 / -1; }
.bento > flatwhite-energy-card { order: 10; grid-column: 1 / -1; }
.bento > flatwhite-door-card { order: 3; } .bento > flatwhite-boiler-card { order: 7; } .bento > flatwhite-appliances-card { order: 8; } .bento > flatwhite-controls-card { order: 9; } .bento > flatwhite-balance-card { order: 7; } .bento > flatwhite-embed-card { order: 6; }
.bento > .glances { order: 11; }
/* The printer is a fourth appliance. With four, the appliance row is four across on a wide screen and
 * two-by-two otherwise (dishwasher + car, vacuum + printer), so no card is ever left alone on a row. */
.bento > flatwhite-printer-card { order: 9; }
.bento:not(.room-page):has(> flatwhite-printer-card) > :is(flatwhite-dishwasher-card, flatwhite-tesla-card, flatwhite-vacuum-card, flatwhite-printer-card) { grid-column: span 6; }
@container (min-width: 1360px) { .bento:not(.room-page):has(> flatwhite-printer-card) > :is(flatwhite-dishwasher-card, flatwhite-tesla-card, flatwhite-vacuum-card, flatwhite-printer-card) { grid-column: span 3; } }
.bento.room-page > flatwhite-printer-card { grid-column: span 6; }
/* Network: beside the lights on the overview, spanning from the Lights heading to the bottom of the tiles
 * (the tiles stretch to meet it); a full-width strip when the overview drops to two columns. */
.bento > flatwhite-network-card { order: 6; }
.bento:not(.room-page):has(> flatwhite-network-card) > .lights-section { grid-column: span 8; display: flex; flex-direction: column; }
.bento:not(.room-page):has(> flatwhite-network-card) > .lights-section > .lights-grid { flex: 1; grid-auto-rows: 1fr; }
@container (max-width: 1060px) {
  .bento:not(.room-page):has(> flatwhite-network-card) > .lights-section { grid-column: 1 / -1; }
  .bento:not(.room-page) > flatwhite-network-card { grid-column: 1 / -1; }
}
.bento.room-page > * { grid-column: span 6; }
.bento.room-page > .lights-section, .bento.room-page > .glances, .bento.room-page > .empty-room, .bento.room-page > :only-child { grid-column: 1 / -1; }
.bento.room-page > .lights-section { order: 9; }
/* Auf Raumseiten nimmt eine breite Zusatzkarte die ganze Zeile. */
.bento.room-page > .wide { grid-column: 1 / -1; }
/* Übersicht mit nur einem Licht: Kachel in normaler Größe (so breit wie eine Heizungs-Kachel) statt quer über die ganze Seite. */
.bento:not(.room-page) > .lights-section:has(.lights-grid > .light-tile:only-child) > .lights-grid { grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); }

/* ---------- Listening ---------- */
.media-card { border-radius: 34px; padding: 24px; display: flex; flex-direction: column; min-width: 0; }
.media-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
h2 { font-size: 20px; letter-spacing: -.022em; font-weight: 650; margin: 0; }
/* legacy select kept for reference */
.media-selector {
  max-width: 170px; border: 0; color: var(--fg); background: var(--well); font-size: 13px; font-weight: 600;
  padding: 8px 12px; border-radius: 999px; text-overflow: ellipsis; box-shadow: inset 0 0 0 1px var(--rim-low);
}
.media-selector option { background: #fff; color: #12161d; }
.media-display { display: flex; align-items: center; gap: 18px; margin: 26px 0 20px; min-width: 0; }
.album { flex: 0 0 96px; height: 96px; display: grid; place-items: center; background: var(--well); border-radius: 22px; overflow: hidden; box-shadow: 0 14px 28px -14px var(--drop), inset 0 0 0 1px var(--rim-low); }
.album img { width: 100%; height: 100%; object-fit: cover; }
.album-fallback { color: var(--muted); display: grid; place-items: center; }
.album-fallback ha-icon { --mdc-icon-size: 38px; }
.track { min-width: 0; }
.track-title { font-size: 21px; letter-spacing: -.025em; font-weight: 650; line-height: 1.22; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.track-artist { color: var(--muted); font-size: 14px; margin-top: 6px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.transport { display: flex; align-items: center; justify-content: center; gap: 22px; margin: auto 0 18px; }
.transport .icon-button { width: 48px; height: 48px; border-radius: 50%; border: 0; background: transparent; display: grid; place-items: center; }
@media (hover: hover) { .transport .icon-button:hover:not(:disabled) { background: var(--well); } }
.transport ha-icon { --mdc-icon-size: 28px; }
.play-button {
  width: 64px; height: 64px; border-radius: 50%; border: 0; display: grid; place-items: center;
  background: var(--raised); color: var(--fg);
  box-shadow: inset 0 1px 0 var(--rim), inset 0 0 0 1px var(--rim-low), 0 12px 26px -12px var(--drop);
}
.play-button ha-icon { --mdc-icon-size: 30px; }
.volume { display: flex; align-items: center; gap: 12px; color: var(--muted); }
.volume input { flex: 1; min-width: 0; --h: 10px; }
.volume-value { font-size: 12px; font-weight: 600; min-width: 34px; text-align: right; font-variant-numeric: tabular-nums; }
.open-player { align-self: center; margin-top: 14px; font-size: 12px; font-weight: 600; border: 0; background: none; color: var(--muted); padding: 6px 10px; border-radius: 999px; }
@media (hover: hover) { .open-player:hover { background: var(--well); color: var(--fg); } }

/* ---------- Lights ---------- */
.lights-section { margin-top: 6px; }
.section-heading { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; margin: 0 6px 14px; }
.section-heading h2 { font-size: 22px; }
.section-heading > span { font-size: 14px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; }
.lights-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(176px, 1fr)); gap: 16px; }
.light-tile { border-radius: 30px; padding: 16px; min-height: 172px; display: flex; flex-direction: column; overflow: hidden; }
.tile-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; margin-bottom: 14px; }
.power-toggle {
  width: 50px; height: 50px; border-radius: 50%; border: 0; display: grid; place-items: center; color: var(--fg);
  background: var(--well); box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
}
.power-toggle ha-icon { --mdc-icon-size: 24px; }
.power-toggle .tile-photo { width: 34px; height: 34px; object-fit: contain; filter: drop-shadow(0 3px 4px rgba(0, 0, 0, .18)); }
.power-toggle .tile-photo[hidden], .power-toggle ha-icon[hidden] { display: none; }
@media (hover: hover) { .power-toggle:hover:not(:disabled) { background: var(--well-hover); } }
.device-state { font-size: 13px; font-weight: 600; color: var(--muted); padding-top: 6px; font-variant-numeric: tabular-nums; }
.device-name { color: var(--fg); font-size: 16px; line-height: 1.22; font-weight: 650; letter-spacing: -.018em; text-align: left; border: 0; background: transparent; padding: 0; }
@media (hover: hover) { .device-name:hover { text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; } }
.brightness { display: flex; align-items: center; margin-top: auto; padding-top: 14px; min-width: 0; }
.brightness input { width: 100%; min-width: 0; --fill: var(--track); }
.level { display: none; }
.plug-caption { font-size: 12px; color: var(--muted); padding-top: 14px; margin-top: auto; }
.light-tile.on { background: linear-gradient(165deg, rgba(255, 200, 120, .5) 0%, rgba(255, 200, 120, .12) 58%, transparent 100%), var(--glass-strong); }
.dark .light-tile.on { background: linear-gradient(165deg, rgba(255, 178, 80, .34) 0%, rgba(255, 178, 80, .08) 58%, transparent 100%), var(--glass-strong); }
.light-tile.on .power-toggle { background: var(--active); color: var(--active-fg); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .6), 0 0 0 1px rgba(255, 255, 255, .2), 0 10px 26px -6px var(--glow); }
.light-tile.on .brightness input { --fill: var(--active); }
.light-tile.on {
  box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 0 22px var(--thick),
    calc(var(--sx, 0) * 3px) calc(var(--sy, 1) * 3px + 2px) 6px -2px var(--contact),
    0 22px 60px -16px var(--glow), 0 6px 22px -10px var(--glow);
}
.light-tile.on::after {
  background: radial-gradient(160px circle at 41px 41px, rgba(255, 196, 110, .9), transparent 70%), radial-gradient(360px circle at var(--px, 20%) var(--py, -30%), var(--spec) 0%, transparent 60%);
}
.light-tile.on .device-state { color: var(--fg); }

/* ---------- Climate: the light tile, with modes and a target ---------- */
.bento > .climate-section { order: 7; grid-column: 1 / -1; }
.bento.room-page > .climate-section { order: 9; grid-column: 1 / -1; }
/* Nur ein Thermostat im Raum: die Kachel teilt sich die Zeile mit einer anderen Karte statt allein quer zu liegen. */
@container (min-width: 681px) {
  .bento.room-page > .climate-section:not(:only-child):has(.climate-grid > .climate-tile:only-child),
  .bento.room-page > .lights-section:not(:only-child):has(.lights-grid > .light-tile:only-child) { grid-column: span 6; }
}
.climate-grid { grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
.climate-tile { gap: 0; }
.climate-room, .climate-now { font-size: 12px; font-weight: 600; color: var(--muted); padding-top: 3px; font-variant-numeric: tabular-nums; }
/* "heizt gerade" hinter der Luftfeuchte: Punkt + Text, orange und pulsierend, solange geheizt wird. */
.climate-heat { white-space: nowrap; }
.climate-heat::before { content: ' · '; }
.climate-now-text:empty + .climate-heat::before { content: none; }
.climate-heat.on { color: #ff7a1a; }
.dark .climate-heat.on { color: #ff9a5c; }
.climate-heat.on::after { content: ''; display: inline-block; width: 7px; height: 7px; margin-left: 5px; border-radius: 50%; background: currentColor; vertical-align: 1px; animation: climate-heat-pulse 1.6s ease-in-out infinite; }
@keyframes climate-heat-pulse { 50% { opacity: .35; } }
@media (prefers-reduced-motion: reduce) { .climate-heat.on::after { animation: none; } }
.climate-modes { display: flex; gap: 4px; padding: 4px; margin-top: 14px; border-radius: 999px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.climate-mode { flex: 1; min-width: 0; height: 34px; border: 0; border-radius: 999px; display: grid; place-items: center; color: var(--muted); background: transparent; }
.climate-mode ha-icon { --mdc-icon-size: 18px; }
.climate-mode.selected { color: var(--active-fg); background: var(--active); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .5), 0 6px 16px -8px var(--glow); }
@media (hover: hover) { .climate-mode:hover:not(:disabled):not(.selected) { background: var(--well-hover); color: var(--fg); } }
.climate-target { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: auto; padding-top: 14px; }
.climate-step { width: 40px; height: 40px; border-radius: 50%; border: 0; display: grid; place-items: center; color: var(--fg); background: var(--well); box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low); }
.climate-step:disabled, .climate-mode:disabled { opacity: .45; }
.climate-target-readout { display: grid; justify-items: center; }
.climate-target-label { font-size: 11px; color: var(--muted); }
.climate-target-value { font-size: 28px; font-weight: 650; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
/* Warm while heating, cool blue while cooling; Auto keeps the light tile's amber. */
.climate-tile.on.mode-cool { --active: #0a84ff; --active-fg: #fff; --glow: rgba(10, 132, 255, .45); background: linear-gradient(165deg, rgba(100, 180, 255, .45) 0%, rgba(100, 180, 255, .1) 58%, transparent 100%), var(--glass-strong); }
.dark .climate-tile.on.mode-cool { background: linear-gradient(165deg, rgba(64, 156, 255, .32) 0%, rgba(64, 156, 255, .08) 58%, transparent 100%), var(--glass-strong); }
.climate-tile.on.mode-cool::after { background: radial-gradient(160px circle at 41px 41px, rgba(110, 185, 255, .85), transparent 70%), radial-gradient(360px circle at var(--px, 20%) var(--py, -30%), var(--spec) 0%, transparent 60%); }
.climate-tile.on.mode-heat { --active: #ff7a1a; --active-fg: #fff; --glow: rgba(255, 122, 26, .45); }

/* ---------- Glances, empty, errors ---------- */
.glances { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
.glance { display: flex; align-items: center; gap: 12px; text-align: left; color: var(--fg); padding: 16px 18px; border-radius: 26px; min-width: 0; }
.glance-icon { color: var(--muted); }
.glance-name { font-size: 12px; color: var(--muted); display: block; }
.glance-state { font-size: 15px; font-weight: 650; margin-top: 3px; }
.glance-detail { margin-left: auto; font-size: 12px; color: var(--muted); max-width: 35%; overflow-wrap: anywhere; }
.empty-room { padding: 72px 20px; text-align: center; color: var(--muted); border-radius: 34px; }
.empty-room ha-icon { --mdc-icon-size: 44px; margin-bottom: 16px; }
.empty-room h2 { color: var(--fg); }
.empty-room p { font-size: 15px; }
.service-error { margin-top: 18px; padding: 14px 18px; border-radius: 20px; background: #a3321f; color: #fff; font-size: 14px; font-weight: 600; }

/* ---------- Room dock ---------- */
.dock {
  position: sticky; bottom: 28px; z-index: 5; align-self: center; margin-top: 30px;
  display: flex; gap: 4px; padding: 6px; border-radius: 999px; max-width: 100%; overflow-x: auto; scrollbar-width: none;
}
/* Short pages (a room with one or two cards): the page column fills the screen and the dock sits at its foot,
 * so it stays at the bottom everywhere instead of riding up under the last card. */
main { align-self: stretch; }
main > .dock { margin-top: auto; }
main > :has(+ .dock) { margin-bottom: 30px; }
/* The dock floats over scrolling content: denser frost so cards passing underneath don't show as dark patches behind the names. */
.dock { background: var(--glass-strong); -webkit-backdrop-filter: blur(40px) saturate(160%); backdrop-filter: blur(40px) saturate(160%); }
.dock::-webkit-scrollbar { display: none; }
.nav-item {
  -webkit-appearance: none; appearance: none; box-shadow: none; -webkit-tap-highlight-color: transparent;
  flex-shrink: 0; border: 0; background: transparent; color: var(--fg); min-height: 44px; padding: 0 18px;
  border-radius: 999px; display: inline-flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 600; letter-spacing: -.01em; white-space: nowrap;
}
@media (hover: hover) { .nav-item:hover:not(.active) { background: var(--well); } }
.nav-item.active { background: transparent; }
.dock > .dock-pill {
  position: absolute; z-index: 0; top: 6px; height: 44px; left: 0; width: 0; border-radius: 999px; pointer-events: none;
  background: var(--raised);
  box-shadow: inset 0 1px 0 var(--rim), inset 0 0 0 1px var(--rim-low), inset 0 -6px 12px -8px rgba(255, 255, 255, .5), 0 8px 18px -8px var(--drop), 0 1px 3px var(--contact);
}
.dock > .nav-item { z-index: 1; }
.room-count {
  min-width: 18px; height: 18px; border-radius: 999px; padding: 0 5px; display: inline-grid; place-items: center;
  font-size: 11px; font-weight: 700; background: var(--active); color: var(--active-fg); font-variant-numeric: tabular-nums;
}
.room-count:empty { display: none; }

/* ---------- Customise mode ---------- */
.customise-bar {
  position: sticky; top: 12px; z-index: 20; display: flex; align-items: center; gap: 10px; margin: 0 4px 22px; padding: 7px 7px 7px 20px; border-radius: 999px;
  background: var(--glass-strong); -webkit-backdrop-filter: blur(40px) saturate(160%); backdrop-filter: blur(40px) saturate(160%);
  box-shadow: inset 0 0 0 1px var(--rim-low), 0 18px 40px -18px var(--drop);
}
.customise-title { font-size: 16px; font-weight: 700; }
.customise-status { flex: 1; min-width: 0; font-size: 14px; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.customise-status.error { color: var(--danger); font-weight: 600; white-space: normal; }
.customise-action { min-height: 40px; padding: 0 18px; border: 0; border-radius: 999px; font-size: 15px; font-weight: 600; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.customise-action.primary { background: var(--primary); color: var(--primary-fg); box-shadow: none; }
/* Cancel with edits made: the bar asks "Discard changes?" with Keep editing / Discard. */
.customise-status.confirm { color: var(--fg); font-weight: 600; }
.customise-action.danger { background: var(--danger); color: #fff; box-shadow: none; }
@media (hover: hover) { .customise-action:hover:not(:disabled) { filter: brightness(1.06); } }
.customise-scrim { position: fixed; inset: 0; z-index: 40; display: grid; place-items: center; padding: 16px; background: rgba(0, 0, 0, .35); }
.customise-sheet {
  width: min(560px, 100%); max-height: calc(100dvh - 32px); overflow: auto; padding: 22px; border-radius: 28px; color: var(--fg);
  background: var(--glass-strong); -webkit-backdrop-filter: blur(40px) saturate(160%); backdrop-filter: blur(40px) saturate(160%);
  box-shadow: inset 0 0 0 1px var(--rim-low), 0 30px 80px -20px var(--drop);
}
.customise-sheet h2 { margin: 0 0 8px; font-size: 20px; }
.customise-sheet p { margin: 0 0 14px; color: var(--muted); font-size: 15px; line-height: 1.4; }
.customise-yaml { margin: 0 0 16px; padding: 14px 16px; border-radius: 16px; background: var(--well); font: 13px/1.5 ui-monospace, SFMono-Regular, Menlo, monospace; white-space: pre; overflow: auto; max-height: 40dvh; user-select: text; }
.customise-sheet-actions { display: flex; justify-content: flex-end; gap: 10px; }
/* Room sheet: name, icon, shown or hidden. */
.customise-field { display: grid; gap: 6px; margin: 0 0 16px; font-size: 14px; font-weight: 600; color: var(--muted); }
.customise-field input { min-height: 44px; padding: 0 14px; border: 0; border-radius: 14px; background: var(--well); color: var(--fg); font: inherit; font-size: 16px; font-weight: 500; box-shadow: inset 0 0 0 1px var(--rim-low); }
.customise-field input:user-invalid { box-shadow: inset 0 0 0 2px var(--danger); }
.customise-field small { font-size: 13px; font-weight: 500; }
.customise-field ha-icon-picker { display: block; }
.customise-check { display: flex; align-items: center; gap: 10px; margin: 0 0 20px; font-size: 15px; font-weight: 600; }
.customise-check input { width: 20px; height: 20px; margin: 0; accent-color: var(--primary); }
.room-position-actions { display: flex; gap: 10px; }
.room-position-actions .customise-action { flex: 1; color: var(--fg); }
.room-position-actions .customise-action:disabled { opacity: .4; }

/* Room bar while customising: every room, hidden ones faded. A tap opens the sheet; a mouse drags straight away,
 * a finger holds first (so a swipe still scrolls the bar) and the pill lifts when the drag arms. */
.dock.editing { -webkit-user-select: none; user-select: none; }
.room-edit { flex-shrink: 0; display: inline-flex; align-items: center; min-height: 44px; padding-right: 4px; border-radius: 999px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.room-edit.fixed { padding: 0 18px; background: transparent; box-shadow: none; font-size: 14px; font-weight: 600; color: var(--muted); white-space: nowrap; }
.room-edit-open {
  -webkit-appearance: none; appearance: none; -webkit-tap-highlight-color: transparent; border: 0; background: transparent; color: var(--fg); cursor: grab;
  min-height: 44px; padding: 0 4px 0 16px; border-radius: 999px; display: inline-flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 600; letter-spacing: -.01em; white-space: nowrap;
}
.room-edit-open ha-icon, .room-eye ha-icon { --mdc-icon-size: 18px; }
.room-eye { -webkit-appearance: none; appearance: none; border: 0; width: 36px; height: 36px; padding: 0; border-radius: 999px; display: grid; place-items: center; background: transparent; color: var(--muted); }
@media (hover: hover) { .room-eye:hover { background: var(--well-hover); } }
/* Hidden: the name and icon fade and the pill loses its fill; the eye stays clear so it can be shown again. */
.room-edit.hidden-room { background: transparent; }
.room-edit.hidden-room .room-edit-open { opacity: .4; }
.room-edit.dragging { z-index: 3; cursor: grabbing; scale: 1.06; background: var(--raised); box-shadow: inset 0 1px 0 var(--rim), inset 0 0 0 1px var(--rim-low), 0 10px 24px -8px var(--drop); }
@media (prefers-reduced-motion: no-preference) { .room-edit { transition: scale .2s cubic-bezier(.2, .8, .2, 1); } }
.room-edit.dragging .room-edit-open { cursor: grabbing; }
/* Where the dragged room will land. */
.room-edit[data-drop]::after { content: ''; position: absolute; top: 8px; bottom: 8px; width: 3px; border-radius: 2px; background: var(--focus); }
.room-edit[data-drop="before"]::after { left: -3.5px; }
.room-edit[data-drop="after"]::after { right: -3.5px; }

/* Cards while customising: the edit chrome lives in a layer over \`main\` (the cards are inert). Each card gets an
 * outline with a bar (grip, name, Move earlier / later, eye) and appliances a Show in room menu; the whole outline
 * drags. Hidden cards and left-out lights and speakers fade; their eyes stay clear so they can be brought back. */
.home[data-customising] main { position: relative; }
.edit-layer { position: absolute; inset: 0; z-index: 4; pointer-events: none; -webkit-user-select: none; user-select: none; }
.card-edit, .entity-edit { position: absolute; box-sizing: border-box; }
.card-edit { pointer-events: auto; cursor: grab; border-radius: 30px; box-shadow: inset 0 0 0 2px var(--focus); display: flex; flex-direction: column; align-items: stretch; gap: 8px; padding: 8px; }
.card-edit-bar, .card-room { display: flex; align-items: center; gap: 4px; padding: 4px 4px 4px 10px; border-radius: 999px; background: var(--glass-strong); -webkit-backdrop-filter: blur(30px) saturate(160%); backdrop-filter: blur(30px) saturate(160%); box-shadow: inset 0 0 0 1px var(--rim-low), 0 8px 20px -10px var(--drop); }
.card-grip { display: grid; place-items: center; color: var(--muted); }
.card-grip ha-icon, .card-tool ha-icon { --mdc-icon-size: 20px; }
.card-edit-name { flex: 1; min-width: 0; font-size: 14px; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.card-tools { display: flex; gap: 2px; cursor: default; }
.card-tool { -webkit-appearance: none; appearance: none; border: 0; width: 36px; height: 36px; padding: 0; border-radius: 999px; display: grid; place-items: center; background: transparent; color: var(--fg); pointer-events: auto; }
.card-tool:disabled { opacity: .35; }
@media (hover: hover) { .card-tool:hover:not(:disabled) { background: var(--well-hover); } }
.card-room { align-self: flex-start; max-width: 100%; cursor: default; font-size: 13px; font-weight: 600; color: var(--muted); }
.card-room select { min-height: 32px; max-width: 100%; min-width: 0; border: 0; border-radius: 999px; padding: 0 10px; background: var(--well); color: var(--fg); font: inherit; font-size: 14px; }
.card-edit.hidden-card { box-shadow: inset 0 0 0 2px var(--rim-low); }
.card-edit.hidden-card .card-edit-name { color: var(--muted); }
.bento > [data-overview-hidden], .light-tile.left-out, .speaker.left-out { opacity: .35; }
.card-edit.dragging { z-index: 2; cursor: grabbing; background: color-mix(in srgb, var(--glass-strong) 70%, transparent); box-shadow: inset 0 0 0 2px var(--focus), 0 18px 40px -14px var(--drop); }
.card-edit[data-drop]::after { content: ''; position: absolute; left: 12px; right: 12px; height: 4px; border-radius: 2px; background: var(--focus); }
.card-edit[data-drop="before"]::after { top: -12px; }
.card-edit[data-drop="after"]::after { bottom: -12px; }
.entity-edit { z-index: 1; }
.entity-eye { position: absolute; top: 6px; right: 6px; background: var(--glass-strong); box-shadow: inset 0 0 0 1px var(--rim-low); }
/* On a light tile the top corner holds the state ("62%", "Unavailable"), so the eye sits at the end of the
 * brightness row instead, and the (inert) slider stops short of it: nothing on the tile is covered. */
.entity-edit.on-tile .entity-eye { top: auto; bottom: 13px; right: 10px; }
.home[data-customising] .light-tile .brightness { margin-right: 34px; }
@media (pointer: coarse) {
  /* Touch targets: at least 44px for the card tools and eyes, the room eyes and Show in room. */
  .card-tool, .room-eye { width: 44px; height: 44px; }
  .card-room select { min-height: 44px; }
  .entity-edit.on-tile .entity-eye { bottom: 9px; right: 8px; }
  .home[data-customising] .light-tile .brightness { margin-right: 40px; }
}
.entity-eye.left-out { color: var(--muted); }

/* ---------- Responsive (by available width, not device) ---------- */
/* Zusatzkarten mit wide: true (z. B. ein Verlauf) bekommen zwei Drittel der Breite. */
.bento > .wide { grid-column: span 8; }
@container (max-width: 1060px) {
  .bento > * { grid-column: span 6; }
  .bento > .wide { grid-column: 1 / -1; }
  .bento > flatwhite-weather-card { grid-column: 1 / -1; }
  .clock { font-size: 52px; }
}
@container (max-width: 680px) {
  .bento.bento > *, .bento.room-page > * { grid-column: 1 / -1; }
  /* The four-appliance pairing rule above is more specific than \`.bento.bento > *\`; one column here too. */
  .bento:not(.room-page):has(> flatwhite-printer-card) > :is(flatwhite-dishwasher-card, flatwhite-tesla-card, flatwhite-vacuum-card, flatwhite-printer-card), .bento.room-page > flatwhite-printer-card { grid-column: 1 / -1; }
  h1 { font-size: 30px; }
  .clock { display: none; }
  .page-header { flex-wrap: wrap; align-items: flex-start; }
  .page-header > div:first-child { min-width: 0; max-width: 100%; }
  /* Schmal: die Messwerte laufen in einer Zeile und lassen sich seitlich wischen. */
  .telemetry { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; margin: 14px -14px 0; padding: 2px 14px 4px; scroll-snap-type: x proximity; }
  .telemetry::-webkit-scrollbar { display: none; }
  .tm { flex: none; scroll-snap-align: start; }
  .tm.wide .tm-v { max-width: 220px; }
}
@media (max-width: 760px) {
  .home { grid-template-columns: minmax(0, 1fr); padding: 16px 14px; gap: 12px; }
  .rail { position: static; flex-direction: row; justify-self: end; padding: 6px; }
  .rail-divider { width: 1px; height: 22px; margin: 0 2px; }
  .theme-button { width: 38px; height: 38px; }
  .swatch { width: 30px; height: 30px; }
  .customise-bar { top: 8px; padding-left: 16px; gap: 8px; flex-wrap: wrap; border-radius: 26px; }
  .customise-status:empty { display: none; }
  .customise-title { flex: 1; }
  .customise-status { order: 1; flex-basis: 100%; }
  .lights-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .dock { bottom: 16px; }
}

@media (prefers-reduced-motion: no-preference) {
  .backdrop-view > * { transition: opacity .9s cubic-bezier(.2, .8, .2, 1); }
  .tiltable { transition: transform .65s cubic-bezier(.16, 1, .3, 1), background .45s cubic-bezier(.2, .8, .2, 1), box-shadow .6s cubic-bezier(.16, 1, .3, 1); }
  .tiltable.pressed { transition-duration: .12s; }
  .power-toggle, .nav-item, .theme-button, .swatch, .weather-compact, .open-player, .transport .icon-button, .play-button {
    transition: background-color .25s cubic-bezier(.2, .8, .2, 1), color .25s, box-shadow .35s cubic-bezier(.2, .8, .2, 1), transform .2s;
  }
  button:active:not(:disabled) { transform: scale(.95); }
}

/* ---------- Speaker picker and now-playing glow ---------- */
.media-card { overflow: hidden; }
.media-card > .media-glow {
  position: absolute; inset: -20%; width: 140%; height: 140%; object-fit: cover; z-index: 0; pointer-events: none;
  /* A tint from the cover, never a wash: brightened, and fading out down the card so the glass keeps its colour. */
  filter: blur(54px) saturate(1.8) brightness(1.45); opacity: .32;
  -webkit-mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, .5) 40%, transparent 72%); mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, .5) 40%, transparent 72%);
}
.dark .media-card > .media-glow { filter: blur(54px) saturate(1.6) brightness(1); opacity: .3; }
@media (prefers-reduced-motion: no-preference) { .media-card > .media-glow { transition: opacity .6s ease; } }
.speakers { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 4px; padding: 4px; margin-top: 16px; border-radius: 22px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.speaker {
  -webkit-appearance: none; appearance: none; border: 0; background: transparent; color: var(--muted);
  display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 10px 6px 8px; border-radius: 18px; min-width: 0; font-size: 12px; font-weight: 600;
}
.speaker-photo { height: 40px; width: 56px; object-fit: contain; flex: none; filter: drop-shadow(0 4px 5px rgba(0, 0, 0, .24)); }
.speaker-name { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
@media (hover: hover) { .speaker:hover:not(.selected) { background: var(--well-hover); } }
.speaker.selected { background: var(--raised); color: var(--fg); box-shadow: inset 0 1px 0 var(--rim), 0 6px 16px -8px var(--drop); }
.speaker.playing .speaker-name::after { content: ''; display: inline-block; width: 6px; height: 6px; margin-left: 6px; border-radius: 50%; background: var(--active); vertical-align: middle; box-shadow: 0 0 8px var(--glow); }
.media-display { margin: 20px 0 18px; }

/* ---------- Live activities ---------- */
.activities { display: flex; gap: 10px; margin: -8px 0 24px; overflow-x: auto; padding: 4px 4px 12px; scrollbar-width: none; }
.activities::-webkit-scrollbar { display: none; }
.activity {
  position: relative; isolation: isolate; flex: none; display: flex; align-items: center; gap: 4px; padding: 6px; border-radius: 999px;
  background: var(--glass); -webkit-backdrop-filter: blur(26px) saturate(190%); backdrop-filter: blur(26px) saturate(190%);
  box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 1px 0 var(--rim-soft), 0 2px 4px -1px var(--contact), 0 14px 30px -14px var(--drop);
}
.activity-main { -webkit-appearance: none; appearance: none; border: 0; background: none; display: flex; align-items: center; gap: 12px; padding: 0 12px 0 0; text-align: left; max-width: 280px; }
.activity-icon { width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; flex: none; color: #fff; background: var(--tone); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .45), 0 6px 16px -6px var(--tone); }
.activity-icon ha-icon { --mdc-icon-size: 24px; }
.activity-icon.art { background: var(--well); overflow: hidden; }
.activity-icon.art img { width: 100%; height: 100%; object-fit: cover; }
.activity-text { display: grid; min-width: 0; }
.activity-title { font-size: 15px; font-weight: 650; letter-spacing: -.015em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; }
.activity-detail { font-size: 12.5px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.activity-control { -webkit-appearance: none; appearance: none; width: 42px; height: 42px; border-radius: 50%; border: 0; display: grid; place-items: center; background: var(--well); color: var(--fg); box-shadow: inset 0 0 0 1px var(--rim-low); margin-right: 2px; }
@media (hover: hover) { .activity-control:hover { background: var(--well-hover); } }
.tone-amber { --tone: #ff9f0a; } .tone-blue { --tone: #0a84ff; } .tone-teal { --tone: #30b0c7; } .tone-green { --tone: #30d158; }
.tone-red { --tone: #ff453a; } .tone-indigo { --tone: #5e5ce6; } .tone-crema { --tone: #b9814a; } .tone-media { --tone: rgba(0, 0, 0, .3); }

/* ---------- Rooms overview ---------- */
.rooms-card { border-radius: 34px; padding: 22px 16px 14px 22px; display: flex; flex-direction: column; min-width: 0; }
.rooms-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; padding-right: 8px; margin-bottom: 8px; }
.rooms-summary { font-size: 13px; font-weight: 600; color: var(--muted); }
.rooms-list { display: grid; align-content: start; flex: 1; overflow-y: auto; scrollbar-width: none; margin-right: -6px; padding-right: 6px; }
.rooms-list::-webkit-scrollbar { display: none; }
.room-row { display: flex; align-items: center; gap: 8px; padding: 5px 0; }
.room-row + .room-row { border-top: 1px solid var(--rim-low); }
.room-open { -webkit-appearance: none; appearance: none; flex: 1; min-width: 0; border: 0; background: none; display: flex; align-items: center; gap: 12px; padding: 4px 6px 4px 0; text-align: left; border-radius: 14px; }
@media (hover: hover) { .room-open:hover .room-name { text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; } }
.room-icon {
  width: 34px; height: 34px; flex: none; border-radius: 11px; display: grid; place-items: center; color: #fff;
  background: linear-gradient(160deg, color-mix(in srgb, var(--room) 82%, #fff), var(--room));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .45), 0 4px 10px -4px var(--room);
}
.room-icon ha-icon { --mdc-icon-size: 19px; }
.room-row:not(.lit):not(.busy) .room-icon { filter: saturate(.35) brightness(1.05); opacity: .8; }
.room-text { display: grid; min-width: 0; }
.room-name { font-size: 15px; font-weight: 650; letter-spacing: -.015em; }
.room-detail { font-size: 12.5px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.room-lights {
  min-width: 26px; height: 22px; padding: 0 7px; border-radius: 999px; display: inline-grid; place-items: center; flex: none;
  font-size: 12px; font-weight: 700; color: var(--active-fg); background: var(--active); box-shadow: 0 4px 12px -4px var(--glow); font-variant-numeric: tabular-nums;
}
.room-toggle {
  -webkit-appearance: none; appearance: none; width: 36px; height: 36px; flex: none; border-radius: 50%; border: 0; display: grid; place-items: center;
  color: var(--muted); background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low);
}
.room-toggle ha-icon { --mdc-icon-size: 19px; }
@media (hover: hover) { .room-toggle:hover:not(:disabled) { background: var(--well-hover); color: var(--fg); } }
.room-toggle.on { color: var(--active-fg); background: var(--active); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .55), 0 6px 16px -6px var(--glow); }

.speaker-glyph { height: 40px; display: grid; place-items: center; color: var(--muted); }
.speaker-glyph ha-icon { --mdc-icon-size: 30px; }
.speaker-photo[hidden], .speaker-glyph[hidden] { display: none; }

/* Rooms sits beside the weather: let the weather set the row's height and scroll the room list inside it. */
.bento > .rooms-card { height: 0; min-height: 100%; }
.rooms-list { min-height: 0; }
@container (max-width: 680px) { .bento > .rooms-card { height: auto; min-height: 0; } }

@media (prefers-reduced-transparency: reduce) {
  .rail, .dock, .media-card, .rooms-card, .light-tile, .glance, .empty-room, .weather-compact, .activity { -webkit-backdrop-filter: none; backdrop-filter: none; }
}

/* Lensed glass (Chromium; see lens.ts): the backdrop is bent at the rim, so the material can be
 * clearer than the frosted fallback and still read as a solid slab. */
/* Same density as the frosted fallback: cards scrolling underneath must never read as shapes behind the names. */
.dock.lensed { background: var(--glass-strong); }

/* ---------- Polish pass ---------- */
/* Lights fill whole rows (8 lights → 4 + 4, never 6 + an orphan 2). Narrow screens keep their own columns. */
@container (min-width: 900px) { .lights-grid { grid-template-columns: repeat(var(--cols, 6), minmax(0, 1fr)); } }
/* Heizungs-Kacheln füllen die Zeile, statt in einem 6er-Raster links zu kleben. */
@container (min-width: 900px) { .climate-grid { grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); } }
/* An off light's empty track reads as a disabled bar; keep it, but quieter. */
.light-tile:not(.on) .brightness { opacity: .5; }
/* Every card title the same size as the appliance cards. */
.media-card h2 { font-size: 22px; letter-spacing: -.02em; }
/* Listening: the track sits in the middle of the space instead of leaving a hole above the controls. */
.media-display { margin: auto 0; }
.album { flex-basis: 112px; height: 112px; border-radius: 24px; }
.transport { margin: 0 0 18px; }
/* The live strip fades out at the edge instead of chopping a capsule in half. */
.activities { -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 56px), transparent); mask-image: linear-gradient(90deg, #000 calc(100% - 56px), transparent); padding-right: 56px; }
.room-count { font-size: 12px; }

/* Door sensor on a light tile (e.g. a wardrobe whose light follows its door). */
.door-chip { align-self: flex-start; margin-top: 6px; font-size: 12px; font-weight: 600; color: var(--muted); display: inline-flex; align-items: center; gap: 5px; }
.door-chip::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor; opacity: .55; }
.door-chip.open { color: #c46f00; }
.door-chip.open::before { background: #ff9f0a; opacity: 1; box-shadow: 0 0 0 3px rgba(255, 159, 10, .2); }
/* Lights grouped by room (lights_grouping: room). */
.lights-section.grouped .light-group + .light-group { margin-top: 22px; }
.light-group-heading { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 0 6px 10px; }
.light-group-heading h3 { margin: 0; font-size: 15px; font-weight: 650; color: var(--muted); letter-spacing: -.01em; }
.light-group-heading .room-toggle { width: 32px; height: 32px; }

.card-room input[type=checkbox] { width:20px; height:20px; margin:6px; accent-color:var(--primary); }
.card-grouping { min-height:44px; }
`;var dr=`/* ---------- Raum-Regler: ganz oben auf jeder Raumseite ---------- */
.bento > .thermo-section { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 560px), 1fr)); gap: 20px; }
.bento.room-page > .thermo-section { order: -10; }
.thermo {
  border-radius: 34px; padding: 26px 34px 26px 26px; min-width: 0;
  display: grid; grid-template-columns: minmax(230px, 300px) minmax(0, 1fr); align-items: center; gap: 36px;
}
.thermo-dial { position: relative; width: 100%; max-width: 300px; aspect-ratio: 1; justify-self: center; touch-action: none; border-radius: 50%; container-type: inline-size; -webkit-user-select: none; user-select: none; }
.thermo-dial:focus-visible { outline: 3px solid var(--focus); outline-offset: 4px; }
.thermo-ring { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; cursor: grab; }
.thermo.dragging .thermo-ring { cursor: grabbing; }
.thermo.off .thermo-ring, .thermo.unavailable .thermo-ring { cursor: default; }
.thermo-track { fill: none; stroke: var(--track); stroke-width: 9; stroke-linecap: round; }
.thermo-fill { fill: none; stroke-width: 9; stroke-linecap: round; filter: drop-shadow(0 0 6px var(--glow)); }
.thermo-ring .g0 { stop-color: color-mix(in srgb, var(--active) 45%, transparent); }
.thermo-ring .g1 { stop-color: var(--active); }
.thermo.heating .thermo-ring .g0 { stop-color: #ffd29a; }
.thermo.heating .thermo-ring .g1 { stop-color: #ff7a3d; }
.thermo.heating .thermo-fill { filter: drop-shadow(0 0 7px rgba(255, 122, 61, .55)); }
.thermo-ticks line { stroke: var(--muted); stroke-width: .8; opacity: .4; stroke-linecap: round; }
.thermo-ticks line.major { stroke-width: 1.2; opacity: .85; }
.thermo-now-dot { fill: var(--fg); stroke: rgba(0, 0, 0, .55); stroke-width: 1.6; }
.knob-halo { fill: rgba(255, 255, 255, .16); }
.knob-face { fill: #fff; filter: drop-shadow(0 2px 3px rgba(0, 0, 0, .45)); }
.thermo.dragging .knob-halo { fill: rgba(255, 255, 255, .26); }
.thermo-center { position: absolute; inset: 20% 16% 27%; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; pointer-events: none; }
.thermo-mode { font-size: 11px; font-weight: 650; letter-spacing: .16em; text-transform: uppercase; color: var(--muted); white-space: nowrap; }
.thermo.heating .thermo-mode { color: #ff9a5c; }
.thermo-target { font-size: 25cqi; font-weight: 250; letter-spacing: -.055em; line-height: 1; margin: 5px 0 6px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.thermo.off .thermo-target { font-size: 17cqi; color: var(--muted); }
.thermo-reading { font-size: 13.5px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
.thermo-step {
  position: absolute; top: 86%; width: 46px; height: 46px; translate: -50% -50%; border-radius: 50%; border: 0;
  display: grid; place-items: center; color: var(--fg); background: var(--well); box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
}
.thermo-step.down { left: 33%; }
.thermo-step.up { left: 67%; }
.thermo-step:active:not(:disabled) { scale: .92; }
@media (hover: hover) { .thermo-step:hover:not(:disabled) { background: var(--well-hover); } }

.thermo-side { display: flex; flex-direction: column; gap: 18px; min-width: 0; max-width: 640px; container-type: inline-size; }
.thermo-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.thermo-titles { min-width: 0; }
.thermo-titles h2 { margin: 0; font-size: 24px; font-weight: 650; letter-spacing: -.022em; }
.thermo-status { margin-top: 6px; font-size: 15px; font-weight: 600; color: var(--muted); display: flex; align-items: center; gap: 8px; }
.thermo-status.on { color: #ff9a5c; }
.thermo-status.on::before { content: ''; flex: none; width: 8px; height: 8px; border-radius: 50%; background: currentColor; box-shadow: 0 0 10px currentColor; animation: climate-heat-pulse 1.6s ease-in-out infinite; }
.thermo-info { flex: none; width: 42px; height: 42px; border-radius: 50%; border: 0; display: grid; place-items: center; color: var(--muted); background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.thermo-info ha-icon { --mdc-icon-size: 20px; }
@media (hover: hover) { .thermo-info:hover { color: var(--fg); background: var(--well-hover); } }
.thermo-facts { display: flex; flex-wrap: wrap; gap: 10px; }
.thermo-facts:not(:has(> :not([hidden]))) { display: none; }
.thermo-fact { flex: 1 1 100px; display: grid; gap: 4px; padding: 12px 15px; border-radius: 18px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); min-width: 0; }
.thermo-fact-k { font-size: 10.5px; font-weight: 650; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); white-space: nowrap; }
.thermo-fact-v { font-size: 22px; font-weight: 300; letter-spacing: -.03em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.thermo-fact.fault .thermo-fact-v { color: var(--warn, #e0533d); }
.thermo-controls { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
.thermo-modes { flex: 1 1 170px; display: flex; gap: 4px; padding: 4px; border-radius: 999px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.thermo-mode-btn { flex: 1; min-width: 0; height: 40px; border: 0; border-radius: 999px; background: transparent; color: var(--muted); font-size: 14px; font-weight: 650; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding: 0 8px; }
.thermo-mode-btn.selected { background: var(--active); color: var(--active-fg); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .5), 0 6px 16px -8px var(--glow); }
@media (hover: hover) { .thermo-mode-btn:hover:not(:disabled):not(.selected) { background: var(--well-hover); color: var(--fg); } }
.thermo-boost { flex: none; height: 48px; padding: 0 15px 0 13px; border-radius: 999px; border: 0; display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 650; color: var(--fg); background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); white-space: nowrap; }
.thermo-boost ha-icon { --mdc-icon-size: 18px; color: #ff9a5c; }
.thermo-boost.selected, .thermo-boost.selected:disabled { opacity: 1; color: #ff9a5c; box-shadow: inset 0 0 0 1px rgba(255, 154, 92, .5), 0 0 22px -8px rgba(255, 138, 91, .7); }
@media (hover: hover) { .thermo-boost:hover:not(:disabled) { background: var(--well-hover); } }
.thermo-goal { display: flex; align-items: center; gap: 12px; padding: 10px 10px 10px 12px; border-radius: 22px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.thermo-goal-icon { flex: none; width: 38px; height: 38px; border-radius: 13px; display: grid; place-items: center; background: var(--well-hover, rgba(255,255,255,.06)); }
.thermo-goal-icon ha-icon { --mdc-icon-size: 20px; }
.thermo-goal-text { flex: 1; min-width: 0; }
.thermo-goal-label { font-size: 15px; font-weight: 650; }
.thermo-goal-hint { font-size: 12px; color: var(--muted); margin-top: 1px; line-height: 1.35; }
.thermo-goal-stepper { flex: none; display: flex; align-items: center; gap: 4px; padding: 4px; border-radius: 999px; box-shadow: inset 0 0 0 1px var(--rim-low); }
.thermo-goal-step { width: 38px; height: 38px; border-radius: 50%; border: 0; display: grid; place-items: center; background: transparent; color: var(--fg); }
.thermo-goal-step ha-icon { --mdc-icon-size: 18px; }
@media (hover: hover) { .thermo-goal-step:hover:not(:disabled) { background: var(--well-hover); } }
.thermo-goal-value { min-width: 52px; text-align: center; font-size: 17px; font-weight: 650; font-variant-numeric: tabular-nums; }
/* Schmale Seitenspalte (Regler neben anderen Karten): Titel trennen, Ziel-Zeile untereinander. */
@container (max-width: 320px) {
  .thermo-titles h2 { font-size: 21px; }
  .thermo-goal { flex-wrap: wrap; }
  .thermo-goal-icon { display: none; }
  .thermo-goal-stepper { width: 100%; justify-content: space-between; }
}
.thermo-hint { font-size: 12.5px; color: var(--muted); line-height: 1.4; margin-top: -8px; }
.thermo-note { font-size: 13px; line-height: 1.45; padding: 12px 14px; border-radius: 16px; background: rgba(255, 120, 90, .12); color: var(--warn, #c2412d); box-shadow: inset 0 0 0 1px rgba(255, 120, 90, .26); }
.thermo.left-out { opacity: .5; }

/* Schmal: Titel oben, Ring in der Mitte, darunter Betriebsart und Werte – eine Spalte. */
@container (max-width: 680px) {
  .thermo { grid-template-columns: minmax(0, 1fr); padding: 20px 18px 20px; gap: 16px; border-radius: 30px; }
  .thermo-side { display: contents; }
  .thermo-head { order: -1; }
  .thermo-dial { max-width: 280px; margin: -4px auto 0; }
  .thermo-controls { order: 1; }
  .thermo-goal { order: 1; }
  .thermo-facts { order: 2; }
  .thermo-hint { order: 3; margin-top: -4px; }
  .thermo-note { order: 4; }
  .thermo-titles h2 { font-size: 21px; }
}

/* ---------- Raumklima in der Übersicht: ruhige Kacheln, antippen öffnet den Raum ---------- */
.bento > .klima-section { grid-column: 1 / -1; order: 7; }
.klima-summary { font-size: 14px; font-weight: 600; color: var(--muted); }
.klima-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
.klima-tile { border-radius: 28px; padding: 16px 16px 18px; min-height: 156px; display: flex; flex-direction: column; align-items: flex-start; text-align: left; color: var(--fg); gap: 1px; min-width: 0; }
.klima-tile:active { scale: .98; }
.klima-top { display: flex; width: 100%; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.klima-icon { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: var(--well); box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low); }
.klima-icon ha-icon { --mdc-icon-size: 22px; }
.klima-badge { font-size: 10.5px; font-weight: 750; letter-spacing: .12em; text-transform: uppercase; padding: 5px 10px; border-radius: 999px; color: #1a0d06; background: linear-gradient(180deg, #ffc3a2, #ff8a5b); box-shadow: 0 0 18px -6px rgba(255, 138, 91, .8); }
.klima-name { font-size: 15px; font-weight: 650; letter-spacing: -.01em; }
.klima-temp { font-size: 36px; font-weight: 280; letter-spacing: -.045em; line-height: 1.08; font-variant-numeric: tabular-nums; margin-top: auto; padding-top: 6px; }
.klima-detail { font-size: 12.5px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%; }
.klima-tile.heating .klima-icon { background: linear-gradient(180deg, #ffc3a2, #ff8a5b); color: #1a0d06; box-shadow: inset 0 1px 0 rgba(255, 255, 255, .55), 0 0 26px -4px rgba(255, 138, 91, .7); }
.klima-tile.heating { background: linear-gradient(160deg, rgba(255, 138, 91, .2) 0%, rgba(255, 138, 91, .04) 55%, transparent 100%), var(--glass-strong); }
.klima-tile.fault .klima-detail { color: var(--warn, #c2412d); }
.klima-tile.off .klima-temp { color: var(--muted); }
.klima-tile.left-out { opacity: .5; }

/* ---------- Kategorien unter der Begrüßung ---------- */
.telemetry { display: grid; grid-template-columns: repeat(auto-fill, minmax(176px, 1fr)); gap: 10px; margin-top: 20px; max-width: 1040px; }
.cat {
  --tone: #ff9f43; display: flex; align-items: center; gap: 12px; min-width: 0; padding: 12px 16px 12px 12px; border-radius: 22px; border: 0; text-align: left; color: var(--fg);
  background: var(--glass); -webkit-backdrop-filter: blur(24px) saturate(160%); backdrop-filter: blur(24px) saturate(160%);
  box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low), 0 14px 30px -20px var(--drop, rgba(0, 0, 0, .4));
}
.cat:active { scale: .97; }
@media (hover: hover) { .cat:hover { background: var(--glass-strong); } }
.cat-icon { flex: none; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; color: var(--tone); background: color-mix(in srgb, var(--tone) 16%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--tone) 28%, transparent); }
.cat-icon ha-icon { --mdc-icon-size: 21px; }
.cat-text { display: grid; min-width: 0; gap: 1px; }
.cat-k { font-size: 10.5px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); white-space: nowrap; }
.cat-v { font-size: 19px; font-weight: 600; letter-spacing: -.02em; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.2; }
.cat-sub { font-size: 12px; font-weight: 600; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cat.live .cat-k::after { content: ''; display: inline-block; width: 6px; height: 6px; margin-left: 7px; border-radius: 50%; background: #30d158; vertical-align: 1px; animation: tm-pulse 2s ease-in-out infinite; }
.cat.tone-climate { --tone: #ffb340; }
.cat.tone-hot { --tone: #ff8a5b; }
.cat.tone-power { --tone: #ffd60a; }
.cat.tone-water { --tone: #5ac8fa; }
.cat.tone-calendar { --tone: #ff6961; }
.cat.tone-sky { --tone: #8fd3ff; }
@media (prefers-reduced-motion: reduce) { .cat.live .cat-k::after, .thermo-status.on::before { animation: none; } }
@container (max-width: 680px) {
  .telemetry { display: flex; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; margin: 16px -14px 0; padding: 2px 14px 6px; scroll-snap-type: x proximity; }
  .cat { flex: 0 0 auto; min-width: 158px; max-width: 220px; scroll-snap-align: start; }
}

/* Handy: die Leiste oben nimmt nur ihren Platz; die Seite beginnt direkt darunter. */
@media (max-width: 760px) {
  .home { grid-template-rows: auto minmax(0, 1fr); align-content: start; }
  .klima-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .klima-tile { min-height: 148px; padding: 14px 14px 16px; border-radius: 26px; }
  .klima-temp { font-size: 32px; }
}

/* ---------- Onyx ---------- */
:host([data-finish="onyx"]) .thermo-ticks line { stroke: var(--gold); opacity: .28; }
:host([data-finish="onyx"]) .thermo-ticks line.major { opacity: .7; }
:host([data-finish="onyx"]) .thermo-now-dot { fill: var(--ion); stroke: #050608; filter: drop-shadow(0 0 4px rgba(102, 217, 255, .9)); }
:host([data-finish="onyx"]) .knob-face { fill: #f8ecd2; }
:host([data-finish="onyx"]) .knob-halo { fill: rgba(231, 200, 139, .18); }
:host([data-finish="onyx"]) .thermo-target, :host([data-finish="onyx"]) .klima-temp, :host([data-finish="onyx"]) .thermo-fact-v {
  font-weight: 200; background: linear-gradient(180deg, #ffffff 10%, #e6d3a6 120%); -webkit-background-clip: text; background-clip: text; color: transparent;
}
:host([data-finish="onyx"]) .klima-temp, :host([data-finish="onyx"]) .thermo-fact-v { font-weight: 250; }
:host([data-finish="onyx"]) .thermo-mode, :host([data-finish="onyx"]) .thermo-fact-k, :host([data-finish="onyx"]) .cat-k { color: var(--engrave); }
:host([data-finish="onyx"]) .thermo.heating .thermo-mode { color: #ffb48c; text-shadow: 0 0 12px rgba(255, 138, 91, .55); }
:host([data-finish="onyx"]) .thermo-dial::before { content: ''; position: absolute; inset: 15%; border-radius: 50%; background: radial-gradient(circle at 50% 35%, rgba(255, 255, 255, .05), rgba(0, 0, 0, .25) 70%); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .06), inset 0 0 0 1px rgba(231, 200, 139, .12), 0 20px 40px -20px rgba(0, 0, 0, .9); pointer-events: none; }
:host([data-finish="onyx"]) .thermo.heating .thermo-dial::before { box-shadow: inset 0 1px 0 rgba(255, 255, 255, .06), inset 0 0 0 1px rgba(255, 138, 91, .2), 0 0 60px -20px rgba(255, 122, 61, .45); }
:host([data-finish="onyx"]) .thermo-modes { background: rgba(0, 0, 0, .28); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .06), inset 0 2px 6px rgba(0, 0, 0, .35); }
:host([data-finish="onyx"]) .thermo-mode-btn.selected { background: linear-gradient(180deg, #f3dcab, #d8b46f); color: #17120a; box-shadow: inset 0 1px 0 rgba(255, 255, 255, .6), 0 0 22px -6px rgba(231, 200, 139, .55); }
:host([data-finish="onyx"]) .thermo-fact { background: rgba(255, 255, 255, .03); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .06); }
:host([data-finish="onyx"]) .klima-tile.heating { background: linear-gradient(160deg, rgba(255, 138, 91, .16) 0%, rgba(255, 138, 91, .03) 55%, transparent 100%), linear-gradient(180deg, rgba(30, 28, 30, .82), rgba(14, 13, 15, .88)); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .07), 0 0 0 1px rgba(255, 138, 91, .22), 0 24px 60px -26px rgba(255, 138, 91, .4), 0 30px 60px -30px rgba(0, 0, 0, .9); }
:host([data-finish="onyx"]) .cat { background: linear-gradient(180deg, rgba(27, 29, 35, .72) 0%, rgba(13, 14, 18, .8) 100%); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .06), inset 0 0 0 1px rgba(255, 255, 255, .055), 0 18px 36px -20px rgba(0, 0, 0, .8); }
:host([data-finish="onyx"]) .cat-v { font-weight: 300; font-size: 21px; letter-spacing: -.03em; }
:host([data-finish="onyx"]) .thermo-step { background: rgba(255, 255, 255, .045); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .1), inset 0 0 0 1px rgba(231, 200, 139, .22); color: var(--gold-hi); }
.thermo-side > * { position: relative; z-index: 1; }
.thermo-status.fault { color: var(--warn, #c2412d); }
/* Breit: der Regler links oben neben der ersten Karte des Raums; allein im Raum mittig statt quer über alles. */
@container (min-width: 1061px) {
  .bento.room-page > .thermo-section:not(.multi):not(:only-child) { grid-column: span 6; }
  .bento.room-page > .thermo-section:not(.multi):not(:only-child) > .thermo { grid-template-columns: minmax(180px, 230px) minmax(0, 1fr); gap: 24px; padding: 24px 26px 24px 22px; }
  .bento.room-page > .thermo-section:only-child > .thermo { width: 100%; max-width: 860px; justify-self: center; }
}
`;var cr=135,nt=270,at=(e)=>e!==null&&e!==void 0&&e!==""&&Number.isFinite(Number(e))?Number(e):void 0,ln=(e)=>!!e&&e!=="unknown"&&e!=="unavailable";function dn(e,t,i){if(!(i>t))return 0;return Math.min(1,Math.max(0,(e-t)/(i-t)))}function rt(e,t,i=100){let n=(cr+nt*e)*Math.PI/180;return{x:i+t*Math.cos(n),y:i+t*Math.sin(n)}}function lr(e,t,i,n=100){if(!(t-e>0.0005))return"";let a=rt(e,i,n),s=rt(t,i,n);return`M${a.x.toFixed(2)} ${a.y.toFixed(2)}A${i} ${i} 0 ${(t-e)*nt>180?1:0} 1 ${s.x.toFixed(2)} ${s.y.toFixed(2)}`}function Ao(e,t){let i=(Math.atan2(t,e)*180/Math.PI-cr+720)%360;if(i<=nt)return i/nt;return i-nt<(360-nt)/2?1:0}function No(e,t,i,n){let a=n>0?n:0.5;return Math.round(Math.min(i,Math.max(t,Math.round(e/a)*a))*100)/100}function zo(e){let t=Array.isArray(e?.attributes.hvac_modes)?e.attributes.hvac_modes:[],i=t.filter((a)=>a!=="off"),n=[];if(i.length===1)n.push({mode:i[0],label:"An"});else{let a=!i.some((d)=>d==="cool"||d==="heat_cool"||d==="dry"||d==="fan_only"),s=a?["auto","heat"]:["heat","cool","heat_cool","auto","dry","fan_only"],o=a?{auto:"Wochenplan",heat:"Manuell"}:{heat:"Heizen",cool:"Kühlen",heat_cool:"Auto",auto:"Auto",dry:"Trocknen",fan_only:"Lüften"};for(let d of s)if(i.includes(d))n.push({mode:d,label:o[d]||d});for(let d of i)if(!s.includes(d))n.push({mode:d,label:d})}if(t.includes("off"))n.push({mode:"off",label:"Aus"});return n}function ei(e,t,i){let n=e?.states[t.entity];if(!ln(n?.state)||n.state==="off")return!1;let a=it(e,t);if(a!==void 0)return a;let s=n.attributes.hvac_action;if(s)return s==="heating";return i!==void 0&&i>=5}function Nt(e,t){let n=(Array.isArray(t.valve)?t.valve:t.valve?[t.valve]:[]).map((a)=>at(e?.states[a]?.state)).filter((a)=>a!==void 0);return n.length?Math.round(n.reduce((a,s)=>a+s,0)/n.length):void 0}function pr(e,t){let i=Array.isArray(t.valve)?t.valve:t.valve?[t.valve]:[];if(!i.length||Nt(e,t)!==void 0)return;return i.map((n)=>Me(e?.states[n])).find(Boolean)}function hr(e,t,i){if(e.reading)return e.reading;return t!==void 0&&i!==void 0&&Math.abs(i-t)>=0.5?"Fühler":""}function Ho(e,t){let i=(e.name||"").trim();if(i&&i.toLowerCase()!==(t||"").trim().toLowerCase())return i;return e.valve?"Heizkörper":"Thermostat"}var Do="http://www.w3.org/2000/svg";function ye(e,t={}){let i=document.createElementNS(Do,e);for(let[n,a]of Object.entries(t))i.setAttribute(n,String(a));return i}var Ro=0;class cn{controls;opts;element=r("section","thermo-section");heroes=[];hass;constructor(e,t,i){this.controls=t;this.opts=i;for(let n of e)this.heroes.push(this.build(n));this.element.classList.toggle("multi",e.length>1)}build(e){let{entity:t}=e,i=r("article","thermo");i.lang="de",i.dataset.entity=t,i.classList.toggle("left-out",this.opts.hidden.has(t));let n=r("div","thermo-dial"),a=`thermo-g${++Ro}`,s=ye("svg",{viewBox:"0 0 200 200",class:"thermo-ring","aria-hidden":"true"}),o=ye("defs"),d=ye("linearGradient",{id:a,x1:"0",y1:"1",x2:"1",y2:"0"});d.append(ye("stop",{offset:"0",class:"g0"}),ye("stop",{offset:"1",class:"g1"})),o.append(d);let l=ye("g",{class:"thermo-ticks"}),c=ye("path",{d:lr(0,1,80),class:"thermo-track"}),g=ye("path",{d:"",class:"thermo-fill",stroke:`url(#${a})`}),u=ye("circle",{r:3.4,class:"thermo-now-dot",cx:-20,cy:-20}),p=ye("g",{class:"thermo-knob"});p.append(ye("circle",{r:11.5,class:"knob-halo"}),ye("circle",{r:8.5,class:"knob-face"})),s.append(o,l,c,g,u,p);let f=r("div","thermo-center"),h=r("span","thermo-mode"),m=r("span","thermo-target");m.setAttribute("aria-live","polite");let b=r("span","thermo-reading");f.append(h,m,b);let x=X("Ziel senken","mdi:minus",()=>this.controls.nudge(t,"temperature",-1),"thermo-step down"),v=X("Ziel erhöhen","mdi:plus",()=>this.controls.nudge(t,"temperature",1),"thermo-step up");n.append(s,f,x,v),n.tabIndex=0,n.setAttribute("role","slider"),n.setAttribute("aria-label",`${e.name} Zieltemperatur`),n.addEventListener("keydown",(R)=>{let A=R.key==="ArrowUp"||R.key==="ArrowRight"?1:R.key==="ArrowDown"||R.key==="ArrowLeft"?-1:0;if(A)R.preventDefault(),this.controls.nudge(t,"temperature",A)});let w=r("div","thermo-side"),k=r("div","thermo-head"),E=r("div","thermo-titles");E.append(r("h2","",Ho(e,this.opts.roomName(e.room))));let L=r("div","thermo-status");E.append(L);let H=X("Verlauf und Details","mdi:chart-line",()=>K(this.element,t),"icon-button thermo-info");k.append(E,H);let D=r("div","thermo-modes");D.setAttribute("role","group"),D.setAttribute("aria-label",`${e.name} Betriebsart`);let z=r("button","thermo-boost");z.type="button",z.append(N("mdi:rocket-launch-outline"),r("span","","Boost")),z.title="Boost: Ventil kurz ganz auf",z.addEventListener("click",()=>this.controls.preset(t,"boost"));let T=r("div","thermo-hint"),M=r("div","thermo-note"),B=r("div","thermo-controls");B.append(D,z),w.append(k,B);let C;if(e.goal){let R=r("div","thermo-goal"),A=r("span","thermo-goal-icon");A.append(N("mdi:home-thermometer-outline"));let O=r("div","thermo-goal-text");if(O.append(r("div","thermo-goal-label",e.goal_label||"Raumtemperatur")),e.goal_hint)O.append(r("div","thermo-goal-hint",e.goal_hint));let W=r("span","thermo-goal-value"),Y=X(`${e.goal_label||"Raumtemperatur"} senken`,"mdi:minus",()=>this.stepGoal(_,-1),"thermo-goal-step"),Z=X(`${e.goal_label||"Raumtemperatur"} erhöhen`,"mdi:plus",()=>this.stepGoal(_,1),"thermo-goal-step"),j=r("div","thermo-goal-stepper");j.append(Y,W,Z),R.append(A,O,j),w.append(R),C={row:R,value:W,down:Y,up:Z}}w.append(T,M),i.append(n,w),this.element.append(i);let _={config:e,element:i,dial:n,ring:s,ticks:l,fill:g,now:u,knob:p,mode:h,target:m,nowText:b,down:x,up:v,status:L,modes:D,boost:z,hint:T,note:M,goal:C,range:{min:5,max:30,step:0.5}};return this.bindDrag(_),_}stepGoal(e,t){let i=e.goal,n=e.config.goal,a=n?this.hass?.states[n]:void 0;if(!i||!n||!a||!P(this.hass))return;let s=a.attributes,o=Number(s.step)||0.5,d=Number(s.min??5),l=Number(s.max??30),c=i.pending??Number(a.state);if(!Number.isFinite(c))return;let g=Math.min(l,Math.max(d,Math.round((c+t*o)/o)*o));if(i.pending=g,this.renderGoal(e),i.timer)clearTimeout(i.timer);i.timer=setTimeout(()=>{i.timer=void 0,this.controls.number(n,g).finally(()=>setTimeout(()=>{i.pending=void 0,this.renderGoal(e)},1500))},500)}renderGoal(e){let t=e.goal,i=e.config.goal?this.hass?.states[e.config.goal]:void 0;if(!t)return;let n=t.pending??(i&&Number.isFinite(Number(i.state))?Number(i.state):void 0);y(t.value,oe(n));let a=!!i&&P(this.hass)&&i.state!=="unavailable";t.down.disabled=!a||n!==void 0&&n<=Number(i.attributes.min??-1/0),t.up.disabled=!a||n!==void 0&&n>=Number(i.attributes.max??1/0)}bindDrag(e){let t=(a)=>{let s=e.ring.getBoundingClientRect(),o=(a.clientX-s.left)/s.width*200-100,d=(a.clientY-s.top)/s.height*200-100;return{dx:o,dy:d,d:Math.hypot(o,d)}},i=(a,s)=>No(e.range.min+Ao(a,s)*(e.range.max-e.range.min),e.range.min,e.range.max,e.range.step);e.ring.addEventListener("pointerdown",(a)=>{let s=t(a);if(s.d<56||s.d>104||e.down.disabled)return;a.preventDefault(),e.ring.setPointerCapture(a.pointerId),e.drag=i(s.dx,s.dy),e.element.classList.add("dragging"),this.paint(e)}),e.ring.addEventListener("pointermove",(a)=>{if(e.drag===void 0)return;let s=t(a),o=i(s.dx,s.dy);if(o!==e.drag)e.drag=o,this.paint(e)});let n=()=>{if(e.drag===void 0)return;let a=e.drag;e.drag=void 0,e.element.classList.remove("dragging"),this.controls.set(e.config.entity,a),this.paint(e)};e.ring.addEventListener("pointerup",n),e.ring.addEventListener("pointercancel",n),e.ring.addEventListener("lostpointercapture",n)}set data(e){this.hass=e;for(let t of this.heroes)this.paint(t)}paint(e){let t=this.hass;if(!t)return;let i=t.states[e.config.entity],n=P(t)&&ln(i?.state),a=!n||i.state==="off",s=at(i?.attributes.min_temp)??7,o=at(i?.attributes.max_temp)??30,d=at(i?.attributes.target_temp_step)||0.5;e.range={min:s,max:o,step:d};let l=`${s}|${o}`;if(e.scale!==l)e.scale=l,this.drawTicks(e,s,o);let c=this.controls.target(e.config.entity),g=c&&"temperature"in c?c.temperature:void 0,u=e.drag??g,p=at(i?.attributes.current_temperature),f=Nt(t,e.config),h=ei(t,e.config,f),m=zo(i),b=m.find((z)=>z.mode===i?.state);e.element.classList.toggle("off",a),e.element.classList.toggle("heating",h),e.element.classList.toggle("unavailable",!n);let x=u===void 0?0:dn(u,s,o);V(e.fill,"d",a||u===void 0?"":lr(0,Math.max(x,0.004),80));let v=rt(x,80);if(V(e.knob,"transform",`translate(${v.x.toFixed(2)} ${v.y.toFixed(2)})`),e.knob.style.display=a||u===void 0?"none":"",p!==void 0){let z=rt(dn(p,s,o),80);V(e.now,"cx",z.x.toFixed(2)),V(e.now,"cy",z.y.toFixed(2))}if(e.now.style.display=p===void 0?"none":"",y(e.mode,!n?"Nicht erreichbar":a?"Ausgeschaltet":e.drag!==void 0?"Neues Ziel":"Ziel"),y(e.target,a||u===void 0?n?"Aus":"—":oe(u)),y(e.nowText,p===void 0?"":`${hr(e.config,p,this.opts.roomTemp(e.config.room))||"Jetzt"} ${oe(p)}`),e.dial.setAttribute("aria-valuemin",String(s)),e.dial.setAttribute("aria-valuemax",String(o)),u!==void 0)e.dial.setAttribute("aria-valuenow",String(u)),e.dial.setAttribute("aria-valuetext",oe(u));if(e.down.disabled=e.up.disabled=a||g===void 0,g!==void 0)e.down.disabled||=g<=s,e.up.disabled||=g>=o;let w=pr(t,e.config),k=p!==void 0&&g!==void 0&&p>=g-0.2,E=!n?"Nicht erreichbar":a?"Ausgeschaltet":h?"Heizt gerade":k?"Temperatur erreicht":"Heizt gerade nicht";y(e.status,[E,n&&!a?w?`⚠ ${w}`:f!==void 0?`Ventil ${f} %`:"":""].filter(Boolean).join(" · ")),e.status.classList.toggle("on",h),e.status.classList.toggle("fault",!!w);let L=m.map((z)=>z.mode+":"+z.label).join(",");if(e.modeKey!==L)e.modeKey=L,e.modes.replaceChildren(...m.map((z)=>{let T=r("button","thermo-mode-btn",z.label);return T.type="button",T.dataset.mode=z.mode,T.addEventListener("click",()=>this.controls.setMode(e.config.entity,z.mode)),T}));for(let z of e.modes.children){let T=n&&z.dataset.mode===i?.state;z.classList.toggle("selected",T),z.setAttribute("aria-pressed",String(T)),z.disabled=!n}e.modes.hidden=m.length<2;let H=Array.isArray(i?.attributes.preset_modes)?i.attributes.preset_modes:[],D=i?.attributes.preset_mode==="boost";e.boost.hidden=!H.includes("boost"),e.boost.disabled=!n||a||D,e.boost.classList.toggle("selected",D),y(e.boost.lastElementChild,D?"Boost läuft":"Boost"),y(e.hint,n&&i.state==="auto"&&b?.label==="Wochenplan"?"Eine Änderung gilt bis zum nächsten Schaltpunkt.":""),e.hint.hidden=!e.hint.textContent,y(e.note,w?`⚠ ${w}: Das Ventil meldet keine Öffnung. Am Thermostat die Taste drücken, bis es neu anlernt.`:""),e.note.hidden=!w,this.renderGoal(e)}drawTicks(e,t,i){let n=[];for(let a=Math.ceil(t);a<=Math.floor(i);a++){let s=dn(a,t,i),o=a%5===0,d=rt(s,o?92:93.5),l=rt(s,97.5);n.push(ye("line",{x1:d.x.toFixed(2),y1:d.y.toFixed(2),x2:l.x.toFixed(2),y2:l.y.toFixed(2),class:o?"major":""}))}e.ticks.replaceChildren(...n)}}class pn{controls;element=r("section","klima-section");tiles=[];summary=r("span","klima-summary","Zum Regeln antippen");roomTemp;hass;constructor(e,t,i){this.controls=t;this.roomTemp=i.roomTemp;let n=r("div","section-heading");n.append(r("h2","",i.title),this.summary);let a=r("div","klima-grid");this.element.append(n,a);for(let s of e){let o=i.room(s.room),d=r("button","klima-tile");d.type="button",d.dataset.entity=s.entity,d.classList.toggle("left-out",i.hidden.has(s.entity));let l=r("span","klima-top"),c=r("span","klima-icon");c.append(N(o?.icon||s.icon||"mdi:radiator"));let g=r("span","klima-badge");l.append(c,g);let u=r("span","klima-name",o?.name||s.name),p=r("span","klima-temp"),f=r("span","klima-detail");d.append(l,u,p,f),d.setAttribute("aria-label",`${o?.name||s.name} öffnen`),d.addEventListener("click",()=>i.open(s.room)),a.append(d),this.tiles.push({config:s,element:d,temp:p,detail:f,badge:g})}}set data(e){this.hass=e;for(let t of this.tiles){let i=e.states[t.config.entity],n=P(e)&&ln(i?.state),a=n&&i.state==="off",s=this.controls.target(t.config.entity),o=s&&"temperature"in s?s.temperature:void 0,d=at(i?.attributes.current_temperature),l=Nt(e,t.config),c=ei(e,t.config,l),g=pr(e,t.config);t.element.classList.toggle("heating",c),t.element.classList.toggle("off",!n||a),t.element.classList.toggle("fault",!!g);let u=this.roomTemp(t.config.room)??d,p=hr(t.config,d,u);y(t.temp,u===void 0?"—":oe(u));let f=[!n?"Nicht erreichbar":a?"Aus":"",p&&d!==void 0?`${p} ${oe(d)}`:""];if(n&&!a)f.push(o!==void 0?`Ziel ${oe(o)}`:"",g?`⚠ ${g}`:l!==void 0&&!p?`Ventil ${l} %`:"");y(t.detail,f.filter(Boolean).join(" · ")),y(t.badge,c?"Heizt":""),t.badge.hidden=!c}}}class hn{host;panels=[];rects=new Map;light={x:0,y:0};target={x:0,y:0};raf=0;dirty=!0;pointerInside=!1;release;settle;scrolling=!1;canHover=matchMedia("(hover: hover) and (pointer: fine)").matches;still=matchMedia("(prefers-reduced-motion: reduce)").matches;constructor(e){this.host=e;let t=this.restPoint();this.light={...t},this.target={...t},e.addEventListener("pointermove",this.onMove,{passive:!0}),e.addEventListener("pointerleave",this.onLeave,{passive:!0}),e.addEventListener("click",this.onTap,{passive:!0}),document.addEventListener("scroll",this.onScroll,{passive:!0,capture:!0}),document.addEventListener("scrollend",this.onScrollEnd,{passive:!0,capture:!0}),window.addEventListener("resize",this.invalidate,{passive:!0})}destroy(){if(cancelAnimationFrame(this.raf),this.release)clearTimeout(this.release);if(this.settle)clearTimeout(this.settle);this.host.removeEventListener("pointermove",this.onMove),this.host.removeEventListener("pointerleave",this.onLeave),this.host.removeEventListener("click",this.onTap),document.removeEventListener("scroll",this.onScroll,{capture:!0}),document.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),window.removeEventListener("resize",this.invalidate)}setPanels(e){this.panels=e,this.invalidate()}rest(){if(this.release)return;if(this.canHover&&this.pointerInside)return;this.target=this.restPoint(),this.kick()}restPoint(){let e=new Date,t=Math.max(0,Math.min(1,(e.getHours()+e.getMinutes()/60-7)/13));return{x:innerWidth*(0.08+0.84*t),y:-innerHeight*(0.12+0.3*Math.sin(Math.PI*t))}}invalidate=()=>{this.dirty=!0,this.kick(!0)};onScroll=()=>{if(this.canHover){this.invalidate();return}if(!this.scrolling)this.scrolling=!0,cancelAnimationFrame(this.raf),this.raf=0,this.light={...this.target};if(this.settle)clearTimeout(this.settle);this.settle=setTimeout(this.onScrollEnd,150)};onScrollEnd=()=>{if(!this.scrolling)return;if(this.scrolling=!1,this.settle)clearTimeout(this.settle);this.settle=void 0,this.dirty=!0,this.kick()};onMove=(e)=>{if(e.pointerType==="mouse"&&this.canHover)this.pointerInside=!0,this.target={x:e.clientX,y:e.clientY-120},this.kick()};onLeave=()=>{this.pointerInside=!1,this.target=this.restPoint(),this.kick()};onTap=(e)=>{let t=e.pointerType;if(t?t==="mouse":this.canHover)return;if(!e.clientX&&!e.clientY)return;if(this.target={x:e.clientX,y:e.clientY-60},this.release)clearTimeout(this.release);this.release=setTimeout(()=>{this.release=void 0,this.target=this.restPoint(),this.kick()},1400),this.kick()};rect(e){let t=this.rects.get(e);if(!t||this.dirty){if(this.dirty)this.rects.clear(),this.dirty=!1;t=e.getBoundingClientRect(),this.rects.set(e,t)}return t}kick(e=!1){if(this.raf||this.scrolling)return;this.raf=requestAnimationFrame(()=>this.frame(e))}frame(e){this.raf=0;let t=this.still?1:0.16;this.light.x+=(this.target.x-this.light.x)*t,this.light.y+=(this.target.y-this.light.y)*t;for(let n of this.panels){if(!n.isConnected)continue;let a=this.rect(n);if(a.bottom<-200||a.top>innerHeight+200)continue;let s=a.left+a.width/2,o=a.top+a.height/2,d=s-this.light.x,l=o-this.light.y,c=Math.hypot(d,l)||1,g=n.style;g.setProperty("--px",`${(this.light.x-a.left).toFixed(1)}px`),g.setProperty("--py",`${(this.light.y-a.top).toFixed(1)}px`),g.setProperty("--ang",`${(Math.atan2(-l,-d)*180/Math.PI+90).toFixed(1)}deg`),g.setProperty("--sx",(d/c).toFixed(3)),g.setProperty("--sy",(l/c).toFixed(3))}if(Math.abs(this.target.x-this.light.x)+Math.abs(this.target.y-this.light.y)>0.6&&!e)this.kick()}}var gr=`:host { display: block; height: 100%; container-type: inline-size; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
* { box-sizing: border-box; }
button { font: inherit; color: inherit; cursor: pointer; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
[hidden] { display: none !important; }

.weather {
  height: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: 22px 28px;
  padding: 24px 26px;
  min-width: 0;
}
.left { display: flex; flex-direction: column; gap: 16px; min-width: 0; }

/* Now */
.now { -webkit-appearance: none; appearance: none; border: 0; background: none; padding: 0; text-align: left; display: flex; align-items: center; gap: 18px; border-radius: 22px; }
.glyph { width: 84px; height: 84px; flex: none; display: grid; place-items: center; color: var(--tint); filter: drop-shadow(0 8px 18px color-mix(in srgb, var(--tint) 55%, transparent)); }
.glyph ha-icon { --mdc-icon-size: 76px; }
.reading { display: grid; min-width: 0; }
.temp { font-size: 64px; line-height: .95; font-weight: 300; letter-spacing: -.05em; font-variant-numeric: tabular-nums; }
.cond { font-size: 18px; font-weight: 650; letter-spacing: -.02em; margin-top: 6px; }
.range { font-size: 14px; font-weight: 600; color: var(--muted); margin-top: 2px; white-space: pre; font-variant-numeric: tabular-nums; }

.facts { display: flex; flex-wrap: wrap; gap: 8px; }
.fact { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; padding: 7px 12px 7px 9px; border-radius: 999px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); font-variant-numeric: tabular-nums; }
.fact ha-icon { --mdc-icon-size: 17px; color: var(--muted); transition: transform .6s cubic-bezier(.16, 1, .3, 1); }

/* Hours */
.hours { margin-top: auto; display: grid; grid-auto-flow: column; grid-auto-columns: minmax(46px, 1fr); gap: 2px; overflow-x: auto; scrollbar-width: none; padding: 12px 6px; border-radius: 22px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.hours::-webkit-scrollbar { display: none; }
/* More hours than fit: fade the edge they continue past, so the strip reads as scrollable, not cut off. */
.hours[data-more~='right'] { -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 36px), transparent); mask-image: linear-gradient(to right, #000 calc(100% - 36px), transparent); }
.hours[data-more~='left'] { -webkit-mask-image: linear-gradient(to left, #000 calc(100% - 36px), transparent); mask-image: linear-gradient(to left, #000 calc(100% - 36px), transparent); }
.hours[data-more~='left'][data-more~='right'] { -webkit-mask-image: linear-gradient(to right, transparent, #000 36px, #000 calc(100% - 36px), transparent); mask-image: linear-gradient(to right, transparent, #000 36px, #000 calc(100% - 36px), transparent); }
.hour { display: grid; justify-items: center; gap: 4px; font-variant-numeric: tabular-nums; }
.htime { font-size: 12px; font-weight: 600; color: var(--muted); }
.hour:first-child .htime { color: var(--fg); }
.hglyph { color: var(--tint); }
.hglyph ha-icon { --mdc-icon-size: 24px; }
.rain { font-size: 11.5px; font-weight: 700; color: var(--water); min-height: 13px; }
.htemp { font-size: 15px; font-weight: 650; }

/* Days */
.days { display: grid; align-content: center; gap: 4px; min-width: 0; }
.day { display: grid; grid-template-columns: 52px 30px 44px 30px minmax(60px, 1fr) 30px; align-items: center; gap: 8px; padding: 8px 4px; font-variant-numeric: tabular-nums; }
.day + .day { border-top: 1px solid var(--rim-low); }
.dname { font-size: 15px; font-weight: 650; }
.dglyph { color: var(--tint); display: grid; place-items: center; }
.dglyph ha-icon { --mdc-icon-size: 24px; }
.drain { font-size: 12px; font-weight: 700; color: var(--water); }
.dlow { font-size: 15px; font-weight: 600; color: var(--muted); text-align: right; }
.dhigh { font-size: 15px; font-weight: 650; }
.bar { position: relative; height: 6px; border-radius: 999px; background: var(--track); }
.fill { position: absolute; top: 0; bottom: 0; border-radius: 999px; box-shadow: 0 0 10px -2px rgba(255, 255, 255, .5); }
.dot { position: absolute; top: 50%; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 2px var(--glass-strong), 0 1px 4px rgba(0, 0, 0, .3); }

@container (max-width: 640px) {
  .weather { grid-template-columns: 1fr; }
  .hours { margin-top: 0; }
}
@container (max-width: 380px) {
  .temp { font-size: 52px; }
  .glyph { width: 64px; height: 64px; }
  .glyph ha-icon { --mdc-icon-size: 58px; }
  .day { grid-template-columns: 44px 26px 36px 26px minmax(40px, 1fr) 26px; gap: 6px; }
}
`;var ti={sunny:["mdi:weather-sunny","mdi:weather-night","#ffb340"],"clear-night":["mdi:weather-night","mdi:weather-night","#b7c4ff"],partlycloudy:["mdi:weather-partly-cloudy","mdi:weather-night-partly-cloudy","#ffb340"],cloudy:["mdi:weather-cloudy","mdi:weather-cloudy","#9aa7b9"],fog:["mdi:weather-fog","mdi:weather-fog","#9aa7b9"],rainy:["mdi:weather-rainy","mdi:weather-rainy","#3d9bff"],pouring:["mdi:weather-pouring","mdi:weather-pouring","#2f7fe0"],lightning:["mdi:weather-lightning","mdi:weather-lightning","#ffcc00"],"lightning-rainy":["mdi:weather-lightning-rainy","mdi:weather-lightning-rainy","#ffcc00"],snowy:["mdi:weather-snowy","mdi:weather-snowy","#9fd4ff"],"snowy-rainy":["mdi:weather-snowy-rainy","mdi:weather-snowy-rainy","#9fd4ff"],hail:["mdi:weather-hail","mdi:weather-hail","#9fd4ff"],windy:["mdi:weather-windy","mdi:weather-windy","#7fd1c7"],"windy-variant":["mdi:weather-windy-variant","mdi:weather-windy-variant","#7fd1c7"],exceptional:["mdi:alert-circle-outline","mdi:alert-circle-outline","#ff6b5a"]},ii={sunny:"Sonnig","clear-night":"Klar",partlycloudy:"Teilweise bewölkt",cloudy:"Bewölkt",fog:"Nebel",rainy:"Regen",pouring:"Starkregen",lightning:"Gewitter","lightning-rainy":"Gewitter",snowy:"Schnee","snowy-rainy":"Schneeregen",hail:"Hagel",windy:"Windig","windy-variant":"Windig",exceptional:"Unwetter"};function ur(e){let t=[[-5,[94,92,230]],[3,[90,200,250]],[10,[52,199,89]],[16,[255,214,10]],[22,[255,159,10]],[30,[255,69,58]]];if(e<=t[0][0])return`rgb(${t[0][1]})`;for(let i=1;i<t.length;i++){let[n,a]=t[i],[s,o]=t[i-1];if(e<=n){let d=(e-s)/(n-s);return`rgb(${o.map((l,c)=>Math.round(l+(a[c]-l)*d)).join(",")})`}}return`rgb(${t[t.length-1][1]})`}function Fo(e){let t=e.getHours();return t<7||t>=19}class zt extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};daily=[];hourly=[];fetchedFor="";fetchedAt=0;timer;hoursObserver;updateHourEdges=()=>{let e=this.nodes.hours,t=e.scrollWidth-e.clientWidth,n=getComputedStyle(e).direction==="rtl"?t+e.scrollLeft:e.scrollLeft,a=n>2,s=t-n>2;if(a||s)V(e,"data-more",a?s?"left right":"left":"right");else if(e.hasAttribute("data-more"))e.removeAttribute("data-more")};observeHours(){if(!this.isConnected||!this.nodes.hours||this.hoursObserver||typeof ResizeObserver>"u")return;this.hoursObserver=new ResizeObserver(this.updateHourEdges),this.hoursObserver.observe(this.nodes.hours)}static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.entity?.startsWith("weather."))throw Error("Bitte eine Wetter-Entität wählen.");this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){if(this.build(),this.observeHours(),this.update(),!this.timer)this.timer=setInterval(()=>{this.fetchedAt=0,this.update()},1800000)}disconnectedCallback(){if(this.hoursObserver?.disconnect(),this.hoursObserver=void 0,this.timer)clearInterval(this.timer);this.timer=void 0}getCardSize(){return 5}get entity(){return this.data?.states[this.config.entity]}get locale(){return this.data?.locale?.language||navigator.language}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.entity)return;let e=r("style");e.textContent=gr+ee;let t=r("article","weather light");this.nodes.card=t;let i=r("button","now");i.type="button",i.setAttribute("aria-label","Wetterdetails öffnen"),i.addEventListener("click",()=>K(this,this.config.entity)),this.nodes.glyph=r("span","glyph");let n=r("div","reading");this.nodes.temp=r("span","temp"),this.nodes.cond=r("span","cond"),this.nodes.range=r("span","range"),n.append(this.nodes.temp,this.nodes.cond,this.nodes.range),i.append(this.nodes.glyph,n),this.nodes.facts=r("div","facts"),this.nodes.hours=r("div","hours"),this.nodes.hours.setAttribute("aria-label","Nächste Stunden"),this.nodes.hours.addEventListener("scroll",this.updateHourEdges,{passive:!0}),this.observeHours();let a=r("div","left");a.append(i,this.nodes.facts,this.nodes.hours),this.nodes.days=r("div","days"),this.nodes.days.setAttribute("aria-label","Nächste Tage"),t.append(a,this.nodes.days),this.root.replaceChildren(e,t),this.applyAppearance()}async fetchForecasts(){let e=this.entity;if(!e||!this.data?.callWS)return;let t=`${this.config.entity}|${e.last_changed??""}`;if(this.fetchedFor===t&&Date.now()-this.fetchedAt<1800000)return;this.fetchedFor=t,this.fetchedAt=Date.now();let i=async(n)=>{try{return(await this.data.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:n},target:{entity_id:this.config.entity},return_response:!0}))?.response?.[this.config.entity]?.forecast??[]}catch{return[]}};[this.daily,this.hourly]=await Promise.all([i("daily"),i("hourly")]),this.render()}update(){if(!this.nodes.card||!this.data)return;this.fetchForecasts(),this.render()}look(e="",t=new Date){let[i,n,a]=ti[e]??["mdi:weather-cloudy","mdi:weather-cloudy","#9aa7b9"];return{glyph:Fo(t)?n:i,tint:a}}render(){let e=this.nodes,t=this.entity;if(!e.card||!t)return;let i=t.attributes,n=i.temperature_unit||"°C",a=new Date,s=t.state,o=this.look(s,a);U(e.glyph,o.glyph,()=>[N(o.glyph)]),q(e.glyph,"--tint",o.tint),y(e.temp,Number.isFinite(Number(i.temperature))?`${Math.round(Number(i.temperature))}°`:"–"),y(e.cond,ii[s]??s.replace(/-/g," "));let d=this.daily[0];y(e.range,d?`H ${Math.round(d.temperature??0)}°  L ${Math.round(d.templow??0)}°`:"");let l=JSON.stringify([i.wind_speed,i.wind_bearing,i.wind_speed_unit,i.humidity,i.uv_index]);U(e.facts,l,()=>{let E=[];if(Number.isFinite(Number(i.wind_speed))){let L=r("span","fact"),H=N("mdi:navigation");H.style.transform=`rotate(${(Number(i.wind_bearing)||0)+180}deg)`,L.append(H,r("span","",`${Math.round(Number(i.wind_speed))} ${i.wind_speed_unit||"km/h"}`)),L.title="Wind",E.push(L)}if(Number.isFinite(Number(i.humidity))){let L=r("span","fact");L.append(N("mdi:water-percent"),r("span","",`${Math.round(Number(i.humidity))}%`)),L.title="Luftfeuchte",E.push(L)}if(Number.isFinite(Number(i.uv_index))){let L=r("span","fact");L.append(N("mdi:sun-wireless-outline"),r("span","",`UV ${Math.round(Number(i.uv_index))}`)),L.title="UV-Index",E.push(L)}return E});let c=new Intl.DateTimeFormat(this.locale,{hour:"2-digit"}),g=this.hourly.filter((E)=>new Date(E.datetime).getTime()>a.getTime()-1800000).slice(0,10),u=JSON.stringify([this.locale,g.map((E)=>[E.datetime,this.look(E.condition,new Date(E.datetime)),E.precipitation,E.temperature])]),p=!1;if(U(e.hours,u,()=>(p=!0,g.map((E,L)=>{let H=new Date(E.datetime),D=r("div","hour"),z=this.look(E.condition,H),T=r("span","hglyph");T.style.setProperty("--tint",z.tint),T.append(N(z.glyph));let M=(E.precipitation??0)>=0.2?r("span","rain",`${(E.precipitation??0).toFixed(1)}`):r("span","rain","");return D.append(r("span","htime",L===0?"Jetzt":c.format(H)),T,M,r("span","htemp",`${Math.round(E.temperature??0)}°`)),D}))),e.hours.hidden=!g.length,p)this.updateHourEdges();let f=this.daily.slice(0,6),h=Math.min(...f.map((E)=>E.templow??E.temperature??0)),m=Math.max(...f.map((E)=>E.temperature??0)),b=Math.max(1,m-h),x=new Intl.DateTimeFormat(this.locale,{weekday:"short"}),v=Number(i.temperature),w=JSON.stringify([this.locale,Number.isFinite(v),f]);U(e.days,w,()=>f.map((E,L)=>{let H=new Date(E.datetime),D=r("div","day"),z=this.look(E.condition,new Date(H.setHours(12))),T=r("span","dglyph");T.style.setProperty("--tint",z.tint),T.append(N(z.glyph));let M=E.templow??E.temperature??0,B=E.temperature??0,C=r("span","bar"),_=r("span","fill");if(_.style.left=`${(M-h)/b*100}%`,_.style.right=`${100-(B-h)/b*100}%`,_.style.background=`linear-gradient(90deg, ${ur(M)}, ${ur(B)})`,C.append(_),L===0&&Number.isFinite(v))C.append(r("span","dot"));let R=(E.precipitation??0)>=0.5?`${Math.round(E.precipitation??0)} mm`:"";return D.append(r("span","dname",L===0?"Heute":x.format(new Date(E.datetime))),T,r("span","drain",R),r("span","dlow",`${Math.round(M)}°`),C,r("span","dhigh",`${Math.round(B)}°`)),D}));let k=e.days.querySelector(".dot");if(k)q(k,"left",`${Math.max(0,Math.min(100,(v-h)/b*100))}%`),V(k,"title",`Jetzt ${Math.round(v)}°`);e.days.hidden=!f.length,V(e.card,"aria-label",`Wetter: ${e.temp.textContent}${n.replace("°","")}, ${e.cond.textContent}`)}}var ai,ni,Ht=new Set,gn=!1;function fr(e,t){if(!e.callWS)return;let i=e.connection||e.callWS;if(ni===i){if(ai===void 0&&!gn)Ht.add(t);return}ni=i,ai=void 0,gn=!1,Ht=new Set([t]),Ie=void 0,e.callWS({type:"energy/get_prefs"}).then((n)=>{if(ni!==i)return;ai=n,Ie=void 0;let a=[...Ht];Ht.clear();for(let s of a)s()},()=>{if(ni===i)gn=!0,Ht.clear()})}var Bo=[[/living|lounge|salon|soggiorno|wohnzimmer|sitting/i,"mdi:sofa-outline"],[/kitchen|cucina|küche|keuken|cuisine/i,"mdi:countertop-outline"],[/dining|pranzo/i,"mdi:silverware-fork-knife"],[/bed|camera|schlaf|chambre|slaap/i,"mdi:bed-outline"],[/bath|shower|toilet|wc|bagno|bad\b/i,"mdi:shower"],[/hall|entr|corridor|ingresso|flur|landing|stairs/i,"mdi:door-open"],[/office|studio|study|desk|work/i,"mdi:desk"],[/garage|carport/i,"mdi:garage-variant"],[/garden|terrace|balcon|patio|yard|outdoor|giardino/i,"mdi:flower-outline"],[/kid|child|nursery|baby/i,"mdi:teddy-bear"],[/laundry|utility/i,"mdi:washing-machine"],[/closet|wardrobe|dressing/i,"mdi:wardrobe-outline"],[/gym/i,"mdi:dumbbell"],[/attic|basement|cellar|storage/i,"mdi:archive-outline"]],Po=[[/strip|led|tape/i,"mdi:led-strip-variant"],[/ceiling|pendant|chandelier/i,"mdi:ceiling-light-outline"],[/desk/i,"mdi:desk-lamp"],[/floor/i,"mdi:floor-lamp-outline"],[/lamp/i,"mdi:lamp-outline"],[/spot/i,"mdi:light-recessed"],[/wall|sconce/i,"mdi:wall-sconce-flat-outline"],[/bulb/i,"mdi:lightbulb-outline"]],mr=(e,t,i)=>e.find(([n])=>n.test(t))?.[1]??i,Ie;function br(e,t=[],i){let n=[e.entities,e.devices,e.areas,e.floors,Object.keys(e.states).length],a=t.join("|");if(Ie&&Ie.exclude===a&&Ie.car===i?.device&&Ie.key.every((o,d)=>o===n[d]))return Ie.result;let s=Io(e,new Set(t),i);return Ie={key:n,exclude:a,car:i?.device,result:s},s}function Io(e,t,i){let n=e.entities||{},a=e.devices||{},s=e.areas||{},o=e.floors||{},d=Object.keys(e.states).filter((S)=>!t.has(S)),l=(S)=>{let F=n[S];return!F||!F.hidden&&!F.entity_category},c=(S)=>n[S]?.platform,g=(S)=>{let F=n[S]?.device_id;return F?a[F]:void 0},u=(S)=>{let F=n[S]?.area_id||g(S)?.area_id;return F&&s[F]&&!t.has(F)?F:void 0},p=(S)=>String(e.states[S]?.attributes.friendly_name||S.split(".")[1].replace(/_/g," ")),f=(S,F)=>{let G=p(S).trim(),ie=F?String(s[F]?.name||""):"";if(ie&&G.toLowerCase().startsWith(ie.toLowerCase())&&/^[\s\-–·:]/.test(G.slice(ie.length))){let ce=G.slice(ie.length).replace(/^[\s\-–·:]+/,"");if(ce)return ce.charAt(0).toUpperCase()+ce.slice(1)}return G},h=(S,F,G)=>S.startsWith(F+".")&&S.endsWith(G)?S.slice(F.length+1,-G.length):void 0,m=(S,F,G=[],ie=()=>!0)=>{let ce=d.filter((Ge)=>h(Ge,S,F)!==void 0&&ie(Ge));return ce.find((Ge)=>G.includes(c(Ge)||""))||ce[0]},b={},x={},v=(S,F)=>{let G=F&&u(F);if(G)x[S]=G};b.weather=d.find((S)=>S==="weather.forecast_home")||d.find((S)=>S.startsWith("weather."));let w=d.find((S)=>S.startsWith("vacuum.")&&l(S)),k=m("sensor","_print_status",["bambu_lab"]),E=new Set([w,k].map((S)=>S&&n[S]?.device_id).filter(Boolean)),L=new Set(d.filter((S)=>S.startsWith("camera.")&&!E.has(n[S]?.device_id)).map((S)=>n[S]?.device_id).filter(Boolean)),H=(S)=>c(S)==="tapo_control"||L.has(n[S]?.device_id),D=[];for(let S of d){if(!S.startsWith("light.")||!l(S)||H(S))continue;let F=e.states[S];if(Array.isArray(F.attributes.entity_id)||F.attributes.is_hue_group)continue;let G=u(S);if(!G)continue;let ie=f(S,G);D.push({entity:S,name:ie,room:G,icon:n[S]?.icon||F.attributes.icon||mr(Po,ie,"mdi:lightbulb-outline")})}if(D.length)b.lights=D;let z=[];for(let S of d){if(!S.startsWith("media_player.")||!l(S)||H(S))continue;let F=u(S);if(!F)continue;z.push({entity:S,name:f(S,F),room:F})}if(z.length)b.media=z;let T=[];for(let S of d){if(!S.startsWith("climate.")||!l(S))continue;let F=u(S);if(!F)continue;{let G=n[S]?.device_id,ie=d.filter((ce)=>ce.startsWith("sensor.")&&u(ce)===F&&/heizen|valve|ventil/i.test(ce)&&String(e.states[ce]?.attributes.unit_of_measurement||"")==="%");T.push({entity:S,name:f(S,F),room:F,...ie.length?{valve:ie}:{}})}}if(T.length)b.climate=T;let M=new Set(T.map((S)=>n[S.entity]?.device_id).filter(Boolean)),B={},C=d.filter((S)=>S.startsWith("sensor.")&&l(S)&&e.states[S]?.attributes.device_class==="temperature"&&/°[CF]/.test(String(e.states[S]?.attributes.unit_of_measurement||""))).sort((S,F)=>Number(M.has(n[S]?.device_id))-Number(M.has(n[F]?.device_id)));for(let S of C){let F=u(S);if(F&&!B[F])B[F]=S}if(Object.keys(B).length)b.temperatures=B;b.tv=z.find((S)=>e.states[S.entity]?.attributes.device_class==="tv")?.entity;let _=d.filter((S)=>S.startsWith("switch.")&&c(S)==="lamarzocco"&&l(S)).sort((S,F)=>S.length-F.length)[0]||d.find((S)=>S.startsWith("switch.")&&/lmlm|coffee_machine|linea|micra/.test(S));if(_)b.coffee={entity:_},v("coffee",_);let R=(S)=>{let F=S?.name_by_user?.trim();if(F)return F;let G=S?.name?.trim(),ie=(Ge)=>/^[A-HJ-NPR-Z0-9]{17}$/i.test(Ge);if(G&&!ie(G))return G;let ce=S?.model?.trim();return ce&&!ie(ce)?ce:void 0},A=[],O=["tesla_fleet","teslemetry","tessie","tesla_custom"],W=d.filter((S)=>h(S,"sensor","_battery_range")!==void 0).sort((S,F)=>Number(O.includes(c(F)||""))-Number(O.includes(c(S)||"")));for(let S of W){let F=g(S),G=n[S]?.device_id;if(G&&A.some((ie)=>ie.device===G))continue;A.push({prefix:h(S,"sensor","_battery_range"),device:G,name:R(F)})}let Y=new Map(Object.entries(Xa).map(([S,[F,G]])=>[`${F}:${G}`,S])),Z=new Map;for(let S of d){let F=n[S];if(F?.platform!=="stellantis_vehicles"||!F.translation_key)continue;let G=Y.get(`${S.split(".")[0]}:${F.translation_key}`);if(!G)continue;let ie=F.device_id||"";if(!Z.has(ie))Z.set(ie,{});Z.get(ie)[G]??=S}for(let[S,F]of Z){if(!F.level&&!F.range)continue;let G=a[S];A.push({make:"stellantis",device:S||void 0,entities:F,name:R(G)})}let j=i?A.find((S)=>S.device===i.device):A[0];if(j){b.tesla={...j,...A.length>1?{vehicles:A}:{}};let S=j.entities?.level||j.entities?.range||(j.prefix?`sensor.${j.prefix}_battery_range`:void 0);v("tesla",S)}if(w)b.vacuum=w,v("vacuum",w);if(k){let S=g(k);b.printer={prefix:h(k,"sensor","_print_status"),name:S?.name_by_user||void 0},v("printer",k)}let de=m("sensor","_operation_state",["home_connect"],(S)=>{let F=g(S);return/dish|geschirr|vaisselle|stoviglie|vaatwas|lavavajillas/i.test([S,p(S),F?.name,F?.name_by_user,F?.model].join(" "))});if(de)b.dishwasher=de,v("dishwasher",de);let me=d.find((S)=>S.startsWith("binary_sensor.")&&c(S)==="ping"&&/^binary_sensor\.\d/.test(S))||d.find((S)=>S.startsWith("binary_sensor.")&&c(S)==="ping"),le=m("sensor","_download",["speedtestdotnet"],(S)=>c(S)==="speedtestdotnet"||S.startsWith("sensor.speedtest")),I=m("switch","_enable_ad_blocking",["technitiumdns"]);if(me||le){let S=d.filter((F)=>c(F)==="tailscale"&&h(F,"binary_sensor","_client")!==void 0).map((F)=>{let G=g(F);return{prefix:h(F,"binary_sensor","_client"),name:G?.name_by_user||G?.name||void 0}});b.network={ping:me,speedtest:le?h(le,"sensor","_download"):void 0,dns:I?h(I,"switch","_enable_ad_blocking"):void 0,devices:S.length?S:void 0},v("network",me||le)}let se=Oa(e,t).filter((S)=>!E.has(n[S.entity]?.device_id));if(se.length)b.camera=se.length===1?se[0]:se,v("camera",se[0].entity);if(b.energy=Pa(ai),Object.keys(x).length)b.placement=x;let te=new Set([...D.map((S)=>S.room),...T.map((S)=>S.room),...z.map((S)=>S.room),...se.map((S)=>u(S.entity)).filter((S)=>!!S),...Object.values(x)]),Re=(S)=>{let F=S.floor_id&&o[S.floor_id];return F?Number(F.level??0):0},Oe=Object.values(s).filter((S)=>te.has(S.area_id)).sort((S,F)=>Re(S)-Re(F)).map((S)=>({id:S.area_id,name:String(S.name),icon:S.icon||mr(Bo,String(S.name),"mdi:texture-box")}));if(Oe.length)b.rooms=Oe;return b}var ri={day:1,week:7,month:30};function ue(e){let t=new Date(e);return t.setHours(0,0,0,0),t.getTime()}function he(e,t){let i=new Date(e);return i.setDate(i.getDate()+t),i.setHours(0,0,0,0),i.getTime()}function vr(e,[t,i]){return t<=i?e>=t&&e<i:e>=t||e<i}function yr(e,t){if(t.bands===!1)return"day";if(vr(e,t.peak??[17,19]))return"peak";if(vr(e,t.night??[23,8]))return"night";return"day"}function si(e,t){let i=new Map;for(let o of e){let d=ue(o.start);if(!i.has(d))i.set(d,[]);i.get(d).push(o)}let a=[...i.entries()].filter(([,o])=>o.some((d)=>Number.isFinite(d.change)&&d.change>=0)).sort((o,d)=>d[0]-o[0])[0];if(a)return{day:a[0],complete:a[1].some((o)=>new Date(o.start).getHours()===23)};let s=[...t].reverse().find((o)=>Number.isFinite(o.change)&&o.change>=0);return s?{day:ue(s.start),complete:!0}:void 0}function oi(e,t,i){let n=ri[e],a=he(t,-i*n),s=Array.from({length:n},(o,d)=>he(a,d-(n-1)));return{from:s[0],to:he(a,1),days:s}}var xr=()=>({night:0,day:0,peak:0});function un(e,t,i){let n=new Map(t.map((c)=>[c,{day:c,total:0,bands:xr(),hasData:!1}]));for(let c of e){let g=n.get(ue(c.start));if(!g)continue;g.hasData=!0,g.total+=c.change,g.bands[i(new Date(c.start).getHours())]+=c.change}let a=t.map((c)=>n.get(c)),s=xr(),o=0,d=0,l;for(let c of a){o+=c.total;for(let g of Object.keys(s))s[g]+=c.bands[g];if(c.hasData){if(d++,c.total>0&&(!l||c.total>l.total))l=c}}return{days:a,total:o,bands:s,average:d?o/d:0,peakDay:l?.day,daysWithData:d}}function wr(e,t){if(!e.daysWithData||t.daysWithData<t.days.length/2||!t.average)return null;return Math.round((e.average/t.average-1)*100)}class mn{fetch;done=new Map;pending=new Map;errors=new Map;latest="";constructor(e){this.fetch=e}get(e,t){return this.done.get(`${e}-${t}`)}errorFor(e,t){return this.errors.get(`${e}-${t}`)}clear(){this.done.clear(),this.errors.clear()}async load(e,t,i=!1){let n=`${e}-${t}`;if(this.latest=n,!i&&this.done.has(n)||this.pending.has(n))return!1;let a=this.fetch(e,t).then((s)=>{this.done.set(n,s),this.errors.delete(n)}).catch((s)=>{this.errors.set(n,s?.message||"Energiestatistik konnte nicht gelesen werden.")}).finally(()=>this.pending.delete(n));return this.pending.set(n,a),await a,this.latest===n}}function kr(e,t,i){let n=new Date(t);n.setDate(1),n.setHours(0,0,0,0);let a=n.getTime();if(a<i)return null;let s=new Date(n);s.setMonth(s.getMonth()-1);let o=s.getTime(),d=0;while(he(a,d)<t)d++;let l=he(o,d),c=(g,u)=>e.filter((p)=>{let f=ue(p.start);return f>=g&&f<=u}).reduce((p,f)=>p+f.change,0);return{month:c(a,t),last:o<i?null:c(o,l)}}class fn{element=r("section","energy-flow");nodes={};paths={};config={};hass;from=0;to=0;signature="";observer;visible=!1;listening=!1;visibility=()=>this.element.classList.toggle("flow-visible",this.visible&&!document.hidden);generation=0;cache=new Map;constructor(){this.element.setAttribute("aria-label","Energiequellen");let e=r("div","flow-heading");e.append(r("h3","","Leistung jetzt")),this.nodes.status=r("span","flow-status"),e.append(this.nodes.status);let t=r("div","flow-map"),i=document.createElementNS("http://www.w3.org/2000/svg","svg");i.setAttribute("viewBox","0 0 360 300"),i.setAttribute("preserveAspectRatio","none"),i.setAttribute("aria-hidden","true");let n=document.createElementNS(i.namespaceURI,"defs"),a=document.createElementNS(i.namespaceURI,"marker");for(let[o,d]of Object.entries({id:"energy-arrow",viewBox:"0 0 6 6",refX:"5",refY:"3",markerWidth:"5",markerHeight:"5",orient:"auto-start-reverse"}))a.setAttribute(o,d);let s=document.createElementNS(i.namespaceURI,"path");s.setAttribute("d","M0 0 L6 3 L0 6"),s.setAttribute("fill","context-stroke"),a.append(s),n.append(a),i.append(n);for(let[o,d]of[["solar","M180 66 C180 78 180 85 180 96"],["grid","M96 150 C112 150 113 150 126 150"],["battery","M264 150 C248 150 247 150 234 150"],["charger","M180 204 C180 215 180 222 180 234"],["solarBattery","M206 46 C264 46 294 64 294 114"]]){let l=document.createElementNS(i.namespaceURI,"path");l.setAttribute("d",d),l.setAttribute("class",`flow-line ${o}`),i.append(l),this.paths[o]=l}t.append(i);for(let[o,d,l]of[["solar","Solar","mdi:solar-power"],["grid","Netz","mdi:transmission-tower"],["home","Haus","mdi:home-outline"],["battery","Akku","mdi:battery-high"],["charger","Wallbox","mdi:ev-station"]]){let c=r("button",`flow-node flow-${o}`);c.type="button",c.append(N(l),r("span","flow-name",d),r("strong","flow-value"),r("span","flow-direction")),c.addEventListener("click",()=>{let g=this.config.flow,u=o==="grid"?this.config.power:o==="solar"?g?.solar:o==="battery"?g?.battery:o==="charger"?g?.charger:void 0;if(u)K(c,u)}),t.append(c),this.nodes[o]=c}this.nodes.period=r("p","flow-period"),this.nodes.totals=r("dl","flow-totals"),this.nodes.note=r("p","flow-note"),this.nodes.note.setAttribute("aria-live","polite"),this.nodes.retry=r("button","retry","Nochmal versuchen"),this.nodes.retry.type="button",this.nodes.retry.hidden=!0,this.nodes.retry.addEventListener("click",()=>{this.cache.delete(`${this.from}-${this.to}`),this.renderTotals()}),this.nodes.head=e,this.nodes.map=t,this.element.append(e,t,this.nodes.period,this.nodes.totals,this.nodes.note,this.nodes.retry)}destroy(){this.generation++,this.cache.clear(),this.observer?.disconnect(),this.observer=void 0,document.removeEventListener("visibilitychange",this.visibility),this.listening=!1}update(e,t,i,n){if(!this.listening)if(document.addEventListener("visibilitychange",this.visibility),this.listening=!0,typeof IntersectionObserver<"u")this.observer=new IntersectionObserver((p)=>{this.visible=p.some((f)=>f.isIntersecting),this.visibility()}),this.observer.observe(this.element);else this.visible=!0,this.visibility();this.hass=e,this.config=t,this.from=i,this.to=n;let a=JSON.stringify(t.sources);if(a!==this.signature)this.signature=a,this.generation++,this.cache.clear();let s=qi(e,t),{sources:o,flow:d}=t,l=d?.battery_charge_source,g=(l==="solar"||l!=="grid"&&s.grid!==void 0&&s.grid<=0)&&s.solar!==void 0&&s.solar>10&&s.battery!==void 0&&s.battery<-10?Math.min(s.solar,-s.battery):0;this.renderPath("solarBattery",g,g>0);let u=!1;y(this.nodes.status,e.connection?.connected===!1?"Offline":"Live-Werte");for(let p of["solar","grid","home","battery","charger"]){let f=p==="home"||p==="grid"||p==="solar"&&!!(o?.solar.length||d?.solar)||p==="battery"&&!!(o?.charge.length||o?.discharge.length||d?.battery||d?.battery_level)||p==="charger"&&!!d?.charger,h=this.nodes[p];h.hidden=!f;let m=s[p];if(f&&(m!==void 0||p==="battery"&&s.level!==void 0))u=!0;y(h.querySelector(".flow-value"),xe(m,e.locale?.language));let b="";if(p==="battery")b=[m===void 0?"":m<-10?"Lädt":m>10?"Entlädt":"Ruht",s.level!==void 0?`${Math.round(s.level)}%`:""].filter(Boolean).join(" · ");else if(p==="grid"&&m!==void 0)b=m<-10?"Einspeisung":m>10?"Bezug":"Ruht";if(y(h.querySelector(".flow-direction"),b),p!=="home"){let v=m;if(m!==void 0&&p==="solar")v=m-g;if(m!==void 0&&p==="battery")v=m+g;this.renderPath(p,v,f,m)}let x=p==="grid"?t.power:p==="home"?void 0:p==="battery"?d?.battery:d?.[p];h.disabled=!x}this.nodes.head.hidden=this.nodes.map.hidden=!u,this.renderTotals()}renderPath(e,t,i,n=t){let a=this.paths[e],s=i&&t!==void 0&&Math.abs(t)>10,o=n!==void 0&&n<0;a.toggleAttribute("hidden",!i),a.classList.toggle("running",s),V(a,"data-direction",o?"reverse":"forward"),V(a,"marker-start",s&&o?"url(#energy-arrow)":"none"),V(a,"marker-end",s&&!o?"url(#energy-arrow)":"none")}renderTotals(){let e=this.hass,t=this.config.sources;if(!e)return;let i=this.nodes;if(i.period.hidden=i.totals.hidden=!t,i.retry.hidden=!0,!t){y(i.note,"Für Summen über den Zeitraum bitte Quellen in den Energie-Einstellungen von Home Assistant anlegen.");return}let n=new Intl.DateTimeFormat(e.locale?.language,{day:"numeric",month:"short"}),a=n.format(this.from),s=n.format(this.to-1);y(i.period,`${a===s?a:`${a} – ${s}`} · Energiesummen`);let o=`${this.from}-${this.to}`,d=this.cache.get(o);if(!d||!d.pending&&Date.now()-d.at>1800000)d={...d,at:Date.now(),pending:!0,error:void 0},this.cache.set(o,d),this.fetch(t,o,this.from,this.to,this.generation);let l=d.series?Wa(t,d.series,this.from,this.to):void 0,c=[],g=(p)=>p===void 0?"Kein Wert":`${p.toLocaleString(e.locale?.language,{maximumFractionDigits:1})} kWh`;if(l){if(c.push(["Hausverbrauch",g(l.home)],["Bezogen",g(l.grid)]),t.solar.length)c.push(["Solar erzeugt",g(l.solar)]);if(t.export.length)c.push(["Eingespeist",g(l.export)]);if(t.discharge.length)c.push(["Akku entladen",g(l.discharge)]);if(t.charge.length)c.push(["Akku geladen",g(l.charge)]);c.push(["Autarkie (geschätzt)",l.sufficiency===void 0?"Nicht verfügbar":`${Math.round(l.sufficiency)}%`]);for(let p of l.devices){let f=p.name===p.statistic?e.states[p.statistic]?.attributes.friendly_name||p.name:p.name;c.push([f,g(p.value)])}}let u=c.map((p)=>p[0]).join("\x00");if(i.totals.dataset.rows!==u)i.totals.dataset.rows=u,i.totals.replaceChildren(...c.flatMap(([p])=>[r("dt","",p),r("dd")]));c.forEach(([,p],f)=>y(i.totals.children[f*2+1],p)),y(i.note,d.error?`Quellsummen nicht lesbar: ${d.error}`:d.pending?"Energiequellen werden gelesen…":l&&!l.aligned?"Warte auf passende Messwerte aller Quellen, bevor der Hausverbrauch berechnet wird.":l?.assumedSolarZero?"Solar vor dem ersten Messwert zählt für diese Schätzung als null.":t.devices.length?"Geräte-Messwerte sind im Hausverbrauch enthalten, nicht zusätzlich.":"Autarkie schätzt den Anteil, der ohne direkten Netzbezug gedeckt wurde."),i.retry.hidden=!d.error}async fetch(e,t,i,n,a){let s=this.cache.get(t);try{if(!this.hass?.callWS)throw Error("Home-Assistant-Statistik nicht verfügbar.");let o=await this.hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(i).toISOString(),end_time:new Date(Math.min(n,Date.now())).toISOString(),statistic_ids:Qt(e),period:"hour",types:["change"],units:{energy:"kWh"}});s.series=Object.fromEntries(Qt(e).map((d)=>[d,(o?.[d]||[]).map((l)=>({start:typeof l.start==="number"?l.start:Date.parse(l.start),change:l.change===null||l.change===void 0?NaN:Number(l.change)}))]))}catch(o){s.error=o?.message||"Nochmal versuchen"}if(s.pending=!1,a===this.generation&&t===`${this.from}-${this.to}`)this.renderTotals()}}var _r=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}
* { box-sizing: border-box; }
button { font: inherit; color: inherit; cursor: pointer; -webkit-appearance: none; appearance: none; border: 0; background: none; padding: 0; text-align: left; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }
[hidden] { display: none !important; }

.energy {
  --night: #5ac8fa; --day: #ff9f0a; --peak: #ff6482;
  height: 100%; display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: 18px;
  padding: 22px; color: var(--fg); border-radius: 28px; min-width: 0;
}
.energy.dark { --night: #64d2ff; --day: #ffb340; --peak: #ff7a93; }

header { display: flex; align-items: flex-start; gap: 12px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.when { margin-top: 4px; font-size: 13px; font-weight: 600; color: var(--muted); }
.glyph { width: 40px; height: 40px; flex: none; border-radius: 50%; display: grid; place-items: center; background: var(--well); color: var(--muted); box-shadow: inset 0 0 0 1px var(--rim-low); }
.glyph ha-icon { --mdc-icon-size: 22px; }
.live { display: inline-flex; align-items: center; gap: 7px; height: 32px; margin-top: 4px; padding: 0 12px; border-radius: 999px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); font-size: 13px; font-weight: 650; font-variant-numeric: tabular-nums; white-space: nowrap; }
.live-dot { width: 7px; height: 7px; border-radius: 50%; background: #30d158; box-shadow: 0 0 0 3px rgba(48, 209, 88, .18); }

/* Day | Week | Month, and paging */
.controls { display: flex; align-items: center; gap: 6px; min-width: 0; }
.views { display: inline-flex; padding: 3px; gap: 2px; border-radius: 999px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.view { height: 30px; padding: 0 14px; border-radius: 999px; font-size: 13px; font-weight: 650; color: var(--muted); }
.view[aria-pressed="true"] { color: var(--fg); background: var(--chip, rgba(255, 255, 255, .85)); box-shadow: 0 1px 3px rgba(0, 0, 0, .12); }
.energy.dark .view[aria-pressed="true"] { background: rgba(255, 255, 255, .16); }
.spacer { flex: 1; }
.step { width: 36px; height: 36px; flex: none; border-radius: 50%; display: grid; place-items: center; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.step:disabled { opacity: .35; cursor: default; }
.step ha-icon { --mdc-icon-size: 20px; }

/* The day */
.summary { display: grid; align-content: start; gap: 6px; min-width: 0; }
.figure { display: flex; align-items: baseline; gap: 6px; font-variant-numeric: tabular-nums; }
.kwh { font-size: 52px; font-weight: 300; letter-spacing: -.04em; line-height: 1; }
.unit { font-size: 16px; font-weight: 600; color: var(--muted); }
.compare { font-size: 14px; font-weight: 600; color: var(--muted); }
.compare[data-trend="down"] { color: #248a3d; }
.energy.dark .compare[data-trend="down"] { color: #30d158; }
.compare[data-trend="up"] { color: #c46f00; }
.energy.dark .compare[data-trend="up"] { color: #ffb340; }
.cost { font-size: 20px; font-weight: 600; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.bands { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 8px; }
.band { flex: none; white-space: nowrap; display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px 5px 8px; border-radius: 999px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; }
.band .swatch { width: 8px; height: 8px; border-radius: 50%; background: var(--day); }
.band.night .swatch { background: var(--night); } .band.peak .swatch { background: var(--peak); }
.band-name { color: var(--muted); }

/* Hour by hour */
.hours { display: grid; gap: 6px; padding: 14px 14px 10px; border-radius: 22px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); min-width: 0; }
.hour-bars { height: 110px; display: grid; grid-template-columns: repeat(24, minmax(0, 1fr)); align-items: end; gap: 3px; }
.hour { height: 100%; display: flex; align-items: flex-end; min-width: 0; border-radius: 4px; }
.hour .bar { width: 100%; }
.hour.selected .bar, .range-day.selected .stack { opacity: 1; box-shadow: 0 0 0 2px var(--fg); }
.hour-bars:has(.selected) .hour:not(.selected) .bar, .range-bars:has(.selected) .range-day:not(.selected) .stack { opacity: .45; }
.readout { min-height: 17px; font-size: 12.5px; font-weight: 650; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
.readout.hint { font-weight: 500; color: var(--muted); }
.bar { height: var(--h); min-height: 0; border-radius: 4px 4px 2px 2px; background: var(--day); opacity: .9; }
.bar.night { background: var(--night); } .bar.peak { background: var(--peak); }
.bar.missing { height: 3px; background: var(--track); opacity: 1; }
.ticks { display: flex; justify-content: space-between; font-size: 11px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; }

/* The week and the month */
.month { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 8px; font-size: 13px; font-weight: 600; }
.month-name { color: var(--muted); }
.month-value { font-variant-numeric: tabular-nums; }
.month-compare { color: var(--muted); font-weight: 500; }

/* Day by day (Week and Month) */
.range { display: grid; gap: 6px; padding: 14px 14px 10px; border-radius: 22px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); min-width: 0; }
.plot { position: relative; height: 140px; padding-top: 18px; }
.range-bars, .range-labels { display: grid; grid-template-columns: repeat(var(--n, 7), minmax(0, 1fr)); gap: 3px; }
.range-bars { height: 100%; align-items: end; }
.range-bars.dense, .range-labels.dense { gap: 2px; }
.range-day { position: relative; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; min-width: 0; border-radius: 4px; }
.stack { height: var(--h); min-height: 3px; display: flex; flex-direction: column-reverse; border-radius: 4px 4px 2px 2px; overflow: hidden; opacity: .9; }
.seg { flex-basis: 0; min-height: 0; background: var(--day); }
.seg.night { background: var(--night); } .seg.peak { background: var(--peak); }
.range-day.empty-slot::after { content: ''; height: 3px; border-radius: 2px; background: var(--track); }
.range-day.peak-day .stack { opacity: 1; box-shadow: 0 0 0 2px var(--fg); }
.peak-tag { position: absolute; left: 50%; bottom: calc(var(--h) + 4px); transform: translateX(-50%); font-size: 10.5px; font-weight: 700; color: var(--fg); white-space: nowrap; font-variant-numeric: tabular-nums; pointer-events: none; }
.avg { position: absolute; left: 0; right: 0; bottom: var(--h); border-top: 1.5px dashed color-mix(in srgb, var(--fg) 45%, transparent); pointer-events: none; }
.avg::after { content: attr(data-label); position: absolute; right: 0; bottom: 2px; font-size: 10px; font-weight: 650; color: var(--muted); font-variant-numeric: tabular-nums; }
.range-labels { font-size: 11px; font-weight: 600; color: var(--muted); text-align: center; font-variant-numeric: tabular-nums; }
.range-labels span { overflow: visible; white-space: nowrap; }
.band-share { color: var(--muted); font-weight: 500; }

.empty { margin: 0; font-size: 14px; color: var(--muted); }
.empty:empty { display: none; }
.retry { margin-left: 4px; padding: 4px 10px; border-radius: 999px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); font-size: 13px; font-weight: 650; color: var(--fg); }
.energy[data-empty] > :is(.controls, .summary, .hours, .range) { display: none; }
.energy[data-none] > :is(.summary, .hours, .range) { display: none; }
.energy[data-loading] > :is(.summary, .hours, .range) { opacity: .35; pointer-events: none; transition: opacity .2s; }
.energy:not([data-view="day"]) > .hours, .energy[data-view="day"] > .range { display: none; }

/* Wide: the day, its hours and the week side by side. */
@container (min-width: 760px) {
  .energy { grid-template-columns: minmax(180px, .8fr) minmax(0, 3fr); column-gap: 22px; }
  .energy > header, .energy > .controls, .energy > .empty { grid-column: 1 / -1; }
  .hours { align-self: stretch; grid-template-rows: 1fr auto; }
  .hour-bars { height: auto; min-height: 120px; }
  .range { align-self: stretch; grid-template-rows: 1fr auto; }
  .plot { height: auto; min-height: 140px; }
}

/* A single diagram on the card's glass surface, with a quiet source ledger. */
.flow-host, .grid-label { grid-column: 1 / -1; }
.grid-label, .flow-heading h3 { margin: 0; font-size: 15px; font-weight: 600; }
.grid-label { padding-top: 16px; border-top: 1px solid var(--rim-low); }
.energy[data-empty] > .grid-label, .energy[data-none] > .grid-label { display: none; }
.energy-flow { display: grid; gap: 12px; min-width: 0; }
.flow-heading { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
.flow-status, .flow-period, .flow-note { color: var(--muted); font-size: 12px; margin: 0; line-height: 1.5; }
.flow-status::before { content: ''; display: inline-block; width: 5px; height: 5px; margin-right: 6px; border-radius: 50%; background: #248a3d; vertical-align: middle; }
.flow-map { position: relative; display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); grid-template-rows: 80px 140px 80px; align-items: center; justify-items: center; min-width: 0; }
.flow-map > svg { position: absolute; width: 100%; height: 100%; inset: 0; overflow: visible; pointer-events: none; }
.flow-line { fill: none; stroke: var(--muted); stroke-width: 1.5; opacity: .2; }
.flow-line.running { stroke-dasharray: 3 6; opacity: .6; }
.flow-line.solar, .flow-line.solarBattery { stroke: var(--day); }
.flow-line.battery { stroke: #248a3d; }
.energy.dark .flow-line.battery { stroke: #30d158; }
.flow-node { display: grid; justify-items: center; gap: 3px; min-width: 0; max-width: 100%; padding: 3px; z-index: 1; text-align: center; font-variant-numeric: tabular-nums; background: none; }
.flow-node:disabled { cursor: default; }
.flow-node ha-icon { --mdc-icon-size: 21px; color: var(--muted); }
.flow-solar ha-icon { color: #b16a00; }
.energy.dark .flow-solar ha-icon { color: var(--day); }
.flow-battery ha-icon { color: #248a3d; }
.energy.dark .flow-battery ha-icon { color: #30d158; }
.flow-name { font-size: 12px; color: var(--muted); }
.flow-value { font-size: 18px; font-weight: 600; letter-spacing: -.02em; overflow-wrap: anywhere; }
.flow-direction { font-size: 10px; min-height: 12px; color: var(--muted); white-space: nowrap; }
.flow-solar { grid-area: 1 / 2; }
.flow-grid { grid-area: 2 / 1; }
.flow-home { grid-area: 2 / 2; width: min(108px,100%); aspect-ratio: 1; border-radius: 50%; align-content: center; gap: 2px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.flow-home .flow-value { font-size: 26px; font-weight: 450; letter-spacing: -.03em; }
.flow-home .flow-direction { display: none; }
.flow-home ha-icon { --mdc-icon-size: 19px; }
.flow-battery { grid-area: 2 / 3; }
.flow-charger { grid-area: 3 / 2; }
.flow-period { padding-top: 4px; }
.flow-totals { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: 8px 16px; font-size: 13px; margin: 0; font-variant-numeric: tabular-nums; }
.flow-totals dt { color: var(--muted); overflow-wrap: anywhere; }
.flow-totals dd { margin: 0; font-weight: 550; text-align: right; }
.flow-totals dt:first-of-type, .flow-totals dd:first-of-type { padding-bottom: 10px; margin-bottom: 2px; border-bottom: 1px solid var(--rim-low); color: var(--fg); }
.flow-totals dd:first-of-type { font-size: 20px; letter-spacing: -.02em; font-weight: 600; }
.flow-totals dt:first-of-type { align-self: stretch; display: flex; align-items: center; font-weight: 600; }
.flow-totals:empty { display: none; }
.flow-note { max-width: 58ch; font-size: 11px; }
.energy:has(.flow-host:not([hidden])) > .controls { display: flex; }
.energy:has(.flow-host:not([hidden])) > header .live { display: none; }
@media (prefers-reduced-motion: no-preference) {
  .flow-visible .flow-line.running { animation: energy-flow 2.4s linear infinite; }
  .flow-visible .flow-line.running[data-direction="reverse"] { animation-direction: reverse; }
}
@keyframes energy-flow { to { stroke-dashoffset: -18; } }
@container (min-width: 760px) {
  .energy-flow { grid-template-columns: minmax(0,1.3fr) minmax(0,1fr); column-gap: 40px; align-items: start; }
  .flow-heading { grid-column: 1 / -1; }
  .flow-map { grid-column: 1; grid-row: 2 / 5; }
  .flow-period, .flow-totals, .flow-note, .energy-flow > .retry { grid-column: 2; }
  .energy-flow:has(.flow-map[hidden]) > :is(.flow-period, .flow-totals, .flow-note, .retry) { grid-column: 1 / -1; }
}
.energy:has(.flow-host:not([hidden])) .kwh { font-size: 36px; }
@container (max-width: 420px) {
  .controls { gap: 4px; }
  .view { padding: 0 10px; }
  .step { width: 32px; height: 32px; }
}
`;var Sr=86400000,Yo=1800000;function Xo(e){let t=[...e].sort((n,a)=>n-a),i=t.length>>1;return t.length?t.length%2?t[i]:(t[i-1]+t[i])/2:0}class Dt extends HTMLElement{root=this.attachShadow({mode:"open"});config={statistic:""};data;nodes={};hourly=[];daily=[];costDaily=[];fetchedAt=0;fetching=!1;failed="";tick;view="day";offset=0;selected;windows=new mn(async(e,t)=>{let[i,n]=await Promise.all([this.stats(this.config.statistic,"hour",e,t),this.config.cost?this.stats(this.config.cost,"day",e,t):Promise.resolve([])]);return{hourly:i,cost:n}});dailyFrom=0;heldHeight=0;flowView;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}static getStubConfig(){return{statistic:""}}setConfig(e){if(!e?.statistic)throw Error("Bitte unter „statistic“ den Netzbezug angeben (wie unter Einstellungen → Energie gewählt).");let t=e.statistic!==this.config.statistic||e.cost!==this.config.cost;if(this.config={...e},t)this.fetchedAt=0,this.hourly=[],this.daily=[],this.costDaily=[],this.windows.clear(),this.dailyFrom=0;this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update(),this.tick=setInterval(()=>this.update(),60000)}disconnectedCallback(){if(this.tick)clearInterval(this.tick);this.flowView?.destroy()}getCardSize(){return 5}getGridOptions(){return{columns:12,rows:4,min_columns:6,min_rows:4}}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card)return;let e=r("style");e.textContent=_r+ee;let t=r("article","energy light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2"),this.nodes.when=r("div","when"),n.append(this.nodes.name,this.nodes.when);let a=r("button","live");a.type="button",a.addEventListener("click",()=>K(this,this.config.power??"")),this.nodes.liveValue=r("span","live-value"),a.append(r("span","live-dot"),this.nodes.liveValue),this.nodes.live=a;let s=r("span","glyph");s.append(N("mdi:flash-outline")),i.append(n,a,s);let o=r("div","controls"),d=r("div","views");d.setAttribute("role","group"),d.setAttribute("aria-label","Zeitraum");for(let[x,v]of[["day","Tag"],["week","Woche"],["month","Monat"]]){let w=r("button","view",v);w.type="button",w.dataset.view=x,w.addEventListener("click",()=>this.setView(x)),d.append(w)}let l=r("button","step prev");l.type="button",l.setAttribute("aria-label","Früher"),l.append(N("mdi:chevron-left")),l.addEventListener("click",()=>this.step(-1));let c=r("button","step next");c.type="button",c.setAttribute("aria-label","Später"),c.append(N("mdi:chevron-right")),c.addEventListener("click",()=>this.step(1)),o.append(d,r("span","spacer"),l,c),Object.assign(this.nodes,{views:d,prev:l,next:c});let g=r("section","summary"),u=r("div","figure");this.nodes.kwh=r("span","kwh"),u.append(this.nodes.kwh,r("span","unit","kWh")),this.nodes.compare=r("div","compare"),this.nodes.cost=r("div","cost"),this.nodes.bands=r("div","bands"),this.nodes.month=r("div","month"),g.append(u,this.nodes.compare,this.nodes.cost,this.nodes.bands,this.nodes.month);let p=r("section","hours");p.setAttribute("aria-label","Stunde für Stunde"),this.nodes.hourBars=r("div","hour-bars");let f=r("div","ticks");for(let x of["00","06","12","18","24"])f.append(r("span","",x));p.append(this.nodes.hourBars,f),this.nodes.hours=p;let h=r("section","range");h.setAttribute("aria-label","Tag für Tag");let m=r("div","plot");this.nodes.rangeBars=r("div","range-bars"),this.nodes.avg=r("div","avg"),m.append(this.nodes.rangeBars,this.nodes.avg),this.nodes.rangeLabels=r("div","range-labels"),h.append(m,this.nodes.rangeLabels),this.nodes.range=h,this.nodes.readout=r("div","readout"),this.nodes.readout.setAttribute("aria-live","polite"),this.nodes.hourBars.addEventListener("click",(x)=>this.tap(x,"hour")),this.nodes.rangeBars.addEventListener("click",(x)=>this.tap(x,"day")),this.nodes.empty=r("p","empty"),this.nodes.flowHost=r("div","flow-host");let b=r("h3","grid-label","Netzbezug");this.nodes.gridLabel=b,t.append(i,o,this.nodes.flowHost,b,g,p,h,this.nodes.empty),t.addEventListener("click",(x)=>{if(this.selected===void 0)return;if(x.composedPath().some((v)=>v===this.nodes.hourBars||v===this.nodes.rangeBars))return;this.selected=void 0,this.render()}),this.root.replaceChildren(e,t),this.applyAppearance()}locale(){return this.data?.locale?.language||navigator.language}money(e){let t=this.data?.config?.currency||"EUR";try{return new Intl.NumberFormat(this.locale(),{style:"currency",currency:t}).format(e)}catch{return e.toFixed(2)}}band(e){return yr(e,this.config)}async stats(e,t,i,n){return((await this.data.callWS({type:"recorder/statistics_during_period",start_time:new Date(i).toISOString(),end_time:new Date(n).toISOString(),statistic_ids:[e],period:t,types:["change"],units:{energy:"kWh"}}))?.[e]||[]).filter((s)=>s.change!==null&&s.change!==void 0&&Number.isFinite(Number(s.change))).map((s)=>({start:typeof s.start==="number"?s.start:Date.parse(s.start),change:Number(s.change)}))}async refresh(){if(this.fetching||!this.data?.callWS)return;this.fetching=!0,this.fetchedAt=Date.now();try{let e=Date.now(),t=ue(e),[i,n,a]=await Promise.all([this.stats(this.config.statistic,"hour",t-4*Sr,e),this.stats(this.config.statistic,"day",he(t,-70),e),this.config.cost?this.stats(this.config.cost,"day",he(t,-70),e):Promise.resolve([])]);this.hourly=i,this.daily=n,this.costDaily=a,this.failed="",this.dailyFrom=he(t,-70);let s=si(this.hourly,this.daily);if(s&&(this.view!=="day"||this.offset>0)){let o=this.shownRange(s.day);if(o.to>he(t,-4))this.loadWindow(o.from,o.to,!0)}}catch(e){this.failed=e?.message||"Energiestatistik konnte nicht gelesen werden."}finally{this.fetching=!1,this.render()}}shownRange(e){let t=oi(this.view,e,this.offset);return{shown:t,from:he(t.from,-ri[this.view]),to:t.to}}cached(e,t){return this.windows.get(e,t)}async loadWindow(e,t,i=!1){if(!this.data?.callWS)return;if(await this.windows.load(e,t,i))this.render()}showError(e,t){let i=this.nodes,n=this.windows.errorFor(e,t);if(!n)return!1;return i.card.toggleAttribute("data-none",!0),this.loading(!1),U(i.empty,`error ${e}-${t} ${n}`,()=>{let a=r("button","retry","Nochmal versuchen");return a.type="button",a.addEventListener("click",()=>{y(i.empty,"Zähler wird gelesen…"),this.loadWindow(e,t)}),[`Zähler nicht lesbar: ${n} `,a]}),i.prev.disabled=!1,!0}update(){if(!this.nodes.card)return;if(y(this.nodes.name,this.config.name||"Strom"),this.nodes.gridLabel)y(this.nodes.gridLabel,this.config.sources&&this.config.sources.grid.length>1?"Netzbezug · Hauptzähler":"Netzbezug");let e=this.data?Se(this.data,this.config.power):void 0;if(this.nodes.live.hidden=e===void 0,e!==void 0)y(this.nodes.liveValue,`${xe(e,this.locale())}${e<0?" Einspeisung":" jetzt"}`);if(this.data&&Date.now()-this.fetchedAt>Yo)this.refresh();this.render()}tap(e,t){let i=e.target.closest("button"),n=Number(t==="hour"?i?.dataset.t:i?.dataset.day);if(!i||!Number.isFinite(n))return;if(this.selected!==n){this.selected=n,this.render();return}if(t==="hour"){this.selected=void 0,this.render();return}let a=si(this.hourly,this.daily);if(!a)return;let s=0;while(he(n,s)<a.day)s++;this.view="day",this.offset=s,this.selected=void 0,this.render()}showSelection(e,t){let i=this.nodes;if(i.readout.parentElement!==e)e.prepend(i.readout);let n="";for(let a of Array.from(t.children)){let s=this.selected!==void 0&&Number(a.dataset.t??a.dataset.day)===this.selected;if(a.classList.toggle("selected",s),V(a,"aria-pressed",String(s)),s)n=a.getAttribute("aria-label")||""}y(i.readout,n||(t===i.rangeBars?"Tag antippen für Details, nochmal für Stunden":"Stunde antippen für Details")),i.readout.classList.toggle("hint",!n)}setView(e){this.view=e,this.offset=0,this.selected=void 0,this.render()}step(e){this.offset=Math.max(0,this.offset-e),this.selected=void 0,this.render()}span(e,t){let i=this.locale(),n=new Date(e).getMonth()===new Date(t).getMonth(),a=new Intl.DateTimeFormat(i,{day:"numeric"}),s=new Intl.DateTimeFormat(i,{day:"numeric",month:"short"});return n?`${a.format(e)}–${s.format(t)}`:`${s.format(e)} – ${s.format(t)}`}renderRange(e,t){let i=this.nodes,n=i.card,a=ri[this.view],s=e.shown.days[a-1];y(i.when,`${this.offset===0?`Letzte ${a} Tage · `:""}${this.span(e.shown.from,s)}`),i.compare.hidden=i.cost.hidden=i.bands.hidden=i.month.hidden=!0;let o=this.cached(e.from,e.to);if(!o){if(this.showError(e.from,e.to))return;this.loadWindow(e.from,e.to),this.loading(!0,this.heldHeight),i.prev.disabled=!1,y(i.empty,"Zähler wird gelesen…");return}this.loading(!1);let d=un(o.hourly,e.shown.days,(w)=>this.band(w));if(i.prev.disabled=!d.daysWithData,n.toggleAttribute("data-none",!d.daysWithData),y(i.empty,d.daysWithData?"":"Keine Messwerte für diesen Zeitraum."),y(i.kwh,t(d.total)),!d.daysWithData)return;let l=this.locale(),c=e.shown.days[a-1],g=un(o.hourly,oi(this.view,he(c,-a),0).days,(w)=>this.band(w)),u=wr(d,g);if(i.compare.hidden=u===null,u!==null){let w=`die ${a} Tage davor`;y(i.compare,Math.abs(u)<5?`Etwa gleich wie ${w}`:`${Math.abs(u)}% ${u<0?"weniger":"mehr"} als ${w}`),i.compare.dataset.trend=Math.abs(u)<5?"same":u<0?"down":"up"}let p=new Set(e.shown.days),f=o.cost.filter((w)=>p.has(ue(w.start))).reduce((w,k)=>w+k.change,0);if(i.cost.hidden=!this.config.cost||!f,!i.cost.hidden)y(i.cost,this.money(f));this.renderBands(d.bands,d.total,t);let h=Math.max(0.0001,...d.days.map((w)=>w.total)),m=new Intl.DateTimeFormat(l,{weekday:"narrow"}),b=new Intl.DateTimeFormat(l,{day:"numeric"}),x=new Intl.DateTimeFormat(l,{weekday:"short",day:"numeric",month:"short"});q(i.rangeBars,"--n",String(a)),q(i.rangeLabels,"--n",String(a));for(let w of[i.rangeBars,i.rangeLabels])w.classList.toggle("dense",a>7);if(i.rangeBars.children.length!==a)i.rangeBars.replaceChildren(...d.days.map(()=>{let w=r("button","range-day");w.type="button";let k=r("span","stack");for(let E of["night","day","peak"])k.append(r("span",`seg ${E}`));return w.append(k,r("span","peak-tag")),w}));d.days.forEach((w,k)=>{let E=i.rangeBars.children[k],[L,H]=Array.from(E.children);V(E,"data-day",String(w.day));let D=this.config.bands===!1||!w.total?"":` · Nacht ${t(w.bands.night)} · Tag ${t(w.bands.day)} · Spitze ${t(w.bands.peak)}`,z=`${x.format(w.day)} · ${w.hasData?`${t(w.total)} kWh${D}`:"kein Wert"}`;V(E,"title",z),V(E,"aria-label",z);let T=w.hasData&&w.day===d.peakDay;if(E.classList.toggle("empty-slot",!w.hasData),E.classList.toggle("peak-day",T),L.toggleAttribute("hidden",!w.hasData),H.toggleAttribute("hidden",!T),!w.hasData)return;let M=`${Math.max(3,w.total/h*100)}%`;if(q(L,"--h",M),["night","day","peak"].forEach((B,C)=>{let _=L.children[C];if(_.toggleAttribute("hidden",!w.bands[B]),w.bands[B])q(_,"flex-grow",String(w.bands[B]))}),T)y(H,t(w.total)),q(H,"--h",M)}),q(i.avg,"--h",`${d.average/h*100}%`),V(i.avg,"title",`Ø ${t(d.average)} kWh pro Tag`),V(i.avg,"data-label",`Ø ${t(d.average)}`),this.showSelection(i.range,i.rangeBars);let v=d.days.map((w,k)=>a===7?m.format(w.day):(a-1-k)%5===0?b.format(w.day):"");U(i.rangeLabels,JSON.stringify(v),()=>v.map((w)=>r("span","",w)))}renderBands(e,t,i){let n=this.nodes;if(n.bands.hidden=this.config.bands===!1||!t,n.bands.hidden)return;let a=this.view!=="day",s=["night","day","peak"];U(n.bands,a?"with share":"plain",()=>s.map((o)=>{let d=r("span",`band ${o}`);if(d.append(r("span","swatch"),r("span","band-name",o==="night"?"Nacht":o==="day"?"Tag":"Spitze"),r("span","band-value")),a)d.append(r("span","band-share"));return d})),s.forEach((o,d)=>{let l=n.bands.children[d];if(y(l.querySelector(".band-value"),i(e[o])),a)y(l.querySelector(".band-share"),`${Math.round(e[o]/t*100)}%`)})}loading(e,t=0){let i=this.nodes.card;i.toggleAttribute("data-loading",e),i.style.minHeight=e?`${Math.max(t,parseFloat(i.style.minHeight)||0)}px`:""}render(){let e=this.nodes;if(!e.card)return;this.heldHeight=e.card.offsetHeight;let t=si(this.hourly,this.daily),i=this.config.sources,n=!!this.config.flow||!!(i&&(i.solar.length||i.discharge.length||i.charge.length||i.export.length||i.devices.length));if(e.flowHost.hidden=!n,n&&this.data){if(!this.flowView)this.flowView=new fn,e.flowHost.append(this.flowView.element);let C=oi(this.view,t?.day??ue(Date.now()),this.offset);this.flowView.update(this.data,this.config,C.from,C.to)}let a=e.card;if(a.toggleAttribute("data-empty",!t),!t){y(e.when,this.fetching||!this.fetchedAt?"Zähler wird gelesen…":""),y(e.empty,this.failed||(this.fetching||!this.fetchedAt?"":"Noch keine Messwerte für diesen Zeitraum."));return}let s=this.locale(),o=(C,_=1)=>C.toLocaleString(s,{minimumFractionDigits:_,maximumFractionDigits:_});for(let C of Array.from(e.views.children))V(C,"aria-pressed",String(C.dataset.view===this.view));e.next.disabled=this.offset===0,a.dataset.view=this.view;let d=this.shownRange(t.day);if(this.view!=="day"){this.renderRange(d,o);return}e.month.hidden=!1;let l=d.shown.days[d.shown.days.length-1],c;if(this.offset===0)c=this.hourly.filter((C)=>ue(C.start)===l);else{let C=this.cached(d.from,d.to);if(!C&&this.showError(d.from,d.to))return;if(!C)this.loadWindow(d.from,d.to);c=(C?.hourly??[]).filter((_)=>ue(_.start)===l)}let g=this.offset>0||t.complete,u=this.offset>0&&!this.cached(d.from,d.to),p=this.offset>0&&!u&&!c.length;e.prev.disabled=p,a.toggleAttribute("data-none",p),this.loading(u,this.heldHeight),y(e.empty,p?"Keine Messwerte für diesen Tag.":u?"Zähler wird gelesen…":"");let f=ue(Date.now()),h=l===f?"Heute":l===he(f,-1)?"Gestern":new Intl.DateTimeFormat(s,{weekday:"long",day:"numeric",month:"short"}).format(l);y(e.when,this.offset>0?h:`${h}${g?"":" bisher"} · ${l>=he(f,-1)?"letzter Messwert":"letzter Zählerstand"}`);let m=c.length?c.reduce((C,_)=>C+_.change,0):this.daily.find((C)=>ue(C.start)===l)?.change??0;y(e.kwh,o(m));let b=this.daily.filter((C)=>{let _=ue(C.start);return _<l&&_>=l-28*Sr&&C.change>0}).map((C)=>C.change),x=Xo(b);if(e.compare.hidden=!g||b.length<5||!x,!e.compare.hidden){let C=Math.round((m/x-1)*100);y(e.compare,Math.abs(C)<5?`Etwa üblich: ${o(x)} kWh`:`${Math.abs(C)}% ${C<0?"unter":"über"} deinen üblichen ${o(x)} kWh`),e.compare.dataset.trend=Math.abs(C)<5?"same":C<0?"down":"up"}let v=this.costDaily.find((C)=>ue(C.start)===l)?.change;if(e.cost.hidden=v===void 0||!v,!e.cost.hidden)y(e.cost,this.money(v));let w=Array(24).fill(NaN);for(let C of c){let _=new Date(C.start).getHours();w[_]=(w[_]||0)+C.change}let k=Math.max(0.0001,...w.filter((C)=>!Number.isNaN(C))),E={night:0,day:0,peak:0};if(e.hourBars.children.length!==w.length)e.hourBars.replaceChildren(...w.map(()=>{let C=r("button","hour");return C.type="button",C.append(r("span","bar")),C}));w.forEach((C,_)=>{let R=this.band(_),A=e.hourBars.children[_],O=A.firstElementChild;if(V(A,"data-t",String(new Date(l).setHours(_))),V(O,"class",`bar ${R}${Number.isNaN(C)?" missing":""}`),!Number.isNaN(C))E[R]+=C;q(O,"--h",`${Number.isNaN(C)?0:Math.max(3,C/k*100)}%`);let W=`${String(_).padStart(2,"0")}:00 · ${Number.isNaN(C)?"kein Wert":o(C,2)+" kWh"}`;V(A,"title",W),V(A,"aria-label",W)}),V(e.hourBars,"aria-label",`Stärkste Stunde ${String(w.indexOf(k)).padStart(2,"0")}:00 Uhr`),this.renderBands(E,c.length?m:0,o),this.showSelection(e.hours,e.hourBars);let L=kr(this.daily,l,this.dailyFrom);if(e.month.hidden=!L,!L)return;let{month:H,last:D}=L,z=new Intl.DateTimeFormat(s,{month:"long"}).format(l),T=D?Math.round((H/D-1)*100):0,M=D?Math.abs(T)<3?"wie letzten Monat":`${Math.abs(T)}% ${T<0?"weniger":"mehr"} als letzten Monat`:"",B=`${o(H,0)} kWh`;U(e.month,JSON.stringify([z,B,M]),()=>[r("span","month-name",z),r("span","month-value",B),...M?[r("span","month-compare",M)]:[]])}}function Ko(e){return Math.abs(e.delta)>400&&!e.intended&&!e.touching&&!e.dragging&&e.msSinceInput>150&&e.msSinceTap>150&&e.msSinceTap<=2000&&e.msSinceUpdate<=1500&&e.msSinceScroll>=150&&e.msSinceRestore>1500}var Er=["touchstart","touchmove","wheel","keydown","pointerdown","pointermove"],Lr=["touchend","touchcancel","pointerup","pointercancel","click"],jo=new Set(["touchend","pointerup","click"]),Vo=["hidden","class","style"];class bn{dragging;now;last=new WeakMap;lastInput=-1/0;lastTap=-1/0;lastUpdate=-1/0;lastRestore=-1/0;ownUntil=-1/0;pointers=new Set;fingers=0;on=!1;frame=0;roots=[];observer;attrs=new WeakMap;constructor(e=()=>!1,t=()=>performance.now()){this.dragging=e;this.now=t}start(){if(this.on)return;this.on=!0;let e={capture:!0,passive:!0};document.addEventListener("scroll",this.onScroll,e);for(let i of Er)document.addEventListener(i,this.onInput,e);for(let i of Lr)document.addEventListener(i,this.onRelease,e);let t=document.scrollingElement;if(t)this.last.set(t,{top:t.scrollTop,at:-1/0});this.observe()}stop(){if(!this.on)return;this.on=!1;let e={capture:!0};document.removeEventListener("scroll",this.onScroll,e);for(let t of Er)document.removeEventListener(t,this.onInput,e);for(let t of Lr)document.removeEventListener(t,this.onRelease,e);if(this.pointers.clear(),this.fingers=0,this.frame)cancelAnimationFrame(this.frame);this.frame=0,this.observer?.disconnect()}watch(e){let t=e.filter((i)=>!!i);if(t.length===this.roots.length&&t.every((i,n)=>i===this.roots[n]))return;if(this.roots=t,this.on)this.observe()}ownScroll(e){this.ownUntil=this.now()+1200,e()}observe(){this.observer??=new MutationObserver((e)=>{if(this.changed(e))this.lastUpdate=this.now()}),this.observer.disconnect();for(let e of this.roots)this.observer.observe(e,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeOldValue:!0,attributeFilter:Vo})}changed(e){let t=!1;for(let i of e){if(i.type!=="attributes"){t=!0;continue}let n=i.attributeName,a=i.target.getAttribute(n),s=this.attrs.get(i.target);if(!s)this.attrs.set(i.target,s=new Map);let o=s.has(n)?s.get(n):i.oldValue;if(s.set(n,a),o!==a)t=!0}return t}onInput=(e)=>{if(this.lastInput=this.now(),e.type==="pointerdown"){let t=e;if(t.isPrimary)this.pointers.clear();this.pointers.add(t.pointerId)}else if(e.type==="touchstart"||e.type==="touchmove")this.fingers=e.touches?.length??1};onRelease=(e)=>{if(this.lastInput=this.now(),jo.has(e.type))this.lastTap=this.lastInput;if(e.type==="pointerup"||e.type==="pointercancel")this.pointers.delete(e.pointerId);else if(e.type!=="click")this.fingers=e.touches?.length??0};onScroll=(e)=>{let t=e.target===document||e.target===document.documentElement||e.target===document.body?document.scrollingElement:e.target;if(!t||typeof t.scrollTop!=="number")return;let i=this.now(),n=t.scrollTop,a=this.last.get(t);if(this.last.set(t,{top:n,at:i}),!a)return;if(!Ko({delta:n-a.top,msSinceInput:i-this.lastInput,msSinceTap:i-this.lastTap,msSinceUpdate:i-this.lastUpdate,msSinceScroll:i-a.at,msSinceRestore:i-this.lastRestore,intended:i<this.ownUntil,touching:this.pointers.size>0||this.fingers>0,dragging:this.dragging()}))return;this.lastRestore=i,this.frame=requestAnimationFrame(()=>{this.frame=0,t.scrollTop=a.top})}}var Mr={tv:"living_room",coffee:"kitchen",dishwasher:"kitchen",vacuum:"studio",tesla:"garage",printer:"studio",network:"hallway",energy:"",camera:""},Cr=["#ff9f0a","#30d158","#bf5af2","#0a84ff","#64d2ff","#ff6482","#5e5ce6","#8e8e93"],vn=[["onyx","Onyx"],["stone","Stein"],["coffee","Kaffee"],["sky","Tageszeit"]],xn="2";function Go(e){if(e>=21||e<5)return["#0c1030","#3a2a7a","#14407a","#5a2a6e","#07091c"];if(e<8)return["#ffb49a","#c8a6ff","#8fc6ff","#ffd8a8","#e9b8c8"];if(e<17)return["#5fb0ff","#a6ecff","#b7a0ff","#ffd2e2","#8fbff5"];return["#6a45ff","#d04fd8","#ff7d98","#2f6df2","#7b4fe0"]}var Uo=new Set(["hui-card-preview","hui-dialog-edit-card","hui-card-element-editor","hui-card-options","hui-card-edit-mode"]);class yn extends HTMLElement{root=this.attachShadow({mode:"open"});scrollGuard=new bn(()=>!!this.root.querySelector(".dragging"));config={};userConfig={};data;room="home";allRooms=[];areaRooms=[];prefs=Ue("flatwhite-home");nodes={};lightTiles=[];groupToggles=[];navs=[];coffee;tesla;vacuumCard;printerCard;networkCard;energyCard;cameraCard;tvCard;dishCard;climateSection;extras=[];tmSig="";tmAt=0;selectedMedia="";selectedCar="";selectedCameras={};mediaSelect;pending=new Set;mediaNodes={};glanceNodes=[];swatches=[];lighting;weatherCard;roomRows=[];speakerButtons=[];actSig="";armedAll=0;shownRoom="";pillFrom;litBefore=new Map;clock;revision="";session;restoreChecked=!1;inPreview=!1;inEditMode=!1;foundPlacement={};climateControls=new sn(()=>this.data,()=>{if(this.climateSection&&this.data)this.climateSection.data=this.data},(e)=>{this.nodes.error.textContent=e,this.nodes.error.hidden=!1});static getStubConfig(){return{}}setConfig(e){if(e.car&&(typeof e.car.device!=="string"||!e.car.device.trim()))throw Error("car.device muss eine Geräte-ID aus Home Assistant sein");Rn(e.photos),this.selectedCar="",this.selectedCameras={},this.userConfig={...e},this.config=this.resolve(this.live()),this.selectedMedia=this.config.media?.[0]?.entity||"",this.revision="",this.build(),this.update()}set preview(e){if(this.inPreview===!!e)return;this.inPreview=!!e,this.build(),this.update()}get preview(){return this.inPreview}set editMode(e){if(this.inEditMode===!!e)return;this.inEditMode=!!e,this.build(),this.update()}get editMode(){return this.inEditMode}inEditor(){if(this.inPreview||this.inEditMode||this.hasAttribute("preview"))return!0;let e=this;while(e){if(e instanceof Element&&(Uo.has(e.localName)||e.editMode===!0||e.lovelace?.editMode))return!0;e=e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}return!1}set hass(e){if(this.data=e,this.restoreSession(),this.userConfig.discover!==!1)fr(e,this.energyReady);this.config=this.resolve(this.live()),this.build(),this.update()}energyReady=()=>{this.config=this.resolve(this.live()),this.build(),this.update()};resolve(e=this.userConfig){let t=this.merge(e),i=ya(t.rooms||[],t.customise);this.allRooms=i.all,this.areaRooms=t.rooms||[];let n={...t,rooms:i.visible};if(!this.session){if(t.lights)n.lights=Vt(t.lights,t.customise);if(t.media)n.media=Vt(t.media,t.customise);if(t.climate)n.climate=Vt(t.climate,t.customise)}return n}live(){return this.session?this.session.preview(this.userConfig):this.userConfig}restoreSession(){if(!this.isConnected||this.restoreChecked||this.session||!this.data?.user?.is_admin||this.inEditor())return;this.restoreChecked=!0;let e=$a(Zt(),qt(location.pathname));if(!e.length)return;let t=new Ut;for(let i of e)t.add(i);this.session=t,this.room="home"}get customising(){return!!this.session}enterCustomise(){if(this.session||!this.data?.user?.is_admin||this.inEditor())return;this.session=new Ut,this.room="home",this.rerender(),this.root.querySelector(".customise-action.primary")?.focus()}async leaveCustomise(e){let t=this.session;if(!t||t.saving)return;if(!e||!t.edits.length||!this.data){this.leave();return}t.saving=!0,t.error=void 0,t.fallback=void 0,this.rerender();let i=await Na(this.data,t.edits,{card:this.userConfig});if(t.saving=!1,this.session!==t)return;if(i.ok){this.userConfig=t.preview(this.userConfig),this.leave();return}if(i.reason==="error")t.error=i.message||"unbekannter Fehler";else t.fallback=i;this.rerender()}leave(){this.session=void 0,Aa(Zt(),qt(location.pathname)),this.rerender(),this.root.querySelector(".customise-button")?.focus()}rerender(){this.config=this.resolve(this.live()),this.revision="",this.build(),this.update()}merge(e=this.userConfig){if(this.foundPlacement={},!this.data)return{...e};if(e.discover===!1&&!e.car)return this.withChargers({...e,camera:this.normalizeCameras(e.camera)},e);let t=br(this.data,e.exclude,e.car),i=e.discover===!1?{tesla:t.tesla}:{...t},n={...e};if(e.car)n.tesla=i.tesla,n.car_battery=void 0,n.car_charging=void 0;for(let[a,s]of Object.entries(i))if(s!==void 0&&n[a]===void 0)n[a]=s;if(t.energy&&e.discover!==!1){if(n.energy={...t.energy,...e.energy,flow:e.energy?.flow},e.energy?.statistic&&e.energy.statistic!==t.energy.statistic)n.energy.sources={...t.energy.sources,grid:[e.energy.statistic]}}if(e.camera&&e.discover!==!1){let a=this.normalizeCameras(e.camera),s=Array.isArray(a)?a[0]:a,o=s?.entity?this.data.entities?.[s.entity]:void 0,d=o?.area_id||this.data.devices?.[o?.device_id]?.area_id,l={...i.placement};if(delete l.camera,d)l.camera=d;i.placement=l}if(n.camera=this.normalizeCameras(n.camera),!e.rooms&&e.discover!==!1){let a=Array.isArray(n.camera)?n.camera:n.camera?[n.camera]:[],s=new Set(a.map((l)=>Vi(this.data,l,e.placement?.camera))),o=new Set((n.rooms||[]).map((l)=>l.id)),d=Object.values(this.data.areas||{}).filter((l)=>s.has(l.area_id)&&!o.has(l.area_id)).map((l)=>({id:String(l.area_id),name:String(l.name),icon:l.icon||"mdi:cctv"}));if(d.length)n.rooms=[...n.rooms||[],...d]}if(i.placement){let a=new Set((n.rooms||[]).map((s)=>s.id));this.foundPlacement=Object.fromEntries(Object.entries(i.placement).filter(([,s])=>a.has(s))),n.placement={...this.foundPlacement,...e.placement}}return this.withChargers(n,e)}withChargers(e,t){if(!e.tesla||!this.data)return e;let i=e.tesla,n=((i.vehicles?.length)?i.vehicles:[i]).map((o)=>({...o,charger:(o.device?t.car?.chargers?.[o.device]:void 0)??(o.device===t.car?.device?t.car?.charger:void 0)??o.charger})),a={candidates:Ya(this.data,e.energy?.flow?.charger,e.energy?.sources,t.exclude),cars:n.map((o)=>{let d=Qe(o);return{key:St(o),make:Et(o),plugged:d.plugged,charging:d.charging,charger:o.charger}})},s=n.find((o)=>St(o)===St(i))||i;return{...e,tesla:{...s,chargerContext:a,...i.vehicles?{vehicles:n}:{}}}}normalizeCameras(e){if(!e||!this.data)return e;return(Array.isArray(e)?e:[e]).map((i)=>Ze(this.data,i))}cameraConfigs(){return this.config.camera?Array.isArray(this.config.camera)?this.config.camera:[this.config.camera]:[]}roomCameras(){return this.cameraConfigs().filter((e)=>this.room==="home"||Vi(this.data,e,this.live().placement?.camera)===this.room)}carConfig(){let e=this.config.tesla,t=e?.vehicles?.find((i)=>(i.device||i.prefix||i.entities?.level||i.entities?.range)===this.selectedCar);return t?{...t,vehicles:e?.vehicles,chargerContext:e?.chargerContext}:e}connectedCallback(){if(this.scrollGuard.start(),!this.session&&this.data){if(this.restoreSession(),this.session)this.config=this.resolve(this.live())}if(this.build(),this.update(),!this.clock)this.clock=setInterval(()=>{this.update(),this.lighting?.rest()},15000)}disconnectedCallback(){if(this.scrollGuard.stop(),this.clock)clearInterval(this.clock);this.clock=void 0,this.lighting?.destroy(),this.lighting=void 0}getCardSize(){return 16}getGridOptions(){return{columns:36,rows:14}}backdrop(){let t=(this.prefs.v===xn?this.prefs.backdrop:void 0)||this.config.backdrop||"stone";return vn.some(([i])=>i===t)?t:"stone"}dark(){if(this.backdrop()==="onyx")return!0;return this.prefs.appearance==="dark"||this.prefs.appearance!=="light"&&(this.data?.themes?.darkMode??matchMedia("(prefers-color-scheme:dark)").matches)}pillState;springPill(e,t,i,n){let a=this.pillState,s=(h,m,b=1)=>{e.style.left=h+"px",e.style.width=Math.max(8,m-h)+"px",e.style.transform=b===1?"":`scaleY(${b})`};if(a?.raf)cancelAnimationFrame(a.raf);if(!a||n||Math.abs(a.l-t)<0.5&&Math.abs(a.r-i)<0.5&&!a.vl&&!a.vr){this.pillState={l:t,r:i,vl:0,vr:0},s(t,i);return}s(a.l,a.r);let o=(h,m)=>({k:(2*Math.PI/h)**2,c:4*Math.PI*m/h}),d=o(0.3,0.8),l=o(0.46,0.9),c=t>a.l,g=c?l:d,u=c?d:l,p=performance.now(),f=(h)=>{let m=Math.min(0.25,(h-p)/1000);p=h;while(m>0){let x=Math.min(0.004166666666666667,m);m-=x,a.vl+=(-g.k*(a.l-t)-g.c*a.vl)*x,a.l+=a.vl*x,a.vr+=(-u.k*(a.r-i)-u.c*a.vr)*x,a.r+=a.vr*x}let b=Math.abs(a.vl+a.vr)/2;if(Math.abs(a.l-t)<0.3&&Math.abs(a.r-i)<0.3&&Math.abs(a.vl)<6&&Math.abs(a.vr)<6){a.l=t,a.r=i,a.vl=a.vr=0,a.raf=void 0,s(t,i);return}s(a.l,a.r,1-Math.min(0.12,b/8000)),a.raf=requestAnimationFrame(f)};a.raf=requestAnimationFrame(f)}lenses=[];build(){if(!this.data)return;if(this.room!=="home"&&!(this.config.rooms||[]).some((_)=>_.id===this.room))this.room="home";let e=JSON.stringify(this.config)+this.room+JSON.stringify(this.roomCameras().map((_)=>_.entity))+(this.inEditor()?"|editor":"");if(this.revision===e)return;this.revision=e;{let _=this.root.querySelector(".dock-pill");if(_)this.pillFrom={left:_.offsetLeft,width:_.offsetWidth}}this.lighting?.destroy();for(let _ of this.lenses)_();this.lenses=[],this.root.replaceChildren(),this.nodes={},this.lightTiles=[],this.groupToggles=[],this.navs=[],this.mediaNodes={},this.glanceNodes=[],this.swatches=[];let t=r("style");t.textContent=or+dr+ee,this.root.append(t);let i=r("div","home");this.nodes.page=i,this.root.append(i),i.addEventListener("touchstart",()=>{},{passive:!0}),i.addEventListener("input",(_)=>st(_.composedPath()[0]));let n=r("div","backdrop"),a=r("div","bd-sky-layer");this.nodes.sky=a;let s=r("div","backdrop-view");s.append(a,r("div","bd-stone-layer"),r("div","bd-coffee-layer"),r("div","bd-onyx-layer"),r("div","scrim")),n.append(s),i.append(n);let o=r("aside","rail");o.setAttribute("aria-label","Darstellung");let d=X("Darstellung ändern","mdi:theme-light-dark",()=>{let _=this.backdrop()==="onyx",R=_?"light":this.prefs.appearance==="dark"?"light":this.dark()?"light":"dark",A=()=>{if(_)this.prefs.backdrop="stone";this.prefs.appearance=R,this.prefs.v=xn,We("flatwhite-home",this.prefs),this.update()},O=document;if(O.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches)O.startViewTransition(A);else A()},"theme-button");this.nodes.theme=d,o.append(d,r("span","rail-divider"));for(let[_,R]of vn){let A=r("button",`swatch swatch-${_}`);A.type="button",A.title=R,A.setAttribute("aria-label",`Hintergrund: ${R}`),A.addEventListener("click",()=>{this.prefs.backdrop=_,this.prefs.v=xn,We("flatwhite-home",this.prefs),this.update()}),this.swatches.push({id:_,button:A}),o.append(A)}if(this.data.user?.is_admin&&!this.session&&!this.inEditor())o.append(r("span","rail-divider"),X("Anpassen","mdi:pencil",()=>this.enterCustomise(),"theme-button customise-button"));i.append(o);let l=r("main");i.append(l);let c=r("header","page-header"),g=r("div");this.nodes.date=r("div","date"),this.nodes.greeting=r("h1"),this.nodes.summary=r("div","summary"),this.nodes.telemetry=r("div","telemetry"),this.nodes.telemetry.setAttribute("role","list"),this.nodes.telemetry.setAttribute("aria-label","Messwerte"),this.tmSig="",g.append(this.nodes.date,this.nodes.greeting,this.nodes.summary,this.nodes.telemetry);let u=r("div","header-right");this.nodes.clock=r("div","clock"),this.nodes.clock.setAttribute("aria-hidden","true"),this.nodes.weather=r("button","weather-compact"),this.nodes.weather.setAttribute("aria-label","Wetter öffnen"),this.nodes.weather.addEventListener("click",()=>K(this,this.config.weather||"")),u.append(this.nodes.clock,this.nodes.weather),c.append(g,u),l.append(c),this.nodes.connection=r("span"),this.nodes.activities=r("section","activities"),this.nodes.activities.setAttribute("aria-label","Gerade los"),this.actSig="",l.append(this.nodes.activities);let p=r("div","bento");l.append(p);let f=this.room==="home",h=f?ka(this.config.customise):new Set,m=this.session?new Set:h,b=new Set(this.config.customise?.hidden_entities||[]),x=Pi(this.config.customise),v=f&&(!!this.session||!wa(this.config.customise));if(v)p.dataset.ordered="";let w=(_,R)=>{if(f){if(_.dataset.card=R,v)_.style.order=String(x[R]);if(h.has(R))_.dataset.overviewHidden=""}return _};if(this.weatherCard=void 0,f&&!m.has("weather")&&this.config.weather?.startsWith("weather.")){if(this.weatherCard=new zt,this.weatherCard.setConfig({entity:this.config.weather}),this.config.weather_full)this.weatherCard.classList.add("full");if(this.data)this.weatherCard.hass=this.data;p.append(w(this.weatherCard,"weather"))}if(this.nodes.weather.hidden=!f||!!this.weatherCard||m.has("weather")||this.config.telemetry!==!1&&!!this.config.weather,this.roomRows=[],f&&!m.has("rooms")&&(this.config.rooms||[]).length)p.append(w(this.buildRooms(),"rooms"));let k=!m.has("coffee")&&!!this.config.coffee?.entity&&(f||this.room===this.place("coffee")),E=!m.has("media")&&(this.config.media||[]).some((_)=>f||_.room===this.room);if(k){if(this.coffee=new bt,this.coffee.setConfig({...this.config.coffee,style:"glass"}),this.data)this.coffee.hass=this.data;p.append(w(this.coffee,"coffee"))}else this.coffee=void 0;if(E)this.selectedMedia=(this.config.media||[]).find((_)=>_.entity===this.selectedMedia&&(f||_.room===this.room))?.entity||(this.config.media||[]).find((_)=>f||_.room===this.room)?.entity||"",p.append(w(this.buildMedia(),"media"));let L=(this.config.lights||[]).filter((_)=>f||_.room===this.room);if(L.length&&!m.has("lights")){let _=w(r("section","lights-section"),"lights"),R=r("div","section-heading");R.append(r("h2","",f?"Lichter":"Raumlicht")),this.nodes.lightCount=r("span"),R.append(this.nodes.lightCount),_.append(R);let A=f&&this.config.lights_grouping==="room"?qo(L,this.config.rooms||[],this.allRooms):[],O=String(A.length>1?Math.min(6,Math.max(...A.map((Y)=>Y.lights.length))):Math.ceil(L.length/Math.ceil(L.length/6))),W=(Y)=>{let Z=r("div","lights-grid");Z.style.setProperty("--cols",O);for(let j of Y){let Q=r("article","light-tile");Q.dataset.entity=j.entity,Q.dataset.name=j.name,Q.classList.toggle("left-out",b.has(j.entity));let de=r("div","tile-top"),me=X(`${j.name} einschalten`,j.icon||"mdi:lightbulb-outline",()=>void this.toggleLight(j),"power-toggle");{let Oe=vi(this.data,j.entity);if(Oe){let S=r("img","tile-photo");S.alt="",me.prepend(S),ge(S,ae(Oe),me.querySelector("ha-icon"))}}let le=r("div","device-state");de.append(me,le);let I=r("button","device-name",j.name);I.addEventListener("click",()=>K(this,j.entity));let se=j.door?r("span","door-chip"):void 0;if(Q.append(de,I),se)Q.append(se);let te,Re;if(j.entity.startsWith("light.")){let Oe=r("div","brightness");te=r("input"),te.type="range",te.min="1",te.max="100",te.step="1",te.setAttribute("aria-label",`${j.name} Helligkeit`),te.addEventListener("input",()=>{if(le.textContent=te.value+"%",Re)Re.textContent=te.value+"%";this.dim(j.entity,Number(te.value))}),te.addEventListener("change",()=>this.dim(j.entity,Number(te.value),!0)),Re=r("span","level"),Oe.append(te,Re),Q.append(Oe)}else Q.append(r("div","plug-caption","Steckdose"));Z.append(Q),this.lightTiles.push({element:Q,config:j,state:le,toggle:me,range:te,level:Re,door:se})}return Z};if(A.length>1){_.classList.add("grouped");for(let Y of A){let Z=r("div","light-group"),j=r("div","light-group-heading");if(j.append(r("h3","",Y.room?.name??"Sonstiges")),Y.room){let Q=Y.room.id,de=X(`Lichter ${Y.room.name} schalten`,"mdi:lightbulb-group-outline",()=>void this.toggleRoom(Q),"room-toggle");j.append(de),this.groupToggles.push({id:Q,toggle:de})}Z.append(j,W(Y.lights)),_.append(Z)}}else _.append(W(L));p.append(_)}this.climateSection=void 0;{let _=(this.config.climate||[]).filter((R)=>f||R.room===this.room);if(_.length&&!m.has("climate")){let R=(A)=>f?[...this.config.rooms||[],...this.allRooms].find((O)=>O.id===A)?.name:void 0;if(f&&this.config.climate_tiles!=="full"){let A=[...this.config.rooms||[],...this.allRooms];this.climateSection=new pn(_,this.climateControls,{title:"Raumklima",room:(O)=>A.find((W)=>W.id===O),roomTemp:(O)=>this.config.temperatures?.[O]?At(this.data,O,this.config.temperatures,[]):void 0,open:(O)=>this.goRoom(O),hidden:b})}else if(f)this.climateSection=new on(_,this.climateControls,{title:"Heizung",roomName:R,hidden:b});else this.climateSection=new cn(_,this.climateControls,{roomName:(A)=>[...this.config.rooms||[],...this.allRooms].find((O)=>O.id===A)?.name,roomTemp:(A)=>this.config.temperatures?.[A]?At(this.data,A,this.config.temperatures,[]):void 0,hidden:b});if(this.data)this.climateSection.data=this.data;p.append(w(this.climateSection.element,"climate"))}}this.extras=[];{let _=(I)=>f?!I||(this.config.rooms||[]).find((se)=>se.id===I)?.overview!==!1:!I||this.room===I,R=(I,se,te)=>{if(se!==void 0)I.style.order=String(se);if(te)I.classList.add("wide");if(this.data)I.hass=this.data;p.append(I),this.extras.push(I)},A=this.config.boiler;if(A?.entity&&_(A.room)){let I=new lt;I.setConfig(A),R(I,A.order,A.wide)}let O=this.config.doors;if(O?.doors?.length&&_(O.room)){let I=new ct;I.setConfig(O),R(I,O.order,O.wide)}let W=this.config.appliances;if(W?.devices?.length&&_(W.room)){let I=new pt;I.setConfig(W),R(I,W.order,W.wide)}let Y=this.config.strom;if(Y?.statistic&&_(Y.room)){let I=new mt;I.setConfig(Y),R(I,Y.order,Y.wide)}let Z=this.config.live;if(Z?.devices?.length&&_(Z.room)){let I=new yt;I.setConfig(Z),R(I,Z.order,Z.wide)}let j=this.config.agenda;if(j?.calendars?.length&&(j.room==="home"?f:j.room?this.room===j.room:!0)){let I=new kt;I.setConfig(j),R(I,j.order,j.wide)}let Q=this.config.balance,de=!(Q?.rooms?.length&&(Q.room==="home"?f:Q.room?this.room===Q.room:!0)),me=()=>{if(de||!Q)return;de=!0;let I=new ut;I.setConfig(Q),R(I,Q.order,Q.wide)},le=0;for(let I of this.config.controls||[]){if(le++===(Q?.position??0))me();if(!I?.items?.length)continue;if(I.room==="home"?f:I.room?this.room===I.room:!0){let te=new ht;te.setConfig(I),R(te,I.order,I.wide)}}me();for(let I of this.config.cards||[]){if(!I?.card)continue;if(I.room==="home"?f:I.room?this.room===I.room:!0){let te=new gt;te.setConfig(I),R(te,I.order,I.wide)}}}this.tesla=void 0,this.vacuumCard=void 0,this.printerCard=void 0,this.networkCard=void 0,this.tvCard=void 0,this.dishCard=void 0;let H=this.tvEntity();if(!m.has("tv")&&(f||this.room===this.place("tv"))&&H){if(this.tvCard=new Mt,this.tvCard.setConfig({entity:H,name:"TV",daily:this.config.daily,screen:this.config.tv_screen}),this.data)this.tvCard.hass=this.data;p.append(w(this.tvCard,"tv"))}let D=this.dishPrefix();if(!m.has("dishwasher")&&(f||this.room===this.place("dishwasher"))&&D){if(this.dishCard=new Ct,this.dishCard.setConfig({prefix:D,name:"Spülmaschine"}),this.data)this.dishCard.hass=this.data;p.append(w(this.dishCard,"dishwasher"))}if(!m.has("tesla")&&(f||this.room===this.place("tesla"))&&Pe(this.config.tesla)){if(this.tesla=new et,this.tesla.setConfig(this.carConfig()),this.tesla.addEventListener("flatwhite-car-selected",(_)=>{this.selectedCar=_.detail.key,this.update()}),this.data)this.tesla.hass=this.data;p.append(w(this.tesla,"tesla"))}if(!m.has("vacuum")&&(f||this.room===this.place("vacuum"))&&this.config.vacuum?.startsWith("vacuum.")){if(this.vacuumCard=new Lt,this.vacuumCard.setConfig({entity:this.config.vacuum,name:"Saugroboter"}),this.data)this.vacuumCard.hass=this.data;p.append(w(this.vacuumCard,"vacuum"))}{let _=this.config.printer?.prefix;if(!m.has("printer")&&(f||this.room===this.place("printer"))&&_){if(this.printerCard=new Tt,this.printerCard.setConfig({prefix:_,name:this.config.printer?.name}),this.data)this.printerCard.hass=this.data;p.append(w(this.printerCard,"printer"))}if(!m.has("network")&&this.config.network&&(f||this.room===this.place("network"))){if(this.networkCard=new $t,this.networkCard.setConfig(this.config.network),this.data)this.networkCard.hass=this.data;p.append(w(this.networkCard,"network"))}this.cameraCard=void 0;let R=this.roomCameras();if(!m.has("camera")&&R.some((A)=>A.entity?.startsWith("camera."))){if(this.cameraCard=new _t,this.cameraCard.setConfig(R.length===1?R[0]:{cameras:R,layout:this.config.camera_layout||"tabs"}),this.data)this.cameraCard.hass=this.data;if(this.selectedCameras[this.room])this.cameraCard.selectEntity(this.selectedCameras[this.room]);this.cameraCard.addEventListener("flatwhite-camera-selected",(A)=>{this.selectedCameras[this.room]=A.detail.entity||""}),p.append(w(this.cameraCard,"camera"))}if(this.energyCard=void 0,!m.has("energy")&&this.config.energy?.statistic&&(f||this.room===this.place("energy"))){if(this.energyCard=new Dt,this.energyCard.setConfig(this.config.energy),this.data)this.energyCard.hass=this.data;p.append(w(this.energyCard,"energy"))}}let z=r("section","glances");if(!m.has("dishwasher")&&(f||this.room===this.place("dishwasher"))&&this.config.dishwasher&&!this.dishPrefix())this.glance(z,"Spülmaschine","mdi:dishwasher",this.config.dishwasher,"dishwasher");if(!m.has("vacuum")&&(f||this.room===this.place("vacuum"))&&this.config.vacuum&&!this.config.vacuum.startsWith("vacuum."))this.glance(z,"Saugroboter","mdi:robot-vacuum",this.config.vacuum,"vacuum");if(!m.has("tesla")&&(f||this.room===this.place("tesla"))&&this.config.car_battery&&!Pe(this.config.tesla))this.glance(z,"Tesla","mdi:car-electric-outline",this.config.car_battery,"car");if(z.childElementCount){if(v)z.style.order=String(ze.length);p.append(z)}if(!p.childElementCount){let _=r("div","empty-room");_.append(N("mdi:home-outline"),r("h2","","Hier gibt es noch nichts zu steuern"),r("p","","Geräte, die diesem Raum zugeordnet sind, erscheinen hier.")),p.append(_)}p.classList.toggle("room-page",!f);let T=r("div","service-error");T.hidden=!0,T.setAttribute("role","alert"),this.nodes.error=T,l.append(T);let M=r("nav","dock");M.setAttribute("aria-label","Räume");let B=[{id:"home",name:"Übersicht",icon:""},...this.config.rooms||[]];for(let _ of this.session?[]:B){let R=r("button","nav-item");R.type="button",R.append(r("span","nav-name",_.name));let A=r("span","room-count");A.setAttribute("aria-label","Lichter an"),R.append(A),R.classList.toggle("active",this.room===_.id),R.setAttribute("aria-current",this.room===_.id?"page":"false"),R.addEventListener("click",()=>{this.room=_.id,this.build(),this.update(),this.navs.find((O)=>O.id===_.id)?.button.focus()}),this.navs.push({button:R,id:_.id,count:A}),M.append(R)}let C=r("span","dock-pill");if(C.setAttribute("aria-hidden","true"),M.prepend(C),l.append(M),this.finishBuild(i,p,M,C),this.session){let _=this.session;za(i,l,{session:_,cancel:()=>void this.leaveCustomise(!1),done:()=>void this.leaveCustomise(!0),dismissFallback:()=>{_.fallback=void 0,this.rerender()},rooms:this.allRooms,areaRooms:this.areaRooms,hiddenRooms:this.config.customise?.rooms?.hidden||[],overviewOrder:[...ze].sort((R,A)=>x[R]-x[A]),overviewHidden:[...h],hiddenEntities:this.config.customise?.hidden_entities||[],lightsGrouping:this.config.lights_grouping,placement:(R)=>Ha(this.live().placement?.[R],this.foundPlacement?.[R]??Mr[R],this.allRooms.map((A)=>A.id)),hass:this.data,edit:(R,A)=>{let O=this.root.querySelector(".dock")?.scrollLeft??0;for(let Y of R)_.add(Y);Ta(Zt(),qt(location.pathname),_.edits),this.rerender();let W=this.root.querySelector(".dock");if(W)W.scrollLeft=O;if(A)this.root.querySelector(A)?.focus()}})}}finishBuild(e,t,i,n){let a=[...e.querySelectorAll(".rail,.dock,.weather-compact,.light-tile,.glance,.media-card,.rooms-card,.thermo,.klima-tile"),...t.querySelectorAll(":scope>flatwhite-weather-card,:scope>flatwhite-coffee-card,:scope>flatwhite-tv-card,:scope>flatwhite-dishwasher-card,:scope>flatwhite-tesla-card,:scope>flatwhite-vacuum-card,:scope>flatwhite-printer-card,:scope>flatwhite-network-card,:scope>flatwhite-camera-card,:scope>flatwhite-energy-card,:scope>flatwhite-boiler-card,:scope>flatwhite-door-card,:scope>flatwhite-appliances-card,:scope>flatwhite-controls-card,:scope>flatwhite-embed-card,:scope>flatwhite-balance-card,:scope>flatwhite-strom-card,:scope>flatwhite-strom-live-card,:scope>flatwhite-agenda-card")];for(let l of a)if(!l.matches(".rail,.dock"))l.classList.add("tiltable");e.addEventListener("pointerdown",(l)=>{let c=l.composedPath().find((u)=>u instanceof HTMLElement&&u.classList?.contains("tiltable"));if(!c)return;c.classList.add("pressed");let g=()=>{c.classList.remove("pressed"),removeEventListener("pointerup",g),removeEventListener("pointercancel",g)};addEventListener("pointerup",g),addEventListener("pointercancel",g)}),this.lighting=new hn(e),this.lighting.setPanels(a);let s=matchMedia("(prefers-reduced-motion: reduce)").matches,o=this.pillFrom,d=this.shownRoom!==this.room;this.shownRoom=this.room,requestAnimationFrame(()=>{let l=i.querySelector(".nav-item.active");if(l){let g=()=>{l.scrollIntoView({block:"nearest",inline:"center"}),this.springPill(n,l.offsetLeft,l.offsetLeft+l.offsetWidth,s)};if(l.offsetWidth)g();else{let u=new ResizeObserver(()=>{if(l.offsetWidth&&l.isConnected)u.disconnect(),g()});u.observe(l)}}let c=e.querySelector(".rail");if(this.lenses.push(ji(i,this.root,{bezel:11,scale:44,blur:22})),c)this.lenses.push(ji(c,this.root,{bezel:12,scale:44,blur:18}));if(d&&!s)[...e.querySelector(".page-header").children,...t.children].forEach((u,p)=>u.animate([{opacity:0,transform:"translate3d(0,22px,0) scale(.965)",filter:"blur(10px)"},{opacity:1,transform:"none",filter:"blur(0)"}],{duration:760,delay:Math.min(p,9)*55,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"}))})}activities(){let e=[];{let c=this.data?.states||{};for(let u of this.config.doors?.doors||[]){let p=u.ring?c[u.ring]:void 0,f=p?new Date(p.entity_id.startsWith("event.")?p.state:p.last_changed||"").getTime():NaN;if(Number.isFinite(f)&&Date.now()-f<120000)e.push({key:`door:${u.name}`,tone:"amber",icon:"mdi:doorbell-video",title:"Es klingelt",detail:u.name,target:"flatwhite-door-card"})}let g=this.config.boiler;if(g?.entity){let u=c[g.entity];if(g.heating?c[g.heating]?.state==="on":!1)e.push({key:"boiler",tone:"amber",icon:"mdi:water-boiler",title:`Boiler heizt · ${Math.round(Number(u?.attributes.current_temperature))}°`,detail:`Ziel ${Math.round(Number(u?.attributes.temperature))}°`,target:"flatwhite-boiler-card"})}}let t=this.data?Je(this.data,this.carConfig()):void 0,i=(c)=>c?this.entity(c)?.state:void 0,n=(this.config.lights||[]).filter((c)=>i(c.entity)==="on");if(n.length){let c=Date.now()-this.armedAll<4000;e.push({key:"lights",tone:"amber",icon:"mdi:lightbulb-on",title:`${n.length} ${n.length===1?"Licht":"Lichter"} an`,detail:c?"Nochmal tippen: alle aus":n.map((g)=>g.name).slice(0,2).join(", ")+(n.length>2?` +${n.length-2}`:""),control:{glyph:c?"mdi:check":"mdi:power",label:c?"Bestätigen: alle Lichter aus":"Alle Lichter ausschalten",run:()=>{if(Date.now()-this.armedAll>4000){this.armedAll=Date.now(),this.actSig="",this.update(),setTimeout(()=>{this.actSig="",this.update()},4100);return}this.armedAll=0;for(let g of n)this.run(g.entity,()=>this.data.callService(g.entity.split(".")[0],"turn_off",{entity_id:g.entity}))}}})}for(let c of this.config.media||[]){let g=this.entity(c.entity);if(g?.state!=="playing"||/tv/i.test(c.entity))continue;e.push({key:"media-"+c.entity,tone:"media",image:g.attributes.entity_picture,icon:"mdi:music",title:g.attributes.media_title||"Spielt",detail:[g.attributes.media_artist,c.name].filter(Boolean).join(" · "),target:".media-card",control:{glyph:"mdi:pause",label:`${c.name} pausieren`,run:()=>void this.run(c.entity,()=>this.data.callService("media_player","media_pause",{entity_id:c.entity}))}});break}for(let c of this.config.telemetry===!1?this.config.climate||[]:[]){let g=this.entity(c.entity);if(!we(g?.state)||g.state==="off")continue;let u=(this.config.rooms||[]).find((b)=>b.id===c.room)?.name,p=it(this.data,c),f=p??(g.attributes.hvac_action==="heating"||g.state==="heat"),h=g.state==="cool"||g.attributes.hvac_action==="cooling",m=!(g.attributes.hvac_modes||[]).some((b)=>b==="cool"||b==="dry"||b==="fan_only");if(m&&(g.state==="auto"||g.state==="heat_cool"||p===!1)&&!f)continue;e.push({key:`climate-${c.entity}`,tone:f||m?"amber":"blue",icon:f?"mdi:fire":h?"mdi:snowflake":m?c.icon||"mdi:radiator":"mdi:air-conditioner",title:rn(g,p),detail:[c.name,u].filter((b,x,v)=>b&&v.indexOf(b)===x).join(" · "),target:".climate-section"})}let a=this.tvEntity(),s=this.entity(a);if(s&&!["off","unavailable","unknown","standby"].includes(s.state))e.push({key:"tv",tone:"indigo",icon:"mdi:television",title:"TV an",detail:s.attributes.media_title||s.attributes.source||"",target:"flatwhite-tv-card"});let o=this.dishPrefix();if(o){let c=i(`sensor.${o}_operation_state`),g=new Date(i(`sensor.${o}_program_finish_time`)||""),u=Number(i(`sensor.${o}_program_progress`));if(c==="run"||c==="pause"||c==="delayedstart"){let p=Number.isNaN(g.getTime())?NaN:Math.max(0,Math.round((g.getTime()-Date.now())/60000));e.push({key:"dish",tone:"blue",icon:"mdi:dishwasher",title:c==="pause"?"Spülmaschine pausiert":c==="delayedstart"?"Spülmaschine startet später":Number.isNaN(p)?"Spülmaschine läuft":`noch ${p>=60?`${Math.floor(p/60)} h ${p%60} min`:`${p} min`}`,detail:["Spülmaschine",Number.isFinite(u)?`${Math.round(u)}%`:""].filter(Boolean).join(" · "),target:"flatwhite-dishwasher-card"})}else if(c==="finished")e.push({key:"dish",tone:"blue",icon:"mdi:dishwasher",title:"Spülmaschine fertig",detail:"Bereit zum Ausräumen",target:"flatwhite-dishwasher-card"})}for(let c of this.config.lights||[])if(c.door&&i(c.door)==="on"){let g=(this.config.rooms||[]).find((u)=>u.id===c.room)?.name||c.name;e.push({key:`door-${c.door}`,tone:"amber",icon:"mdi:door-open",title:`${g}: Tür offen`,detail:c.name,target:".light-tile"})}{let c=this.config.printer?.prefix,g=c?i(`sensor.${c}_print_status`):void 0;if(c&&(g==="running"||g==="pause"||g==="prepare")){let u=Number(i(`sensor.${c}_print_progress`)),p=Number(i(`sensor.${c}_remaining_time`)),f=Number.isFinite(p)?Math.round(p*60):NaN;e.push({key:"print",tone:"teal",icon:"mdi:printer-3d-nozzle",title:g==="pause"?"Druck pausiert":g==="prepare"?"Druck startet":Number.isFinite(f)&&f>0?`noch ${f>=60?`${Math.floor(f/60)} h ${f%60} min`:`${f} min`}`:"Druckt",detail:["3D-Drucker",Number.isFinite(u)?`${Math.round(u)}%`:""].filter(Boolean).join(" · "),target:"flatwhite-printer-card"})}}let d=this.entity(this.config.vacuum);if(d&&["cleaning","returning","paused","error"].includes(d.state)){let c=this.config.vacuum.split(".")[1],g=i(`sensor.${c}_current_room`);e.push({key:"vac",tone:d.state==="error"?"red":"teal",icon:"mdi:robot-vacuum",title:d.state==="cleaning"?"Saugroboter putzt":d.state==="returning"?"Saugroboter fährt heim":d.state==="paused"?"Saugroboter pausiert":"Saugroboter braucht Hilfe",detail:we(g)?g:"Saugroboter",target:"flatwhite-vacuum-card"})}if(this.entity(this.config.coffee?.entity)?.state==="on")e.push({key:"coffee",tone:"crema",icon:"mdi:coffee",title:"Linea Micra an",detail:"Kaffeemaschine",target:"flatwhite-coffee-card"});if(this.config.energy&&this.data){for(let c of Ia(this.data,this.config.energy))if(!(c.key==="charger"&&t?.active&&t.entity===this.config.energy.flow?.charger))e.push({...c,key:`energy-${c.key}`,target:this.energyCard?"flatwhite-energy-card":"flatwhite-strom-live-card"})}if(this.data)for(let c of this.cameraConfigs()){let g=Ui(this.data,c);if(g)e.push({key:`camera:${c.entity}`,tone:"amber",icon:"mdi:cctv",title:`${g} erkannt`,detail:c.name||"Kamera",target:"flatwhite-camera-card"})}if(Pe(this.config.tesla)&&this.data){let c=en(this.data,this.carConfig()),g=c.level??NaN;if(c.charging)e.push({key:"tesla",tone:"green",icon:"mdi:ev-station",title:`Lädt${t?.active?` · ${xe(t.power,this.data.locale?.language)} (Wallbox)`:Number.isFinite(g)?` · ${Math.round(g)}%`:""}`,detail:c.name,target:"flatwhite-tesla-card"});else if(Number.isFinite(g)&&g<=20)e.push({key:"tesla",tone:"red",icon:"mdi:battery-alert-variant-outline",title:`Akku ${Math.round(g)}%`,detail:c.name,target:"flatwhite-tesla-card"})}return e}renderActivities(){let e=this.nodes.activities;if(!e)return;let t=this.room==="home"?this.activities():[],i=JSON.stringify(t.map((a)=>[a.key,a.title,a.detail,a.image,a.control?.glyph]));if(i===this.actSig)return;this.actSig=i;let n=new Set([...e.children].map((a)=>a.dataset.key));e.replaceChildren(...t.map((a)=>{let s=r("div",`activity tone-${a.tone}`);s.dataset.key=a.key;let o=r("button","activity-main");o.type="button";let d=r("span","activity-icon");if(a.image){let c=r("img");c.alt="",c.src=a.image,d.append(c),d.classList.add("art")}else d.append(N(a.icon||"mdi:circle"));let l=r("span","activity-text");if(l.append(r("span","activity-title",a.title),r("span","activity-detail",a.detail)),o.append(d,l),o.addEventListener("click",()=>{if(a.key.startsWith("camera:"))this.cameraCard?.selectEntity(a.key.slice(7));if(a.target)this.scrollGuard.ownScroll(()=>this.root.querySelector(a.target)?.scrollIntoView({behavior:"smooth",block:"center"}))}),s.append(o),a.control){let c=X(a.control.label,a.control.glyph,a.control.run,"activity-control");s.append(c)}if(!n.has(a.key)&&n.size+t.length>0&&!matchMedia("(prefers-reduced-motion: reduce)").matches)s.animate([{opacity:0,transform:"scale(.82)",filter:"blur(6px)"},{opacity:1,transform:"none",filter:"blur(0)"}],{duration:520,easing:"cubic-bezier(.3,1.35,.5,1)"});return s})),e.hidden=!t.length}goRoom(e){if(!(this.config.rooms||[]).some((t)=>t.id===e))return;this.room=e,this.build(),this.update(),this.scrollGuard.ownScroll(()=>window.scrollTo({top:0,behavior:"smooth"}))}buildRooms(){let e=r("article","rooms-card"),t=r("div","rooms-head");t.append(r("h2","","Räume")),this.nodes.roomsSummary=r("span","rooms-summary"),t.append(this.nodes.roomsSummary),e.append(t);let i=r("div","rooms-list");return(this.config.rooms||[]).filter((n)=>n.overview!==!1).forEach((n,a)=>{let s=r("div","room-row");s.style.setProperty("--room",Cr[a%Cr.length]);let o=r("button","room-open");o.type="button",o.setAttribute("aria-label",`${n.name} öffnen`);let d=r("span","room-icon");d.append(N(n.icon));let l=r("span","room-text"),c=r("span","room-detail");l.append(r("span","room-name",n.name),c),o.append(d,l),o.addEventListener("click",()=>{this.room=n.id,this.build(),this.update(),this.scrollGuard.ownScroll(()=>window.scrollTo({top:0,behavior:"smooth"}))});let g=r("span","room-lights"),u=X(`Lichter ${n.name} schalten`,"mdi:lightbulb-group-outline",()=>void this.toggleRoom(n.id),"room-toggle");s.append(o,g,u),i.append(s),this.roomRows.push({id:n.id,row:s,detail:c,count:g,toggle:u})}),e.append(i),e}roomHeating(e){let t=(this.config.rooms||[]).find((i)=>i.id===e)?.name;return(this.config.climate||[]).filter((i)=>i.room===e).map((i)=>{let n=this.entity(i.entity);if(!n||!we(n.state)||n.state==="off")return{heating:!1,text:"",note:""};let a=Array.isArray(i.valve)?i.valve:i.valve?[i.valve]:[],s=a.map((p)=>this.entity(p)?.state).filter(De).map(Number),o=s.length?s.reduce((p,f)=>p+f,0)/s.length:void 0,d=o===void 0?a.map((p)=>Me(this.entity(p))).find(Boolean):void 0,l=it(this.data,i),c=l??(n.attributes.hvac_action==="heating"||o!==void 0&&o>=5),g=i.name&&i.name!==t?`${i.name} heizt`:"Heizt",u=De(n.attributes.temperature)?`Ziel ${oe(Number(n.attributes.temperature))}`:"";return{heating:c,text:c?`${g}${o!==void 0&&l===void 0?` · Ventil ${Math.round(o)} %`:""}`:"",note:d?`⚠ ${d}`:u}})}homeSummary(){let e=(this.config.rooms||[]).filter((a)=>this.roomHeating(a.id).some((s)=>s.heating)).map((a)=>a.name),t=this.config.boiler,i=t?.heating&&this.entity(t.heating)?.state==="on",n=(this.config.rooms||[]).filter((a)=>this.roomHeating(a.id).some((s)=>s.note.startsWith("⚠"))).map((a)=>a.name);if(this.config.telemetry!==!1)return n.length?`⚠ ${n.join(", ")}: Ventil prüfen`:"Alles in Ordnung";return[e.length?`Heizung läuft: ${e.join(", ")}`:"Heizung ruht",i?"Warmwasser heizt":"",n.length?`${n.join(", ")}: Ventil prüfen`:""].filter(Boolean).join(" · ")}roomActivity(e){let t=[],i=(n)=>n?this.entity(n)?.state:void 0;for(let n of this.config.media||[]){if(n.room!==e)continue;let a=i(n.entity);if(a==="playing")t.push(`${n.name.replace(/^(Living room|Wohnzimmer) /,"")} spielt`);else if(/tv/i.test(n.entity)&&a&&!["off","unavailable","unknown","standby"].includes(a))t.push("TV an")}for(let n of this.config.lights||[])if(n.room===e&&n.door&&i(n.door)==="on")t.push("Tür offen");for(let n of this.roomHeating(e))if(n.heating)t.push(n.text);if(e===this.place("coffee")||e===this.place("dishwasher")){if(e===this.place("coffee")&&i(this.config.coffee?.entity)==="on")t.push("Kaffeemaschine an");let n=e===this.place("dishwasher")?this.dishPrefix():void 0,a=n?i(`sensor.${n}_operation_state`):void 0;if(a==="run")t.push("Spülmaschine läuft");else if(a==="finished")t.push("Spülmaschine fertig")}{let n=this.config.printer?.prefix;if(n&&e===this.place("printer")){let a=i(`sensor.${n}_print_status`),s=Number(i(`sensor.${n}_print_progress`));if(a==="running")t.push(Number.isFinite(s)?`Druckt ${Math.round(s)}%`:"Druckt");else if(a==="pause")t.push("Druck pausiert")}}if(e===this.place("vacuum")){let n=i(this.config.vacuum);if(n&&["cleaning","returning","paused","error"].includes(n))t.push(n==="cleaning"?"Saugroboter putzt":n==="returning"?"Saugroboter fährt heim":n==="paused"?"Saugroboter pausiert":"Saugroboter braucht Hilfe")}if(e===this.place("tesla")&&Pe(this.config.tesla)&&this.data){if(en(this.data,this.carConfig()).charging)t.push(`${this.carConfig()?.name||"Auto"} lädt`)}return t}async toggleRoom(e){let t=(this.config.lights||[]).filter((a)=>a.room===e&&we(this.entity(a.entity)?.state));if(!t.length||!P(this.data))return;let i=t.some((a)=>this.entity(a.entity)?.state==="on"),n=t.filter((a)=>this.entity(a.entity)?.state==="on"===i);this.nodes.error.hidden=!0;for(let a of n)this.intend(a.entity,i?"off":"on");this.update(),await Promise.all(n.map((a)=>this.send(a.entity,i?"turn_off":"turn_on")))}renderRooms(){if(!this.roomRows.length)return;let e=0;for(let t of this.roomRows){let i=(this.config.lights||[]).filter((c)=>c.room===t.id),n=i.filter((c)=>this.entity(c.entity)?.state==="on"),a=this.roomActivity(t.id);if(n.length||a.length)e++;t.row.classList.toggle("lit",n.length>0),t.row.classList.toggle("busy",a.length>0),y(t.count,n.length?String(n.length):""),t.count.setAttribute("aria-label",`${n.length} von ${i.length} Lichtern an`),t.count.hidden=!n.length;let s=[...a],o=this.roomTemp(t.id);if(n.length)s.unshift(n.length===i.length&&i.length>1?"Alle Lichter an":`${n.length} ${n.length===1?"Licht":"Lichter"} an`);let d=this.roomHeating(t.id).map((c)=>c.note).find((c)=>c.startsWith("⚠"))||"",l=this.roomHeating(t.id).map((c)=>c.note).find(Boolean)||"";y(t.detail,[o,s.join(" · ")||(i.length?`${i.length} ${i.length===1?"Licht":"Lichter"}, alle aus`:l||"Ruhig"),s.length?d:""].filter(Boolean).join(" · ")),t.toggle.hidden=!i.length,t.toggle.classList.toggle("on",n.length>0),t.toggle.setAttribute("aria-pressed",String(n.length>0)),t.toggle.setAttribute("aria-label",n.length?`${i.length===1?"Licht":"Alle Lichter"} aus in ${t.id.replace(/_/g," ")}`:`${i.length===1?"Licht":"Alle Lichter"} an in ${t.id.replace(/_/g," ")}`),t.toggle.title=t.toggle.getAttribute("aria-label"),t.toggle.disabled=!P(this.data)}for(let t of this.groupToggles){let i=(this.config.lights||[]).filter((s)=>s.room===t.id),n=i.some((s)=>this.entity(s.entity)?.state==="on"),a=[...this.config.rooms||[],...this.allRooms].find((s)=>s.id===t.id)?.name||t.id;t.toggle.classList.toggle("on",n),t.toggle.setAttribute("aria-pressed",String(n)),V(t.toggle,"aria-label",`${i.length===1?"Licht":"Alle Lichter"} in ${a} ${n?"aus":"an"}`),t.toggle.title=t.toggle.getAttribute("aria-label"),t.toggle.disabled=!P(this.data)}if(this.nodes.roomsSummary)y(this.nodes.roomsSummary,e?`${e} aktiv`:"Alles ruhig")}buildMedia(){let e=r("article","media-card"),t=r("div","media-head"),i=(this.config.media||[]).filter((h)=>this.room==="home"||h.room===this.room).some((h)=>/tv|chromecast|fernseher|apple_tv|fire/i.test(h.entity)||this.entity(h.entity)?.attributes.device_class==="tv");t.append(r("h2","",i?"Musik & TV":"Musik")),e.append(t);let n=r("div","speakers");n.setAttribute("role","radiogroup"),n.setAttribute("aria-label","Lautsprecher"),this.speakerButtons=[];for(let h of this.config.media||[]){if(this.room!=="home"&&h.room!==this.room)continue;let m=r("button","speaker");m.type="button",m.dataset.entity=h.entity,m.dataset.name=h.name,m.classList.toggle("left-out",!!this.config.customise?.hidden_entities?.includes(h.entity)),m.setAttribute("role","radio");let b=r("img","speaker-photo");b.alt="";let x=Wn(h,this.data),v=r("span","speaker-glyph");v.append(N(x.glyph)),Bn(b,x.files.map(ae),v),m.append(b,v,r("span","speaker-name",h.name.replace(/^Living room /,""))),m.addEventListener("click",()=>{this.selectedMedia=h.entity,this.update()}),this.speakerButtons.push({entity:h.entity,button:m}),n.append(m)}n.hidden=this.speakerButtons.length<(this.session?1:2),e.append(n);let a=r("div","media-display"),s=r("div","album"),o=r("img");o.alt="Aktuelles Albumcover",o.hidden=!0;let d=r("span","album-fallback");d.append(N("mdi:music")),s.append(o,d);let l=r("div","track");this.mediaNodes.title=r("div","track-title"),this.mediaNodes.artist=r("div","track-artist"),l.append(this.mediaNodes.title,this.mediaNodes.artist),a.append(s,l),e.append(a),this.mediaNodes.art=o,this.mediaNodes.fallback=d;let c=r("div","transport");this.mediaNodes.previous=X("Vorheriger Titel","mdi:skip-previous",()=>void this.media("media_previous_track")),this.mediaNodes.play=X("Abspielen / Pause","mdi:play",()=>void this.media("media_play_pause"),"play-button"),this.mediaNodes.next=X("Nächster Titel","mdi:skip-next",()=>void this.media("media_next_track")),c.append(this.mediaNodes.previous,this.mediaNodes.play,this.mediaNodes.next),e.append(c);let g=r("div","volume");g.append(N("mdi:volume-low"));let u=r("input");u.type="range",u.min="0",u.max="100",u.step="1",u.setAttribute("aria-label","Lautstärke");let p=ot((h)=>void this.data?.callService("media_player","volume_set",{entity_id:this.selectedMedia,volume_level:h/100}).catch(()=>{}));u.addEventListener("input",()=>{this.mediaNodes.volumeText.textContent=u.value+"%",p(Number(u.value))}),u.addEventListener("change",()=>p(Number(u.value),!0)),this.mediaNodes.volume=u,this.mediaNodes.volumeText=r("span","volume-value"),g.append(u,this.mediaNodes.volumeText),e.append(g);let f=r("button","open-player","Player öffnen");return f.addEventListener("click",()=>K(this,this.selectedMedia)),e.append(f),e}glance(e,t,i,n,a){let s=r("button","glance");s.type="button",s.addEventListener("click",()=>K(this,n));let o=r("span","glance-icon");o.append(N(i));let d=r("div"),l=r("div","glance-state");d.append(r("span","glance-name",t),l);let c=r("span","glance-detail");s.append(o,d,c),e.append(s),this.glanceNodes.push({id:n,state:l,detail:c,kind:a})}optimistic=new Map;entity(e){let t=e?this.data?.states[e]:void 0,i=e?this.optimistic.get(e):void 0;if(!i||!t)return t;let n=i.brightness;if(t.state===i.state&&(n===void 0||i.state!=="on"||Math.abs(Number(t.attributes.brightness||0)-n)<=3)||Date.now()>i.until)return this.optimistic.delete(e),t;return{...t,state:i.state,attributes:{...t.attributes,...n!==void 0?{brightness:n}:{}}}}intend(e,t,i){this.optimistic.set(e,{state:t,brightness:i,until:Date.now()+4000})}async send(e,t,i={}){try{await this.data.callService(e.split(".")[0],t,{entity_id:e,...i})}catch{this.optimistic.delete(e),this.nodes.error.textContent="Das Licht hat nicht reagiert. Bitte nochmal versuchen.",this.nodes.error.hidden=!1,this.update()}}dimmers=new Map;dim(e,t,i=!1){let n=this.entity(e)?.state==="on";if(this.intend(e,"on",Math.round(t*2.55)),!n)this.update();let a=this.dimmers.get(e);if(!a)a=ot((s)=>void this.send(e,"turn_on",{brightness_pct:s})),this.dimmers.set(e,a);if(a(t,i),i)this.update()}place(e){return this.config.placement?.[e]??Mr[e]}tvEntity(){if(this.config.tv)return this.config.tv;return(this.config.media||[]).find((e)=>/(^|[._ ])tv($|[._ ])/i.test(e.entity)||/\bTV\b/.test(e.name))?.entity}roomTemp(e){let t=At(this.data,e,this.config.temperatures,this.config.climate);return t===void 0?"":oe(t)}roomHumidity(e){for(let t of this.config.climate||[]){if(t.room!==e)continue;let i=t.humidity?this.entity(t.humidity)?.state:this.entity(t.entity)?.attributes.current_humidity;if(De(i))return`${Math.round(Number(i))} % Luftfeuchte`}return""}dishPrefix(){return this.config.dishwasher?.match(/^sensor\.(.+)_operation_state$/)?.[1]}update(){if(!this.nodes.page)return;this.scrollGuard.watch([this.root,...[this.coffee,this.tesla,this.vacuumCard,this.printerCard,this.networkCard,this.energyCard,this.cameraCard,this.tvCard,this.dishCard,this.weatherCard].map((p)=>p?.shadowRoot)]);let e=this.dark();this.nodes.page.classList.toggle("dark",e),this.nodes.page.classList.toggle("light",!e),this.nodes.page.style.colorScheme=e?"dark":"light";let t=this.backdrop(),i=(p)=>{if(!p)return;if(t==="onyx"){if(p.getAttribute("data-finish")!=="onyx")p.setAttribute("data-finish","onyx")}else if(p.hasAttribute("data-finish"))p.removeAttribute("data-finish")};i(this);for(let[p]of vn)this.nodes.page.classList.toggle(`bd-${p}`,p===t);for(let p of this.swatches)p.button.classList.toggle("selected",p.id===t),p.button.setAttribute("aria-pressed",String(p.id===t));{let p=Go(new Date().getHours()),f=this.nodes.sky;p.forEach((h,m)=>f.style.setProperty(`--c${(m+1)%5}`,h))}if(this.nodes.theme.setAttribute("aria-label",e?"Helles Design":"Dunkles Design"),this.nodes.theme.title=e?"Helles Design":"Dunkles Design",this.coffee){if(this.coffee.setAttribute("appearance",e?"dark":"light"),this.data)this.coffee.hass=this.data}if(this.tesla){if(this.tesla.setAttribute("appearance",e?"dark":"light"),this.data)this.tesla.hass=this.data}if(this.vacuumCard){if(this.vacuumCard.setAttribute("appearance",e?"dark":"light"),this.data)this.vacuumCard.hass=this.data}if(this.printerCard){if(this.printerCard.setAttribute("appearance",e?"dark":"light"),this.data)this.printerCard.hass=this.data}if(this.networkCard){if(this.networkCard.setAttribute("appearance",e?"dark":"light"),this.data)this.networkCard.hass=this.data}if(this.energyCard){if(this.energyCard.setAttribute("appearance",e?"dark":"light"),this.data)this.energyCard.hass=this.data}if(this.cameraCard){if(this.cameraCard.setAttribute("appearance",e?"dark":"light"),this.data)this.cameraCard.hass=this.data}for(let p of[this.coffee,this.tesla,this.vacuumCard,this.printerCard,this.networkCard,this.energyCard,this.cameraCard])i(p);for(let p of[this.tvCard,this.dishCard,this.weatherCard,...this.extras]){if(!p)continue;if(i(p),p.setAttribute("appearance",e?"dark":"light"),this.data)p.hass=this.data}let n=new Date,a=this.data?.locale?.language||navigator.language;y(this.nodes.date,new Intl.DateTimeFormat(a,{weekday:"long",day:"numeric",month:"long"}).format(n));let s=n.getHours(),o=this.room==="home"?`${s<12?"Guten Morgen":s<18?"Guten Tag":"Guten Abend"}${((p)=>p?`, ${p}`:"")(this.config.name||this.data?.user?.name?.split(" ")[0]||"")}.`:(this.config.rooms||[]).find((p)=>p.id===this.room)?.name||"Zuhause";y(this.nodes.greeting,o),y(this.nodes.clock,new Intl.DateTimeFormat(a,{hour:"2-digit",minute:"2-digit"}).format(n));let d=(this.config.lights||[]).filter((p)=>this.entity(p.entity)?.state==="on").length;y(this.nodes.summary,!P(this.data)?"Home Assistant ist getrennt. Steuerung nicht verfügbar.":this.room==="home"?!(this.config.lights||[]).length?this.homeSummary():`${d?`${d} ${d===1?"Licht ist":"Lichter sind"} an`:"Alle Lichter sind aus"}`:(()=>{let p=(this.config.lights||[]).filter((k)=>k.room===this.room),f=p.filter((k)=>this.entity(k.entity)?.state==="on").length,h=(this.config.media||[]).filter((k)=>k.room===this.room).length,m=[...new Set([...p.map((k)=>k.entity),...(this.config.controls||[]).filter((k)=>k.room===this.room).flatMap((k)=>k.items.map((E)=>typeof E==="string"?E:E.entity))])],b=m.filter((k)=>this.entity(k)?.state==="unavailable"),x=(k)=>p.find((E)=>E.entity===k)?.name||String(this.entity(k)?.attributes.friendly_name||k.split(".")[1]),v=this.roomCameras().length,w=!p.length&&!h;return[this.roomTemp(this.room),p.some((k)=>we(this.entity(k.entity)?.state))?((k)=>`${f?`${f} an`:"Kein Licht an"} · ${k} ${k===1?"Licht":"Lichter"}`)(p.filter((k)=>we(this.entity(k.entity)?.state)).length):"",this.roomHumidity(this.room),w&&v?`${v} ${v===1?"Kamera":"Kameras"}`:"",b.length===1?`${x(b[0])} nicht erreichbar`:b.length?`${b.length} Geräte nicht erreichbar`:""].filter(Boolean).join(" · ")||(m.length||v?"Alles erreichbar":"Hier ist noch nichts verbunden")})()),y(this.nodes.connection,P(this.data)?"Home Assistant":"Getrennt");for(let p of this.navs)y(p.count,p.id==="home"?"":String((this.config.lights||[]).filter((f)=>f.room===p.id&&this.entity(f.entity)?.state==="on").length||""));let l=this.entity(this.config.weather),c=ti[l?.state||""]?.[0]||"mdi:weather-partly-cloudy",g=De(l?.attributes.temperature)?`${Math.round(Number(l?.attributes.temperature))}${l?.attributes.temperature_unit||"°C"}`:"—",u=ii[l?.state||""]||Le(l?.state);U(this.nodes.weather,JSON.stringify([c,g,u]),()=>[N(c),r("span","weather-temperature",g),r("span","weather-description",u)]),this.nodes.weather.disabled=!l;for(let p of this.lightTiles){let f=this.entity(p.config.entity),h=P(this.data)&&we(f?.state),m=f?.state==="on",b=this.litBefore.get(p.config.entity);if(this.litBefore.set(p.config.entity,m),b===!1&&m&&!matchMedia("(prefers-reduced-motion: reduce)").matches)p.toggle.animate([{boxShadow:"0 0 0 0 rgba(255,182,72,.75)"},{boxShadow:"0 0 0 34px rgba(255,182,72,0)"}],{duration:900,easing:"cubic-bezier(.16,1,.3,1)"}),p.element.animate([{filter:"brightness(1.25)"},{filter:"brightness(1)"}],{duration:900,easing:"cubic-bezier(.16,1,.3,1)"});if(p.element.classList.toggle("on",m),y(p.state,h?m?p.range&&typeof f?.attributes.brightness==="number"&&f.attributes.brightness>0?Math.round(f.attributes.brightness/255*100)+"%":"An":"Aus":"Nicht verfügbar"),p.toggle.disabled=!h,p.door){let x=this.entity(p.config.door)?.state;y(p.door,x==="on"?"Tür offen":x==="off"?"Tür zu":""),p.door.hidden=!p.door.textContent,p.door.classList.toggle("open",x==="on")}if(p.toggle.setAttribute("aria-label",`${p.config.name} ${m?"aus":"ein"}schalten`),p.toggle.setAttribute("aria-pressed",String(m)),p.range){let x=f?.attributes.supported_color_modes,v=Array.isArray(x)?x.some((k)=>k!=="onoff"):typeof f?.attributes.brightness==="number",w=Math.round(Number(f?.attributes.brightness||0)/255*100);if(p.range.disabled=!h||!v,!p.range.matches(":active"))p.range.value=String(Math.max(1,w));if(p.range.parentElement.hidden=!v,p.level&&!p.range.matches(":active"))y(p.level,m?w>0?w+"%":"An":"Aus")}}if(this.nodes.lightCount)y(this.nodes.lightCount,`${this.lightTiles.filter((p)=>this.entity(p.config.entity)?.state==="on").length} an`);if(this.mediaNodes.title){let p=this.entity(this.selectedMedia),f=P(this.data)&&we(p?.state),h=p?.state==="playing",m=!!p?.attributes.media_title;y(this.mediaNodes.title,p?.attributes.media_title||(!f?"Nicht verfügbar":p?.state==="off"?"Player ist aus":"Es läuft nichts")),y(this.mediaNodes.artist,p?.attributes.media_artist||p?.attributes.media_album_name||(this.config.media||[]).find((E)=>E.entity===this.selectedMedia)?.name||"");for(let E of this.speakerButtons){let L=E.entity===this.selectedMedia;E.button.classList.toggle("selected",L),E.button.setAttribute("aria-checked",String(L));let H=this.entity(E.entity)?.state;E.button.classList.toggle("playing",H==="playing")}let b=p?.attributes.entity_picture,x=this.mediaNodes.art;if(x.hidden=!b,b&&x.getAttribute("src")!==b)x.src=b;this.mediaNodes.fallback.hidden=!!b;let v=Number(p?.attributes.supported_features||0);for(let[E,L]of[["previous",16],["next",32],["play",h?1:16384]]){let H=this.mediaNodes[E];H.disabled=!f||this.pending.has(this.selectedMedia)||!(v&L)||!h&&!m&&p?.state!=="paused"}U(this.mediaNodes.play,h?"pause":"play",()=>[N(h?"mdi:pause":"mdi:play")]),this.mediaNodes.play.setAttribute("aria-label",h?"Wiedergabe pausieren":"Wiedergabe fortsetzen");let w=this.mediaNodes.volume,k=Math.round(Number(p?.attributes.volume_level||0)*100);if(w.disabled=!f||!(v&4),this.root.activeElement!==w&&!w.matches(":active"))w.value=String(k),y(this.mediaNodes.volumeText,f?k+"%":"—")}for(let p of this.glanceNodes){let f=this.entity(p.id),h=Le(f?.state),m="";if(p.kind==="dishwasher"){let b=this.entity(this.config.dishwasher_progress);if(f?.state?.toLowerCase().includes("run")&&we(b?.state))m=b.state+"%"}if(p.kind==="vacuum"){let b=f?.attributes.battery_level;m=De(b)?b+"%":""}if(p.kind==="car")h=De(f?.state)?f.state+"% Akku":"Nicht verfügbar",m=Le(this.entity(this.config.car_charging)?.state);y(p.state,h),y(p.detail,m)}if(this.climateSection&&this.data)this.climateSection.data=this.data;this.renderTelemetry(),this.renderActivities(),this.renderRooms(),Rt(this.root)}renderTelemetry(){let e=this.nodes.telemetry;if(!e)return;let t=[];if(this.room==="home"&&this.config.telemetry!==!1&&P(this.data)){let n=(h)=>{let m=this.entity(h)?.state;return De(m)?Number(m):void 0},a=(h)=>(this.config.rooms||[]).some((m)=>m.id===h),s=this.config.climate||[];if(s.length){let h=[...new Set(s.map((v)=>v.room))].map((v)=>At(this.data,v,this.config.temperatures,s)).filter((v)=>v!==void 0),m=s.filter((v)=>ei(this.data,v,Nt(this.data,v))).length,b=Math.min(...h),x=Math.max(...h);t.push({k:"Klima",v:!h.length?"—":Math.round(b)===Math.round(x)&&Math.abs(x-b)<0.5?oe(b):`${Math.round(b)}–${Math.round(x)}°`,sub:m?`${m} ${m===1?"Raum heizt":"Räume heizen"}`:"Alles ruhig",icon:"mdi:thermostat",tone:m?"hot":"climate",act:a("heizung")?"room:heizung":"scroll:.klima-section,.climate-section"})}let o=this.config.live?.devices?.[0],d=n(o?.power),l=o?.today||this.config.strom?.today,c=n(l);if(d!==void 0||c!==void 0)t.push({k:"Strom",v:d!==void 0?je(d):Ae(c),sub:d!==void 0&&c!==void 0?`${Ae(c)} heute`:"heute",icon:"mdi:flash",tone:"power",live:d!==void 0,act:a("energie")?"room:energie":`info:${o?.power||l}`});let g=this.config.boiler,u=this.entity(g?.entity);if(g?.entity&&we(u?.state)){let h=De(u.attributes.current_temperature)?Number(u.attributes.current_temperature):void 0,m=gi(n(g.power),g.heating?this.entity(g.heating)?.state:void 0);t.push({k:g.name||"Warmwasser",v:h!==void 0?oe(h):Le(u.state),sub:m?"Heizt gerade":u.state==="off"?"Aus":"Bereit",icon:"mdi:water-boiler",tone:m?"hot":"water",act:"scroll:flatwhite-boiler-card"})}let p=this.config.agenda;if(p?.calendars?.length){let h=p.calendars.map((v)=>v.entity),m=Math.max(1,Math.min(60,Math.round(p.days||14))),b=Di(this.data,h,m);if(b)b.then((v)=>{if(v.at!==this.tmAt)this.tmSig="",this.renderTelemetry()});let x=Ri(h,m);if(x){this.tmAt=x.at;let v=Date.now(),w=ca(x.events,v),k=Xt(x.events,v).length;t.push({k:"Termine",v:k?`Heute ${k}`:"Heute frei",sub:w?ga(w,v):"Nichts geplant",icon:"mdi:calendar-blank-outline",tone:"calendar",act:"scroll:flatwhite-agenda-card"})}}let f=this.entity(this.config.weather);if(De(f?.attributes.temperature)){let h=f.state;t.push({k:"Draußen",v:oe(Number(f.attributes.temperature)),sub:ii[h]||Le(h),icon:ti[h]?.[0]||"mdi:weather-partly-cloudy",tone:"sky",act:this.weatherCard?"scroll:flatwhite-weather-card":`info:${this.config.weather}`})}}let i=JSON.stringify(t);if(i===this.tmSig)return;this.tmSig=i,e.hidden=!t.length,e.replaceChildren(...t.map((n)=>{let a=r("button",`cat tone-${n.tone}${n.live?" live":""}`);a.type="button",a.setAttribute("role","listitem");let s=r("span","cat-icon");s.append(N(n.icon));let o=r("span","cat-text");return o.append(r("span","cat-k",n.k),r("span","cat-v",n.v),r("span","cat-sub",n.sub)),a.append(s,o),a.setAttribute("aria-label",`${n.k}: ${n.v}, ${n.sub}`),a.addEventListener("click",()=>this.category(n.act)),a}))}category(e){let[t,...i]=e.split(":"),n=i.join(":");if(t==="room")return this.goRoom(n);if(t==="info")return K(this,n);if(t==="scroll"){let a=this.root.querySelector(n.split(",").map((s)=>`.bento > ${s}`).join(","));if(a)this.scrollGuard.ownScroll(()=>a.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"}))}}async run(e,t){if(this.pending.has(e)||!P(this.data))return;this.pending.add(e),this.nodes.error.hidden=!0,this.update();try{await t()}catch{this.nodes.error.textContent="Das Gerät hat nicht reagiert. Bitte nochmal versuchen.",this.nodes.error.hidden=!1}finally{this.pending.delete(e),this.update()}}async toggleLight(e){let t=this.entity(e.entity);if(!we(t?.state)||!P(this.data))return;let i=t.state!=="on";this.nodes.error.hidden=!0,this.intend(e.entity,i?"on":"off"),this.update(),await this.send(e.entity,i?"turn_on":"turn_off")}async media(e){if(!we(this.entity(this.selectedMedia)?.state))return;await this.run(this.selectedMedia,()=>this.data.callService("media_player",e,{entity_id:this.selectedMedia}))}}function we(e){return!!e&&e!=="unknown"&&e!=="unavailable"}function De(e){return e!==null&&e!==void 0&&e!==""&&Number.isFinite(Number(e))}function qo(e,t,i=[]){let n=new Set(t.map((l)=>l.id)),a=[...t,...i.filter((l)=>!n.has(l.id))],s=a.map((l)=>({room:l,lights:e.filter((c)=>c.room===l.id)})).filter((l)=>l.lights.length),o=new Set(a.map((l)=>l.id)),d=e.filter((l)=>!o.has(l.room));if(d.length)s.push({lights:d});return s}if(!customElements.get("flatwhite-coffee-card"))customElements.define("flatwhite-coffee-card",bt);if(!customElements.get("flatwhite-tesla-card"))customElements.define("flatwhite-tesla-card",et);if(!customElements.get("flatwhite-vacuum-card"))customElements.define("flatwhite-vacuum-card",Lt);if(!customElements.get("flatwhite-boiler-card"))customElements.define("flatwhite-boiler-card",lt);if(!customElements.get("flatwhite-door-card"))customElements.define("flatwhite-door-card",ct);if(!customElements.get("flatwhite-appliances-card"))customElements.define("flatwhite-appliances-card",pt);if(!customElements.get("flatwhite-controls-card"))customElements.define("flatwhite-controls-card",ht);if(!customElements.get("flatwhite-balance-card"))customElements.define("flatwhite-balance-card",ut);if(!customElements.get("flatwhite-strom-card"))customElements.define("flatwhite-strom-card",mt);if(!customElements.get("flatwhite-strom-live-card"))customElements.define("flatwhite-strom-live-card",yt);if(!customElements.get("flatwhite-agenda-card"))customElements.define("flatwhite-agenda-card",kt);if(!customElements.get("flatwhite-embed-card"))customElements.define("flatwhite-embed-card",gt);if(!customElements.get("flatwhite-spotify-card"))customElements.define("flatwhite-spotify-card",ui);if(!customElements.get("flatwhite-tv-card"))customElements.define("flatwhite-tv-card",Mt);if(!customElements.get("flatwhite-dishwasher-card"))customElements.define("flatwhite-dishwasher-card",Ct);if(!customElements.get("flatwhite-printer-card"))customElements.define("flatwhite-printer-card",Tt);if(!customElements.get("flatwhite-network-card"))customElements.define("flatwhite-network-card",$t);if(!customElements.get("flatwhite-energy-card"))customElements.define("flatwhite-energy-card",Dt);if(!customElements.get("flatwhite-camera-card"))customElements.define("flatwhite-camera-card",_t);if(!customElements.get("flatwhite-weather-card"))customElements.define("flatwhite-weather-card",zt);if(!customElements.get("flatwhite-home-card"))customElements.define("flatwhite-home-card",yn);var J=window.customCards||(window.customCards=[]);if(!J.some((e)=>e.type==="flatwhite-coffee-card"))J.push({type:"flatwhite-coffee-card",name:"La Marzocco",description:"Micra, Mini und Mini R: echte Farben und Steuerung der Maschine.",preview:!0});if(!J.some((e)=>e.type==="flatwhite-tesla-card"))J.push({type:"flatwhite-tesla-card",name:"Auto",description:"Akku, Reichweite, Laden, Schloss, Wächter, Klima und Schnellaktionen für Tesla (Fleet) und Stellantis.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-vacuum-card"))J.push({type:"flatwhite-vacuum-card",name:"Saugroboter",description:"Live-Karte, Räume, Start / Pause / Station und Reinigungsmodus für Dreame- und Mova-Saugroboter.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-tv-card"))J.push({type:"flatwhite-tv-card",name:"Fernseher",description:"Dein Fernseher mit der heutigen Two-of-a-Kind-Illustration, Ein/Aus, Lautstärke, Apps und Quellen.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-dishwasher-card"))J.push({type:"flatwhite-dishwasher-card",name:"Spülmaschine",description:"Fortschritt, Endzeit, Programme, Optionen, Start und Stopp für Home-Connect-Spülmaschinen.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-printer-card"))J.push({type:"flatwhite-printer-card",name:"3D-Drucker",description:"Fortschritt, Kamera, Temperaturen und AMS-Filament für Bambu-Lab-Drucker.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-network-card"))J.push({type:"flatwhite-network-card",name:"Netzwerk",description:"Internetstatus, Speedtest, Werbeblocker und Tailscale-Geräte.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-strom-card"))J.push({type:"flatwhite-strom-card",name:"Strom-Skala",description:"Wohin dein Strom jeden Tag geht – nach Verbrauchern aufgeteilt, mit Tagesbudget und Jahresprognose.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-strom-live-card"))J.push({type:"flatwhite-strom-live-card",name:"Strom live",description:"Was gerade verbraucht wird, in Echtzeit, dazu heute in kWh und Euro und ein Verlauf für Live, 24 h, Woche, Monat und Jahr – je Gerät umschaltbar.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-agenda-card"))J.push({type:"flatwhite-agenda-card",name:"Termine",description:"Termine aus Home-Assistant-Kalendern (z. B. iCloud über CalDAV): heute als Zeitleiste mit Jetzt-Marke, danach die nächsten Tage.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-energy-card"))J.push({type:"flatwhite-energy-card",name:"Strom",description:"Der letzte Tag deines Zählers, Stunde für Stunde nach Tarif, dazu Woche und Monat.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-camera-card"))J.push({type:"flatwhite-camera-card",name:"Kamera",description:"Ruhiges Livebild; bei Tapo-Kameras auch Privatmodus, Schwenken / Neigen, gespeicherte Positionen und Erkennung.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-weather-card"))J.push({type:"flatwhite-weather-card",name:"Wetter",description:"Jetzt, die nächsten Stunden und die Woche als Temperaturbalken.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-home-card"))J.push({type:"flatwhite-home-card",name:"Flatwhite Home",description:"Ein persönliches Home-Assistant-Dashboard mit Räumen, Licht, Heizung, Musik und mehr.",preview:!1});
