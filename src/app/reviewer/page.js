import { notFound } from "next/navigation";
import { aiFlags } from "@/lib/aiConfig";
import ReviewerClient from "./ReviewerClient";

export const metadata = {
    title: "Feedback review",
    robots: { index: false, follow: false },
};

export default function ReviewerPage() {
    if (!aiFlags().findingFeedback) notFound();
    return <ReviewerClient />;
}