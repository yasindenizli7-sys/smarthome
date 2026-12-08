function r(e,t="",i){let n=document.createElement(e);if(t)n.className=t;if(i!==void 0)n.textContent=i;return n}function H(e){let t=document.createElement("ha-icon");return t.setAttribute("icon",e),t}function V(e,t,i,n="icon-button"){let a=r("button",n);return a.type="button",a.setAttribute("aria-label",e),a.title=e,a.append(H(t)),a.addEventListener("click",i),a}function q(e,t){if(t)e.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}function Se(e){return!e||e==="unknown"||e==="unavailable"?"Nicht verfügbar":e.replace(/_/g," ").replace(/^./,(t)=>t.toUpperCase())}function O(e){return!!e&&e.connection?.connected!==!1}function ae(e,t){e.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}function rt(e){try{return JSON.parse(localStorage.getItem(e)||"{}")}catch{return{}}}function De(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function Fe(e){let t=e;if(!t||t.tagName!=="INPUT"||t.type!=="range")return;let i=Number(t.min||0),n=Number(t.max||100);t.style.setProperty("--v",`${Math.max(0,Math.min(100,(Number(t.value)-i)/(n-i||1)*100))}%`)}function st(e){for(let t of e.querySelectorAll("input[type=range]"))Fe(t)}function Ie(e,t=300){let i=0,n,a=0;return(s,o=!1)=>{if(a=s,n!==void 0)clearTimeout(n),n=void 0;let d=()=>{i=Date.now(),n=void 0,e(a)},l=t-(Date.now()-i);if(o||l<=0)d();else n=window.setTimeout(d,l)}}var Et=new WeakMap;function k(e,t){if(e.textContent!==t)Et.delete(e),e.textContent=t}function U(e,t,i){if(Et.get(e)===t)return;e.replaceChildren(...i()),Et.set(e,t)}function G(e,t,i){if(e.getAttribute(t)!==i)e.setAttribute(t,i)}function ge(e,t,i){if(e.style.getPropertyValue(t)!==i)e.style.setProperty(t,i)}var fi=`:host {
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
.actions { display: flex; flex-wrap: wrap; gap: 8px; }
.actions .wide { flex: 1 1 130px; }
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
.door.ringing .door-when { color: var(--hot); font-weight: 700; }
.open { flex: none; }
.open.armed { background: var(--hot); color: #fff; }
.open.done { background: var(--ok); color: #fff; }
@container (max-width: 380px) { .door { flex-wrap: wrap; } .open { width: 100%; } }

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
`;var Y=`/*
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
`;var he=(e)=>e!==null&&e!==void 0&&e!==""&&Number.isFinite(Number(e))?Number(e):void 0,Lt=(e)=>!!e&&e!=="unknown"&&e!=="unavailable",Ae=(e)=>e===void 0?"—":`${Math.round(e*10)/10}°`.replace(".",","),Pe=(e)=>e===void 0?"—":e>=1000?`${(e/1000).toFixed(2).replace(".",",")} kW`:`${Math.round(e)} W`,ot=(e)=>e===void 0?"—":`${e.toFixed(1).replace(".",",")} kWh`,St=(e)=>e.toLocaleString("de-DE",{style:"currency",currency:"EUR"}),dt=4000;class Be extends HTMLElement{root=this.attachShadow({mode:"open"});config;data;card;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}set hass(e){this.data=e,this.update()}get hass(){return this.data}getCardSize(){return 4}e(e){return e?this.data?.states[e]:void 0}n(e){return he(this.e(e)?.state)}applyAppearance(){if(!this.card)return;let e=this.getAttribute("appearance")==="dark";this.card.classList.toggle("dark",e),this.card.classList.toggle("light",!e)}frame(e){let t=r("style");return t.textContent=fi+Y,this.card=r("article",`extra ${e} light`),this.root.replaceChildren(t,this.card),this.applyAppearance(),this.card}call(e,t,i){if(!this.data||!O(this.data))return;Promise.resolve(this.data.callService(e,t,i)).catch(()=>ae(this,"Das Gerät hat nicht reagiert. Bitte nochmal versuchen."))}press(e){let t=e.split(".")[0];if(t==="input_button"||t==="button")this.call(t,"press",{entity_id:e});else if(t==="script")this.call("script","turn_on",{entity_id:e});else this.call("homeassistant","toggle",{entity_id:e})}}class Oe extends Be{nodes={};setConfig(e){if(!e?.entity)throw Error("Bitte die Boiler-Entität (water_heater.*) angeben.");this.config={...e},this.build(),this.update()}build(){let e=this.config,t=this.frame("boiler"),i=r("header"),n=r("div","badge");n.append(H("mdi:water-boiler"));let a=r("div","titles"),s=r("button","title",e.name||"Warmwasser");s.addEventListener("click",()=>q(this,e.entity)),this.nodes.status=r("p","status"),a.append(s,this.nodes.status),this.nodes.chip=r("span","chip"),i.append(n,a,this.nodes.chip);let o=r("div","stage"),d=r("div","gauge");this.nodes.gauge=d;let l=r("div","gauge-inner");this.nodes.temp=r("div","gauge-value"),this.nodes.target=r("div","gauge-label"),l.append(this.nodes.temp,this.nodes.target),d.append(l);let c=r("div","side");if(e.comfort){let p=r("div","stepper"),g=V("Komforttemperatur senken","mdi:minus",()=>this.nudge(-1),"round"),u=V("Komforttemperatur erhöhen","mdi:plus",()=>this.nudge(1),"round"),m=r("div","step-read");this.nodes.comfort=r("span","step-value"),m.append(r("span","step-label","Komfort"),this.nodes.comfort),p.append(g,m,u),c.append(p)}this.nodes.idle=r("div","fact"),this.nodes.month=r("div","fact"),c.append(this.nodes.idle,this.nodes.month),o.append(d,c);let h=r("div","actions");if(e.boost){let p=r("button","primary wide");p.type="button",p.append(H("mdi:fire"),r("span","","Jetzt aufheizen")),p.addEventListener("click",()=>this.press(e.boost)),this.nodes.boost=p,h.append(p)}if(e.stop){let p=r("button","secondary wide");p.type="button",p.append(H("mdi:stop-circle-outline"),r("span","","Stopp")),p.addEventListener("click",()=>this.press(e.stop)),this.nodes.stop=p,h.append(p)}if(e.auto){let p=r("button","toggle-chip");p.type="button",p.append(H("mdi:leaf"),r("span","","Sparautomatik")),p.addEventListener("click",()=>this.call("input_boolean","toggle",{entity_id:e.auto})),this.nodes.auto=p,h.append(p)}t.append(i,o,h)}nudge(e){let t=this.config.comfort,i=this.e(t),n=he(i?.state);if(n===void 0)return;let a=he(i?.attributes.step)||1,s=he(i?.attributes.min)??40,o=he(i?.attributes.max)??65;this.call("input_number","set_value",{entity_id:t,value:Math.min(o,Math.max(s,n+e*a))})}update(){if(!this.card||!this.data)return;let e=this.config,t=this.e(e.entity),i=O(this.data)&&Lt(t?.state),n=he(t?.attributes.current_temperature),a=he(t?.attributes.temperature),s=e.heating?this.e(e.heating)?.state==="on":(this.n(e.power)??0)>50,o=this.n(e.power),d=e.auto?this.e(e.auto)?.state==="on":void 0;this.card.classList.toggle("heating",s),this.card.classList.toggle("offline",!i),k(this.nodes.status,!i?"Nicht verfügbar":s?`Heizt auf ${Ae(a)}`:n!==void 0&&a!==void 0&&n>=a-1?"Warm & bereit":`Hält ${Ae(a)}`),k(this.nodes.chip,s&&o!==void 0?Pe(o):d?"Sparmodus":i?"Bereit":"—"),this.nodes.chip.classList.toggle("hot",s),k(this.nodes.temp,Ae(n)),k(this.nodes.target,a===void 0?"":`Ziel ${Ae(a)}`);let l=n===void 0?0:Math.max(0,Math.min(1,(n-20)/50));if(this.nodes.gauge.style.setProperty("--p",String(Math.round(l*100))),this.nodes.comfort)k(this.nodes.comfort,Ae(this.n(e.comfort)));let c=this.n(e.threshold);k(this.nodes.idle,c!==void 0?`Nachheizen unter ${Ae(c)}`:""),this.nodes.idle.hidden=c===void 0;let h=this.n(e.energy),p=this.n(e.price);if(k(this.nodes.month,h===void 0?"":`Diesen Monat ${ot(h)}${p!==void 0?` · ${St(h*p)}`:""}`),this.nodes.month.hidden=h===void 0,this.nodes.auto)this.nodes.auto.classList.toggle("on",!!d),G(this.nodes.auto,"aria-pressed",String(!!d));for(let g of[this.nodes.boost,this.nodes.stop,this.nodes.auto])if(g)g.disabled=!O(this.data);if(this.nodes.boost)this.nodes.boost.classList.toggle("busy",s)}}class We extends Be{rows=[];imgTick=0;refresh;setConfig(e){let t=Array.isArray(e)?e:e?.doors;if(!t?.length)throw Error("Bitte mindestens eine Tür angeben.");this.config={doors:t,title:Array.isArray(e)?void 0:e.title},this.build(),this.update()}connectedCallback(){this.refresh??=setInterval(()=>{this.imgTick++,this.update()},1e4)}disconnectedCallback(){if(this.refresh)clearInterval(this.refresh);this.refresh=void 0;for(let e of this.rows)if(e.timer)clearTimeout(e.timer)}build(){let e=this.frame("doors"),t=r("header"),i=r("div","badge");i.append(H("mdi:doorbell-video"));let n=r("div","titles");n.append(r("h2","title",this.config.title||"Eingang"),r("p","status","Klingel & Türöffner")),t.append(i,n);let a=r("div","door-list");this.rows=[];for(let s of this.config.doors){let o=r("div","door"),d;if(s.camera){let p=r("button","snapshot");p.type="button",p.setAttribute("aria-label",`${s.name} live ansehen`),d=r("img"),d.alt="",p.append(d,r("span","live-tag","LIVE")),p.addEventListener("click",()=>q(this,s.camera)),o.append(p)}let l=r("div","door-info"),c=r("div","door-when");l.append(r("div","door-name",s.name),c),o.append(l);let h={config:s,row:o,img:d,when:c,armed:0};if(s.open){let p=r("button","primary open");p.type="button";let g=r("span","","Tür öffnen");p.append(H("mdi:door-open"),g),p.addEventListener("click",()=>this.openDoor(h)),h.open=p,h.label=g,o.append(p)}a.append(o),this.rows.push(h)}e.append(t,a)}openDoor(e){if(!e.open||!e.config.open)return;if(Date.now()-e.armed>dt){if(e.armed=Date.now(),e.open.classList.add("armed"),k(e.label,"Nochmal tippen"),e.timer)clearTimeout(e.timer);e.timer=setTimeout(()=>{e.armed=0,e.open.classList.remove("armed"),k(e.label,"Tür öffnen")},dt);return}if(e.armed=0,e.timer)clearTimeout(e.timer);let t=e.config.open;if(t.split(".")[0]==="lock")this.call("lock","unlock",{entity_id:t});else this.press(t);e.open.classList.remove("armed"),e.open.classList.add("done"),k(e.label,"Geöffnet"),e.timer=setTimeout(()=>{e.open.classList.remove("done"),k(e.label,"Tür öffnen")},3000)}update(){if(!this.card||!this.data)return;for(let e of this.rows){let t=this.e(e.config.camera);if(e.img&&t?.attributes.entity_picture){let o=`${t.attributes.entity_picture}&t=${this.imgTick}`;if(e.img.getAttribute("src")!==o)e.img.src=o}let i=this.e(e.config.ring),n=i?new Date(i.entity_id.startsWith("event.")?i.state:i.last_changed||""):void 0,a=n&&!Number.isNaN(n.getTime())?Date.now()-n.getTime():void 0,s=a!==void 0&&a<120000;if(e.row.classList.toggle("ringing",s),k(e.when,a===void 0?t?"Kamera bereit":"":s?"Klingelt gerade!":`Zuletzt geklingelt ${jn(n)}`),e.open)e.open.disabled=!O(this.data)||!Lt(this.e(e.config.open)?.state)}}}function jn(e){let t=Math.round((Date.now()-e.getTime())/60000);if(t<60)return`vor ${t} Min.`;let i=new Date;i.setHours(0,0,0,0);let n=e.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"});if(e>=i)return`heute ${n}`;if(e.getTime()>=i.getTime()-86400000)return`gestern ${n}`;return e.toLocaleDateString("de-DE",{day:"numeric",month:"short"})+` ${n}`}class Ke extends Be{rows=[];totalNode;houseRow;todayKwh;todayAt=0;todayLoading=!1;todayTimer;connectedCallback(){this.todayTimer??=setInterval(()=>{this.todayAt=0,this.update()},300000)}disconnectedCallback(){if(this.todayTimer)clearInterval(this.todayTimer);this.todayTimer=void 0}async loadToday(){let e=this.config.today,t=this.data;if(!e||!t?.callWS||this.todayLoading||Date.now()-this.todayAt<300000)return;this.todayLoading=!0;try{let i=new Date;i.setHours(0,0,0,0);let a=(await t.callWS({type:"recorder/statistics_during_period",start_time:i.toISOString(),end_time:new Date().toISOString(),statistic_ids:[e],period:"hour",types:["change"],units:{energy:"kWh"}}))?.[e]||[];this.todayKwh=a.reduce((s,o)=>s+(Number.isFinite(Number(o.change))?Number(o.change):0),0),this.todayAt=Date.now()}catch{this.todayAt=Date.now()-240000}finally{this.todayLoading=!1}this.update()}setConfig(e){if(!e?.devices?.length)throw Error("Bitte mindestens ein Gerät angeben.");this.config={...e},this.build(),this.update()}build(){let e=this.frame("appliances"),t=r("header"),i=r("div","badge");i.append(H("mdi:power-plug-outline"));let n=r("div","titles");this.totalNode=r("p","status"),n.append(r("h2","title",this.config.title||"Geräte"),this.totalNode),t.append(i,n);let a=r("div","app-list");if(this.rows=[],this.houseRow=void 0,this.config.today){let s=r("div","app house"),o=r("button","app-icon");o.type="button",o.append(H("mdi:home-lightning-bolt-outline")),o.setAttribute("aria-label","Hausverbrauch Details"),o.addEventListener("click",()=>q(this,this.config.total||this.config.today||""));let d=r("div","app-info"),l=r("div","app-state");d.append(r("div","app-name","Haus heute"),l);let c=r("div","app-value");s.append(o,d,c),a.append(s),this.houseRow={value:c,state:l}}for(let s of this.config.devices){let o=r("div","app"),d=r("button","app-icon");d.type="button",d.append(H(s.icon||"mdi:power-plug")),d.setAttribute("aria-label",`${s.name} Details`),d.addEventListener("click",()=>q(this,s.power||s.switch||""));let l=r("div","app-info"),c=r("div","app-state"),h=r("div","app-bar");h.append(r("span")),l.append(r("div","app-name",s.name),c,h);let p=r("div","app-value");o.append(d,l,p);let g;if(s.switch)g=V(`${s.name} schalten`,"mdi:power",()=>this.call("homeassistant","toggle",{entity_id:s.switch}),"round power"),o.append(g);a.append(o),this.rows.push({config:s,row:o,state:c,value:p,bar:h,toggle:g})}e.append(t,a)}update(){if(!this.card||!this.data)return;let e=this.n(this.config.price),t=this.rows.map((o)=>this.n(o.config.power)??0),i=Math.max(100,...t),n=0,a=0;this.rows.forEach((o,d)=>{let l=this.n(o.config.power),c=this.n(o.config.energy),h=o.config.switch?this.e(o.config.switch)?.state==="on":!0,p=(l??0)>=(o.config.running??5);if(n+=l??0,a+=c??0,o.row.classList.toggle("running",p),o.row.classList.toggle("off",!h),k(o.state,!h?"Aus":l===void 0?"Kein Messwert":p?"Läuft":"Ruht"),k(o.value,`${Pe(l)}${c!==void 0?`
${ot(c)}${e!==void 0?` · ${St(c*e)}`:""}`:""}`),o.bar.firstElementChild.style.width=`${Math.round(t[d]/i*100)}%`,o.toggle)o.toggle.classList.toggle("on",h),o.toggle.setAttribute("aria-pressed",String(h)),o.toggle.disabled=!O(this.data)});let s=this.n(this.config.total);if(this.houseRow){this.loadToday();let o=this.todayKwh;k(this.houseRow.value,o===void 0?"…":`${ot(o)}${e!==void 0?`
${St(o*e)}`:""}`),k(this.houseRow.state,s!==void 0?`Jetzt ${Pe(s)} · seit 0 Uhr`:"seit 0 Uhr")}if(this.totalNode)k(this.totalNode,`Geräte ${Pe(n)}${s!==void 0&&!this.houseRow?` · Haus ${Pe(s)}`:""}${a?` · Monat ${ot(a)}`:""}`)}}var bi=new Set(["switch","input_boolean","light","fan","automation","siren","lock"]),vi=new Set(["number","input_number"]),yi=new Set(["select","input_select"]),Vn={switch:"mdi:toggle-switch-outline",input_boolean:"mdi:toggle-switch-outline",light:"mdi:lightbulb-outline",automation:"mdi:robot-outline",number:"mdi:tune-variant",input_number:"mdi:tune-variant",select:"mdi:format-list-bulleted",input_select:"mdi:format-list-bulleted",lock:"mdi:lock-outline",siren:"mdi:alarm-light-outline",fan:"mdi:fan",sensor:"mdi:information-outline",binary_sensor:"mdi:information-outline"};class je extends Be{rows=[];setConfig(e){if(!e?.items?.length)throw Error("Bitte mindestens einen Eintrag angeben.");this.config={...e},this.build(),this.update()}disconnectedCallback(){for(let e of this.rows)if(e.timer)clearTimeout(e.timer)}label(e){if(e.name)return e.name;let t=this.e(e.entity);return String(t?.attributes.friendly_name||e.entity.split(".")[1].replace(/_/g," "))}build(){let e=this.frame("controls"),t=r("header"),i=r("div","badge");i.append(H(this.config.icon||"mdi:tune-variant"));let n=r("div","titles");n.append(r("h2","title",this.config.title||"Steuerung")),t.append(i,n);let a=r("div","ctl-list");this.rows=[];for(let s of this.config.items){let o=typeof s==="string"?{entity:s}:s,d=o.entity.split(".")[0],l=r("div","ctl"),c=r("button","app-icon");c.type="button",c.append(H(o.icon||Vn[d]||"mdi:circle-outline")),c.setAttribute("aria-label","Details"),c.addEventListener("click",()=>q(this,o.entity));let h=r("div","app-info"),p=r("div","app-name"),g=r("div","app-state");h.append(p,g),l.append(c,h);let u={item:o,row:l,state:g,armed:0};if(bi.has(d)&&!o.readonly){let m=r("button","switch");m.type="button",m.append(r("span","knob")),m.addEventListener("click",()=>this.toggle(u)),u.control=m,l.append(m)}else if(vi.has(d)&&!o.readonly){let m=r("div","stepper small");u.down=V("Weniger","mdi:minus",()=>this.nudge(u,-1),"round"),u.up=V("Mehr","mdi:plus",()=>this.nudge(u,1),"round"),u.value=r("span","step-value"),m.append(u.down,u.value,u.up),l.append(m)}else if(yi.has(d)&&!o.readonly){let m=r("select","ctl-select");m.addEventListener("change",()=>this.call(d,"select_option",{entity_id:o.entity,option:m.value})),u.select=m,l.append(m)}a.append(l),this.rows.push(u),l._name=p}e.append(t,a)}toggle(e){let t=e.item.entity,i=t.split(".")[0];if(e.item.confirm&&Date.now()-e.armed>dt){if(e.armed=Date.now(),e.row.classList.add("armed"),k(e.state,"Nochmal tippen zum Schalten"),e.timer)clearTimeout(e.timer);e.timer=setTimeout(()=>{e.armed=0,e.row.classList.remove("armed"),this.update()},dt);return}if(e.armed=0,e.row.classList.remove("armed"),e.timer)clearTimeout(e.timer);if(i==="lock")this.call("lock",this.e(t)?.state==="locked"?"unlock":"lock",{entity_id:t});else this.call("homeassistant","toggle",{entity_id:t})}nudge(e,t){let i=this.e(e.item.entity),n=he(i?.state);if(n===void 0)return;let a=he(i?.attributes.step)||1,s=he(i?.attributes.min)??0,o=he(i?.attributes.max)??100,d=Math.round(Math.min(o,Math.max(s,n+t*a))*1000)/1000;this.call(e.item.entity.split(".")[0],"set_value",{entity_id:e.item.entity,value:d})}update(){if(!this.card||!this.data)return;let e=O(this.data);for(let t of this.rows){let i=this.e(t.item.entity),n=Lt(i?.state);k(t.row._name,this.label(t.item));let a=t.item.entity.split(".")[0],s=String(i?.attributes.unit_of_measurement||""),o=i?.state==="on"||i?.state==="unlocked"||i?.state==="open";if(t.row.classList.toggle("on",n&&o),t.row.classList.toggle("unavailable",!n),!t.armed)k(t.state,!n?"Nicht verfügbar":bi.has(a)||a==="binary_sensor"?i.state==="locked"?"Verriegelt":i.state==="unlocked"?"Entriegelt":o?"An":"Aus":vi.has(a)?"":yi.has(a)?"":`${i.state}${s?" "+s:""}`.replace(".",","));if(t.control)t.control.classList.toggle("on",o),t.control.setAttribute("aria-pressed",String(o)),t.control.disabled=!e||!n;if(t.value){let d=he(i?.state);k(t.value,d===void 0?"—":`${String(Math.round(d*100)/100).replace(".",",")}${s?" "+s:""}`),t.down.disabled=t.up.disabled=!e||!n,t.state.hidden=!0}if(t.select){let d=Array.isArray(i?.attributes.options)?i.attributes.options:[],l=d.join("|");if(t.select.dataset.key!==l)t.select.replaceChildren(...d.map((c)=>{let h=r("option","",c);return h.value=c,h})),t.select.dataset.key=l;if(i&&t.select.value!==i.state)t.select.value=i.state;t.select.disabled=!e||!n,t.state.hidden=!0}}}}var xi="/local/flatwhite-home/photos";function ki(e){if(e)xi=e.replace(/\/$/,"")}function Q(e){return`${xi}/${e}`}var wi=new Map,_i="flatwhite-photo-ratios";function Ci(){try{return JSON.parse(localStorage.getItem(_i)||"{}")||{}}catch{return{}}}function Un(e,t){let i=Ci();if(!Number.isFinite(t)||t<=0||i[e]===t)return;i[e]=t;try{localStorage.setItem(_i,JSON.stringify(i))}catch{}}function Le(e){let t=wi.get(e);if(!t)t=new Promise((i)=>{let n=new Image;n.onload=()=>{if(n.naturalWidth&&n.naturalHeight)Un(e,n.naturalWidth/n.naturalHeight);i(!0)},n.onerror=()=>i(!1),n.src=e}),wi.set(e,t);return t}function Tt(e){let t=Ci()[e];return t>0?t:void 0}function Mt(e,t){e.style.aspectRatio=String(t),e.addEventListener("load",()=>{if(e.style.removeProperty("aspect-ratio"),!e.getAttribute("style"))e.removeAttribute("style")},{once:!0})}function re(e,t,i){if(e.dataset.photo===t)return;e.dataset.photo=t;let n=Tt(t);if(e.hidden=!n,i)i.hidden=!!n;if(n)Mt(e,n),e.src=t;Le(t).then((a)=>{if(e.dataset.photo!==t)return;if(e.hidden=!a,i)i.hidden=a;if(!a)e.style.removeProperty("aspect-ratio"),e.removeAttribute("src");else if(e.getAttribute("src")!==t)e.src=t})}function Ei(e,t,i){let n=JSON.stringify(t);if(e.dataset.photo===n)return;if(e.dataset.photo=n,e.hidden=!0,i)i.hidden=!1;e.removeAttribute("src"),e.style.removeProperty("aspect-ratio"),(async()=>{for(let a of t){let s=await Le(a);if(e.dataset.photo!==n)return;if(s){re(e,a,i);return}}})()}function Si(e,t){let i=e?.entities?.[t]?.device_id;return i?e?.devices?.[i]:void 0}var At=(e)=>String(e||"").toLowerCase().replace(/[™®]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),Li=(e)=>At(e).split("-")[0];function $t(e,t){let i=Si(e,t),n=Li(i?.manufacturer),a=At(i?.model);return n&&a?`${n}-${a}.webp`:void 0}var qn=new Set(["samsung","lg","sony","philips","hisense","tcl","panasonic","vizio"]);function Ti(e,t){let i=Si(t,e.entity),n=Li(i?.manufacturer),a=At(i?.model),s=`${e.entity} ${e.name}`.toLowerCase(),o=t?.states[e.entity]?.attributes.device_class,d=$t(t,e.entity),l=d?[d]:[],c={files:[...l,"tv.webp"],glyph:"mdi:television"},h=(p)=>({files:[...l,...p?[p]:[],"speaker.webp"],glyph:"mdi:speaker"});if(o==="tv")return c;if(a.includes("homepod")||!a&&s.includes("homepod"))return h("homepod-mini.webp");if(n==="sonos"||!n&&s.includes("sonos"))return h("sonos-one.webp");if(o==="speaker"||o==="receiver"||/(?:sound-?bar|speaker)/.test(a))return h();if(!o&&qn.has(n))return c;return/(^|[^a-z])tv([^a-z]|$)/.test(s)?c:h()}var lt={micra:"Linea Micra",mini:"Linea Mini","mini-r":"Linea Mini R"};var Ht={cream:"Cream",black:"Black",white:"White",red:"Red",blue:"Blue (2026)",satin:"Satin metal (Micra)",grey:"Grey (Mini)",brushed:"Brushed stainless",stainless:"Stainless steel","light-blue":"Light blue",yellow:"Yellow"},zt={micra:["cream","black","white","red","blue","satin","brushed"],mini:["stainless","black","white","red","light-blue","yellow"],"mini-r":["cream","black","white","red","blue","grey","brushed"]};function Mi(e,t){if(e==="micra"||e==="mini"||e==="mini-r")return e;let i=t?.toLowerCase().replace(/[_-]+/g," ").trim()??"";if(/mini\s*r\b/.test(i))return"mini-r";return i.includes("mini")?"mini":"micra"}function Gn(e,t){return zt[e].includes(t)}function Yn(e){return e==="mini"?"stainless":"cream"}function Nt(e,t){return t&&Gn(e,t)?t:Yn(e)}var Ai={steamPower:["switch","steam_boiler",["steam_boiler_enable","steam_boiler"]],steamLevel:["select","steam_level",["steam_temp_select","steam_level"]],coffeeTarget:["number","coffee_target_temperature",["coffee_temp","coffee_target_temperature"]],coffeeReady:["sensor","coffee_boiler_ready_time",["coffee_boiler_ready_time"]],steamReady:["sensor","steam_boiler_ready_time",["steam_boiler_ready_time"]],brewing:["binary_sensor","brewing_active",["brew_active","brewing_active"]],brewStart:["sensor","brewing_start_time",["brewing_start_time"]],water:["binary_sensor","water_tank_empty",["water_tank","water_tank_empty"]],shots:["sensor","total_coffees_made",["drink_stats_coffee","total_coffees_made"]]};function $i(e,t,i){let n=e.split(".").slice(1).join("."),a={};for(let s of Object.keys(Ai)){let[o,d,l]=Ai[s],c=t?i.filter((u)=>u.device_id===t&&!u.disabled_by&&u.entity_id.startsWith(o+".")&&l.some((m)=>u.unique_id?.endsWith("_"+m))):[],h=n?`${o}.${n}_${d}`:"",p=i.find((u)=>u.entity_id===h),g=!p||!p.disabled_by&&(!t||p.device_id===t);a[s]=c.length===1?c[0].entity_id:c.length>1||!g?"":h}return a}function Ve(e){if(!e||e==="unavailable"||e==="unknown")return;let t=Date.parse(e);return Number.isFinite(t)?t:void 0}function ve(e){return!!e&&e!=="unavailable"&&e!=="unknown"}function Rt(e,t){let i=Math.max(0,Math.ceil((e-t)/1000));return i>=60?`${Math.ceil(i/60)} min`:`${i} s`}function Dt(e,t,i){if(e==="off")return"Off";if(e!=="on")return"Unavailable";if(t===void 0)return"On";return t>i?`Ready in ${Rt(t,i)}`:"Ready"}function Hi(e,t){if(e===void 0||e>t)return;let i=Math.floor((t-e)/1000);return`${Math.floor(i/60).toString().padStart(2,"0")}:${(i%60).toString().padStart(2,"0")}`}function Ft(e){return e==="Ready"||e==="On"||e.startsWith("Ready in")?"ready":"inactive"}function zi(e){return e==="off"?"OK":e==="on"?"Refill needed":"Unavailable"}var Ni=':host{display:block;height:100%;min-height:328px;container-type:inline-size;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:var(--primary-text-color)}*{box-sizing:border-box}button,select{font:inherit}ha-card{height:100%;min-height:328px;border-radius:28px;display:grid;grid-template-rows:auto minmax(100px,1fr) auto auto;gap:14px;padding:22px;border:1px solid transparent;box-shadow:none;overflow:hidden}.signature.light{--fg:#29241f;--muted:#686057;--face:#f8f8ee;--well:#e8e4da;--line:#ded8ce;--success:#35834e;--warning:#9c6f0d;--danger:#9b342a}.signature.dark{--fg:#f5eadb;--muted:#c6b6a7;--face:#302621;--well:#514036;--line:#675344;--success:#80b88c;--warning:#e1ba69;--danger:#ffb4a5}.glass.light{--fg:#202a36;--muted:#546170;--face:#ffffffa8;--well:#ffffff7a;--line:#ffffffb3;--success:#287941;--warning:#966810;--danger:#a02f30}.glass.dark{--fg:#f6f8fb;--muted:#c0c9d7;--face:#253247a8;--well:#ffffff12;--line:#ffffff26;--success:#8bcb9a;--warning:#e6c16d;--danger:#ffb5ad}ha-card{background:var(--face);color:var(--fg);border-color:var(--line)}.glass{backdrop-filter:blur(24px)}header{display:flex;align-items:center;gap:10px}.heading{flex:1;min-width:0}h2{margin:0;font-size:25px;line-height:1.1;overflow-wrap:anywhere}.wordmark{display:block;width:148px;height:27px;background:var(--fg);mask:left center/contain no-repeat}.maker{display:block;width:80px;height:14px;margin-top:5px;background:var(--muted);mask:left center/contain no-repeat}.icon-button{border:1px solid var(--line);background:var(--well);color:var(--fg);height:38px;width:38px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;cursor:pointer}.settings{border-color:transparent;background:transparent;width:30px}.power.on{background:var(--fg);color:var(--face)}ha-icon{--mdc-icon-size:19px}button:disabled{opacity:.4;cursor:default}button:focus-visible,select:focus-visible{outline:3px solid var(--fg);outline-offset:3px}.body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:center;min-height:0}.read{min-width:0}.status{font-size:18px;font-weight:650;letter-spacing:-.025em;line-height:1.2}.detail{color:var(--muted);font-size:12px;margin-top:4px;line-height:1.3}.detail:empty{display:none}.reading{display:flex;align-items:baseline;margin-top:20px;font-variant-numeric:tabular-nums;white-space:nowrap}.value{font-size:48px;line-height:1;letter-spacing:-.04em;font-weight:500}.unit{font-size:25px;letter-spacing:-.025em}.caption{font-size:12px;color:var(--muted);margin-top:7px}.photo{width:100%;height:100%;max-height:190px;min-height:0;object-fit:contain}.controls{display:grid;gap:9px}.control-row{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px}.segmented{display:flex;border-radius:24px;background:var(--well);border:1px solid var(--line);padding:3px}.segment{height:33px;min-width:38px;padding:0 10px;background:transparent;color:var(--fg);border:0;border-radius:20px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}.segment.selected{background:var(--fg);color:var(--face)}.segment+.segment{margin-left:2px}footer{display:flex;justify-content:space-between;gap:12px}.indicator{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--muted)}.dot{height:6px;width:6px;border-radius:50%;background:var(--muted)}.dot[data-state=ready]{background:var(--success)}.dot[data-state=waiting]{background:var(--warning)}.error{font-size:12px;color:var(--danger);margin:0}dialog{color:var(--primary-text-color,#253042);background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#d4dae2);border-radius:24px;padding:24px;width:min(360px,calc(100vw - 32px));box-shadow:0 16px 60px #0003}dialog::backdrop{background:#10182766;backdrop-filter:blur(8px)}.sheet-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}h3{font-size:18px;margin:0}.sheet-header .icon-button{color:inherit;border-color:var(--divider-color,#ddd);background:transparent}label{display:grid;gap:7px;margin-top:16px;font-size:13px;font-weight:600}select{width:100%;padding:11px 12px;border-radius:12px;border:1px solid var(--divider-color,#c7ced8);background:var(--secondary-background-color,#f4f6f9);color:inherit;font-weight:400}.sheet-note{font-size:12px;line-height:1.5;color:var(--secondary-text-color,#606b78);margin-bottom:0}@container(min-width:500px){.controls{grid-template-columns:1fr 1fr;gap:26px}.value{font-size:58px}.status{font-size:22px}.photo{max-height:200px}}@container(max-width:320px){ha-card{padding:16px;gap:12px}.wordmark{width:128px;height:24px}.settings{width:24px}.value{font-size:38px}.status{font-size:16px}.segment{min-width:30px;padding:0 7px}.photo{max-height:155px}.maker{display:none}}@media(prefers-reduced-motion:no-preference){button{transition:background .18s,color .18s,opacity .18s}.dot{transition:background .2s}}\n\n/* Text fallbacks when no wordmark/logo files are supplied. */\nh2:not(.wordmark){font-size:24px;font-weight:650;letter-spacing:-.025em}\n.maker:not(.logo){width:auto;height:auto;background:none;mask:none;-webkit-mask:none;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}\n.photo[hidden]{display:none}\n\n/* Polish: a bigger machine fills the card\'s middle, and no label under 12px. */\n.photo{max-height:250px}\n.indicator{font-size:12px}\n.maker:not(.logo){font-size:12px}\n';class Ue extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;registry=[];registryLoaded=!1;loadingRegistry=!1;preferences={};pending=!1;error="";timer;nodes={};levels=[];modelSelect;finishSelect;styleSelect;sheet;setConfig(e){if(!e.entity?.startsWith("switch."))throw Error("Select the La Marzocco power switch.");let t=this.config.entity!==e.entity;if(this.config={...e},t)this.preferences=rt("flatwhite-coffee:"+e.entity),this.registryLoaded=!1,this.registry=[];this.ensureDOM(),this.update()}set hass(e){this.data=e,this.ensureDOM(),this.loadRegistry(),this.update()}get hass(){return this.data}connectedCallback(){this.ensureDOM(),this.update()}disconnectedCallback(){if(this.timer)clearInterval(this.timer);this.timer=void 0}getCardSize(){return 7}getGridOptions(){return{columns:12,rows:6,min_columns:6,min_rows:5}}static getStubConfig(e){return{entity:Object.keys(e.states).find((t)=>t.startsWith("switch.")&&/lmlm|coffee_machine/.test(t))||"switch.coffee_machine",model:"auto",finish:"cream",style:"signature"}}async loadRegistry(){if(this.registryLoaded||this.loadingRegistry||!this.data?.callWS)return;this.loadingRegistry=!0;try{this.registry=await this.data.callWS({type:"config/entity_registry/list"}),this.registryLoaded=!0}catch{this.registryLoaded=!0}finally{this.loadingRegistry=!1,this.update()}}get deviceId(){return this.registry.find((e)=>e.entity_id===this.config.entity)?.device_id||this.data?.entities?.[this.config.entity]?.device_id}get model(){return Mi(this.preferences.model||this.config.model||"auto",this.data?.devices?.[this.deviceId||""]?.model)}get finish(){return Nt(this.model,this.preferences.finish||this.config.finish)}get cardStyle(){return this.preferences.style||this.config.style||"signature"}get bindings(){return $i(this.config.entity,this.deviceId,this.registry)}entity(e){return this.data?.states[e]}get key(){return"flatwhite-coffee:"+this.config.entity}ensureDOM(){if(this.nodes.card)return;let e=r("style");e.textContent=Ni+Y,this.root.append(e);let t=r("ha-card","coffee");this.nodes.card=t,this.root.append(t);let i=r("header"),n=r("div","heading"),a=r("h2");this.nodes.title=a,n.append(a);let s=r("span","maker");s.setAttribute("role","img"),s.setAttribute("aria-label","La Marzocco"),s.textContent="La Marzocco",Le(Q("la-marzocco.svg")).then((v)=>{if(!v)return;s.textContent="",s.classList.add("logo"),s.style.maskImage=`url("${Q("la-marzocco.svg")}")`}),n.append(s),i.append(n);let o=V("Machine appearance","mdi:dots-horizontal",()=>this.openSettings(),"icon-button settings");i.append(o),this.nodes.power=V("Turn machine on","mdi:power",()=>void this.power(),"icon-button power"),i.append(this.nodes.power),t.append(i);let d=r("div","body"),l=r("div","read");this.nodes.status=r("div","status"),this.nodes.status.setAttribute("role","status"),this.nodes.detail=r("div","detail");let c=r("div","reading");this.nodes.value=r("span","value","—"),this.nodes.unit=r("span","unit"),c.append(this.nodes.value,this.nodes.unit),this.nodes.caption=r("div","caption","Coffee target"),l.append(this.nodes.status,this.nodes.detail,c,this.nodes.caption),this.nodes.photo=r("img","photo"),d.append(l,this.nodes.photo),t.append(d);let h=r("div","controls"),p=r("div","control-row");this.nodes.tempLabel=r("span","","Temperature");let g=r("div","segmented");this.nodes.lower=V("Lower coffee target","mdi:minus",()=>void this.temperature(-1),"segment"),this.nodes.raise=V("Raise coffee target","mdi:plus",()=>void this.temperature(1),"segment"),g.append(this.nodes.lower,this.nodes.raise),p.append(this.nodes.tempLabel,g);let u=r("div","control-row");u.append(r("span","","Steam")),this.nodes.steam=r("div","segmented steam"),this.nodes.steam.setAttribute("role","group"),this.nodes.steam.setAttribute("aria-label","Steam boiler"),u.append(this.nodes.steam),h.append(p,u),t.append(h);let m=r("footer");for(let v of["coffee","steam","water"]){let x=r("span","indicator"),b=r("span","dot");b.setAttribute("aria-hidden","true");let S=r("span","",v[0].toUpperCase()+v.slice(1));x.append(b,S),m.append(x),this.nodes[v+"Dot"]=b,this.nodes[v+"Indicator"]=x}t.append(m),this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),t.append(this.nodes.error);let f=r("dialog");this.sheet=f,f.setAttribute("aria-label","Machine appearance");let y=r("div","sheet-header");y.append(r("h3","","Machine appearance"),V("Close appearance settings","mdi:close",()=>f.close())),f.append(y);for(let[v,x]of[["model","Machine"],["finish","Finish"],["style","Style"]]){let b=r("label");b.append(r("span","",x));let S=r("select");if(S.setAttribute("aria-label",x),b.append(S),f.append(b),v==="model")this.modelSelect=S;if(v==="finish")this.finishSelect=S;if(v==="style")this.styleSelect=S;S.addEventListener("change",()=>{if(this.preferences[v]=S.value,v==="model")this.preferences.finish=Nt(this.model,this.preferences.finish||this.config.finish);De(this.key,this.preferences),this.update(),this.syncSettings()})}f.append(r("p","sheet-note","Appearance saves on this browser. Configure the power entity in the card editor.")),f.addEventListener("click",(v)=>{if(v.target===f){let x=f.getBoundingClientRect(),b=v;if(b.clientX<x.left||b.clientX>x.right||b.clientY<x.top||b.clientY>x.bottom)f.close()}}),this.root.append(f)}openSettings(){this.syncSettings(),this.sheet?.showModal()}syncSettings(){let e=(t,i,n)=>{if(!t)return;t.replaceChildren(...Object.entries(i).map(([a,s])=>{let o=r("option","",s);return o.value=a,o})),t.value=n};e(this.modelSelect,{auto:"Automatic (Home Assistant)",...lt},this.preferences.model||this.config.model||"auto"),e(this.finishSelect,Object.fromEntries(zt[this.model].map((t)=>[t,Ht[t]])),this.finish),e(this.styleSelect,{signature:"La Marzocco · cream / brown",glass:"Liquid Glass"},this.cardStyle)}update(){if(!this.nodes.card||!this.config.entity)return;let e=this.data,t=this.bindings,i=this.entity(this.config.entity),n=i?.state==="on",a=O(e)&&ve(i?.state),s=this.entity(t.coffeeTarget),o=this.entity(t.steamPower),d=this.entity(t.steamLevel),l=this.entity(t.water),c=Date.now(),h=Ve(this.entity(t.coffeeReady)?.state),p=n&&this.entity(t.brewing)?.state==="on",g=l?.state==="on",u=Ve(this.entity(t.brewStart)?.state),f=`coffee ${(this.getAttribute("appearance")?this.getAttribute("appearance")==="dark":e?.themes?.darkMode??matchMedia("(prefers-color-scheme:dark)").matches)?"dark":"light"} ${this.cardStyle==="glass"?"glass":"signature"}`;if(this.nodes.card.className!==f)this.nodes.card.className=f;let y=this.config.title||lt[this.model],v=Q(`wordmark-${this.model}.svg`),x=this.nodes.title;if(x.dataset.shows!==`${this.model}|${y}`){if(x.dataset.shows=`${this.model}|${y}`,k(x,y),x.style.maskImage="none",x.classList.remove("wordmark"),!this.config.title){let E=this.model;Le(v).then((_)=>{if(!_||this.model!==E||this.config.title)return;k(x,""),x.style.maskImage=`url("${v}")`,x.classList.add("wordmark"),x.setAttribute("aria-label",y)})}}let b=this.nodes.photo;re(b,Q(`coffee-${this.model}-${this.finish}.webp`)),b.alt=`La Marzocco ${lt[this.model]} in ${Ht[this.finish].toLowerCase()}`,k(this.nodes.status,!a?"Nicht verfügbar":g?"Refill water":!n?"Standby":p?"Brewing":h===void 0?"Powered on":h>c?"Warming up":"Ready to brew"),k(this.nodes.detail,!a?"Check the Home Assistant connection":g?"Fill the water tank to continue":n&&h&&h>c?`Coffee ready in ${Rt(h,c)}`:n&&h&&!p?"Coffee boiler ready":"");let S=ve(s?.state)?Number(s?.state):NaN,C=p&&!g?Hi(u,c):void 0;k(this.nodes.value,C||(p&&!g?"—":Number.isFinite(S)?String(S):"—")),k(this.nodes.unit,p&&!g?"":Number.isFinite(S)?s?.attributes.unit_of_measurement||e?.config?.unit_system?.temperature||"°C":""),k(this.nodes.caption,p&&!g?"Shot time":"Coffee target"),k(this.nodes.tempLabel,p&&Number.isFinite(S)?`Temperature · ${S}${s?.attributes.unit_of_measurement||"°C"}`:"Temperature");let L=(E,_)=>{E.disabled=_};L(this.nodes.power,!a||this.pending),this.nodes.power.setAttribute("aria-label",n?"Turn machine off":"Turn machine on"),this.nodes.power.title=n?"Turn machine off":"Turn machine on",this.nodes.power.setAttribute("aria-pressed",String(n)),this.nodes.power.classList.toggle("on",n),L(this.nodes.lower,!a||!Number.isFinite(S)||this.pending),L(this.nodes.raise,!a||!Number.isFinite(S)||this.pending);let F=d?["off","1","2","3"]:["off","on"];if(this.levels.map((E)=>E.dataset.value).join()!==F.join())this.levels=F.map((E)=>{let _=r("button","segment",E==="off"?"Aus":E==="on"?"An":E);return _.type="button",_.dataset.value=E,_.setAttribute("aria-label",E==="off"?"Turn steam off":E==="on"?"Turn steam on":`Steam level ${E}`),_.addEventListener("click",()=>void this.setSteam(E)),_}),this.nodes.steam.replaceChildren(...this.levels);for(let E of this.levels){let _=o?.state==="on"?d?d.state:"on":"off";E.setAttribute("aria-pressed",String(E.dataset.value===_)),E.classList.toggle("selected",E.dataset.value===_),E.disabled=!a||!ve(o?.state)||!!d&&!ve(d.state)||this.pending}let I=a?Dt(i?.state,h,c):"Nicht verfügbar",P=a?Dt(!n?"off":o?.state,Ve(this.entity(t.steamReady)?.state),c):"Nicht verfügbar",T=a?zi(l?.state):"Nicht verfügbar";for(let[E,_,N]of[["coffee",I,Ft(I)],["steam",P,Ft(P)],["water",T,T==="OK"?"ready":T==="Refill needed"?"waiting":"inactive"]])this.nodes[E+"Dot"].dataset.state=N,this.nodes[E+"Indicator"].title=`${E}: ${_}`,this.nodes[E+"Indicator"].setAttribute("aria-label",`${E}: ${_}`);k(this.nodes.error,this.error),this.nodes.error.hidden=!this.error;let z=Ve(this.entity(t.steamReady)?.state),W=a&&n&&(p||h!==void 0&&h>c||z!==void 0&&z>c);if(W&&!this.timer&&this.isConnected)this.timer=setInterval(()=>this.update(),1000);if(!W&&this.timer)clearInterval(this.timer),this.timer=void 0}async perform(e){if(this.pending)return;this.pending=!0,this.error="",this.update();try{await e()}catch{this.error="Could not update the machine. Try again."}finally{this.pending=!1,this.update()}}async power(){if(!O(this.data)||!ve(this.entity(this.config.entity)?.state))return;await this.perform(()=>this.data.callService("switch",this.entity(this.config.entity)?.state==="on"?"turn_off":"turn_on",{entity_id:this.config.entity}))}async temperature(e){let t=this.bindings,i=this.entity(t.coffeeTarget);if(!O(this.data)||!ve(i?.state))return;let n=Number(i.state);if(!Number.isFinite(n))return;let a=Number(i.attributes.min??85),s=Number(i.attributes.max??104),o=Number(i.attributes.step??0.5),d=Math.min(s,Math.max(a,Math.round((n+e*o)*100)/100));if(d===n)return;await this.perform(()=>this.data.callService("number","set_value",{entity_id:t.coffeeTarget,value:d}))}async setSteam(e){let t=this.bindings,i=this.entity(t.steamPower),n=this.entity(t.steamLevel);if(!O(this.data)||!ve(i?.state)||n&&!ve(n.state))return;await this.perform(async()=>{if(e==="off"||e==="on")return this.data.callService("switch",e==="off"?"turn_off":"turn_on",{entity_id:t.steamPower});if(!n||!["1","2","3"].includes(e)||Array.isArray(n.attributes.options)&&!n.attributes.options.includes(e))throw Error("Unsupported level");await this.data.callService("switch","turn_on",{entity_id:t.steamPower}),await this.data.callService("select","select_option",{entity_id:t.steamLevel,option:e})})}}var ye=["weather","rooms","media","coffee","tv","lights","network","climate","dishwasher","tesla","vacuum","printer","camera","energy"],Di=["coffee","tv","dishwasher","tesla","vacuum","printer","network","energy","camera"];function Fi(e,t){let i=t?.rooms,n=new Map(e.map((c)=>[c.id,c])),a=(i?.order??[]).filter((c,h,p)=>n.has(c)&&p.indexOf(c)===h),s=new Set(a),d=[...a.map((c)=>n.get(c)),...e.filter((c)=>!s.has(c.id))].map((c)=>({...c,name:i?.names?.[c.id]??c.name,icon:i?.icons?.[c.id]??c.icon})),l=new Set(i?.hidden??[]);return{all:d,visible:d.filter((c)=>!l.has(c.id))}}function Ot(e){let t=(e?.overview?.order??[]).filter((n,a,s)=>ye.includes(n)&&s.indexOf(n)===a),i=[...t,...ye.filter((n)=>!t.includes(n))];return Object.fromEntries(i.map((n,a)=>[n,a]))}function Ii(e){let t=Ot(e);return ye.every((i,n)=>t[i]===n)}function Pi(e){return new Set((e?.overview?.hidden??[]).filter((t)=>ye.includes(t)))}function pt(e,t){let i=new Set(t?.hidden_entities??[]);return i.size?e.filter((n)=>!i.has(n.entity)):e}var ct=(e)=>!!e&&typeof e==="object"&&!Array.isArray(e);function Pt(e){if(Array.isArray(e))return e;if(!ct(e))return e;let t={};for(let[i,n]of Object.entries(e)){let a=Pt(n);if(!(Array.isArray(a)?a.length===0:ct(a)&&Object.keys(a).length===0))t[i]=a}return t}function Ri(e,t,i){let n={...e??{}};if(i)n[t]=i;else delete n[t];return n}function It(e,t,i){let n=e??[];return i?n.includes(t)?n:[...n,t]:n.filter((a)=>a!==t)}function Wt(e,t){let i=structuredClone(e.customise??{}),n={...e.placement??{}},a={...e};for(let s of t)if(s.kind==="roomOrder")i.rooms={...i.rooms,order:[...s.order]};else if(s.kind==="overviewOrder")i.overview={...i.overview,order:[...s.order]};else if(s.kind==="roomName")i.rooms={...i.rooms,names:Ri(i.rooms?.names,s.id,s.name)};else if(s.kind==="roomIcon")i.rooms={...i.rooms,icons:Ri(i.rooms?.icons,s.id,s.icon)};else if(s.kind==="hide")if(s.list==="rooms")i.rooms={...i.rooms,hidden:It(i.rooms?.hidden,s.id,s.hidden)};else if(s.list==="overview")i.overview={...i.overview,hidden:It(i.overview?.hidden,s.id,s.hidden)};else i.hidden_entities=It(i.hidden_entities,s.id,s.hidden);else if(s.kind==="lightsGrouping")if(s.grouping==="room")a.lights_grouping="room";else delete a.lights_grouping;else if(s.room)n[s.card]=s.room;else delete n[s.card];if(a.customise=Pt(i),a.placement=Pt(n),!Object.keys(a.customise).length)delete a.customise;if(!Object.keys(a.placement).length)delete a.placement;return a}function Bi(e,t="custom:flatwhite-home-card"){let i=[],n=(a,s)=>{if(Array.isArray(a))return a.forEach((o,d)=>n(o,[...s,d]));if(!ct(a))return;if(a.type===t)return void i.push(s);for(let[o,d]of Object.entries(a))n(d,[...s,o])};return n(e,[]),i}function Kt(e,t,i){if(!t.length)return i;let[n,...a]=t,s=Array.isArray(e)?[...e]:{...e};return s[n]=Kt(e[n],a,i),s}var Xn=/^(true|false|yes|no|on|off|null|~|y|n)$/i;function Bt(e){return e!==""&&!Xn.test(e)&&!/^[\s\-?:,\[\]{}#&*!|>'"%@`]/.test(e)&&!/(: |:$| #)/.test(e)&&!/\s$/.test(e)&&!/^[-+]?(\d|\.\d)/.test(e)?e:JSON.stringify(e)}function Oi(e,t){if(Array.isArray(e))return e.map((i)=>`${t}- ${Bt(String(i))}`);return Object.entries(e).flatMap(([i,n])=>ct(n)||Array.isArray(n)?[`${t}${i}:`,...Oi(n,t+"  ")]:[`${t}${i}: ${Bt(String(n))}`])}function Wi(e,t=[]){let i=[];if(e.lights_grouping!==void 0)i.push(`lights_grouping: ${Bt(String(e.lights_grouping))}`);else if(t.some((n)=>n.kind==="lightsGrouping"))i.push("lights_grouping: null");for(let n of["customise","placement"])if(e[n]!==void 0)i.push(`${n}:`,...Oi(e[n],"  "));return i.join(`
`)+(i.length?`
`:"")}function ht(e,t,i){let n=[...e];return n.splice(i,0,...n.splice(t,1)),n}function Zn(e,t,i,n,a=!1){let s=-1,o=1/0;if(e.forEach((l,c)=>{if(c===t)return;let h=Math.max(l.left-i,0,i-l.right),p=Math.max(l.top-n,0,n-l.bottom);if(h*h+p*p<o)o=h*h+p*p,s=c}),s<0)return null;let d=e[s];if(a)n=Math.min(Math.max(n,d.top),d.bottom);return{target:s,after:n>d.bottom||n>=d.top&&i>=(d.left+d.right)/2}}function Qn(e,t,i){let n=t+(i?1:0);return n>e?n-1:n}var ea=6,ta=300,ia=8,na=48,aa=14;function ra(e,t,i){if(e!=="touch")return t>=ea?"drag":"wait";return i?"drag":t>=ia?"scroll":"wait"}function jt(e,t,i,{handle:n}={}){let a=[],s;for(let d of t){let l=n?d.querySelector(n):d;if(!l)continue;l.style.touchAction="pan-x pan-y",l.style.userSelect=l.style.webkitUserSelect="none",l.style.setProperty("-webkit-touch-callout","none");let c=(h)=>{if(h.button!==0||!h.isPrimary||s)return;if(h.composedPath().some((p)=>p instanceof Element&&p.hasAttribute("data-no-drag")))return;s=o(d,h)};l.addEventListener("pointerdown",c),a.push(()=>l.removeEventListener("pointerdown",c))}function o(d,l){let c=t.indexOf(d),{scrollLeft:h,scrollTop:p}=e,g=t.map((M)=>M.getBoundingClientRect()),u=g.every((M)=>Math.abs(M.top-g[0].top)<1),{clientX:m,clientY:f}=l,y=!1,v=!1,x=0,b=c,S,C=l.pointerType==="touch",L=()=>{let M=m-l.clientX+e.scrollLeft-h,D=u?0:f-l.clientY+e.scrollTop-p;d.style.transform=`translate(${M}px, ${D}px)`;let B=Zn(t.map((X)=>X.getBoundingClientRect()),c,m,f,u);b=B?Qn(c,B.target,B.after):c;let R=B&&b!==c?t[B.target]:void 0;if(S&&S!==R)delete S.dataset.drop;if(R&&B)R.dataset.drop=B.after?"after":"before";S=R},F=()=>{if(x=requestAnimationFrame(F),e.scrollWidth<=e.clientWidth)return;let M=e.getBoundingClientRect(),D=Math.min(na,M.width/4),B=m<M.left+D?m-(M.left+D):m>M.right-D?m-(M.right-D):0;if(!B)return;let R=e.scrollLeft;if(e.scrollLeft+=Math.sign(B)*Math.ceil(Math.min(1,Math.abs(B)/D)*aa),e.scrollLeft!==R)L()},I=()=>{y=!0;try{d.setPointerCapture(l.pointerId)}catch{}d.classList.add("dragging"),e.classList.add("drag-active"),x=requestAnimationFrame(F)},P=()=>ra(l.pointerType,Math.hypot(m-l.clientX,f-l.clientY),v),T=C?setTimeout(()=>{if(v=!0,P()==="drag")I(),navigator.vibrate?.(10)},ta):0,z=(M)=>{if(M.pointerId!==l.pointerId)return;if(m=M.clientX,f=M.clientY,!y){let D=P();if(D==="scroll"){N(!1);return}if(D==="wait")return;I()}M.preventDefault(),L()},W=(M)=>{if(y)M.preventDefault()},E=(M)=>M.preventDefault();if(C)d.addEventListener("touchmove",W,{passive:!1}),d.addEventListener("contextmenu",E);let _=(M)=>{if(M.pointerId===l.pointerId)N(M.type==="pointerup")},N=(M)=>{if(removeEventListener("pointermove",z),removeEventListener("pointerup",_),removeEventListener("pointercancel",_),cancelAnimationFrame(x),clearTimeout(T),d.removeEventListener("touchmove",W),setTimeout(()=>d.removeEventListener("contextmenu",E),300),s=void 0,!y)return;if(d.classList.remove("dragging"),e.classList.remove("drag-active"),d.style.transform="",S)delete S.dataset.drop;let D=(B)=>{B.preventDefault(),B.stopPropagation()};if(d.addEventListener("click",D,{capture:!0,once:!0}),setTimeout(()=>d.removeEventListener("click",D,{capture:!0}),300),M&&b!==c)i(ht(t.map((B)=>B.dataset.id??""),c,b))};return addEventListener("pointermove",z),addEventListener("pointerup",_),addEventListener("pointercancel",_),()=>N(!1)}return()=>{s?.();for(let d of a)d()}}class gt{edits=[];saving=!1;error;fallback;roomSheet;confirmingDiscard=!1;add(e){this.edits.push(e),this.error=void 0,this.confirmingDiscard=!1}preview(e){return Wt(e,this.edits)}}function Vi(e){let t=e.split("/").filter(Boolean)[0]??"lovelace";return t==="lovelace"?null:decodeURIComponent(t)}var ut=(e)=>`flatwhite-customise:${Vi(e)??"lovelace"}`,sa=new Set(["roomOrder","overviewOrder","roomName","roomIcon","hide","place","lightsGrouping"]);function Ui(e,t,i){try{if(i.length)e?.setItem(t,JSON.stringify(i));else e?.removeItem(t)}catch{}}function qi(e,t){try{let i=JSON.parse(e?.getItem(t)??"[]");return Array.isArray(i)&&i.every((n)=>!!n&&typeof n==="object"&&sa.has(n.kind))?i:[]}catch{return[]}}function Gi(e,t){try{e?.removeItem(t)}catch{}}function mt(){try{return sessionStorage}catch{return}}var oa=(e,t)=>t.reduce((i,n)=>i?.[n],e),Ki=(e)=>e?.message?String(e.message):String(e),da=/yaml|not supported/i;async function Yi(e,t,{card:i={},pathname:n=location.pathname}={}){if(!e.callWS)return{ok:!1,reason:"error",message:"Nicht mit Home Assistant verbunden"};let a=Vi(n);try{let s=!1;if(a!==null)s=(await e.callWS({type:"lovelace/dashboards/list"})??[]).find((g)=>g.url_path===a)?.mode==="yaml";let o=await e.callWS({type:"lovelace/config",url_path:a}),d=Bi(o),l=d.length===1?oa(o,d[0]):void 0,c=Wt(l??i,t),h=Wi(c,t);if(s)return{ok:!1,reason:"yaml-mode",yaml:h};if(!d.length)return{ok:!1,reason:"not-found",yaml:h};if(d.length>1)return{ok:!1,reason:"several",yaml:h};try{await e.callWS({type:"lovelace/config/save",url_path:a,config:Kt(o,d[0],c)})}catch(p){let g=Ki(p);return da.test(g)?{ok:!1,reason:"yaml-mode",yaml:h}:{ok:!1,reason:"error",message:g}}return{ok:!0}}catch(s){return{ok:!1,reason:"error",message:Ki(s)}}}var Te="data-edit-chrome";function Ji(e,t,i){if(e.dataset.customising="",e.querySelector(".rail")?.setAttribute(Te,""),ca(e),pa(e),t.prepend(Qi(i)),wa(e,i),ma(t,i),i.session.roomSheet)e.append(Zi(e,i,i.session.roomSheet,!1));if(i.session.fallback)e.append(xa(i.session.fallback,i.dismissFallback))}var la="main > .page-header, main > .activities, main > .service-error, .bento > *, .dock > .nav-item";function ca(e){for(let t of e.querySelectorAll(la))t.inert=!0}function pa(e){let t=(i)=>{if(i.composedPath().some((n)=>n instanceof Element&&n.hasAttribute(Te)))return;i.preventDefault(),i.stopPropagation()};for(let i of["click","pointerdown","input","change"])e.addEventListener(i,t,!0)}function Ut(e,t,i){let n=t.length===i.length&&t.every((a,s)=>a===i[s]);return{kind:e,order:n?[]:t}}function ha(e,t){let i=new Set(t),n=0;return e.map((a)=>i.has(a)?t[n++]:a)}function Xi(e,t,i){let n=(a)=>a!=="none"&&i.includes(a)?a:"none";return{value:n(e??t),found:n(t)}}function ga(e,t,i){return t===i?{kind:"place",card:e}:{kind:"place",card:e,room:t}}var ua={weather:"Wetter",rooms:"Räume",media:"Musik & TV",coffee:"Kaffee",tv:"TV",lights:"Lichter",climate:"Heizung",dishwasher:"Spülmaschine",tesla:"Auto",vacuum:"Saugroboter",printer:"3D printer",network:"Netzwerk",energy:"Energie",camera:"Kamera"};function ma(e,t){let i=e.querySelector(".bento");if(!i)return;let n=r("div","edit-layer");n.setAttribute(Te,"");let a=[],s=[...i.querySelectorAll(":scope > [data-card]")].sort((p,g)=>Number(p.style.order)-Number(g.style.order)),o=s.map((p)=>p.dataset.card),d=new Set(t.overviewHidden),l=(p,g)=>t.edit([Ut("overviewOrder",ha(t.overviewOrder,p),ye)],g),c=s.map((p,g)=>{let u=o[g],m=ua[u],f=d.has(u),y=`.card-edit[data-id="${u}"]`,v=r("div","card-edit");v.dataset.id=u,v.classList.toggle("hidden-card",f),v.setAttribute("role","group"),v.setAttribute("aria-label",f?`${m} (hidden from the overview)`:m),v.title="Ziehen zum Sortieren";let x=r("div","card-edit-bar"),b=r("span","card-grip");b.setAttribute("aria-hidden","true"),b.append(H("mdi:drag"));let S=(F,I,P)=>{let T=I==="earlier"?F>0:F<o.length-1,z=V(`Move ${m} ${I}`,P,()=>l(ht(o,g,F),`${y} .card-move.${T?I:I==="earlier"?"later":"earlier"}`),`card-tool card-move ${I}`);return z.disabled=F<0||F>=o.length,z},C=V(`${f?"Zeigen":"Ausblenden"} ${m} on the overview`,f?"mdi:eye-off-outline":"mdi:eye-outline",()=>t.edit([{kind:"hide",list:"overview",id:u,hidden:!f}],`${y} .card-eye`),"card-tool card-eye"),L=r("div","card-tools");if(L.dataset.noDrag="",L.append(S(g-1,"earlier","mdi:chevron-left"),S(g+1,"later","mdi:chevron-right"),C),x.append(b,r("span","card-edit-name",m),L),v.append(x),u==="lights")v.append(fa(t,`${y} .lights-grouping`));if(Di.includes(u))v.append(ba(u,m,t,`${y} select`));return a.push([p,v]),v});if(n.append(...c),c.length>1)jt(n,c,(p)=>l(p));let h=new Set(t.hiddenEntities);for(let p of i.querySelectorAll(".light-tile[data-entity], .speaker[data-entity]")){let g=p.dataset.entity,u=p.dataset.name||g,m=h.has(g),f=r("div",p.classList.contains("light-tile")?"entity-edit on-tile":"entity-edit"),y=V(`${m?"Zeigen":"Ausblenden"} ${u}`,m?"mdi:eye-off-outline":"mdi:eye-outline",()=>t.edit([{kind:"hide",list:"entities",id:g,hidden:!m}],`.entity-eye[data-id="${CSS.escape(g)}"]`),"card-tool entity-eye");y.dataset.id=g,y.classList.toggle("left-out",m),f.append(y),n.append(f),a.push([p,f])}if(!a.length)return;e.append(n),va(n,e,a)}function fa(e,t){let i=r("label","card-room card-grouping");i.dataset.noDrag="";let n=r("input","lights-grouping");return n.type="checkbox",n.checked=e.lightsGrouping==="room",n.addEventListener("change",()=>e.edit([{kind:"lightsGrouping",...n.checked?{grouping:"room"}:{}}],t)),i.append(n,r("span","","Lichter nach Raum gruppieren")),i}function ba(e,t,i,n){let{value:a,found:s}=i.placement(e),o=new Set(i.hiddenRooms),d=r("label","card-room");d.dataset.noDrag="";let l=r("select");l.setAttribute("aria-label",`${t} im Raum zeigen`);for(let c of i.rooms)l.append(new Option(o.has(c.id)?`${c.name} (ausgeblendet)`:c.name,c.id));return l.append(new Option("Nur Übersicht","none")),l.value=a,l.addEventListener("change",()=>i.edit([ga(e,l.value,s)],n)),d.append(r("span","","Im Raum zeigen"),l),d}function va(e,t,i){let a=new ResizeObserver(()=>{if(!e.isConnected){a.disconnect();return}let s=e.getBoundingClientRect();for(let[o,d]of i){let l=o.getBoundingClientRect();d.style.display=l.width&&l.height?"":"none",Object.assign(d.style,{left:`${l.left-s.left}px`,top:`${l.top-s.top}px`,width:`${l.width}px`,height:`${l.height}px`})}});for(let s of t.children)a.observe(s);for(let[s]of i)a.observe(s)}function ya(e,t,i){let n=[],a=i.name.trim(),s=i.icon.trim();if(a!==e.name)n.push(!a||a===t?.name?{kind:"roomName",id:e.id}:{kind:"roomName",id:e.id,name:a});if(s!==e.icon)n.push(!s||s===t?.icon?{kind:"roomIcon",id:e.id}:{kind:"roomIcon",id:e.id,icon:s});if(i.hidden!==e.hidden)n.push({kind:"hide",list:"rooms",id:e.id,hidden:i.hidden});return n}var Vt=(e)=>`.room-edit[data-id="${CSS.escape(e)}"]`;function wa(e,t){let i=e.querySelector(".dock");if(!i)return;i.setAttribute(Te,""),i.classList.add("editing");let n=new Set(t.hiddenRooms),a=r("span","room-edit fixed","Übersicht");a.title="Übersicht steht immer zuerst",i.append(a);let s=t.rooms.map((o)=>{let d=n.has(o.id),l=r("div","room-edit");l.dataset.id=o.id,l.classList.toggle("hidden-room",d),l.setAttribute("role","group"),l.setAttribute("aria-label",o.name);let c=r("button","room-edit-open");if(c.type="button",c.setAttribute("aria-label",`${o.name} bearbeiten${d?" (ausgeblendet)":""}`),c.title="Bearbeiten, oder halten und ziehen zum Sortieren",o.icon)c.append(H(o.icon));c.append(r("span","",o.name)),c.addEventListener("click",()=>{let p={id:o.id,name:o.name,icon:o.icon,hidden:d};t.session.roomSheet=p,e.append(Zi(e,t,p,!0))});let h=V(`${d?"Zeigen":"Ausblenden"} ${o.name}`,d?"mdi:eye-off-outline":"mdi:eye-outline",()=>t.edit([{kind:"hide",list:"rooms",id:o.id,hidden:!d}],`${Vt(o.id)} .room-eye`),"room-eye");return h.dataset.noDrag="",l.append(c,h),l});i.append(...s),jt(i,s,(o)=>t.edit([Ut("roomOrder",o,t.areaRooms.map((d)=>d.id))]))}function Zi(e,t,i,n){let a=t.rooms.find((T)=>T.id===i.id),s=t.areaRooms.find((T)=>T.id===i.id),o={id:i.id,name:a?.name??i.name,icon:a?.icon??"",hidden:t.hiddenRooms.includes(i.id)},d=r("div","customise-scrim");d.setAttribute(Te,"");let l=r("form","customise-sheet room-sheet");l.setAttribute("role","dialog"),l.setAttribute("aria-modal","true"),l.setAttribute("aria-labelledby","room-sheet-title"),l.noValidate=!0;let c=r("h2","",o.name);c.id="room-sheet-title";let h=r("label","customise-field"),p=r("input");if(p.type="text",p.value=i.name,p.placeholder=s?.name??"",p.autocomplete="off",p.addEventListener("input",()=>{i.name=p.value}),h.append(r("span","","Name"),p),s?.name)h.append(r("small","",`Leer lassen für „${s.name}“.`));let g=r("label","customise-field"),u;if(customElements.get("ha-icon-picker")){let T=document.createElement("ha-icon-picker");T.hass=t.hass,T.value=i.icon,T.placeholder=s?.icon??"",T.addEventListener("value-changed",(z)=>{i.icon=String(z.detail?.value??"")}),g.append(r("span","","Symbol"),T)}else u=r("input"),u.type="text",u.value=i.icon,u.placeholder=s?.icon||"mdi:sofa",u.pattern="[a-z0-9\\-]+:[a-z0-9\\-]+",u.autocomplete="off",u.spellcheck=!1,u.addEventListener("input",()=>{i.icon=u.value,u.setCustomValidity("")}),g.append(r("span","","Symbol"),u,r("small","","A Material Design icon, like mdi:sofa. Leave empty for the area’s icon."));let m=r("label","customise-check"),f=r("input");f.type="checkbox",f.checked=!i.hidden,f.addEventListener("change",()=>{i.hidden=!f.checked}),m.append(f,r("span","","In der Raumleiste zeigen"));let y=t.rooms.map((T)=>T.id),v=y.indexOf(i.id),x=r("div","customise-field room-position");x.setAttribute("role","group"),x.setAttribute("aria-label","Position in der Raumleiste");let b=(T,z)=>{let W=z==="earlier"?T>0:T<y.length-1,E=we(`Move ${z}`,`customise-action room-move ${z}`,()=>t.edit([Ut("roomOrder",ht(y,v,T),t.areaRooms.map((_)=>_.id))],`.room-sheet .room-move.${W?z:z==="earlier"?"later":"earlier"}`));return E.disabled=v<0||T<0||T>=y.length,E},S=r("div","room-position-actions");S.append(b(v-1,"earlier"),b(v+1,"later")),x.append(r("span","",`Position: ${v+1} von ${y.length}`),S);let C=()=>e.querySelector(`${Vt(i.id)} .room-edit-open`)?.focus(),L=()=>{t.session.roomSheet=void 0,d.remove(),C()},F=()=>{if(u&&!u.checkValidity()){u.setCustomValidity("Symbolname wie mdi:sofa"),u.reportValidity();return}let T=ya(o,s,i);if(t.session.roomSheet=void 0,!T.length){L();return}t.edit(T,`${Vt(i.id)} .room-edit-open`)},I=we("Fertig","customise-action primary",()=>{});I.type="submit";let P=r("div","customise-sheet-actions");if(P.append(we("Abbrechen","customise-action",L),I),l.append(c,h,g,m,x,P),l.addEventListener("submit",(T)=>{T.preventDefault(),F()}),d.append(l),d.addEventListener("click",(T)=>{if(T.target===d)L()}),d.addEventListener("keydown",(T)=>{if(T.key!=="Escape"||T.defaultPrevented||T.composedPath().some((z)=>z instanceof Element&&z.localName==="ha-icon-picker"))return;T.stopPropagation(),L()}),n)requestAnimationFrame(()=>p.focus());return d}function we(e,t,i){let n=r("button",t,e);return n.type="button",n.addEventListener("click",i),n}function Qi(e){let{session:t,cancel:i,done:n}=e,a=r("div","customise-bar");a.setAttribute(Te,""),a.setAttribute("role","toolbar"),a.setAttribute("aria-label","Anpassen");let s=(c)=>{let h=Qi(e);a.replaceWith(h),h.querySelector(c)?.focus()};if(t.confirmingDiscard){let c=r("span","customise-status confirm","Änderungen verwerfen?");c.setAttribute("role","status");let h=we("Weiter bearbeiten","customise-action keep",()=>{t.confirmingDiscard=!1,s(".customise-action.cancel")}),p=we("Verwerfen","customise-action danger",()=>{t.confirmingDiscard=!1,i()});return a.append(r("span","customise-title","Anpassen"),c,h,p),a}let o=r("span","customise-status",t.error?`Speichern fehlgeschlagen: ${t.error}`:"");o.setAttribute("role","status"),o.classList.toggle("error",!!t.error);let d=we("Abbrechen","customise-action cancel",()=>{if(!t.edits.length){i();return}t.confirmingDiscard=!0,s(".customise-action.keep")}),l=we(t.saving?"Speichert…":"Fertig","customise-action primary",n);return d.disabled=l.disabled=t.saving,a.append(r("span","customise-title","Anpassen"),o,d,l),a}var ji={"yaml-mode":["Dieses Dashboard wird in YAML gepflegt","Home Assistant can't save it from here. Paste this into the Flatwhite card's YAML instead."],"not-found":["Karte nicht gefunden","The dashboard's saved config has no Flatwhite home card to change. Paste this into the card's YAML instead."],several:["Mehr als eine Flatwhite-Karte","This dashboard has several Flatwhite home cards, so it isn't clear which to change. Paste this into the right card's YAML."]};function xa(e,t){let[i,n]=ji[e.reason]??ji["not-found"],a=r("div","customise-scrim");a.setAttribute(Te,"");let s=r("div","customise-sheet");s.setAttribute("role","dialog"),s.setAttribute("aria-modal","true"),s.setAttribute("aria-labelledby","customise-sheet-title");let o=r("h2","",i);o.id="customise-sheet-title";let d=r("pre","customise-yaml");d.textContent=e.yaml??"";let l=we("Kopieren","customise-action primary",()=>{let h=()=>{ka(d),l.textContent="Markiert: kopieren"},p=navigator.clipboard?.writeText(d.textContent??"");if(p)p.then(()=>{l.textContent="Kopiert"},h);else h()}),c=r("div","customise-sheet-actions");return c.append(we("Schließen","customise-action",t),l),s.append(o,r("p","",n),d,c),a.append(s),a.addEventListener("click",(h)=>{if(h.target===a)t()}),a.addEventListener("keydown",(h)=>{if(h.key==="Escape")t()}),requestAnimationFrame(()=>l.focus()),a}function ka(e){let t=document.createRange();t.selectNodeContents(e);let i=getSelection();i?.removeAllRanges(),i?.addRange(t)}var _a=0;function Ca(){let e=navigator.userAgentData?.brands;return(e?e.some((i)=>/Chromium/.test(i.brand)):/\bChrome\/\d/.test(navigator.userAgent))&&!matchMedia("(prefers-reduced-transparency: reduce)").matches}function Ea(e,t,i,n){let a=document.createElement("canvas");a.width=e,a.height=t;let s=a.getContext("2d"),o=s.createImageData(e,t),d=e/2,l=t/2,c=Math.min(i,d,l);for(let h=0;h<t;h++)for(let p=0;p<e;p++){let g=p+0.5-d,u=h+0.5-l,m=Math.abs(g)-(d-c),f=Math.abs(u)-(l-c),y=Math.max(m,0),v=Math.max(f,0),x=Math.hypot(y,v),b=c-x-Math.min(Math.max(m,f),0),S,C;if(x>0)S=y/x,C=v/x;else if(m>f)S=1,C=0;else S=0,C=1;S*=Math.sign(g)||1,C*=Math.sign(u)||1;let L=Math.max(0,1-b/n),F=L*L*(3-2*L),I=(h*e+p)*4;o.data[I]=128-S*F*127,o.data[I+1]=128-C*F*127,o.data[I+2]=128,o.data[I+3]=255}return s.putImageData(o,0,0),a.toDataURL("image/png")}function qt(e,t,i={}){if(!Ca()||/[?&]nolens/.test(location.search))return()=>{};let{bezel:n=16,scale:a=34,blur:s=10,saturate:o=1.7}=i,d=`fw-lens-${++_a}`,l=document.createElementNS("http://www.w3.org/2000/svg","svg");l.setAttribute("width","0"),l.setAttribute("height","0"),l.setAttribute("aria-hidden","true"),l.style.cssText="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";let c=document.createElementNS("http://www.w3.org/2000/svg","filter");c.id=d,c.setAttribute("filterUnits","userSpaceOnUse"),c.setAttribute("primitiveUnits","userSpaceOnUse"),c.setAttribute("color-interpolation-filters","sRGB"),c.setAttribute("x","0"),c.setAttribute("y","0");let h=document.createElementNS("http://www.w3.org/2000/svg","feGaussianBlur");h.setAttribute("in","SourceGraphic"),h.setAttribute("stdDeviation",String(s)),h.setAttribute("result","frost");let p=document.createElementNS("http://www.w3.org/2000/svg","feImage");p.setAttribute("x","0"),p.setAttribute("y","0"),p.setAttribute("preserveAspectRatio","none"),p.setAttribute("result","map");let g=document.createElementNS("http://www.w3.org/2000/svg","feDisplacementMap");g.setAttribute("in","frost"),g.setAttribute("in2","map"),g.setAttribute("scale",String(a)),g.setAttribute("xChannelSelector","R"),g.setAttribute("yChannelSelector","G"),g.setAttribute("result","bent");let u=document.createElementNS("http://www.w3.org/2000/svg","feColorMatrix");u.setAttribute("in","bent"),u.setAttribute("type","saturate"),u.setAttribute("values",String(o)),c.append(h,p,g,u),l.append(c),t.append(l);let m="",f=()=>{let v=Math.round(e.offsetWidth),x=Math.round(e.offsetHeight);if(!v||!x||`${v}x${x}`===m)return;m=`${v}x${x}`;let b=parseFloat(getComputedStyle(e).borderTopLeftRadius)||0;for(let S of[c,p])S.setAttribute("width",String(v)),S.setAttribute("height",String(x));p.setAttribute("href",Ea(v,x,b,n)),e.style.setProperty("backdrop-filter",`url(#${d})`),e.style.setProperty("-webkit-backdrop-filter",`url(#${d})`),e.classList.add("lensed")},y=new ResizeObserver(()=>requestAnimationFrame(f));return y.observe(e),f(),()=>{y.disconnect(),l.remove(),e.classList.remove("lensed"),e.style.removeProperty("backdrop-filter"),e.style.removeProperty("-webkit-backdrop-filter")}}function $e(e,t){let i=e?.states??{},n=e?.entities??{},a=t.entity||(t.prefix?[`camera.${t.prefix}_hd_stream`,`camera.${t.prefix}_sd_stream`].find((g)=>!!i[g])||`camera.${t.prefix}_hd_stream`:""),s=n[a]?.device_id,o=s?Object.keys(i).filter((g)=>n[g]?.device_id===s):[],d=s?e?.devices?.[s]:void 0,l=/^camera\.(.+)_(?:hd|sd)_stream$/.exec(a),c=o.filter((g)=>g.startsWith("switch.")&&g.endsWith("_privacy")),h=t.prefix;if(!h&&c.length===1)h=c[0].slice(7,-8);if(!h&&l&&i[`switch.${l[1]}_privacy`]&&(!s||n[`switch.${l[1]}_privacy`]?.device_id===s))h=l[1];let p=t.events??o.filter((g)=>g.startsWith("binary_sensor.")&&/motion|person|people|human|pet|animal|vehicle/.test(`${g} ${i[g]?.attributes.device_class??""}`));return{...t,entity:a,prefix:h,name:t.name||d?.name_by_user||d?.name||void 0,events:p.length?p:void 0}}function Gt(e,t,i){let n=t.entity?e?.entities?.[t.entity]:void 0;return t.room??i??n?.area_id??e?.devices?.[n?.device_id]?.area_id??""}function en(e,t=[]){let i=e.entities??{},n=Object.keys(e.states),a=new Set(n.filter((c)=>c.startsWith("vacuum.")||c.endsWith("_print_status")&&i[c]?.platform==="bambu_lab").map((c)=>i[c]?.device_id).filter(Boolean)),s=new Set(t),o=(c)=>!s.has(c)&&!i[c]?.hidden_by&&!i[c]?.disabled_by&&!i[c]?.hidden&&!i[c]?.entity_category,d=n.filter((c)=>c.startsWith("camera.")&&o(c)&&!a.has(i[c]?.device_id));d.sort((c,h)=>Number(i[h]?.platform==="tapo_control")-Number(i[c]?.platform==="tapo_control")||Number(/_hd_stream$/.test(h))-Number(/_hd_stream$/.test(c)));let l=new Set;return d.filter((c)=>{let h=i[c]?.device_id||c;if(l.has(h))return!1;return l.add(h),!0}).map((c)=>$e(e,{entity:c}))}var Yt=`:host {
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
`;var La=[["people","Personen"],["pets","Tiere"],["both","Beide"],["off","Aus"]],Ta=[["up","Nach oben","mdi:chevron-up"],["left","Nach links","mdi:chevron-left"],["right","Nach rechts","mdi:chevron-right"],["down","Nach unten","mdi:chevron-down"]],Ma=1e4;function Aa(e,t){let i=(n)=>!!n&&n!=="off"&&n!=="unknown"&&n!=="unavailable";return i(e)&&i(t)?"both":i(e)?"people":i(t)?"pets":"off"}function $a(e,t){let i=Array.isArray(e?.attributes.options)?e.attributes.options:[],n=e?.state;if(n&&n!=="off"&&i.includes(n))return n;if(t&&t!=="off"&&i.includes(t))return t;return i.includes("normal")?"normal":i.find((a)=>a!=="off")??"normal"}var tn="flatwhite-camera-sensitivity";function nn(){try{return JSON.parse(localStorage.getItem(tn)||"{}")||{}}catch{return{}}}function Ha(e,t){try{localStorage.setItem(tn,JSON.stringify({...nn(),[e]:t}))}catch{}}function Jt(e,t){let i=(t?.events??[]).filter((d)=>e.states[d]?.state==="on"),n=(d)=>{let l=e.states[d],c=`${d} ${l?.attributes.device_class??""}`.toLowerCase();return/person|people|human/.test(c)?"person":/pet|dog|cat|animal/.test(c)?"pet":/vehicle|car/.test(c)?"vehicle":"motion"},a=["person","pet","vehicle","motion"],s=[...new Set(i.map(n))].sort((d,l)=>a.indexOf(d)-a.indexOf(l));if(s.length>1)s=s.filter((d)=>d!=="motion");if(!s.length)return"";let o=s.length===1?s[0]:`${s.slice(0,-1).join(", ")} and ${s[s.length-1]}`;return o.charAt(0).toUpperCase()+o.slice(1)}class qe extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};input={};childrenCards=[];tabs=[];selected=0;enabled=!0;set streamEnabled(e){this.enabled=e,this.update()}get activeConfig(){return this.childrenCards[this.selected]?.activeConfig??this.config}selectEntity(e){if(!this.childrenCards.length)return this.config.entity===e;let t=this.childrenCards.findIndex((i)=>i.activeConfig.entity===e);if(t<0)return!1;return this.selectCamera(t),!0}data;nodes={};detectButtons=[];moveButtons=[];stream;snapshot;snapTimer;visible=!1;io;busy="";static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.cameras?.length&&!e.prefix&&!e.entity?.startsWith("camera."))throw Error("Bitte eine Kamera-Entität angeben.");this.input={...e},this.config=$e(this.data,e),this.childrenCards=[],this.tabs=[],this.selected=0,this.nodes={},this.detectButtons=[],this.moveButtons=[],this.dropStream(),this.build(),this.update()}set hass(e){this.data=e,this.config=$e(e,this.input),this.update()}get hass(){return this.data}connectedCallback(){if(this.build(),this.update(),document.addEventListener("visibilitychange",this.onVisibility),typeof IntersectionObserver<"u")this.io??=new IntersectionObserver((e)=>{this.visible=e.some((t)=>t.isIntersecting),this.update()}),this.io.observe(this);else this.visible=!0}disconnectedCallback(){this.visible=!1,this.io?.disconnect(),document.removeEventListener("visibilitychange",this.onVisibility),this.dropStream()}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}static getStubConfig(e){return{entity:Object.keys(e.states).find((i)=>i.startsWith("camera."))||"camera.front_door"}}onVisibility=()=>this.update();eid(e,t){return this.config.prefix?`${e}.${this.config.prefix}_${t}`:""}e(e,t){let i=this.eid(e,t);return i?this.data?.states[i]:void 0}applyAppearance(){let e=this.nodes.card;for(let i of this.childrenCards)i.setAttribute("appearance",this.getAttribute("appearance")||"light");if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card)return;if(this.config.cameras?.length){this.buildGroup();return}if(!this.config.entity)return;let e=r("style");e.textContent=Yt+Y;let t=r("article","camera light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2"),this.nodes.status=r("p","status"),n.append(this.nodes.name,this.nodes.status),this.nodes.privacy=r("button","privacy"),this.nodes.privacy.type="button",this.nodes.privacy.append(H("mdi:eye-off-outline"),r("span","privacy-label")),this.nodes.privacy.addEventListener("click",()=>{let m=this.e("switch","privacy")?.state==="on";this.call("privacy","switch",m?"turn_off":"turn_on",{entity_id:this.eid("switch","privacy")})}),i.append(n,this.nodes.privacy);let a=r("div","view");a.addEventListener("click",(m)=>{if(m.target===a||m.target.classList.contains("snapshot"))q(this,this.config.entity)}),this.nodes.view=a,this.nodes.screen=r("div","screen");let s=r("div","veil");s.append(H("mdi:eye-off-outline"),r("span","veil-text")),this.nodes.veil=s,this.nodes.veilText=s.querySelector(".veil-text"),a.append(this.nodes.screen,s);let o=r("div","controls"),d=r("div","pad");d.setAttribute("role","group"),d.setAttribute("aria-label","Schwenken & Neigen");for(let[m,f,y]of Ta){let v=r("button",`move move-${m}`);v.type="button",v.setAttribute("aria-label",f),v.title=f,v.dataset.dir=m,v.append(H(y)),v.addEventListener("click",()=>void this.call(`move-${m}`,"button","press",{entity_id:this.eid("button",`move_${m}`)})),this.moveButtons.push(v),d.append(v)}let l=r("span","hub");l.append(H("mdi:cctv")),d.append(l),this.nodes.pad=d;let c=r("div","side"),h=r("label","field");h.append(r("span","","Gehe zu"));let p=r("select");p.addEventListener("change",()=>{let m=p.value;if(!m)return;p.value="",this.call("preset","select","select_option",{entity_id:this.eid("select","move_to_preset"),option:m})}),h.append(p),this.nodes.presetField=h,this.nodes.preset=p;let g=r("div","detect");g.append(r("span","detect-label","Erkennung"));let u=r("div","segmented");u.setAttribute("role","radiogroup"),u.setAttribute("aria-label","Erkennung");for(let[m,f]of La){let y=r("button","segment",f);y.type="button",y.setAttribute("role","radio"),y.addEventListener("click",()=>void this.setDetect(m)),this.detectButtons.push({value:m,button:y}),u.append(y)}g.append(u),this.nodes.detect=g,c.append(h,g),o.append(d,c),this.nodes.controls=o,this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(i,a,o,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}buildGroup(){let e=r("style");e.textContent=Yt+Y;let t=r("section",`camera-group ${this.config.layout==="grid"?"camera-grid":"camera-tabs"}`);this.nodes.card=t;let i=r("div","camera-tablist");i.setAttribute("role","tablist"),i.setAttribute("aria-label","Kameras");let n=r("div","camera-panels");if(this.config.cameras.forEach((s,o)=>{let d=document.createElement(this.localName);if(d.streamEnabled=this.config.layout==="grid"||o===this.selected,d.setConfig(s),d.id=`camera-panel-${o}`,this.childrenCards.push(d),this.config.layout!=="grid"){d.setAttribute("role","tabpanel"),d.setAttribute("aria-labelledby",`camera-tab-${o}`);let l=r("button","camera-tab",s.name||`Kamera ${o+1}`);l.type="button",l.id=`camera-tab-${o}`,l.setAttribute("role","tab"),l.setAttribute("aria-controls",d.id),l.addEventListener("click",()=>this.selectCamera(o)),l.addEventListener("keydown",(c)=>{let h=c.key==="ArrowRight"?(o+1)%this.childrenCards.length:c.key==="ArrowLeft"?(o-1+this.childrenCards.length)%this.childrenCards.length:c.key==="Home"?0:c.key==="End"?this.childrenCards.length-1:void 0;if(h!==void 0)c.preventDefault(),this.selectCamera(h),this.tabs[h].focus()}),this.tabs.push(l),i.append(l)}n.append(d)}),this.config.layout!=="grid")t.append(i);t.append(n),this.root.replaceChildren(e,t);let a;n.addEventListener("touchstart",(s)=>{if(a=void 0,this.config.layout==="grid"||s.touches.length!==1||s.composedPath().some((o)=>o instanceof HTMLElement&&o.matches("button,input,select,a")))return;a={x:s.touches[0].clientX,y:s.touches[0].clientY}},{passive:!0}),n.addEventListener("touchcancel",()=>{a=void 0},{passive:!0}),n.addEventListener("touchmove",(s)=>{if(s.touches.length!==1)a=void 0},{passive:!0}),n.addEventListener("touchend",(s)=>{let o=a;if(a=void 0,!o||s.touches.length||!s.changedTouches.length)return;let d=s.changedTouches[0].clientX-o.x,l=s.changedTouches[0].clientY-o.y;if(Math.abs(d)>=50&&Math.abs(d)>Math.abs(l)*1.5)this.selectCamera((this.selected+(d<0?1:-1)+this.childrenCards.length)%this.childrenCards.length)},{passive:!0}),this.selectCamera(0),this.applyAppearance()}selectCamera(e){if(this.selected=e,this.config.layout!=="grid")this.childrenCards.forEach((t,i)=>{if(i!==e)t.streamEnabled=!1});this.childrenCards.forEach((t,i)=>{let n=this.config.layout==="grid"||i===e;if(t.streamEnabled=this.enabled&&n,t.hidden=!n,this.tabs[i])this.tabs[i].setAttribute("aria-selected",String(n)),this.tabs[i].tabIndex=n?0:-1}),this.dispatchEvent(new CustomEvent("flatwhite-camera-selected",{detail:{entity:this.childrenCards[e]?.activeConfig.entity},bubbles:!0,composed:!0}))}async setDetect(e){let t=this.e("select","person_detection"),i=this.e("select","pet_detection"),n=this.e("select","motion_detection"),a=nn(),s=(d,l)=>d?[{entity_id:d.entity_id,option:l?$a(d,a[d.entity_id]):"off",state:d.state}]:[],o=[...s(t,e==="people"||e==="both"),...s(i,e==="pets"||e==="both"),...s(n,e!=="off")].filter((d)=>d.option!==d.state);if(!o.length)return;for(let d of o)if(d.option==="off"&&d.state&&d.state!=="off"&&d.state!=="unknown"&&d.state!=="unavailable")Ha(d.entity_id,d.state);await this.call("detect","","",{},()=>Promise.all(o.map((d)=>this.data.callService("select","select_option",{entity_id:d.entity_id,option:d.option}))))}async call(e,t,i,n,a){if(this.busy||!this.data)return;this.busy=e,this.setError(""),this.update();try{await(a?a():this.data.callService(t,i,n))}catch(s){let o=`The camera didn't respond: ${s?.message||"nochmal versuchen"}`;this.setError(o),ae(this,o)}finally{this.busy="",this.update()}}setError(e){if(!this.nodes.error)return;k(this.nodes.error,e),this.nodes.error.hidden=!e}showStream(e){if(customElements.get("ha-camera-stream")){if(this.dropSnapshot(),!this.stream)this.stream=document.createElement("ha-camera-stream"),this.stream.className="stream",this.stream.muted=!0,this.stream.controls=!1,this.stream.allowExoPlayer=!1,this.nodes.screen.replaceChildren(this.stream);if(this.stream.hass!==this.data)this.stream.hass=this.data;if(this.stream.stateObj!==e)this.stream.stateObj=e;return}if(!this.snapshot)this.snapshot=r("img","snapshot"),this.snapshot.alt=this.config.name||"Kamera",this.nodes.screen.replaceChildren(this.snapshot),this.snapTimer=setInterval(()=>this.refreshSnapshot(!0),Ma);this.refreshSnapshot(!1)}refreshSnapshot(e){let t=this.data?.states[this.config.entity];if(!this.snapshot||!t)return;let i=t.attributes.access_token,n=`/api/camera_proxy/${t.entity_id}?token=${encodeURIComponent(i??"")}`;if(!e&&this.snapshot.dataset.base===n)return;this.snapshot.dataset.base=n,this.snapshot.src=`${n}&t=${Date.now()}`}dropSnapshot(){if(this.snapTimer)clearInterval(this.snapTimer);this.snapTimer=void 0,this.snapshot?.remove(),this.snapshot=void 0}dropStream(){this.dropSnapshot(),this.stream?.remove(),this.stream=void 0}update(){if(!this.nodes.card||!this.data)return;if(this.childrenCards.length){this.childrenCards.forEach((m,f)=>{if(m.streamEnabled=this.enabled&&(this.config.layout==="grid"||f===this.selected),m.hass=this.data,this.tabs[f])k(this.tabs[f],m.activeConfig.name||this.data.states[m.activeConfig.entity]?.attributes.friendly_name||`Kamera ${f+1}`)});return}this.dataset.cameraEntity=this.config.entity;let e=this.nodes,t=this.data.states[this.config.entity],i=O(this.data)&&!!t&&t.state!=="unavailable",n=this.e("switch","privacy"),a=n?.state==="on",s=Jt(this.data,this.config);k(e.name,this.config.name||String(t?.attributes.friendly_name||"Kamera")),k(e.status,!t?"Kamera nicht gefunden":!i?"Offline":a?"Privatmodus an":s?`${s} erkannt`:"Live"),e.card.classList.toggle("alert",!!s&&!a),e.privacy.hidden=!n,e.privacy.classList.toggle("on",a),k(e.privacy.querySelector(".privacy-label"),a?"Privat":"Privat"),e.privacy.setAttribute("aria-pressed",String(a)),e.privacy.setAttribute("aria-label",a?"Privatmodus ist an. Ausschalten":"Privatmodus einschalten"),e.privacy.disabled=!O(this.data)||!t||t.state==="unavailable"||!!this.busy&&this.busy!=="privacy";let o=i&&!a&&this.enabled&&this.isConnected&&this.visible&&document.visibilityState!=="hidden";if(o&&t)this.showStream(t);else this.dropStream();e.veil.hidden=o||i&&!a&&!this.visible,k(e.veilText,!t?"Kamera nicht gefunden":!i?"Die Kamera ist offline":a?"Privatmodus ist an":"");let d=a?"mdi:eye-off-outline":"mdi:cctv-off";U(e.veil,d,()=>[H(d),e.veilText]);let l=0;for(let m of this.moveButtons){let f=!!this.e("button",`move_${m.dataset.dir}`);if(m.hidden=!f,f)l++;m.disabled=!i||a||!!this.busy&&this.busy!==`move-${m.dataset.dir}`,m.classList.toggle("busy",this.busy===`move-${m.dataset.dir}`)}e.pad.hidden=!l;let c=this.e("select","move_to_preset"),h=Array.isArray(c?.attributes.options)?c.attributes.options:[];e.presetField.hidden=!h.length,U(e.preset,h.join("\x00"),()=>{let m=r("option","","Gespeicherte Position…");return m.value="",[m,...h.map((f)=>{let y=r("option","",f);return y.value=f,y})]}),e.preset.disabled=!i||a||!!this.busy;let p=this.e("select","person_detection"),g=this.e("select","pet_detection");e.detect.hidden=!p||!g;let u=Aa(p?.state,g?.state);for(let{value:m,button:f}of this.detectButtons)f.classList.toggle("selected",m===u),f.setAttribute("aria-checked",String(m===u)),f.disabled=!i||!!this.busy&&this.busy!=="detect";e.controls.hidden=e.pad.hidden&&e.presetField.hidden&&e.detect.hidden}}var le=(...e)=>[...new Set(e.filter((t)=>typeof t==="string"&&!!t))],za=()=>({grid:[],export:[],solar:[],discharge:[],charge:[],devices:[],live:{grid:[],solar:[],battery:[],home:[],levels:[]}});function an(e){let t=za(),i,n,a=(s)=>{let o=s.power_config,d=o?[...le(o.stat_rate).map((l)=>({entity:l,factor:1})),...le(o.stat_rate_inverted).map((l)=>({entity:l,factor:-1})),...le(o.stat_rate_from,o.stat_rate_to_home,o.stat_rate_to_grid).map((l)=>({entity:l,factor:1})),...le(o.stat_rate_to,o.stat_rate_from_grid,o.stat_rate_from_solar).map((l)=>({entity:l,factor:-1}))]:[];return{entity:s.stat_rate,terms:d.length?d:void 0}};for(let s of e?.energy_sources||[])if(s.type==="grid"){let o=s.flow_from||[s],d=s.flow_to||[s];t.grid.push(...o.flatMap((l)=>le(l.stat_energy_from))),t.export.push(...d.flatMap((l)=>le(l.stat_energy_to))),i??=o.find((l)=>l.stat_cost)?.stat_cost,n??=s.stat_rate||s.power_config?.stat_rate||o.find((l)=>l.stat_rate)?.stat_rate,t.live.grid.push(a(s))}else if(s.type==="solar")t.solar.push(...le(s.stat_energy_from)),t.live.solar.push(a(s));else if(s.type==="battery")t.discharge.push(...le(s.stat_energy_from,s.stat_energy_to_home,s.stat_energy_to_grid)),t.charge.push(...le(s.stat_energy_to,s.stat_energy_from_grid,s.stat_energy_from_solar)),t.live.battery.push(a(s)),t.live.levels.push(...le(s.stat_soc));else if(s.type==="home")t.live.home.push(a(s));for(let s of["grid","export","solar","discharge","charge"])t[s]=le(...t[s]);if(t.devices=(e?.device_consumption||[]).filter((s)=>s.stat_consumption).map((s)=>({statistic:s.stat_consumption,name:s.name||s.stat_consumption,power:s.stat_rate})),!t.grid.length)return;return{statistic:t.grid[0],cost:i,power:t.live.grid.length===1?n:void 0,sources:t}}function fe(e,t){if(!t||e.connection?.connected===!1)return;let i=e.states[t];if(!i||!i.state.trim())return;let n=Number(i.state),a=i.attributes.unit_of_measurement;return Number.isFinite(n)&&(a==="W"||a==="kW")?n*(a==="kW"?1000:1):void 0}function ft(e,t,i){if(!t.length)return i;let n=0;for(let a of t){let s=fe(e,a.entity);if(s===void 0&&a.terms){let o=a.terms.map((d)=>({value:fe(e,d.entity),factor:d.factor}));if(o.every((d)=>d.value!==void 0))s=o.reduce((d,l)=>d+l.value*l.factor,0)}if(s===void 0)return;n+=s}return n}function Xt(e,t){let{sources:i,flow:n}=t,a=t.power?fe(e,t.power):ft(e,i?.live.grid||[],void 0),s=n?.solar?fe(e,n.solar):ft(e,i?.live.solar||[],i?.solar.length?void 0:0),o=n?.battery?fe(e,n.battery):ft(e,i?.live.battery||[],i?.discharge.length||i?.charge.length||i?.live.levels.length||n?.battery_level?void 0:0),d=o!==void 0&&n?.battery_invert?-o:o,l=ft(e,i?.live.home||[],void 0),c=a!==void 0&&s!==void 0&&d!==void 0?a+s+d:void 0,h=l??(c!==void 0&&c>=-1?Math.max(0,c):void 0),p=n?.battery_level?[n.battery_level]:i?.live.levels||[],g=p.length===1&&e.connection?.connected!==!1?e.states[p[0]]:void 0,u=g&&g.state.trim()&&g.attributes.unit_of_measurement==="%"?Number(g.state):NaN;return{grid:a,solar:s,battery:d,home:h,charger:fe(e,n?.charger),level:Number.isFinite(u)&&u>=0&&u<=100?u:void 0}}function ce(e,t="en"){if(e===void 0)return"Nicht verfügbar";let i=Math.abs(e);return i>=1000?`${(i/1000).toLocaleString(t,{maximumFractionDigits:1})} kW`:`${Math.round(i)} W`}function rn(e,t){let i=Xt(e,t),n=e.locale?.language,a=[];if(i.solar!==void 0&&i.solar>10)a.push({key:"solar",title:`Solar ${ce(i.solar,n)}`,detail:"Erzeugt gerade",tone:"amber",icon:"mdi:solar-power"});if(i.battery!==void 0&&i.battery<-10)a.push({key:"battery",title:"Akku lädt",detail:i.level!==void 0?`${Math.round(i.level)}% · ${ce(i.battery,n)}`:ce(i.battery,n),tone:"green",icon:"mdi:battery-charging"});if(i.grid!==void 0&&i.grid<-10)a.push({key:"export",title:"Speist ins Netz ein",detail:ce(i.grid,n),tone:"green",icon:"mdi:transmission-tower-export"});if(i.charger!==void 0&&i.charger>10)a.push({key:"charger",title:`Auto lädt ${ce(i.charger,n)}`,detail:"Wallbox",tone:"green",icon:"mdi:ev-station"});return a}function bt(e){return le(...e.grid,...e.export,...e.solar,...e.discharge,...e.charge,...e.devices.map((t)=>t.statistic))}function sn(e,t,i,n){let a=new Map(bt(e).map((u)=>[u,new Map((t[u]||[]).filter((m)=>m.start>=i&&m.start<n&&Number.isFinite(m.change)&&m.change>=0).map((m)=>[m.start,m.change]))])),s=(u)=>!u.length?0:u.every((m)=>a.get(m).size)?u.reduce((m,f)=>m+[...a.get(f).values()].reduce((y,v)=>y+v,0),0):void 0,o=le(...e.grid,...e.export,...e.solar,...e.discharge,...e.charge),d=[...a.get(o[0])?.keys()||[]],l=!1;for(let u of e.solar){let m=a.get(u);if(!m.size)continue;let f=Math.min(...m.keys()),y=d.filter((v)=>v<f&&!m.has(v));for(let v of y)m.set(v,0);l||=y.length>0}let c=d.length>0&&o.every((u)=>a.get(u).size===d.length&&d.every((m)=>a.get(u).has(m))),h=0,p=0,g=(u,m)=>u.reduce((f,y)=>f+(a.get(y)?.get(m)||0),0);if(c)for(let u of d){let m=g(e.grid,u),f=g(e.solar,u),y=g(e.discharge,u),v=g(e.charge,u),x=g(e.export,u),b=Math.max(0,m+f+y-v-x),S=Math.max(0,Math.min(v,m-b));m-=S,v-=S;let C=Math.min(f,v);f-=C,v-=C;let L=Math.min(f,x);f-=L,x-=L,y-=Math.min(y,x),m-=Math.min(m,v);let F=Math.min(b,f),I=Math.min(y,b-F);p+=Math.min(m,Math.max(0,b-F-I)),h+=b}return{grid:s(e.grid),export:s(e.export),solar:s(e.solar),discharge:s(e.discharge),charge:s(e.charge),home:c?h:void 0,sufficiency:c&&h>0?Math.max(0,Math.min(100,100*(1-p/h))):void 0,devices:e.devices.map((u)=>({...u,value:s([u.statistic])})),aligned:c,assumedSolarZero:l}}function Ge(e){return e?.device||e?.prefix||e?.entities?.level||e?.entities?.range||""}function on(e,t,i,n=[]){let a=new Set(n);if(t)return a.has(t)?[]:[t];let s=[];for(let o of i?.devices||[]){if(a.has(o.statistic))continue;let d=e.entities?.[o.statistic],l=e.entities?.[o.power||""],c=d?.device_id?d:l||d,h=c?.device_id,p=e.devices?.[h],g=[o.name,o.statistic,o.power,e.states[o.statistic]?.attributes.friendly_name,e.states[o.power||""]?.attributes.friendly_name,p?.name_by_user,p?.name,p?.manufacturer,p?.model,c?.platform].join(" ");if(!(/(?:^|[^a-z])ev(?:[^a-z]|$)|electric.vehicle|wallbox|ladestation|ladebox|go[-_ ]?e(?:\W|_|$)|goecharger|ev[_-]?(charger|station)|\bocpp\b|easee|zaptec/i.test(g)||String(e.states[o.power||""]?.attributes.icon||"").startsWith("mdi:ev-")))continue;if(o.power){if(!a.has(o.power))s.push(o.power);continue}if(!h)continue;let m=Object.keys(e.states).filter((f)=>!a.has(f)&&e.entities?.[f]?.device_id===h&&e.states[f].attributes.device_class==="power"&&["W","kW"].includes(e.states[f].attributes.unit_of_measurement));if(m.length===1)s.push(m[0])}return[...new Set(s)]}function Na(e,t){if(t.plugged){let n=e.states[t.plugged]?.state;return n==="on"?!0:n==="off"?!1:void 0}if(t.make==="stellantis")return;let i=e.states[t.charging||""]?.state.toLowerCase();return["charging","starting","complete","stopped"].includes(i||"")?!0:i==="disconnected"?!1:void 0}function He(e,t){if(!t)return;let i=t.chargerContext,n=Ge(t),a=t.charger;if(a){if(i?.cars.some((o)=>o.key!==n&&o.charger===a))return}else{if(!i)return;let o=i.cars.map((h)=>({...h,plugged:Na(e,h)}));if(o.some((h)=>h.plugged===void 0))return;let d=o.filter((h)=>h.plugged);if(d.length!==1||d[0].key!==n)return;let l=new Set(o.map((h)=>h.charger).filter(Boolean)),c=[...new Set(i.candidates)].filter((h)=>!l.has(h));if(c.length!==1)return;a=c[0]}let s=fe(e,a);if(s===void 0||s<0)return;return{entity:a,power:s,active:s>100}}var Zt=`:host {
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
`;var Da={level:["sensor","battery_level"],range:["sensor","battery_range"],limit:["number","charge_limit"],charging:["sensor","charging"],power:["sensor","charger_power"],full:["sensor","time_to_full_charge"],status:["binary_sensor","status"],lock:["lock","lock"],sentry:["switch","sentry_mode"],location:["device_tracker","location"],climate:["climate","climate"],port:["cover","charge_port_door"],frunk:["cover","frunk"],flash:["button","flash_lights"],wake:["button","wake"],cabin:["sensor","inside_temperature"],outside:["sensor","outside_temperature"]},dn={level:["sensor","battery"],range:["sensor","autonomy"],limit_on:["binary_sensor","battery_charging_limit"],charging:["binary_sensor","battery_charging"],plugged:["binary_sensor","battery_plugged"],power:["sensor","battery_charging_rate"],full:["sensor","battery_charging_end"],moving:["binary_sensor","moving"],engine:["binary_sensor","engine"],doors:["binary_sensor","doors"],precond:["binary_sensor","preconditioning"],location:["device_tracker","vehicle"],outside:["sensor","temperature"],lock_btn:["button","doors_lock"],unlock_btn:["button","doors_unlock"],precond_start:["button","preconditioning_start"],precond_stop:["button","preconditioning_stop"],charge_start:["button","charge_start"],charge_stop:["button","charge_stop"],limit_on_btn:["button","charge_limit_on"],limit_off_btn:["button","charge_limit_off"]},Qt=80;function Ye(e){return e?.make==="stellantis"?"stellantis":"tesla"}function ze(e){if(!e)return{};if(Ye(e)==="stellantis")return{...e.entities};let t={};if(e.prefix)for(let[i,[n,a]]of Object.entries(Da))t[i]=`${n}.${e.prefix}_${a}`;return{...t,...e.entities}}function Ce(e){let t=ze(e);return!!(t.level||t.range)}function ln(e,t,i,n){if(e==="tesla"){let s=(t("charging")??"").toLowerCase();return s==="charging"||s==="starting"?"charging":s==="complete"?"complete":s==="stopped"?"stopped":s==="disconnected"||s==="no_power"?"disconnected":""}if(t("charging")==="on")return"charging";let a=t("plugged");if(a==="off")return"disconnected";if(a!=="on")return"";return i!==void 0&&i>=(n??100)-1?"complete":"stopped"}function cn(e,t,i=Date.now()){let n=ze(t),a=["charging","level","power"].map((s)=>{let o=e.states[n[s]??""];if(!o||!be(o.state))return NaN;let d=Date.parse(o.last_reported??"");return Number.isFinite(d)?d:Date.parse(o.last_updated??"")}).filter((s)=>Number.isFinite(s)&&s<=i);return a.length?i-Math.max(...a):void 0}var ei=3600000;function Fa(e,t){return(cn(e,t)??0)>=ei}function Ia(e){let t=Math.floor(e/ei);return t<24?`${t}h ago`:`${Math.floor(t/24)}d ago`}function ti(e,t){let i=ze(t),n=Ye(t),a=(l)=>{let c=i[l];return c?e.states[c]?.state:void 0},s=Number.parseFloat(a("level")??""),o=Number.isFinite(s)?s:void 0,d=n==="stellantis"?a("limit_on")==="on"?Qt:void 0:Number.parseFloat(a("limit")??"")||void 0;return{charging:ln(n,a,o,d)==="charging"&&!Fa(e,t)||!!He(e,t)?.active,level:o,name:t?.name||(n==="tesla"?"Tesla":"Auto")}}var Pa=4000,Ba=90000;class Ne extends HTMLElement{root=this.attachShadow({mode:"open"});config={prefix:""};data;nodes={};actionButtons={};armed="";armedTimer;ageTimer;busy="";pending;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!Ce(e))throw Error("Set the Tesla entity prefix, e.g. my_model_3 (or the car's entities).");if(this.config={...e},!(!!e.vehicles?.length&&e.vehicles.length>1)&&this.fleet)this.root.replaceChildren(),this.fleet=void 0,this.vehicleCards.clear(),this.vehicleTabs.clear(),this.nodes={},this.actionButtons={};this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){if(this.build(),this.update(),!this.ageTimer)this.ageTimer=setInterval(()=>this.update(),60000)}disconnectedCallback(){if(this.ageTimer)clearInterval(this.ageTimer);if(this.ageTimer=void 0,this.armedTimer)clearTimeout(this.armedTimer);if(this.pending)clearTimeout(this.pending.timer);this.pending=void 0}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}static getStubConfig(e){return{prefix:(Object.keys(e.states).find((i)=>i.startsWith("sensor.")&&i.endsWith("_battery_range"))||"sensor.tesla_battery_range").slice(7,-14),name:"Model 3"}}vehicleCards=new Map;vehicleTabs=new Map;selectedVehicle="";fleet;requestedVehicle="";vehicleSequence=0;get activeConfig(){return this.vehicleCards.get(this.selectedVehicle)?.activeConfig||this.config}vehicleKey(e){return e.device||e.prefix||e.entities?.level||e.entities?.range||""}buildVehicles(){let e=this.config.vehicles.filter((s)=>Ce(s)),t=this.vehicleKey(this.config);if(!this.fleet){this.root.replaceChildren(),this.nodes={},this.actionButtons={};let s=r("style");s.textContent=Zt,this.fleet=r("div","fleet");let o=r("div","car-tabs");o.setAttribute("role","tablist"),o.setAttribute("aria-label","Cars");let d=r("div","car-panels");this.fleet.append(o,d),this.root.append(s,this.fleet);let l;this.fleet.addEventListener("touchstart",(c)=>{if(l=void 0,c.touches.length!==1||c.composedPath().some((h)=>h instanceof HTMLElement&&h.matches("button,input,select,a")))return;l={x:c.touches[0].clientX,y:c.touches[0].clientY}},{passive:!0}),this.fleet.addEventListener("touchmove",(c)=>{if(c.touches.length!==1)l=void 0},{passive:!0}),this.fleet.addEventListener("touchcancel",()=>{l=void 0},{passive:!0}),this.fleet.addEventListener("touchend",(c)=>{let h=l;if(l=void 0,!h||c.touches.length||!c.changedTouches.length)return;let p=c.changedTouches[0].clientX-h.x,g=c.changedTouches[0].clientY-h.y;if(Math.abs(p)>=60&&Math.abs(p)>Math.abs(g)*1.5)this.stepVehicle(p<0?1:-1)},{passive:!0})}let i=this.fleet.querySelector(".car-tabs"),n=this.fleet.querySelector(".car-panels"),a=new Set(e.map((s)=>this.vehicleKey(s)));for(let[s,o]of this.vehicleCards)if(!a.has(s))o.remove(),this.vehicleCards.delete(s),this.vehicleTabs.get(s)?.remove(),this.vehicleTabs.delete(s);if(e.forEach((s,o)=>{let d=this.vehicleKey(s),l=this.vehicleCards.get(d),c=this.vehicleTabs.get(d);if(!l)l=new Ne,l.setAttribute("role","tabpanel"),l.style.setProperty("--car-selector-space","56px"),l.id=`car-panel-${this.vehicleSequence++}`,this.vehicleCards.set(d,l),n.append(l);if(l.setConfig({...s,vehicles:void 0,chargerContext:this.config.chargerContext}),this.data)l.hass=this.data;if(l.getAttribute("appearance")!==(this.getAttribute("appearance")||"light"))l.setAttribute("appearance",this.getAttribute("appearance")||"light");if(!c)c=r("button","car-tab"),c.type="button",c.setAttribute("role","tab"),c.id=`car-tab-${l.id}`,c.addEventListener("click",()=>this.selectVehicle(d)),c.addEventListener("keydown",(h)=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(h.key))return;h.preventDefault();let p=[...this.vehicleCards.keys()],g=h.key==="Home"?p[0]:h.key==="End"?p.at(-1):p[(p.indexOf(d)+(h.key==="ArrowRight"?1:-1)+p.length)%p.length];this.selectVehicle(g),this.vehicleTabs.get(g)?.focus({preventScroll:!0})}),this.vehicleTabs.set(d,c),i.append(c);k(c,s.name||s.prefix||`Car ${o+1}`),c.title=c.textContent||"",c.setAttribute("aria-controls",l.id),l.setAttribute("aria-labelledby",c.id)}),this.requestedVehicle!==t||!a.has(this.selectedVehicle))this.selectedVehicle=a.has(t)?t:[...a][0]||"";this.requestedVehicle=t,this.showVehicle()}stepVehicle(e){let t=[...this.vehicleCards.keys()],n=t.indexOf(this.selectedVehicle)+e;if(n>=0&&n<t.length)this.selectVehicle(t[n])}selectVehicle(e){if(e===this.selectedVehicle||!this.vehicleCards.has(e))return;this.selectedVehicle=e,this.showVehicle(),this.dispatchEvent(new CustomEvent("flatwhite-car-selected",{detail:{device:this.activeConfig.device,key:e},bubbles:!0,composed:!0}))}showVehicle(){for(let[i,n]of this.vehicleCards){let a=i===this.selectedVehicle;n.hidden=!a;let s=this.vehicleTabs.get(i);s.setAttribute("aria-selected",String(a)),s.tabIndex=a?0:-1}let e=this.vehicleTabs.get(this.selectedVehicle),t=e?.parentElement;if(e&&t){if(e.offsetLeft<t.scrollLeft)t.scrollLeft=e.offsetLeft;else if(e.offsetLeft+e.offsetWidth>t.scrollLeft+t.clientWidth)t.scrollLeft=e.offsetLeft+e.offsetWidth-t.clientWidth}}ids={};get make(){return Ye(this.config)}eid(e){return this.ids[e]??""}e(e){let t=this.ids[e];if(!t)return;let i=this.data?.states[t];if(i&&be(i.state))return i;let n=this.lastKnown[t];if(!n)return i;return this.staleSince=Math.min(this.staleSince,n.t),{...i??{entity_id:t,attributes:{}},state:n.s}}lastKnown={};staleSince=1/0;historyAsked=!1;async loadHistory(){if(this.historyAsked||!this.data?.callWS)return;this.historyAsked=!0;let e=["level","range","limit","limit_on","lock","doors","charging","plugged","sentry","location"].map((t)=>this.ids[t]).filter((t)=>!!t);try{let t=await this.data.callWS({type:"history/history_during_period",start_time:new Date(Date.now()-1814400000).toISOString(),entity_ids:e,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});for(let i of e){let n=t?.[i]??[];for(let a=n.length-1;a>=0;a--){let s=n[a].s??n[a].state;if(!be(s))continue;let o=n[a].lu??n[a].lc;this.lastKnown[i]={s,t:o?o*1000:Date.parse(n[a].last_updated??"")||Date.now()};break}}this.update()}catch{}}num(e){let t=Number.parseFloat(this.e(e)?.state??"");return Number.isFinite(t)?t:void 0}applyAppearance(){for(let i of this.vehicleCards.values())if(i.getAttribute("appearance")!==(this.getAttribute("appearance")||"light"))i.setAttribute("appearance",this.getAttribute("appearance")||"light");let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.config.vehicles&&this.config.vehicles.length>1){this.buildVehicles();return}if(this.ids=ze(this.config),this.nodes.card||!Ce(this.config))return;let e=r("style");e.textContent=Zt+Y;let t=r("article","tesla light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2"),this.nodes.status=r("p","status"),n.append(this.nodes.name,this.nodes.status),this.nodes.where=r("span","chip"),i.append(n,this.nodes.where);let a=r("div","stage");this.nodes.car=r("div","car");let s=r("img");re(s,Q("car.webp"),this.nodes.carFallback=r("span","car-fallback")),this.nodes.carFallback.append(H("mdi:car-electric-outline")),s.alt="",s.decoding="async";let o=r("span","charging-badge");o.append(H("mdi:lightning-bolt"),r("span","","Lädt")),this.nodes.car.append(s,this.nodes.carFallback,o),a.append(this.nodes.car);let d=r("section","battery"),l=r("div","gauge");l.setAttribute("role","meter"),l.setAttribute("aria-label","Akku"),l.setAttribute("aria-valuemin","0"),l.setAttribute("aria-valuemax","100"),this.nodes.bar=l,l.innerHTML=`<svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="g-track" cx="60" cy="60" r="50" pathLength="360" />
      <circle class="g-fill" cx="60" cy="60" r="50" pathLength="360" />
      <line class="g-limit" x1="60" y1="4" x2="60" y2="18" />
    </svg>`;let c=r("div","g-centre");this.nodes.level=r("span","level"),this.nodes.gaugeIcon=r("span","g-icon"),c.append(this.nodes.level,this.nodes.gaugeIcon),l.append(c),this.nodes.fill=l.querySelector(".g-fill"),this.nodes.limit=l.querySelector(".g-limit");let h=r("div","readout");this.nodes.range=r("span","range"),this.nodes.charge=r("p","charge"),this.nodes.wallbox=r("p","wallbox"),this.nodes.wallbox.hidden=!0;let p=r("div","facts");this.nodes.cabin=r("span","fact"),this.nodes.outside=r("span","fact"),p.append(this.nodes.cabin,this.nodes.outside),h.append(r("span","r-label","Range"),this.nodes.range,this.nodes.charge,this.nodes.wallbox,p),d.append(l,h);let g=r("div","actions");this.nodes.actions=g,this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(i,a,d,r("hr","divider"),g,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}actions(){let e=(c,h,p,g={})=>()=>this.data.callService(c,h,{entity_id:p,...g}),t=(c)=>e("button","press",this.eid(c));if(this.make==="stellantis"){let c=this.e("doors")?.state,h=c==="off",p=this.e("precond")?.state==="on",g=this.e("charging")?.state==="on"||!!He(this.data,this.config)?.active,u=this.e("limit_on")?.state==="on";return[{id:"lock",needs:h?"unlock_btn":"lock_btn",label:!be(c)?"Lock":h?"Locked":"Unlocked",glyph:!be(c)?"mdi:lock-question":h?"mdi:lock":"mdi:lock-open-variant",active:h,run:t(h?"unlock_btn":"lock_btn"),confirm:h?"Tap again to unlock":void 0,watch:this.eid("doors")},{id:"climate",needs:p?"precond_stop":"precond_start",label:p?"Climate on":"Heizung",glyph:"mdi:fan",active:p,run:t(p?"precond_stop":"precond_start"),watch:this.eid("precond")},{id:"charge",needs:g?"charge_stop":"charge_start",label:g?"Lädt":"Charge",glyph:"mdi:ev-station",active:g,run:t(g?"charge_stop":"charge_start"),confirm:g?"Tap again to stop charging":void 0,watch:this.eid("charging")},{id:"limit",needs:u?"limit_off_btn":"limit_on_btn",label:`Limit ${Qt}%`,glyph:"mdi:battery-charging-80",active:u,run:t(u?"limit_off_btn":"limit_on_btn"),watch:this.eid("limit_on")}].filter((f)=>this.ids[f.needs])}let i=this.e("lock")?.state,n=i==="locked",a=be(i),s=this.e("climate")?.state,o=be(s)&&s!=="off",d=this.e("sentry")?.state==="on",l=this.e("port")?.state==="open";return[{id:"lock",label:!a?"Lock":n?"Locked":"Unlocked",glyph:!a?"mdi:lock-question":n?"mdi:lock":"mdi:lock-open-variant",active:n,run:e("lock",n?"unlock":"lock",this.eid("lock")),confirm:n?"Tap again to unlock":void 0},{id:"climate",label:o?"Climate on":"Heizung",glyph:"mdi:fan",active:o,run:e("climate",o?"turn_off":"turn_on",this.eid("climate"))},{id:"sentry",label:"Sentry",glyph:"mdi:shield-car",active:d,run:e("switch",d?"turn_off":"turn_on",this.eid("sentry"))},{id:"port",label:l?"Port open":"Charge port",glyph:"mdi:ev-plug-type2",active:l,run:e("cover",l?"close_cover":"open_cover",this.eid("port"))},{id:"frunk",label:"Frunk",glyph:"mdi:car-select",run:e("cover","open_cover",this.eid("frunk")),confirm:"Tap again to open the frunk"},this.data?.states[this.eid("status")]?.state==="on"?{id:"utility",label:"Flash",glyph:"mdi:car-light-high",run:t("flash")}:{id:"utility",label:"Wake",glyph:"mdi:power-sleep",run:t("wake")}]}async press(e){if(this.busy||this.pending)return;if(e.confirm&&this.armed!==e.id){if(this.armed=e.id,this.armedTimer)clearTimeout(this.armedTimer);this.armedTimer=setTimeout(()=>{this.armed="",this.update()},Pa),this.update();return}this.armed="",this.busy=e.id,this.setError(""),this.update();let t=e.watch?this.data?.states[e.watch]?.state:void 0;try{if(await e.run(),e.watch){let i=e.watch;this.pending={id:e.id,entity:i,state:t,timer:setTimeout(()=>{this.pending=void 0,this.setError(`No answer from the car yet. ${e.label} may still go through.`),this.update()},Ba)}}}catch(i){let n=`${e.label} didn't go through: ${i?.message||"the car may be asleep"}`;this.setError(n),ae(this,n)}finally{this.busy="",this.update()}}setError(e){if(!this.nodes.error)return;k(this.nodes.error,e),this.nodes.error.hidden=!e}renderActions(){if(this.pending&&this.data?.states[this.pending.entity]?.state!==this.pending.state)clearTimeout(this.pending.timer),this.pending=void 0;let e=this.actions(),t=this.nodes.actions;t.dataset.count=String(e.length);for(let[i,n]of Object.entries(this.actionButtons))if(!e.some((a)=>a.id===i))n.remove(),delete this.actionButtons[i];for(let i of e){let n=this.actionButtons[i.id];if(!n){n=r("button","action"),n.type="button";let d=r("span","ring");d.append(H(i.glyph)),n.append(d,r("span","label")),t.append(n),this.actionButtons[i.id]=n}n.onclick=()=>void this.press(i);let a=this.armed===i.id;n.classList.toggle("active",!!i.active),n.classList.toggle("armed",a),n.querySelector("ha-icon")?.setAttribute("icon",i.glyph);let s=this.pending?.id===i.id,o=s?"Sending…":a&&i.confirm?"Confirm":i.label;k(n.querySelector(".label"),o),n.setAttribute("aria-label",s?`${i.label}: waiting for the car`:a&&i.confirm?i.confirm:i.label),n.setAttribute("aria-pressed",String(!!i.active)),n.disabled=!O(this.data)||!!this.busy&&this.busy!==i.id||!!this.pending&&!s,n.classList.toggle("busy",this.busy===i.id||s)}}update(){if(this.fleet){for(let z of this.vehicleCards.values()){if(z.getAttribute("appearance")!==(this.getAttribute("appearance")||"light"))z.setAttribute("appearance",this.getAttribute("appearance")||"light");if(this.data)z.hass=this.data}return}if(!this.nodes.card||!this.data)return;let e=this.nodes,t=this.make==="stellantis";if(!be(this.data.states[this.eid("level")]?.state))this.loadHistory();this.staleSince=1/0;let i=this.num("level"),n=t?this.e("limit_on")?.state==="on"?Qt:void 0:this.num("limit"),a=this.e("range"),s=this.num("range"),o=a?.attributes.unit_of_measurement||"km",d=ln(this.make,(z)=>this.e(z)?.state,i,n),l=cn(this.data,this.config),c=(l??0)>=ei,h=He(this.data,this.config),p=d==="charging"&&!c||!!h?.active,g=this.e("status")?.state,u=t?!0:g==="on",m=t?this.e("doors")?.state:this.e("lock")?.state,f=t?m==="off":m==="locked",y=this.e("sentry")?.state==="on",v=this.e("location"),x=v?.state;k(e.name,this.config.name||(t?"Auto":"Tesla"));let b=t?[this.e("moving")?.state==="on"?"Driving":this.e("engine")?.state==="on"?"Engine on":be(this.e("moving")?.state)?"Parked":"Not reporting"]:[u?"Awake":g==="off"||this.staleSince<1/0?"Asleep":"Not reporting"];if(b.push(!be(m)?"Lock state unknown":f?"Locked":"Unlocked"),y)b.push("Sentry on");if(this.staleSince<1/0){let z=new Date(this.staleSince),W=z.toDateString()===new Date().toDateString();b.push(`as of ${new Intl.DateTimeFormat(this.data.locale?.language||void 0,W?{hour:"2-digit",minute:"2-digit"}:{weekday:"short",hour:"2-digit",minute:"2-digit"}).format(z)}`)}if(c)b.push(`Last update ${Ia(l)}`);k(e.status,b.join(" · ")),e.card.classList.toggle("stale",this.staleSince<1/0||c),k(e.where,x==="home"?"Home":x==="not_home"?"Away":x?x.replace(/_/g," "):""),e.where.hidden=!x||x==="unknown"||x==="unavailable";let S=t?v?.attributes.entity_picture:void 0,C=typeof S==="string"&&!!S;e.car.classList.toggle("photo",C);let L=e.car.querySelector("img");if(L&&(C||!t))re(L,C?S:Q("car.webp"),e.carFallback);else if(L)L.dataset.photo="",L.hidden=!0,L.removeAttribute("src"),L.style.removeProperty("aspect-ratio"),e.carFallback.hidden=!1;e.car.classList.toggle("charging",p),e.car.classList.toggle("asleep",!u);let F=Math.max(0,Math.min(100,i??0));k(e.level,i!==void 0?String(Math.round(i)):"–"),k(e.range,s!==void 0?`${Math.round(s)} ${o}`:"–"),e.fill.style.strokeDasharray=`${F/100*270} 360`,e.bar.classList.toggle("low",i!==void 0&&i<=20),e.bar.classList.toggle("charging",p);let I=p?"mdi:lightning-bolt":i!==void 0&&i<=20?"mdi:battery-alert-variant-outline":"mdi:battery-high";if(U(e.gaugeIcon,I,()=>[H(I)]),e.limit.style.display=n===void 0?"none":"",n!==void 0)e.limit.style.transform=`rotate(${-135+Math.max(0,Math.min(100,n))/100*270}deg)`;if(e.bar.setAttribute("aria-valuenow",String(Math.round(i??0))),e.bar.setAttribute("aria-valuetext",i!==void 0?`${Math.round(i)}%${n!==void 0?`, limit ${Math.round(n)}%`:""}`:"Unknown"),k(e.charge,c&&d==="charging"?"Last reported charging":this.chargeLine(d,n)),e.wallbox.hidden!==!h)e.wallbox.hidden=!h;k(e.wallbox,h?`${h.active?"Lädt":"Wallbox"} · ${ce(h.power,this.data.locale?.language)}${h.active?" (wallbox)":""}`:"");let P=this.num("cabin"),T=this.num("outside");k(e.cabin,P!==void 0?`Cabin ${Math.round(P)}°`:""),k(e.outside,T!==void 0?`Outside ${Math.round(T)}°`:""),e.cabin.hidden=P===void 0,e.outside.hidden=T===void 0,this.renderActions()}chargeLine(e,t){let i=t!==void 0?` · limit ${Math.round(t)}%`:"";if(e==="charging"){let n=this.e("power"),a=Number.parseFloat(n?.state??""),s=this.data?.locale?.language||void 0,o=Number.isFinite(a)&&a>0?`${new Intl.NumberFormat(s,{maximumFractionDigits:a<10?1:0}).format(a)} ${n?.attributes.unit_of_measurement||"kW"}`:"",d=this.e("full")?.state,l=d&&!Number.isNaN(Date.parse(d))?Date.parse(d)>Date.now()?Oa(new Date(d),s):"":d&&/^\d{1,2}:\d{2}/.test(d)?d.slice(0,5):"";return["Lädt",o,l?`full at ${l}`:""].filter(Boolean).join(" · ")}if(e==="complete")return`Charged${i}`;if(e==="stopped")return`Plugged in, not charging${i}`;if(e==="disconnected")return`Not plugged in${i}`;return i?`Charge limit ${Math.round(t)}%`:""}}function Oa(e,t,i=new Date){let n=e.toDateString()===i.toDateString();return new Intl.DateTimeFormat(t,n?{hour:"2-digit",minute:"2-digit"}:{weekday:"short",hour:"2-digit",minute:"2-digit"}).format(e)}function be(e){return!!e&&e!=="unknown"&&e!=="unavailable"}var pn=`:host {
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
`;var hn=[{key:"suction_level",label:"Suction",glyph:"mdi:fan",names:{quiet:"Ruhig",standard:"Standard",strong:"Strong",turbo:"Turbo"}},{key:"mop_pad_humidity",label:"Water",glyph:"mdi:water-outline",names:{slightly_dry:"Slightly dry",moist:"Moist",wet:"Wet"}},{key:"cleaning_route",label:"Route",glyph:"mdi:vector-polyline",names:{quick:"Quick",standard:"Standard",intensive:"Intensive",deep:"Deep"}}],gn=[{value:"sweeping",label:"Vacuum",glyph:"mdi:broom"},{value:"mopping",label:"Mop",glyph:"mdi:water"},{value:"sweeping_and_mopping",label:"Beide",glyph:"mdi:broom"},{value:"mopping_after_sweeping",label:"Then mop",glyph:"mdi:water-plus"}],Ka={docked:"Docked",cleaning:"Cleaning",paused:"Paused",returning:"Heading home",idle:"Ruht",error:"Needs attention",unavailable:"Nicht verfügbar"};function ja(e){let t=e;if(typeof e==="string")try{t=JSON.parse(e.replace(/'/g,'"').replace(/\bTrue\b/g,"true").replace(/\bFalse\b/g,"false").replace(/\bNone\b/g,"null"))}catch{return[]}if(!t||typeof t!=="object")return[];return(Array.isArray(t)?t:Object.values(t)[0]??[]).filter((n)=>n&&typeof n.id==="number"&&typeof n.name==="string").map((n)=>({id:n.id,name:n.name,icon:n.icon}))}class Je extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};roomChips=new Map;modeButtons=new Map;selected=new Set;busy=!1;mapSrc="";static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.entity?.startsWith("vacuum."))throw Error("Select a vacuum entity.");this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}static getStubConfig(e){return{entity:Object.keys(e.states).find((t)=>t.startsWith("vacuum."))||"vacuum.robot"}}get object(){return this.config.entity.split(".")[1]??""}e(e,t=""){return this.data?.states[t?`${e}.${this.object}_${t}`:this.config.entity]}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.entity)return;let e=r("style");e.textContent=pn+Y;let t=r("article","vacuum light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2"),this.nodes.status=r("p","status"),this.nodes.issue=r("span","issue"),this.nodes.issue.setAttribute("role","status"),this.nodes.issue.hidden=!0,n.append(this.nodes.name,this.nodes.status,this.nodes.issue),this.nodes.battery=r("span","chip");let a=r("img","product");a.alt="",re(a,Q("vacuum.webp")),i.append(n,this.nodes.battery,a);let s=r("div","map"),o=r("img");o.alt="Cleaning map",o.decoding="async",this.nodes.map=o,this.nodes.mapEmpty=r("div","map-empty"),this.nodes.mapEmpty.append(H("mdi:map-outline"),r("span","","Map not available yet")),this.nodes.progress=r("div","progress"),this.nodes.rooms=r("div","pins"),this.nodes.rooms.setAttribute("role","group"),this.nodes.rooms.setAttribute("aria-label","Rooms to clean"),s.append(o,this.nodes.rooms,this.nodes.mapEmpty,this.nodes.progress),this.nodes.mapBox=s,o.addEventListener("load",()=>this.layoutMap()),s.addEventListener("click",(p)=>{if(p.target.closest(".pin"))return;this.pickAt(p)}),this.resize=new ResizeObserver(()=>this.layoutMap()),this.resize.observe(s);let d=r("div","rooms-head");this.nodes.roomsHint=r("span","hint"),this.nodes.clear=r("button","clear","Klar"),this.nodes.clear.type="button",this.nodes.clear.addEventListener("click",()=>{this.selected.clear(),this.update()}),d.append(this.nodes.roomsHint,this.nodes.clear);let l=r("div","modes");l.setAttribute("role","radiogroup"),l.setAttribute("aria-label","Cleaning mode");for(let p of gn){let g=r("button","mode");g.type="button",g.setAttribute("role","radio"),g.append(H(p.glyph),r("span","",p.label)),g.addEventListener("click",()=>void this.setMode(p.value)),l.append(g),this.modeButtons.set(p.value,g)}this.nodes.modes=l;let c=r("div","settings");for(let p of hn){let g=r("button","setting");g.type="button";let u=r("span","setting-top");u.append(H(p.glyph),r("span","setting-label",p.label));let m=r("span","bars");m.setAttribute("aria-hidden","true"),g.append(u,r("span","setting-value"),m),g.addEventListener("click",()=>void this.stepSetting(p.key)),c.append(g),this.settingButtons.set(p.key,g)}this.nodes.settings=c;let h=r("div","actions");this.nodes.primary=r("button","primary"),this.nodes.primary.type="button",this.nodes.primary.addEventListener("click",()=>void this.primary()),this.nodes.dock=r("button","secondary"),this.nodes.dock.type="button",this.nodes.dock.append(H("mdi:home-import-outline"),r("span","","Dock")),this.nodes.dock.addEventListener("click",()=>void this.call("vacuum","return_to_base",{entity_id:this.config.entity})),h.append(this.nodes.primary,this.nodes.dock),this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(i,s,d,l,c,h,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,i){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{if(await this.data.callService(e,t,i),e==="dreame_vacuum")this.selected.clear()}catch(n){let a=`The vacuum didn't respond: ${n?.message||"nochmal versuchen"}`;this.setError(a),ae(this,a)}finally{this.busy=!1,this.update()}}primary(){let e=this.e("vacuum")?.state;if(e==="cleaning")return this.call("vacuum","pause",{entity_id:this.config.entity});if(e==="paused")return this.call("vacuum","start",{entity_id:this.config.entity});if(this.selected.size)return this.call("dreame_vacuum","vacuum_clean_segment",{entity_id:this.config.entity,segments:[...this.selected]});return this.call("vacuum","start",{entity_id:this.config.entity})}settingButtons=new Map;stepSetting(e){let t=this.e("select",e),i=(t?.attributes.options??[]).filter((a)=>a!=="unavailable");if(!t||!i.length)return;let n=i[(i.indexOf(t.state)+1)%i.length];return this.call("select","select_option",{entity_id:`select.${this.object}_${e}`,option:n})}setMode(e){return this.call("select","select_option",{entity_id:`select.${this.object}_cleaning_mode`,option:e})}setError(e){if(!this.nodes.error)return;k(this.nodes.error,e),this.nodes.error.hidden=!e}resize;mapRooms=[];calib;readMapRooms(e){let t=this.data?.states[`camera.${this.object}_map`],i=t?.attributes.rooms;this.calib=Va(t?.attributes.calibration_points);let n=new Map(e.map((a)=>[a.id,a]));this.mapRooms=i?Object.values(i).filter((a)=>Number.isFinite(a.x)).map((a)=>({id:a.room_id,name:n.get(a.room_id)?.name??a.name??`Room ${a.room_id}`,icon:n.get(a.room_id)?.icon??a.icon??"mdi:floor-plan",x:a.x,y:a.y,x0:Math.min(a.x0,a.x1),x1:Math.max(a.x0,a.x1),y0:Math.min(a.y0,a.y1),y1:Math.max(a.y0,a.y1)})):[]}layoutMap(){let e=this.nodes.mapBox,t=this.nodes.map;if(!e||!t.naturalWidth)return;let{clientWidth:i,clientHeight:n}=e,a=0,s=0,{naturalWidth:o,naturalHeight:d}=t;if(this.calib&&this.mapRooms.length){let p=this.mapRooms.flatMap((f)=>[this.calib.toImage(f.x0,f.y0),this.calib.toImage(f.x1,f.y1)]),g=p.map((f)=>f.x),u=p.map((f)=>f.y),m=18;a=Math.max(0,Math.min(...g)-18),s=Math.max(0,Math.min(...u)-18),o=Math.min(t.naturalWidth,Math.max(...g)+18)-a,d=Math.min(t.naturalHeight,Math.max(...u)+18)-s}let l=Math.min(i/o,n/d),c=(i-o*l)/2-a*l,h=(n-d*l)/2-s*l;Object.assign(t.style,{width:`${t.naturalWidth*l}px`,height:`${t.naturalHeight*l}px`,left:`${c}px`,top:`${h}px`}),this.mapScale={k:l,ox:c,oy:h};for(let p of this.mapRooms){let g=this.roomChips.get(p.id);if(!g||!this.calib)continue;let u=this.calib.toImage(p.x,p.y);g.style.left=`${c+u.x*l}px`,g.style.top=`${h+u.y*l}px`}}mapScale;pickAt(e){if(!this.calib||!this.mapScale||this.nodes.card.classList.contains("locked"))return;let t=this.nodes.mapBox.getBoundingClientRect(),i=(e.clientX-t.left-this.mapScale.ox)/this.mapScale.k,n=(e.clientY-t.top-this.mapScale.oy)/this.mapScale.k,a=this.calib.toVacuum(i,n),s=this.mapRooms.filter((o)=>a.x>=o.x0&&a.x<=o.x1&&a.y>=o.y0&&a.y<=o.y1).sort((o,d)=>(o.x1-o.x0)*(o.y1-o.y0)-(d.x1-d.x0)*(d.y1-d.y0))[0];if(!s)return;this.toggleRoom(s.id)}toggleRoom(e){if(this.selected.has(e))this.selected.delete(e);else this.selected.add(e);this.update()}renderRooms(e,t,i){this.readMapRooms(e);let n=this.mapRooms.length&&this.calib?this.mapRooms:[],a=new Set(n.map((s)=>s.id));for(let[s,o]of this.roomChips)if(!a.has(s))o.remove(),this.roomChips.delete(s);for(let s of[...this.selected])if(!e.some((o)=>o.id===s))this.selected.delete(s);for(let s of n){let o=this.roomChips.get(s.id);if(!o){o=r("button","pin"),o.type="button";let l=r("span","pin-dot");l.innerHTML='<svg viewBox="3 3 18 18" aria-hidden="true"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" fill="currentColor"/></svg>',o.append(l,r("span","pin-label",s.name)),o.addEventListener("click",()=>this.toggleRoom(s.id)),this.nodes.rooms.append(o),this.roomChips.set(s.id,o)}let d=this.selected.has(s.id);o.classList.toggle("selected",d),o.classList.toggle("here",!!t&&t===s.name),o.setAttribute("aria-pressed",String(d)),o.setAttribute("aria-label",`${s.name}${d?", selected":""}`),o.disabled=i}this.nodes.card.classList.toggle("locked",i),this.layoutMap()}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=this.e("vacuum"),i=t?.state??"unavailable",n=Number.parseFloat(this.e("sensor","battery_level")?.state??t?.attributes.battery_level??""),a=this.e("binary_sensor","charging_state")?.state==="on",s=this.e("sensor","current_room")?.state??"",o=i==="cleaning"||i==="returning",d=i==="paused";k(e.name,this.config.name||"Saugroboter");let l=i==="cleaning"&&s&&s!=="unknown"?` · ${s}`:"";k(e.status,(Ka[i]??Se(i))+l),k(e.battery,Number.isFinite(n)?`${Math.round(n)}%${a?" ⚡":""}`:""),e.battery.hidden=!Number.isFinite(n);let c=this.data.states[`camera.${this.object}_map`],h=c?.attributes.entity_picture??"",p=!h?"":h.startsWith("data:")?h:`${h}${h.includes("?")?"&":"?"}t=${encodeURIComponent(c.state)}`;if(p!==this.mapSrc)this.mapSrc=p,e.map.src=p||"";e.map.hidden=!p,e.mapEmpty.hidden=!!p;let g=this.e("sensor","cleaned_area")?.state,u=this.e("sensor","cleaning_time")?.state,m=o||d?[g&&g!=="unknown"?`${g} m²`:"",u&&u!=="unknown"?`${u} min`:""].filter(Boolean):[];k(e.progress,m.join(" · ")),e.progress.hidden=!m.length;let f=ja(t?.attributes.rooms);this.renderRooms(f,s,o||this.busy);let y=f.filter((T)=>this.selected.has(T.id)).map((T)=>T.name);k(e.roomsHint,y.length?y.join(", "):this.mapRooms.length?"Tap rooms on the map to clean just those":""),e.clear.hidden=!y.length;let v=this.e("select","cleaning_mode")?.state??"",x=this.e("select","cleaning_mode")?.attributes.options??gn.map((T)=>T.value);for(let[T,z]of this.modeButtons)z.hidden=!x.includes(T),z.classList.toggle("selected",v===T),z.setAttribute("aria-checked",String(v===T)),z.disabled=o||this.busy||!O(this.data);let b=v!=="mopping",S=v!=="sweeping";for(let T of hn){let z=this.settingButtons.get(T.key),W=this.e("select",T.key),E=(W?.attributes.options??[]).filter((R)=>R!=="unavailable"),_=E.indexOf(W?.state??""),N=T.key==="suction_level"?b:T.key==="mop_pad_humidity"?S:!0;z.hidden=!W||!E.length||!N;let M=_>=0?T.names[E[_]]??E[_].replace(/_/g," "):"–";k(z.querySelector(".setting-value"),M);let D=z.querySelector(".bars");if(D.childElementCount!==E.length)D.replaceChildren(...E.map(()=>r("i")));[...D.children].forEach((R,X)=>R.classList.toggle("on",X<=_));let B=E.length?E[(_+1)%E.length]:"";z.setAttribute("aria-label",`${T.label}: ${M}. Change to ${T.names[B]??B.replace(/_/g," ")}`),z.disabled=this.busy||!O(this.data)||W?.state==="unavailable"}e.settings.hidden=[...this.settingButtons.values()].every((T)=>T.hidden);let C=e.primary,L=i==="cleaning"?"Pause":d?"Resume":this.selected.size?`Clean ${this.selected.size} room${this.selected.size>1?"s":""}`:"Clean all",F=i==="cleaning"?"mdi:pause":"mdi:play";U(C,`${F} ${L}`,()=>[H(F),r("span","",L)]),C.disabled=this.busy||!O(this.data)||i==="unavailable"||i==="returning",e.dock.disabled=this.busy||!O(this.data)||i==="docked"||i==="returning";let I=this.e("sensor","error")?.state.trim(),P=I&&!/^(?:no[ _-]?errors?|none|ok|0|unknown|unavailable)$/i.test(I)?Se(I):"";U(e.issue,P,()=>P?[H(qa(P)),r("span","",P)]:[]),e.issue.hidden=!P}}function Va(e){if(!Array.isArray(e)||e.length<3)return;let[t,i,n]=e,a=i.vacuum.x-t.vacuum.x,s=n.vacuum.y-t.vacuum.y;if(!a||!s)return;let o=(i.map.x-t.map.x)/a,d=(i.map.y-t.map.y)/a,l=(n.map.x-t.map.x)/s,c=(n.map.y-t.map.y)/s,h=o*c-l*d;return{toImage:(p,g)=>({x:t.map.x+o*(p-t.vacuum.x)+l*(g-t.vacuum.y),y:t.map.y+d*(p-t.vacuum.x)+c*(g-t.vacuum.y)}),toVacuum:(p,g)=>{let u=p-t.map.x,m=g-t.map.y;return{x:t.vacuum.x+(c*u-l*m)/h,y:t.vacuum.y+(-d*u+o*m)/h}}}}var Ua=[[/\b(?:water|tank)\b/,"mdi:water-off-outline"],[/\b(?:dust|dustbin|bin|bag)\b/,"mdi:delete-empty-outline"],[/\b(?:mop|pad)\b/,"mdi:spray-bottle"],[/\bbrush\b/,"mdi:broom"],[/\bfilter\b/,"mdi:air-filter"],[/\b(?:stuck|wheel|trapped|lifted)\b/,"mdi:robot-vacuum-alert"],[/\b(?:charg(?:e|er|ing)|battery|dock|docking|station)\b/,"mdi:battery-alert-variant-outline"]];function qa(e){let t=e.toLowerCase().replace(/_/g," ");return Ua.find(([i])=>i.test(t))?.[1]??"mdi:alert-circle-outline"}var un=`:host {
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
`;var Ya={left:0.833,top:1.689,width:98.333,height:90.203},Ja=[["Netflix","Netflix"],["YouTube AdFree","YouTube"],["YouTube","YouTube"],["Prime Video","Prime"],["Disney+","Disney+"],["Apple TV","Apple TV"],["NOW","NOW"],["Fernsehen","Fernsehen"]],Xa=new Set(["a","an","and","of","the","in","on","at","to","for","with","by","or"]);function Za(e){return e.replace(/\.webp$/i,"").replace(/^\d+-/,"").split("-").map((t,i)=>i>0&&Xa.has(t)?t:t.charAt(0).toUpperCase()+t.slice(1)).join(" ")}class Xe extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};busy=!1;dailyDay="";setVolume=Ie((e)=>void this.call("volume_set",{volume_level:e/100}));static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.entity?.startsWith("media_player."))throw Error("Bitte den TV-Mediaplayer wählen.");this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}get tv(){return this.data?.states[this.config.entity]}get site(){return(this.config.daily||"").replace(/\/$/,"")}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.entity)return;let e=r("style");e.textContent=un+Y;let t=r("article","tv light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2"),this.nodes.status=r("p","status"),n.append(this.nodes.name,this.nodes.status),this.nodes.power=r("button","power"),this.nodes.power.type="button",this.nodes.power.append(H("mdi:power")),this.nodes.power.addEventListener("click",()=>void this.togglePower()),i.append(n,this.nodes.power);let a=r("div","set"),s=r("div","frame drawn"),o=r("img","photo");o.alt="",o.hidden=!0;let d=r("div","screen"),l=Q("tv.webp"),c=(f)=>{let y=this.config.screen??Ya;if(f&&o.getAttribute("src")!==l)o.src=l;if(!f)o.removeAttribute("src");o.hidden=!f,s.classList.toggle("drawn",!f),d.style.left=f?`${y.left}%`:"",d.style.top=f?`${y.top}%`:"",d.style.width=f?`${y.width}%`:"",d.style.height=f?`${y.height}%`:""},h=Tt(l);if(h)Mt(o,h),c(!0);Le(l).then((f)=>{if(f||h)c(f)});let p=r("img","art");p.alt="",p.decoding="async",p.addEventListener("error",()=>{p.hidden=!0}),p.addEventListener("load",()=>{p.hidden=!1}),this.nodes.art=p,d.append(p),s.append(o,d),a.append(s),this.nodes.caption=r("a","caption"),this.nodes.caption.href=this.site,this.nodes.caption.target="_blank",this.nodes.caption.rel="noopener",a.append(this.nodes.caption);let g=r("div","controls");this.nodes.mute=r("button","round"),this.nodes.mute.type="button",this.nodes.mute.addEventListener("click",()=>void this.call("volume_mute",{is_volume_muted:!this.tv?.attributes.is_volume_muted}));let u=r("input","volume");u.type="range",u.min="0",u.max="100",u.setAttribute("aria-label","Lautstärke"),u.addEventListener("input",()=>{this.nodes.volumeLabel.textContent=`${u.value}%`,Fe(u),this.setVolume(Number(u.value))}),u.addEventListener("change",()=>this.setVolume(Number(u.value),!0)),this.nodes.volume=u,this.nodes.volumeLabel=r("span","volume-label"),this.nodes.play=r("button","round"),this.nodes.play.type="button",this.nodes.play.addEventListener("click",()=>void this.call("media_play_pause")),g.append(this.nodes.mute,u,this.nodes.volumeLabel,this.nodes.play);let m=r("select","source");m.setAttribute("aria-label","Quelle"),m.addEventListener("change",()=>{if(m.value)this.call("select_source",{source:m.value})}),this.nodes.source=m,this.nodes.apps=r("div","apps"),this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(i,a,g,this.nodes.apps,m,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance(),this.loadDaily()}async loadDaily(){let e=new Date().toISOString().slice(0,10);if(e===this.dailyDay)return;if(!this.site){this.nodes.caption.hidden=!0,this.nodes.art.hidden=!0,this.dailyDay=e;return}this.dailyDay=e,this.nodes.art.src=`${this.site}/latest.webp?d=${e}`,this.nodes.caption.textContent="Two of a Kind";try{let i=await(await fetch(`${this.site}/history.json?d=${e}`,{cache:"no-store"})).json(),n=i[i.length-1];if(n?.file)this.nodes.caption.textContent=`Two of a Kind · ${Za(n.file)}`}catch{}}async call(e,t={}){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService("media_player",e,{entity_id:this.config.entity,...t})}catch(i){let n=`The TV didn't respond: ${i?.message||"nochmal versuchen"}`;this.setError(n),ae(this,n)}finally{this.busy=!1,this.update()}}togglePower(){return this.call(this.tv?.state==="off"||this.tv?.state==="unavailable"?"turn_on":"turn_off")}setError(e){if(!this.nodes.error)return;k(this.nodes.error,e),this.nodes.error.hidden=!e}update(){if(!this.nodes.card||!this.data)return;this.loadDaily();let e=this.nodes,t=this.tv,i=t?.state??"unavailable",n=i!=="off"&&i!=="unavailable"&&i!=="standby",a=t?.attributes??{};k(e.name,this.config.name||"TV");let s=a.media_title||a.app_name||a.source;k(e.status,n?["An",s].filter(Boolean).join(" · "):i==="unavailable"?"Nicht verfügbar":"Aus"),e.card.classList.toggle("on",n),e.power.classList.toggle("active",n),e.power.setAttribute("aria-label",n?"TV ausschalten":"TV einschalten"),e.power.setAttribute("aria-pressed",String(n)),e.power.disabled=this.busy||!O(this.data)||i==="unavailable";let o=Math.round(Number(a.volume_level??0)*100),d=e.volume,l=this.root.activeElement===d||d.matches(":active");if(!l)d.value=String(o);k(e.volumeLabel,`${l?d.value:o}%`),d.disabled=!n||!O(this.data);let c=!!a.is_volume_muted;U(e.mute,String(c),()=>[H(c?"mdi:volume-off":"mdi:volume-high")]),e.mute.setAttribute("aria-label",c?"Ton an":"Stumm"),e.mute.disabled=!n||this.busy;let h=i==="playing";U(e.play,String(h),()=>[H(h?"mdi:pause":"mdi:play")]),e.play.setAttribute("aria-label",h?"Pause":"Abspielen"),e.play.disabled=!n||this.busy;let p=a.source_list??[],g=e.source,u=p.join("|");if(g.dataset.sig!==u){g.dataset.sig=u;let x=r("option","","Weitere Quellen");x.value="",x.disabled=!0,g.replaceChildren(x,...p.map((b)=>{let S=r("option","",b);return S.value=b,S}))}g.hidden=!p.length;let m=Ja.filter(([x])=>p.includes(x)),f=new Set,y=m.filter(([,x])=>f.has(x)?!1:(f.add(x),!0)),v=y.map(([x])=>x).join("|");if(e.apps.dataset.sig!==v)e.apps.dataset.sig=v,e.apps.replaceChildren(...y.map(([x,b])=>{let S=r("button","app",b);return S.type="button",S.dataset.source=x,S.addEventListener("click",()=>void this.call("select_source",{source:x})),S}));for(let x of e.apps.querySelectorAll(".app"))x.classList.toggle("selected",x.dataset.source===a.source),x.disabled=!n||this.busy;e.apps.hidden=!y.length,st(this.root),g.value=a.source&&p.includes(a.source)&&!y.some(([x])=>x===a.source)?a.source:"",g.disabled=!n||this.busy}}var mn=`:host {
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
`;var er={intensiv_70:"Intensive 70°",auto_2:"Auto",eco_50:"Eco 50°",pre_rinse:"Pre-rinse",quick_65:"Quick 65°",quick_45:"Quick 45°",machine_care:"Machine care",glas_40:"Glass 40°",night_wash:"Silence"},tr=[["extra_dry","Extra dry","mdi:weather-sunny"],["vario_speed","Speed+","mdi:fast-forward"],["intensive_zone","Intensive zone","mdi:arrow-collapse-down"],["hygiene","Hygiene+","mdi:shield-check-outline"]],fn={inactive:"Aus",ready:"Ready",delayedstart:"Delayed start",run:"Washing",pause:"Paused",actionrequired:"Needs attention",finished:"Finished",error:"Error",aborting:"Stopping"},ii=4000;function bn(e){let t=e.replace(/^.*_program_/,"");return er[t]??t.replace(/_/g," ").replace(/^./,(i)=>i.toUpperCase())}class Ze extends HTMLElement{root=this.attachShadow({mode:"open"});config={prefix:""};data;nodes={};optionButtons=[];busy=!1;confirmStop=0;confirmTimer;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.prefix)throw Error('Set the dishwasher entity prefix, e.g. "dishwasher".');this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}disconnectedCallback(){if(this.confirmTimer)clearTimeout(this.confirmTimer)}getCardSize(){return 5}getGridOptions(){return{columns:12,rows:4,min_columns:6,min_rows:3}}eid(e,t){return`${e}.${this.config.prefix}_${t}`}e(e,t){return this.data?.states[this.eid(e,t)]}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.prefix)return;let e=r("style");e.textContent=mn+Y;let t=r("article","dishwasher light");this.nodes.card=t;let i=r("header"),n=r("div","ring");n.setAttribute("role","img"),this.nodes.ring=n;let a=r("span","ring-icon");a.append(H("mdi:dishwasher")),this.nodes.percent=r("span","ring-percent"),n.append(a,this.nodes.percent);let s=r("div","titles");this.nodes.name=r("h2"),this.nodes.status=r("p","status"),this.nodes.detail=r("p","detail"),this.nodes.salt=r("p","supply-warning"),this.nodes.rinseAid=r("p","supply-warning"),this.nodes.salt.hidden=this.nodes.rinseAid.hidden=!0,s.append(this.nodes.name,this.nodes.status,this.nodes.detail,this.nodes.salt,this.nodes.rinseAid),this.nodes.door=r("span","chip");let o=r("img","product"),d=r("span","product-fallback");d.append(H("mdi:dishwasher")),re(o,Q("dishwasher.webp"),d),o.alt="",i.append(n,s,this.nodes.door);let l=r("div","stage");l.append(o,d),this.nodes.programs=r("div","programs"),this.nodes.programs.setAttribute("role","radiogroup"),this.nodes.programs.setAttribute("aria-label","Program");let c=r("div","options");for(let[p,g,u]of tr){let m=r("button","option");m.type="button",m.append(H(u),r("span","",g)),m.addEventListener("click",()=>{let f=this.e("switch",p)?.state==="on";this.call("switch",f?"turn_off":"turn_on",{entity_id:this.eid("switch",p)})}),this.optionButtons.push({key:p,button:m}),c.append(m)}this.nodes.options=c;let h=r("div","actions");this.nodes.start=r("button","primary"),this.nodes.start.type="button",this.nodes.start.addEventListener("click",()=>void this.start()),this.nodes.stop=r("button","secondary"),this.nodes.stop.type="button",this.nodes.stop.addEventListener("click",()=>void this.stop()),h.append(this.nodes.start,this.nodes.stop),this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(i,l,this.nodes.programs,c,h,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,i){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService(e,t,i)}catch(n){let a=`The dishwasher didn't respond: ${n?.message||"nochmal versuchen"}`;this.setError(a),ae(this,a)}finally{this.busy=!1,this.update()}}selected(){return this.e("select","selected_program")?.state??""}start(){let e=this.selected();if(!e||e==="unknown"){this.setError("Pick a program first.");return}return this.call("select","select_option",{entity_id:this.eid("select","active_program"),option:e})}stop(){if(Date.now()-this.confirmStop>ii){if(this.confirmStop=Date.now(),this.confirmTimer)clearTimeout(this.confirmTimer);this.confirmTimer=setTimeout(()=>{this.confirmStop=0,this.update()},ii),this.update();return}return this.confirmStop=0,this.call("button","press",{entity_id:this.eid("button","stop_program")})}setError(e){if(!this.nodes.error)return;k(this.nodes.error,e),this.nodes.error.hidden=!e}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=O(this.data),i=this.e("sensor","operation_state")?.state??"unavailable",n=i==="run"||i==="pause"||i==="delayedstart"||i==="aborting",a=Number(this.e("sensor","program_progress")?.state),s=Number.isFinite(a)?Math.max(0,Math.min(100,a)):n?0:i==="finished"?100:NaN,o=new Date(this.e("sensor","program_finish_time")?.state??""),d=this.e("sensor","door")?.state,l=this.e("binary_sensor","remote_start")?.state==="on",c=this.e("select","active_program")?.state;k(e.name,this.config.name||"Spülmaschine"),e.card.dataset.state=i,k(e.status,[fn[i]??(i==="unavailable"?"Nicht verfügbar":i),n&&c&&c!=="unknown"?bn(c):""].filter(Boolean).join(" · "));let h="";if(n&&!Number.isNaN(o.getTime())){let C=Math.max(0,Math.round((o.getTime()-Date.now())/60000)),L=new Intl.DateTimeFormat(this.data.locale?.language||navigator.language,{hour:"2-digit",minute:"2-digit"}).format(o);h=`${C>=60?`${Math.floor(C/60)}h ${C%60}m`:`${C} min`} left · done at ${L}`}else if(i==="finished")h="Bereit zum Ausräumen";else if(!n&&!l&&i!=="unavailable")h="Turn on Remote Start on the dishwasher to start it from here";k(e.detail,h),e.detail.hidden=!h;for(let[C,L,F]of[[e.salt,["salt_nearly_empty","salt_lack","program_blocked_salt_lack"],"Salt"],[e.rinseAid,["rinse_aid_nearly_empty","rinse_aid_lack"],"Rinse aid"]]){let P=L.some((T)=>["present","confirmed"].includes(this.e("sensor",T)?.state??""))?`${F} needs refilling`:"";k(C,P),C.hidden=!P}let p=Number.isNaN(s)?0:s;e.ring.style.setProperty("--p",String(p)),e.ring.classList.toggle("show-percent",n&&!Number.isNaN(s)),e.ring.hidden=!n&&i!=="finished",k(e.percent,`${Math.round(p)}%`),e.ring.setAttribute("aria-label",n?`${Math.round(p)}% done`:fn[i]??i),k(e.door,d==="open"?"Tür offen":d==="locked"?"Locked":d==="closed"?"Tür zu":""),e.door.hidden=!e.door.textContent,e.door.classList.toggle("warn",d==="open");let g=this.e("select","selected_program"),u=g?.attributes.options??[],m=u.join("|");if(e.programs.dataset.sig!==m)e.programs.dataset.sig=m,e.programs.replaceChildren(...u.map((C)=>{let L=r("button","program",bn(C));return L.type="button",L.dataset.option=C,L.setAttribute("role","radio"),L.addEventListener("click",()=>void this.call("select","select_option",{entity_id:this.eid("select","selected_program"),option:C})),L}));let f=n&&c&&c!=="unknown"?c:g?.state;for(let C of e.programs.querySelectorAll(".program")){let L=C.dataset.option===f;C.classList.toggle("selected",L),C.setAttribute("aria-checked",String(L)),C.disabled=n||this.busy||!t}e.programs.hidden=!u.length;for(let{key:C,button:L}of this.optionButtons){let F=this.e("switch",C);L.hidden=!F;let I=F?.state==="on";L.classList.toggle("selected",I),L.setAttribute("aria-pressed",String(I)),L.disabled=n||this.busy||!t||!F||F.state==="unavailable"}let y=e.start,v=n?i==="pause"?"Paused":"Running":"Start";U(y,v,()=>[H(n?"mdi:progress-clock":"mdi:play"),r("span","",v)]),y.disabled=n||this.busy||!t||!l||d==="open"||i==="unavailable";let x=Date.now()-this.confirmStop<ii,b=e.stop,S=x?"Tap to stop":"Stop";U(b,S,()=>[H("mdi:stop"),r("span","",S)]),b.classList.toggle("confirm",x),b.disabled=!n||this.busy||!t}}var vn=`:host {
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

`;var nr={running:"Druckt",pause:"Paused",finish:"Finished",failed:"Failed",idle:"Ruht",prepare:"Preparing",slicing:"Slicing",init:"Starting",offline:"Offline",unknown:"Unknown"},ar=new Set(["running","pause","prepare","slicing","init"]),ni=4000,rr=1e4;function ai(e){return e.replace(/_/g," ").replace(/^./,(t)=>t.toUpperCase())}function sr(e){return e&&/^#[0-9a-f]{6}/i.test(e)&&!/^#[0-9a-f]{6}00$/i.test(e)?e.slice(0,7):""}class Qe extends HTMLElement{root=this.attachShadow({mode:"open"});config={prefix:""};data;nodes={};busy=!1;confirmStop=0;confirmTimer;cameraTimer;showModel=!1;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.prefix)throw Error('Set the printer entity prefix, e.g. "p1s_01p00a3b0800406".');this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update(),this.cameraTimer=setInterval(()=>this.refreshCamera(),rr)}disconnectedCallback(){if(this.confirmTimer)clearTimeout(this.confirmTimer);if(this.cameraTimer)clearInterval(this.cameraTimer)}getCardSize(){return 5}getGridOptions(){return{columns:12,rows:4,min_columns:6,min_rows:3}}eid(e,t){return`${e}.${this.config.prefix}_${t}`}e(e,t){return this.data?.states[this.eid(e,t)]}st(e){return this.e("sensor",e)?.state}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.prefix)return;let e=r("style");e.textContent=vn+Y;let t=r("article","printer light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2"),this.nodes.status=r("p","status"),this.nodes.detail=r("p","detail"),n.append(this.nodes.name,this.nodes.status,this.nodes.detail),this.nodes.chip=r("span","chip");let a=r("img","product");a.alt="",re(a,Q("printer.webp")),i.append(n,this.nodes.chip,a);let s=r("button","stage");s.type="button",s.addEventListener("click",()=>{this.showModel=!this.showModel,this.update()}),this.nodes.stage=s,this.nodes.view=r("img","view"),this.nodes.view.alt="",this.nodes.badge=r("span","badge"),s.append(this.nodes.view,this.nodes.badge);let o=r("div","progress"),d=r("div","bar");this.nodes.fill=r("div","fill"),d.append(this.nodes.fill);let l=r("div","meta");this.nodes.pct=r("span","pct"),this.nodes.layers=r("span","layers"),l.append(this.nodes.pct,this.nodes.layers),o.append(l,d),this.nodes.progress=o;let c=r("div","temps");for(let[m,f,y]of[["nozzle","Nozzle","mdi:printer-3d-nozzle-heat-outline"],["bed","Bed","mdi:radiator"]]){let v=r("div","temp"),x=r("span","temp-label");x.append(H(y),r("span","",f)),this.nodes[`${m}Value`]=r("span","temp-value"),this.nodes[`${m}Target`]=r("span","temp-target");let b=r("span","temp-reading");b.append(this.nodes[`${m}Value`],this.nodes[`${m}Target`]),v.append(x,b),c.append(v)}this.nodes.ams=r("div","ams"),this.nodes.ams.setAttribute("aria-label","Filament");let h=r("div","actions"),p=(m,f,y,v)=>{let x=r("button",`round ${m}`);x.type="button",x.setAttribute("aria-label",y),x.title=y,x.append(H(f)),x.addEventListener("click",v);let b=r("div","action");return b.append(x,r("span","action-label",y)),h.append(b),x};this.nodes.light=p("light-btn","mdi:lightbulb-outline","Light",()=>{let m=this.e("light","chamber_light")?.state==="on";this.call("light",m?"turn_off":"turn_on",{entity_id:this.eid("light","chamber_light")})}),this.nodes.camera=p("camera-btn","mdi:cctv","Kamera",()=>q(this,this.eid("camera","camera"))),this.nodes.pause=p("pause-btn","mdi:pause","Pause",()=>{let m=this.st("print_status")==="pause";this.call("button","press",{entity_id:this.eid("button",m?"resume_printing":"pause_printing")})}),this.nodes.stop=p("stop-btn","mdi:stop","Stop",()=>void this.stop()),this.nodes.error=r("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0;let g=r("div","body"),u=r("div","side");u.append(o,c,this.nodes.ams),g.append(s,u),t.append(i,g,h,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,i){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService(e,t,i)}catch(n){let a=`The printer didn't respond: ${n?.message||"nochmal versuchen"}`;this.setError(a),ae(this,a)}finally{this.busy=!1,this.update()}}stop(){if(Date.now()-this.confirmStop>ni){if(this.confirmStop=Date.now(),this.confirmTimer)clearTimeout(this.confirmTimer);this.confirmTimer=setTimeout(()=>{this.confirmStop=0,this.update()},ni),this.update();return}return this.confirmStop=0,this.call("button","press",{entity_id:this.eid("button","stop_printing")})}setError(e){if(!this.nodes.error)return;k(this.nodes.error,e),this.nodes.error.hidden=!e}refreshCamera(){let e=this.nodes.view;if(!e||e.dataset.kind!=="camera"||document.hidden)return;let t=this.e("camera","camera")?.attributes.entity_picture;if(t)e.src=`${t}${t.includes("?")?"&":"?"}t=${Date.now()}`}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=O(this.data),i=this.st("print_status")??"unavailable",n=this.e("binary_sensor","online")?.state!=="off"&&i!=="offline"&&i!=="unavailable",a=ar.has(i),s=this.st("current_stage")??"idle",o=this.st("task_name"),d=!!o&&!["unknown","unavailable",""].includes(o),l=Math.max(0,Math.min(100,Number(this.st("print_progress"))||0)),c=Number(this.st("current_layer")),h=Number(this.st("total_layer_count")),p=new Date(this.st("end_time")??""),g=Number(this.st("remaining_time")),u=this.data.locale?.language||navigator.language;e.card.dataset.state=i,k(e.name,this.config.name||this.st("printer_name")||"Printer");let m=nr[i]??ai(i);k(e.status,[n?m:"Offline",d&&i!=="idle"?o:""].filter(Boolean).join(" · "));let f="";if(a&&i!=="pause"){let D=Number.isFinite(g)?Math.round(g*60):NaN,B=!Number.isNaN(p.getTime())?new Intl.DateTimeFormat(u,{hour:"2-digit",minute:"2-digit"}).format(p):"";if(i==="running"&&Number.isFinite(D)&&D>0)f=`${D>=60?`${Math.floor(D/60)}h ${D%60}m`:`${D} min`} left${B?` · done at ${B}`:""}`;else if(s!=="idle")f=ai(s)}else if(i==="pause")f=s.startsWith("paused_")?ai(s.replace(/^paused_/,"")):"Paused";else if(i==="finish"&&!Number.isNaN(p.getTime()))f=`Finished at ${new Intl.DateTimeFormat(u,{hour:"2-digit",minute:"2-digit"}).format(p)}`;else if(i==="finish")f="Ready for the next print";else if(n)f="Ready to print";k(e.detail,f),e.detail.hidden=!f;let y=this.e("binary_sensor","hms_errors")?.state==="on"||this.e("binary_sensor","print_error")?.state==="on";k(e.chip,y?"Needs attention":n?"":"Offline"),e.chip.hidden=!e.chip.textContent,e.chip.classList.toggle("warn",y);let v=this.e("camera","camera"),x=this.e("image","cover_image"),b=a&&!!v&&v.state!=="unavailable"&&!this.showModel,S=d?x?.attributes.entity_picture:void 0,C=b?v?.attributes.entity_picture:S,L=e.view,F=b?"camera":"model";if(C){if(L.dataset.kind!==F||F==="model"&&L.dataset.src!==C)L.dataset.kind=F,L.dataset.src=C,L.src=F==="camera"?`${C}${C.includes("?")?"&":"?"}t=${Date.now()}`:C}else L.removeAttribute("src"),delete L.dataset.kind,delete L.dataset.src;L.hidden=!C,e.stage.classList.toggle("camera",b),e.stage.hidden=!C,k(e.badge,b?"Live":C&&a?"Model":""),e.badge.hidden=!e.badge.textContent,e.stage.setAttribute("aria-label",b?"Camera. Tap to show the model":"Model preview"),e.stage.disabled=!a;let I=a||i==="finish";e.progress.hidden=!I,e.fill.style.width=`${i==="finish"?100:l}%`,k(e.pct,`${Math.round(i==="finish"?100:l)}%`),k(e.layers,Number.isFinite(c)&&Number.isFinite(h)&&h>0?`Layer ${c} of ${h}`:"");for(let D of["nozzle","bed"]){let B=Number(this.st(`${D}_temperature`)),R=Number(this.st(`${D}_target_temperature`));k(e[`${D}Value`],Number.isFinite(B)?`${Math.round(B)}°`:"–"),k(e[`${D}Target`],Number.isFinite(R)&&R>0?`→ ${Math.round(R)}°`:""),e[`${D}Value`].parentElement.parentElement.classList.toggle("heating",Number.isFinite(R)&&R>0)}let P=[1,2,3,4].map((D)=>this.e("sensor",`ams_1_tray_${D}`)).filter(Boolean),T=this.e("sensor","externalspool_external_spool"),z=P.length?P:T?[T]:[],W=z.map((D)=>`${D.state}|${D.attributes.color}|${D.attributes.active}|${D.attributes.remain}`).join(";");if(e.ams.dataset.sig!==W)e.ams.dataset.sig=W,e.ams.replaceChildren(...z.map((D,B)=>{let R=D.attributes,X=R.empty===!0||D.state==="Empty",j=r("div",`slot${X?" empty":""}${R.active?" active":""}`),ee=r("span","swatch"),pe=sr(R.color);if(pe)ee.style.setProperty("--c",pe);let ue=X?"Empty":String(R.name||D.state).replace(/^Bambu\s+/,""),de=Number(R.remain);return j.append(ee,r("span","slot-name",ue),r("span","slot-meta",X?`Slot ${R.slot??B+1}`:de>=0?`${de}%`:String(R.type||""))),j.title=X?`Slot ${R.slot??B+1}: empty`:`${R.name||D.state}${de>=0?`, ${de}% left`:""}`,j}));e.ams.hidden=!z.length;let E=this.e("light","chamber_light");e.light.parentElement.hidden=!E,e.light.classList.toggle("lit",E?.state==="on"),e.light.setAttribute("aria-pressed",String(E?.state==="on")),e.light.disabled=!t||this.busy||!E||E.state==="unavailable",e.camera.parentElement.hidden=!v;let _=!!this.e("button","pause_printing")||!!this.e("button","resume_printing");e.pause.parentElement.hidden=!_||!a;let N=i==="pause";U(e.pause,String(N),()=>[H(N?"mdi:play":"mdi:pause")]),k(e.pause.parentElement.querySelector(".action-label"),N?"Resume":"Pause"),e.pause.disabled=!t||this.busy;let M=Date.now()-this.confirmStop<ni;e.stop.parentElement.hidden=!this.e("button","stop_printing")||!a,e.stop.classList.toggle("confirm",M),k(e.stop.parentElement.querySelector(".action-label"),M?"Tap again":"Stop"),e.stop.disabled=!t||this.busy}}function yn(e,t){let i=Number(t);if(t===void 0||t===""||!Number.isFinite(i))return"–";if(e==="ping")return i>=60000?"–":String(Math.round(i));return i>=100?String(Math.round(i)):i.toFixed(1)}var wn=`:host {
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
`;var dr=300000,lr=14;function cr(e){let t=Math.round(e/60000);if(t<60)return`${t} min ago`;let i=Math.round(t/60);if(i<48)return`${i}h ago`;return`${Math.round(i/24)} days ago`}class et extends HTMLElement{root=this.attachShadow({mode:"open"});config={};data;nodes={};rows=[];tick;testing=0;busy=!1;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){this.config={...e},this.nodes={},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update(),this.tick=setInterval(()=>this.update(),60000)}disconnectedCallback(){if(this.tick)clearInterval(this.tick)}getCardSize(){return 4}getGridOptions(){return{columns:6,rows:4,min_columns:4,min_rows:3}}s(e){return e?this.data?.states[e]:void 0}pingBase(){return this.config.ping?.replace(/^binary_sensor\./,"")??""}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card)return;let e=r("style");e.textContent=wn+Y;let t=r("article","network light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2");let a=r("button","status");a.type="button",a.addEventListener("click",()=>q(this,this.config.ping??"")),this.nodes.dot=r("span","dot"),this.nodes.statusText=r("span"),a.append(this.nodes.dot,this.nodes.statusText),this.nodes.status=a,n.append(this.nodes.name,a);let s=r("span","glyph");s.append(H("mdi:router-wireless")),i.append(n,s);let o=r("section","speed"),d=r("div","speeds");for(let[f,y,v,x]of[["download","Download","mdi:arrow-down","Mb/s"],["upload","Upload","mdi:arrow-up","Mb/s"],["ping","Ping","mdi:timer-outline","ms"]]){let b=r("button","reading");b.type="button",b.addEventListener("click",()=>q(this,`sensor.${this.config.speedtest}_${f}`));let S=r("span","reading-label");S.append(H(v),r("span","",y)),this.nodes[`${f}Value`]=r("span","reading-value");let C=r("span","reading-line");C.append(this.nodes[`${f}Value`],r("span","reading-unit",x)),b.append(S,C),d.append(b)}let l=r("div","caption-row");this.nodes.speedWhen=r("span","caption"),this.nodes.run=r("button","link"),this.nodes.run.type="button",this.nodes.run.textContent="Run test",this.nodes.run.addEventListener("click",()=>void this.runTest()),l.append(this.nodes.speedWhen,this.nodes.run),o.append(d,l),this.nodes.speed=o;let c=r("section","dns"),h=r("span","dns-icon");h.append(H("mdi:shield-check-outline"));let p=r("div","dns-text");this.nodes.dnsTitle=r("span","dns-title"),this.nodes.dnsSub=r("span","dns-sub"),p.append(this.nodes.dnsTitle,this.nodes.dnsSub),this.nodes.pause=r("button","pill"),this.nodes.pause.type="button",this.nodes.pause.textContent="Pause 5 min",this.nodes.pause.addEventListener("click",()=>void this.call("button","press",{entity_id:`button.${this.config.dns}_disable_ad_blocking_for_5_minutes`})),this.nodes.toggle=r("button","toggle"),this.nodes.toggle.type="button",this.nodes.toggle.setAttribute("role","switch"),this.nodes.toggle.setAttribute("aria-label","Ad blocking"),this.nodes.toggle.append(r("span","knob")),this.nodes.toggle.addEventListener("click",()=>{let f=this.s(`switch.${this.config.dns}_enable_ad_blocking`)?.state==="on";this.call("switch",f?"turn_off":"turn_on",{entity_id:`switch.${this.config.dns}_enable_ad_blocking`})}),c.append(h,p,this.nodes.pause,this.nodes.toggle),this.nodes.dns=c;let g=r("section","tailscale"),u=r("div","section-head");u.append(r("span","","Tailscale")),this.nodes.tsSummary=r("span","muted"),u.append(this.nodes.tsSummary);let m=r("ul","devices");this.rows=(this.config.devices??[]).map((f)=>{let y=r("li","device"),v=r("span","device-icon");v.append(H(f.icon||"mdi:devices"));let x=r("span","device-text"),b=r("span","device-sub");x.append(r("span","device-name",f.name||f.prefix),b);let S=r("span","dot");return y.append(v,x,S),m.append(y),{device:f,row:y,sub:b,dot:S}}),g.append(u,m),this.nodes.tailscale=g,t.append(i,o,c,g),this.root.replaceChildren(e,t),this.applyAppearance()}async call(e,t,i){if(this.busy||!this.data)return;this.busy=!0,this.update();try{await this.data.callService(e,t,i)}catch{}finally{this.busy=!1,this.update()}}async runTest(){if(!this.data||this.testing)return;this.testing=Date.now(),this.update();try{await this.data.callService("homeassistant","update_entity",{entity_id:`sensor.${this.config.speedtest}_download`})}catch{}setTimeout(()=>{this.testing=0,this.update()},60000)}update(){if(!this.nodes.card||!this.data)return;let e=this.nodes,t=this.data.locale?.language||navigator.language;k(e.name,this.config.name||"Netzwerk");let i=this.s(this.config.ping),n=this.pingBase(),a=Number(this.s(`sensor.${n}_round_trip_time_average`)?.state),s=Number(this.s(`sensor.${n}_packet_loss`)?.state),o=i?.state==="on",d=!!i&&!["unavailable","unknown"].includes(i.state);e.status.hidden=!i,e.card.dataset.internet=d?o?"up":"down":"unknown",k(e.statusText,!d?"Checking…":o?["Online",Number.isFinite(a)?`${Math.round(a)} ms`:"",Number.isFinite(s)&&s>0?`${Math.round(s)}% loss`:""].filter(Boolean).join(" · "):"Internet down");let l=this.config.speedtest,c=this.s(l?`sensor.${l}_download`:void 0);e.speed.hidden=!c;let h=0;for(let f of["download","upload","ping"]){let y=this.s(`sensor.${l}_${f}`);k(e[`${f}Value`],yn(f,y?.state));let v=new Date(y?.last_changed??"").getTime();if(Number.isFinite(v))h=Math.max(h,v)}if(this.testing&&h>this.testing)this.testing=0;k(e.run,this.testing?"Testing…":"Run test"),e.run.disabled=!!this.testing,k(e.speedWhen,h?`Speed test · ${new Intl.DateTimeFormat(t,{hour:"2-digit",minute:"2-digit"}).format(new Date(h))}`:"Speed test · waiting for the first run");let p=this.config.dns,g=this.s(p?`switch.${p}_enable_ad_blocking`:void 0);if(e.dns.hidden=!g,g){let f=g.state==="on",y=Number(this.s(`sensor.${p}_total_queries`)?.state),v=Number(this.s(`sensor.${p}_blocked_queries`)?.state),x=new Intl.NumberFormat(t);k(e.dnsTitle,f?"Ad blocking on":g.state==="off"?"Ad blocking paused":"Ad blocking"),k(e.dnsSub,Number.isFinite(v)&&Number.isFinite(y)&&y>0?`${x.format(v)} blocked in 24h · ${Math.round(v/y*100)}%`:"Technitium"),e.dns.classList.toggle("off",!f),e.toggle.classList.toggle("on",f),e.toggle.setAttribute("aria-checked",String(f)),e.toggle.disabled=this.busy||g.state==="unavailable",e.pause.hidden=!f||!this.s(`button.${p}_disable_ad_blocking_for_5_minutes`),e.pause.disabled=this.busy}let u=0,m=0;for(let f of this.rows){let y=this.s(`sensor.${f.device.prefix}_last_seen`);if(f.row.hidden=!y,!y)continue;m++;let v=new Date(y.state).getTime(),x=!Number.isFinite(v),b=!x&&Date.now()-v<dr;if(b)u++;let S=new Date(this.s(`sensor.${f.device.prefix}_expires`)?.state??"").getTime(),C=this.s(`binary_sensor.${f.device.prefix}_key_expiry_disabled`)?.state==="on",L=Number.isFinite(S)?Math.ceil((S-Date.now())/86400000):NaN,F=this.s(`binary_sensor.${f.device.prefix}_client`)?.state==="on",I=x?"Nicht verfügbar":b?f.device.role||"Online":`Last seen ${cr(Date.now()-v)}`,P=!1;if(!C&&Number.isFinite(L)&&L<=0)I="Key expired",P=!0;else if(!C&&Number.isFinite(L)&&L<=lr)I+=` · key expires in ${L} day${L===1?"":"s"}`,P=!0;else if(F&&b)I="Update available";k(f.sub,I),f.row.classList.toggle("on",b),f.row.classList.toggle("warn",P),f.dot.title=b?"Online":"Offline"}e.tailscale.hidden=!m,k(e.tsSummary,m?`${u} of ${m} online`:"")}}var pr=[["heat","Heizen","mdi:fire"],["cool","Kühlen","mdi:snowflake"],["auto","Auto","mdi:thermostat-auto"]],vt=(e)=>!!e&&e!=="unknown"&&e!=="unavailable",se=(e)=>e!==null&&e!==void 0&&e!==""&&Number.isFinite(Number(e))?Number(e):void 0;function _n(e,t){let i=Array.isArray(e?.attributes.hvac_modes)?e.attributes.hvac_modes:[];if(t==="auto")return i.includes("auto")?"auto":i.includes("heat_cool")?"heat_cool":void 0;return i.includes(t)?t:void 0}function hr(e){return e==="heat_cool"?"auto":e}function tt(e){return e===void 0?"—":`${Math.round(e*10)/10}°`.replace(".",",")}function xn(e,t,i){let n=se(e?.attributes.target_temp_step),a=n&&n>0?n:0.5,s=se(e?.attributes.min_temp)??7,o=se(e?.attributes.max_temp)??35;return Math.min(o,Math.max(s,Math.round((t+i*a)/a)*a))}function yt(e){if(!vt(e?.state))return"Nicht verfügbar";if(e.state==="off")return"Aus";let t=e.attributes.hvac_action,i=se(e.attributes.temperature),n=t==="heating"?"Heizt":t==="cooling"?"Kühlt":t==="idle"?"Ruht":t==="drying"?"Trocknet":t==="fan"?"Lüfter":{heat:"Heizen",cool:"Kühlen",auto:"Auto",heat_cool:"Auto",dry:"Trocknen",fan_only:"Lüfter"}[e.state]||e.state;return i!==void 0&&t!=="idle"?`${n} auf ${tt(i)}`:n}function gr(e){let t=se(e?.attributes.temperature),i=se(e?.attributes.target_temp_low),n=se(e?.attributes.target_temp_high);if(i!==void 0&&n!==void 0&&(e?.state==="heat_cool"||t===void 0))return{target_temp_low:i,target_temp_high:n};if(t!==void 0)return{temperature:t}}function kn(e,t){if(!e)return!1;return"temperature"in t?"temperature"in e&&e.temperature===t.temperature:("target_temp_low"in e)&&e.target_temp_low===t.target_temp_low&&e.target_temp_high===t.target_temp_high}class ri{hass;refresh;error;edits=new Map;lastMode=new Map;constructor(e,t,i){this.hass=e;this.refresh=t;this.error=i}target(e){let t=this.hass()?.states[e],i=gr(t),n=this.edits.get(e);if(n&&n.mode===t?.state&&Date.now()<n.until){if(n.timer!==void 0||!kn(i,n.value))return n.value;this.edits.delete(e)}return i}nudge(e,t,i){let n=this.hass()?.states[e];if(!n||!O(this.hass())||!vt(n.state)||n.state==="off")return;let a=this.target(e),s;if(a&&"temperature"in a&&t==="temperature")s={temperature:xn(n,a.temperature,i)};else if(a&&"target_temp_low"in a&&t!=="temperature"){let d=xn(n,a[t],i);s=t==="target_temp_low"?{...a,target_temp_low:Math.min(d,a.target_temp_high)}:{...a,target_temp_high:Math.max(d,a.target_temp_low)}}else return;if(kn(a,s))return;this.cancel(e);let o={mode:n.state,value:s,until:Date.now()+5000};this.edits.set(e,o),o.timer=setTimeout(()=>{if(o.timer=void 0,o.until=Date.now()+5000,this.hass()?.states[e]?.state!==o.mode){this.edits.delete(e);return}this.call(e,"set_temperature",o.value,o)},700),this.refresh()}powerAction(e){if(!e||!vt(e.state))return;let t=e.attributes.hvac_modes||[],i=se(e.attributes.supported_features);if(e.state==="off"){if(i===void 0||i&256)return{service:"turn_on"};let n=this.lastMode.get(e.entity_id),a=n&&t.includes(n)?n:t.find((s)=>s!=="off");if(a)return{service:"set_hvac_mode",data:{hvac_mode:a}}}else{if(this.lastMode.set(e.entity_id,e.state),i===void 0||i&128)return{service:"turn_off"};if(t.includes("off"))return{service:"set_hvac_mode",data:{hvac_mode:"off"}}}}power(e){let t=this.powerAction(this.hass()?.states[e]);if(t)this.cancel(e),this.call(e,t.service,t.data)}mode(e,t){let i=_n(this.hass()?.states[e],t);if(i)this.cancel(e),this.call(e,"set_hvac_mode",{hvac_mode:i})}cancel(e){clearTimeout(this.edits.get(e)?.timer),this.edits.delete(e)}async call(e,t,i={},n){let a=this.hass();if(!a||!O(a)){if(n&&this.edits.get(e)===n)this.cancel(e);return}try{await a.callService("climate",t,{entity_id:e,...i})}catch{if(n&&this.edits.get(e)===n)this.cancel(e);this.error("Das Thermostat hat nicht reagiert. Bitte nochmal versuchen.")}this.refresh()}}class si{controls;element=r("section","climate-section");tiles=[];constructor(e,t,i){this.controls=t;let n=r("div","section-heading");n.append(r("h2","",i.title));let a=r("div","lights-grid climate-grid");this.element.append(n,a);for(let s of e){let{entity:o,name:d}=s,l=r("article","light-tile climate-tile");l.dataset.entity=o,l.dataset.name=d,l.classList.toggle("left-out",i.hidden.has(o));let c=r("div","tile-top"),h=V(`${d} einschalten`,s.icon||"mdi:radiator",()=>t.power(o),"power-toggle"),p=r("div","device-state");c.append(h,p);let g=r("button","device-name",d);g.addEventListener("click",()=>q(this.element,o));let u=i.roomName(s.room),m=r("div","climate-now"),f=r("div","climate-modes");f.setAttribute("role","group"),f.setAttribute("aria-label",`${d} Modus`);let y=pr.map(([x,b,S])=>{let C=V(b,S,()=>t.mode(o,x),"climate-mode");return f.append(C),{mode:x,button:C}}),v=[this.stepper(s,"temperature","temperature"),this.stepper(s,"target_temp_low","Heizziel","Heizen auf"),this.stepper(s,"target_temp_high","Kühlziel","Kühlen auf")];if(l.append(c,g),u)l.append(r("div","climate-room",u));l.append(m,f,...v.map((x)=>x.element)),a.append(l),this.tiles.push({config:s,element:l,toggle:h,state:p,now:m,modes:y,targets:v})}}stepper(e,t,i,n){let a=r("div","climate-target"),s=V(`${e.name} ${i} senken`,"mdi:minus",()=>this.controls.nudge(e.entity,t,-1),"climate-step"),o=V(`${e.name} ${i} erhöhen`,"mdi:plus",()=>this.controls.nudge(e.entity,t,1),"climate-step"),d=r("div","climate-target-readout");if(n)d.append(r("span","climate-target-label",n));let l=r("span","climate-target-value");return l.setAttribute("aria-live","polite"),d.append(l),a.append(s,d,o),{field:t,element:a,value:l,down:s,up:o}}set data(e){for(let t of this.tiles){let i=e.states[t.config.entity],n=O(e)&&vt(i?.state),a=n&&i?.state!=="off",s=hr(i?.state);t.element.classList.toggle("on",a);for(let l of["heat","cool","auto"])t.element.classList.toggle(`mode-${l}`,a&&s===l);k(t.state,yt(i));let o=se(i?.attributes.current_temperature);k(t.now,o===void 0?"":`${tt(o)} jetzt`+ur(e,t.config)),t.now.hidden=o===void 0,t.toggle.disabled=!n||!this.controls.powerAction(i),t.toggle.setAttribute("aria-pressed",String(a)),t.toggle.setAttribute("aria-label",`${t.config.name} ${a?"aus":"ein"}schalten`),t.toggle.title=t.toggle.getAttribute("aria-label");for(let l of t.modes){l.button.hidden=!_n(i,l.mode);let c=a&&s===l.mode;l.button.classList.toggle("selected",c),l.button.setAttribute("aria-pressed",String(c)),l.button.disabled=!n}t.modes[0].button.parentElement.hidden=t.modes.every((l)=>l.button.hidden);let d=this.controls.target(t.config.entity);for(let l of t.targets){let c=d?.[l.field];k(l.value,tt(c)),l.element.hidden=c===void 0,l.down.disabled=l.up.disabled=!a||c===void 0}}}}function Cn(e,t,i,n){let a=i?.[t],s=a?se(e?.states[a]?.state):void 0;if(s!==void 0)return s;for(let o of n||[])if(o.room===t){let d=se(e?.states[o.entity]?.attributes.current_temperature);if(d!==void 0)return d}return}function ur(e,t){let n=(Array.isArray(t.valve)?t.valve:t.valve?[t.valve]:[]).map((o)=>se(e.states[o]?.state)).filter((o)=>o!==void 0),a="";if(n.length)a+=` · Ventil ${Math.round(n.reduce((o,d)=>o+d,0)/n.length)} %`;let s=t.humidity?se(e.states[t.humidity]?.state):se(e.states[t.entity]?.attributes.current_humidity);if(s!==void 0)a+=` · ${Math.round(s)} % Luftf.`;return a}var En=`:host { display: block; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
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
.home.bd-sky .bd-sky-layer, .home.bd-stone .bd-stone-layer, .home.bd-coffee .bd-coffee-layer { opacity: 1; }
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
.rail, .dock, .media-card, .rooms-card, .light-tile, .glance, .empty-room, .weather-compact {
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
.rail::before, .dock::before, .media-card::before, .rooms-card::before, .light-tile::before, .glance::before, .empty-room::before, .weather-compact::before {
  content: ''; position: absolute; inset: 0; border-radius: inherit; padding: 1.6px; pointer-events: none; z-index: 3;
  background: conic-gradient(from calc(var(--ang, 315deg) - 90deg),
    var(--rim-low) 0deg, var(--rim) 62deg, var(--rim) 118deg, var(--rim-low) 175deg,
    transparent 215deg, var(--rim-low) 290deg, var(--rim-soft) 330deg, var(--rim-low) 360deg);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude;
}
.rail::after, .dock::after, .media-card::after, .rooms-card::after, .light-tile::after, .glance::after, .empty-room::after, .weather-compact::after {
  content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 0;
  background: radial-gradient(360px circle at var(--px, 20%) var(--py, -30%), var(--spec) 0%, transparent 60%), linear-gradient(180deg, var(--sheen) 0%, transparent 34%);
  mix-blend-mode: normal;
}
.rail > *, .dock > *, .media-card > *, .rooms-card > *, .light-tile > *, .glance > *, .empty-room > *, .weather-compact > * { position: relative; z-index: 1; }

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
.bento > .rooms-card { order: 2; }
.bento > .media-card { order: 3; } .bento > flatwhite-coffee-card { order: 4; } .bento > flatwhite-tv-card { order: 5; }
.bento > .lights-section { order: 6; }
.bento > flatwhite-dishwasher-card { order: 7; } .bento > flatwhite-tesla-card { order: 8; } .bento > flatwhite-vacuum-card { order: 9; }
.bento > flatwhite-camera-card { order: 10; grid-column: 1 / -1; }
.bento > flatwhite-energy-card { order: 10; grid-column: 1 / -1; }
.bento > flatwhite-door-card { order: 3; } .bento > flatwhite-boiler-card { order: 7; } .bento > flatwhite-appliances-card { order: 8; } .bento > flatwhite-controls-card { order: 9; }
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
.climate-grid { grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); }
.climate-tile { gap: 0; }
.climate-room, .climate-now { font-size: 12px; font-weight: 600; color: var(--muted); padding-top: 3px; font-variant-numeric: tabular-nums; }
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
@container (max-width: 1060px) {
  .bento > * { grid-column: span 6; }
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
`;class oi{host;panels=[];rects=new Map;light={x:0,y:0};target={x:0,y:0};raf=0;dirty=!0;pointerInside=!1;release;settle;scrolling=!1;canHover=matchMedia("(hover: hover) and (pointer: fine)").matches;still=matchMedia("(prefers-reduced-motion: reduce)").matches;constructor(e){this.host=e;let t=this.restPoint();this.light={...t},this.target={...t},e.addEventListener("pointermove",this.onMove,{passive:!0}),e.addEventListener("pointerleave",this.onLeave,{passive:!0}),e.addEventListener("click",this.onTap,{passive:!0}),document.addEventListener("scroll",this.onScroll,{passive:!0,capture:!0}),document.addEventListener("scrollend",this.onScrollEnd,{passive:!0,capture:!0}),window.addEventListener("resize",this.invalidate,{passive:!0})}destroy(){if(cancelAnimationFrame(this.raf),this.release)clearTimeout(this.release);if(this.settle)clearTimeout(this.settle);this.host.removeEventListener("pointermove",this.onMove),this.host.removeEventListener("pointerleave",this.onLeave),this.host.removeEventListener("click",this.onTap),document.removeEventListener("scroll",this.onScroll,{capture:!0}),document.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),window.removeEventListener("resize",this.invalidate)}setPanels(e){this.panels=e,this.invalidate()}rest(){if(this.release)return;if(this.canHover&&this.pointerInside)return;this.target=this.restPoint(),this.kick()}restPoint(){let e=new Date,t=Math.max(0,Math.min(1,(e.getHours()+e.getMinutes()/60-7)/13));return{x:innerWidth*(0.08+0.84*t),y:-innerHeight*(0.12+0.3*Math.sin(Math.PI*t))}}invalidate=()=>{this.dirty=!0,this.kick(!0)};onScroll=()=>{if(this.canHover){this.invalidate();return}if(!this.scrolling)this.scrolling=!0,cancelAnimationFrame(this.raf),this.raf=0,this.light={...this.target};if(this.settle)clearTimeout(this.settle);this.settle=setTimeout(this.onScrollEnd,150)};onScrollEnd=()=>{if(!this.scrolling)return;if(this.scrolling=!1,this.settle)clearTimeout(this.settle);this.settle=void 0,this.dirty=!0,this.kick()};onMove=(e)=>{if(e.pointerType==="mouse"&&this.canHover)this.pointerInside=!0,this.target={x:e.clientX,y:e.clientY-120},this.kick()};onLeave=()=>{this.pointerInside=!1,this.target=this.restPoint(),this.kick()};onTap=(e)=>{let t=e.pointerType;if(t?t==="mouse":this.canHover)return;if(!e.clientX&&!e.clientY)return;if(this.target={x:e.clientX,y:e.clientY-60},this.release)clearTimeout(this.release);this.release=setTimeout(()=>{this.release=void 0,this.target=this.restPoint(),this.kick()},1400),this.kick()};rect(e){let t=this.rects.get(e);if(!t||this.dirty){if(this.dirty)this.rects.clear(),this.dirty=!1;t=e.getBoundingClientRect(),this.rects.set(e,t)}return t}kick(e=!1){if(this.raf||this.scrolling)return;this.raf=requestAnimationFrame(()=>this.frame(e))}frame(e){this.raf=0;let t=this.still?1:0.16;this.light.x+=(this.target.x-this.light.x)*t,this.light.y+=(this.target.y-this.light.y)*t;for(let n of this.panels){if(!n.isConnected)continue;let a=this.rect(n);if(a.bottom<-200||a.top>innerHeight+200)continue;let s=a.left+a.width/2,o=a.top+a.height/2,d=s-this.light.x,l=o-this.light.y,c=Math.hypot(d,l)||1,h=n.style;h.setProperty("--px",`${(this.light.x-a.left).toFixed(1)}px`),h.setProperty("--py",`${(this.light.y-a.top).toFixed(1)}px`),h.setProperty("--ang",`${(Math.atan2(-l,-d)*180/Math.PI+90).toFixed(1)}deg`),h.setProperty("--sx",(d/c).toFixed(3)),h.setProperty("--sy",(l/c).toFixed(3))}if(Math.abs(this.target.x-this.light.x)+Math.abs(this.target.y-this.light.y)>0.6&&!e)this.kick()}}var Sn=`:host { display: block; height: 100%; container-type: inline-size; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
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
`;var br={sunny:["mdi:weather-sunny","mdi:weather-night","#ffb340"],"clear-night":["mdi:weather-night","mdi:weather-night","#b7c4ff"],partlycloudy:["mdi:weather-partly-cloudy","mdi:weather-night-partly-cloudy","#ffb340"],cloudy:["mdi:weather-cloudy","mdi:weather-cloudy","#9aa7b9"],fog:["mdi:weather-fog","mdi:weather-fog","#9aa7b9"],rainy:["mdi:weather-rainy","mdi:weather-rainy","#3d9bff"],pouring:["mdi:weather-pouring","mdi:weather-pouring","#2f7fe0"],lightning:["mdi:weather-lightning","mdi:weather-lightning","#ffcc00"],"lightning-rainy":["mdi:weather-lightning-rainy","mdi:weather-lightning-rainy","#ffcc00"],snowy:["mdi:weather-snowy","mdi:weather-snowy","#9fd4ff"],"snowy-rainy":["mdi:weather-snowy-rainy","mdi:weather-snowy-rainy","#9fd4ff"],hail:["mdi:weather-hail","mdi:weather-hail","#9fd4ff"],windy:["mdi:weather-windy","mdi:weather-windy","#7fd1c7"],"windy-variant":["mdi:weather-windy-variant","mdi:weather-windy-variant","#7fd1c7"],exceptional:["mdi:alert-circle-outline","mdi:alert-circle-outline","#ff6b5a"]},vr={sunny:"Sonnig","clear-night":"Klar",partlycloudy:"Teilweise bewölkt",cloudy:"Bewölkt",fog:"Nebel",rainy:"Regen",pouring:"Starkregen",lightning:"Gewitter","lightning-rainy":"Gewitter",snowy:"Schnee","snowy-rainy":"Schneeregen",hail:"Hagel",windy:"Windig","windy-variant":"Windig",exceptional:"Unwetter"};function Ln(e){let t=[[-5,[94,92,230]],[3,[90,200,250]],[10,[52,199,89]],[16,[255,214,10]],[22,[255,159,10]],[30,[255,69,58]]];if(e<=t[0][0])return`rgb(${t[0][1]})`;for(let i=1;i<t.length;i++){let[n,a]=t[i],[s,o]=t[i-1];if(e<=n){let d=(e-s)/(n-s);return`rgb(${o.map((l,c)=>Math.round(l+(a[c]-l)*d)).join(",")})`}}return`rgb(${t[t.length-1][1]})`}function yr(e){let t=e.getHours();return t<7||t>=19}class it extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};daily=[];hourly=[];fetchedFor="";fetchedAt=0;timer;hoursObserver;updateHourEdges=()=>{let e=this.nodes.hours,t=e.scrollWidth-e.clientWidth,n=getComputedStyle(e).direction==="rtl"?t+e.scrollLeft:e.scrollLeft,a=n>2,s=t-n>2;if(a||s)G(e,"data-more",a?s?"left right":"left":"right");else if(e.hasAttribute("data-more"))e.removeAttribute("data-more")};observeHours(){if(!this.isConnected||!this.nodes.hours||this.hoursObserver||typeof ResizeObserver>"u")return;this.hoursObserver=new ResizeObserver(this.updateHourEdges),this.hoursObserver.observe(this.nodes.hours)}static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.entity?.startsWith("weather."))throw Error("Bitte eine Wetter-Entität wählen.");this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){if(this.build(),this.observeHours(),this.update(),!this.timer)this.timer=setInterval(()=>{this.fetchedAt=0,this.update()},1800000)}disconnectedCallback(){if(this.hoursObserver?.disconnect(),this.hoursObserver=void 0,this.timer)clearInterval(this.timer);this.timer=void 0}getCardSize(){return 5}get entity(){return this.data?.states[this.config.entity]}get locale(){return this.data?.locale?.language||navigator.language}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.entity)return;let e=r("style");e.textContent=Sn+Y;let t=r("article","weather light");this.nodes.card=t;let i=r("button","now");i.type="button",i.setAttribute("aria-label","Wetterdetails öffnen"),i.addEventListener("click",()=>q(this,this.config.entity)),this.nodes.glyph=r("span","glyph");let n=r("div","reading");this.nodes.temp=r("span","temp"),this.nodes.cond=r("span","cond"),this.nodes.range=r("span","range"),n.append(this.nodes.temp,this.nodes.cond,this.nodes.range),i.append(this.nodes.glyph,n),this.nodes.facts=r("div","facts"),this.nodes.hours=r("div","hours"),this.nodes.hours.setAttribute("aria-label","Nächste Stunden"),this.nodes.hours.addEventListener("scroll",this.updateHourEdges,{passive:!0}),this.observeHours();let a=r("div","left");a.append(i,this.nodes.facts,this.nodes.hours),this.nodes.days=r("div","days"),this.nodes.days.setAttribute("aria-label","Nächste Tage"),t.append(a,this.nodes.days),this.root.replaceChildren(e,t),this.applyAppearance()}async fetchForecasts(){let e=this.entity;if(!e||!this.data?.callWS)return;let t=`${this.config.entity}|${e.last_changed??""}`;if(this.fetchedFor===t&&Date.now()-this.fetchedAt<1800000)return;this.fetchedFor=t,this.fetchedAt=Date.now();let i=async(n)=>{try{return(await this.data.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:n},target:{entity_id:this.config.entity},return_response:!0}))?.response?.[this.config.entity]?.forecast??[]}catch{return[]}};[this.daily,this.hourly]=await Promise.all([i("daily"),i("hourly")]),this.render()}update(){if(!this.nodes.card||!this.data)return;this.fetchForecasts(),this.render()}look(e="",t=new Date){let[i,n,a]=br[e]??["mdi:weather-cloudy","mdi:weather-cloudy","#9aa7b9"];return{glyph:yr(t)?n:i,tint:a}}render(){let e=this.nodes,t=this.entity;if(!e.card||!t)return;let i=t.attributes,n=i.temperature_unit||"°C",a=new Date,s=t.state,o=this.look(s,a);U(e.glyph,o.glyph,()=>[H(o.glyph)]),ge(e.glyph,"--tint",o.tint),k(e.temp,Number.isFinite(Number(i.temperature))?`${Math.round(Number(i.temperature))}°`:"–"),k(e.cond,vr[s]??s.replace(/-/g," "));let d=this.daily[0];k(e.range,d?`H ${Math.round(d.temperature??0)}°  L ${Math.round(d.templow??0)}°`:"");let l=JSON.stringify([i.wind_speed,i.wind_bearing,i.wind_speed_unit,i.humidity,i.uv_index]);U(e.facts,l,()=>{let C=[];if(Number.isFinite(Number(i.wind_speed))){let L=r("span","fact"),F=H("mdi:navigation");F.style.transform=`rotate(${(Number(i.wind_bearing)||0)+180}deg)`,L.append(F,r("span","",`${Math.round(Number(i.wind_speed))} ${i.wind_speed_unit||"km/h"}`)),L.title="Wind",C.push(L)}if(Number.isFinite(Number(i.humidity))){let L=r("span","fact");L.append(H("mdi:water-percent"),r("span","",`${Math.round(Number(i.humidity))}%`)),L.title="Luftfeuchte",C.push(L)}if(Number.isFinite(Number(i.uv_index))){let L=r("span","fact");L.append(H("mdi:sun-wireless-outline"),r("span","",`UV ${Math.round(Number(i.uv_index))}`)),L.title="UV-Index",C.push(L)}return C});let c=new Intl.DateTimeFormat(this.locale,{hour:"2-digit"}),h=this.hourly.filter((C)=>new Date(C.datetime).getTime()>a.getTime()-1800000).slice(0,10),p=JSON.stringify([this.locale,h.map((C)=>[C.datetime,this.look(C.condition,new Date(C.datetime)),C.precipitation,C.temperature])]),g=!1;if(U(e.hours,p,()=>(g=!0,h.map((C,L)=>{let F=new Date(C.datetime),I=r("div","hour"),P=this.look(C.condition,F),T=r("span","hglyph");T.style.setProperty("--tint",P.tint),T.append(H(P.glyph));let z=(C.precipitation??0)>=0.2?r("span","rain",`${(C.precipitation??0).toFixed(1)}`):r("span","rain","");return I.append(r("span","htime",L===0?"Jetzt":c.format(F)),T,z,r("span","htemp",`${Math.round(C.temperature??0)}°`)),I}))),e.hours.hidden=!h.length,g)this.updateHourEdges();let u=this.daily.slice(0,6),m=Math.min(...u.map((C)=>C.templow??C.temperature??0)),f=Math.max(...u.map((C)=>C.temperature??0)),y=Math.max(1,f-m),v=new Intl.DateTimeFormat(this.locale,{weekday:"short"}),x=Number(i.temperature),b=JSON.stringify([this.locale,Number.isFinite(x),u]);U(e.days,b,()=>u.map((C,L)=>{let F=new Date(C.datetime),I=r("div","day"),P=this.look(C.condition,new Date(F.setHours(12))),T=r("span","dglyph");T.style.setProperty("--tint",P.tint),T.append(H(P.glyph));let z=C.templow??C.temperature??0,W=C.temperature??0,E=r("span","bar"),_=r("span","fill");if(_.style.left=`${(z-m)/y*100}%`,_.style.right=`${100-(W-m)/y*100}%`,_.style.background=`linear-gradient(90deg, ${Ln(z)}, ${Ln(W)})`,E.append(_),L===0&&Number.isFinite(x))E.append(r("span","dot"));let N=(C.precipitation??0)>=0.5?`${Math.round(C.precipitation??0)} mm`:"";return I.append(r("span","dname",L===0?"Heute":v.format(new Date(C.datetime))),T,r("span","drain",N),r("span","dlow",`${Math.round(z)}°`),E,r("span","dhigh",`${Math.round(W)}°`)),I}));let S=e.days.querySelector(".dot");if(S)ge(S,"left",`${Math.max(0,Math.min(100,(x-m)/y*100))}%`),G(S,"title",`Jetzt ${Math.round(x)}°`);e.days.hidden=!u.length,G(e.card,"aria-label",`Weather: ${e.temp.textContent}${n.replace("°","")}, ${e.cond.textContent}`)}}var xt,wt,nt=new Set,di=!1;function Mn(e,t){if(!e.callWS)return;let i=e.connection||e.callWS;if(wt===i){if(xt===void 0&&!di)nt.add(t);return}wt=i,xt=void 0,di=!1,nt=new Set([t]),Ee=void 0,e.callWS({type:"energy/get_prefs"}).then((n)=>{if(wt!==i)return;xt=n,Ee=void 0;let a=[...nt];nt.clear();for(let s of a)s()},()=>{if(wt===i)di=!0,nt.clear()})}var wr=[[/living|lounge|salon|soggiorno|wohnzimmer|sitting/i,"mdi:sofa-outline"],[/kitchen|cucina|küche|keuken|cuisine/i,"mdi:countertop-outline"],[/dining|pranzo/i,"mdi:silverware-fork-knife"],[/bed|camera|schlaf|chambre|slaap/i,"mdi:bed-outline"],[/bath|shower|toilet|wc|bagno|bad\b/i,"mdi:shower"],[/hall|entr|corridor|ingresso|flur|landing|stairs/i,"mdi:door-open"],[/office|studio|study|desk|work/i,"mdi:desk"],[/garage|carport/i,"mdi:garage-variant"],[/garden|terrace|balcon|patio|yard|outdoor|giardino/i,"mdi:flower-outline"],[/kid|child|nursery|baby/i,"mdi:teddy-bear"],[/laundry|utility/i,"mdi:washing-machine"],[/closet|wardrobe|dressing/i,"mdi:wardrobe-outline"],[/gym/i,"mdi:dumbbell"],[/attic|basement|cellar|storage/i,"mdi:archive-outline"]],xr=[[/strip|led|tape/i,"mdi:led-strip-variant"],[/ceiling|pendant|chandelier/i,"mdi:ceiling-light-outline"],[/desk/i,"mdi:desk-lamp"],[/floor/i,"mdi:floor-lamp-outline"],[/lamp/i,"mdi:lamp-outline"],[/spot/i,"mdi:light-recessed"],[/wall|sconce/i,"mdi:wall-sconce-flat-outline"],[/bulb/i,"mdi:lightbulb-outline"]],Tn=(e,t,i)=>e.find(([n])=>n.test(t))?.[1]??i,Ee;function An(e,t=[],i){let n=[e.entities,e.devices,e.areas,e.floors,Object.keys(e.states).length],a=t.join("|");if(Ee&&Ee.exclude===a&&Ee.car===i?.device&&Ee.key.every((o,d)=>o===n[d]))return Ee.result;let s=kr(e,new Set(t),i);return Ee={key:n,exclude:a,car:i?.device,result:s},s}function kr(e,t,i){let n=e.entities||{},a=e.devices||{},s=e.areas||{},o=e.floors||{},d=Object.keys(e.states).filter((w)=>!t.has(w)),l=(w)=>{let A=n[w];return!A||!A.hidden&&!A.entity_category},c=(w)=>n[w]?.platform,h=(w)=>{let A=n[w]?.device_id;return A?a[A]:void 0},p=(w)=>{let A=n[w]?.area_id||h(w)?.area_id;return A&&s[A]&&!t.has(A)?A:void 0},g=(w)=>String(e.states[w]?.attributes.friendly_name||w.split(".")[1].replace(/_/g," ")),u=(w,A)=>{let K=g(w).trim(),Z=A?String(s[A]?.name||""):"";if(Z&&K.toLowerCase().startsWith(Z.toLowerCase())){let ie=K.slice(Z.length).replace(/^[\s\-–·:]+/,"");if(ie)return ie.charAt(0).toUpperCase()+ie.slice(1)}return K},m=(w,A,K)=>w.startsWith(A+".")&&w.endsWith(K)?w.slice(A.length+1,-K.length):void 0,f=(w,A,K=[],Z=()=>!0)=>{let ie=d.filter((Me)=>m(Me,w,A)!==void 0&&Z(Me));return ie.find((Me)=>K.includes(c(Me)||""))||ie[0]},y={},v={},x=(w,A)=>{let K=A&&p(A);if(K)v[w]=K};y.weather=d.find((w)=>w==="weather.forecast_home")||d.find((w)=>w.startsWith("weather."));let b=d.find((w)=>w.startsWith("vacuum.")&&l(w)),S=f("sensor","_print_status",["bambu_lab"]),C=new Set([b,S].map((w)=>w&&n[w]?.device_id).filter(Boolean)),L=new Set(d.filter((w)=>w.startsWith("camera.")&&!C.has(n[w]?.device_id)).map((w)=>n[w]?.device_id).filter(Boolean)),F=(w)=>c(w)==="tapo_control"||L.has(n[w]?.device_id),I=[];for(let w of d){if(!w.startsWith("light.")||!l(w)||F(w))continue;let A=e.states[w];if(Array.isArray(A.attributes.entity_id)||A.attributes.is_hue_group)continue;let K=p(w);if(!K)continue;let Z=u(w,K);I.push({entity:w,name:Z,room:K,icon:n[w]?.icon||A.attributes.icon||Tn(xr,Z,"mdi:lightbulb-outline")})}if(I.length)y.lights=I;let P=[];for(let w of d){if(!w.startsWith("media_player.")||!l(w)||F(w))continue;let A=p(w);if(!A)continue;P.push({entity:w,name:u(w,A),room:A})}if(P.length)y.media=P;let T=[];for(let w of d){if(!w.startsWith("climate.")||!l(w))continue;let A=p(w);if(!A)continue;{let K=n[w]?.device_id,Z=d.filter((ie)=>ie.startsWith("sensor.")&&p(ie)===A&&/heizen|valve|ventil/i.test(ie)&&String(e.states[ie]?.attributes.unit_of_measurement||"")==="%");T.push({entity:w,name:u(w,A),room:A,...Z.length?{valve:Z}:{}})}}if(T.length)y.climate=T;let z=new Set(T.map((w)=>n[w.entity]?.device_id).filter(Boolean)),W={},E=d.filter((w)=>w.startsWith("sensor.")&&l(w)&&e.states[w]?.attributes.device_class==="temperature"&&/°[CF]/.test(String(e.states[w]?.attributes.unit_of_measurement||""))).sort((w,A)=>Number(z.has(n[w]?.device_id))-Number(z.has(n[A]?.device_id)));for(let w of E){let A=p(w);if(A&&!W[A])W[A]=w}if(Object.keys(W).length)y.temperatures=W;y.tv=P.find((w)=>e.states[w.entity]?.attributes.device_class==="tv")?.entity;let _=d.filter((w)=>w.startsWith("switch.")&&c(w)==="lamarzocco"&&l(w)).sort((w,A)=>w.length-A.length)[0]||d.find((w)=>w.startsWith("switch.")&&/lmlm|coffee_machine|linea|micra/.test(w));if(_)y.coffee={entity:_},x("coffee",_);let N=(w)=>{let A=w?.name_by_user?.trim();if(A)return A;let K=w?.name?.trim(),Z=(Me)=>/^[A-HJ-NPR-Z0-9]{17}$/i.test(Me);if(K&&!Z(K))return K;let ie=w?.model?.trim();return ie&&!Z(ie)?ie:void 0},M=[],D=["tesla_fleet","teslemetry","tessie","tesla_custom"],B=d.filter((w)=>m(w,"sensor","_battery_range")!==void 0).sort((w,A)=>Number(D.includes(c(A)||""))-Number(D.includes(c(w)||"")));for(let w of B){let A=h(w),K=n[w]?.device_id;if(K&&M.some((Z)=>Z.device===K))continue;M.push({prefix:m(w,"sensor","_battery_range"),device:K,name:N(A)})}let R=new Map(Object.entries(dn).map(([w,[A,K]])=>[`${A}:${K}`,w])),X=new Map;for(let w of d){let A=n[w];if(A?.platform!=="stellantis_vehicles"||!A.translation_key)continue;let K=R.get(`${w.split(".")[0]}:${A.translation_key}`);if(!K)continue;let Z=A.device_id||"";if(!X.has(Z))X.set(Z,{});X.get(Z)[K]??=w}for(let[w,A]of X){if(!A.level&&!A.range)continue;let K=a[w];M.push({make:"stellantis",device:w||void 0,entities:A,name:N(K)})}let j=i?M.find((w)=>w.device===i.device):M[0];if(j){y.tesla={...j,...M.length>1?{vehicles:M}:{}};let w=j.entities?.level||j.entities?.range||(j.prefix?`sensor.${j.prefix}_battery_range`:void 0);x("tesla",w)}if(b)y.vacuum=b,x("vacuum",b);if(S){let w=h(S);y.printer={prefix:m(S,"sensor","_print_status"),name:w?.name_by_user||void 0},x("printer",S)}let pe=f("sensor","_operation_state",["home_connect"],(w)=>{let A=h(w);return/dish|geschirr|vaisselle|stoviglie|vaatwas|lavavajillas/i.test([w,g(w),A?.name,A?.name_by_user,A?.model].join(" "))});if(pe)y.dishwasher=pe,x("dishwasher",pe);let ue=d.find((w)=>w.startsWith("binary_sensor.")&&c(w)==="ping"&&/^binary_sensor\.\d/.test(w))||d.find((w)=>w.startsWith("binary_sensor.")&&c(w)==="ping"),de=f("sensor","_download",["speedtestdotnet"],(w)=>c(w)==="speedtestdotnet"||w.startsWith("sensor.speedtest")),Re=f("switch","_enable_ad_blocking",["technitiumdns"]);if(ue||de){let w=d.filter((A)=>c(A)==="tailscale"&&m(A,"binary_sensor","_client")!==void 0).map((A)=>{let K=h(A);return{prefix:m(A,"binary_sensor","_client"),name:K?.name_by_user||K?.name||void 0}});y.network={ping:ue,speedtest:de?m(de,"sensor","_download"):void 0,dns:Re?m(Re,"switch","_enable_ad_blocking"):void 0,devices:w.length?w:void 0},x("network",ue||de)}let me=en(e,t).filter((w)=>!C.has(n[w.entity]?.device_id));if(me.length)y.camera=me.length===1?me[0]:me,x("camera",me[0].entity);if(y.energy=an(xt),Object.keys(v).length)y.placement=v;let te=new Set([...I.map((w)=>w.room),...T.map((w)=>w.room),...P.map((w)=>w.room),...me.map((w)=>p(w.entity)).filter((w)=>!!w),...Object.values(v)]),ke=(w)=>{let A=w.floor_id&&o[w.floor_id];return A?Number(A.level??0):0},_e=Object.values(s).filter((w)=>te.has(w.area_id)).sort((w,A)=>ke(w)-ke(A)).map((w)=>({id:w.area_id,name:String(w.name),icon:w.icon||Tn(wr,String(w.name),"mdi:texture-box")}));if(_e.length)y.rooms=_e;return y}var kt={day:1,week:7,month:30};function oe(e){let t=new Date(e);return t.setHours(0,0,0,0),t.getTime()}function ne(e,t){let i=new Date(e);return i.setDate(i.getDate()+t),i.setHours(0,0,0,0),i.getTime()}function $n(e,[t,i]){return t<=i?e>=t&&e<i:e>=t||e<i}function zn(e,t){if(t.bands===!1)return"day";if($n(e,t.peak??[17,19]))return"peak";if($n(e,t.night??[23,8]))return"night";return"day"}function _t(e,t){let i=new Map;for(let o of e){let d=oe(o.start);if(!i.has(d))i.set(d,[]);i.get(d).push(o)}let a=[...i.entries()].filter(([,o])=>o.some((d)=>Number.isFinite(d.change)&&d.change>=0)).sort((o,d)=>d[0]-o[0])[0];if(a)return{day:a[0],complete:a[1].some((o)=>new Date(o.start).getHours()===23)};let s=[...t].reverse().find((o)=>Number.isFinite(o.change)&&o.change>=0);return s?{day:oe(s.start),complete:!0}:void 0}function Ct(e,t,i){let n=kt[e],a=ne(t,-i*n),s=Array.from({length:n},(o,d)=>ne(a,d-(n-1)));return{from:s[0],to:ne(a,1),days:s}}var Hn=()=>({night:0,day:0,peak:0});function li(e,t,i){let n=new Map(t.map((c)=>[c,{day:c,total:0,bands:Hn(),hasData:!1}]));for(let c of e){let h=n.get(oe(c.start));if(!h)continue;h.hasData=!0,h.total+=c.change,h.bands[i(new Date(c.start).getHours())]+=c.change}let a=t.map((c)=>n.get(c)),s=Hn(),o=0,d=0,l;for(let c of a){o+=c.total;for(let h of Object.keys(s))s[h]+=c.bands[h];if(c.hasData){if(d++,c.total>0&&(!l||c.total>l.total))l=c}}return{days:a,total:o,bands:s,average:d?o/d:0,peakDay:l?.day,daysWithData:d}}function Nn(e,t){if(!e.daysWithData||t.daysWithData<t.days.length/2||!t.average)return null;return Math.round((e.average/t.average-1)*100)}class ci{fetch;done=new Map;pending=new Map;errors=new Map;latest="";constructor(e){this.fetch=e}get(e,t){return this.done.get(`${e}-${t}`)}errorFor(e,t){return this.errors.get(`${e}-${t}`)}clear(){this.done.clear(),this.errors.clear()}async load(e,t,i=!1){let n=`${e}-${t}`;if(this.latest=n,!i&&this.done.has(n)||this.pending.has(n))return!1;let a=this.fetch(e,t).then((s)=>{this.done.set(n,s),this.errors.delete(n)}).catch((s)=>{this.errors.set(n,s?.message||"Energiestatistik konnte nicht gelesen werden.")}).finally(()=>this.pending.delete(n));return this.pending.set(n,a),await a,this.latest===n}}function Rn(e,t,i){let n=new Date(t);n.setDate(1),n.setHours(0,0,0,0);let a=n.getTime();if(a<i)return null;let s=new Date(n);s.setMonth(s.getMonth()-1);let o=s.getTime(),d=0;while(ne(a,d)<t)d++;let l=ne(o,d),c=(h,p)=>e.filter((g)=>{let u=oe(g.start);return u>=h&&u<=p}).reduce((g,u)=>g+u.change,0);return{month:c(a,t),last:o<i?null:c(o,l)}}class pi{element=r("section","energy-flow");nodes={};paths={};config={};hass;from=0;to=0;signature="";observer;visible=!1;listening=!1;visibility=()=>this.element.classList.toggle("flow-visible",this.visible&&!document.hidden);generation=0;cache=new Map;constructor(){this.element.setAttribute("aria-label","Energiequellen");let e=r("div","flow-heading");e.append(r("h3","","Leistung jetzt")),this.nodes.status=r("span","flow-status"),e.append(this.nodes.status);let t=r("div","flow-map"),i=document.createElementNS("http://www.w3.org/2000/svg","svg");i.setAttribute("viewBox","0 0 360 300"),i.setAttribute("preserveAspectRatio","none"),i.setAttribute("aria-hidden","true");let n=document.createElementNS(i.namespaceURI,"defs"),a=document.createElementNS(i.namespaceURI,"marker");for(let[o,d]of Object.entries({id:"energy-arrow",viewBox:"0 0 6 6",refX:"5",refY:"3",markerWidth:"5",markerHeight:"5",orient:"auto-start-reverse"}))a.setAttribute(o,d);let s=document.createElementNS(i.namespaceURI,"path");s.setAttribute("d","M0 0 L6 3 L0 6"),s.setAttribute("fill","context-stroke"),a.append(s),n.append(a),i.append(n);for(let[o,d]of[["solar","M180 66 C180 78 180 85 180 96"],["grid","M96 150 C112 150 113 150 126 150"],["battery","M264 150 C248 150 247 150 234 150"],["charger","M180 204 C180 215 180 222 180 234"],["solarBattery","M206 46 C264 46 294 64 294 114"]]){let l=document.createElementNS(i.namespaceURI,"path");l.setAttribute("d",d),l.setAttribute("class",`flow-line ${o}`),i.append(l),this.paths[o]=l}t.append(i);for(let[o,d,l]of[["solar","Solar","mdi:solar-power"],["grid","Netz","mdi:transmission-tower"],["home","Haus","mdi:home-outline"],["battery","Akku","mdi:battery-high"],["charger","Wallbox","mdi:ev-station"]]){let c=r("button",`flow-node flow-${o}`);c.type="button",c.append(H(l),r("span","flow-name",d),r("strong","flow-value"),r("span","flow-direction")),c.addEventListener("click",()=>{let h=this.config.flow,p=o==="grid"?this.config.power:o==="solar"?h?.solar:o==="battery"?h?.battery:o==="charger"?h?.charger:void 0;if(p)q(c,p)}),t.append(c),this.nodes[o]=c}this.nodes.period=r("p","flow-period"),this.nodes.totals=r("dl","flow-totals"),this.nodes.note=r("p","flow-note"),this.nodes.note.setAttribute("aria-live","polite"),this.nodes.retry=r("button","retry","Nochmal versuchen"),this.nodes.retry.type="button",this.nodes.retry.hidden=!0,this.nodes.retry.addEventListener("click",()=>{this.cache.delete(`${this.from}-${this.to}`),this.renderTotals()}),this.nodes.head=e,this.nodes.map=t,this.element.append(e,t,this.nodes.period,this.nodes.totals,this.nodes.note,this.nodes.retry)}destroy(){this.generation++,this.cache.clear(),this.observer?.disconnect(),this.observer=void 0,document.removeEventListener("visibilitychange",this.visibility),this.listening=!1}update(e,t,i,n){if(!this.listening)if(document.addEventListener("visibilitychange",this.visibility),this.listening=!0,typeof IntersectionObserver<"u")this.observer=new IntersectionObserver((g)=>{this.visible=g.some((u)=>u.isIntersecting),this.visibility()}),this.observer.observe(this.element);else this.visible=!0,this.visibility();this.hass=e,this.config=t,this.from=i,this.to=n;let a=JSON.stringify(t.sources);if(a!==this.signature)this.signature=a,this.generation++,this.cache.clear();let s=Xt(e,t),{sources:o,flow:d}=t,l=d?.battery_charge_source,h=(l==="solar"||l!=="grid"&&s.grid!==void 0&&s.grid<=0)&&s.solar!==void 0&&s.solar>10&&s.battery!==void 0&&s.battery<-10?Math.min(s.solar,-s.battery):0;this.renderPath("solarBattery",h,h>0);let p=!1;k(this.nodes.status,e.connection?.connected===!1?"Offline":"Live-Werte");for(let g of["solar","grid","home","battery","charger"]){let u=g==="home"||g==="grid"||g==="solar"&&!!(o?.solar.length||d?.solar)||g==="battery"&&!!(o?.charge.length||o?.discharge.length||d?.battery||d?.battery_level)||g==="charger"&&!!d?.charger,m=this.nodes[g];m.hidden=!u;let f=s[g];if(u&&(f!==void 0||g==="battery"&&s.level!==void 0))p=!0;k(m.querySelector(".flow-value"),ce(f,e.locale?.language));let y="";if(g==="battery")y=[f===void 0?"":f<-10?"Lädt":f>10?"Entlädt":"Ruht",s.level!==void 0?`${Math.round(s.level)}%`:""].filter(Boolean).join(" · ");else if(g==="grid"&&f!==void 0)y=f<-10?"Einspeisung":f>10?"Bezug":"Ruht";if(k(m.querySelector(".flow-direction"),y),g!=="home"){let x=f;if(f!==void 0&&g==="solar")x=f-h;if(f!==void 0&&g==="battery")x=f+h;this.renderPath(g,x,u,f)}let v=g==="grid"?t.power:g==="home"?void 0:g==="battery"?d?.battery:d?.[g];m.disabled=!v}this.nodes.head.hidden=this.nodes.map.hidden=!p,this.renderTotals()}renderPath(e,t,i,n=t){let a=this.paths[e],s=i&&t!==void 0&&Math.abs(t)>10,o=n!==void 0&&n<0;a.toggleAttribute("hidden",!i),a.classList.toggle("running",s),G(a,"data-direction",o?"reverse":"forward"),G(a,"marker-start",s&&o?"url(#energy-arrow)":"none"),G(a,"marker-end",s&&!o?"url(#energy-arrow)":"none")}renderTotals(){let e=this.hass,t=this.config.sources;if(!e)return;let i=this.nodes;if(i.period.hidden=i.totals.hidden=!t,i.retry.hidden=!0,!t){k(i.note,"Add sources in Home Assistant’s Energy settings for period totals.");return}let n=new Intl.DateTimeFormat(e.locale?.language,{day:"numeric",month:"short"}),a=n.format(this.from),s=n.format(this.to-1);k(i.period,`${a===s?a:`${a} – ${s}`} · energy totals`);let o=`${this.from}-${this.to}`,d=this.cache.get(o);if(!d||!d.pending&&Date.now()-d.at>1800000)d={...d,at:Date.now(),pending:!0,error:void 0},this.cache.set(o,d),this.fetch(t,o,this.from,this.to,this.generation);let l=d.series?sn(t,d.series,this.from,this.to):void 0,c=[],h=(g)=>g===void 0?"Kein Wert":`${g.toLocaleString(e.locale?.language,{maximumFractionDigits:1})} kWh`;if(l){if(c.push(["Hausverbrauch",h(l.home)],["Bezogen",h(l.grid)]),t.solar.length)c.push(["Solar erzeugt",h(l.solar)]);if(t.export.length)c.push(["Eingespeist",h(l.export)]);if(t.discharge.length)c.push(["Akku entladen",h(l.discharge)]);if(t.charge.length)c.push(["Akku geladen",h(l.charge)]);c.push(["Autarkie (geschätzt)",l.sufficiency===void 0?"Nicht verfügbar":`${Math.round(l.sufficiency)}%`]);for(let g of l.devices){let u=g.name===g.statistic?e.states[g.statistic]?.attributes.friendly_name||g.name:g.name;c.push([u,h(g.value)])}}let p=c.map((g)=>g[0]).join("\x00");if(i.totals.dataset.rows!==p)i.totals.dataset.rows=p,i.totals.replaceChildren(...c.flatMap(([g])=>[r("dt","",g),r("dd")]));c.forEach(([,g],u)=>k(i.totals.children[u*2+1],g)),k(i.note,d.error?`Quellsummen nicht lesbar: ${d.error}`:d.pending?"Energiequellen werden gelesen…":l&&!l.aligned?"Waiting for matching source readings before calculating home consumption.":l?.assumedSolarZero?"Solar before its first reading is treated as zero for this estimate.":t.devices.length?"Device readings are part of home consumption, not added to it.":"Self-sufficiency estimates the share supplied without direct grid import."),i.retry.hidden=!d.error}async fetch(e,t,i,n,a){let s=this.cache.get(t);try{if(!this.hass?.callWS)throw Error("Home-Assistant-Statistik nicht verfügbar.");let o=await this.hass.callWS({type:"recorder/statistics_during_period",start_time:new Date(i).toISOString(),end_time:new Date(Math.min(n,Date.now())).toISOString(),statistic_ids:bt(e),period:"hour",types:["change"],units:{energy:"kWh"}});s.series=Object.fromEntries(bt(e).map((d)=>[d,(o?.[d]||[]).map((l)=>({start:typeof l.start==="number"?l.start:Date.parse(l.start),change:l.change===null||l.change===void 0?NaN:Number(l.change)}))]))}catch(o){s.error=o?.message||"Nochmal versuchen"}if(s.pending=!1,a===this.generation&&t===`${this.from}-${this.to}`)this.renderTotals()}}var Dn=`:host {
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
`;var Fn=86400000,Cr=1800000;function Er(e){let t=[...e].sort((n,a)=>n-a),i=t.length>>1;return t.length?t.length%2?t[i]:(t[i-1]+t[i])/2:0}class at extends HTMLElement{root=this.attachShadow({mode:"open"});config={statistic:""};data;nodes={};hourly=[];daily=[];costDaily=[];fetchedAt=0;fetching=!1;failed="";tick;view="day";offset=0;selected;windows=new ci(async(e,t)=>{let[i,n]=await Promise.all([this.stats(this.config.statistic,"hour",e,t),this.config.cost?this.stats(this.config.cost,"day",e,t):Promise.resolve([])]);return{hourly:i,cost:n}});dailyFrom=0;heldHeight=0;flowView;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}static getStubConfig(){return{statistic:""}}setConfig(e){if(!e?.statistic)throw Error("Set statistic to your grid consumption (as chosen in Settings → Energy).");let t=e.statistic!==this.config.statistic||e.cost!==this.config.cost;if(this.config={...e},t)this.fetchedAt=0,this.hourly=[],this.daily=[],this.costDaily=[],this.windows.clear(),this.dailyFrom=0;this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update(),this.tick=setInterval(()=>this.update(),60000)}disconnectedCallback(){if(this.tick)clearInterval(this.tick);this.flowView?.destroy()}getCardSize(){return 5}getGridOptions(){return{columns:12,rows:4,min_columns:6,min_rows:4}}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card)return;let e=r("style");e.textContent=Dn+Y;let t=r("article","energy light");this.nodes.card=t;let i=r("header"),n=r("div","titles");this.nodes.name=r("h2"),this.nodes.when=r("div","when"),n.append(this.nodes.name,this.nodes.when);let a=r("button","live");a.type="button",a.addEventListener("click",()=>q(this,this.config.power??"")),this.nodes.liveValue=r("span","live-value"),a.append(r("span","live-dot"),this.nodes.liveValue),this.nodes.live=a;let s=r("span","glyph");s.append(H("mdi:flash-outline")),i.append(n,a,s);let o=r("div","controls"),d=r("div","views");d.setAttribute("role","group"),d.setAttribute("aria-label","Zeitraum");for(let[v,x]of[["day","Tag"],["week","Woche"],["month","Monat"]]){let b=r("button","view",x);b.type="button",b.dataset.view=v,b.addEventListener("click",()=>this.setView(v)),d.append(b)}let l=r("button","step prev");l.type="button",l.setAttribute("aria-label","Früher"),l.append(H("mdi:chevron-left")),l.addEventListener("click",()=>this.step(-1));let c=r("button","step next");c.type="button",c.setAttribute("aria-label","Später"),c.append(H("mdi:chevron-right")),c.addEventListener("click",()=>this.step(1)),o.append(d,r("span","spacer"),l,c),Object.assign(this.nodes,{views:d,prev:l,next:c});let h=r("section","summary"),p=r("div","figure");this.nodes.kwh=r("span","kwh"),p.append(this.nodes.kwh,r("span","unit","kWh")),this.nodes.compare=r("div","compare"),this.nodes.cost=r("div","cost"),this.nodes.bands=r("div","bands"),this.nodes.month=r("div","month"),h.append(p,this.nodes.compare,this.nodes.cost,this.nodes.bands,this.nodes.month);let g=r("section","hours");g.setAttribute("aria-label","Stunde für Stunde"),this.nodes.hourBars=r("div","hour-bars");let u=r("div","ticks");for(let v of["00","06","12","18","24"])u.append(r("span","",v));g.append(this.nodes.hourBars,u),this.nodes.hours=g;let m=r("section","range");m.setAttribute("aria-label","Tag für Tag");let f=r("div","plot");this.nodes.rangeBars=r("div","range-bars"),this.nodes.avg=r("div","avg"),f.append(this.nodes.rangeBars,this.nodes.avg),this.nodes.rangeLabels=r("div","range-labels"),m.append(f,this.nodes.rangeLabels),this.nodes.range=m,this.nodes.readout=r("div","readout"),this.nodes.readout.setAttribute("aria-live","polite"),this.nodes.hourBars.addEventListener("click",(v)=>this.tap(v,"hour")),this.nodes.rangeBars.addEventListener("click",(v)=>this.tap(v,"day")),this.nodes.empty=r("p","empty"),this.nodes.flowHost=r("div","flow-host");let y=r("h3","grid-label","Netzbezug");this.nodes.gridLabel=y,t.append(i,o,this.nodes.flowHost,y,h,g,m,this.nodes.empty),t.addEventListener("click",(v)=>{if(this.selected===void 0)return;if(v.composedPath().some((x)=>x===this.nodes.hourBars||x===this.nodes.rangeBars))return;this.selected=void 0,this.render()}),this.root.replaceChildren(e,t),this.applyAppearance()}locale(){return this.data?.locale?.language||navigator.language}money(e){let t=this.data?.config?.currency||"EUR";try{return new Intl.NumberFormat(this.locale(),{style:"currency",currency:t}).format(e)}catch{return e.toFixed(2)}}band(e){return zn(e,this.config)}async stats(e,t,i,n){return((await this.data.callWS({type:"recorder/statistics_during_period",start_time:new Date(i).toISOString(),end_time:new Date(n).toISOString(),statistic_ids:[e],period:t,types:["change"],units:{energy:"kWh"}}))?.[e]||[]).filter((s)=>s.change!==null&&s.change!==void 0&&Number.isFinite(Number(s.change))).map((s)=>({start:typeof s.start==="number"?s.start:Date.parse(s.start),change:Number(s.change)}))}async refresh(){if(this.fetching||!this.data?.callWS)return;this.fetching=!0,this.fetchedAt=Date.now();try{let e=Date.now(),t=oe(e),[i,n,a]=await Promise.all([this.stats(this.config.statistic,"hour",t-4*Fn,e),this.stats(this.config.statistic,"day",ne(t,-70),e),this.config.cost?this.stats(this.config.cost,"day",ne(t,-70),e):Promise.resolve([])]);this.hourly=i,this.daily=n,this.costDaily=a,this.failed="",this.dailyFrom=ne(t,-70);let s=_t(this.hourly,this.daily);if(s&&(this.view!=="day"||this.offset>0)){let o=this.shownRange(s.day);if(o.to>ne(t,-4))this.loadWindow(o.from,o.to,!0)}}catch(e){this.failed=e?.message||"Energiestatistik konnte nicht gelesen werden."}finally{this.fetching=!1,this.render()}}shownRange(e){let t=Ct(this.view,e,this.offset);return{shown:t,from:ne(t.from,-kt[this.view]),to:t.to}}cached(e,t){return this.windows.get(e,t)}async loadWindow(e,t,i=!1){if(!this.data?.callWS)return;if(await this.windows.load(e,t,i))this.render()}showError(e,t){let i=this.nodes,n=this.windows.errorFor(e,t);if(!n)return!1;return i.card.toggleAttribute("data-none",!0),this.loading(!1),U(i.empty,`error ${e}-${t} ${n}`,()=>{let a=r("button","retry","Nochmal versuchen");return a.type="button",a.addEventListener("click",()=>{k(i.empty,"Zähler wird gelesen…"),this.loadWindow(e,t)}),[`Zähler nicht lesbar: ${n} `,a]}),i.prev.disabled=!1,!0}update(){if(!this.nodes.card)return;if(k(this.nodes.name,this.config.name||"Strom"),this.nodes.gridLabel)k(this.nodes.gridLabel,this.config.sources&&this.config.sources.grid.length>1?"Netzbezug · Hauptzähler":"Netzbezug");let e=this.data?fe(this.data,this.config.power):void 0;if(this.nodes.live.hidden=e===void 0,e!==void 0)k(this.nodes.liveValue,`${ce(e,this.locale())}${e<0?" Einspeisung":" jetzt"}`);if(this.data&&Date.now()-this.fetchedAt>Cr)this.refresh();this.render()}tap(e,t){let i=e.target.closest("button"),n=Number(t==="hour"?i?.dataset.t:i?.dataset.day);if(!i||!Number.isFinite(n))return;if(this.selected!==n){this.selected=n,this.render();return}if(t==="hour"){this.selected=void 0,this.render();return}let a=_t(this.hourly,this.daily);if(!a)return;let s=0;while(ne(n,s)<a.day)s++;this.view="day",this.offset=s,this.selected=void 0,this.render()}showSelection(e,t){let i=this.nodes;if(i.readout.parentElement!==e)e.prepend(i.readout);let n="";for(let a of Array.from(t.children)){let s=this.selected!==void 0&&Number(a.dataset.t??a.dataset.day)===this.selected;if(a.classList.toggle("selected",s),G(a,"aria-pressed",String(s)),s)n=a.getAttribute("aria-label")||""}k(i.readout,n||(t===i.rangeBars?"Tag antippen für Details, nochmal für Stunden":"Stunde antippen für Details")),i.readout.classList.toggle("hint",!n)}setView(e){this.view=e,this.offset=0,this.selected=void 0,this.render()}step(e){this.offset=Math.max(0,this.offset-e),this.selected=void 0,this.render()}span(e,t){let i=this.locale(),n=new Date(e).getMonth()===new Date(t).getMonth(),a=new Intl.DateTimeFormat(i,{day:"numeric"}),s=new Intl.DateTimeFormat(i,{day:"numeric",month:"short"});return n?`${a.format(e)}–${s.format(t)}`:`${s.format(e)} – ${s.format(t)}`}renderRange(e,t){let i=this.nodes,n=i.card,a=kt[this.view],s=e.shown.days[a-1];k(i.when,`${this.offset===0?`Letzte ${a} Tage · `:""}${this.span(e.shown.from,s)}`),i.compare.hidden=i.cost.hidden=i.bands.hidden=i.month.hidden=!0;let o=this.cached(e.from,e.to);if(!o){if(this.showError(e.from,e.to))return;this.loadWindow(e.from,e.to),this.loading(!0,this.heldHeight),i.prev.disabled=!1,k(i.empty,"Zähler wird gelesen…");return}this.loading(!1);let d=li(o.hourly,e.shown.days,(b)=>this.band(b));if(i.prev.disabled=!d.daysWithData,n.toggleAttribute("data-none",!d.daysWithData),k(i.empty,d.daysWithData?"":"Keine Messwerte für diesen Zeitraum."),k(i.kwh,t(d.total)),!d.daysWithData)return;let l=this.locale(),c=e.shown.days[a-1],h=li(o.hourly,Ct(this.view,ne(c,-a),0).days,(b)=>this.band(b)),p=Nn(d,h);if(i.compare.hidden=p===null,p!==null){let b=`the previous ${a} days`;k(i.compare,Math.abs(p)<5?`Etwa gleich wie ${b}`:`${Math.abs(p)}% ${p<0?"below":"above"} ${b}`),i.compare.dataset.trend=Math.abs(p)<5?"same":p<0?"down":"up"}let g=new Set(e.shown.days),u=o.cost.filter((b)=>g.has(oe(b.start))).reduce((b,S)=>b+S.change,0);if(i.cost.hidden=!this.config.cost||!u,!i.cost.hidden)k(i.cost,this.money(u));this.renderBands(d.bands,d.total,t);let m=Math.max(0.0001,...d.days.map((b)=>b.total)),f=new Intl.DateTimeFormat(l,{weekday:"narrow"}),y=new Intl.DateTimeFormat(l,{day:"numeric"}),v=new Intl.DateTimeFormat(l,{weekday:"short",day:"numeric",month:"short"});ge(i.rangeBars,"--n",String(a)),ge(i.rangeLabels,"--n",String(a));for(let b of[i.rangeBars,i.rangeLabels])b.classList.toggle("dense",a>7);if(i.rangeBars.children.length!==a)i.rangeBars.replaceChildren(...d.days.map(()=>{let b=r("button","range-day");b.type="button";let S=r("span","stack");for(let C of["night","day","peak"])S.append(r("span",`seg ${C}`));return b.append(S,r("span","peak-tag")),b}));d.days.forEach((b,S)=>{let C=i.rangeBars.children[S],[L,F]=Array.from(C.children);G(C,"data-day",String(b.day));let I=this.config.bands===!1||!b.total?"":` · night ${t(b.bands.night)} · day ${t(b.bands.day)} · peak ${t(b.bands.peak)}`,P=`${v.format(b.day)} · ${b.hasData?`${t(b.total)} kWh${I}`:"kein Wert"}`;G(C,"title",P),G(C,"aria-label",P);let T=b.hasData&&b.day===d.peakDay;if(C.classList.toggle("empty-slot",!b.hasData),C.classList.toggle("peak-day",T),L.toggleAttribute("hidden",!b.hasData),F.toggleAttribute("hidden",!T),!b.hasData)return;let z=`${Math.max(3,b.total/m*100)}%`;if(ge(L,"--h",z),["night","day","peak"].forEach((W,E)=>{let _=L.children[E];if(_.toggleAttribute("hidden",!b.bands[W]),b.bands[W])ge(_,"flex-grow",String(b.bands[W]))}),T)k(F,t(b.total)),ge(F,"--h",z)}),ge(i.avg,"--h",`${d.average/m*100}%`),G(i.avg,"title",`Ø ${t(d.average)} kWh pro Tag`),G(i.avg,"data-label",`avg ${t(d.average)}`),this.showSelection(i.range,i.rangeBars);let x=d.days.map((b,S)=>a===7?f.format(b.day):(a-1-S)%5===0?y.format(b.day):"");U(i.rangeLabels,JSON.stringify(x),()=>x.map((b)=>r("span","",b)))}renderBands(e,t,i){let n=this.nodes;if(n.bands.hidden=this.config.bands===!1||!t,n.bands.hidden)return;let a=this.view!=="day",s=["night","day","peak"];U(n.bands,a?"with share":"plain",()=>s.map((o)=>{let d=r("span",`band ${o}`);if(d.append(r("span","swatch"),r("span","band-name",o==="night"?"Nacht":o==="day"?"Tag":"Spitze"),r("span","band-value")),a)d.append(r("span","band-share"));return d})),s.forEach((o,d)=>{let l=n.bands.children[d];if(k(l.querySelector(".band-value"),i(e[o])),a)k(l.querySelector(".band-share"),`${Math.round(e[o]/t*100)}%`)})}loading(e,t=0){let i=this.nodes.card;i.toggleAttribute("data-loading",e),i.style.minHeight=e?`${Math.max(t,parseFloat(i.style.minHeight)||0)}px`:""}render(){let e=this.nodes;if(!e.card)return;this.heldHeight=e.card.offsetHeight;let t=_t(this.hourly,this.daily),i=this.config.sources,n=!!this.config.flow||!!(i&&(i.solar.length||i.discharge.length||i.charge.length||i.export.length||i.devices.length));if(e.flowHost.hidden=!n,n&&this.data){if(!this.flowView)this.flowView=new pi,e.flowHost.append(this.flowView.element);let E=Ct(this.view,t?.day??oe(Date.now()),this.offset);this.flowView.update(this.data,this.config,E.from,E.to)}let a=e.card;if(a.toggleAttribute("data-empty",!t),!t){k(e.when,this.fetching||!this.fetchedAt?"Zähler wird gelesen…":""),k(e.empty,this.failed||(this.fetching||!this.fetchedAt?"":"No readings yet. Meters that report through ESB Networks arrive a day or two late, so check back tomorrow."));return}let s=this.locale(),o=(E,_=1)=>E.toLocaleString(s,{minimumFractionDigits:_,maximumFractionDigits:_});for(let E of Array.from(e.views.children))G(E,"aria-pressed",String(E.dataset.view===this.view));e.next.disabled=this.offset===0,a.dataset.view=this.view;let d=this.shownRange(t.day);if(this.view!=="day"){this.renderRange(d,o);return}e.month.hidden=!1;let l=d.shown.days[d.shown.days.length-1],c;if(this.offset===0)c=this.hourly.filter((E)=>oe(E.start)===l);else{let E=this.cached(d.from,d.to);if(!E&&this.showError(d.from,d.to))return;if(!E)this.loadWindow(d.from,d.to);c=(E?.hourly??[]).filter((_)=>oe(_.start)===l)}let h=this.offset>0||t.complete,p=this.offset>0&&!this.cached(d.from,d.to),g=this.offset>0&&!p&&!c.length;e.prev.disabled=g,a.toggleAttribute("data-none",g),this.loading(p,this.heldHeight),k(e.empty,g?"Keine Messwerte für diesen Tag.":p?"Zähler wird gelesen…":"");let u=oe(Date.now()),m=l===u?"Heute":l===ne(u,-1)?"Gestern":new Intl.DateTimeFormat(s,{weekday:"long",day:"numeric",month:"short"}).format(l);k(e.when,this.offset>0?m:`${m}${h?"":" bisher"} · ${l>=ne(u,-1)?"letzter Messwert":"letzter Zählerstand"}`);let f=c.length?c.reduce((E,_)=>E+_.change,0):this.daily.find((E)=>oe(E.start)===l)?.change??0;k(e.kwh,o(f));let y=this.daily.filter((E)=>{let _=oe(E.start);return _<l&&_>=l-28*Fn&&E.change>0}).map((E)=>E.change),v=Er(y);if(e.compare.hidden=!h||y.length<5||!v,!e.compare.hidden){let E=Math.round((f/v-1)*100);k(e.compare,Math.abs(E)<5?`Etwa üblich: ${o(v)} kWh`:`${Math.abs(E)}% ${E<0?"below":"above"} your usual ${o(v)} kWh`),e.compare.dataset.trend=Math.abs(E)<5?"same":E<0?"down":"up"}let x=this.costDaily.find((E)=>oe(E.start)===l)?.change;if(e.cost.hidden=x===void 0||!x,!e.cost.hidden)k(e.cost,this.money(x));let b=Array(24).fill(NaN);for(let E of c){let _=new Date(E.start).getHours();b[_]=(b[_]||0)+E.change}let S=Math.max(0.0001,...b.filter((E)=>!Number.isNaN(E))),C={night:0,day:0,peak:0};if(e.hourBars.children.length!==b.length)e.hourBars.replaceChildren(...b.map(()=>{let E=r("button","hour");return E.type="button",E.append(r("span","bar")),E}));b.forEach((E,_)=>{let N=this.band(_),M=e.hourBars.children[_],D=M.firstElementChild;if(G(M,"data-t",String(new Date(l).setHours(_))),G(D,"class",`bar ${N}${Number.isNaN(E)?" missing":""}`),!Number.isNaN(E))C[N]+=E;ge(D,"--h",`${Number.isNaN(E)?0:Math.max(3,E/S*100)}%`);let B=`${String(_).padStart(2,"0")}:00 · ${Number.isNaN(E)?"kein Wert":o(E,2)+" kWh"}`;G(M,"title",B),G(M,"aria-label",B)}),G(e.hourBars,"aria-label",`Busiest hour ${String(b.indexOf(S)).padStart(2,"0")}:00`),this.renderBands(C,c.length?f:0,o),this.showSelection(e.hours,e.hourBars);let L=Rn(this.daily,l,this.dailyFrom);if(e.month.hidden=!L,!L)return;let{month:F,last:I}=L,P=new Intl.DateTimeFormat(s,{month:"long"}).format(l),T=I?Math.round((F/I-1)*100):0,z=I?Math.abs(T)<3?"wie letzten Monat":`${Math.abs(T)}% ${T<0?"weniger":"mehr"} als letzten Monat`:"",W=`${o(F,0)} kWh`;U(e.month,JSON.stringify([P,W,z]),()=>[r("span","month-name",P),r("span","month-value",W),...z?[r("span","month-compare",z)]:[]])}}function Sr(e){return Math.abs(e.delta)>400&&!e.intended&&!e.touching&&!e.dragging&&e.msSinceInput>150&&e.msSinceTap>150&&e.msSinceTap<=2000&&e.msSinceUpdate<=1500&&e.msSinceScroll>=150&&e.msSinceRestore>1500}var In=["touchstart","touchmove","wheel","keydown","pointerdown","pointermove"],Pn=["touchend","touchcancel","pointerup","pointercancel","click"],Lr=new Set(["touchend","pointerup","click"]),Tr=["hidden","class","style"];class hi{dragging;now;last=new WeakMap;lastInput=-1/0;lastTap=-1/0;lastUpdate=-1/0;lastRestore=-1/0;ownUntil=-1/0;pointers=new Set;fingers=0;on=!1;frame=0;roots=[];observer;attrs=new WeakMap;constructor(e=()=>!1,t=()=>performance.now()){this.dragging=e;this.now=t}start(){if(this.on)return;this.on=!0;let e={capture:!0,passive:!0};document.addEventListener("scroll",this.onScroll,e);for(let i of In)document.addEventListener(i,this.onInput,e);for(let i of Pn)document.addEventListener(i,this.onRelease,e);let t=document.scrollingElement;if(t)this.last.set(t,{top:t.scrollTop,at:-1/0});this.observe()}stop(){if(!this.on)return;this.on=!1;let e={capture:!0};document.removeEventListener("scroll",this.onScroll,e);for(let t of In)document.removeEventListener(t,this.onInput,e);for(let t of Pn)document.removeEventListener(t,this.onRelease,e);if(this.pointers.clear(),this.fingers=0,this.frame)cancelAnimationFrame(this.frame);this.frame=0,this.observer?.disconnect()}watch(e){let t=e.filter((i)=>!!i);if(t.length===this.roots.length&&t.every((i,n)=>i===this.roots[n]))return;if(this.roots=t,this.on)this.observe()}ownScroll(e){this.ownUntil=this.now()+1200,e()}observe(){this.observer??=new MutationObserver((e)=>{if(this.changed(e))this.lastUpdate=this.now()}),this.observer.disconnect();for(let e of this.roots)this.observer.observe(e,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeOldValue:!0,attributeFilter:Tr})}changed(e){let t=!1;for(let i of e){if(i.type!=="attributes"){t=!0;continue}let n=i.attributeName,a=i.target.getAttribute(n),s=this.attrs.get(i.target);if(!s)this.attrs.set(i.target,s=new Map);let o=s.has(n)?s.get(n):i.oldValue;if(s.set(n,a),o!==a)t=!0}return t}onInput=(e)=>{if(this.lastInput=this.now(),e.type==="pointerdown"){let t=e;if(t.isPrimary)this.pointers.clear();this.pointers.add(t.pointerId)}else if(e.type==="touchstart"||e.type==="touchmove")this.fingers=e.touches?.length??1};onRelease=(e)=>{if(this.lastInput=this.now(),Lr.has(e.type))this.lastTap=this.lastInput;if(e.type==="pointerup"||e.type==="pointercancel")this.pointers.delete(e.pointerId);else if(e.type!=="click")this.fingers=e.touches?.length??0};onScroll=(e)=>{let t=e.target===document||e.target===document.documentElement||e.target===document.body?document.scrollingElement:e.target;if(!t||typeof t.scrollTop!=="number")return;let i=this.now(),n=t.scrollTop,a=this.last.get(t);if(this.last.set(t,{top:n,at:i}),!a)return;if(!Sr({delta:n-a.top,msSinceInput:i-this.lastInput,msSinceTap:i-this.lastTap,msSinceUpdate:i-this.lastUpdate,msSinceScroll:i-a.at,msSinceRestore:i-this.lastRestore,intended:i<this.ownUntil,touching:this.pointers.size>0||this.fingers>0,dragging:this.dragging()}))return;this.lastRestore=i,this.frame=requestAnimationFrame(()=>{this.frame=0,t.scrollTop=a.top})}}var Bn={tv:"living_room",coffee:"kitchen",dishwasher:"kitchen",vacuum:"studio",tesla:"garage",printer:"studio",network:"hallway",energy:"",camera:""},On=["#ff9f0a","#30d158","#bf5af2","#0a84ff","#64d2ff","#ff6482","#5e5ce6","#8e8e93"],gi=[["stone","Stein"],["coffee","Kaffee"],["sky","Tageszeit"]];function Mr(e){if(e>=21||e<5)return["#0c1030","#3a2a7a","#14407a","#5a2a6e","#07091c"];if(e<8)return["#ffb49a","#c8a6ff","#8fc6ff","#ffd8a8","#e9b8c8"];if(e<17)return["#5fb0ff","#a6ecff","#b7a0ff","#ffd2e2","#8fbff5"];return["#6a45ff","#d04fd8","#ff7d98","#2f6df2","#7b4fe0"]}var Ar=new Set(["hui-card-preview","hui-dialog-edit-card","hui-card-element-editor","hui-card-options","hui-card-edit-mode"]);class mi extends HTMLElement{root=this.attachShadow({mode:"open"});scrollGuard=new hi(()=>!!this.root.querySelector(".dragging"));config={};userConfig={};data;room="home";allRooms=[];areaRooms=[];prefs=rt("flatwhite-home");nodes={};lightTiles=[];groupToggles=[];navs=[];coffee;tesla;vacuumCard;printerCard;networkCard;energyCard;cameraCard;tvCard;dishCard;climateSection;extras=[];selectedMedia="";selectedCar="";selectedCameras={};mediaSelect;pending=new Set;mediaNodes={};glanceNodes=[];swatches=[];lighting;weatherCard;roomRows=[];speakerButtons=[];actSig="";armedAll=0;shownRoom="";pillFrom;litBefore=new Map;clock;revision="";session;restoreChecked=!1;inPreview=!1;inEditMode=!1;foundPlacement={};climateControls=new ri(()=>this.data,()=>{if(this.climateSection&&this.data)this.climateSection.data=this.data},(e)=>{this.nodes.error.textContent=e,this.nodes.error.hidden=!1});static getStubConfig(){return{}}setConfig(e){if(e.car&&(typeof e.car.device!=="string"||!e.car.device.trim()))throw Error("car.device must be a Home Assistant device ID");ki(e.photos),this.selectedCar="",this.selectedCameras={},this.userConfig={...e},this.config=this.resolve(this.live()),this.selectedMedia=this.config.media?.[0]?.entity||"",this.revision="",this.build(),this.update()}set preview(e){if(this.inPreview===!!e)return;this.inPreview=!!e,this.build(),this.update()}get preview(){return this.inPreview}set editMode(e){if(this.inEditMode===!!e)return;this.inEditMode=!!e,this.build(),this.update()}get editMode(){return this.inEditMode}inEditor(){if(this.inPreview||this.inEditMode||this.hasAttribute("preview"))return!0;let e=this;while(e){if(e instanceof Element&&(Ar.has(e.localName)||e.editMode===!0||e.lovelace?.editMode))return!0;e=e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}return!1}set hass(e){if(this.data=e,this.restoreSession(),this.userConfig.discover!==!1)Mn(e,this.energyReady);this.config=this.resolve(this.live()),this.build(),this.update()}energyReady=()=>{this.config=this.resolve(this.live()),this.build(),this.update()};resolve(e=this.userConfig){let t=this.merge(e),i=Fi(t.rooms||[],t.customise);this.allRooms=i.all,this.areaRooms=t.rooms||[];let n={...t,rooms:i.visible};if(!this.session){if(t.lights)n.lights=pt(t.lights,t.customise);if(t.media)n.media=pt(t.media,t.customise);if(t.climate)n.climate=pt(t.climate,t.customise)}return n}live(){return this.session?this.session.preview(this.userConfig):this.userConfig}restoreSession(){if(!this.isConnected||this.restoreChecked||this.session||!this.data?.user?.is_admin||this.inEditor())return;this.restoreChecked=!0;let e=qi(mt(),ut(location.pathname));if(!e.length)return;let t=new gt;for(let i of e)t.add(i);this.session=t,this.room="home"}get customising(){return!!this.session}enterCustomise(){if(this.session||!this.data?.user?.is_admin||this.inEditor())return;this.session=new gt,this.room="home",this.rerender(),this.root.querySelector(".customise-action.primary")?.focus()}async leaveCustomise(e){let t=this.session;if(!t||t.saving)return;if(!e||!t.edits.length||!this.data){this.leave();return}t.saving=!0,t.error=void 0,t.fallback=void 0,this.rerender();let i=await Yi(this.data,t.edits,{card:this.userConfig});if(t.saving=!1,this.session!==t)return;if(i.ok){this.userConfig=t.preview(this.userConfig),this.leave();return}if(i.reason==="error")t.error=i.message||"unbekannter Fehler";else t.fallback=i;this.rerender()}leave(){this.session=void 0,Gi(mt(),ut(location.pathname)),this.rerender(),this.root.querySelector(".customise-button")?.focus()}rerender(){this.config=this.resolve(this.live()),this.revision="",this.build(),this.update()}merge(e=this.userConfig){if(this.foundPlacement={},!this.data)return{...e};if(e.discover===!1&&!e.car)return this.withChargers({...e,camera:this.normalizeCameras(e.camera)},e);let t=An(this.data,e.exclude,e.car),i=e.discover===!1?{tesla:t.tesla}:{...t},n={...e};if(e.car)n.tesla=i.tesla,n.car_battery=void 0,n.car_charging=void 0;for(let[a,s]of Object.entries(i))if(s!==void 0&&n[a]===void 0)n[a]=s;if(t.energy&&e.discover!==!1){if(n.energy={...t.energy,...e.energy,flow:e.energy?.flow},e.energy?.statistic&&e.energy.statistic!==t.energy.statistic)n.energy.sources={...t.energy.sources,grid:[e.energy.statistic]}}if(e.camera&&e.discover!==!1){let a=this.normalizeCameras(e.camera),s=Array.isArray(a)?a[0]:a,o=s?.entity?this.data.entities?.[s.entity]:void 0,d=o?.area_id||this.data.devices?.[o?.device_id]?.area_id,l={...i.placement};if(delete l.camera,d)l.camera=d;i.placement=l}if(n.camera=this.normalizeCameras(n.camera),!e.rooms&&e.discover!==!1){let a=Array.isArray(n.camera)?n.camera:n.camera?[n.camera]:[],s=new Set(a.map((l)=>Gt(this.data,l,e.placement?.camera))),o=new Set((n.rooms||[]).map((l)=>l.id)),d=Object.values(this.data.areas||{}).filter((l)=>s.has(l.area_id)&&!o.has(l.area_id)).map((l)=>({id:String(l.area_id),name:String(l.name),icon:l.icon||"mdi:cctv"}));if(d.length)n.rooms=[...n.rooms||[],...d]}if(i.placement){let a=new Set((n.rooms||[]).map((s)=>s.id));this.foundPlacement=Object.fromEntries(Object.entries(i.placement).filter(([,s])=>a.has(s))),n.placement={...this.foundPlacement,...e.placement}}return this.withChargers(n,e)}withChargers(e,t){if(!e.tesla||!this.data)return e;let i=e.tesla,n=((i.vehicles?.length)?i.vehicles:[i]).map((o)=>({...o,charger:(o.device?t.car?.chargers?.[o.device]:void 0)??(o.device===t.car?.device?t.car?.charger:void 0)??o.charger})),a={candidates:on(this.data,e.energy?.flow?.charger,e.energy?.sources,t.exclude),cars:n.map((o)=>{let d=ze(o);return{key:Ge(o),make:Ye(o),plugged:d.plugged,charging:d.charging,charger:o.charger}})},s=n.find((o)=>Ge(o)===Ge(i))||i;return{...e,tesla:{...s,chargerContext:a,...i.vehicles?{vehicles:n}:{}}}}normalizeCameras(e){if(!e||!this.data)return e;return(Array.isArray(e)?e:[e]).map((i)=>$e(this.data,i))}cameraConfigs(){return this.config.camera?Array.isArray(this.config.camera)?this.config.camera:[this.config.camera]:[]}roomCameras(){return this.cameraConfigs().filter((e)=>this.room==="home"||Gt(this.data,e,this.live().placement?.camera)===this.room)}carConfig(){let e=this.config.tesla,t=e?.vehicles?.find((i)=>(i.device||i.prefix||i.entities?.level||i.entities?.range)===this.selectedCar);return t?{...t,vehicles:e?.vehicles,chargerContext:e?.chargerContext}:e}connectedCallback(){if(this.scrollGuard.start(),!this.session&&this.data){if(this.restoreSession(),this.session)this.config=this.resolve(this.live())}if(this.build(),this.update(),!this.clock)this.clock=setInterval(()=>{this.update(),this.lighting?.rest()},15000)}disconnectedCallback(){if(this.scrollGuard.stop(),this.clock)clearInterval(this.clock);this.clock=void 0,this.lighting?.destroy(),this.lighting=void 0}getCardSize(){return 16}getGridOptions(){return{columns:36,rows:14}}dark(){return this.prefs.appearance==="dark"||this.prefs.appearance!=="light"&&(this.data?.themes?.darkMode??matchMedia("(prefers-color-scheme:dark)").matches)}pillState;springPill(e,t,i,n){let a=this.pillState,s=(m,f,y=1)=>{e.style.left=m+"px",e.style.width=Math.max(8,f-m)+"px",e.style.transform=y===1?"":`scaleY(${y})`};if(a?.raf)cancelAnimationFrame(a.raf);if(!a||n||Math.abs(a.l-t)<0.5&&Math.abs(a.r-i)<0.5&&!a.vl&&!a.vr){this.pillState={l:t,r:i,vl:0,vr:0},s(t,i);return}s(a.l,a.r);let o=(m,f)=>({k:(2*Math.PI/m)**2,c:4*Math.PI*f/m}),d=o(0.3,0.8),l=o(0.46,0.9),c=t>a.l,h=c?l:d,p=c?d:l,g=performance.now(),u=(m)=>{let f=Math.min(0.25,(m-g)/1000);g=m;while(f>0){let v=Math.min(0.004166666666666667,f);f-=v,a.vl+=(-h.k*(a.l-t)-h.c*a.vl)*v,a.l+=a.vl*v,a.vr+=(-p.k*(a.r-i)-p.c*a.vr)*v,a.r+=a.vr*v}let y=Math.abs(a.vl+a.vr)/2;if(Math.abs(a.l-t)<0.3&&Math.abs(a.r-i)<0.3&&Math.abs(a.vl)<6&&Math.abs(a.vr)<6){a.l=t,a.r=i,a.vl=a.vr=0,a.raf=void 0,s(t,i);return}s(a.l,a.r,1-Math.min(0.12,y/8000)),a.raf=requestAnimationFrame(u)};a.raf=requestAnimationFrame(u)}lenses=[];build(){if(!this.data)return;if(this.room!=="home"&&!(this.config.rooms||[]).some((_)=>_.id===this.room))this.room="home";let e=JSON.stringify(this.config)+this.room+JSON.stringify(this.roomCameras().map((_)=>_.entity))+(this.inEditor()?"|editor":"");if(this.revision===e)return;this.revision=e;{let _=this.root.querySelector(".dock-pill");if(_)this.pillFrom={left:_.offsetLeft,width:_.offsetWidth}}this.lighting?.destroy();for(let _ of this.lenses)_();this.lenses=[],this.root.replaceChildren(),this.nodes={},this.lightTiles=[],this.groupToggles=[],this.navs=[],this.mediaNodes={},this.glanceNodes=[],this.swatches=[];let t=r("style");t.textContent=En+Y,this.root.append(t);let i=r("div","home");this.nodes.page=i,this.root.append(i),i.addEventListener("touchstart",()=>{},{passive:!0}),i.addEventListener("input",(_)=>Fe(_.composedPath()[0]));let n=r("div","backdrop"),a=r("div","bd-sky-layer");this.nodes.sky=a;let s=r("div","backdrop-view");s.append(a,r("div","bd-stone-layer"),r("div","bd-coffee-layer"),r("div","scrim")),n.append(s),i.append(n);let o=r("aside","rail");o.setAttribute("aria-label","Darstellung");let d=V("Darstellung ändern","mdi:theme-light-dark",()=>{let _=this.prefs.appearance==="dark"?"light":this.dark()?"light":"dark",N=()=>{this.prefs.appearance=_,De("flatwhite-home",this.prefs),this.update()},M=document;if(M.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches)M.startViewTransition(N);else N()},"theme-button");this.nodes.theme=d,o.append(d,r("span","rail-divider"));for(let[_,N]of gi){let M=r("button",`swatch swatch-${_}`);M.type="button",M.title=N,M.setAttribute("aria-label",`Hintergrund: ${N}`),M.addEventListener("click",()=>{this.prefs.backdrop=_,De("flatwhite-home",this.prefs),this.update()}),this.swatches.push({id:_,button:M}),o.append(M)}if(this.data.user?.is_admin&&!this.session&&!this.inEditor())o.append(r("span","rail-divider"),V("Anpassen","mdi:pencil",()=>this.enterCustomise(),"theme-button customise-button"));i.append(o);let l=r("main");i.append(l);let c=r("header","page-header"),h=r("div");this.nodes.date=r("div","date"),this.nodes.greeting=r("h1"),this.nodes.summary=r("div","summary"),h.append(this.nodes.date,this.nodes.greeting,this.nodes.summary);let p=r("div","header-right");this.nodes.clock=r("div","clock"),this.nodes.clock.setAttribute("aria-hidden","true"),this.nodes.weather=r("button","weather-compact"),this.nodes.weather.setAttribute("aria-label","Wetter öffnen"),this.nodes.weather.addEventListener("click",()=>q(this,this.config.weather||"")),p.append(this.nodes.clock,this.nodes.weather),c.append(h,p),l.append(c),this.nodes.connection=r("span"),this.nodes.activities=r("section","activities"),this.nodes.activities.setAttribute("aria-label","Gerade los"),this.actSig="",l.append(this.nodes.activities);let g=r("div","bento");l.append(g);let u=this.room==="home",m=u?Pi(this.config.customise):new Set,f=this.session?new Set:m,y=new Set(this.config.customise?.hidden_entities||[]),v=Ot(this.config.customise),x=u&&(!!this.session||!Ii(this.config.customise));if(x)g.dataset.ordered="";let b=(_,N)=>{if(u){if(_.dataset.card=N,x)_.style.order=String(v[N]);if(m.has(N))_.dataset.overviewHidden=""}return _};if(this.weatherCard=void 0,u&&!f.has("weather")&&this.config.weather?.startsWith("weather.")){if(this.weatherCard=new it,this.weatherCard.setConfig({entity:this.config.weather}),this.data)this.weatherCard.hass=this.data;g.append(b(this.weatherCard,"weather"))}if(this.nodes.weather.hidden=!!this.weatherCard||f.has("weather"),this.roomRows=[],u&&!f.has("rooms")&&(this.config.rooms||[]).length)g.append(b(this.buildRooms(),"rooms"));let S=!f.has("coffee")&&!!this.config.coffee?.entity&&(u||this.room===this.place("coffee")),C=!f.has("media")&&(this.config.media||[]).some((_)=>u||_.room===this.room);if(S){if(this.coffee=new Ue,this.coffee.setConfig({...this.config.coffee,style:"glass"}),this.data)this.coffee.hass=this.data;g.append(b(this.coffee,"coffee"))}else this.coffee=void 0;if(C)this.selectedMedia=(this.config.media||[]).find((_)=>_.entity===this.selectedMedia&&(u||_.room===this.room))?.entity||(this.config.media||[]).find((_)=>u||_.room===this.room)?.entity||"",g.append(b(this.buildMedia(),"media"));let L=(this.config.lights||[]).filter((_)=>u||_.room===this.room);if(L.length&&!f.has("lights")){let _=b(r("section","lights-section"),"lights"),N=r("div","section-heading");N.append(r("h2","",u?"Lichter":"Raumlicht")),this.nodes.lightCount=r("span"),N.append(this.nodes.lightCount),_.append(N);let M=u&&this.config.lights_grouping==="room"?$r(L,this.config.rooms||[],this.allRooms):[],D=String(M.length>1?Math.min(6,Math.max(...M.map((R)=>R.lights.length))):Math.ceil(L.length/Math.ceil(L.length/6))),B=(R)=>{let X=r("div","lights-grid");X.style.setProperty("--cols",D);for(let j of R){let ee=r("article","light-tile");ee.dataset.entity=j.entity,ee.dataset.name=j.name,ee.classList.toggle("left-out",y.has(j.entity));let pe=r("div","tile-top"),ue=V(`${j.name} einschalten`,j.icon||"mdi:lightbulb-outline",()=>void this.toggleLight(j),"power-toggle");{let _e=$t(this.data,j.entity);if(_e){let w=r("img","tile-photo");w.alt="",ue.prepend(w),re(w,Q(_e),ue.querySelector("ha-icon"))}}let de=r("div","device-state");pe.append(ue,de);let Re=r("button","device-name",j.name);Re.addEventListener("click",()=>q(this,j.entity));let me=j.door?r("span","door-chip"):void 0;if(ee.append(pe,Re),me)ee.append(me);let te,ke;if(j.entity.startsWith("light.")){let _e=r("div","brightness");te=r("input"),te.type="range",te.min="1",te.max="100",te.step="1",te.setAttribute("aria-label",`${j.name} brightness`),te.addEventListener("input",()=>{if(de.textContent=te.value+"%",ke)ke.textContent=te.value+"%";this.dim(j.entity,Number(te.value))}),te.addEventListener("change",()=>this.dim(j.entity,Number(te.value),!0)),ke=r("span","level"),_e.append(te,ke),ee.append(_e)}else ee.append(r("div","plug-caption","Steckdose"));X.append(ee),this.lightTiles.push({element:ee,config:j,state:de,toggle:ue,range:te,level:ke,door:me})}return X};if(M.length>1){_.classList.add("grouped");for(let R of M){let X=r("div","light-group"),j=r("div","light-group-heading");if(j.append(r("h3","",R.room?.name??"Sonstiges")),R.room){let ee=R.room.id,pe=V(`Lichter ${R.room.name} schalten`,"mdi:lightbulb-group-outline",()=>void this.toggleRoom(ee),"room-toggle");j.append(pe),this.groupToggles.push({id:ee,toggle:pe})}X.append(j,B(R.lights)),_.append(X)}}else _.append(B(L));g.append(_)}this.climateSection=void 0;{let _=(this.config.climate||[]).filter((N)=>u||N.room===this.room);if(_.length&&!f.has("climate")){let N=(M)=>u?[...this.config.rooms||[],...this.allRooms].find((D)=>D.id===M)?.name:void 0;this.climateSection=new si(_,this.climateControls,{title:u?"Heizung":"Raumklima",roomName:N,hidden:y}),g.append(b(this.climateSection.element,"climate"))}}this.extras=[];{let _=(R)=>u||!R||this.room===R,N=(R)=>{if(this.data)R.hass=this.data;g.append(R),this.extras.push(R)},M=this.config.boiler;if(M?.entity&&_(M.room)){let R=new Oe;R.setConfig(M),N(R)}let D=this.config.doors;if(D?.doors?.length&&_(D.room)){let R=new We;R.setConfig(D),N(R)}let B=this.config.appliances;if(B?.devices?.length&&_(B.room)){let R=new Ke;R.setConfig(B),N(R)}for(let R of this.config.controls||[]){if(!R?.items?.length)continue;if(R.room==="home"?u:R.room?this.room===R.room:!0){let j=new je;j.setConfig(R),N(j)}}}this.tesla=void 0,this.vacuumCard=void 0,this.printerCard=void 0,this.networkCard=void 0,this.tvCard=void 0,this.dishCard=void 0;let F=this.tvEntity();if(!f.has("tv")&&(u||this.room===this.place("tv"))&&F){if(this.tvCard=new Xe,this.tvCard.setConfig({entity:F,name:"TV",daily:this.config.daily,screen:this.config.tv_screen}),this.data)this.tvCard.hass=this.data;g.append(b(this.tvCard,"tv"))}let I=this.dishPrefix();if(!f.has("dishwasher")&&(u||this.room===this.place("dishwasher"))&&I){if(this.dishCard=new Ze,this.dishCard.setConfig({prefix:I,name:"Spülmaschine"}),this.data)this.dishCard.hass=this.data;g.append(b(this.dishCard,"dishwasher"))}if(!f.has("tesla")&&(u||this.room===this.place("tesla"))&&Ce(this.config.tesla)){if(this.tesla=new Ne,this.tesla.setConfig(this.carConfig()),this.tesla.addEventListener("flatwhite-car-selected",(_)=>{this.selectedCar=_.detail.key,this.update()}),this.data)this.tesla.hass=this.data;g.append(b(this.tesla,"tesla"))}if(!f.has("vacuum")&&(u||this.room===this.place("vacuum"))&&this.config.vacuum?.startsWith("vacuum.")){if(this.vacuumCard=new Je,this.vacuumCard.setConfig({entity:this.config.vacuum,name:"Saugroboter"}),this.data)this.vacuumCard.hass=this.data;g.append(b(this.vacuumCard,"vacuum"))}{let _=this.config.printer?.prefix;if(!f.has("printer")&&(u||this.room===this.place("printer"))&&_){if(this.printerCard=new Qe,this.printerCard.setConfig({prefix:_,name:this.config.printer?.name}),this.data)this.printerCard.hass=this.data;g.append(b(this.printerCard,"printer"))}if(!f.has("network")&&this.config.network&&(u||this.room===this.place("network"))){if(this.networkCard=new et,this.networkCard.setConfig(this.config.network),this.data)this.networkCard.hass=this.data;g.append(b(this.networkCard,"network"))}this.cameraCard=void 0;let N=this.roomCameras();if(!f.has("camera")&&N.some((M)=>M.entity?.startsWith("camera."))){if(this.cameraCard=new qe,this.cameraCard.setConfig(N.length===1?N[0]:{cameras:N,layout:this.config.camera_layout||"tabs"}),this.data)this.cameraCard.hass=this.data;if(this.selectedCameras[this.room])this.cameraCard.selectEntity(this.selectedCameras[this.room]);this.cameraCard.addEventListener("flatwhite-camera-selected",(M)=>{this.selectedCameras[this.room]=M.detail.entity||""}),g.append(b(this.cameraCard,"camera"))}if(this.energyCard=void 0,!f.has("energy")&&this.config.energy?.statistic&&(u||this.room===this.place("energy"))){if(this.energyCard=new at,this.energyCard.setConfig(this.config.energy),this.data)this.energyCard.hass=this.data;g.append(b(this.energyCard,"energy"))}}let P=r("section","glances");if(!f.has("dishwasher")&&(u||this.room===this.place("dishwasher"))&&this.config.dishwasher&&!this.dishPrefix())this.glance(P,"Spülmaschine","mdi:dishwasher",this.config.dishwasher,"dishwasher");if(!f.has("vacuum")&&(u||this.room===this.place("vacuum"))&&this.config.vacuum&&!this.config.vacuum.startsWith("vacuum."))this.glance(P,"Saugroboter","mdi:robot-vacuum",this.config.vacuum,"vacuum");if(!f.has("tesla")&&(u||this.room===this.place("tesla"))&&this.config.car_battery&&!Ce(this.config.tesla))this.glance(P,"Tesla","mdi:car-electric-outline",this.config.car_battery,"car");if(P.childElementCount){if(x)P.style.order=String(ye.length);g.append(P)}if(!g.childElementCount){let _=r("div","empty-room");_.append(H("mdi:home-outline"),r("h2","","Hier gibt es noch nichts zu steuern"),r("p","","Geräte, die diesem Raum zugeordnet sind, erscheinen hier.")),g.append(_)}g.classList.toggle("room-page",!u);let T=r("div","service-error");T.hidden=!0,T.setAttribute("role","alert"),this.nodes.error=T,l.append(T);let z=r("nav","dock");z.setAttribute("aria-label","Räume");let W=[{id:"home",name:"Übersicht",icon:""},...this.config.rooms||[]];for(let _ of this.session?[]:W){let N=r("button","nav-item");N.type="button",N.append(r("span","nav-name",_.name));let M=r("span","room-count");M.setAttribute("aria-label","Lichter an"),N.append(M),N.classList.toggle("active",this.room===_.id),N.setAttribute("aria-current",this.room===_.id?"page":"false"),N.addEventListener("click",()=>{this.room=_.id,this.build(),this.update(),this.navs.find((D)=>D.id===_.id)?.button.focus()}),this.navs.push({button:N,id:_.id,count:M}),z.append(N)}let E=r("span","dock-pill");if(E.setAttribute("aria-hidden","true"),z.prepend(E),l.append(z),this.finishBuild(i,g,z,E),this.session){let _=this.session;Ji(i,l,{session:_,cancel:()=>void this.leaveCustomise(!1),done:()=>void this.leaveCustomise(!0),dismissFallback:()=>{_.fallback=void 0,this.rerender()},rooms:this.allRooms,areaRooms:this.areaRooms,hiddenRooms:this.config.customise?.rooms?.hidden||[],overviewOrder:[...ye].sort((N,M)=>v[N]-v[M]),overviewHidden:[...m],hiddenEntities:this.config.customise?.hidden_entities||[],lightsGrouping:this.config.lights_grouping,placement:(N)=>Xi(this.live().placement?.[N],this.foundPlacement?.[N]??Bn[N],this.allRooms.map((M)=>M.id)),hass:this.data,edit:(N,M)=>{let D=this.root.querySelector(".dock")?.scrollLeft??0;for(let R of N)_.add(R);Ui(mt(),ut(location.pathname),_.edits),this.rerender();let B=this.root.querySelector(".dock");if(B)B.scrollLeft=D;if(M)this.root.querySelector(M)?.focus()}})}}finishBuild(e,t,i,n){let a=[...e.querySelectorAll(".rail,.dock,.weather-compact,.light-tile,.glance,.media-card,.rooms-card"),...t.querySelectorAll(":scope>flatwhite-weather-card,:scope>flatwhite-coffee-card,:scope>flatwhite-tv-card,:scope>flatwhite-dishwasher-card,:scope>flatwhite-tesla-card,:scope>flatwhite-vacuum-card,:scope>flatwhite-printer-card,:scope>flatwhite-network-card,:scope>flatwhite-camera-card,:scope>flatwhite-energy-card,:scope>flatwhite-boiler-card,:scope>flatwhite-door-card,:scope>flatwhite-appliances-card,:scope>flatwhite-controls-card")];for(let l of a)if(!l.matches(".rail,.dock"))l.classList.add("tiltable");e.addEventListener("pointerdown",(l)=>{let c=l.composedPath().find((p)=>p instanceof HTMLElement&&p.classList?.contains("tiltable"));if(!c)return;c.classList.add("pressed");let h=()=>{c.classList.remove("pressed"),removeEventListener("pointerup",h),removeEventListener("pointercancel",h)};addEventListener("pointerup",h),addEventListener("pointercancel",h)}),this.lighting=new oi(e),this.lighting.setPanels(a);let s=matchMedia("(prefers-reduced-motion: reduce)").matches,o=this.pillFrom,d=this.shownRoom!==this.room;this.shownRoom=this.room,requestAnimationFrame(()=>{let l=i.querySelector(".nav-item.active");if(l){let h=()=>{l.scrollIntoView({block:"nearest",inline:"center"}),this.springPill(n,l.offsetLeft,l.offsetLeft+l.offsetWidth,s)};if(l.offsetWidth)h();else{let p=new ResizeObserver(()=>{if(l.offsetWidth&&l.isConnected)p.disconnect(),h()});p.observe(l)}}let c=e.querySelector(".rail");if(this.lenses.push(qt(i,this.root,{bezel:11,scale:44,blur:22})),c)this.lenses.push(qt(c,this.root,{bezel:12,scale:44,blur:18}));if(d&&!s)[...e.querySelector(".page-header").children,...t.children].forEach((p,g)=>p.animate([{opacity:0,transform:"translate3d(0,22px,0) scale(.965)",filter:"blur(10px)"},{opacity:1,transform:"none",filter:"blur(0)"}],{duration:760,delay:Math.min(g,9)*55,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"}))})}activities(){let e=[];{let c=this.data?.states||{};for(let p of this.config.doors?.doors||[]){let g=p.ring?c[p.ring]:void 0,u=g?new Date(g.entity_id.startsWith("event.")?g.state:g.last_changed||"").getTime():NaN;if(Number.isFinite(u)&&Date.now()-u<120000)e.push({key:`door:${p.name}`,tone:"amber",icon:"mdi:doorbell-video",title:"Es klingelt",detail:p.name,target:"flatwhite-door-card"})}let h=this.config.boiler;if(h?.entity){let p=c[h.entity];if(h.heating?c[h.heating]?.state==="on":!1)e.push({key:"boiler",tone:"amber",icon:"mdi:water-boiler",title:`Boiler heizt · ${Math.round(Number(p?.attributes.current_temperature))}°`,detail:`Ziel ${Math.round(Number(p?.attributes.temperature))}°`,target:"flatwhite-boiler-card"})}}let t=this.data?He(this.data,this.carConfig()):void 0,i=(c)=>c?this.entity(c)?.state:void 0,n=(this.config.lights||[]).filter((c)=>i(c.entity)==="on");if(n.length){let c=Date.now()-this.armedAll<4000;e.push({key:"lights",tone:"amber",icon:"mdi:lightbulb-on",title:`${n.length} ${n.length===1?"Licht":"Lichter"} an`,detail:c?"Nochmal tippen: alle aus":n.map((h)=>h.name).slice(0,2).join(", ")+(n.length>2?` +${n.length-2}`:""),control:{glyph:c?"mdi:check":"mdi:power",label:c?"Bestätigen: alle Lichter aus":"Alle Lichter ausschalten",run:()=>{if(Date.now()-this.armedAll>4000){this.armedAll=Date.now(),this.actSig="",this.update(),setTimeout(()=>{this.actSig="",this.update()},4100);return}this.armedAll=0;for(let h of n)this.run(h.entity,()=>this.data.callService(h.entity.split(".")[0],"turn_off",{entity_id:h.entity}))}}})}for(let c of this.config.media||[]){let h=this.entity(c.entity);if(h?.state!=="playing"||/tv/i.test(c.entity))continue;e.push({key:"media-"+c.entity,tone:"media",image:h.attributes.entity_picture,icon:"mdi:music",title:h.attributes.media_title||"Spielt",detail:[h.attributes.media_artist,c.name].filter(Boolean).join(" · "),target:".media-card",control:{glyph:"mdi:pause",label:`${c.name} pausieren`,run:()=>void this.run(c.entity,()=>this.data.callService("media_player","media_pause",{entity_id:c.entity}))}});break}for(let c of this.config.climate||[]){let h=this.entity(c.entity);if(!xe(h?.state)||h.state==="off")continue;let p=(this.config.rooms||[]).find((u)=>u.id===c.room)?.name,g=h.attributes.hvac_action==="heating"||h.state==="heat";e.push({key:`climate-${c.entity}`,tone:g?"amber":"blue",icon:g?"mdi:fire":h.state==="cool"||h.attributes.hvac_action==="cooling"?"mdi:snowflake":"mdi:air-conditioner",title:yt(h),detail:[c.name,p].filter((u,m,f)=>u&&f.indexOf(u)===m).join(" · "),target:".climate-section"})}let a=this.tvEntity(),s=this.entity(a);if(s&&!["off","unavailable","unknown","standby"].includes(s.state))e.push({key:"tv",tone:"indigo",icon:"mdi:television",title:"TV an",detail:s.attributes.media_title||s.attributes.source||"",target:"flatwhite-tv-card"});let o=this.dishPrefix();if(o){let c=i(`sensor.${o}_operation_state`),h=new Date(i(`sensor.${o}_program_finish_time`)||""),p=Number(i(`sensor.${o}_program_progress`));if(c==="run"||c==="pause"||c==="delayedstart"){let g=Number.isNaN(h.getTime())?NaN:Math.max(0,Math.round((h.getTime()-Date.now())/60000));e.push({key:"dish",tone:"blue",icon:"mdi:dishwasher",title:c==="pause"?"Spülmaschine pausiert":c==="delayedstart"?"Spülmaschine startet später":Number.isNaN(g)?"Spülmaschine läuft":`${g>=60?`${Math.floor(g/60)}h ${g%60}m`:`${g} min`} left`,detail:["Spülmaschine",Number.isFinite(p)?`${Math.round(p)}%`:""].filter(Boolean).join(" · "),target:"flatwhite-dishwasher-card"})}else if(c==="finished")e.push({key:"dish",tone:"blue",icon:"mdi:dishwasher",title:"Spülmaschine fertig",detail:"Bereit zum Ausräumen",target:"flatwhite-dishwasher-card"})}for(let c of this.config.lights||[])if(c.door&&i(c.door)==="on"){let h=(this.config.rooms||[]).find((p)=>p.id===c.room)?.name||c.name;e.push({key:`door-${c.door}`,tone:"amber",icon:"mdi:door-open",title:`${h} door open`,detail:c.name,target:".light-tile"})}{let c=this.config.printer?.prefix,h=c?i(`sensor.${c}_print_status`):void 0;if(c&&(h==="running"||h==="pause"||h==="prepare")){let p=Number(i(`sensor.${c}_print_progress`)),g=Number(i(`sensor.${c}_remaining_time`)),u=Number.isFinite(g)?Math.round(g*60):NaN;e.push({key:"print",tone:"teal",icon:"mdi:printer-3d-nozzle",title:h==="pause"?"Druck pausiert":h==="prepare"?"Druck startet":Number.isFinite(u)&&u>0?`${u>=60?`${Math.floor(u/60)}h ${u%60}m`:`${u} min`} left`:"Druckt",detail:["3D printer",Number.isFinite(p)?`${Math.round(p)}%`:""].filter(Boolean).join(" · "),target:"flatwhite-printer-card"})}}let d=this.entity(this.config.vacuum);if(d&&["cleaning","returning","paused","error"].includes(d.state)){let c=this.config.vacuum.split(".")[1],h=i(`sensor.${c}_current_room`);e.push({key:"vac",tone:d.state==="error"?"red":"teal",icon:"mdi:robot-vacuum",title:d.state==="cleaning"?"Saugroboter putzt":d.state==="returning"?"Saugroboter fährt heim":d.state==="paused"?"Saugroboter pausiert":"Saugroboter braucht Hilfe",detail:xe(h)?h:"Saugroboter",target:"flatwhite-vacuum-card"})}if(this.entity(this.config.coffee?.entity)?.state==="on")e.push({key:"coffee",tone:"crema",icon:"mdi:coffee",title:"Linea Micra on",detail:"Kaffeemaschine",target:"flatwhite-coffee-card"});if(this.config.energy&&this.data){for(let c of rn(this.data,this.config.energy))if(!(c.key==="charger"&&t?.active&&t.entity===this.config.energy.flow?.charger))e.push({...c,key:`energy-${c.key}`,target:"flatwhite-energy-card"})}if(this.data)for(let c of this.cameraConfigs()){let h=Jt(this.data,c);if(h)e.push({key:`camera:${c.entity}`,tone:"amber",icon:"mdi:cctv",title:`${h} erkannt`,detail:c.name||"Kamera",target:"flatwhite-camera-card"})}if(Ce(this.config.tesla)&&this.data){let c=ti(this.data,this.carConfig()),h=c.level??NaN;if(c.charging)e.push({key:"tesla",tone:"green",icon:"mdi:ev-station",title:`Lädt${t?.active?` · ${ce(t.power,this.data.locale?.language)} (wallbox)`:Number.isFinite(h)?` · ${Math.round(h)}%`:""}`,detail:c.name,target:"flatwhite-tesla-card"});else if(Number.isFinite(h)&&h<=20)e.push({key:"tesla",tone:"red",icon:"mdi:battery-alert-variant-outline",title:`Akku ${Math.round(h)}%`,detail:c.name,target:"flatwhite-tesla-card"})}return e}renderActivities(){let e=this.nodes.activities;if(!e)return;let t=this.room==="home"?this.activities():[],i=JSON.stringify(t.map((a)=>[a.key,a.title,a.detail,a.image,a.control?.glyph]));if(i===this.actSig)return;this.actSig=i;let n=new Set([...e.children].map((a)=>a.dataset.key));e.replaceChildren(...t.map((a)=>{let s=r("div",`activity tone-${a.tone}`);s.dataset.key=a.key;let o=r("button","activity-main");o.type="button";let d=r("span","activity-icon");if(a.image){let c=r("img");c.alt="",c.src=a.image,d.append(c),d.classList.add("art")}else d.append(H(a.icon||"mdi:circle"));let l=r("span","activity-text");if(l.append(r("span","activity-title",a.title),r("span","activity-detail",a.detail)),o.append(d,l),o.addEventListener("click",()=>{if(a.key.startsWith("camera:"))this.cameraCard?.selectEntity(a.key.slice(7));if(a.target)this.scrollGuard.ownScroll(()=>this.root.querySelector(a.target)?.scrollIntoView({behavior:"smooth",block:"center"}))}),s.append(o),a.control){let c=V(a.control.label,a.control.glyph,a.control.run,"activity-control");s.append(c)}if(!n.has(a.key)&&n.size+t.length>0&&!matchMedia("(prefers-reduced-motion: reduce)").matches)s.animate([{opacity:0,transform:"scale(.82)",filter:"blur(6px)"},{opacity:1,transform:"none",filter:"blur(0)"}],{duration:520,easing:"cubic-bezier(.3,1.35,.5,1)"});return s})),e.hidden=!t.length}buildRooms(){let e=r("article","rooms-card"),t=r("div","rooms-head");t.append(r("h2","","Räume")),this.nodes.roomsSummary=r("span","rooms-summary"),t.append(this.nodes.roomsSummary),e.append(t);let i=r("div","rooms-list");return(this.config.rooms||[]).forEach((n,a)=>{let s=r("div","room-row");s.style.setProperty("--room",On[a%On.length]);let o=r("button","room-open");o.type="button",o.setAttribute("aria-label",`${n.name} öffnen`);let d=r("span","room-icon");d.append(H(n.icon));let l=r("span","room-text"),c=r("span","room-detail");l.append(r("span","room-name",n.name),c),o.append(d,l),o.addEventListener("click",()=>{this.room=n.id,this.build(),this.update(),this.scrollGuard.ownScroll(()=>window.scrollTo({top:0,behavior:"smooth"}))});let h=r("span","room-lights"),p=V(`Lichter ${n.name} schalten`,"mdi:lightbulb-group-outline",()=>void this.toggleRoom(n.id),"room-toggle");s.append(o,h,p),i.append(s),this.roomRows.push({id:n.id,row:s,detail:c,count:h,toggle:p})}),e.append(i),e}roomActivity(e){let t=[],i=(n)=>n?this.entity(n)?.state:void 0;for(let n of this.config.media||[]){if(n.room!==e)continue;let a=i(n.entity);if(a==="playing")t.push(`${n.name.replace(/^Living room /,"")} playing`);else if(/tv/i.test(n.entity)&&a&&!["off","unavailable","unknown","standby"].includes(a))t.push("TV an")}for(let n of this.config.lights||[])if(n.room===e&&n.door&&i(n.door)==="on")t.push("Tür offen");for(let n of this.config.climate||[])if(n.room===e){let a=i(n.entity);if(a&&a!=="off"&&xe(a))t.push(`${n.name} ${yt(this.entity(n.entity)).toLowerCase()}`)}if(e===this.place("coffee")||e===this.place("dishwasher")){if(e===this.place("coffee")&&i(this.config.coffee?.entity)==="on")t.push("Kaffeemaschine an");let n=e===this.place("dishwasher")?this.dishPrefix():void 0,a=n?i(`sensor.${n}_operation_state`):void 0;if(a==="run")t.push("Spülmaschine läuft");else if(a==="finished")t.push("Spülmaschine fertig")}{let n=this.config.printer?.prefix;if(n&&e===this.place("printer")){let a=i(`sensor.${n}_print_status`),s=Number(i(`sensor.${n}_print_progress`));if(a==="running")t.push(Number.isFinite(s)?`Druckt ${Math.round(s)}%`:"Druckt");else if(a==="pause")t.push("Druck pausiert")}}if(e===this.place("vacuum")){let n=i(this.config.vacuum);if(n&&["cleaning","returning","paused","error"].includes(n))t.push(n==="cleaning"?"Saugroboter putzt":n==="returning"?"Saugroboter fährt heim":n==="paused"?"Saugroboter pausiert":"Saugroboter braucht Hilfe")}if(e===this.place("tesla")&&Ce(this.config.tesla)&&this.data){if(ti(this.data,this.carConfig()).charging)t.push(`${this.carConfig()?.name||"Auto"} charging`)}return t}async toggleRoom(e){let t=(this.config.lights||[]).filter((a)=>a.room===e&&xe(this.entity(a.entity)?.state));if(!t.length||!O(this.data))return;let i=t.some((a)=>this.entity(a.entity)?.state==="on"),n=t.filter((a)=>this.entity(a.entity)?.state==="on"===i);this.nodes.error.hidden=!0;for(let a of n)this.intend(a.entity,i?"off":"on");this.update(),await Promise.all(n.map((a)=>this.send(a.entity,i?"turn_off":"turn_on")))}renderRooms(){if(!this.roomRows.length)return;let e=0;for(let t of this.roomRows){let i=(this.config.lights||[]).filter((d)=>d.room===t.id),n=i.filter((d)=>this.entity(d.entity)?.state==="on"),a=this.roomActivity(t.id);if(n.length||a.length)e++;t.row.classList.toggle("lit",n.length>0),t.row.classList.toggle("busy",a.length>0),k(t.count,n.length?String(n.length):""),t.count.setAttribute("aria-label",`${n.length} von ${i.length} Lichtern an`),t.count.hidden=!n.length;let s=[...a],o=this.roomTemp(t.id);if(n.length)s.unshift(n.length===i.length&&i.length>1?"Alle Lichter an":`${n.length} ${n.length===1?"Licht":"Lichter"} an`);k(t.detail,[o,s.join(" · ")||(i.length?`${i.length} ${i.length===1?"Licht":"Lichter"}, all off`:"Ruhig")].filter(Boolean).join(" · ")),t.toggle.hidden=!i.length,t.toggle.classList.toggle("on",n.length>0),t.toggle.setAttribute("aria-pressed",String(n.length>0)),t.toggle.setAttribute("aria-label",n.length?`${i.length===1?"Licht":"Alle Lichter"} aus in ${t.id.replace(/_/g," ")}`:`${i.length===1?"Licht":"Alle Lichter"} an in ${t.id.replace(/_/g," ")}`),t.toggle.title=t.toggle.getAttribute("aria-label"),t.toggle.disabled=!O(this.data)}for(let t of this.groupToggles){let i=(this.config.lights||[]).filter((s)=>s.room===t.id),n=i.some((s)=>this.entity(s.entity)?.state==="on"),a=[...this.config.rooms||[],...this.allRooms].find((s)=>s.id===t.id)?.name||t.id;t.toggle.classList.toggle("on",n),t.toggle.setAttribute("aria-pressed",String(n)),G(t.toggle,"aria-label",`${i.length===1?"Licht":"Alle Lichter"} in ${a} ${n?"aus":"an"}`),t.toggle.title=t.toggle.getAttribute("aria-label"),t.toggle.disabled=!O(this.data)}if(this.nodes.roomsSummary)k(this.nodes.roomsSummary,e?`${e} aktiv`:"Alles ruhig")}buildMedia(){let e=r("article","media-card"),t=r("div","media-head");t.append(r("h2","","Musik & TV")),e.append(t);let i=r("div","speakers");i.setAttribute("role","radiogroup"),i.setAttribute("aria-label","Lautsprecher"),this.speakerButtons=[];for(let u of this.config.media||[]){if(this.room!=="home"&&u.room!==this.room)continue;let m=r("button","speaker");m.type="button",m.dataset.entity=u.entity,m.dataset.name=u.name,m.classList.toggle("left-out",!!this.config.customise?.hidden_entities?.includes(u.entity)),m.setAttribute("role","radio");let f=r("img","speaker-photo");f.alt="";let y=Ti(u,this.data),v=r("span","speaker-glyph");v.append(H(y.glyph)),Ei(f,y.files.map(Q),v),m.append(f,v,r("span","speaker-name",u.name.replace(/^Living room /,""))),m.addEventListener("click",()=>{this.selectedMedia=u.entity,this.update()}),this.speakerButtons.push({entity:u.entity,button:m}),i.append(m)}i.hidden=this.speakerButtons.length<(this.session?1:2),e.append(i);let n=r("div","media-display"),a=r("div","album"),s=r("img");s.alt="Aktuelles Albumcover",s.hidden=!0;let o=r("span","album-fallback");o.append(H("mdi:music")),a.append(s,o);let d=r("div","track");this.mediaNodes.title=r("div","track-title"),this.mediaNodes.artist=r("div","track-artist"),d.append(this.mediaNodes.title,this.mediaNodes.artist),n.append(a,d),e.append(n),this.mediaNodes.art=s,this.mediaNodes.fallback=o;let l=r("div","transport");this.mediaNodes.previous=V("Vorheriger Titel","mdi:skip-previous",()=>void this.media("media_previous_track")),this.mediaNodes.play=V("Abspielen / Pause","mdi:play",()=>void this.media("media_play_pause"),"play-button"),this.mediaNodes.next=V("Nächster Titel","mdi:skip-next",()=>void this.media("media_next_track")),l.append(this.mediaNodes.previous,this.mediaNodes.play,this.mediaNodes.next),e.append(l);let c=r("div","volume");c.append(H("mdi:volume-low"));let h=r("input");h.type="range",h.min="0",h.max="100",h.step="1",h.setAttribute("aria-label","Lautstärke");let p=Ie((u)=>void this.data?.callService("media_player","volume_set",{entity_id:this.selectedMedia,volume_level:u/100}).catch(()=>{}));h.addEventListener("input",()=>{this.mediaNodes.volumeText.textContent=h.value+"%",p(Number(h.value))}),h.addEventListener("change",()=>p(Number(h.value),!0)),this.mediaNodes.volume=h,this.mediaNodes.volumeText=r("span","volume-value"),c.append(h,this.mediaNodes.volumeText),e.append(c);let g=r("button","open-player","Player öffnen");return g.addEventListener("click",()=>q(this,this.selectedMedia)),e.append(g),e}glance(e,t,i,n,a){let s=r("button","glance");s.type="button",s.addEventListener("click",()=>q(this,n));let o=r("span","glance-icon");o.append(H(i));let d=r("div"),l=r("div","glance-state");d.append(r("span","glance-name",t),l);let c=r("span","glance-detail");s.append(o,d,c),e.append(s),this.glanceNodes.push({id:n,state:l,detail:c,kind:a})}optimistic=new Map;entity(e){let t=e?this.data?.states[e]:void 0,i=e?this.optimistic.get(e):void 0;if(!i||!t)return t;let n=i.brightness;if(t.state===i.state&&(n===void 0||i.state!=="on"||Math.abs(Number(t.attributes.brightness||0)-n)<=3)||Date.now()>i.until)return this.optimistic.delete(e),t;return{...t,state:i.state,attributes:{...t.attributes,...n!==void 0?{brightness:n}:{}}}}intend(e,t,i){this.optimistic.set(e,{state:t,brightness:i,until:Date.now()+4000})}async send(e,t,i={}){try{await this.data.callService(e.split(".")[0],t,{entity_id:e,...i})}catch{this.optimistic.delete(e),this.nodes.error.textContent="Das Licht hat nicht reagiert. Bitte nochmal versuchen.",this.nodes.error.hidden=!1,this.update()}}dimmers=new Map;dim(e,t,i=!1){let n=this.entity(e)?.state==="on";if(this.intend(e,"on",Math.round(t*2.55)),!n)this.update();let a=this.dimmers.get(e);if(!a)a=Ie((s)=>void this.send(e,"turn_on",{brightness_pct:s})),this.dimmers.set(e,a);if(a(t,i),i)this.update()}place(e){return this.config.placement?.[e]??Bn[e]}tvEntity(){if(this.config.tv)return this.config.tv;return(this.config.media||[]).find((e)=>/(^|[._ ])tv($|[._ ])/i.test(e.entity)||/\bTV\b/.test(e.name))?.entity}roomTemp(e){let t=Cn(this.data,e,this.config.temperatures,this.config.climate);return t===void 0?"":tt(t)}dishPrefix(){return this.config.dishwasher?.match(/^sensor\.(.+)_operation_state$/)?.[1]}update(){if(!this.nodes.page)return;this.scrollGuard.watch([this.root,...[this.coffee,this.tesla,this.vacuumCard,this.printerCard,this.networkCard,this.energyCard,this.cameraCard,this.tvCard,this.dishCard,this.weatherCard].map((p)=>p?.shadowRoot)]);let e=this.dark();this.nodes.page.classList.toggle("dark",e),this.nodes.page.classList.toggle("light",!e),this.nodes.page.style.colorScheme=e?"dark":"light";let t=gi.some(([p])=>p===this.prefs.backdrop)?this.prefs.backdrop:"stone";for(let[p]of gi)this.nodes.page.classList.toggle(`bd-${p}`,p===t);for(let p of this.swatches)p.button.classList.toggle("selected",p.id===t),p.button.setAttribute("aria-pressed",String(p.id===t));{let p=Mr(new Date().getHours()),g=this.nodes.sky;p.forEach((u,m)=>g.style.setProperty(`--c${(m+1)%5}`,u))}if(this.nodes.theme.setAttribute("aria-label",e?"Helles Design":"Dunkles Design"),this.nodes.theme.title=e?"Helles Design":"Dunkles Design",this.coffee){if(this.coffee.setAttribute("appearance",e?"dark":"light"),this.data)this.coffee.hass=this.data}if(this.tesla){if(this.tesla.setAttribute("appearance",e?"dark":"light"),this.data)this.tesla.hass=this.data}if(this.vacuumCard){if(this.vacuumCard.setAttribute("appearance",e?"dark":"light"),this.data)this.vacuumCard.hass=this.data}if(this.printerCard){if(this.printerCard.setAttribute("appearance",e?"dark":"light"),this.data)this.printerCard.hass=this.data}if(this.networkCard){if(this.networkCard.setAttribute("appearance",e?"dark":"light"),this.data)this.networkCard.hass=this.data}if(this.energyCard){if(this.energyCard.setAttribute("appearance",e?"dark":"light"),this.data)this.energyCard.hass=this.data}if(this.cameraCard){if(this.cameraCard.setAttribute("appearance",e?"dark":"light"),this.data)this.cameraCard.hass=this.data}for(let p of[this.tvCard,this.dishCard,this.weatherCard,...this.extras]){if(!p)continue;if(p.setAttribute("appearance",e?"dark":"light"),this.data)p.hass=this.data}let i=new Date,n=this.data?.locale?.language||navigator.language;k(this.nodes.date,new Intl.DateTimeFormat(n,{weekday:"long",day:"numeric",month:"long"}).format(i));let a=i.getHours(),s=this.room==="home"?`${a<12?"Guten Morgen":a<18?"Guten Tag":"Guten Abend"}${((p)=>p?`, ${p}`:"")(this.config.name||this.data?.user?.name?.split(" ")[0]||"")}.`:(this.config.rooms||[]).find((p)=>p.id===this.room)?.name||"Zuhause";k(this.nodes.greeting,s),k(this.nodes.clock,new Intl.DateTimeFormat(n,{hour:"2-digit",minute:"2-digit"}).format(i));let o=(this.config.lights||[]).filter((p)=>this.entity(p.entity)?.state==="on").length;k(this.nodes.summary,!O(this.data)?"Home Assistant ist getrennt. Steuerung nicht verfügbar.":this.room==="home"?`${o?`${o} ${o===1?"Licht ist":"Lichter sind"} an`:"Alle Lichter sind aus"}`:(()=>{let p=(this.config.lights||[]).filter((m)=>m.room===this.room),g=p.filter((m)=>this.entity(m.entity)?.state==="on").length,u=(this.config.media||[]).filter((m)=>m.room===this.room).length;return[this.roomTemp(this.room),p.length?`${g?`${g} an`:"Kein Licht an"} · ${p.length} ${p.length===1?"Licht":"Lichter"}`:"",u?`${u} ${u===1?"Lautsprecher oder Bildschirm":"Lautsprecher und Bildschirme"}`:""].filter(Boolean).join(" · ")||"Hier ist noch nichts verbunden"})()),k(this.nodes.connection,O(this.data)?"Home Assistant":"Getrennt");for(let p of this.navs)k(p.count,p.id==="home"?"":String((this.config.lights||[]).filter((g)=>g.room===p.id&&this.entity(g.entity)?.state==="on").length||""));let d=this.entity(this.config.weather),l=d?.state==="sunny"?"mdi:weather-sunny":d?.state==="rainy"||d?.state==="pouring"?"mdi:weather-rainy":d?.state==="clear-night"?"mdi:weather-night":"mdi:weather-partly-cloudy",c=ui(d?.attributes.temperature)?`${Math.round(Number(d?.attributes.temperature))}${d?.attributes.temperature_unit||"°C"}`:"—",h={partlycloudy:"Teilweise bewölkt","clear-night":"Klare Nacht",lightning:"Gewitter","lightning-rainy":"Gewitter",snowy:"Schnee",rainy:"Regen",pouring:"Starkregen",snowy_rainy:"Schneeregen",windy:"Windig",fog:"Nebel"}[d?.state||""]||Se(d?.state);U(this.nodes.weather,JSON.stringify([l,c,h]),()=>[H(l),r("span","weather-temperature",c),r("span","weather-description",h)]),this.nodes.weather.disabled=!d;for(let p of this.lightTiles){let g=this.entity(p.config.entity),u=O(this.data)&&xe(g?.state),m=g?.state==="on",f=this.litBefore.get(p.config.entity);if(this.litBefore.set(p.config.entity,m),f===!1&&m&&!matchMedia("(prefers-reduced-motion: reduce)").matches)p.toggle.animate([{boxShadow:"0 0 0 0 rgba(255,182,72,.75)"},{boxShadow:"0 0 0 34px rgba(255,182,72,0)"}],{duration:900,easing:"cubic-bezier(.16,1,.3,1)"}),p.element.animate([{filter:"brightness(1.25)"},{filter:"brightness(1)"}],{duration:900,easing:"cubic-bezier(.16,1,.3,1)"});if(p.element.classList.toggle("on",m),k(p.state,u?m?p.range&&typeof g?.attributes.brightness==="number"&&g.attributes.brightness>0?Math.round(g.attributes.brightness/255*100)+"%":"An":"Aus":"Nicht verfügbar"),p.toggle.disabled=!u,p.door){let y=this.entity(p.config.door)?.state;k(p.door,y==="on"?"Tür offen":y==="off"?"Tür zu":""),p.door.hidden=!p.door.textContent,p.door.classList.toggle("open",y==="on")}if(p.toggle.setAttribute("aria-label",`${p.config.name} ${m?"aus":"ein"}schalten`),p.toggle.setAttribute("aria-pressed",String(m)),p.range){let y=g?.attributes.supported_color_modes,v=Array.isArray(y)?y.some((b)=>b!=="onoff"):typeof g?.attributes.brightness==="number",x=Math.round(Number(g?.attributes.brightness||0)/255*100);if(p.range.disabled=!u||!v,!p.range.matches(":active"))p.range.value=String(Math.max(1,x));if(p.range.parentElement.hidden=!v,p.level&&!p.range.matches(":active"))k(p.level,m?x>0?x+"%":"An":"Aus")}}if(this.nodes.lightCount)k(this.nodes.lightCount,`${this.lightTiles.filter((p)=>this.entity(p.config.entity)?.state==="on").length} an`);if(this.mediaNodes.title){let p=this.entity(this.selectedMedia),g=O(this.data)&&xe(p?.state),u=p?.state==="playing",m=!!p?.attributes.media_title;k(this.mediaNodes.title,p?.attributes.media_title||(!g?"Nicht verfügbar":p?.state==="off"?"Player ist aus":"Es läuft nichts")),k(this.mediaNodes.artist,p?.attributes.media_artist||p?.attributes.media_album_name||(this.config.media||[]).find((S)=>S.entity===this.selectedMedia)?.name||"");for(let S of this.speakerButtons){let C=S.entity===this.selectedMedia;S.button.classList.toggle("selected",C),S.button.setAttribute("aria-checked",String(C));let L=this.entity(S.entity)?.state;S.button.classList.toggle("playing",L==="playing")}let f=p?.attributes.entity_picture,y=this.mediaNodes.art;if(y.hidden=!f,f&&y.getAttribute("src")!==f)y.src=f;this.mediaNodes.fallback.hidden=!!f;let v=Number(p?.attributes.supported_features||0);for(let[S,C]of[["previous",16],["next",32],["play",u?1:16384]]){let L=this.mediaNodes[S];L.disabled=!g||this.pending.has(this.selectedMedia)||!(v&C)||!u&&!m&&p?.state!=="paused"}U(this.mediaNodes.play,u?"pause":"play",()=>[H(u?"mdi:pause":"mdi:play")]),this.mediaNodes.play.setAttribute("aria-label",u?"Wiedergabe pausieren":"Wiedergabe fortsetzen");let x=this.mediaNodes.volume,b=Math.round(Number(p?.attributes.volume_level||0)*100);if(x.disabled=!g||!(v&4),this.root.activeElement!==x&&!x.matches(":active"))x.value=String(b),k(this.mediaNodes.volumeText,g?b+"%":"—")}for(let p of this.glanceNodes){let g=this.entity(p.id),u=Se(g?.state),m="";if(p.kind==="dishwasher"){let f=this.entity(this.config.dishwasher_progress);if(g?.state?.toLowerCase().includes("run")&&xe(f?.state))m=f.state+"%"}if(p.kind==="vacuum"){let f=g?.attributes.battery_level;m=ui(f)?f+"%":""}if(p.kind==="car")u=ui(g?.state)?g.state+"% battery":"Nicht verfügbar",m=Se(this.entity(this.config.car_charging)?.state);k(p.state,u),k(p.detail,m)}if(this.climateSection&&this.data)this.climateSection.data=this.data;this.renderActivities(),this.renderRooms(),st(this.root)}async run(e,t){if(this.pending.has(e)||!O(this.data))return;this.pending.add(e),this.nodes.error.hidden=!0,this.update();try{await t()}catch{this.nodes.error.textContent="Das Gerät hat nicht reagiert. Bitte nochmal versuchen.",this.nodes.error.hidden=!1}finally{this.pending.delete(e),this.update()}}async toggleLight(e){let t=this.entity(e.entity);if(!xe(t?.state)||!O(this.data))return;let i=t.state!=="on";this.nodes.error.hidden=!0,this.intend(e.entity,i?"on":"off"),this.update(),await this.send(e.entity,i?"turn_on":"turn_off")}async media(e){if(!xe(this.entity(this.selectedMedia)?.state))return;await this.run(this.selectedMedia,()=>this.data.callService("media_player",e,{entity_id:this.selectedMedia}))}}function xe(e){return!!e&&e!=="unknown"&&e!=="unavailable"}function ui(e){return e!==null&&e!==void 0&&e!==""&&Number.isFinite(Number(e))}function $r(e,t,i=[]){let n=new Set(t.map((l)=>l.id)),a=[...t,...i.filter((l)=>!n.has(l.id))],s=a.map((l)=>({room:l,lights:e.filter((c)=>c.room===l.id)})).filter((l)=>l.lights.length),o=new Set(a.map((l)=>l.id)),d=e.filter((l)=>!o.has(l.room));if(d.length)s.push({lights:d});return s}if(!customElements.get("flatwhite-coffee-card"))customElements.define("flatwhite-coffee-card",Ue);if(!customElements.get("flatwhite-tesla-card"))customElements.define("flatwhite-tesla-card",Ne);if(!customElements.get("flatwhite-vacuum-card"))customElements.define("flatwhite-vacuum-card",Je);if(!customElements.get("flatwhite-boiler-card"))customElements.define("flatwhite-boiler-card",Oe);if(!customElements.get("flatwhite-door-card"))customElements.define("flatwhite-door-card",We);if(!customElements.get("flatwhite-appliances-card"))customElements.define("flatwhite-appliances-card",Ke);if(!customElements.get("flatwhite-controls-card"))customElements.define("flatwhite-controls-card",je);if(!customElements.get("flatwhite-tv-card"))customElements.define("flatwhite-tv-card",Xe);if(!customElements.get("flatwhite-dishwasher-card"))customElements.define("flatwhite-dishwasher-card",Ze);if(!customElements.get("flatwhite-printer-card"))customElements.define("flatwhite-printer-card",Qe);if(!customElements.get("flatwhite-network-card"))customElements.define("flatwhite-network-card",et);if(!customElements.get("flatwhite-energy-card"))customElements.define("flatwhite-energy-card",at);if(!customElements.get("flatwhite-camera-card"))customElements.define("flatwhite-camera-card",qe);if(!customElements.get("flatwhite-weather-card"))customElements.define("flatwhite-weather-card",it);if(!customElements.get("flatwhite-home-card"))customElements.define("flatwhite-home-card",mi);var J=window.customCards||(window.customCards=[]);if(!J.some((e)=>e.type==="flatwhite-coffee-card"))J.push({type:"flatwhite-coffee-card",name:"La Marzocco",description:"Micra, original Mini and Mini R. Real finishes and machine controls.",preview:!0});if(!J.some((e)=>e.type==="flatwhite-tesla-card"))J.push({type:"flatwhite-tesla-card",name:"Tesla",description:"Battery, range, charging, lock, sentry, climate and quick actions for a Tesla Fleet car.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-vacuum-card"))J.push({type:"flatwhite-vacuum-card",name:"Saugroboter",description:"Live map, rooms, start / pause / dock and cleaning mode for Dreame and Mova vacuums.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-tv-card"))J.push({type:"flatwhite-tv-card",name:"TV",description:"Your TV showing today's Two of a Kind illustration, with power, volume, apps and sources.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-dishwasher-card"))J.push({type:"flatwhite-dishwasher-card",name:"Spülmaschine",description:"Progress, finish time, programs, options, start and stop for Home Connect dishwashers.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-printer-card"))J.push({type:"flatwhite-printer-card",name:"3D printer",description:"Progress, camera, temperatures and AMS filament for Bambu Lab printers.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-network-card"))J.push({type:"flatwhite-network-card",name:"Netzwerk",description:"Internet status, speed test and Tailscale devices.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-energy-card"))J.push({type:"flatwhite-energy-card",name:"Strom",description:"Your meter's latest day, hour by hour by rate, the week and the month.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-camera-card"))J.push({type:"flatwhite-camera-card",name:"Kamera",description:"A calm live view; for Tapo cameras also privacy, pan / tilt, saved positions and what to detect.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-weather-card"))J.push({type:"flatwhite-weather-card",name:"Wetter",description:"Now, the next hours and the week as temperature-range bars.",preview:!1});if(!J.some((e)=>e.type==="flatwhite-home-card"))J.push({type:"flatwhite-home-card",name:"Flatwhite Home",description:"A personal Home Assistant dashboard with rooms, lights, listening and coffee.",preview:!1});
