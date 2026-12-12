import { NextResponse } from "next/server";
import { getAnalysisById } from "@/database/db";
import { tokenFromRequest, ownsRecord } from "@/lib/resultOwner";

// Only the browser that ran the analysis can read its result. Anyone else gets the same "not found" answer.
export async function GET(request, { params }) {
    const { id } = await params;
    const record = await getAnalysisById(id);

    if (!record || !ownsRecord(record, tokenFromRequest(request))) {
        return NextResponse.json({ error: "Result not found." }, { status: 404 });
    }

    const safe = { ...record };
    delete safe.ownerHash;
    return NextResponse.json(safe, { status: 200 });
}
