// Database helpers for finding feedback (thumbs up / down + suggested category) and the reviewer queue.
// Needs migrations/004_add_finding_feedback.sql. Server side only.
// Nothing here logs ip addresses or policy text; voter_hash is a SHA-256 made by the caller (hashKey).
import { neon } from "@neondatabase/serverless";

const sql = (...args) => neon(process.env.DATABASE_URL)(...args);

// One vote per visitor per finding. A second vote from the same visitor replaces the first ONLY while the
// first is still unreviewed; once a reviewer has decided, the row is left untouched (returns null).
export async function insertFeedback({
    analysisId,
    clauseIndex,
    vote,
    suggestedCategory = null,
    originalCategory = null,
    analysisVersion = null,
    voterHash,
}) {
    const rows = await sql`
    INSERT INTO finding_feedback
        (analysis_id, clause_index, vote, suggested_category, original_category, analysis_version, voter_hash)
    VALUES (${String(analysisId)}, ${clauseIndex}, ${vote}, ${suggestedCategory}, ${originalCategory},
            ${analysisVersion}, ${voterHash})
    ON CONFLICT (analysis_id, clause_index, voter_hash) DO UPDATE SET
        vote = EXCLUDED.vote,
        suggested_category = EXCLUDED.suggested_category,
        created_at = now()
    WHERE finding_feedback.reviewed = false
    RETURNING id`;
    return rows[0]?.id ?? null;
}

// Oldest unreviewed feedback first, with the finding itself (record.clauses[clause_index]) joined in,
// so the reviewer sees the evidence quote without a second request. clause is null if the result is gone.
export async function listUnreviewed(limit = 50) {
    const safeLimit = Math.min(Math.max(Number(limit) || 50, 1), 200);
    return sql`
    SELECT f.id, f.analysis_id, f.clause_index, f.vote, f.suggested_category, f.original_category,
           f.analysis_version, f.created_at,
           r.record -> 'clauses' -> f.clause_index AS clause,
           r.record ->> 'url' AS url
    FROM finding_feedback f
    LEFT JOIN analysis_results r ON r.id::text = f.analysis_id
    WHERE f.reviewed = false
    ORDER BY f.created_at ASC
    LIMIT ${safeLimit}`;
}

// Records the reviewer's decision. Only an unreviewed row can be decided (no silent overwrite of a decision).
// Returns true when a row was updated, false when it did not exist or was already reviewed.
export async function markReviewed({ id, decision, reviewedBy = null }) {
    const rows = await sql`
    UPDATE finding_feedback
    SET reviewed = true,
        reviewer_decision = ${decision},
        reviewed_by = ${reviewedBy},
        reviewed_at = now()
    WHERE id = ${id} AND reviewed = false
    RETURNING id`;
    return rows.length > 0;
}
