"use client";

import { useEffect } from "react";

export default function ErrorPage({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main style={{ minHeight: "70vh", display: "grid", placeItems: "center", padding: "72px 24px", textAlign: "center" }}>
            <div>
                <h1 style={{ margin: "0 0 12px", fontSize: "clamp(1.8rem, 4vw, 2.4rem)", fontWeight: 800 }}>
                    Something went wrong
                </h1>
                <p dir="rtl" lang="ar" style={{ margin: "0 0 24px" }}>حدث خطأ ما.</p>
                <button
                    type="button"
                    onClick={() => reset()}
                    style={{
                        padding: "10px 20px",
                        borderRadius: 10,
                        border: "none",
                        background: "#6366f1",
                        color: "#fff",
                        fontWeight: 600,
                        cursor: "pointer",
                    }}
                >
                    Try again · حاول مرة أخرى
                </button>
            </div>
        </main>
    );
}