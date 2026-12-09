import Link from "next/link";

export default function NotFound() {
    return (
        <main style={{ minHeight: "70vh", display: "grid", placeItems: "center", padding: "72px 24px", textAlign: "center" }}>
            <div>
                <p style={{ margin: 0, fontWeight: 700, color: "#6366f1" }}>404</p>
                <h1 style={{ margin: "8px 0 12px", fontSize: "clamp(1.8rem, 4vw, 2.4rem)", fontWeight: 800 }}>
                    Page not found
                </h1>
                <p style={{ margin: "0 0 4px" }}>The page you're looking for doesn't exist or has moved.</p>
                <p dir="rtl" lang="ar" style={{ margin: "0 0 24px" }}>
                    الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
                </p>
                <Link href="/" style={{ color: "#6366f1", fontWeight: 600, textDecoration: "none" }}>
                    Back to home · الرجوع للرئيسية
                </Link>
            </div>
        </main>
    );
}