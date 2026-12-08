// "pdpl: true" terms get a PDPL badge. Have a legal reviewer confirm the pdplNote wording.

export const GLOSSARY = [
    {
        id: "arbitration",
        related: ["class-action-waiver", "governing-law"],
        match: { en: ["arbitration"], ar: ["التحكيم"] },
        en: { term: "Arbitration", def: "A private process where a neutral person, not a court, settles disputes. The arbitrator is selected as stated in the policy. You give up the right to sue in court.", example: "“Any dispute will be resolved through binding arbitration.”" },
        ar: { term: "التحكيم", def: "عملية خاصة يفصل فيها طرف محايد في النزاع بدلاً من المحكمة. غالباً تتنازل فيها عن حقك في رفع دعوى أمام القضاء.", example: "«تُحل أي نزاعات عن طريق التحكيم الملزم.»" },
    },
    {
        id: "class-action-waiver",
        related: ["arbitration", "limitation-of-liability"],
        match: { en: ["class action"], ar: ["الدعاوى الجماعية", "دعوى جماعية"] },
        en: { term: "Class action waiver", def: "A clause stopping you from joining other users in a group lawsuit against the company.", example: "“You waive your right to participate in a class action.”" },
        ar: { term: "التنازل عن الدعاوى الجماعية", def: "بند يمنعك من الانضمام إلى مستخدمين آخرين في دعوى جماعية ضد الشركة.", example: "«تتنازل عن حقك في المشاركة في أي دعوى جماعية.»" },
    },
    {
        id: "cookies",
        related: ["personal-data", "third-party-sharing"],
        match: { en: ["cookies", "trackers"], ar: ["ملفات تعريف الارتباط", "الكوكيز"] },
        en: { term: "Cookies", def: "Small files saved in your browser. Necessary cookies remember you and keep you logged in; tracking cookies follow your activity across sites." },
        ar: { term: "ملفات تعريف الارتباط (الكوكيز)", def: "ملفات صغيرة تُحفظ في متصفحك لتتذكرك أو تُبقيك مسجلاً للدخول أو تتبع نشاطك." },
    },
    {
        id: "data-controller",
        pdpl: true,
        related: ["data-processor", "personal-data"],
        match: { en: ["data controller"], ar: ["المتحكم في البيانات", "جهة التحكم"] },
        pdplNote: {
            en: "The PDPL uses this concept under the name “Controller” (جهة التحكم). A Controller is any public entity, natural person, or private legal person that specifies the purpose and manner of processing personal data, whether it processes the data itself or through a Processor.",
            ar: "يستخدم النظام هذا المفهوم تحت مسمى «جهة التحكم». جهة التحكم هي أي جهة عامة، أو أي شخصية ذات صفة طبيعية أو اعتبارية خاصة؛ تحدد الغرض من معالجة البيانات الشخصية وكيفية ذلك؛ سواء أباشرت معالجة البيانات بوساطتها أم بوساطة جهة المعالجة.",
        },
        en: { term: "Data controller", def: "The organization that decides why and how your personal data is used.", example: "“We act as the controller of the personal data you provide.”" },
        ar: { term: "جهة التحكم (المتحكم في البيانات)", def: "الجهة التي تقرر سبب استخدام بياناتك الشخصية وكيفية استخدامها.", example: "«نحن جهة التحكم في البيانات الشخصية التي تقدمها.»" },
    },
    {
        id: "data-processor",
        pdpl: true,
        related: ["data-controller", "third-party-sharing"],
        match: { en: ["data processor"], ar: ["معالج البيانات", "جهة المعالجة"] },
        pdplNote: {
            en: "The PDPL uses this concept under the name “Processor” (جهة المعالجة). A Processor is any public entity, natural person, or private legal person that processes personal data for the benefit of, and on behalf of, a Controller.",
            ar: "يستخدم النظام هذا المفهوم تحت مسمى «جهة المعالجة». جهة المعالجة هي أي جهة عامة، أو أي شخصية ذات صفة طبيعية أو اعتبارية خاصة؛ تعالج البيانات الشخصية لمصلحة جهة التحكم ونيابةً عنها.",
        },
        en: { term: "Data processor", def: "A company that handles personal data on behalf of the controller, following its instructions.", example: "“Our cloud provider processes data on our behalf.”" },
        ar: { term: "جهة المعالجة (معالج البيانات)", def: "جهة تتعامل مع البيانات الشخصية نيابة عن المتحكم وفق تعليماته.", example: "«يعالج مزود الخدمة السحابية البيانات نيابة عنا.»" },
    },
    {
        id: "data-retention",
        related: ["personal-data", "data-breach"],
        match: { en: ["retain", "retention"], ar: ["الاحتفاظ بالبيانات", "نحتفظ"] },
        en: { term: "Data retention", def: "How long a company keeps your data before deleting it. Some policies give no fixed period.", example: "“We retain your information for as long as necessary.” (vague: no fixed period)" },
        ar: { term: "الاحتفاظ بالبيانات", def: "المدة التي تحتفظ فيها الشركة ببياناتك قبل حذفها.", example: "«نحتفظ بمعلوماتك للمدة اللازمة.» (غامض: لا توجد مدة محددة)" },
    },
    {
        id: "indemnification",
        related: ["limitation-of-liability"],
        match: { en: ["indemnify", "indemnification"], ar: ["التعويض"] },
        en: { term: "Indemnification", def: "A promise to compensate the company for its losses or legal costs if your actions lead to a claim against it.", example: "“You agree to indemnify us against any claims arising from your content.”" },
        ar: { term: "التعويض", def: "تعهد بتغطية خسائر الشركة أو تكاليفها القانونية إذا تسببت أفعالك في مطالبة ضدها.", example: "«توافق على تعويضنا عن أي مطالبات ناشئة عن محتواك.»" },
    },
    {
        id: "limitation-of-liability",
        related: ["indemnification", "arbitration"],
        match: { en: ["not liable", "limitation of liability"], ar: ["تحديد المسؤولية", "غير مسؤولين"] },
        en: { term: "Limitation of liability", def: "A clause capping or excluding what the company must pay you if something goes wrong.", example: "“We are not liable for any damages arising from your use of the service.”" },
        ar: { term: "تحديد المسؤولية", def: "بند يحدد أو يستثني ما يتعين على الشركة دفعه لك إذا حدث خطأ ما.", example: "«لا نتحمل المسؤولية عن أي أضرار ناتجة عن استخدامك للخدمة.»" },
    },
    {
        id: "personal-data",
        pdpl: true,
        related: ["sensitive-data", "third-party-sharing"],
        match: { en: ["personal data", "personal information"], ar: ["البيانات الشخصية"] },
        pdplNote: {
            en: "Personal data is defined and protected by the PDPL. It includes any data that may identify an individual directly or indirectly, such as name, contact details, photos, or account numbers.",
            ar: "البيانات الشخصية معرّفة ومحمية بموجب النظام، وتشمل أي بيانات قد تؤدي إلى التعرف على الفرد بشكل مباشر أو غير مباشر، مثل الاسم وبيانات التواصل والصور وأرقام الحسابات.",
        },
        en: { term: "Personal data", def: "Any information that can identify you, such as your name, email, phone number, or location." },
        ar: { term: "البيانات الشخصية", def: "أي معلومات يمكن أن تحدد هويتك، مثل الاسم أو البريد الإلكتروني أو رقم الهاتف أو الموقع." },
    },
    {
        id: "third-party-sharing",
        related: ["personal-data", "opt-out"],
        match: { en: ["third parties", "third-party"], ar: ["أطراف ثالثة", "طرف ثالث"] },
        en: { term: "Third-party sharing", def: "When a company gives or sells your data to other companies, such as advertisers or partners.", example: "“We may share your data with third parties for advertising purposes.”" },
        ar: { term: "المشاركة مع أطراف ثالثة", def: "عندما تمنح الشركة بياناتك أو تبيعها لشركات أخرى، مثل المعلنين أو الشركاء.", example: "«قد نشارك بياناتك مع أطراف ثالثة لأغراض إعلانية.»" },
    },
    {
        id: "unilateral-changes",
        related: ["automatic-renewal", "governing-law"],
        match: { en: ["change these terms", "modify these terms"], ar: ["تغيير هذه الشروط", "تعديل هذه الشروط"] },
        en: { term: "Unilateral changes", def: "The company's right to change the terms at any time, sometimes without notifying you.", example: "“We may change these terms at any time without notice.”" },
        ar: { term: "التعديل المنفرد", def: "حق الشركة في تغيير الشروط في أي وقت، أحياناً دون إشعارك.", example: "«يجوز لنا تغيير هذه الشروط في أي وقت دون إشعار.»" },
    },
    {
        id: "pdpl",
        pdpl: true,
        related: ["personal-data", "data-controller"],
        match: { en: ["PDPL"], ar: ["نظام حماية البيانات الشخصية"] },
        en: { term: "PDPL", def: "Saudi Arabia's Personal Data Protection Law, which sets rights and duties for handling personal data. Issued by Royal Decree No. M/19 dated 16 September 2021, as amended by Royal Decree No. M/148 dated 27 March 2023." },
        ar: { term: "نظام حماية البيانات الشخصية", def: "نظام في المملكة العربية السعودية يحدد الحقوق والواجبات عند التعامل مع البيانات الشخصية. صدر بالمرسوم الملكي رقم م/19 بتاريخ 16 سبتمبر 2021، وعُدّل بالمرسوم الملكي رقم م/148 بتاريخ 27 مارس 2023." },
        source: {
            en: { url: "https://sdaia.gov.sa/en/SDAIA/about/Documents/Personal%20Data%20English%20V2-23April2023-%20Reviewed-.pdf", label: "Read the PDPL (English, PDF) on the SDAIA website" },
            ar: { url: "https://sdaia.gov.sa/ar/SDAIA/about/Documents/PersonalData.pdf", label: "اطلع على النظام (PDF) في موقع سدايا" },
        },
    },
    {
        id: "governing-law",
        related: ["arbitration", "unilateral-changes"],
        match: { en: ["governed by the laws", "governing law"], ar: ["القانون الواجب التطبيق", "تخضع لقوانين"] },
        en: { term: "Governing law", def: "The country or state whose laws apply to any dispute. It may be far from where you live.", example: "“These terms are governed by the laws of a jurisdiction of our choosing.”" },
        ar: { term: "القانون الواجب التطبيق", def: "قانون الدولة أو الولاية الذي يُطبَّق على أي نزاع، وقد يكون بعيداً عن مكان إقامتك.", example: "«تخضع هذه الشروط لقوانين الجهة التي نختارها.»" },
    },
    {
        id: "automatic-renewal",
        related: ["opt-out", "unilateral-changes"],
        match: { en: ["renew automatically", "automatic renewal", "auto-renew"], ar: ["التجديد التلقائي", "تتجدد تلقائياً"] },
        en: { term: "Automatic renewal", def: "A subscription that renews and charges you again each period unless you cancel in time.", example: "“Subscriptions renew automatically until you cancel.”" },
        ar: { term: "التجديد التلقائي", def: "اشتراك يتجدد ويُحاسَب عليه مجدداً في كل فترة ما لم تلغه في الوقت المناسب.", example: "«تتجدد الاشتراكات تلقائياً إلى أن تقوم بإلغائها.»" },
    },
    {
        id: "sensitive-data",
        pdpl: true,
        related: ["personal-data", "data-breach"],
        match: { en: ["sensitive data", "sensitive information"], ar: ["البيانات الحساسة"] },
        pdplNote: {
            en: "The PDPL gives sensitive data extra protection. Sensitive data includes data revealing racial or ethnic origin, religious, intellectual or political beliefs, criminal records, biometric or genetic data used for identification, health data, and data indicating unknown parentage.",
            ar: "يمنح النظام البيانات الحساسة حماية إضافية. وتشمل البيانات الحساسة البيانات المتعلقة بالأصل العرقي أو الإثني، أو المعتقد الديني أو الفكري أو السياسي، والبيانات الأمنية والجنائية، والبيانات الحيوية والوراثية المستخدمة للتعرف على الهوية، والبيانات الصحية، والبيانات التي تدل على أن الفرد مجهول الأبوين أو أحداهما.",
        },
        en: { term: "Sensitive data", def: "Personal data that could harm you if misused, such as health, religion, biometrics or financial details (to be confirmed against the PDPL).", example: "“We may collect biometric information to verify your identity.”" },
        ar: { term: "البيانات الحساسة", def: "بيانات شخصية قد تضرك إذا أُسيء استخدامها، مثل البيانات الصحية أو الدينية أو الحيوية أو المالية.", example: "«قد نجمع بيانات حيوية للتحقق من هويتك.»" },
    },
    {
        id: "data-breach",
        pdpl: true,
        related: ["sensitive-data", "data-retention"],
        match: { en: ["data breach", "security breach"], ar: ["تسرب البيانات", "اختراق البيانات"] },
        pdplNote: {
            en: "The PDPL requires controllers to notify the competent authority of any breach, damage, or illegal access to personal data, and to notify affected individuals when the breach may cause damage or prejudice their rights.",
            ar: "يلتزم المتحكم بموجب النظام بإبلاغ الجهة المختصة عند علمه بأي تسرب أو ضرر أو وصول غير مشروع إلى البيانات الشخصية، وإبلاغ أصحاب البيانات المتأثرين إذا كان التسرب قد يسبب ضرراً لبياناتهم أو يمس حقوقهم أو مصالحهم.",
        },
        en: { term: "Data breach", def: "When personal data is accessed, leaked or stolen by someone who shouldn't have it.", example: "“We will notify you of a breach where required by law.”" },
        ar: { term: "تسرب البيانات", def: "عندما يصل شخص غير مصرّح له إلى بيانات شخصية أو تتسرب أو تُسرق.", example: "«سنخطرك بأي تسرب للبيانات عندما يقتضي النظام ذلك.»" },
    },
    {
        id: "opt-out",
        related: ["third-party-sharing", "automatic-renewal"],
        match: { en: ["opt out", "opt-out"], ar: ["الانسحاب"] },
        pdplNote: {
            en: "The PDPL addresses the ability to withdraw consent for processing personal data at any time, which is closely related to opting out of data collection or use.",
            ar: "يتناول النظام حق صاحب البيانات في سحب الموافقة على معالجة بياناته الشخصية في أي وقت، وهو ما يرتبط ارتباطاً وثيقاً بالانسحاب من جمع البيانات أو استخدامها.",
        },
        en: { term: "Opt-out", def: "Your ability to say no to something that is on by default, such as marketing or data sharing.", example: "“You may opt out of marketing emails at any time.”" },
        ar: { term: "الانسحاب (Opt-out)", def: "قدرتك على رفض أمر مفعّل افتراضياً، مثل الرسائل التسويقية أو مشاركة البيانات.", example: "«يمكنك الانسحاب من الرسائل التسويقية في أي وقت.»" },
    },
    {
        id: "tracking",
        related: ["cookies", "third-party-sharing"],
        match: { en: ["tracking", "trackers"], ar: ["التتبع", "أدوات التتبع"] },
        en: { term: "Tracking", def: "Following your activity across websites or apps.", example: "“We track your activity across sites.”" },
        ar: { term: "التتبع", def: "متابعة نشاطك عبر المواقع الإلكترونية أو التطبيقات.", example: "«نتتبع نشاطك عبر المواقع.»" },
    },
    {
        id: "advertising",
        related: ["third-party-sharing"],
        match: { en: ["advertising", "ads"], ar: ["الإعلانات", "الإعلان"] },
        en: { term: "Advertising", def: "Showing ads based on your data or activity.", example: "“We may show you ads based on your data.”" },
        ar: { term: "الإعلانات", def: "عرض إعلانات بناءً على بياناتك أو نشاطك.", example: "«قد نعرض عليك إعلانات بناءً على بياناتك.»" },
    },
    {
        id: "consent",
        related: ["opt-out"],
        match: { en: ["consent"], ar: ["الموافقة"] },
        en: { term: "Consent", def: "Your agreement to a company collecting or using your data.", example: "“By continuing, you consent to our use of cookies.”" },
        ar: { term: "الموافقة", def: "موافقتك على قيام شركة بجمع بياناتك أو استخدامها.", example: "«بمتابعتك، فإنك توافق على استخدامنا لملفات تعريف الارتباط.»" },
    },
    {
        id: "data-broker",
        related: ["third-party-sharing", "personal-data"],
        match: { en: ["data broker", "data brokers"], ar: ["وسيط البيانات", "وسطاء البيانات"] },
        en: { term: "Data broker", def: "A company that collects personal information from many sources and sells it to other companies." },
        ar: { term: "وسيط البيانات", def: "شركة تجمع معلومات شخصية من مصادر متعددة وتبيعها لشركات أخرى." },
    },
    {
        id: "telemetry",
        related: ["personal-data", "cookies"],
        match: { en: ["telemetry"], ar: ["بيانات القياس عن بُعد"] },
        en: { term: "Telemetry", def: "Automatic data a service collects about how you use its software or device.", example: "“We collect usage data to improve performance.”" },
        ar: { term: "بيانات القياس عن بُعد", def: "بيانات يجمعها الخدم تلقائياً عن كيفية استخدامك لبرامجه أو أجهزته.", example: "«نجمع بيانات الاستخدام لتحسين الأداء.»" },
    },
    {
        id: "negative-option",
        related: ["automatic-renewal", "opt-out"],
        match: { en: ["negative option"], ar: ["الخيار السلبي"] },
        en: { term: "Negative option", def: "A clause that treats your silence or continued use as agreement, such as an automatic renewal." },
        ar: { term: "الخيار السلبي", def: "بند يعتبر صمتك أو استمرارك في الاستخدام موافقة، مثل التجديد التلقائي." },
    },
    {
        id: "data-subject-rights",
        related: ["personal-data", "consent", "data-portability", "consent-withdrawal"],
        match: { en: ["data subject rights", "rights of data subjects"], ar: ["حقوق صاحب البيانات", "حقوق أصحاب البيانات"] },
        en: { term: "Data subject rights", def: "The rights a person may have over their personal data, such as requesting access, correction, or deletion where applicable under the law.", example: "“You may request access to or correction of your personal data.”" },
        ar: { term: "حقوق صاحب البيانات", def: "الحقوق التي قد يملكها الشخص تجاه بياناته الشخصية، مثل طلب الوصول أو التصحيح أو الحذف عند تطبيق ذلك بموجب القانون.", example: "«يمكنك طلب الوصول إلى بياناتك الشخصية أو تصحيحها.»" },
    },
    {
        id: "data-processing",
        related: ["data-controller", "data-processor", "personal-data", "lawful-basis"],
        match: { en: ["data processing", "processing of personal data"], ar: ["معالجة البيانات", "معالجة البيانات الشخصية"] },
        en: { term: "Data processing", def: "Any action performed on personal data, such as collecting, recording, organizing, storing, using, sharing, or deleting it.", example: "“We process your information to provide and maintain the service.”" },
        ar: { term: "معالجة البيانات", def: "أي إجراء يتم على البيانات الشخصية، مثل جمعها أو تسجيلها أو تنظيمها أو تخزينها أو استخدامها أو مشاركتها أو حذفها.", example: "«نعالج معلوماتك لتقديم الخدمة وصيانتها.»" },
    },
    {
        id: "lawful-basis",
        related: ["consent", "data-processing", "purpose-limitation"],
        match: { en: ["lawful basis", "legal basis for processing"], ar: ["الأساس النظامي", "الأساس القانوني للمعالجة"] },
        en: { term: "Lawful basis", def: "The legal reason an organization relies on to process personal data. Consent may be one basis, but it is not the only possible one.", example: "“We process this information where we have a lawful basis to do so.”" },
        ar: { term: "الأساس النظامي", def: "السبب النظامي الذي تعتمد عليه الجهة لمعالجة البيانات الشخصية. قد تكون الموافقة أحد الأسس، لكنها ليست الأساس الوحيد الممكن.", example: "«نعالج هذه المعلومات عندما يكون لدينا أساس نظامي للقيام بذلك.»" },
    },
    {
        id: "purpose-limitation",
        related: ["data-minimization", "lawful-basis", "data-processing"],
        match: { en: ["purpose limitation", "specified purposes"], ar: ["تحديد الغرض", "الأغراض المحددة"] },
        en: { term: "Purpose limitation", def: "The principle that personal data should be collected for clear purposes and not used in ways that are incompatible with those purposes.", example: "“We use the information for the purposes explained when it was collected.”" },
        ar: { term: "تحديد الغرض", def: "مبدأ يقضي بجمع البيانات الشخصية لأغراض واضحة وعدم استخدامها بطرق تتعارض مع تلك الأغراض.", example: "«نستخدم المعلومات للأغراض التي وُضحت عند جمعها.»" },
    },
    {
        id: "data-minimization",
        related: ["purpose-limitation", "personal-data", "data-processing"],
        match: { en: ["data minimization", "data minimisation", "minimum amount of data"], ar: ["تقليل البيانات", "الحد الأدنى من البيانات"] },
        en: { term: "Data minimization", def: "The principle of collecting and using only the personal data that is necessary for a specific purpose.", example: "“We only request the information needed to create your account.”" },
        ar: { term: "تقليل البيانات", def: "مبدأ جمع واستخدام البيانات الشخصية الضرورية فقط لتحقيق غرض محدد.", example: "«نطلب فقط المعلومات اللازمة لإنشاء حسابك.»" },
    },
    {
        id: "cross-border-data-transfer",
        related: ["personal-data", "data-controller", "data-processor"],
        match: { en: ["cross-border data transfer", "international data transfer", "transfer data overseas"], ar: ["نقل البيانات عبر الحدود", "نقل البيانات دولياً", "نقل البيانات خارج المملكة"] },
        en: { term: "Cross-border data transfer", def: "Sending personal data to, or making it accessible in, another country. Additional legal requirements may apply depending on the countries and circumstances.", example: "“Your information may be transferred to service providers in other countries.”" },
        ar: { term: "نقل البيانات عبر الحدود", def: "إرسال البيانات الشخصية إلى دولة أخرى أو إتاحتها فيها. قد تنطبق متطلبات نظامية إضافية حسب الدول والظروف.", example: "«قد يتم نقل معلوماتك إلى مزودي الخدمة في دول أخرى.»" },
    },
    {
        id: "consent-withdrawal",
        related: ["consent", "data-subject-rights", "opt-out"],
        match: { en: ["withdraw consent", "withdrawal of consent", "consent withdrawal"], ar: ["سحب الموافقة", "الانسحاب من الموافقة"] },
        en: { term: "Consent withdrawal", def: "Taking back permission you previously gave for a particular use of your personal data. Withdrawal may not affect processing that was lawful before you withdrew consent.", example: "“You can withdraw your consent at any time through your account settings.”" },
        ar: { term: "سحب الموافقة", def: "سحب الإذن الذي منحته سابقاً لاستخدام معين لبياناتك الشخصية. قد لا يؤثر السحب على المعالجة التي كانت نظامية قبل سحب الموافقة.", example: "«يمكنك سحب موافقتك في أي وقت من خلال إعدادات حسابك.»" },
    },
    {
        id: "data-portability",
        related: ["data-subject-rights", "personal-data"],
        match: { en: ["data portability", "portable copy of your data"], ar: ["قابلية نقل البيانات", "نسخة قابلة للنقل من بياناتك"] },
        en: { term: "Data portability", def: "The ability, where provided by applicable law, to receive certain personal data in a usable format and sometimes transfer it to another organization.", example: "“You may request a copy of eligible account data in a downloadable format.”" },
        ar: { term: "قابلية نقل البيانات", def: "القدرة، عندما يتيحها القانون المعمول به، على الحصول على بيانات شخصية معينة بصيغة قابلة للاستخدام ونقلها أحياناً إلى جهة أخرى.", example: "«يمكنك طلب نسخة من بيانات حسابك المؤهلة بصيغة قابلة للتنزيل.»" },
    },
    {
        id: "profiling",
        related: ["personal-data", "behavioral-advertising", "device-fingerprinting"],
        match: { en: ["profiling", "profile you", "build a profile"], ar: ["التنميط", "بناء ملف شخصي"] },
        en: { term: "Profiling", def: "Using personal data to analyze or predict things about a person, such as their interests, preferences, behavior, or likely choices.", example: "“We may use your activity to build a profile of your interests.”" },
        ar: { term: "التنميط", def: "استخدام البيانات الشخصية لتحليل أو التنبؤ بأمور تتعلق بالشخص، مثل اهتماماته أو تفضيلاته أو سلوكه أو خياراته المحتملة.", example: "«قد نستخدم نشاطك لبناء ملف لاهتماماتك.»" },
    },
    {
        id: "behavioral-advertising",
        related: ["advertising", "tracking", "profiling", "cookies"],
        match: { en: ["behavioral advertising", "behavioural advertising", "interest-based advertising"], ar: ["الإعلانات السلوكية", "الإعلانات المبنية على الاهتمامات"] },
        en: { term: "Behavioral advertising", def: "Advertising selected or personalized based on information about your activity, interests, or behavior, often collected over time.", example: "“We use browsing activity to show interest-based ads.”" },
        ar: { term: "الإعلانات السلوكية", def: "إعلانات تُختار أو تُخصص بناءً على معلومات عن نشاطك أو اهتماماتك أو سلوكك، وغالباً ما تُجمع مع مرور الوقت.", example: "«نستخدم نشاط التصفح لعرض إعلانات مبنية على الاهتمامات.»" },
    },
    {
        id: "device-fingerprinting",
        related: ["tracking", "cookies", "personal-data"],
        match: { en: ["device fingerprinting", "browser fingerprinting", "digital fingerprint"], ar: ["بصمة الجهاز", "بصمة المتصفح", "البصمة الرقمية"] },
        en: { term: "Device fingerprinting", def: "A technique that combines details about your device or browser, such as settings and technical characteristics, to recognize it or distinguish it from other devices.", example: "“We may use device characteristics to help recognize returning visitors.”" },
        ar: { term: "بصمة الجهاز", def: "تقنية تجمع تفاصيل عن جهازك أو متصفحك، مثل الإعدادات والخصائص التقنية، للتعرف عليه أو تمييزه عن الأجهزة الأخرى.", example: "«قد نستخدم خصائص الجهاز للمساعدة في التعرف على الزوار العائدين.»" },
    },
    {
        id: "termination",
        related: ["suspension", "automatic-renewal", "unilateral-changes"],
        match: { en: ["termination", "terminate this agreement", "terminate your account"], ar: ["الإنهاء", "إنهاء هذه الاتفاقية", "إنهاء حسابك"] },
        en: { term: "Termination", def: "Ending an agreement or service. The terms may explain when you or the company can end it and what happens afterward.", example: "“Either party may terminate this agreement by giving written notice.”" },
        ar: { term: "الإنهاء", def: "إنهاء اتفاقية أو خدمة. قد توضح الشروط متى يمكنك أنت أو الشركة إنهاؤها وما يحدث بعد ذلك.", example: "«يمكن لأي من الطرفين إنهاء هذه الاتفاقية بإشعار كتابي.»" },
    },
    {
        id: "suspension",
        related: ["termination", "unilateral-changes"],
        match: { en: ["suspension", "suspend your account", "suspend access"], ar: ["الإيقاف المؤقت", "تعليق حسابك", "تعليق الوصول"] },
        en: { term: "Suspension", def: "A temporary restriction on your account or access to a service, often because of suspected rule violations, security concerns, or non-payment.", example: "“We may suspend access if we detect activity that violates these terms.”" },
        ar: { term: "الإيقاف المؤقت", def: "تقييد مؤقت على حسابك أو وصولك إلى خدمة، وغالباً بسبب اشتباه في مخالفة القواعد أو مخاوف أمنية أو عدم السداد.", example: "«قد نوقف الوصول إذا اكتشفنا نشاطاً ينتهك هذه الشروط.»" },
    },
    {
        id: "license-agreement",
        related: ["termination", "suspension"],
        match: { en: ["license agreement", "software license", "licence agreement"], ar: ["اتفاقية الترخيص", "ترخيص البرمجيات"] },
        en: { term: "License agreement", def: "An agreement that gives you permission to use software, content, or another product under stated conditions. It usually does not mean you own it.", example: "“We grant you a limited, non-transferable license to use the app.”" },
        ar: { term: "اتفاقية الترخيص", def: "اتفاقية تمنحك الإذن باستخدام برنامج أو محتوى أو منتج آخر وفق شروط محددة. ولا تعني عادةً أنك تملكه.", example: "«نمنحك ترخيصاً محدوداً وغير قابل للنقل لاستخدام التطبيق.»" },
    },
    {
        id: "subprocessor",
        related: ["data-processor", "data-controller", "third-party-sharing"],
        match: { en: ["subprocessor", "sub-processors", "sub-processor"], ar: ["المعالج من الباطن", "معالجو الباطن"] },
        en: { term: "Subprocessor", def: "A third party engaged by a data processor to help process personal data on behalf of the organization responsible for it.", example: "“Our hosting provider may use subprocessors to support the service.”" },
        ar: { term: "المعالج من الباطن", def: "جهة خارجية تستعين بها جهة المعالجة للمساعدة في معالجة البيانات الشخصية نيابة عن الجهة المسؤولة عنها.", example: "«قد يستخدم مزود الاستضافة لدينا معالجين من الباطن لدعم الخدمة.»" },
    },


    {
        id: "arbitration-opt-out",
        pdpl: false,
        en: {
            term: "Arbitration opt-out",
            def: "A time-limited right to reject arbitration by sending a written notice to the company.",
        },
        ar: {
            term: "حق الانسحاب من التحكيم",
            def: "حق محدد المدة في رفض التحكيم عبر إشعار كتابي ترسله إلى الشركة.",
        },
    },
    {
        id: "pre-arbitration-demand",
        pdpl: false,
        en: {
            term: "Pre-arbitration demand",
            def: "A formal written notice that must be sent, and waited on for 60 days, before an arbitration can start.",
        },
        ar: {
            term: "طلب ما قبل التحكيم",
            def: "إشعار كتابي رسمي يجب إرساله وانتظار 60 يومًا قبل بدء أي إجراء تحكيم.",
        },
    },
    {
        id: "exclusive-venue",
        pdpl: false,
        en: {
            term: "Exclusive venue",
            def: "The one court where all lawsuits under the terms must be filed.",
        },
        ar: {
            term: "الاختصاص القضائي الحصري",
            def: "المحكمة الوحيدة التي يجب رفع جميع الدعاوى المتعلقة بالشروط أمامها.",
        },
    },
    {
        id: "choice-of-law",
        pdpl: false,
        en: {
            term: "Choice of law",
            def: "The clause that decides which country's laws interpret the agreement and any disputes about it.",
        },
        ar: {
            term: "القانون الواجب التطبيق",
            def: "البند الذي يحدد أي قانون يُفسّر الاتفاقية وأي نزاع ينشأ عنها.",
        },
    },
    {
        id: "indemnity",
        pdpl: false,
        en: {
            term: "Indemnity",
            def: "Your promise to cover the company's losses, claims, and legal costs if your actions or content cause them.",
        },
        ar: {
            term: "التعويض",
            def: "تعهدك بتغطية خسائر الشركة ومطالباتها وتكاليفها القانونية إذا تسبب استخدامك أو محتواك في ذلك.",
        },
    },
    {
        id: "as-is-disclaimer",
        pdpl: false,
        en: {
            term: "As-is (disclaimer of warranties)",
            def: "The service is provided 'as is,' with no promise that it will always work, be error-free, or show accurate content.",
        },
        ar: {
            term: "الخدمة كما هي (إخلاء الضمانات)",
            def: "تُقدَّم الخدمة 'كما هي' دون وعد بأنها ستعمل دائمًا بلا أخطاء أو انقطاع، أو بأن المحتوى دقيق.",
        },
    },
    {
        id: "royalty-free-license",
        pdpl: false,
        en: {
            term: "Royalty-free license",
            def: "Permission to use your content without paying you an ongoing fee.",
        },
        ar: {
            term: "ترخيص بلا إتاوة",
            def: "إذن باستخدام محتواك دون أن تدفع لك الشركة رسومًا متكررة.",
        },
    },
    {
        id: "sublicensable",
        pdpl: false,
        en: {
            term: "Sublicensable",
            def: "The company can pass the rights it has in your content on to other parties.",
        },
        ar: {
            term: "قابل لمنح ترخيص من الباطن",
            def: "تستطيع الشركة نقل الحقوق التي لديها في محتواك إلى جهات أخرى.",
        },
    },
    {
        id: "irrevocable-license",
        pdpl: false,
        en: {
            term: "Irrevocable and perpetual license",
            def: "A permission you can't take back, and which can last indefinitely.",
        },
        ar: {
            term: "ترخيص غير قابل للإلغاء ودائم",
            def: "إذن لا يمكنك سحبه، ويمكن أن يستمر إلى أجل غير مسمى.",
        },
    },
    {
        id: "public-content",
        pdpl: false,
        en: {
            term: "Public content",
            def: "Anything you submit to public features of a service, such as public feeds or profiles.",
        },
        ar: {
            term: "المحتوى العام",
            def: "أي شيء ترسله إلى ميزات عامة في الخدمة، مثل الخلاصات أو الملفات الشخصية العامة.",
        },
    },
    {
        id: "derivative-works",
        pdpl: false,
        en: {
            term: "Derivative works",
            def: "New works made from your content, such as edits, remixes, or compilations.",
        },
        ar: {
            term: "الأعمال المشتقة",
            def: "أعمال جديدة مبنية على محتواك، مثل المونتاج أو إعادة المزج أو التعديلات.",
        },
    },
    {
        id: "inputs-outputs",
        pdpl: false,
        en: {
            term: "Inputs and outputs (AI features)",
            def: "Inputs are what you give an AI feature, such as text or images. Outputs are what it generates from them.",
        },
        ar: {
            term: "المدخلات والمخرجات (ميزات الذكاء الاصطناعي)",
            def: "المدخلات هي ما تقدمه لميزة ذكاء اصطناعي، مثل النصوص أو الصور. والمخرجات هي ما تولّده منها.",
        },
    },
    {
        id: "third-party-materials",
        pdpl: false,
        en: {
            term: "Third-party materials",
            def: "Content, features, or services that come from other companies or people, or links to their sites.",
        },
        ar: {
            term: "المواد والخدمات الخارجية",
            def: "محتوى أو ميزات أو خدمات تأتي من شركات أو أشخاص آخرين، أو روابط إلى مواقعهم.",
        },
    },
    {
        id: "termination-suspension",
        pdpl: false,
        en: {
            term: "Termination and suspension",
            def: "The company can restrict, suspend, or end your access. You can also end your use by deleting your account.",
        },
        ar: {
            term: "الإنهاء والإيقاف",
            def: "يحق للشركة تقييد وصولك أو إيقافه أو إنهاؤه. ويمكنك أنت إنهاء الاستخدام بحذف حسابك.",
        },
    },
    {
        id: "dmca-notice",
        pdpl: false,
        en: {
            term: "Copyright notice (DMCA)",
            def: "A formal request to remove content that infringes copyright. It must include specific details and a statement under penalty of perjury.",
        },
        ar: {
            term: "إشعار حقوق النشر (DMCA)",
            def: "طلب رسمي لإزالة محتوى يتعدى على حقوق النشر، ويجب أن يتضمن تفاصيل محددة وإقرارًا تحت طائلة شهادة الزور.",
        },
    },
];


export const bySlug = (id) => GLOSSARY.find((x) => x.id === id);


// The text to SHOW for an entry in language l.
// All entries now have approved Arabic translations.
export const AR_PENDING_TAG = "AR pending";


export const localized = (x, l) => {
    if (l === "ar" && x.arPending) return { ...x.en, pending: true, lang: "en" };
    return { ...x[l], pending: false, lang: l };
};