import crypto from "crypto";

// Reviewer access uses its own code (REVIEWER_CODE), separate from the paid tier's code.
// The cookie holds an HMAC keyed by that code, so changing REVIEWER_CODE signs every reviewer out.
export const REVIEWER_COOKIE = "byan_reviewer";
export const REVIEWER_COOKIE_MAX_AGE = 60 * 60 * 8; // 8 hours

function expectedToken() {
    const code = process.env.REVIEWER_CODE;
    if (!code) return null;
    return crypto.createHmac("sha256", code).update("byan-reviewer-v1").digest("hex");
}

function safeEqual(a, b) {
    const ab = Buffer.from(String(a));
    const bb = Buffer.from(String(b));
    if (ab.length !== bb.length) return false;
    return crypto.timingSafeEqual(ab, bb);
}

export function checkReviewerCode(code) {
    const expected = process.env.REVIEWER_CODE;
    if (!expected || typeof code !== "string") return false;
    return safeEqual(code.trim(), expected);
}

export function reviewerTokenFor() {
    return expectedToken();
}

export function isReviewer(request) {
    const expected = expectedToken();
    const given = request.cookies.get(REVIEWER_COOKIE)?.value;
    if (!expected || !given) return false;
    return safeEqual(given, expected);
}