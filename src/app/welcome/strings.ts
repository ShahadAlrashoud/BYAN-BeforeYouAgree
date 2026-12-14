// Visible strings for the welcome page. English (en) and Arabic (ar).
 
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
        demoNote: "Illustration only. Nothing here was analyzed or saved.",
        levelMedium: "Moderate Risk",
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
        howLearnMore: "Learn more",
        howSteps: [
            { title: "Enter the policy page URL", text: "Paste the link to the site's Privacy Policy for a more accurate analysis." },
            { title: "We read the fine print", text: "The document's language is detected automatically, and the text is analyzed in Arabic or English to identify clauses that may affect you." },
            { title: "You get your results", text: "Your results are categorized as Low, Moderate, or High risk, with a plain-language summary and a list of detected clauses, each with its own risk weight." },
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
        tourLink: "خذ جولة سريعة",
 
        miniTitle: "تحليل نموذجي",
        demoLabel: "مثال، وليس تحليلًا حقيقيًا",
        scaleLow: "منخفض",
        scaleHigh: "عالي الخطورة",
        demoScoreLabel: "درجة المخاطر",
        demoLevel: "متوسط الخطورة",
        demoSummaryLabel: "الملخص",
        demoSummary: "هذه الخدمة الوهمية تشارك بعض البيانات مع شركاء وتحتفظ بها لمدة غير محددة.",
        demoFindingsTitle: "النتائج والأدلة",
        demoFindingsIntro: "كل نتيجة مرتبطة باقتباس من سياسة توضيحية.",
        demoOriginal: "النص الأصلي",
        demoMeaning: "ماذا يعني",
        demoWhy: "لماذا هو خطر",
        demoAction: "ماذا تفعل",
        demoExampleTag: "اقتباس توضيحي، وليس من سياسة حقيقية",
        demoNote: "توضيح فقط. لم يُحلَّل شيء ولم يُحفظ شيء.",
        levelMedium: "متوسط الخطورة",
        demoFindings: [
            {
                category: "المشاركة مع أطراف ثالثة",
                clause: "البند 4",
                quote: "قد نشارك معلوماتك مع شركائنا لأغراض الإعلان والتحليلات.",
                meaning: "قد تُرسل بياناتك إلى شركات أخرى.",
                why: "يستطيع الشركاء استخدام بياناتك لأغراضهم الخاصة، وليس لديك تحكم مباشر في ذلك.",
                action: "تحقق مما إذا كانت الخدمة تتيح لك إيقاف المشاركة لأغراض الإعلان والتحليلات.",
            },
            {
                category: "الاحتفاظ بالبيانات",
                clause: "البند 5",
                quote: "نحتفظ بمعلوماتك طالما رأينا أنها مفيدة.",
                meaning: "قد تبقى بياناتك مخزنة لمدة غير محددة.",
                why: "الخدمة هي من تقرر متى تصبح البيانات غير مفيدة، ولا تُبلَّغ بذلك.",
                action: "اطلب حذف بياناتك، وتحقق مما إذا كانت إعدادات حسابك تتيح ذلك.",
            },
        ],
 
        howHeading: "كيف يعمل",
        howLearnMore: "اعرف المزيد",
        howSteps: [
            { title: "أدخل رابط صفحة السياسة", text: "الصق رابط صفحة سياسة الخصوصية للحصول على تحليل أدق." },
            { title: "نقرأ التفاصيل الدقيقة", text: "يتم اكتشاف لغة المستند تلقائيًا، ويُحلَّل النص بالعربية أو الإنجليزية لتحديد البنود التي قد تؤثر عليك." },
            { title: "احصل على النتائج", text: "تُصنَّف نتائجك إلى خطورة منخفضة أو متوسطة أو عالية، مع ملخص بلغة بسيطة وقائمة بالبنود المكتشفة، ولكل بند وزن خطورة خاص به." },
        ],
 
        featuresTitle: "ماذا ستحصل عليه",
        features: [
            { title: "شروط الخدمة", text: "افهم ما الذي توافق عليه." },
            { title: "سياسة الخصوصية", text: "اطلع على كيفية جمع بياناتك واستخدامها." },
            { title: "المخاطر المحتملة", text: "اكتشف البنود التي قد تهمك." },
            { title: "لغة بسيطة", text: "لغة قانونية معقدة، مبسّطة — بالعربية أو الإنجليزية." },
        ],
 
        legendTitle: "اعرف مستوى الخطر بنظرة واحدة",
        legendText: "يتم تلخيص كل سياسة في درجة مخاطر واحدة من 0 إلى 100، وتُصنَّف ضمن واحد من ثلاثة مستويات: من 0 إلى 29 منخفض، ومن 30 إلى 59 متوسط الخطورة، ومن 60 إلى 100 عالي الخطورة، وكلما زادت الدرجة زاد الخطر.",
        legend: ["منخفض", "متوسط الخطورة", "عالي الخطورة"],
 
        disclaimerTitle: "تنبيه",
        disclaimerText: "يقدّم بيان تحليلاً آلياً للأغراض المعلوماتية فقط، وهو ليس استشارة قانونية، وقد تكون النتائج ناقصة أو غير دقيقة. يرجى قراءة السياسات الأصلية قبل الموافقة.",
        disclaimerLink: "اقرأ إخلاء المسؤولية كاملاً",
 
        ctaTitle: "قبل أن توافق، اعرف على ماذا توافق.",
 
        linksLabel: "روابط إضافية",
        cardsTitle: "مواقع حُللت مؤخرًا",
        viewAll: "عرض الكل",
    },
} as const;