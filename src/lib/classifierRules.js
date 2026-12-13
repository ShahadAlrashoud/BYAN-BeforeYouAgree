// Which classifier labels the app may use. Decided before the final test run, from the
// category results that passed in every healthy training run (seed 1 rerun, seed 2, seed 42).
// Anything not listed here keeps the LLM's category.
export const CLASSIFIER_THRESHOLD = 0.7;

export const APPROVED_PAIRS = {
    ar: ["data_collection", "data_security", "user_choice_control"],
    en: ["international_transfers", "tracking_advertising"],
};

export function isApprovedLabel(lang, label) {
    return (APPROVED_PAIRS[lang] || []).includes(label);
}
