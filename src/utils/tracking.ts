import type { TrackingEvent } from "../types/quiz";
export function read(key: string, session = false): unknown {
  try {
    return JSON.parse(
      (session ? sessionStorage : localStorage).getItem("bp.v1." + key) ??
        "null",
    );
  } catch {
    return null;
  }
}
export function save(key: string, data: unknown, session = false) {
  try {
    (session ? sessionStorage : localStorage).setItem(
      "bp.v1." + key,
      JSON.stringify(data),
    );
    return true;
  } catch {
    return false;
  }
}
const query = new URLSearchParams(location.search);
const keys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
];
const cached = read("utm", true);
const fresh = keys.some((k) => query.has(k));
export const utm = Object.fromEntries(
  keys.map((k) => {
    const value = fresh
      ? query.get(k)
      : (cached as Record<string, unknown> | null)?.[k];
    return [k, typeof value === "string" ? value.slice(0, 200) : ""];
  }),
);
save("utm", utm, true);
declare global {
  interface Window {
    fbq?: (
      action: "track",
      event: TrackingEvent["event"],
      payload: TrackingEvent["payload"],
    ) => void;
  }
}

const past = read("events", true);
export const events: TrackingEvent[] = Array.isArray(past)
  ? past
      .slice(-100)
      .filter(
        (e) =>
          typeof e?.event === "string" &&
          typeof e.time === "string" &&
          e.payload &&
          e.utm,
      )
  : [];
export function resetLog() {
  events.length = 0;
  save("events", events, true);
}

export function trackPixelEvent(
  event: TrackingEvent["event"],
  payload: TrackingEvent["payload"] = {},
) {
  if (typeof window.fbq === "function") {
    try {
      window.fbq("track", event, payload);
      return;
    } catch {
      // Keep the quiz usable if the external integration fails.
    }
  }
  const item: TrackingEvent = {
    event,
    time: new Date().toISOString(),
    payload: { ...payload },
    utm: Object.fromEntries(Object.entries(utm).filter(([, value]) => value)),
  };
  events.push(item);
  if (events.length > 100) events.shift();
  save("events", events, true);
  console.log("[Simulasi Meta Pixel]", item);
}
