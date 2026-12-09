// Rate-limit helpers. Needs migrations/001_account_v2.sql (the rate_events table).
// Nothing here logs ip addresses, user ids or result contents. Keys are hashes (see src/lib/hashKey.js).
import { neon } from "@neondatabase/serverless";

const sql = (...args) => neon(process.env.DATABASE_URL)(...args);

/* ---------- Rate limiting ---------- */

export async function countEvents(key, kind, windowSeconds) {
    const rows = await sql`
    SELECT count(*)::int AS n,
           EXTRACT(EPOCH FROM (now() - min(created_at)))::float AS oldest_age
    FROM rate_events
    WHERE key = ${key} AND kind = ${kind}
      AND created_at > now() - (${windowSeconds} * interval '1 second')`;
    const n = rows[0]?.n || 0;
    const age = rows[0]?.oldest_age || 0;
    return { count: n, retryAfter: n ? Math.max(1, Math.ceil(windowSeconds - age)) : 0 };
}

export async function recordEvent(key, kind) {
    await sql`INSERT INTO rate_events (key, kind) VALUES (${key}, ${kind})`;
    await sql`DELETE FROM rate_events WHERE created_at < now() - interval '2 days'`;
}

export async function clearEvents(key, kind) {
    await sql`DELETE FROM rate_events WHERE key = ${key} AND kind = ${kind}`;
}

// "At most `max` per window": records the event when allowed
export async function takeToken(key, kind, max, windowSeconds) {
    const { count, retryAfter } = await countEvents(key, kind, windowSeconds);
    if (count >= max) return { ok: false, retryAfter };
    await recordEvent(key, kind);
    return { ok: true, retryAfter: 0 };
}
