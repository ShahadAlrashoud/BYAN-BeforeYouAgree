// Exports reviewer-approved finding feedback as training rows (same columns as training_data_v5.csv).
//
// Usage:
//   DATABASE_URL=... node scripts/export-approved-feedback.mjs \
//       --test-csv path/to/test_texts_source.csv --out feedback_training.csv
//
// Rules (decided before any results):
//   - Only reviewed rows with reviewer_decision = 'approved' are exported. Rejected and unreviewed rows are skipped.
//   - vote 'down' + approved: the reviewer agreed the AI label was wrong, so the suggested category is the label.
//   - vote 'up' + approved: the reviewer agreed the AI label was right, so the original category is the label.
//   - The label must be one of the app's categories. Anything else is skipped and counted.
//   - A sentence that appears in the fixed test set is skipped, so the test set never leaks into training.
//   - Every row is split = 'train'. Feedback never goes into the test set.
//   - consensus = 'reviewed' (a human approved it). The training script's English filter must keep this value.
import { neon } from "@neondatabase/serverless";
import { readFileSync, writeFileSync } from "node:fs";

const VALID = new Set([
    "breach_notification", "data_access_deletion", "data_collection", "data_retention", "data_security",
    "international_transfers", "other", "third_party_sharing", "tracking_advertising", "user_choice_control",
    "selling_personal_data", "sensitive_data", "user_rights_limitation", "policy_changes",
]);

function arg(name) {
    const i = process.argv.indexOf(name);
    return i > -1 ? process.argv[i + 1] : null;
}

// Minimal CSV reader for the test file: takes the text column (named "text") from the rows with split = test.
function testTexts(path) {
    const lines = readFileSync(path, "utf8").split(/\r?\n/);
    const header = parseLine(lines[0]);
    const ti = header.indexOf("text");
    const si = header.indexOf("split");
    const out = new Set();
    for (const line of lines.slice(1)) {
        if (!line.trim()) continue;
        const cells = parseLine(line);
        if (si === -1 || cells[si] === "test") out.add(normalize(cells[ti] || ""));
    }
    return out;
}

function parseLine(line) {
    const cells = [];
    let cur = "", quoted = false;
    for (let i = 0; i < line.length; i++) {
        const c = line[i];
        if (quoted) {
            if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; }
            else if (c === '"') quoted = false;
            else cur += c;
        } else if (c === '"') quoted = true;
        else if (c === ",") { cells.push(cur); cur = ""; }
        else cur += c;
    }
    cells.push(cur);
    return cells;
}

function normalize(s) {
    return String(s).replace(/\s+/g, " ").trim().toLowerCase();
}

function csvCell(v) {
    const s = String(v ?? "");
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

async function main() {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
    const testCsv = arg("--test-csv");
    const outPath = arg("--out") || "feedback_training.csv";
    const excludeText = testCsv ? testTexts(testCsv) : new Set();

    const sql = neon(process.env.DATABASE_URL);
    const rows = await sql`
        SELECT f.analysis_id, f.clause_index, f.vote, f.suggested_category, f.original_category,
               r.record ->> 'lang' AS lang,
               r.record -> 'clauses' -> f.clause_index ->> 'evidence' AS evidence,
               r.record -> 'clauses' -> f.clause_index ->> 'evidenceQuote' AS evidence_quote
        FROM finding_feedback f
        LEFT JOIN analysis_results r ON r.id::text = f.analysis_id
        WHERE f.reviewed = true AND f.reviewer_decision = 'approved'
        ORDER BY f.id`;

    const stats = { approved: rows.length, exported: 0, skipped_no_text: 0, skipped_bad_label: 0, skipped_in_test: 0, skipped_bad_lang: 0 };
    const out = ["lang,text,group,category,consensus,source,split,risk"];
    const seen = new Set();

    for (const r of rows) {
        const text = (r.evidence || r.evidence_quote || "").trim();
        if (!text) { stats.skipped_no_text++; continue; }

        const label = r.vote === "down" ? r.suggested_category : r.original_category;
        if (!VALID.has(label)) { stats.skipped_bad_label++; continue; }

        const lang = r.lang === "ar" || r.lang === "en" ? r.lang : null;
        if (!lang) { stats.skipped_bad_lang++; continue; }

        const key = normalize(text);
        if (excludeText.has(key)) { stats.skipped_in_test++; continue; }
        if (seen.has(`${lang}|${key}|${label}`)) continue; // same sentence, same label: keep one copy
        seen.add(`${lang}|${key}|${label}`);

        out.push([
            lang, text, r.analysis_id, label, "reviewed", "reviewed_feedback", "train",
            label === "other" ? 0 : 1,
        ].map(csvCell).join(","));
        stats.exported++;
    }

    writeFileSync(outPath, out.join("\n") + "\n", "utf8");
    console.log(JSON.stringify({ out: outPath, ...stats }, null, 2));
}

main().catch((e) => { console.error("EXPORT FAILED:", e.message); process.exit(1); });
