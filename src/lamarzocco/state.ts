/** Truthful states: a missing ready timestamp never means the boiler is ready. */
export function parseTime(state: string | undefined) {
  if (!state || state === "unavailable" || state === "unknown") return undefined;
  const value = Date.parse(state);
  return Number.isFinite(value) ? value : undefined;
}
export function validState(state: string | undefined) {
  return !!state && state !== "unavailable" && state !== "unknown";
}
export function countdown(at: number, now: number) {
  const seconds = Math.max(0, Math.ceil((at - now) / 1000));
  return seconds >= 60 ? `${Math.ceil(seconds / 60)} Min.` : `${seconds} Sek.`;
}
export function boilerState(power: string | undefined, at: number | undefined, now: number) {
  if (power === "off") return "Aus";
  if (power !== "on") return "Nicht verfügbar";
  if (at === undefined) return "An";
  return at > now ? `Bereit in ${countdown(at, now)}` : "Bereit";
}
export function shotTime(start: number | undefined, now: number) {
  if (start === undefined || start > now) return undefined;
  const elapsed = Math.floor((now - start) / 1000);
  return `${Math.floor(elapsed / 60).toString().padStart(2, "0")}:${(elapsed % 60).toString().padStart(2, "0")}`;
}

export function boilerIndicator(status: string) {
  // Green reports an enabled boiler; detailed readiness stays in the text.
  return status === "Bereit" || status === "An" || status.startsWith("Bereit in") ? "ready" : "inactive";
}

/** The device reports empty/not-empty, never a measured tank level. */
export function waterTankStatus(state: string | undefined) {
  return state === "off" ? "OK" : state === "on" ? "Nachfüllen" : "Nicht verfügbar";
}
