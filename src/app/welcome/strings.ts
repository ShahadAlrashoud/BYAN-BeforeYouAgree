export const welcomeStrings = {
    en: {
        title: "Understand a privacy policy before you agree to it",
        intro: "Paste a link to a website's Privacy Policy or Terms of Service. BYAN shows the clauses that may affect you, each with a word-for-word quote.",
        allowance: "Each visitor can run one new analysis per day. Results BYAN has already analyzed recently open without using it. No sign-up is needed.",
        tryIt: "Try it",
        demoTitle: "See an example",
        demoLabel: "Example, not a real analysis",
        demoScoreLabel: "Risk score",
        demoLevel: "Moderate Risk",
        scaleLow: "Low risk",
scaleHigh: "High risk",
        demoSummaryLabel: "Summary",
        demoSummary: "This fictional service shares some data with partners and keeps data for an unlimited time.",
        demoFindingsTitle: "Findings & evidence",
        demoFindingsIntro: "Each finding is linked to a quote from the example policy.",
        demoOriginal: "Original text",
        demoMeaning: "What it means",
        demoWhy: "Why it's a risk",
        demoAction: "What you can do",
        demoExampleTag: "Illustrative quote, not from a real policy",
        levelMedium: "Risk: Medium",
        demoFindings: [
            {
                category: "Third-party sharing",
                clause: "Clause 4",
                quote: "We may share your information with our partners for advertising and analytics.",
                meaning: "Your data may be sent to other companies.",
                why: "Partners can use your data for their own purposes, and you have no direct control over that.",
                action: "Check whether the service lets you opt out of sharing for advertising and analytics.",
            },
            {
                category: "Data retention",
                clause: "Clause 5",
                quote: "We keep your information for as long as we consider it useful.",
                meaning: "Your data may be stored for an unlimited time.",
                why: "The service decides when data is no longer useful, and you are not told when that happens.",
                action: "Ask the service to delete your data, and check whether your account settings allow it.",
            },
        ],
        demoNote: "Illustration only. Nothing here was analyzed or saved.",
        disclaimerLink: "Read the disclaimer",
        howTitle: "How BYAN works",
        howCta: "Learn more",
        linksLabel: "More links",
        cardsTitle: "Recently analyzed websites",
        viewAll: "View all",
    },
    ar: {
        // [AR review pending]
        title: "افهم سياسة الخصوصية قبل أن توافق عليها",
        intro: "ألصق رابط سياسة الخصوصية أو شروط الخدمة لأي موقع. يعرض بيان البنود التي قد تؤثر عليك، ومع كل بند اقتباس حرفي من النص الأصلي.",
        allowance: "يمكن لكل زائر إجراء تحليل جديد واحد في اليوم. النتائج التي حللها بيان مؤخرًا تُفتح دون استهلاكه. لا حاجة إلى التسجيل.",
        tryIt: "جرّب الآن",
        demoTitle: "شاهد مثالًا",
        demoLabel: "مثال، وليس تحليلًا حقيقيًا",
        demoScoreLabel: "درجة المخاطر", // [AR review pending]
        demoLevel: "خطر متوسط", // [AR review pending]
     
scaleLow: "خطر منخفض", // [AR review pending]
scaleHigh: "خطر عالٍ", // [AR review pending]  
        demoSummaryLabel: "الملخص", // [AR review pending]
        demoSummary: "هذه الخدمة الوهمية تشارك بعض البيانات مع شركاء وتحتفظ بها لمدة غير محددة.",
        demoFindingsTitle: "النتائج والأدلة", // [AR review pending]
        demoFindingsIntro: "كل نتيجة مرتبطة باقتباس من سياسة توضيحية.", // [AR review pending]
        demoOriginal: "النص الأصلي", // [AR review pending]
        demoMeaning: "ماذا يعني", // [AR review pending]
        demoWhy: "لماذا هو خطر", // [AR review pending]
        demoAction: "ماذا تفعل", // [AR review pending]
        demoExampleTag: "اقتباس توضيحي، وليس من سياسة حقيقية", // [AR review pending]
        levelMedium: "الخطر: متوسط", // [AR review pending]
        demoFindings: [
            {
                category: "المشاركة مع أطراف ثالثة",
                clause: "البند 4", // [AR review pending]
                quote: "قد نشارك معلوماتك مع شركائنا لأغراض الإعلان والتحليلات.",
                meaning: "قد تُرسل بياناتك إلى شركات أخرى.", // [AR review pending]
                why: "يستطيع الشركاء استخدام بياناتك لأغراضهم الخاصة، وليس لديك تحكم مباشر في ذلك.", // [AR review pending]
                action: "تحقق مما إذا كانت الخدمة تتيح لك إيقاف المشاركة لأغراض الإعلان والتحليلات.", // [AR review pending]
            },
            {
                category: "الاحتفاظ بالبيانات",
                clause: "البند 5", // [AR review pending]
                quote: "نحتفظ بمعلوماتك طالما رأينا أنها مفيدة.",
                meaning: "قد تبقى بياناتك مخزنة لمدة غير محددة.", // [AR review pending]
                why: "الخدمة هي من تقرر متى تصبح البيانات غير مفيدة، ولا تُبلَّغ بذلك.", // [AR review pending]
                action: "اطلب حذف بياناتك، وتحقق مما إذا كانت إعدادات حسابك تتيح ذلك.", // [AR review pending]
            },
        ],
        demoNote: "توضيح فقط. لم يُحلَّل شيء ولم يُحفظ شيء.",
        disclaimerLink: "اقرأ إخلاء المسؤولية",
        howTitle: "كيف يعمل بيان", // [AR review pending]
        howCta: "اعرف المزيد", // [AR review pending]
        linksLabel: "روابط إضافية", // [AR review pending]
        cardsTitle: "مواقع حُللت مؤخرًا",
        viewAll: "عرض الكل",
    },
} as const;