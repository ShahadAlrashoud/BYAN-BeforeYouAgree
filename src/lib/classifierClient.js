// Calls the BYAN classifier (Hugging Face Space). Used only by the custom tier.
// Throws on any problem; the caller falls back to the LLM's own category.
const TIMEOUT_MS = 20000;
const MAX_SENTENCES = 200;

export async function classifyClauses(texts) {
    const base = process.env.CLASSIFIER_URL;
    if (!base) throw new Error("CLASSIFIER_URL is not set");

    const sentences = texts.slice(0, MAX_SENTENCES).map((t) => String(t || ""));
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
        const res = await fetch(`${base.replace(/\/$/, "")}/classify`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sentences }),
            signal: controller.signal,
        });
        if (!res.ok) throw new Error(`Classifier returned status ${res.status}`);

        const data = await res.json();
        const items = Array.isArray(data?.items) ? data.items : null;
        if (!items || items.length !== sentences.length) {
            throw new Error("Classifier returned an unexpected response");
        }
        return items.map((item) => ({ label: String(item.label), score: Number(item.score) }));
    } finally {
        clearTimeout(timer);
    }
}
