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
        demoLabel: "Example, not a real analysis",
        scaleLow: "Low risk",
        scaleHigh: "High risk",
        demoScoreLabel: "Risk score",
        demoLevel: "Moderate Risk",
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

        howHeading: "How It Works",
               howSteps: [
            { title: "Enter a URL", text: "Paste any website's address. You don't need to find the policy page yourself." },
            { title: "We find the policy", text: "BYAN looks for the site's Terms of Service and Privacy Policy links." },
            { title: "We read the fine print", text: "The text is analyzed in Arabic or English to find the clauses that may affect you." },
            { title: "You get your results", text: "A 0–100 risk score, a plain-language summary, and the clauses found." },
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
        demoLabel: "مثال، وليس تحليلًا حقيقيًا", // [AR review pending]
        scaleLow: "خطر منخفض", // [AR review pending]
        scaleHigh: "خطر عالٍ", // [AR review pending]
        demoScoreLabel: "درجة المخاطر", // [AR review pending]
        demoLevel: "خطر متوسط", // [AR review pending]
        demoSummaryLabel: "الملخص", // [AR review pending]
        demoSummary: "هذه الخدمة الوهمية تشارك بعض البيانات مع شركاء وتحتفظ بها لمدة غير محددة.", // [AR review pending]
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
                category: "المشاركة مع أطراف ثالثة", // [AR review pending]
                clause: "البند 4", // [AR review pending]
                quote: "قد نشارك معلوماتك مع شركائنا لأغراض الإعلان والتحليلات.", // [AR review pending]
                meaning: "قد تُرسل بياناتك إلى شركات أخرى.", // [AR review pending]
                why: "يستطيع الشركاء استخدام بياناتك لأغراضهم الخاصة، وليس لديك تحكم مباشر في ذلك.", // [AR review pending]
                action: "تحقق مما إذا كانت الخدمة تتيح لك إيقاف المشاركة لأغراض الإعلان والتحليلات.", // [AR review pending]
            },
            {
                category: "الاحتفاظ بالبيانات", // [AR review pending]
                clause: "البند 5", // [AR review pending]
                quote: "نحتفظ بمعلوماتك طالما رأينا أنها مفيدة.", // [AR review pending]
                meaning: "قد تبقى بياناتك مخزنة لمدة غير محددة.", // [AR review pending]
                why: "الخدمة هي من تقرر متى تصبح البيانات غير مفيدة، ولا تُبلَّغ بذلك.", // [AR review pending]
                action: "اطلب حذف بياناتك، وتحقق مما إذا كانت إعدادات حسابك تتيح ذلك.", // [AR review pending]
            },
        ],

        howHeading: "كيف يعمل", // [AR review pending]
             howSteps: [
            { title: "أدخل الرابط", text: "الصق عنوان أي موقع. لست بحاجة إلى البحث عن صفحة السياسة بنفسك." }, // [AR review pending]
            { title: "نجد السياسة", text: "يبحث بيان في الموقع عن روابط شروط الخدمة وسياسة الخصوصية." }, // [AR review pending]
            { title: "نقرأ التفاصيل الدقيقة", text: "يُحلَّل النص بالعربية أو الإنجليزية لتحديد البنود التي قد تؤثر عليك." }, // [AR review pending]
            { title: "تحصل على نتيجتك", text: "درجة مخاطر من 0 إلى 100، وملخص بلغة بسيطة، وقائمة بالبنود المكتشفة." }, // [AR review pending]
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

        linksLabel: "روابط إضافية", // [AR review pending]
        cardsTitle: "مواقع حُللت مؤخرًا",
        viewAll: "عرض الكل",
    },
} as const;