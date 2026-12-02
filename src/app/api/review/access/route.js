import { NextResponse } from "next/server";
import { aiFlags } from "@/lib/aiConfig";
import {
    checkReviewerCode,
    isReviewer,
    reviewerTokenFor,
    REVIEWER_COOKIE,
    REVIEWER_COOKIE_MAX_AGE,
} from "@/lib/reviewerAccess";

function off() {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
}

// Is this visitor a reviewer? The reviewer page uses this on load.
export async function GET(request) {
    if (!aiFlags().findingFeedback) return off();
    return NextResponse.json({ unlocked: isReviewer(request) });
}

// Checks the reviewer code and sets the reviewer cookie.
export async function POST(request) {
    if (!aiFlags().findingFeedback) return off();
    const body = await request.json().catch(() => null);
    if (!checkReviewerCode(body?.code)) {
        return NextResponse.json({ error: "Invalid code." }, { status: 403 });
    }
    const response = NextResponse.json({ ok: true });
    response.cookies.set(REVIEWER_COOKIE, reviewerTokenFor(), {
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        path: "/",
        maxAge: REVIEWER_COOKIE_MAX_AGE,
    });
    return response;
}

export async function DELETE() {
    const response = NextResponse.json({ ok: true });
    response.cookies.delete(REVIEWER_COOKIE);
    return response;
}