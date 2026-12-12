import ResultsClient from "./ResultsClient";

// The title and preview never read the saved result: only the browser that ran the analysis can open it.
export const metadata = {
    title: "Privacy analysis result | BYAN",
    description: "See the risks found in a privacy policy or terms of service.",
    robots: { index: false, follow: false },
};

export default function ResultsPage() {
    return <ResultsClient />;
}
