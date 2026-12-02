// src/lib/db/findingFeedback.js
import { neon } from "@neondatabase/serverless";

const sql = (...args) => neon(process.env.DATABASE_URL)(...args);

export async function insertFeedback({ findingId, vote, suggestedCategory = null }) {
    const rows = await sql`
    INSERT INTO finding_feedback (finding_id, vote, suggested_category)
    VALUES (${findingId}, ${vote}, ${suggestedCategory})
    RETURNING *`;
    return rows[0];
}

export async function listUnreviewed(limit = 50) {
    const rows = await sql`
    SELECT *
    FROM finding_feedback
    WHERE reviewed = FALSE
    ORDER BY created_at ASC
    LIMIT ${limit}`;
    return rows;
}

export async function markReviewed({ id, decision, reviewedBy }) {
    const rows = await sql`
    UPDATE finding_feedback
    SET reviewed = TRUE,
        reviewer_decision = ${decision},
        reviewed_by = ${reviewedBy},
        reviewed_at = now()
    WHERE id = ${id}
    RETURNING *`;
    return rows[0];
}