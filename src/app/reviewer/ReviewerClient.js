"use client";

import { useCallback, useEffect, useState } from "react";

export default function ReviewerClient() {
    const [authState, setAuthState] = useState("checking"); // checking | locked | ready
    const [code, setCode] = useState("");
    const [codeError, setCodeError] = useState("");
    const [items, setItems] = useState([]);
    const [message, setMessage] = useState("");
    const [busyId, setBusyId] = useState(null);

    const loadItems = useCallback(async () => {
        setMessage("");
        const res = await fetch("/api/review/feedback?limit=50", { cache: "no-store" });
        if (res.status === 403) {
            setAuthState("locked");
            return;
        }
        if (!res.ok) {
            setMessage(`Could not load feedback (${res.status}).`);
            return;
        }
        const data = await res.json();
        setItems(data.items || []);
        setAuthState("ready");
    }, []);

    useEffect(() => {
        loadItems();
    }, [loadItems]);

    async function unlock(e) {
        e.preventDefault();
        setCodeError("");
        const res = await fetch("/api/provider-access", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code: code.trim() }),
        });
        if (!res.ok) {
            setCodeError("Invalid access code.");
            return;
        }
        setCode("");
        await loadItems();
    }

    async function decide(id, decision) {
        setBusyId(id);
        const res = await fetch("/api/review/feedback", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, decision }),
        });
        setBusyId(null);
        if (res.ok || res.status === 409) {
            setItems((prev) => prev.filter((it) => it.id !== id));
            if (res.status === 409) setMessage("This item was already reviewed.");
            return;
        }
        setMessage(`Could not save decision (${res.status}).`);
    }

    const wrap = { maxWidth: 820, margin: "0 auto", padding: "32px 20px", fontFamily: "system-ui, sans-serif" };
    const card = { border: "1px solid #e2e8f0", borderRadius: 12, padding: 16, marginBottom: 16, background: "#fff" };
    const btn = { padding: "8px 14px", borderRadius: 8, border: "1px solid #1e3a5f", cursor: "pointer", fontWeight: 600 };

    if (authState === "checking") {
        return <div style={wrap}><p>Loading…</p></div>;
    }

    if (authState === "locked") {
        return (
            <div style={wrap}>
                <h1>Feedback review</h1>
                <p>Enter the access code to continue.</p>
                <form onSubmit={unlock} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <input
                        type="password"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="Access code"
                        autoComplete="off"
                        style={{ padding: 10, borderRadius: 8, border: "1px solid #cbd5e1", minWidth: 220 }}
                    />
                    <button type="submit" style={btn} disabled={!code.trim()}>Unlock</button>
                </form>
                {codeError && <p role="alert" style={{ color: "#b91c1c" }}>{codeError}</p>}
            </div>
        );
    }

    return (
        <div style={wrap}>
            <h1>Feedback review</h1>
            <p style={{ color: "#475569", fontSize: 14 }}>
                Approve: the vote is correct and can be used for retraining.
                Reject: the vote is not usable.
            </p>
            <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
                <button type="button" style={btn} onClick={loadItems}>Refresh</button>
                <span>{items.length} unreviewed</span>
            </div>
            {message && <p role="status" style={{ color: "#b45309" }}>{message}</p>}

            {items.length === 0 && <p>No unreviewed feedback.</p>}

            {items.map((it) => (
                <div key={it.id} style={card}>
                    <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, fontSize: 14 }}>
                        <strong>{it.vote === "up" ? "👍 Helpful" : "👎 Not helpful"}</strong>
                        <span>Clause {it.clauseIndex}</span>
                    </div>
                    <div style={{ fontSize: 14, marginTop: 8 }}>
                        <div>Shown category: <code>{it.originalCategory || "—"}</code></div>
                        {it.suggestedCategory && (
                            <div>Suggested category: <code>{it.suggestedCategory}</code></div>
                        )}
                        {it.url && <div>Site: {it.url}</div>}
                        <div>
                            Result:{" "}
                            <a href={`/results?id=${it.analysisId}`} target="_blank" rel="noopener noreferrer">
                                open result
                            </a>
                        </div>
                    </div>
                    <blockquote style={{ margin: "12px 0", padding: "10px 12px", background: "#f8fafc", borderRadius: 8, fontStyle: "italic" }}>
                        {it.clause?.evidence || "(clause text unavailable)"}
                    </blockquote>
                    {it.clause?.plainExplanation && (
                        <p style={{ fontSize: 14, color: "#334155" }}>{it.clause.plainExplanation}</p>
                    )}
                    <div style={{ display: "flex", gap: 8 }}>
                        <button
                            type="button"
                            style={{ ...btn, background: "#1e3a5f", color: "#fff" }}
                            disabled={busyId === it.id}
                            onClick={() => decide(it.id, "approved")}
                        >
                            Approve
                        </button>
                        <button
                            type="button"
                            style={btn}
                            disabled={busyId === it.id}
                            onClick={() => decide(it.id, "rejected")}
                        >
                            Reject
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}