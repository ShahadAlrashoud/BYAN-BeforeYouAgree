import { NextResponse } from "next/server";
import { aiFlags } from "@/lib/aiConfig";
import { providerFor, PROVIDER_COOKIE } from "@/lib/providerAccess";
import { listUnreviewed, markReviewed } from "@/lib/db/findingFeedback";

// Reviewer access uses the same access cookie as the "full" analysis tier (set by /api/provider-access).
function hasAccess(request) {
    return providerFor(request.cookies.get(PROVIDER_COOKIE)?.value) === "openai";
}

// Returns a response when the request may not continue, otherwise null.
function gate(request) {
    if (!aiFlags().findingFeedback) {
        return NextResponse.json({ error: "Not found." }, { status: 404 });
    }
    if (!hasAccess(request)) {
        return NextResponse.json(
            { error: "Access code required.", code: "access_required" },
            { status: 403 }
        );
    }
    return null;
}

function serverError(error) {
    console.error("REVIEW FEEDBACK API ERROR:", error);
    return NextResponse.json(
        {
            error: error instanceof Error
                ? error.message
                : "An unknown server error occurred."
        },
        { status: 500 }
    );
}

// GET /api/review/feedback?limit=50 -> { items: [...] }, oldest unreviewed first
export async function GET(request) {
    const blocked = gate(request);
    if (blocked) return blocked;

    try {
        const limit = Number(request.nextUrl.searchParams.get("limit")) || 50;
        const rows = await listUnreviewed(limit);
        const items = rows.map((r) => ({
            id: String(r.id), // bigserial comes back as a string; keep it a string end to end
            analysisId: r.analysis_id,
            clauseIndex: r.clause_index,
            vote: r.vote,
            suggestedCategory: r.suggested_category,
            originalCategory: r.original_category,
            analysisVersion: r.analysis_version,
            createdAt: r.created_at,
            url: r.url || null,
            clause: r.clause
                ? {
                    category: r.clause.category ?? null,
                    evidence: r.clause.evidence || r.clause.evidenceQuote || "",
                    plainExplanation: r.clause.plainExplanation || "",
                    severity: r.clause.severity || null,
                }
                : null,
        }));
        return NextResponse.json({ items }, { status: 200 });
    } catch (error) {
        return serverError(error);
    }
}

// POST /api/review/feedback { id, decision: "approved" | "rejected", reviewedBy? }
export async function POST(request) {
    const blocked = gate(request);
    if (blocked) return blocked;

    try {
        const body = await request.json().catch(() => null);
        const id = String(body?.id ?? "");
        const decision = body?.decision;
        const reviewedBy =
            typeof body?.reviewedBy === "string" && body.reviewedBy.trim()
                ? body.reviewedBy.trim().slice(0, 80)
                : "access-code";

        if (!/^\d{1,18}$/.test(id) || (decision !== "approved" && decision !== "rejected")) {
            return NextResponse.json(
                { error: "id (numeric) and decision ('approved' | 'rejected') are required." },
                { status: 400 }
            );
        }

        const updated = await markReviewed({ id, decision, reviewedBy });
        if (!updated) {
            return NextResponse.json(
                { error: "Feedback not found or already reviewed.", code: "already_reviewed" },
                { status: 409 }
            );
        }
        return NextResponse.json({ ok: true }, { status: 200 });
    } catch (error) {
        return serverError(error);
    }
}
