-- Migration 004: human-in-the-loop feedback on individual findings (thumbs up / down + suggested category).
-- NOT run automatically. Review it, then run it once on the DEVELOPMENT branch first.
-- Safe to run more than once (every statement is IF NOT EXISTS). Matching down step: 004_add_finding_feedback.down.sql
-- Nothing here changes or deletes existing data.
--
-- There is no findings table: findings live inside analysis_results.record -> 'clauses' (a JSONB array).
-- A finding is therefore identified by (analysis_id, clause_index), with NO foreign key:
--   analysis_id:  analysis_results.id as text (the ?id= value on the results page)
--   clause_index: 0-based position in record.clauses (stable: translation merges by position)
--
-- Contains no IP addresses, user ids, emails or policy text:
--   voter_hash is a SHA-256 of the client IP + analysis id (same hashKey() as rate_events), used only so one
--   visitor has one vote per finding (a second vote replaces the first while it is not yet reviewed).
--   original_category is a snapshot of the category the AI gave, copied from the stored record by the server.
CREATE TABLE IF NOT EXISTS finding_feedback (
    id                 bigserial PRIMARY KEY,
    analysis_id        text NOT NULL,
    clause_index       integer NOT NULL CHECK (clause_index >= 0),
    vote               text NOT NULL CHECK (vote IN ('up', 'down')),
    suggested_category text,
    original_category  text,
    analysis_version   text,
    voter_hash         text NOT NULL,
    reviewed           boolean NOT NULL DEFAULT false,
    reviewer_decision  text CHECK (reviewer_decision IN ('approved', 'rejected')),
    reviewed_by        text,
    reviewed_at        timestamptz,
    created_at         timestamptz NOT NULL DEFAULT now(),
    -- A decision exists exactly when the row is reviewed
    CONSTRAINT finding_feedback_review_consistent CHECK (
        (reviewed = false AND reviewer_decision IS NULL) OR (reviewed = true AND reviewer_decision IS NOT NULL)
    )
);

CREATE INDEX IF NOT EXISTS finding_feedback_finding_idx ON finding_feedback (analysis_id, clause_index);
-- One vote per visitor per finding
CREATE UNIQUE INDEX IF NOT EXISTS finding_feedback_voter_idx ON finding_feedback (analysis_id, clause_index, voter_hash);
-- The reviewer queue: unreviewed rows, oldest first
CREATE INDEX IF NOT EXISTS finding_feedback_queue_idx ON finding_feedback (created_at) WHERE reviewed = false;
