import { neon } from "@neondatabase/serverless";

const sql = (...args) => neon(process.env.DATABASE_URL)(...args);

export async function saveResult(record) {
    await sql`
    INSERT INTO analysis_results (id, record)
    VALUES (${String(record.id)}, ${JSON.stringify(record)}::jsonb)
    ON CONFLICT (id) DO UPDATE SET record = EXCLUDED.record`;
    return record;
}

export async function getAnalysisById(id) {
    const rows = await sql`SELECT record FROM analysis_results WHERE id = ${String(id)} LIMIT 1`;
    return rows[0]?.record || null;
}

// Stores the owner hash on a result (see lib/resultOwner.js). Only the hash is kept, never the cookie token.
export async function setResultOwner(id, hash) {
    await sql`
    UPDATE analysis_results
    SET record = jsonb_set(record, '{ownerHash}', to_jsonb(${hash}::text))
    WHERE id = ${String(id)}`;
}
