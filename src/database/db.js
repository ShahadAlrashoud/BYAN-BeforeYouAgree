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