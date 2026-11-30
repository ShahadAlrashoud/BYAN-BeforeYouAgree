// Visible strings for the welcome page. English (en) and Arabic (ar).
// [AR review pending] every Arabic string in this file must be approved by a native speaker.
export const welcomeStrings = {
    en: {
        title: "Understand a privacy policy before you agree to it",
        intro: "Paste a link to a website's Privacy Policy or Terms of Service. BYAN shows the clauses that may affect you, each with a word-for-word quote.",
        allowance: "Each visitor can run one new analysis per day. Results BYAN has already analyzed recently open without using it. No sign-up is needed.",
        tryIt: "Try it",
        tourLink: "Take a quick tour",

        miniTitle: "Sample analysis",
        exampleBadge: "Example",
        demoScoreLabel: "Risk score",
        demoLevel: "Moderate Risk",
        demoSummary: "This fictional service shares some data with partners and keeps data for an unlimited time.",
        levelMedium: "Risk: Medium",
        demoFindings: [
            {
                category: "Third-party sharing",
                clause: "Clause 4",
                meaning: "Your data may be sent to other companies.",
            },
            {
                category: "Data retention",
                clause: "Clause 5",
                meaning: "Your data may be stored for an unlimited time.",
            },
        ],

        howHeading: "How It Works",
        howSteps: [
            { title: "Enter a URL", text: "Paste any website's address." },
            { title: "We read the fine print", text: "BYAN finds and analyzes the Terms and Privacy Policy in Arabic or English." },
            { title: "Get your risk score", text: "A clear 0–100 score with a plain-language summary." },
        ],

        featuresTitle: "What You Get",
        features: [
            { title: "Terms of Service", text: "Understand what you're agreeing to." },
            { title: "Privacy Policy", text: "See how your data is collected and used." },
            { title: "Potential Risks", text: "Spot clauses that may concern you." },
            { title: "Plain Language", text: "Complex legal language, simplified — in English or Arabic." },
        ],

        legendTitle: "Know the risk at a glance",
        legendText: "Every policy is summarized in a single risk score from 0 to 100, classified into one of three levels: 0–29 Low, 30–59 Moderate Risk, 60–100 High Risk. A higher score means higher risk.",
        legend: ["Low", "Moderate Risk", "High Risk"],

        disclaimerTitle: "Disclaimer",
        disclaimerText: "BYAN provides automated, informational analysis only. It is not legal advice, and results may be incomplete or inaccurate. Please read the original policies before agreeing.",
        disclaimerLink: "Read full disclaimer",

        ctaTitle: "Before you agree, know what you're agreeing to.",

        howTitle: "How BYAN works",
        howCta: "Learn more",
        linksLabel: "More links",
        cardsTitle: "Recently analyzed websites",
        viewAll: "View all",
    },

    ar: {
        title: "افهم سياسة الخصوصية قبل أن توافق عليها",
        intro: "ألصق رابط سياسة الخصوصية أو شروط الخدمة لأي موقع. يعرض بيان البنود التي قد تؤثر عليك، ومع كل بند اقتباس حرفي من النص الأصلي.",
        allowance: "يمكن لكل زائر إجراء تحليل جديد واحد في اليوم. النتائج التي حللها بيان مؤخرًا تُفتح دون استهلاكه. لا حاجة إلى التسجيل.",
        tryIt: "جرّب الآن",
        tourLink: "خذ جولة سريعة", // [AR review pending]

        miniTitle: "تحليل نموذجي", // [AR review pending]
        exampleBadge: "مثال", // [AR review pending]
        demoScoreLabel: "درجة المخاطر", // [AR review pending]
        demoLevel: "خطر متوسط", // [AR review pending]
        demoSummary: "هذه الخدمة الوهمية تشارك بعض البيانات مع شركاء وتحتفظ بها لمدة غير محددة.", // [AR review pending]
        levelMedium: "الخطر: متوسط", // [AR review pending]
        demoFindings: [
            {
                category: "المشاركة مع أطراف ثالثة", // [AR review pending]
                clause: "البند 4", // [AR review pending]
                meaning: "قد تُرسل بياناتك إلى شركات أخرى.", // [AR review pending]
            },
            {
                category: "الاحتفاظ بالبيانات", // [AR review pending]
                clause: "البند 5", // [AR review pending]
                meaning: "قد تبقى بياناتك مخزنة لمدة غير محددة.", // [AR review pending]
            },
        ],

        howHeading: "كيف يعمل", // [AR review pending]
        howSteps: [
            { title: "أدخل الرابط", text: "الصق عنوان أي موقع." }, // [AR review pending]
            { title: "نقرأ التفاصيل الدقيقة", text: "يعثر بيان على شروط الخدمة وسياسة الخصوصية ويحللها بالعربية أو الإنجليزية." }, // [AR review pending]
            { title: "احصل على درجة المخاطر", text: "درجة واضحة من 0 إلى 100 مع ملخص بلغة بسيطة." }, // [AR review pending]
        ],

        featuresTitle: "ماذا ستحصل عليه", // [AR review pending]
        features: [
            { title: "شروط الخدمة", text: "افهم ما الذي توافق عليه." }, // [AR review pending]
            { title: "سياسة الخصوصية", text: "اطلع على كيفية جمع بياناتك واستخدامها." }, // [AR review pending]
            { title: "المخاطر المحتملة", text: "اكتشف البنود التي قد تهمك." }, // [AR review pending]
            { title: "لغة بسيطة", text: "لغة قانونية معقدة، مبسّطة — بالعربية أو الإنجليزية." }, // [AR review pending]
        ],

        legendTitle: "اعرف مستوى الخطر بنظرة واحدة", // [AR review pending]
        legendText: "يتم تلخيص كل سياسة في درجة مخاطر واحدة من 0 إلى 100، وتُصنَّف ضمن واحد من ثلاثة مستويات: من 0 إلى 29 منخفض، ومن 30 إلى 59 خطر متوسط، ومن 60 إلى 100 خطر مرتفع، وكلما زادت الدرجة زاد الخطر.", // [AR review pending]
        legend: ["منخفض", "خطر متوسط", "خطر مرتفع"], // [AR review pending]

        disclaimerTitle: "تنبيه", // [AR review pending]
        disclaimerText: "يقدّم بيان تحليلاً آلياً للأغراض المعلوماتية فقط، وهو ليس استشارة قانونية، وقد تكون النتائج ناقصة أو غير دقيقة. يرجى قراءة السياسات الأصلية قبل الموافقة.", // [AR review pending]
        disclaimerLink: "اقرأ إخلاء المسؤولية كاملاً", // [AR review pending]

        ctaTitle: "قبل أن توافق، اعرف على ماذا توافق.", // [AR review pending]

        howTitle: "كيف يعمل بيان", // [AR review pending]
        howCta: "اعرف المزيد", // [AR review pending]
        linksLabel: "روابط إضافية", // [AR review pending]
        cardsTitle: "مواقع حُللت مؤخرًا",
        viewAll: "عرض الكل",
    },
} as const;