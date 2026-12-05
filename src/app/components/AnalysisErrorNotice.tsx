
type AnalysisErrorNoticeProps = {
  language?: "en" | "ar";
};

export default function AnalysisErrorNotice({
  language = "en",
}: AnalysisErrorNoticeProps) {
  const isArabic = language === "ar";

  return (
    <section
      role="alert"
      dir={isArabic ? "rtl" : "ltr"}
      className="analysis-error-notice"
    >
      <div className="analysis-error-icon">!</div>

      <div className="analysis-error-content">
        <h3>
          {isArabic
            ? "تعذّر إكمال التحليل"
            : "Unable to Complete Analysis"}
        </h3>

        <p>
          {isArabic
            ? "لم يتمكن BYAN من الوصول إلى سياسة الخصوصية أو استخراج معلومات كافية لإكمال التحليل."
            : "BYAN could not access the privacy policy or extract enough information to complete the analysis."}
        </p>

        <ul>
          <li>
            {isArabic
              ? "قد تكون صفحة سياسة الخصوصية غير متاحة."
              : "The privacy policy page may be unavailable."}
          </li>
          <li>
            {isArabic
              ? "قد يمنع الموقع الوصول الآلي إلى محتواه."
              : "The website may restrict automated access."}
          </li>
          <li>
            {isArabic
              ? "قد تكون هناك مشكلة مؤقتة في استجابة الموقع."
              : "A temporary website response issue may have occurred."}
          </li>
        </ul>

        <div className="analysis-error-note">
          <strong>
            {isArabic ? "ملاحظة مهمة:" : "Important Note:"}
          </strong>
          <p>
            {isArabic
              ? "عدم اكتمال التحليل لا يعني أن الموقع آمن أو غير آمن. بل يعني أن BYAN لم يتمكن من الحصول على معلومات كافية لتقييمه."
              : "An incomplete analysis does not mean the website is safe or unsafe. It simply means BYAN could not obtain enough information to assess it."}
          </p>
        </div>
      </div>
    </section>
  );
}
