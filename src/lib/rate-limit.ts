/**
 * A small in-memory sliding-window limiter for the chat endpoint.
 *
 * Each serverless instance keeps its own counters, so this is a speed bump
 * rather than a hard guarantee. It stops one visitor from running up the
 * model bill, and the global cap bounds spend if the endpoint gets scraped.
 * For stricter limits, swap this for Vercel's firewall rate limiting or a
 * shared store such as Upstash Redis.
 */

type Window = { hits: number[] };

const PER_VISITOR = { limit: 20, windowMs: 10 * 60_000 };
const GLOBAL = { limit: 400, windowMs: 60 * 60_000 };

const visitors = new Map<string, Window>();
const global: Window = { hits: [] };

function prune(w: Window, now: number, windowMs: number) {
  while (w.hits.length && now - w.hits[0] > windowMs) w.hits.shift();
}

export function checkRateLimit(key: string, now = Date.now()) {
  prune(global, now, GLOBAL.windowMs);
  if (global.hits.length >= GLOBAL.limit) {
    return { ok: false as const, retryAfter: 600 };
  }

  const w = visitors.get(key) ?? { hits: [] };
  prune(w, now, PER_VISITOR.windowMs);
  if (w.hits.length >= PER_VISITOR.limit) {
    const retryAfter = Math.ceil(
      (PER_VISITOR.windowMs - (now - w.hits[0])) / 1000,
    );
    return { ok: false as const, retryAfter };
  }

  w.hits.push(now);
  global.hits.push(now);
  visitors.set(key, w);

  // Keep the map from growing without bound on a long-lived instance.
  if (visitors.size > 5_000) {
    for (const [k, v] of visitors) {
      prune(v, now, PER_VISITOR.windowMs);
      if (!v.hits.length) visitors.delete(k);
    }
  }
  return { ok: true as const };
}
