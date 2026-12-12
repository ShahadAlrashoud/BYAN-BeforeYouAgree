import crypto from "crypto";
import { NextResponse } from "next/server";
import { setResultOwner } from "@/database/db";

// A random token kept in an HTTP-only cookie in the browser that ran the analysis.
// The server stores only a SHA-256 hash of it on the record, so the record alone cannot be used to open the result.
export const RESULT_OWNER_COOKIE = "byan_result_owner";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days, the same as the other cookies on the privacy page

export function newOwnerToken() {
    return crypto.randomBytes(32).toString("hex");
}

export function tokenFromRequest(request) {
    const value = request.cookies.get(RESULT_OWNER_COOKIE)?.value;
    return /^[a-f0-9]{64}$/.test(value || "") ? value : null;
}

export function ownerHash(token) {
    return crypto.createHash("sha256").update(token).digest("hex");
}

// True only when the record was made in this browser (its cookie matches the stored hash).
export function ownsRecord(record, token) {
    if (!record?.ownerHash || !token) return false;
    const a = Buffer.from(record.ownerHash);
    const b = Buffer.from(ownerHash(token));
    return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// Saves the owner on a result and returns the JSON answer with the cookie set (sliding 30 days).
export async function claimResult(id, token, extra = {}) {
    await setResultOwner(id, ownerHash(token));
    const response = NextResponse.json({ id, ...extra }, { status: 200 });
    response.cookies.set(RESULT_OWNER_COOKIE, token, {
        httpOnly: true,
        secure: true,
        sameSite: "lax",
        path: "/",
        maxAge: COOKIE_MAX_AGE,
    });
    return response;
}
