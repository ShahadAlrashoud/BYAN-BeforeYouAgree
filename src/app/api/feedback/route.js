import { NextResponse } from "next/server";
import { aiFlags, aiLimits } from "@/lib/aiConfig";
import { getClientIp } from "@/lib/clientIp";
import { takeToken } from "@/database/accountDb";
import { hashKey } from "@/lib/hashKey";
import { getAnalysisById } from "@/database/db";
import { insertFeedback } from "@/lib/db/findingFeedback";
import { FINDING_CATEGORY_KEYS } from "@/lib/findingCategories";

const MAX_ID_LENGTH = 100;

// A visitor's vote on one finding: { analysisId, clauseIndex, vote: "up" | "down", suggestedCategory? }.
// suggestedCategory is only kept with a "down" vote and must be one of FINDING_CATEGORIES (a key, not a label).
export async function POST(request) {
    if (!aiFlags().findingFeedback) {
        return NextResponse.json({ error: "Not found." }, { status: 404 });
    }

    try {
        const body = await request.json().catch(() => null);
        const analysisId = typeof body?.analysisId === "string" ? body.analysisId.trim() : "";
        const clauseIndex = body?.clauseIndex;
        const vote = body?.vote;
        const rawCategory = body?.suggestedCategory;

        if (
            !analysisId ||
            analysisId.length > MAX_ID_LENGTH ||
            !Number.isInteger(clauseIndex) ||
            clauseIndex < 0 ||
            (vote !== "up" && vote !== "down")
        ) {
            return NextResponse.json(
                { error: "analysisId (string), clauseIndex (integer >= 0) and vote ('up' | 'down') are required." },
                { status: 400 }
            );
        }

        let suggestedCategory = null;
        if (vote === "down" && rawCategory !== undefined && rawCategory !== null && rawCategory !== "") {
            if (typeof rawCategory !== "string" || !FINDING_CATEGORY_KEYS.has(rawCategory)) {
                return NextResponse.json({ error: "Unknown category.", code: "bad_category" }, { status: 400 });
            }
            suggestedCategory = rawCategory;
        }

        // Per-IP limit (hashed key in rate_events). Fails open if the counter cannot be read, like the other limits.
        const ip = getClientIp(request);
        const { feedbackPerMinute } = aiLimits();
        if (feedbackPerMinute > 0) {
            let slot = { ok: true };
            try {
                slot = await takeToken(hashKey(ip), "finding_feedback", feedbackPerMinute, 60);
            } catch {
                console.error("FEEDBACK RATE LIMIT CHECK FAILED");
            }
            if (!slot.ok) {
                return NextResponse.json(
                    { error: "Too many requests. Try again in a moment.", code: "busy", reason: "feedback_ip" },
                    { status: 429, headers: { "Retry-After": String(slot.retryAfter || 60) } }
                );
            }
        }

        // The finding must exist. Its category is copied from the stored record, never from the request.
        const record = await getAnalysisById(analysisId);
        const finding = Array.isArray(record?.clauses) ? record.clauses[clauseIndex] : null;
        if (!finding) {
            return NextResponse.json({ error: "Finding not found." }, { status: 404 });
        }

        const id = await insertFeedback({
            analysisId,
            clauseIndex,
            vote,
            suggestedCategory,
            originalCategory: typeof finding.category === "string" ? finding.category.slice(0, 200) : null,
            analysisVersion: typeof record.analysisVersion === "string" ? record.analysisVersion : null,
            // Salted with the analysis id, so the same visitor cannot be linked across different results
            voterHash: hashKey(`${ip}:${analysisId}`),
        });

        // id is null when this visitor's earlier vote on the finding was already reviewed (left unchanged)
        return NextResponse.json({ ok: true, updated: id !== null }, { status: 200 });
    } catch (error) {
        console.error("FEEDBACK API ERROR:", error);
        return NextResponse.json(
            {
                error: error instanceof Error
                    ? error.message
                    : "An unknown server error occurred."
            },
            { status: 500 }
        );
    }
}
